"use client";

import { useEffect } from "react";

import { ServerErrorContent } from "@/components/status-pages/server-error-content";
import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <title>500 - Server Error | Greenify World</title>
      </head>
      <body className="min-h-full flex flex-col">
        <div className="flex-1">
          <ServerErrorContent onRetry={retry} />
        </div>
      </body>
    </html>
  );
}
