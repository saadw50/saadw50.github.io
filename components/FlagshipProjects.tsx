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
          <h3>EchoArray ultrasonic imager</h3>
          <p>I built a 40 kHz array with an ESP32 and separate transmit and receive boards. In a bench test, a single reflector at 60 cm produced three peaks. The spacing between transmitters helps explain why.</p>
          <dl className="flagship-stats">
            <div><dt>split-board array</dt><dd>8 TX / 1 RX</dd></div>
            <div><dt>electrical timing RMS</dt><dd>{DELAY_FIT.rmseNs} ns</dd></div>
            <div><dt>real scan sector</dt><dd>±{SWEEP_DEG}°</dd></div>
          </dl>
          <Link className="flagship-link" href="/projects/ultrasonic-imager/">
            Explore EchoArray and the 60 cm test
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
