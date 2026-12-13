"use client";

import "./globals.css";
import { useEffect } from "react";
import { inter } from "@/app/fonts";
import ErrorPage from "@/app/error-page";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg text-fg2 antialiased">
        <ErrorPage digest={error.digest} reset={reset} />
      </body>
    </html>
  );
}
