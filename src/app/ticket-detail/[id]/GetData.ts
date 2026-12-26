import { useGetTicket } from "@/hooks/useTicket";

const GetData = (id: string) => {
  const { data, isPending, error } = useGetTicket(id);
  return { data, isPending, error };
};

export default GetData;
