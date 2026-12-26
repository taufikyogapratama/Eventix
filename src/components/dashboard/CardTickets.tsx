"use client";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Status from "@/components/Status";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";
import { formatDateWIB } from "@/utils/formatDateWIB";
import { handleStatus } from "@/utils/handleStatus";
import getTimeFromDate from "@/utils/getTimeFromDate";
import useCopy from "@/hooks/useCopy";
import Link from "next/link";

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

type props = {
  ticket: ticket;
};

const CardTickets = (props: props) => {
  const status = handleStatus(props.ticket.event_date, props.ticket.end_time);

  const { handleCopy, isCopied } = useCopy(props.ticket.id_ticket);
  return (
    <Link
      href={`/ticket-detail/${props.ticket.id_ticket}?from=dashboard`}
      className="block h-full"
    >
      <Card key={props.ticket.id_ticket} className="h-full hover:shadow-md/10">
        <CardHeader className="">
          <CardTitle className="mb-0">
            <div className="flex items-center justify-between">
              <p className="text-foreground text-base font-semibold">
                {props.ticket.event_name}
              </p>
              <p className="text-mutedCS text-sm font-normal">
                {formatDateWIB(props.ticket.event_date)}
              </p>
            </div>
          </CardTitle>
        </CardHeader>
        <Table className="px-6">
          <TableBody>
            <TableRow className="hover:bg-transparent border-0">
              <TableCell className="pl-5 w-1/3 text-mutedCS">Lokasi</TableCell>
              <TableCell className="pr-5 w-2/3 font-medium">
                {props.ticket.event_location
                  ? props.ticket.event_location
                  : "-"}
              </TableCell>
            </TableRow>

            <TableRow className="hover:bg-transparent border-0">
              <TableCell className="pl-5 w-1/3 text-mutedCS">Jam</TableCell>
              <TableCell className="pr-5 w-2/3 font-medium">
                {getTimeFromDate(props.ticket.event_date)}
              </TableCell>
            </TableRow>

            <TableRow className="hover:bg-transparent border-0">
              <TableCell className="pl-5 w-1/3 text-mutedCS">Type</TableCell>
              <TableCell className="pr-5 w-2/3 font-medium">
                {props.ticket.event_type}
              </TableCell>
            </TableRow>
            <TableRow className="hover:bg-transparent border-0">
              <TableCell className="pl-5 w-1/3 text-mutedCS">Status</TableCell>
              <TableCell className="pr-5 w-2/3 font-normal">
                <Status status={status} />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <hr />
        <div className="px-5 flex justify-end">
          <Button
            className={`w-auto flex gap-2 ${isCopied ? "bg-success/40! text-success-fg!" : ""}`}
            variant="outline"
            size="small"
            onClick={handleCopy}
          >
            <Copy />
            {isCopied ? "Copied" : "Copy Link"}
          </Button>
        </div>
      </Card>
    </Link>
  );
};

export default CardTickets;
