import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import "./ServiceProcess.css";

export default function ServiceProcess({ service }) {
  return (
    <section className="section section--tight svc-process">
      <div className="container">
        <SectionHeading eyebrow="How We Work" title={<>THE <span className="t-accent">{service.title.toUpperCase()}</span> PROCESS.</>} />
        <div className="svc-steps">
          {service.process.map((p, i) => (
            <article key={p.step} className={`svc-step reveal reveal-delay-${i + 1}`}>
              <span className="svc-step-num">{p.step}</span>
              <h3>{p.title}</h3><p>{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
