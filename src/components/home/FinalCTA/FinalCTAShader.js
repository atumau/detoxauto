"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight ambient WebGL aurora/studio-light shader for FinalCTA.
 * Auto-pauses when offscreen and respects reduced-motion / Save-Data.
 */
export default function FinalCTAShader() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (navigator.connection?.saveData) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || 420);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(host.clientWidth || 1, host.clientHeight || 1) },
      uDeep: { value: new THREE.Color("#05080d") },
      uRoyal: { value: new THREE.Color("#0878c9") },
      uAqua: { value: new THREE.Color("#51c8ff") },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec3 uDeep;
        uniform vec3 uRoyal;
        uniform vec3 uAqua;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          float t = uTime * 0.28;
          float wave1 = sin(uv.x * 3.4 + t) * cos(uv.y * 2.2 - t * 0.8);
          float wave2 = sin((uv.x + uv.y) * 2.8 - t * 1.1) * 0.5 + 0.5;
          float glow = smoothstep(0.05, 0.95, 0.5 + 0.35 * wave1) * wave2;

          vec2 center = vec2(0.5 + 0.14 * sin(t * 0.9), 0.48 + 0.08 * cos(t * 0.7));
          float radial = 1.0 - smoothstep(0.0, 0.85, distance(uv, center));

          vec3 col = mix(uDeep, uRoyal, glow * 0.55 + radial * 0.38);
          col = mix(col, uAqua, pow(radial * glow, 1.4) * 0.42);
          gl_FragColor = vec4(col, 0.52);
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(host);
    window.addEventListener("resize", onResize);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="cta-shader" aria-hidden="true" />;
}
