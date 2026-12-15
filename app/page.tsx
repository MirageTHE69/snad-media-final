import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Splash from "@/components/Splash";
import Hero from "@/components/Hero";
import Ride from "@/components/Ride";
import Clients from "@/components/Clients";
import Cinema from "@/components/Cinema";
import Acronym from "@/components/Acronym";
import Milestones from "@/components/Milestones";
import Cast from "@/components/Cast";
import Contact from "@/components/Contact";

export const metadata: Metadata = pageMeta({
  title: "SNAD Media | Digital Marketing & Branding Agency in Vadodara",
  description: "SNAD Media is a creative, media and technology agency in Alkapuri, Vadodara. Branding, social media, ads, websites and print for 500+ brands.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Splash />
      <main>
        <Hero />
        <div className="border-strip" aria-hidden="true" />
        <Clients />
        <Ride />
        <Cinema />
        <Acronym />
        <Milestones />
        <Cast />
        <Contact />
      </main>
    </>
  );
}
