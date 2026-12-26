import Navbar from "@/components/navbar/Navbar";
import requireUser from "@/utils/requireUser";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Ticket | Eventix",
  description: "Periksa data tiket",
};

const DetailTicketLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const user = await requireUser();
  return (
    <>
      <Navbar variant={user ? "user" : "guest"} />
      <main className="pt-18">{children}</main>
    </>
  );
};

export default DetailTicketLayout;
