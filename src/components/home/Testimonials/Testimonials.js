"use client";
import { Star, Quote, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/siteConfig";
import "./Testimonials.css";

function TestimonialCard({ item }) {
  return (
    <article className="testi-card">
      <Quote size={24} className="testi-quote" aria-hidden="true" />
      <div className="testi-stars" aria-label={`${item.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={15}
            className={i < item.rating ? "star-on" : "star-off"}
            fill="currentColor"
          />
        ))}
      </div>
      <p className="testi-text">{item.review}</p>
      <footer>
        <strong>{item.name}</strong>
        <span>
          {item.vehicle} · {item.location}
        </span>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  const googleReviewsUrl = siteConfig.contact.googleReviewsUrl;
  if (!testimonials.length && !googleReviewsUrl) return null;

  const rowA = testimonials;
  const rowB = [...testimonials.slice(Math.ceil(testimonials.length / 2)), ...testimonials.slice(0, Math.ceil(testimonials.length / 2))];

  return (
    <section className="section testimonials-sec" aria-label="Client testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="Client Words"
          title={
            <>
              TRUST BUILT ON <span className="t-accent">EVERY DETAIL.</span>
            </>
          }
          align="center"
        />
      </div>

      {testimonials.length > 0 && (
        <div className="testi-marquee-wrap reveal" aria-label="Scrolling client reviews">
          <div className="testi-marquee-row">
            <div className="testi-track testi-track--left">
              {[...rowA, ...rowA].map((t, idx) => (
                <TestimonialCard key={`a-${t.id}-${idx}`} item={t} />
              ))}
            </div>
          </div>

          <div className="testi-marquee-row testi-marquee-row--secondary">
            <div className="testi-track testi-track--right">
              {[...rowB, ...rowB].map((t, idx) => (
                <TestimonialCard key={`b-${t.id}-${idx}`} item={t} />
              ))}
            </div>
          </div>
        </div>
      )}

      {googleReviewsUrl && (
        <div className="container">
          <p className="reveal" style={{ textAlign: "center", marginTop: "2.2rem" }}>
            <a className="btn btn-ghost" href={googleReviewsUrl} target="_blank" rel="noreferrer" data-magnetic>
              Read Google Reviews <ExternalLink size={15} />
            </a>
          </p>
        </div>
      )}
    </section>
  );
}
