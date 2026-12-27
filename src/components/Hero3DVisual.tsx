"use client";

import { useEffect, useRef } from "react";
import { usePortfolioUI } from "@/context/PortfolioUIContext";
import styles from "./Hero.module.css";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

const ICO_VERTS: Vec3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => normalize({ x, y, z }));

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i].x - ICO_VERTS[j].x,
      ICO_VERTS[i].y - ICO_VERTS[j].y,
      ICO_VERTS[i].z - ICO_VERTS[j].z
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

const OCTA_VERTS: Vec3[] = [
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

function rotate3D(v: Vec3, ax: number, ay: number, az: number): Vec3 {
  // Rotate X
  const cy = Math.cos(ax);
  const sy = Math.sin(ax);
  const y1 = v.y * cy - v.z * sy;
  const z1 = v.y * sy + v.z * cy;
  // Rotate Y
  const cx = Math.cos(ay);
  const sx = Math.sin(ay);
  const x2 = v.x * cx + z1 * sx;
  const z2 = -v.x * sx + z1 * cx;
  // Rotate Z
  const cz = Math.cos(az);
  const sz = Math.sin(az);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

export function Hero3DVisual() {
  const { theme } = usePortfolioUI();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ nx: 0, ny: 0, active: false });
  const boostRef = useRef(0);
  const pulseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let ax = 0.45;
    let ay = 0.35;
    let az = 0.15;
    let lastTime = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function project(v: Vec3, radius: number, cx: number, cy: number) {
      const fov = 420;
      const z = v.z * radius;
      const scale = fov / (fov - z);
      return {
        x: cx + v.x * radius * scale,
        y: cy + v.y * radius * scale,
        z,
        scale,
      };
    }

    function draw(now: number) {
      if (!canvas || !ctx) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.285;

      boostRef.current *= 0.94;
      if (pulseRef.current > 0) {
        pulseRef.current = Math.max(0, pulseRef.current - dt * 1.35);
      }

      const speedBoost = 1 + boostRef.current * 4.5;
      const steerX = pointerRef.current.active ? pointerRef.current.ny * 0.65 : 0;
      const steerY = pointerRef.current.active ? pointerRef.current.nx * 0.85 : 0;

      ax += dt * (0.38 + steerX) * speedBoost;
      ay += dt * (0.58 + steerY) * speedBoost;
      az += dt * 0.18 * speedBoost;

      const rootStyle = getComputedStyle(document.documentElement);
      const accent = rootStyle.getPropertyValue("--color-accent").trim() || "#f7770f";
      const accent2 = rootStyle.getPropertyValue("--color-accent-secondary").trim() || accent;
      const glow = rootStyle.getPropertyValue("--color-accent-glow").trim() || accent;
      const isDark = theme === "dark";

      // Ambient 3D core glow
      const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR * 1.25);
      rad.addColorStop(0, glow);
      rad.addColorStop(0.55, isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)");
      rad.addColorStop(1, "transparent");
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Click shockwave ring
      if (pulseRef.current > 0) {
        const p = 1 - pulseRef.current;
        ctx.beginPath();
        ctx.strokeStyle = accent;
        ctx.globalAlpha = pulseRef.current * 0.75;
        ctx.lineWidth = 2;
        ctx.arc(cx, cy, baseR * (0.45 + p * 1.15), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Collect depth-sorted drawables
      const icoProj = ICO_VERTS.map((v) => project(rotate3D(v, ax, ay, az), baseR, cx, cy));
      const octaProj = OCTA_VERTS.map((v) =>
        project(rotate3D(v, -ax * 1.4, -ay * 1.1, az * 0.8), baseR * 0.48, cx, cy)
      );

      // Orbit ring points in 3D
      const orbitSamples = 48;
      const ring1Pts = Array.from({ length: orbitSamples }, (_, idx) => {
        const a = (idx / orbitSamples) * Math.PI * 2;
        const v = rotate3D({ x: Math.cos(a), y: Math.sin(a) * 0.34, z: Math.sin(a) * 0.94 }, 0.45, ay * 0.5, -0.35);
        return project(v, baseR * 1.36, cx, cy);
      });

      // Draw back half of orbit ring first
      for (let i = 0; i < orbitSamples; i++) {
        const p1 = ring1Pts[i];
        const p2 = ring1Pts[(i + 1) % orbitSamples];
        if ((p1.z + p2.z) * 0.5 < 0) {
          ctx.beginPath();
          ctx.strokeStyle = isDark ? "rgba(255,255,255,0.14)" : "rgba(19,23,27,0.12)";
          ctx.lineWidth = 1;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Outer Icosahedron edges sorted back-to-front
      const sortedIcoEdges = ICO_EDGES.map(([a, b]) => ({
        a: icoProj[a],
        b: icoProj[b],
        z: (icoProj[a].z + icoProj[b].z) * 0.5,
      })).sort((e1, e2) => e1.z - e2.z);

      for (const edge of sortedIcoEdges) {
        const depthNorm = (edge.z / baseR + 1) * 0.5;
        ctx.beginPath();
        ctx.strokeStyle =
          depthNorm > 0.55
            ? accent
            : isDark
              ? `rgba(238,241,243,${(0.14 + depthNorm * 0.25).toFixed(2)})`
              : `rgba(19,23,27,${(0.12 + depthNorm * 0.25).toFixed(2)})`;
        ctx.globalAlpha = 0.28 + depthNorm * 0.72;
        ctx.lineWidth = 0.8 + depthNorm * 1.1;
        ctx.moveTo(edge.a.x, edge.a.y);
        ctx.lineTo(edge.b.x, edge.b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Inner counter-rotating 3D Octahedron
      for (const [a, b] of OCTA_EDGES) {
        const pa = octaProj[a];
        const pb = octaProj[b];
        const depthNorm = ((pa.z + pb.z) * 0.5 / (baseR * 0.48) + 1) * 0.5;
        ctx.beginPath();
        ctx.strokeStyle = accent2;
        ctx.globalAlpha = 0.35 + depthNorm * 0.65;
        ctx.lineWidth = 1.4;
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Center core sphere
      ctx.beginPath();
      ctx.fillStyle = accent;
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Vertex nodes on Icosahedron
      for (const v of icoProj) {
        const depthNorm = (v.z / baseR + 1) * 0.5;
        ctx.beginPath();
        ctx.fillStyle = depthNorm > 0.62 ? accent2 : isDark ? "#eef1f3" : "#13171b";
        ctx.globalAlpha = 0.35 + depthNorm * 0.65;
        ctx.arc(v.x, v.y, 1.8 + depthNorm * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Front half of 3D orbit ring + 2 orbiting satellites
      for (let i = 0; i < orbitSamples; i++) {
        const p1 = ring1Pts[i];
        const p2 = ring1Pts[(i + 1) % orbitSamples];
        if ((p1.z + p2.z) * 0.5 >= 0) {
          ctx.beginPath();
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.72;
          ctx.lineWidth = 1.4;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // Two 3D satellites riding on orbit
      [0, Math.PI].forEach((offset, idx) => {
        const satAngle = ay * 1.4 + offset;
        const sv = rotate3D(
          { x: Math.cos(satAngle), y: Math.sin(satAngle) * 0.34, z: Math.sin(satAngle) * 0.94 },
          0.45,
          ay * 0.5,
          -0.35
        );
        const sp = project(sv, baseR * 1.36, cx, cy);
        ctx.beginPath();
        ctx.fillStyle = idx === 0 ? accent : accent2;
        ctx.arc(sp.x, sp.y, 3.2 * sp.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [theme]);

  return (
    <div className={styles.visual}>
      <button
        type="button"
        className={styles.orbButton}
        aria-label="Interactive 3D polyhedron — click to pulse"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          pointerRef.current = { nx, ny, active: true };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        onClick={() => {
          boostRef.current = 1.4;
          pulseRef.current = 1;
        }}
      >
        <canvas ref={canvasRef} className={styles.canvas3d} />
      </button>
    </div>
  );
}
