import Image from "next/image";
import Link from "next/link";
import { ChevronRight, CalendarCheck } from "lucide-react";
import "./ServiceHero.css";

export default function ServiceHero({ service }) {
  const words = service.title.toUpperCase().split(" ");
  const lastWord = words.pop();
  const leadWords = words.join(" ");

  return (
    <section className="svc-hero grain">
      <Image src={service.image} alt={`${service.title} at DETOX AUTO`} fill priority sizes="100vw" className="svc-hero-bg" data-parallax="44" />
      <div className="svc-hero-shade" />
      <div className="container svc-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={13} /><Link href="/services">Services</Link><ChevronRight size={13} /><span aria-current="page">{service.title}</span>
        </nav>
        <span className="eyebrow svc-hero-tag">{service.category}</span>
        <h1 data-split>
          {leadWords ? <>{leadWords} <span className="t-accent">{lastWord}.</span></> : <span className="t-accent">{lastWord}.</span>}
        </h1>
        <p>{service.short}</p>
        <div className="svc-hero-ctas">
          <Link href={`/book-appointment?service=${service.slug}`} className="btn btn-primary"><CalendarCheck size={16} /> Book This Service</Link>
          <a href="#enquire" className="btn btn-ghost">Request a Quote</a>
        </div>
      </div>
    </section>
  );
}
