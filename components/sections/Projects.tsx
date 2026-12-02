import Photo from "@/components/Photo";

type Project = { id: string; ref: string; status: string; title: string; text: string; tags: string[]; photo: string; alt: string };

/* Hardware and power work first: it is what a power-electronics supervisor looks for. */
const MAIN: Project[] = [
  { id: "ei-core-transformer", ref: "Magnetics", status: "Built & tested", title: "EI-core transformer design and characterisation", text: "Designed and hand-wound an EI-core transformer, then used open-circuit and short-circuit tests to extract its equivalent circuit and study losses and voltage regulation.", tags: ["Magnetics", "OC/SC tests", "Power"], photo: "project_transformer", alt: "Hand-wound EI-core transformer held in the electrical-machines laboratory" },
  { id: "solar-tracker", ref: "Renewable energy", status: "2nd place", title: "Single-axis solar tracker", text: "An ESP32-controlled solar panel that turns on one axis to follow the light. The build combines light sensors, a servo, battery power and a small panel. It placed second in the Department of EEE project competition.", tags: ["ESP32", "Solar PV", "Servo control"], photo: "project_solar", alt: "Solar-tracker prototype with a small panel, servo, ESP32, breadboard and battery" },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="sec-head">
        <div className="label">Projects</div>
        <div className="prose"><h2>Engineering projects</h2></div>
      </div>
      <div className="grid">
        {MAIN.map((p) => (
          <article className="card project-photo-card" id={p.id} key={p.id}>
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
