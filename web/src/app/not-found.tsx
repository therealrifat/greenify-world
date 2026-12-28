import type { Metadata } from "next";

import { NotFoundContent } from "@/components/not-found/not-found-content";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Greenify World",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
