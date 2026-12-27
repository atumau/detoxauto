"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { registerGsap, gsap } from "@/lib/animations";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import "./BeforeAfterSlider.css";

export default function BeforeAfterSlider({ image, beforeImage, alt = "Vehicle before and after detailing" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(55);
  const dragging = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    registerGsap();
    const obj = { v: 14 };
    const tw = gsap.to(obj, { v: 55, duration: 1.7, ease: "power3.inOut", delay: 0.35, onUpdate: () => setPos(obj.v) });
    return () => tw.kill();
  }, []);
  const update = useCallback((clientX) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, p)));
  }, []);
  return (
    <div ref={ref} className="ba-slider" data-lenis-prevent data-cursor-label="DRAG"
      onPointerDown={(e) => { dragging.current = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} update(e.clientX); }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}>
      <Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 900px" draggable={false} className="ba-img ba-after-img" />
      <div className="ba-before-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
        <Image src={beforeImage || image} alt="" fill sizes="(max-width: 900px) 100vw, 900px" draggable={false} className="ba-img ba-before-img" style={beforeImage ? { filter: "none" } : undefined} />
      </div>
      <span className="ba-tag ba-tag--before">Before</span>
      <span className="ba-tag ba-tag--after">After</span>
      <div className="ba-handle" style={{ left: `${pos}%` }}><span className="ba-knob"><ChevronsLeftRight size={18} /></span></div>
      <input type="range" min="4" max="96" value={pos} aria-label="Comparison slider position" onChange={(e) => setPos(Number(e.target.value))} className="ba-range" />
    </div>
  );
}
