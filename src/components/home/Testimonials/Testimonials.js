"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation as SwiperNav } from "swiper/modules";
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/siteConfig";
import "swiper/css";
import "swiper/css/pagination";
import "./Testimonials.css";

export default function Testimonials() {
  const googleReviewsUrl = siteConfig.contact.googleReviewsUrl;
  if (!testimonials.length && !googleReviewsUrl) return null;

  return (
    <section className="section testimonials-sec">
      <div className="container">
        <SectionHeading eyebrow="Client Words" title={<>TRUST BUILT ON <span className="t-accent">EVERY DETAIL.</span></>} align="center" />
        {testimonials.length > 0 && (
          <div className="testi-shell reveal">
            <button type="button" className="testi-nav testi-prev" aria-label="Previous testimonial"><ChevronLeft size={20} /></button>
            <Swiper modules={[Pagination, Autoplay, SwiperNav]} slidesPerView={1} spaceBetween={24} loop autoplay={{ delay: 5200, disableOnInteraction: false }} pagination={{ clickable: true }} navigation={{ prevEl: ".testi-prev", nextEl: ".testi-next" }} breakpoints={{ 900: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }} className="testi-swiper">
              {testimonials.map((t) => (
                <SwiperSlide key={t.id}>
                  <article className="testi-card">
                    <Quote size={26} className="testi-quote" aria-hidden="true" />
                    <div className="testi-stars" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className={i < t.rating ? "star-on" : "star-off"} fill="currentColor" />)}
                    </div>
                    <p className="testi-text">{t.review}</p>
                    <footer><strong>{t.name}</strong><span>{t.vehicle} · {t.location}</span></footer>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
            <button type="button" className="testi-nav testi-next" aria-label="Next testimonial"><ChevronRight size={20} /></button>
          </div>
        )}
        {googleReviewsUrl && (
          <p className="reveal" style={{ textAlign: "center", marginTop: "2rem" }}>
            <a className="btn btn-ghost" href={googleReviewsUrl} target="_blank" rel="noreferrer">
              Read Google Reviews <ExternalLink size={15} />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
