"use client";

import { useState } from "react";

export default function ContactButton() {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Richard",
          message: "Hello from the button",
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      const data = await res.json();

      console.log("Success:", data);
    } catch (error) {
      console.error("API call failed:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="bg-cyan-500 text-white px-4 py-2 rounded"
    >
      {loading ? "Sending..." : "Send"}
    </button>
  );
}
