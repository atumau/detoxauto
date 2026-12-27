import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BrandMarquee from "@/components/home/BrandMarquee/BrandMarquee";
import "./BrandIntro.css";

export default function BrandIntro() {
  return (
    <section id="brand-intro" className="section brand-intro">
      <span className="brand-ghost" aria-hidden="true">01</span>
      <div className="container brand-grid">
        <div className="brand-media reveal reveal-left">
          <Image src="/images/about/team.jpg" alt="Detailer refining a luxury car interior at DETOX AUTO" width={900} height={1100} className="brand-img" data-clip />
          <div className="brand-badge glass"><strong>Since day one</strong><span>Obsessive. Methodical. Hand-finished.</span></div>
        </div>
        <div className="reveal reveal-right">
          <span className="eyebrow">The Detox Standard</span>
          <h2 className="brand-title">YOUR CAR DESERVES <span className="t-accent">MORE</span> THAN JUST A WASH.</h2>
          <p className="t-lead">DETOX AUTO is a premium vehicle-care destination where inspection, correction and protection happen under studio light — never rushed, never improvised.</p>
          <p className="brand-copy">Every vehicle is assessed panel by panel before a single machine spins. We choose products the way conservators choose pigments: deliberately, and only what the surface truly needs. The result is not merely clean paint — it is paint with depth, clarity and staying power.</p>
          <ul className="brand-points">
            <li>Paint-depth and defect mapping before work begins</li>
            <li>Studio-controlled lighting for true defect detection</li>
            <li>Premium-grade films, coatings and correction compounds</li>
          </ul>
          <Link href="/about" className="btn btn-ghost">Explore Our Studio <ArrowRight size={16} /></Link>
        </div>
      </div>
      <BrandMarquee />
    </section>
  );
}
