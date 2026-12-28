import Image from "next/image";
import { CalendarCheck, SearchCheck, MessagesSquare, SprayCan, Wrench, BadgeCheck, KeyRound } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import "./Process.css";

export const processSteps = [
  { icon: CalendarCheck, title: "Appointment Booking", desc: "Choose your service and slot online in under two minutes." },
  { icon: SearchCheck, title: "Vehicle Inspection", desc: "Paint, panels and cabin assessed under studio lighting." },
  { icon: MessagesSquare, title: "Service Consultation", desc: "A clear plan and quote — agreed before any work starts." },
  { icon: SprayCan, title: "Surface Preparation", desc: "Wash, decontamination and correction prep to a perfect base." },
  { icon: Wrench, title: "Professional Treatment", desc: "Film, coating or detailing applied with methodical craft." },
  { icon: BadgeCheck, title: "Final Quality Inspection", desc: "Every panel re-checked; nothing leaves half-finished." },
  { icon: KeyRound, title: "Vehicle Handover", desc: "Walkthrough, care guidance and keys returned with pride." },
];
export default function Process() {
  return (
    <section id="process" className="section process-sec">
      <div className="container">
        <div className="process-layout">
          <div className="process-sticky reveal reveal-left">
            <span className="eyebrow">Our Process</span>
            <h2 className="process-title">EVERY DETAIL<br />HAS A <span className="t-accent">PURPOSE.</span></h2>
            <p className="t-muted process-copy">Seven deliberate stages stand between your arrival and your handover. No step is skipped, blended or rushed.</p>
            <div className="process-media"><Image src="/images/services/service.webp" alt="DETOX AUTO workshop bay with a vehicle under preparation" fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
          </div>
          <ol className="process-list">
            <span className="process-progress" aria-hidden="true"><span className="process-progress-fill" /></span>
            {processSteps.map((s, i) => (
              <li key={s.title} className="process-step reveal reveal-delay-1">
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="step-icon"><s.icon size={22} /></span>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
