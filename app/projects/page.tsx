import type { Metadata } from "next";
import Link from "next/link";
import Lightbox from "@/components/Lightbox";
import Nav from "@/components/Nav";
import ProjectPageHeader from "@/components/ProjectPageHeader";
import Awards from "@/components/sections/Awards";
import Boards from "@/components/sections/Boards";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import { About, Footer, Leadership, Toolkit } from "@/components/sections/Simple";

export const metadata: Metadata = {
  title: "Project archive · Shad Ebny Wahid",
  description: "PCB design, paid engineering work, magnetics, renewable-energy projects, awards, tools and leadership.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main" tabIndex={-1}>
        <ProjectPageHeader
          eyebrow="Complete portfolio"
          title="Project archive"
          summary="The supporting record behind the two flagship systems: background, PCB work, paid roles, engineering builds, awards, technical tools and leadership."
        >
          <Link className="btn primary" href="#power-electronics">Power electronics projects</Link>
          <Link className="btn" href="#boards">Browse PCB work</Link>
          <Link className="btn" href="/#work">Return to the flagships</Link>
        </ProjectPageHeader>

        <section id="power-electronics" aria-labelledby="power-electronics-title">
          <div className="sec-head">
            <span className="label">Selected work</span>
            <div>
              <h2 id="power-electronics-title">Power electronics</h2>
            </div>
          </div>
          <div className="grid">
            <article className="card">
              <span className="ref">Built &amp; tested</span>
              <h3>EI-core transformer</h3>
              <p>I hand-wound the transformer and used open- and short-circuit tests to extract its equivalent circuit and study losses and voltage regulation.</p>
              <Link href="#ei-core-transformer">See the transformer build</Link>
            </article>
            <article className="card">
              <span className="ref">Designed &amp; simulated</span>
              <h3>GaN USB-C PD charger</h3>
              <p>I designed a four-layer active-clamp flyback board for a 65 W output target and prepared the layout, switching simulation and fabrication files.</p>
              <Link href="#gan-charger">See the charger layout and test status</Link>
              <Link href="/blogs/gan-charger-design-before-prototype/">Read the charger design notes</Link>
            </article>
          </div>
        </section>

        <About />
        <Boards />
        <Experience />
        <Projects />
        <Awards />
        <Toolkit />
        <Leadership />
      </main>
      <Footer />
      <Lightbox />
    </>
  );
}
