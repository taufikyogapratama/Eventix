"use server";
import getUser from "@/services/getUser";
import * as z from "zod";
import { CreateTicketState } from "./CreateForm";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;

// Helper untuk menggabungkan Date (tanggal) + string "HH:mm" / "HH:mm:ss" menjadi Date lengkap
function combineDateAndTime(date: Date, timeStr: string): Date {
  const [hours = 0, minutes = 0, seconds = 0] = timeStr.split(":").map(Number);
  const combined = new Date(date);
  combined.setHours(hours, minutes, seconds, 0);
  return combined;
}

// Helper normalisasi format waktu ke "HH:mm:ss" agar perbandingan string konsisten
function normalizeTime(timeStr: string): string {
  return timeStr.length === 5 ? `${timeStr}:00` : timeStr;
}

const Ticket = z
  .object({
    id_creator: z.string().uuid("ID creator tidak valid").optional(),

    event_name: z
      .string()
      .trim()
      .min(3, "Nama event minimal 3 karakter")
      .max(150, "Nama event maksimal 150 karakter"),

    event_date: z.coerce.date({
      error: "Tanggal acara wajib diisi",
    }),

    start_time: z
      .string()
      .min(1, "Waktu mulai wajib diisi")
      .regex(
        TIME_REGEX,
        "Format waktu mulai tidak valid (HH:mm atau HH:mm:ss)",
      ),

    end_time: z
      .string()
      .regex(
        TIME_REGEX,
        "Format waktu selesai tidak valid (HH:mm atau HH:mm:ss)",
      )
      .nullable()
      .optional()
      .or(z.literal("")),

    event_type: z.enum(["online", "offline"], {
      error: "Pilih tipe event (online atau offline)",
    }),

    event_location: z
      .string()
      .trim()
      .max(255, "Lokasi maksimal 255 karakter")
      .nullable()
      .optional(),

    quota: z.coerce
      .number({ error: "Kuota harus berupa angka" })
      .int("Kuota harus berupa bilangan bulat")
      .min(1, "Kuota minimal 1 peserta"),

    description: z
      .string()
      .trim()
      // .min(1, "Deskripsi minimal 10 karakter")
      .max(2000, "Deskripsi maksimal 5000 karakter"),

    purchase_deadline: z.coerce.date({
      error: "Batas waktu pembelian wajib diisi",
    }),

    price: z.coerce
      .number({ error: "Harga harus berupa angka" })
      .min(0, "Harga tidak boleh negatif"),
  })
  .superRefine((data, ctx) => {
    const now = new Date();

    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);

    const startOfEventDay = new Date(data.event_date);
    startOfEventDay.setHours(0, 0, 0, 0);

    // validasi tanggal acara, tanggal acara tidak boleh sebelum tanggal hari ini
    const isPastDate = startOfEventDay < startOfToday;
    if (isPastDate) {
      ctx.addIssue({
        code: "custom",
        message: "Tanggal acara tidak boleh sebelum hari ini",
        path: ["event_date"],
      });
    }

    const eventStartDateTime = combineDateAndTime(
      data.event_date,
      data.start_time,
    );

    // validasi tanggal acara, jika tanggal acara = hari ini, waktu mulai harus lebih depan dari jam sekarang
    const isSameDayAsToday =
      startOfEventDay.getTime() === startOfToday.getTime();

    if (isSameDayAsToday && eventStartDateTime <= now) {
      ctx.addIssue({
        code: "custom",
        message: "Waktu mulai harus lebih depan dari jam sekarang",
        path: ["start_time"],
      });
    }

    // validasi waktu selesai, harus lebih depan daripada waktu mulai (jika diisi)
    if (data.end_time && data.end_time.trim() !== "") {
      const normalizedStart = normalizeTime(data.start_time);
      const normalizedEnd = normalizeTime(data.end_time);

      if (normalizedEnd <= normalizedStart) {
        ctx.addIssue({
          code: "custom",
          message: "Waktu selesai harus lebih depan daripada waktu mulai",
          path: ["end_time"],
        });
      }
    }

    // validasi lokasi, Lokasi wajib jika offline
    if (data.event_type === "offline") {
      if (!data.event_location || data.event_location.trim().length < 3) {
        ctx.addIssue({
          code: "custom",
          message:
            "Lokasi wajib diisi untuk event offline (minimal 3 karakter)",
          path: ["event_location"],
        });
      }
    }
  });

const createTicket = async (
  prevState: CreateTicketState,
  formData: FormData,
) => {
  const id_creator = await getUser();
  const event_name: string = formData.get("event_name") as string;
  const event_date: string = formData.get("event_date") as string;
  const start_time: string = formData.get("start_time") as string;
  const end_time: string = (formData.get("end_time") as string) || "23:59:59";
  const event_type: string = formData.get("event_type") as string;
  const event_location: string = formData.get("event_location") as string;
  const description: string = formData.get("description") as string;
  const purchase_deadline: string = formData.get("purchase-deadline") as string;
  const quota: number = Number(formData.get("quota") as string) || 50;
  const price: number = Number(formData.get("price") as string);

  const result = Ticket.safeParse({
    id_creator: id_creator?.id,
    event_name,
    event_date,
    start_time,
    end_time,
    event_type,
    event_location,
    description,
    purchase_deadline,
    quota,
    price,
  });
  if (!result.success) {
    console.log(z.flattenError(result.error).fieldErrors);
    return {
      event_name,
      event_date,
      start_time,
      end_time,
      event_type,
      event_location,
      description,
      purchase_deadline,
      quota,
      price,
      errorZod: z.flattenError(result.error).fieldErrors,
    };
  }

  // Misal event_date = "2026-12-03" dan start_time = "18:00:00"
  const arrStartTime = result.data.start_time.split(":");
  const finalEventDate = new Date(
    result.data.event_date.setHours(
      Number(arrStartTime[0]),
      Number(arrStartTime[1]),
      arrStartTime[2] ? Number(arrStartTime[2]) : 0,
    ),
  );

  // Untuk purchase_deadline (misal "2026-12-03" atau "2026-12-02")
  const deadlineTime =
    result.data.purchase_deadline.toLocaleDateString("en-CA") ===
    result.data.event_date.toLocaleDateString("en-CA")
      ? new Date(
          result.data.purchase_deadline.setHours(
            Number(arrStartTime[0]),
            Number(arrStartTime[1]),
            arrStartTime[2] ? Number(arrStartTime[2]) : 0,
          ),
        )
      : new Date(result.data.purchase_deadline.setHours(23, 59, 0));

  const supabase = await createClient();
  const { error } = await supabase.from("tickets").insert({
    id_creator: result.data.id_creator,
    event_name: result.data.event_name,
    event_date: finalEventDate,
    end_time: result.data.end_time,
    event_type: result.data.event_type,
    event_location: result.data.event_location,
    description: result.data.description,
    purchase_deadline: deadlineTime,
    quota: result.data.quota,
    quantity_sold: 0,
    price: result.data.price,
  });

  if (!error) {
    revalidatePath("/dashboard");
    redirect("/dashboard");
  } else {
    alert("ada kendala, hubungi services center");
  }

  return {
    event_name: "",
    event_date: "",
    start_time: "",
    end_time: "",
    event_type: "",
    event_location: "",
    description: "",
    purchase_deadline: "",
    quota: 0,
    price: 0,
    errorZod: {},
  };
};

export default createTicket;
