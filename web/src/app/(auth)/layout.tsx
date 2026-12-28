import { redirect } from "next/navigation";

import { getDashboardHref } from "@/lib/dashboard";
import { getServerUserRole } from "@/lib/user";
import { Footer } from "../component/footer";
import Navbar from "../component/navbar";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getServerUserRole();
  if (role) {
    redirect(getDashboardHref(role));
  }

  return (
    <>
      <Navbar role={role} />
      {children}
      <Footer role={role} />
    </>
  );
}
