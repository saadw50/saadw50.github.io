import type { Metadata } from "next";
import Link from "next/link";
import Lightbox from "@/components/Lightbox";
import Photo from "@/components/Photo";
import Nav from "@/components/Nav";
import ProjectPageHeader from "@/components/ProjectPageHeader";
import ScopeInstrument from "@/components/ScopeInstrument";
import Research from "@/components/sections/Research";
import { Footer } from "@/components/sections/Simple";

export const metadata: Metadata = {
  title: "EchoArray · 40 kHz ultrasonic imager · Shad Ebny Wahid",
  description: "Explore an ESP32 ultrasonic array and its custom PCBs. Compare one transmitter with seven recorded channels to see why one target produced three peaks.",
  alternates: { canonical: "/projects/ultrasonic-imager/" },
};

export default function UltrasonicImagerPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main" tabIndex={-1}>
        <ProjectPageHeader
          eyebrow="Flagship 01 · 40 kHz phased array"
          title="EchoArray ultrasonic imager"
          summary="I designed two PCBs and programmed an ESP32 to control eight 40 kHz transmitters. A single receiver captures the echoes so I can map range and direction without rotating the array."
        >
          <Link className="btn primary" href="#recorded-scan">See the 60 cm test</Link>
          <Link className="btn" href="#research">Hardware and measurements</Link>
          <Link className="btn" href="/projects/assistive-car/">Next project · Assistive car</Link>
        </ProjectPageHeader>

        <section className="project-live" id="recorded-scan" aria-labelledby="recorded-h">
          <div className="project-live-head">
            <span className="label">Recorded echoes<br />9 September 2026</span>
            <div>
              <h2 id="recorded-h">Why did one target produce three peaks?</h2>
              <p>I placed a reflector 60 cm straight ahead and fired each transmitter in turn. With TX2 alone, I could see the range but had little information about direction.</p>
            </div>
          </div>
          <div className="echo-result">
            <figure>
              <Photo
                name="echoarray_60cm"
                className="shot"
                eager
                alt="At 60 cm, TX2 alone produces a horizontal band. Combining seven channels reveals three bright spots near −31°, 0° and +31°."
                sizes="(max-width: 860px) calc(100vw - 40px), 650px"
                zoomCaption="Recorded echoes · 60 cm, run A. Each map uses its own peak as 0 dB. The cross marks the reference target."
              />
              <figcaption>TX2 alone (left) and the seven-channel H-matrix reconstruction (right). Each map uses its own peak as 0 dB. Compare the positions and shapes.</figcaption>
            </figure>
            <div className="echo-finding">
              <Photo
                name="echoarray_boards"
                className="shot"
                eager
                alt="Eight transmitters spaced 17 mm apart on one PCB and a separate receiver on the right"
                sizes="(max-width: 860px) calc(100vw - 40px), 370px"
                zoomCaption="The 17 mm spacing between transmitter centres is nearly twice the wavelength of the 40 kHz sound."
              />
              <p>I combined seven channels after calibration excluded TX3. The central peak landed at <strong>60 cm and 0°</strong>. Two more appeared near <strong>±31°</strong>.</p>
              <p>At 17 mm, the transmitter spacing is nearly twice the wavelength. Different directions can produce similar phase patterns. These extra peaks are consistent with grating lobes.</p>
              <a href="https://www.linkedin.com/posts/shad-ebny-wahid-061756434_pcbdesign-embeddedsystems-ultrasonics-ugcPost-7540074227085815809-2bSX/">Read my bench notes on LinkedIn</a>
            </div>
          </div>
          <details className="echo-method">
            <summary>How I reconstructed the image</summary>
            <p>The H matrix models the response expected at each range and angle. I compared the recorded echoes with each modelled response using a normalised matched filter. Calibration used the same recording sessions, so the centre peak illustrates the method. Measuring accuracy requires independent tests.</p>
          </details>
        </section>

        <section className="project-live" aria-labelledby="live-scan-h">
          <div className="project-live-head">
            <span className="label">Simulation</span>
            <div>
              <h2 id="live-scan-h">Try a simulated sweep</h2>
              <p>This interactive model shows how a sweep builds a range–angle image. The bench measurements follow below.</p>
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
