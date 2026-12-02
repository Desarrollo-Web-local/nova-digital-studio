import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import Portfolio, { PortfolioContent, PortfolioSkeleton } from "@/components/Portfolio";
import Profile from "@/components/Profile";
import Plans from "@/components/Plans";
import Reviews, { ReviewsContent, ReviewsSkeleton } from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar logo={<Logo />} />
      <main className="flex-1">
        <Hero />
        <ValueProps />
        <Portfolio>
          <Suspense fallback={<PortfolioSkeleton />}>
            <PortfolioContent />
          </Suspense>
        </Portfolio>
        <Profile />
        <Plans />
        <Reviews>
          <Suspense fallback={<ReviewsSkeleton />}>
            <ReviewsContent />
          </Suspense>
        </Reviews>
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollReveal />
    </>
  );
}
