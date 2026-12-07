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
