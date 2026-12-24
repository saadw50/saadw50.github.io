import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProjectPageHeader from "@/components/ProjectPageHeader";
import AssistivePaper from "@/components/sections/AssistivePaper";
import { Footer } from "@/components/sections/Simple";

export const metadata: Metadata = {
  title: "Assistive car & lane-direction classification · Shad Ebny Wahid",
  description: "Bilingual project brief on Joity's lane-direction classifier, reviewed track frames, and laptop CPU replay.",
  alternates: { canonical: "/projects/assistive-car/" },
};

export default function AssistiveCarPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main" tabIndex={-1}>
        <ProjectPageHeader
          eyebrow="Flagship 02 · Assistive vehicle"
          title="Assistive car & lane-direction classification"
          summary="Joity combines U-Net segmentation and sliding-window tracking to classify right bends and straight track views."
        >
          <Link className="btn primary" href="#assistive-system">Open the bilingual system brief</Link>
          <Link className="btn" href="/projects/ultrasonic-imager/">View transducer project</Link>
        </ProjectPageHeader>

        <AssistivePaper />
      </main>
      <Footer />
    </>
  );
}
