"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js hero atmosphere: subtle additive volumetric light silk in
 * DETOX brand blues with a cursor-tracked studio rim-glow and drifting
 * dust motes layered delicately over the 120-frame cinema sequence.
 * Pauses off-screen; disabled for reduced motion / no WebGL.
 */

const VERT = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uRes;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0; float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for(int i = 0; i < 4; i++){ v += a * noise(p); p = rot * p * 2.02; a *= 0.5; }
  return v;
}
void main(){
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vUv; p.x *= aspect;
  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p * 2.0 + t), fbm(p * 2.0 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(p * 2.0 + 2.0 * q + vec2(1.7, 9.2) + 0.12 * t),
    fbm(p * 2.0 + 2.0 * q + vec2(8.3, 2.8) - 0.10 * t));
  float f = fbm(p * 2.0 + 2.2 * r);

  vec3 royal = vec3(0.031, 0.471, 0.788);
  vec3 elect = vec3(0.086, 0.561, 0.898);

  // Subtle volumetric light veil (keeps dark video shadows crisp)
  float veil = smoothstep(0.45, 1.05, f) * 0.24;
  float streak = pow(max(0.0, sin((vUv.x + vUv.y * 0.85) * 4.2 - uTime * 0.32 + f * 4.5)), 8.0) * 0.26;

  // Cursor spotlight glow
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float d = distance(p, m);
  float spot = smoothstep(0.58, 0.0, d) * 0.32;

  vec3 col = royal * veil + elect * (streak + spot);
  float alpha = clamp(veil + streak + spot, 0.0, 0.65);

  float vig = smoothstep(1.25, 0.28, length(vUv - 0.5));
  col *= vig;
  gl_FragColor = vec4(col, alpha * vig);
}
`;

export default function HeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
    } catch {
      return undefined;
    }
    const canvas = renderer.domElement;
    canvas.className = "hero-canvas-el";
    canvas.setAttribute("aria-hidden", "true");
    mount.appendChild(canvas);

    const isSmall = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1 : 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(1, 1) },
    };
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms,
        transparent: true,
        depthWrite: false,
      })
    );
    scene.add(plane);

    // Floating studio dust motes
    const count = isSmall ? 120 : 260;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 2] = 0;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const points = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0xaad8ff,
        size: isSmall ? 0.011 : 0.013,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(points);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const onMove = (e) => {
      targetMouse.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let running = true;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.02 });
    io.observe(mount);
    const onVis = () => { running = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    const startTime = performance.now();
    let raf = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!running || !visible) return;
      const t = ((now || performance.now()) - startTime) * 0.001;
      uniforms.uTime.value = t;
      uniforms.uMouse.value.lerp(targetMouse, 0.05);
      points.rotation.z = t * 0.01;
      points.position.y = Math.sin(t * 0.18) * 0.018;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      plane.geometry.dispose();
      plane.material.dispose();
      pGeo.dispose();
      points.material.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
