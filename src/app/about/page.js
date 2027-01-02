import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Target, Eye, Gem, ArrowRight, Shield, Sparkle, Droplets } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import OurApproach from "@/components/home/OurApproach/OurApproach";
import Process from "@/components/home/Process/Process";
import Statement from "@/components/home/Statement/Statement";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import { siteConfig } from "@/data/siteConfig";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import "./about.css";

export const metadata = {
  title: "About DETOX AUTO — Prayagraj Car Service & Detailing Studio",
  description:
    "DETOX AUTO at Shree Ram Chauraha, Raj Marg 330, Bhadri Near Malaka, Prayagraj is a multi-brand car service and detailing studio built on inspection, correction and protection.",
  alternates: { canonical: "/about" },
};

const standards = ["Paint-depth & defect mapping before work", "Studio lighting for true surface assessment", "Premium-grade films, coatings & compounds only", "Final quality-inspection gate on every vehicle", "Transparent packages agreed before work begins", "Care guidance at every handover"];

const roles = [
  { icon: Shield, title: "Film Installers", desc: "Pattern-cut PPF plotted, fitted and cured in the dust-controlled film bay." },
  { icon: Sparkle, title: "Correction Specialists", desc: "Machine polishing guided by paint-depth readings — gloss restored safely, never guessed." },
  { icon: Droplets, title: "Coating Technicians", desc: "Ceramic and graphene applied layer by layer and cured under studio lighting." },
  { icon: Gem, title: "Interior Craftspeople", desc: "Steam extraction, leather care and trim restoration — every vent and stitch by hand." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/hero/hero.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">About Us</span></nav>
          <h1 data-split>THE DETOX <span className="t-accent">STANDARD.</span></h1>
          <p>A premium vehicle-care studio where every finish is earned — inspected, corrected and protected without shortcuts.</p>
        </div>
      </section>

      <section className="section about-intro-sec">
        <div className="container about-intro-grid">
          <div className="reveal reveal-left">
            <span className="eyebrow" data-scramble>Who We Are</span>
            <h2 className="about-h2" data-split>NOT A CAR WASH.<br /><span className="t-accent">A DETAILING STUDIO.</span></h2>
            <p className="t-lead">DETOX AUTO was founded on a simple belief: your car deserves the same discipline a concours preparer brings to a show car — every single visit.</p>
            <p className="about-copy">Our technicians specialise in paint protection film, ceramic and graphene coatings, machine polishing and complete interior restoration. Whether it is a daily driver or a rare machine, the process is identical: inspect honestly, correct meticulously, protect intelligently.</p>
          </div>
          <div className="about-media reveal reveal-right">
            <Image src="/images/about/team.webp" alt="DETOX AUTO detailer refining a vehicle interior" width={900} height={1000} data-clip />
          </div>
        </div>
      </section>

      <section className="section section--tight about-stats-sec" aria-label="Studio in numbers">
        <div className="container">
          <dl className="about-stats reveal">
            {siteConfig.stats.map((s) => (
              <div key={s.label}><dt data-count={s.value} data-suffix={s.suffix}>{s.value}{s.suffix}</dt><dd>{s.label}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--tight about-phil">
        <div className="container">
          <SectionHeading eyebrow="Our Philosophy" title={<>CRAFT OVER <span className="t-accent">SPEED.</span></>} align="center" />
          <div className="about-cards" data-skew>
            <article className="about-card reveal">
              <div className="about-card-head">
                <span className="about-card-icon" aria-hidden="true"><Target size={22} /></span>
                <h3>Our Mission</h3>
              </div>
              <p>To give every vehicle studio-grade care that protects its finish, its value and the pride of its owner — with transparent pricing and honest advice.</p>
            </article>
            <article className="about-card reveal reveal-delay-1">
              <div className="about-card-head">
                <span className="about-card-icon" aria-hidden="true"><Eye size={22} /></span>
                <h3>Our Vision</h3>
              </div>
              <p>To be the region&apos;s benchmark for premium detailing — the studio other finishers measure themselves against.</p>
            </article>
            <article className="about-card reveal reveal-delay-2">
              <div className="about-card-head">
                <span className="about-card-icon" aria-hidden="true"><Gem size={22} /></span>
                <h3>Our Promise</h3>
              </div>
              <p>No invented claims, no rushed bays, no surprises. If a service will not genuinely help your car, we will tell you before you book it.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--tight about-standards-sec">
        <div className="container about-standards-grid">
          <div className="reveal reveal-left">
            <SectionHeading eyebrow="Detailing Standards" title={<>HOW WE <span className="t-accent">WORK.</span></>} />
            <ul className="about-standards">
              {standards.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div className="about-workshop reveal reveal-right" data-parallax-wrap>
            <Image src="/images/hero/lineup.webp" alt="DETOX AUTO professional workshop environment" fill data-parallax="28" sizes="(max-width: 900px) 100vw, 45vw" />
            <p className="glass about-ws-cap"><strong>The workshop</strong><span>Dust-controlled bays, correction lighting and dedicated film &amp; coating zones.</span></p>
          </div>
        </div>
      </section>

      <section className="section section--tight about-team-sec">
        <div className="container">
          <SectionHeading eyebrow="The Team" title={<>SPECIALISTS, <span className="t-accent">NOT GENERALISTS.</span></>} desc="Film installers, correction specialists, coating technicians and interior craftspeople — each vehicle meets the right hands for each stage." />
          <div className="about-team-grid" data-skew>
            {roles.map((s, i) => (
              <article key={s.title} className={`about-team-card reveal reveal-delay-${i + 1}`}>
                <span className="about-team-num" aria-hidden="true">0{i + 1}</span>
                <div className="about-team-head">
                  <span className="about-team-icon" aria-hidden="true"><s.icon size={20} /></span>
                  <h3>{s.title}</h3>
                </div>
                <div className="about-team-rule" aria-hidden="true" />
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
          <p className="about-cta reveal"><Link href="/our-work" className="btn btn-ghost">See Our Work <ArrowRight size={16} /></Link></p>
        </div>
      </section>
      <OurApproach />
      <Process />
      <PageInfo page="about" />
      <Statement />
      <FinalCTA />
    </>
  );
}
