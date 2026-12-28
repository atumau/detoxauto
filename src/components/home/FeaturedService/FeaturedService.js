import Image from "next/image";
import Link from "next/link";
import { Shield, Droplets, ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "./FeaturedService.css";

export default function FeaturedService() {
  return (
    <section className="section featured" aria-label="Featured protection services">
      <div className="container">
        <div className="featured-head reveal">
          <span className="eyebrow">Featured Spotlight</span>
          <h2>ARMOUR &amp; GLOSS.<br /><span className="t-accent">PPF + CERAMIC, PERFECTED.</span></h2>
        </div>
        <div className="featured-grid">
          <article className="featured-panel reveal reveal-left">
            <div className="featured-media" data-clip data-parallax-wrap><Image src="/images/services/ppf.webp" alt="Paint protection film being applied to a luxury car fender" fill data-parallax="22" sizes="(max-width: 900px) 100vw, 50vw" /></div>
            <div className="featured-body">
              <h3><Shield size={22} className="feat-ic" /> Paint Protection Film</h3>
              <p>Self-healing urethane film that absorbs stone chips and scratches before they reach your paint.</p>
              <ul>{["Computer-cut, model-specific patterns", "Edge-wrapped invisible installation", "High-gloss or satin finish"].map((x) => <li key={x}><Check size={15} /> {x}</li>)}</ul>
              <Link href="/services/paint-protection-film" className="btn btn-primary btn-sm">Explore PPF <ArrowRight size={15} /></Link>
            </div>
          </article>
          <article className="featured-panel reveal reveal-right">
            <div className="featured-media" data-clip data-parallax-wrap><Image src="/images/services/ceramic.webp" alt="Water beading on a ceramic-coated glossy panel" fill data-parallax="22" sizes="(max-width: 900px) 100vw, 50vw" /></div>
            <div className="featured-body">
              <h3><Droplets size={22} className="feat-ic" /> Ceramic Coating</h3>
              <p>A liquid-glass layer that deepens gloss, repels water and makes every wash dramatically easier.</p>
              <ul>{["Multi-layer 9H ceramic options", "Paint correction included in Signature", "Hydrophobic, UV-resistant finish"].map((x) => <li key={x}><Check size={15} /> {x}</li>)}</ul>
              <Link href="/services/ceramic-coating" className="btn btn-ghost btn-sm">Explore Ceramic <ArrowRight size={15} /></Link>
            </div>
          </article>
        </div>
        <dl className="featured-stats reveal">
          <div><dt>{siteConfig.pricingEnabled ? "Configurable" : "Quote on request"}</dt><dd>Transparent packages before work begins</dd></div>
          <div><dt>Partial → Full body</dt><dd>Coverage scaled to your vehicle &amp; budget</dd></div>
          <div><dt>Combo benefit</dt><dd>Film under ceramic for defence + gloss</dd></div>
        </dl>
      </div>
    </section>
  );
}
