import { useState } from "react";

const useCopy = async (code: string) => {
  const [tersalin, setTersalin] = useState(false);
  await navigator.clipboard.writeText(code);
  setTersalin(true);
  setTimeout(() => setTersalin(false), 2000);
};
export default useCopy;
