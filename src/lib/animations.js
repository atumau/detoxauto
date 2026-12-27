"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Register GSAP plugins once (client only). */
export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

/**
 * Splits an element's text (recursing into child elements such as
 * accent spans) into word masks: <span class="split-word"><span class="split-inner">word</span></span>
 * Returns the inner spans so GSAP can stagger them.
 */
export function splitIntoWords(el, innerClass = "split-inner") {
  if (!el || el.dataset.splitDone) return [];
  el.dataset.splitDone = "1";
  const inners = [];

  const walk = (node, inAccent = false) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
          } else {
            const mask = document.createElement("span");
            mask.className = "split-word";
            const inner = document.createElement("span");
            inner.className = inAccent ? `${innerClass} split-accent` : innerClass;
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
            inners.push(inner);
          }
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1 && child.tagName !== "BR") {
        const isAccent = inAccent || (child.classList && child.classList.contains("t-accent"));
        walk(child, isAccent);
        if (child.classList && child.classList.contains("t-accent")) child.classList.remove("t-accent");
      }
    });
  };

  walk(el);
  return inners;
}

/** Splits plain text into flat word spans (used for scrub-fill statements). */
export function splitPlainWords(el, wordClass) {
  if (!el || el.dataset.scrubDone) return [];
  el.dataset.scrubDone = "1";
  const words = el.textContent.trim().split(/\s+/).filter(Boolean);
  el.textContent = "";
  return words.map((text) => {
    const span = document.createElement("span");
    span.className = wordClass;
    span.textContent = text;
    el.appendChild(span);
    el.appendChild(document.createTextNode(" "));
    return span;
  });
}

export { gsap, ScrollTrigger };
