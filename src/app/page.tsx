"use client";

import LandingFooter from "@/components/landing/LandingFooter";
import LandingHero from "@/components/landing/LandingHero";
import LandingModules from "@/components/landing/LandingModules";
import LandingNav from "@/components/landing/LandingNav";
import LandingOnboardingVideo from "@/components/landing/LandingOnboardingVideo";
import LandingWorkflow from "@/components/landing/LandingWorkflow";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#000521] text-[#F4F7FF] theme-scrollbar overflow-x-hidden selection:bg-[#0E4EB2] selection:text-[#F4F7FF]">
      {/* Subtle hairline vertical structural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 ricoz-grid-lines opacity-100"
      />
      <div className="relative z-10">
        <LandingNav />
        <main>
          <LandingHero />
          <LandingOnboardingVideo />
          <LandingModules />
          <LandingWorkflow />
        </main>
        <LandingFooter />
      </div>
    </div>
  );
}
