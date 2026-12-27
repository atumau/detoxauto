import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { services } from "@/data/services";
import "./RelatedServices.css";

export default function RelatedServices({ slugs }) {
  const related = (slugs || []).map((s) => services.find((x) => x.slug === s)).filter(Boolean);
  const list = (related.length ? related : services.slice(0, 3));
  return (
    <section className="section section--tight related-sec">
      <div className="container">
        <SectionHeading eyebrow="Keep Exploring" title={<>PAIRS WELL <span className="t-accent">WITH.</span></>} />
        <div className="related-grid">
          {list.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="related-card reveal">
              <span className="related-media"><Image src={s.image} alt={s.title} fill sizes="(max-width: 767px) 100vw, 33vw" /></span>
              <span className="related-shade" />
              <span className="related-body"><strong>{s.title}</strong><span>{s.short}</span><em>View Service <ArrowUpRight size={15} /></em></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
