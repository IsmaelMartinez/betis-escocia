import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SeasonalBanner from "@/components/layout/SeasonalBanner";

interface LayoutProps {
  readonly children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-tartan-page text-tartan-navy flex flex-col">
      <Header />
      <SeasonalBanner />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
