"use client";
import {
  getCreatedTickets,
  getPurchasedTickets,
  getTicket,
} from "@/services/ticket";
import { useQuery } from "@tanstack/react-query";

export const useCreatedTicket = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["tickets_created"],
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

export const usePurchasedTicket = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["tickets_purchased"],
    queryFn: async () => {
      const { data, error } = await getPurchasedTickets();
      if (error) {
        throw new Error(error.message);
      }
      return data ?? [];
    },
  });
  return { data, isPending, error };
};

export const useGetTicket = (id: string) => {
  const { data, isPending, error } = useQuery({
    queryKey: ["tickets", "detail", id],
    queryFn: async () => {
      const { data, error } = await getTicket(id);
      if (error) {
        throw new Error(error.message);
      }
      return data ?? [];
    },
  });
  return { data, isPending, error };
};
