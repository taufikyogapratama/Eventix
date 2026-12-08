"use client";
import { useCreatedTicket } from "@/hooks/useTicket";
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

const CreatedTicket = () => {
  const { data, isPending, error } = useCreatedTicket();
  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <>
      {data?.map((ticket: ticket) => {
        return <CardTickets ticket={ticket} />;
      })}
    </>
  );
};

export default CreatedTicket;
