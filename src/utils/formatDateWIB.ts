// 1. Tanggal lengkap + Hari (opsional) -> "Senin, 7 Desember 2026" atau "7 Desember 2026"
export const formatDateWIB = (
  timestamp: string,
  includeDay = false,
): string => {
  if (!timestamp) return "-";
  return new Date(timestamp).toLocaleDateString("id-ID", {
    weekday: includeDay ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
};

// 2. Jam dari Timestamp (UTC -> WIB) -> "08:00"
export const formatTimeFromTimestampWIB = (timestamp: string): string => {
  if (!timestamp) return "-";
  const time = new Date(timestamp).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });
  // locale id-ID biasanya memakai titik (08.00), diubah ke titik dua (08:00)
  return time.replace(".", ":");
};

// 3. Jam dari kolom tipe `time` ("11:00:00") -> "11:00"
export const formatTimeString = (timeStr: string | null): string => {
  if (!timeStr) return "-";
  return timeStr.slice(0, 5); // Mengambil 5 karakter pertama: "HH:mm"
};
