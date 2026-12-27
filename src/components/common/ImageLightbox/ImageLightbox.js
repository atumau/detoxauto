"use client";
import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "./ImageLightbox.css";

export default function ImageLightbox({ items, index, onClose, onNavigate }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose, onNavigate]);
  const item = items[index];
  if (!item) return null;
  return (
    <AnimatePresence>
      <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Image viewer">
        <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close viewer"><X size={22} /></button>
        <button type="button" className="lb-btn lb-prev" onClick={() => onNavigate(-1)} aria-label="Previous image"><ChevronLeft size={26} /></button>
        <button type="button" className="lb-btn lb-next" onClick={() => onNavigate(1)} aria-label="Next image"><ChevronRight size={26} /></button>
        <motion.figure key={item.image} initial={{ scale: .96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="lb-figure">
          <Image src={item.image} alt={item.caption || item.title || "Gallery image"} fill sizes="92vw" priority />
          <figcaption>{item.caption || item.title}<span>{index + 1} / {items.length}</span></figcaption>
        </motion.figure>
      </motion.div>
    </AnimatePresence>
  );
}
