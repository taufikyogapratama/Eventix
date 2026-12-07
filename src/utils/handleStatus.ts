export const handleStatus = (
  event_date: string,
  end_time: string,
): "Done" | "Active" => {
  const timeNow: Date = new Date();
  const justDateWIB = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
  }).format(new Date(event_date));

  const validEndTime = end_time || "23:59:59";
  const finishTime = new Date(`${justDateWIB}T${validEndTime}+07:00`);
  if (finishTime < timeNow) {
    return "Done";
  } else {
    return "Active";
  }
};
