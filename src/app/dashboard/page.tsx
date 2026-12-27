import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import CreatedTickets from "@/components/dashboard/CreatedTickets";
import PurchasedTickets from "@/components/dashboard/PurchasedTickets";

const Dashboard = () => {
  return (
    <main className="pt-18">
      {/* <form action="/auth/signout" method="post">
        <button className="button block" type="submit">
          Sign out
        </button>
      </form> */}

      <div className="max-w-280 mx-auto px-6 md:flex items-center justify-between py-6">
        <div className="mb-4 md:mb-0">
          <h1 className="text-foreground text-[1.75rem] font-bold mb-0.5">
            Dashboard
          </h1>
          <p className="text-base font-normal text-mutedCS">
            Kelola tiket dan acara favoritmu di
            <br className="md:hidden" /> satu tempat.
          </p>
        </div>
        <div className="md:flex gap-4">
          <Link href="/create-ticket">
            <Button className="flex mb-4 md:mb-0 gap-2 justify-center items-center w-full md:w-auto">
              <Plus /> Buat Tiket
            </Button>
          </Link>
          <Link href="/search-ticket">
            <Button
              className="flex gap-2 justify-center items-center w-full md:w-auto"
              variant="outline"
            >
              <Search />
              Cari Tiket
            </Button>
          </Link>
        </div>
      </div>

      <Tabs defaultValue="Tiket Dibeli" className="max-w-280 mx-auto px-6">
        <TabsList variant="line">
          <TabsTrigger value="Tiket Dibeli">Tiket Dibeli</TabsTrigger>
          <TabsTrigger value="Tiket Dibuat">Tiket Dibuat</TabsTrigger>
        </TabsList>
        <TabsContent value="Tiket Dibeli" className="mt-6">
          <PurchasedTickets />
        </TabsContent>

        <TabsContent value="Tiket Dibuat" className="mt-6">
          <CreatedTickets />
        </TabsContent>
      </Tabs>
    </main>
  );
};

export default Dashboard;
