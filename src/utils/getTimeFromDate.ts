const getTimeFromDate = (date: string): string => {
  const safeFormat = date.replace(" ", "T").replace(/\+00$/, "+00:00");
  const dateWIB = new Date(safeFormat);
  const timeWib = dateWIB
    .toLocaleTimeString("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    .replace(".", ":");
  return timeWib;
};

export default getTimeFromDate;
