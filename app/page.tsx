import { PortfolioHero } from "@/components/marketing/portfolio-hero";
import { PortfolioWork } from "@/components/marketing/portfolio-work";
import { PortfolioAbout } from "@/components/marketing/portfolio-about";
import { PortfolioContact } from "@/components/marketing/portfolio-contact";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <PortfolioHero />
      <PortfolioWork />
      <PortfolioAbout />
      <PortfolioContact />
    </div>
  );
}
