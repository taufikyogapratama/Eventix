"use client";
import { useState } from "react";

const useCopy = (text: string) => {
  // Initial text
  const [textToCopy, setTextToCopy] = useState(text);
  // State to manage copied effect
  const [isCopied, setIsCopied] = useState(false);
  // State to manage notification visibility
  const [showNotification, setShowNotification] = useState(false);
  // State for the new input field
  const [newInputValue, setNewInputValue] = useState("");

  const handleCopy = async () => {
    try {
      // Copy text to clipboard
      await navigator.clipboard.writeText(textToCopy);
      setIsCopied(true); // Show "Copied!" effect
      setShowNotification(true); // Show notification
      // Remove "Copied!" text after 2 seconds
      setTimeout(() => setIsCopied(false), 2000);
      // Hide notification after 3 seconds
      setTimeout(() => setShowNotification(false), 3000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };
  return { handleCopy, isCopied };
};

export default useCopy;
