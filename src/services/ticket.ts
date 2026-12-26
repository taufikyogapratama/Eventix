"use server";
import { createClient } from "@/lib/supabase/server";
import getUser from "./getUser";
import { redirect } from "next/navigation";

export const getCreatedTickets = async () => {
  const user = await getUser();
  if (!user) {
    redirect("/login");
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tickets")
    .select()
    .eq("id_creator", user?.id)
    .order("event_date", { ascending: false });
  return { data, error };
};

const getPurchasedTicketsId = async () => {
  const user = await getUser();
  if (!user) {
    redirect("/login");
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("transactions")
    .select("id_ticket")
    .eq("id_buyer", user?.id);
  return { idTickets: data, errorIdTic: error };
};

export const getPurchasedTickets = async () => {
  const user = await getUser();
  if (!user) {
    redirect("/login");
  }
  const { idTickets, errorIdTic } = await getPurchasedTicketsId();
  const arrIdTickets = idTickets?.map((item) => item.id_ticket);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tickets")
    .select()
    .in("id_ticket", arrIdTickets);
  return { data, error };
};

export const getTicket = async (id: string) => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tickets")
    .select()
    .eq("id_ticket", id)
    .single();
  return { data, error };
};
