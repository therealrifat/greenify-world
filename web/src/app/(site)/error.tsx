"use client";

import { useEffect } from "react";

import { ServerErrorContent } from "@/components/status-pages/server-error-content";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ServerErrorContent onRetry={retry} variant="embedded" />;
}
