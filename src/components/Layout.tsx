import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import ScrollReveal from "./ScrollReveal";
import CTASection from "./CTASection";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ScrollToTop />
      <Navigation />
      <ScrollReveal />
      <main className="flex-1">{children}</main>
      <CTASection />
      <Footer />
    </div>
  );
};

export default Layout;