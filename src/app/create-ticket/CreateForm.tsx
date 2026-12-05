"use client";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon } from "lucide-react";
import React, { useActionState, useState } from "react";
import createTicket from "./action";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

type props = {
  activation: boolean;
};

export type CreateTicketState = {
  event_name: string;
  event_date: string;
  start_time: string;
  end_time: string;
  event_type: string;
  event_location: string;
  description: string;
  purchase_deadline: string;
  quota: number | undefined;
  price: number | undefined;
  errorZod?: {
    event_name?: string[];
    event_date?: string[];
    start_time?: string[];
    event_type?: string[];
    quota?: string[];
    description?: string[];
    purchase_deadline?: string[];
    price?: string[];
    id_creator?: string[];
    end_time?: string[];
    event_location?: string[];
  };
};

const CreateForm = (props: props) => {
  // State for date picker input date event start
  const [openDate, setOpenDate] = React.useState(false);
  const [dateEvent, setDateEvent] = React.useState<Date | undefined>(
    new Date(),
  );
  const [monthEvent, setMonthEvent] = React.useState<Date | undefined>(
    dateEvent,
  );
  const [valueDate, setValueDate] = React.useState(formatDate(dateEvent));
  // State for date picker input date event end

  // State for date picker input purchase deadline start
  const [openPurcDeadline, setOpenPurcDeadline] = React.useState(false);
  const [datePurcDeadline, setDatePurcDeadline] = React.useState<
    Date | undefined
  >(new Date());
  const [monthPurcDeadline, setMonthPurcDeadline] = React.useState<
    Date | undefined
  >(datePurcDeadline);
  const [valuePurcDeadline, setValuePurcDeadline] = React.useState(
    formatDate(datePurcDeadline),
  );
  // State for date picker input purchase deadline end

  const state: CreateTicketState = {
    event_name: "",
    event_date: "",
    start_time: "",
    end_time: "",
    event_type: "online",
    event_location: "",
    description: "",
    purchase_deadline: "",
    quota: undefined,
    price: undefined,
    errorZod: {},
  };

  const [responseState, createTicketFn, isPending] = useActionState(
    createTicket,
    state,
  );

  const items = [
    { label: "online", value: "online" },
    { label: "offline", value: "offline" },
  ];

  const [type, setType] = useState("online");

  const valueTypeEvent = (val: string) => {
    setType(val);
  };

  return (
    <form>
      <Field className="mb-4">
        <FieldLabel htmlFor="event_name">
          Nama Acara<span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          id="event_name"
          type="text"
          name="event_name"
          defaultValue={responseState.event_name}
          placeholder="Masukkan nama acara"
          required
        />
      </Field>
      <div className="flex gap-4 flex-wrap mb-4">
        <div className="w-full sm:flex-2">
          <Field>
            <FieldLabel htmlFor="event_date">
              Tanggal Acara<span className="text-destructive">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="event_date"
                value={valueDate}
                defaultValue={responseState.event_date}
                // placeholder="June 01, 2025"
                required
                name="event_date"
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  setValueDate(e.target.value);
                  if (isValidDate(date)) {
                    setDateEvent(date);
                    setMonthEvent(date);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setOpenDate(true);
                  }
                }}
              />
              <InputGroupAddon align="inline-end">
                <Popover open={openDate} onOpenChange={setOpenDate}>
                  <PopoverTrigger
                    render={
                      <InputGroupButton
                        id="date-picker-date-event"
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Select date"
                      >
                        <CalendarIcon />
                        <span className="sr-only">Select date</span>
                      </InputGroupButton>
                    }
                  />
                  <PopoverContent
                    className="w-auto overflow-hidden p-0"
                    align="end"
                    alignOffset={-8}
                    sideOffset={10}
                  >
                    <Calendar
                      mode="single"
                      selected={dateEvent}
                      month={monthEvent}
                      onMonthChange={setMonthEvent}
                      disabled={{ before: new Date() }}
                      onSelect={(date) => {
                        setDateEvent(date);
                        setValueDate(formatDate(date));
                        setOpenDate(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>

        <div className="flex w-full sm:w-auto sm:flex-2 gap-4">
          <div className="flex-1">
            <Field>
              <FieldLabel htmlFor="start_time">
                Waktu Mulai<span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                type="time"
                id="start_time"
                name="start_time"
                step="1"
                required
                defaultValue={responseState.start_time}
                className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              <FieldError
                errors={[{ message: responseState.errorZod?.start_time?.[0] }]}
              />
            </Field>
          </div>

          <div className="flex-1">
            <Field>
              <FieldLabel htmlFor="end_time">Waktu Selesai</FieldLabel>
              <Input
                type="time"
                id="end_time"
                name="end_time"
                step="1"
                defaultValue={responseState.end_time}
                className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              <FieldError
                errors={[{ message: responseState.errorZod?.end_time?.[0] }]}
              />
            </Field>
          </div>
        </div>
      </div>

      <Field className="mb-4">
        <FieldLabel htmlFor="type">Type</FieldLabel>
        <input type="hidden" name="event_type" value={type} />
        <Select
          // name="event_type"
          items={items}
          id="type"
          value={type}
          defaultValue={responseState.event_type}
          onValueChange={(val) => {
            valueTypeEvent(val as string);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field>
        <FieldLabel
          htmlFor="event_locatiion"
          className={`${type === "online" ? "hidden" : ""}`}
        >
          Lokasi acara<span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          id="event_locatiion"
          type="text"
          name="event_location"
          placeholder="Masukkan lokasi acara"
          defaultValue={responseState.event_location}
          className={`${type === "online" ? "hidden" : "mb-4"}`}
          disabled={type === "online"}
          required={type === "offline"}
        />
      </Field>

      <Field className="mb-4">
        <FieldLabel htmlFor="description">Deskripsi Acara</FieldLabel>
        <Textarea
          id="description"
          placeholder="Jelaskan detail acara, agenda, pembicara, dll."
          name="description"
          defaultValue={responseState.description}
          maxLength={2000}
          rows={6}
        />
        <FieldDescription>Opsional. Maksimal 2000 karakter.</FieldDescription>
      </Field>

      <Field className="mb-4">
        <FieldLabel htmlFor="purchase-deadline">
          Batas Pembelian<span className="text-destructive">*</span>
        </FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="purchase-deadline"
            value={valuePurcDeadline}
            defaultValue={responseState.purchase_deadline}
            // placeholder="June 01, 2025"
            required
            name="purchase-deadline"
            onChange={(e) => {
              const date = new Date(e.target.value);
              setValuePurcDeadline(e.target.value);
              if (isValidDate(date)) {
                setDatePurcDeadline(date);
                setMonthPurcDeadline(date);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setOpenPurcDeadline(true);
              }
            }}
          />
          <InputGroupAddon align="inline-end">
            <Popover open={openPurcDeadline} onOpenChange={setOpenPurcDeadline}>
              <PopoverTrigger
                render={
                  <InputGroupButton
                    id="date-picker-purchase-deadline"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Select date"
                  >
                    <CalendarIcon />
                    <span className="sr-only">Select date</span>
                  </InputGroupButton>
                }
              />
              <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="end"
                alignOffset={-8}
                sideOffset={10}
              >
                <Calendar
                  mode="single"
                  selected={datePurcDeadline}
                  month={monthPurcDeadline}
                  onMonthChange={setMonthPurcDeadline}
                  disabled={{
                    after: new Date(valueDate),
                    before: new Date(new Date().setHours(0, 0, 0, 0)),
                  }}
                  onSelect={(date) => {
                    setDatePurcDeadline(date);
                    setValuePurcDeadline(formatDate(date));
                    setOpenPurcDeadline(false);
                  }}
                />
              </PopoverContent>
            </Popover>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <div className="flex w-full sm:w-auto sm:flex-2 gap-4">
        <div className="flex-1">
          <Field>
            <FieldLabel htmlFor="quota">Kuota Tiket</FieldLabel>
            <Input
              id="quota"
              type="number"
              placeholder="default 50"
              defaultValue={responseState.quota}
              name="quota"
            />
          </Field>
        </div>

        <div className="flex-1">
          <Field>
            <FieldLabel htmlFor="price">
              Harga Tiket (Rp)<span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="price"
              type="number"
              name="price"
              defaultValue={responseState.price}
              placeholder={props.activation ? "example: 25000" : "Gratis"}
              disabled={!props.activation}
              required
            />
            <FieldDescription className={props.activation ? "hidden" : ""}>
              Aktifkan pencairan dana di Pengaturan untuk mengatur harga.
            </FieldDescription>
          </Field>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full mt-10"
        formAction={createTicketFn}
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Spinner /> Sedang Diproses
          </>
        ) : (
          "Buat Tiket"
        )}
      </Button>
    </form>
  );
};

export default CreateForm;
