import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import Link from "next/link";

type props = {
  linkNavBack: string;
  teksBack: string;
  title: string;
  subTitle?: string;
  date: string;
  startTime: string;
  endTIme: string;
  eventType: "online" | "offline";
  desctiption?: string;
  ticketId: string;
  status: "available" | "active" | "done" | "expired";
  quota: number;
  purchaseDeadline: string;
  isAuthor: boolean;
};

const DetailTicket = () => {
  return (
    <div className="px-6 max-w-280 mx-auto">
      <div className="py-6 inline-block">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 hover:text-accentCS text-sm font-medium"
        >
          <ArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      <section>
        <h1 className="text-foreground text-3xl font-bold">
          Workshop apalah nanti
        </h1>
        <p className="text-mutedCS text-base font-normal">
          Isi detail acara untuk memulai penjualan tiket.
        </p>
      </section>

      <section className="flex items-center gap-3 mt-4">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <Calendar size={20} />5 Juni 2026
        </div>
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <Clock size={20} />
          09:00 - 16:00 WIB
        </div>
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <MapPin size={20} />
          Online
        </div>
      </section>

      <div className="metadata grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <article className="description p-6 border border-border bg-surface rounded-2xl h-full">
          <h2 className="text-lg font-bold text-foreground">Deskripsi Acara</h2>
          <p className="mt-4 text-foreground text-base font-normal">
            Ini deskripsi
          </p>
        </article>

        <section className="ticketData p-6 border border-border bg-surface rounded-2xl h-full">
          <h2 className="text-lg font-bold text-foreground">Informasi Tiket</h2>
          <div className="mt-4 p-4 bg-background rounded-xl">
            <h3 className="text-mutedCS text-sm font-normal">Kode Tiket</h3>
            <p className="text-foreground text-base font-semibold mt-1">
              jsahfjakfhakkdashk
            </p>
          </div>

          <div className="mt-4 p-4 bg-background rounded-xl">
            <h3 className="text-mutedCS text-sm font-normal">Sisa Kuota</h3>
            <p className="text-foreground text-base font-semibold mt-1">20</p>
          </div>

          <div className="mt-4 p-4 bg-background rounded-xl">
            <h3 className="text-mutedCS text-sm font-normal">Batas Beli</h3>
            <p className="text-foreground text-base font-semibold mt-1">
              4 Juni 2026
            </p>
          </div>

          <div className="mt-4 p-4 bg-background rounded-xl hidden">
            <h3 className="text-mutedCS text-sm font-normal">Pembuat</h3>
            <p className="text-foreground text-base font-semibold mt-1">Saya</p>
          </div>
        </section>
      </div>
      <section className="w-full border border-border bg-surface rounded-2xl p-6 my-6">
        <Button className="w-full h-16 text-xl font-medium" size="default">
          Beli
        </Button>
      </section>
    </div>
  );
};

export default DetailTicket;
