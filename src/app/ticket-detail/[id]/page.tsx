import DetailTicket from "@/components/DetailTicket";

const TicketDetail = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  return (
    <>
      <DetailTicket id={id} />
    </>
  );
};

export default TicketDetail;
