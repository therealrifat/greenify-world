import { Footer } from "../component/footer";
import Navbar from "../component/navbar";
import { getServerUserRole } from "@/lib/user";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getServerUserRole();

  return (
    <>
      <Navbar role={role} />
      {children}
      <Footer role={role} />
    </>
  );
}
