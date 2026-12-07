"use client";
import { getCreatedTickets } from "@/services/ticket";
import { useQuery } from "@tanstack/react-query";

export const useCreatedTicket = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["tickets"],
    queryFn: async () => {
      const { data, error } = await getCreatedTickets();
      if (error) {
        throw new Error(error.message);
      }
      return data ?? [];
    },
  });
  return { data, isPending, error };
};
