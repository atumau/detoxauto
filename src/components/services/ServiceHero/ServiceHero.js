import Image from "next/image";
import Link from "next/link";
import { ChevronRight, CalendarCheck } from "lucide-react";
import "./ServiceHero.css";

export default function ServiceHero({ service }) {
  return (
    <section className="svc-hero grain">
      <Image src={service.image} alt={`${service.title} at DETOX AUTO`} fill priority sizes="100vw" className="svc-hero-bg" data-parallax="44" />
      <div className="svc-hero-shade" />
      <div className="container svc-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={13} /><Link href="/services">Services</Link><ChevronRight size={13} /><span aria-current="page">{service.title}</span>
        </nav>
        <span className="tag svc-hero-tag">{service.category}</span>
        <h1 data-split>{service.title.toUpperCase()}</h1>
        <p>{service.short}</p>
        <div className="svc-hero-ctas">
          <Link href="/book-appointment" className="btn btn-primary"><CalendarCheck size={16} /> Book This Service</Link>
          <a href="#enquire" className="btn btn-ghost">Request a Quote</a>
        </div>
      </div>
    </section>
  );
}
