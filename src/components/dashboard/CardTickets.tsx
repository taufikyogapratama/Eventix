"use client";
import { useCreatedTicket } from "@/hooks/useTicket";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Status from "@/components/Status";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import formatDateWIB from "@/utils/formatDateWIB";
import { handleStatus } from "@/utils/handleStatus";
import getTimeFromDate from "@/utils/getTimeFromDate";
import useCopy from "@/hooks/useCopy";

const CardTickets = () => {
  const { data, isPending, error } = useCreatedTicket();
  // console.log(query.data);
  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <>
      {data?.map((ticket) => {
        const status = handleStatus(ticket.event_date, ticket.end_time);
        const copy = useCopy(ticket.id_ticket);
        return (
          <Card key={ticket.id_ticket} className="hover:shadow-md/10">
            <CardHeader className="">
              <CardTitle className="mb-0">
                <div className="flex items-center justify-between">
                  <p className="text-foreground text-base font-semibold">
                    {ticket.event_name}
                  </p>
                  <p className="text-mutedCS text-sm font-normal">
                    {formatDateWIB(ticket.event_date)}
                  </p>
                </div>
              </CardTitle>
            </CardHeader>
            <Table className="px-6">
              <TableBody>
                <TableRow className="hover:bg-transparent border-0">
                  <TableCell className="pl-5 w-1/3 text-mutedCS">
                    Lokasi
                  </TableCell>
                  <TableCell className="pr-5 w-2/3 font-medium">
                    {ticket.event_location ? ticket.event_location : "-"}
                  </TableCell>
                </TableRow>

                <TableRow className="hover:bg-transparent border-0">
                  <TableCell className="pl-5 w-1/3 text-mutedCS">Jam</TableCell>
                  <TableCell className="pr-5 w-2/3 font-medium">
                    {getTimeFromDate(ticket.event_date)}
                  </TableCell>
                </TableRow>

                <TableRow className="hover:bg-transparent border-0">
                  <TableCell className="pl-5 w-1/3 text-mutedCS">
                    Type
                  </TableCell>
                  <TableCell className="pr-5 w-2/3 font-medium">
                    {ticket.event_type}
                  </TableCell>
                </TableRow>
                <TableRow className="hover:bg-transparent border-0">
                  <TableCell className="pl-5 w-1/3 text-mutedCS">
                    Status
                  </TableCell>
                  <TableCell className="pr-5 w-2/3 font-normal">
                    <Status status={status} />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <hr />
            <div className="px-5 flex justify-end">
              <Button
                className="w-auto flex gap-2"
                variant="outline"
                size="small"
              >
                <Copy />
                Copy Link
              </Button>
            </div>
          </Card>
        );
      })}
    </>
  );
};

export default CardTickets;
