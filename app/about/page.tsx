import React from "react";
import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import MissionVisionValues from "@/components/about/MissionVisionValues";
import OurStory from "@/components/about/OurStory";
import MilestonesTimeline from "@/components/about/MilestonesTimeline";
import LeadershipTeam from "@/components/about/LeadershipTeam";
import WhyWereDifferent from "@/components/about/WhyWereDifferent";
import OurImpact from "@/components/about/OurImpact";
import JoinCommunityCTA from "@/components/about/JoinCommunityCTA";

export const metadata: Metadata = {
  title: "About Us - Mission, Leadership & Impact | CounselDesk",
  description: "Learn about CounselDesk, India's trusted consultation platform connecting clients with verified Supreme Court advocates, chartered accountants, and corporate consultants.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-brand-white">
      {/* Section 1: Hero */}
      <AboutHero />

      {/* Section 2: Mission, Vision & Core Values */}
      <MissionVisionValues />

      {/* Section 3: Founding Story */}
      <OurStory />

      {/* Section 4: Key Milestones Timeline */}
      <MilestonesTimeline />

      {/* Section 5: Leadership Team */}
      <LeadershipTeam />

      {/* Section 6: Why We're Different & Comparison Matrix */}
      <WhyWereDifferent />

      {/* Section 7: Our Impact & Case Studies */}
      <OurImpact />

      {/* Section 8: Join Our Community CTA */}
      <JoinCommunityCTA />
    </div>
  );
}
