"use client";
import { usePurchasedTicket } from "@/hooks/useTicket";
import CardTickets from "./CardTickets";

type ticket = {
  description: string;
  end_time: string;
  event_date: string;
  event_location: string | null;
  event_name: string;
  event_type: string;
  id_creator: string;
  id_ticket: string;
  price: number;
  purchase_deadline: string;
  quantity_sold: number | null;
  quota: number;
};

const PurchasedTickets = () => {
  const { data, isPending, error } = usePurchasedTicket();
  if (isPending) return <p className="text-center mt-20">Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (data?.length === 0)
    return <p className="text-center mt-20">Belum ada tiket yang dibuat</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {data?.map((ticket: ticket) => {
        return <CardTickets ticket={ticket} />;
      })}
    </div>
  );
};

export default PurchasedTickets;
