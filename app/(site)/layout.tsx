import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSessionUser } from "@/lib/auth";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  return (
    <>
      <Navbar role={user?.role ?? null} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
