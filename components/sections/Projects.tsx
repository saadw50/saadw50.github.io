import Link from "next/link";
import Photo from "@/components/Photo";

type Project = { ref: string; status: string; title: string; text: string; tags: string[]; photo: string; alt: string };

/* Hardware and power work first: it is what a power-electronics supervisor looks for. */
const MAIN: Project[] = [
  { ref: "Magnetics", status: "Built & tested", title: "EI-core transformer design and characterisation", text: "Designed and hand-wound an EI-core transformer, then used open-circuit and short-circuit tests to extract its equivalent circuit and study losses and voltage regulation.", tags: ["Magnetics", "OC/SC tests", "Power"], photo: "project_transformer", alt: "Hand-wound EI-core transformer held in the electrical-machines laboratory" },
  { ref: "Renewable energy", status: "2nd place", title: "Single-axis solar tracker", text: "An ESP32-controlled solar panel that turns on one axis to follow the light. The build combines light sensors, a servo, battery power and a small panel. It placed second in the Department of EEE project competition.", tags: ["ESP32", "Solar PV", "Servo control"], photo: "project_solar", alt: "Solar-tracker prototype with a small panel, servo, ESP32, breadboard and battery" },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="sec-head">
        <div className="label">Projects</div>
        <div className="prose"><h2>Engineering projects</h2></div>
      </div>
      <article className="echo-feature">
        <Photo
          name="echoarray_boards"
          alt="EchoArray transmitter board with eight transducers beside the smaller receiver board"
          sizes="(max-width: 860px) calc(100vw - 40px), 490px"
          zoomCaption="EchoArray · Eight switched 40 kHz channels on the left and a single ultrasonic receiver on the right."
        />
        <div>
          <span className="ref">Ultrasonics · Bench test</span>
          <h3>EchoArray</h3>
          <p>I designed these two PCBs to steer ultrasound electronically. See how one reflector produced three peaks in a 60 cm test.</p>
          <Link href="/projects/ultrasonic-imager/#recorded-scan">Compare the recorded echoes</Link>
        </div>
      </article>
      <div className="grid">
        {MAIN.map((p) => (
          <article className="card project-photo-card" key={p.title}>
            <div className={`project-photo project-photo-${p.photo}`}>
              <Photo name={p.photo} alt={p.alt} sizes="(max-width: 860px) calc(100vw - 40px), 510px" zoomCaption={p.title} />
            </div>
            <div className="top"><span className="ref">{p.ref}</span><span className="status">{p.status}</span></div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
