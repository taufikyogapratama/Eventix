"use client";
import { selectTicket } from "@/services/ticket";
import { useQuery } from "@tanstack/react-query";

export const getTicket = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["tickets"],
    queryFn: async () => {
      const { data, error } = await selectTicket();
      if (error) {
        throw new Error(error.message);
      }
      return data ?? [];
    },
  });
  return { data, isPending, error };
};
