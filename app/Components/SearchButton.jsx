"use client";

import { useFormStatus } from "react-dom";

export default function SearchButton() {
  const status = useFormStatus();
  return (
    <button type="submit" className="cta">
      {status.pending ? "Searching..." : " Search"}
    </button>
  );
}
