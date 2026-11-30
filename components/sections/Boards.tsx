import type { CSSProperties } from "react";
import Link from "next/link";
import Photo from "@/components/Photo";
import StackupMini from "@/components/figures/StackupMini";
import { BOARDS } from "@/data/boards";

export default function Boards({ featured = false }: { featured?: boolean }) {
  const boards = featured ? BOARDS.filter((board) => ["wristband", "gan-charger"].includes(board.id)) : BOARDS;
  return (
    <section id={featured ? "pcb" : "boards"}>
      <div className="sec-head">
        <div className="label">PCB design</div>
        <div>
          <h2>{featured ? "Wearable and power designs" : "Boards I’ve designed"}</h2>
          <p className="sec-sub">{featured ? "Selected PCB work, from sensor acquisition to isolated power conversion." : "Built ultrasonic hardware, two StrokeBand revisions, a GaN charger layout and a preliminary battery-charger study. Each card states the completed work and current status."}</p>
          {featured && <Link className="flagship-link" href="/projects/#boards">See all PCB work and design status</Link>}
        </div>
      </div>
      <div className={`boards${featured ? " boards-featured" : ""}`}>
        {boards.map((b) => (
          <article className="bc" id={featured ? undefined : b.id} key={b.id}>
            {b.photo ? (
              <div className="bc-media" style={b.photo.focus ? ({ "--focus": b.photo.focus } as CSSProperties) : undefined}>
                <Photo name={b.photo.name} alt={b.photo.alt} sizes={featured ? "(max-width: 700px) calc(100vw - 40px), 510px" : "(max-width: 700px) calc(100vw - 40px), 340px"} zoomCaption={b.photo.caption} />
              </div>
            ) : (
              <div className="bc-media diagram"><StackupMini /></div>
            )}
            <div className="bc-t">
              <span className="ref">{b.kicker}</span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              {b.note && <p className="note">{b.note}</p>}
              <div className="chips">{b.chips.map((c) => <span key={c}>{c}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
