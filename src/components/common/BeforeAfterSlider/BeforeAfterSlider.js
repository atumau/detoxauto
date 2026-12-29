"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import "./BeforeAfterSlider.css";

export default function BeforeAfterSlider({ image, beforeImage, alt = "Vehicle before and after detailing" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);
  const userInteracted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    registerGsap();

    const obj = { v: 22 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: 78,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 25%",
          scrub: 0.4,
          onUpdate: () => {
            if (!userInteracted.current) setPos(obj.v);
          },
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const update = useCallback((clientX) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, p)));
  }, []);

  return (
    <div
      ref={ref}
      className="ba-slider"
      data-lenis-prevent
      data-cursor-label="DRAG"
      onPointerDown={(e) => {
        userInteracted.current = true;
        dragging.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* noop */
        }
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 900px" draggable={false} className="ba-img ba-after-img" />
      <div className="ba-before-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
        <Image
          src={beforeImage || image}
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 900px"
          draggable={false}
          className="ba-img ba-before-img"
          style={beforeImage ? { filter: "none" } : undefined}
        />
      </div>
      <span className="ba-tag ba-tag--before">Before</span>
      <span className="ba-tag ba-tag--after">After</span>
      <div className="ba-handle" style={{ left: `${pos}%` }}>
        <span className="ba-knob">
          <ChevronsLeftRight size={18} />
        </span>
      </div>
      <input
        type="range"
        min="4"
        max="96"
        value={pos}
        aria-label="Comparison slider position"
        onChange={(e) => {
          userInteracted.current = true;
          setPos(Number(e.target.value));
        }}
        className="ba-range"
      />
    </div>
  );
}
