"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight Three.js studio atmosphere layer for the Hero:
 * - Soft-glowing atmospheric particles in 3D depth
 * - Mouse-reactive overhead studio light sweep (electric blue & aqua)
 * - Auto-pauses when offscreen, respects reduced-motion & Save-Data
 */
export default function HeroWebGL() {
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
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      (host.clientWidth || 1) / (host.clientHeight || 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 8);

    // 1. Atmospheric studio particles
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 36 : 84;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      scales[i] = 0.4 + Math.random() * 1.1;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uColorA: { value: new THREE.Color("#168fe5") },
        uColorB: { value: new THREE.Color("#51c8ff") },
      },
      vertexShader: `
        attribute float aScale;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.35 + pos.x * 0.7) * 0.18;
          pos.x += cos(uTime * 0.25 + pos.z * 0.8) * 0.12;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (18.0 * aScale * uPixelRatio) / max(1.0, -mvPosition.z);
          vAlpha = 0.16 + 0.18 * sin(uTime * 0.8 + pos.x * 1.3);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying float vAlpha;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float strength = pow(1.0 - d * 2.0, 2.2);
          vec3 col = mix(uColorA, uColorB, strength);
          gl_FragColor = vec4(col, strength * vAlpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. Subtle volumetric studio light sweep shader plane
    const beamGeo = new THREE.PlaneGeometry(16, 9);
    const beamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMouse: { value: new THREE.Vector2(0.5, 0.45) },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec2 uMouse;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 delta = vUv - uMouse;
          delta.x *= 0.65;
          float spot = exp(-dot(delta, delta) * 6.5);
          float bar = exp(-pow((vUv.y - 0.86) * 14.0, 2.0)) * (0.35 + 0.65 * exp(-pow((vUv.x - uMouse.x) * 2.5, 2.0)));
          vec3 col = mix(vec3(0.086, 0.561, 0.898), vec3(0.318, 0.784, 1.0), bar);
          float alpha = (spot * 0.085 + bar * 0.075) * (0.92 + 0.08 * sin(uTime * 1.1));
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.z = -1.5;
    scene.add(beam);

    // Pointer & Resize handling
    const targetMouse = { x: 0.5, y: 0.45 };
    const currentMouse = { x: 0.5, y: 0.45 };

    const onPointerMove = (e) => {
      targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
      targetMouse.y = 1 - e.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    let raf = 0;
    const startMs = performance.now();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const elapsed = (performance.now() - startMs) * 0.001;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      particleMat.uniforms.uTime.value = elapsed;
      beamMat.uniforms.uTime.value = elapsed;
      beamMat.uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);

      camera.position.x = (currentMouse.x - 0.5) * 0.45;
      camera.position.y = (currentMouse.y - 0.5) * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      particleGeo.dispose();
      particleMat.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="hero-webgl-layer" aria-hidden="true" />;
}
