import { SITE_NAV } from "@/components/landing/content";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { siteTheme } from "@/components/landing/theme";

export default function PublicContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${siteTheme} flex min-h-screen flex-col`} suppressHydrationWarning>
      <Header nav={SITE_NAV} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
