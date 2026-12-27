import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import Link from "next/link";

const SearchTicket = () => {
  return (
    <main className="pt-18">
      <div className="max-w-280 mx-auto px-6">
        <div className="py-6 inline-block">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 hover:text-accentCS text-sm font-medium"
          >
            <ArrowLeft size={17} />
            Kembali
          </Link>
        </div>
        <section className="mt-10 border border-border bg-surface rounded-xl p-8 text-center">
          <h1 className="mb-2 text-foreground text-4xl font-bold">
            Cari Tiket
          </h1>
          <p className="text-mutedCS text-base font-normal mb-8">
            Masukkan kode tiket untuk menemukan detail acara.
          </p>
          <form className="flex items-center flex-col md:flex-row gap-4">
            <input
              type="text"
              required
              placeholder="Masukkan kode tiket"
              className="md:flex-5 border rounded-md h-12 px-3 w-full md:w-auto"
            />
            <Button
              type="submit"
              className="flex-1 bg-accentCS h-12 rounded-md w-full md:w-auto"
            >
              Cari
            </Button>
          </form>
        </section>

        <Link href="">
          <section className="mt-8 border border-border bg-surface rounded-xl p-8 flex items-center flex-col sm:flex-row gap-5">
            <p>Nama Tiket</p>
            <p className="flex items-center gap-2">
              <Calendar size={20} />7 Desember 2026
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={20} /> lk 3.4 kampus 1 uty
            </p>
          </section>
        </Link>
      </div>
    </main>
  );
};

export default SearchTicket;
