import Link from "next/link";
import AssistiveProjectPreview from "@/components/AssistiveProjectPreview";
import ScopeInstrument from "@/components/ScopeInstrument";
import { DELAY_FIT, SWEEP_DEG } from "@/lib/acoustics";

export default function FlagshipProjects() {
  return (
    <section id="work" className="home-flagships" aria-labelledby="work-h">
      <div className="flagship-heading">
        <span className="label">Selected systems</span>
        <div>
          <h2 id="work-h">Two flagship systems</h2>
          <p>Ultrasonic sensing and an assistive vehicle. Try the demonstrations, then open the project pages for hardware, results and testing details.</p>
        </div>
      </div>

      <div className="flagship-grid">
      <article className="flagship-row flagship-ultrasonic">
        <div className="flagship-visual"><ScopeInstrument compact /></div>
        <div className="flagship-copy">
          <span className="flagship-kicker">Flagship 01 · Transducer array</span>
          <h3>40 kHz ultrasonic imager</h3>
          <p>A 40 kHz sensing prototype with eight MOSFET-switched transmitters, a separate analog receiver, ESP32 timing control and a range-angle display.</p>
          <dl className="flagship-stats">
            <div><dt>split-board array</dt><dd>8 TX / 1 RX</dd></div>
            <div><dt>electrical timing RMS</dt><dd>{DELAY_FIT.rmseNs} ns</dd></div>
            <div><dt>real scan sector</dt><dd>±{SWEEP_DEG}°</dd></div>
          </dl>
          <Link className="flagship-link" href="/projects/ultrasonic-imager/">
            Explore transducer &amp; imager
          </Link>
        </div>
      </article>

      <AssistiveProjectPreview />
      </div>

      <div className="archive-callout">
        <span className="label">Beyond the flagships</span>
        <p>StrokeBand, charger designs, transformer tests and the solar tracker are in the project archive.</p>
        <Link className="btn" href="/projects/">Browse all projects</Link>
      </div>
    </section>
  );
}
