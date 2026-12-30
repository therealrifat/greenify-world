import type { Metadata } from "next";

import Navbar from "@/app/component/navbar";
import { Footer } from "@/app/component/footer";
import { NotFoundContent } from "@/components/not-found/not-found-content";
import { getServerUserRole } from "@/lib/user";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Greenify World",
  description: "The page you are looking for could not be found.",
};

export default async function NotFound() {
  const role = await getServerUserRole();

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar role={role} />
      <NotFoundContent />
      <Footer role={role} />
    </div>
  );
}
