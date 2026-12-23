import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SiteChrome from "@/components/layout/SiteChrome";

interface LayoutProps {
  readonly children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-tartan-page text-tartan-navy flex flex-col">
      <SiteChrome>
        <Header />
      </SiteChrome>
      <main className="flex-1">{children}</main>
      <SiteChrome>
        <Footer />
      </SiteChrome>
    </div>
  );
}
