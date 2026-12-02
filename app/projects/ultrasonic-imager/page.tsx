import type { Metadata } from "next";
import Link from "next/link";
import Lightbox from "@/components/Lightbox";
import Nav from "@/components/Nav";
import ProjectPageHeader from "@/components/ProjectPageHeader";
import ScopeInstrument from "@/components/ScopeInstrument";
import Research from "@/components/sections/Research";
import { Footer } from "@/components/sections/Simple";
import { OFFSET_CM, TARGET_MEAS_CM, TARGET_TRUE_CM } from "@/lib/acoustics";

export const metadata: Metadata = {
  title: "40 kHz ultrasonic transducer array & 2D imager · Shad Ebny Wahid",
  description: "Hardware, measurements, beamforming, imaging results and evidence boundaries for an 8-TX, 1-RX air-coupled ultrasonic imager.",
  alternates: { canonical: "/projects/ultrasonic-imager/" },
};

export default function UltrasonicImagerPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main" tabIndex={-1}>
        <ProjectPageHeader
          eyebrow="Flagship 01 · Transducer array"
          title="40 kHz transducer array & 2D imager"
          summary={`An 8-transmitter, 1-receiver imager with separate transmit and receive boards. In one bench scan, the imager placed a target at ${TARGET_MEAS_CM} cm when its known range was ${TARGET_TRUE_CM} cm. The ${OFFSET_CM} cm offset is the starting point for timing calibration.`}
        >
          <Link className="btn primary" href="#fig2">See the measured scan</Link>
          <Link className="btn" href="#research">Read the technical record</Link>
          <Link className="btn" href="/projects/assistive-car/">Next: assistive car</Link>
        </ProjectPageHeader>

        <section className="project-live" aria-labelledby="live-scan-h">
          <div className="project-live-head">
            <span className="label">Interactive orientation</span>
            <div>
              <h2 id="live-scan-h">Explore the simulated scan</h2>
              <p>The browser demo shows how an ideal array sweeps and detects simulated targets. The dashed wedge marks the real imager&apos;s sweep.</p>
            </div>
          </div>
          <ScopeInstrument />
        </section>

        <Research />
      </main>
      <Footer />
      <Lightbox />
    </>
  );
}
