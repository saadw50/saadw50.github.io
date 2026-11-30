import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ProjectPageHeader from "@/components/ProjectPageHeader";
import Blogs from "@/components/sections/Blogs";
import { Footer } from "@/components/sections/Simple";

export const metadata: Metadata = {
  title: "Blogs · Shad Ebny Wahid",
  description: "Project notes on ultrasonic sensing, wearable PCB design and power electronics by Shad Ebny Wahid.",
  alternates: { canonical: "/blogs/" },
};

export default function BlogsPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main" tabIndex={-1}>
        <ProjectPageHeader eyebrow="Blogs" title="Notes from my engineering projects" summary="I write about the circuits I design, what I find on the bench and which results still need testing." />
        <Blogs standalone />
      </main>
      <Footer />
    </>
  );
}
