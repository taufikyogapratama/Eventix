"use client";
import { Button } from "@/components/ui/button";
import useCopy from "@/hooks/useCopy";
import { useGetTicket } from "@/hooks/useTicket";
import {
  formatDateWIB,
  formatTimeFromTimestampWIB,
  formatTimeString,
} from "@/utils/formatDateWIB";
import { ArrowLeft, Calendar, Check, Clock, Copy, MapPin } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type props = {
  id: string;
};

const DetailTicket = (props: props) => {
  const searchParams = useSearchParams();
  const from = searchParams.get("from");

  const { data, isPending, error } = useGetTicket(props.id);
  if (error) {
    console.log("error: ", error);
  }

  // console.log(typeof data.id_ticket);
  const { handleCopy, isCopied } = useCopy(props.id);

  if (isPending) {
    return <h1>Memuat</h1>;
  }
  return (
    <div className="px-6 max-w-280 mx-auto">
      <div className="py-6 inline-block">
        <Link
          href={`/${from}`}
          className="flex items-center gap-1.5 hover:text-accentCS text-sm font-medium"
        >
          <ArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      <section>
        <h1 className="text-foreground text-3xl font-bold">
          {data.event_name}
        </h1>
      </section>

      <section className="flex flex-wrap items-center gap-3 mt-4">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <Calendar size={20} />
          {formatDateWIB(data.event_date, true)}
        </div>
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <Clock size={20} />
          {formatTimeFromTimestampWIB(data.event_date)} -{" "}
          {formatTimeString(data.end_time)}
        </div>
        <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
          <MapPin size={20} />
          {data.event_location ? data.event_location : "Online"}
        </div>
      </section>

      <div className="metadata grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <article className="description p-6 border border-border bg-surface rounded-2xl h-full">
          <h2 className="text-lg font-bold text-foreground">Deskripsi Acara</h2>
          <p className="mt-4 text-foreground text-base font-normal">
            {data.description}
          </p>
        </article>

        <section className="ticketData p-6 border border-border bg-surface rounded-2xl h-full">
          <h2 className="text-lg font-bold text-foreground">Informasi Tiket</h2>
          <div className="mt-4 p-4 bg-background rounded-xl">
            <h3 className="text-mutedCS text-sm font-normal">Kode Tiket</h3>
            <p className="flex items-center justify-between text-foreground text-base font-semibold mt-1">
              {data.id_ticket}
              <Button
                className={`w-auto flex gap-2 ${isCopied ? "bg-success/40! text-success-fg!" : ""}`}
                variant="outline"
                size="small"
                onClick={handleCopy}
              >
                {isCopied ? <Check /> : <Copy />}
              </Button>
            </p>
          </div>

          <div className="mt-4 p-4 bg-background rounded-xl">
            <h3 className="text-mutedCS text-sm font-normal">Sisa Kuota</h3>
            <p className="text-foreground text-base font-semibold mt-1">
              {data.quantity_sold === null
                ? data.quota
                : data.quota - data.quantity_sold}
            </p>
          </div>

          <div className="mt-4 p-4 bg-background rounded-xl">
            <h3 className="text-mutedCS text-sm font-normal">Batas Beli</h3>
            <p className="text-foreground text-base font-semibold mt-1">
              {formatDateWIB(data.purchase_deadline, false)}
            </p>
          </div>

          <div className="mt-4 p-4 bg-background rounded-xl hidden">
            <h3 className="text-mutedCS text-sm font-normal">Pembuat</h3>
            <p className="text-foreground text-base font-semibold mt-1">
              belum buat func ambil user dengan idnya
            </p>
          </div>
        </section>
      </div>
      <section className="w-full border border-border bg-surface rounded-2xl p-6 my-6">
        <Button className="w-full md:h-16! text-xl font-medium" size="default">
          Beli
        </Button>
      </section>
    </div>
  );
};

export default DetailTicket;
