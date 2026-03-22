import { useState, useEffect, useCallback, useMemo, useRef } from "react";

/* ═══════════════════════════════════════════
   PHOMULATOR v4 — Full Photography Simulator
   12 pages · Admin configurable · Mobile ready
   ═══════════════════════════════════════════ */

// ─── DATA ───
const BRANDS = [
  { id: "canon", n: "Canon", mt: "RF" }, { id: "nikon", n: "Nikon", mt: "Z" },
  { id: "sony", n: "Sony", mt: "E" }, { id: "fuji", n: "Fujifilm", mt: "X" },
  { id: "sigma", n: "Sigma", mt: "L" }, { id: "leica", n: "Leica", mt: "M" },
];
const LENSES = [
  { f: 8, n: "8mm f/3.5 Fisheye", ma: 3.5, mi: 22, t: "Fisheye", b: "sigma" },
  { f: 12, n: "12mm f/2.8", ma: 2.8, mi: 22, t: "Ultra-Wide", b: "leica" },
  { f: 14, n: "14mm f/1.8 GM", ma: 1.8, mi: 22, t: "Ultra-Wide", b: "sony" },
  { f: 14, n: "14mm f/2.8L", ma: 2.8, mi: 22, t: "Ultra-Wide", b: "canon" },
  { f: 16, n: "16mm f/1.4 R", ma: 1.4, mi: 16, t: "Ultra-Wide", b: "fuji" },
  { f: 18, n: "18mm f/1.4 DG", ma: 1.4, mi: 16, t: "Wide", b: "sigma" },
  { f: 20, n: "20mm f/1.8S", ma: 1.8, mi: 22, t: "Wide", b: "nikon" },
  { f: 24, n: "24mm f/1.4 GM", ma: 1.4, mi: 22, t: "Wide", b: "sony" },
  { f: 24, n: "24mm f/1.4L II", ma: 1.4, mi: 22, t: "Wide", b: "canon" },
  { f: 24, n: "24mm f/1.4 DG", ma: 1.4, mi: 22, t: "Wide", b: "sigma" },
  { f: 28, n: "28mm f/2", ma: 2, mi: 22, t: "Wide", b: "sony" },
  { f: 28, n: "28mm f/2.8 Elmarit", ma: 2.8, mi: 22, t: "Wide", b: "leica" },
  { f: 35, n: "35mm f/1.4L II", ma: 1.4, mi: 16, t: "Standard", b: "canon" },
  { f: 35, n: "35mm f/1.4 GM", ma: 1.4, mi: 16, t: "Standard", b: "sony" },
  { f: 35, n: "35mm f/1.4 DG", ma: 1.4, mi: 16, t: "Standard", b: "sigma" },
  { f: 35, n: "35mm f/1.4 Summilux", ma: 1.4, mi: 16, t: "Standard", b: "leica" },
  { f: 35, n: "35mm f/1.4S", ma: 1.4, mi: 16, t: "Standard", b: "nikon" },
  { f: 35, n: "35mm f/1.4 R", ma: 1.4, mi: 16, t: "Standard", b: "fuji" },
  { f: 40, n: "40mm f/2", ma: 2, mi: 22, t: "Standard", b: "sony" },
  { f: 50, n: "50mm f/1.2S", ma: 1.2, mi: 16, t: "Normal", b: "nikon" },
  { f: 50, n: "50mm f/1.2L", ma: 1.2, mi: 16, t: "Normal", b: "canon" },
  { f: 50, n: "50mm f/1.4 GM", ma: 1.4, mi: 16, t: "Normal", b: "sony" },
  { f: 50, n: "50mm f/1.4 DG", ma: 1.4, mi: 16, t: "Normal", b: "sigma" },
  { f: 50, n: "50mm f/1 Noctilux", ma: 1, mi: 16, t: "Normal", b: "leica" },
  { f: 56, n: "56mm f/1.2 R", ma: 1.2, mi: 16, t: "Normal", b: "fuji" },
  { f: 58, n: "58mm f/0.95 Noct", ma: 0.95, mi: 16, t: "Normal", b: "nikon" },
  { f: 75, n: "75mm f/1.25 Noctilux", ma: 1.25, mi: 16, t: "Portrait", b: "leica" },
  { f: 85, n: "85mm f/1.2L", ma: 1.2, mi: 16, t: "Portrait", b: "canon" },
  { f: 85, n: "85mm f/1.4 GM", ma: 1.4, mi: 16, t: "Portrait", b: "sony" },
  { f: 85, n: "85mm f/1.4S", ma: 1.4, mi: 16, t: "Portrait", b: "nikon" },
  { f: 85, n: "85mm f/1.4 DG", ma: 1.4, mi: 16, t: "Portrait", b: "sigma" },
  { f: 90, n: "90mm f/2 XF", ma: 2, mi: 16, t: "Portrait", b: "fuji" },
  { f: 100, n: "100mm f/2.8L Macro", ma: 2.8, mi: 32, t: "Macro", b: "canon" },
  { f: 105, n: "105mm f/2.8 VR Macro", ma: 2.8, mi: 32, t: "Macro", b: "nikon" },
  { f: 105, n: "105mm f/1.4 DG", ma: 1.4, mi: 16, t: "Short Tele", b: "sigma" },
  { f: 135, n: "135mm f/1.8 GM", ma: 1.8, mi: 22, t: "Tele", b: "sony" },
  { f: 135, n: "135mm f/1.8 DG", ma: 1.8, mi: 22, t: "Tele", b: "sigma" },
  { f: 200, n: "200mm f/2E FL", ma: 2, mi: 22, t: "Tele", b: "nikon" },
  { f: 200, n: "200mm f/2.8L", ma: 2.8, mi: 32, t: "Tele", b: "canon" },
  { f: 300, n: "300mm f/2.8L IS III", ma: 2.8, mi: 32, t: "Super Tele", b: "canon" },
  { f: 300, n: "300mm f/2.8 GM", ma: 2.8, mi: 32, t: "Super Tele", b: "sony" },
  { f: 400, n: "400mm f/2.8 GM", ma: 2.8, mi: 32, t: "Super Tele", b: "sony" },
  { f: 400, n: "400mm f/2.8E FL", ma: 2.8, mi: 32, t: "Super Tele", b: "nikon" },
  { f: 500, n: "500mm f/4E FL", ma: 4, mi: 32, t: "Super Tele", b: "nikon" },
  { f: 600, n: "600mm f/4L IS III", ma: 4, mi: 32, t: "Super Tele", b: "canon" },
  { f: 600, n: "600mm f/4 GM", ma: 4, mi: 32, t: "Super Tele", b: "sony" },
  { f: 800, n: "800mm f/5.6E FL", ma: 5.6, mi: 32, t: "Super Tele", b: "nikon" },
  { f: 150, n: "150-600mm f/5-6.3", ma: 5, mi: 22, t: "Zoom", b: "sigma" },
  { f: 70, n: "70-200mm f/2.8 GM II", ma: 2.8, mi: 22, t: "Zoom", b: "sony" },
  { f: 70, n: "70-200mm f/2.8L III", ma: 2.8, mi: 32, t: "Zoom", b: "canon" },
  { f: 70, n: "70-200mm f/2.8S", ma: 2.8, mi: 22, t: "Zoom", b: "nikon" },
  { f: 24, n: "24-70mm f/2.8 GM II", ma: 2.8, mi: 22, t: "Zoom", b: "sony" },
  { f: 24, n: "24-70mm f/2.8L III", ma: 2.8, mi: 22, t: "Zoom", b: "canon" },
  { f: 100, n: "100-400mm f/4.5-5.6 GM", ma: 4.5, mi: 32, t: "Zoom", b: "sony" },
];
const APS = [0.95, 1, 1.2, 1.25, 1.4, 1.8, 2, 2.8, 4, 4.5, 5, 5.6, 8, 11, 16, 22, 32];
const SSS = ["1/8000","1/4000","1/2000","1/1000","1/500","1/250","1/125","1/60","1/30","1/15","1/8","1/4","1/2","1","2","8","30"];
const ISOS = [100, 200, 400, 800, 1600, 3200, 6400, 12800, 25600];
const WBS = [{ n: "AWB", k: 5500 }, { n: "Day", k: 5500 }, { n: "Cloud", k: 6500 }, { n: "Shade", k: 7500 }, { n: "Tungsten", k: 3200 }, { n: "Flash", k: 5400 }];

// Eye-level layered scenes with depth ordering (back→front), overlapping, composition
const mkScenes = (cfg) => ({
  portrait: {
    nm: "Portrait Studio", lt: 0.65,
    bg: cfg?.bgPortrait || "linear-gradient(180deg,#1a1a2e 0%,#16213e 40%,#0f3460 70%,#1a1a2e 100%)",
    els: [
      // BG — studio wall, window light
      { id: "wall", e: "🪟", l: "Window Light", d: 12, x: 80, y: 20, s: 90, z: 0, cat: "bg" },
      { id: "cur", e: "🎭", l: "Backdrop Curtain", d: 10, x: 20, y: 25, s: 70, z: 0, cat: "bg" },
      // MG — props
      { id: "stool", e: "🪑", l: "Stool", d: 3.5, x: 55, y: 65, s: 35, z: 1, cat: "still" },
      { id: "vase", e: "💐", l: "Flower Vase", d: 2.5, x: 75, y: 62, s: 28, z: 1, cat: "still" },
      // SUBJECT — beautiful woman model (portrait framing, eye-level)
      { id: "model", e: "👩", l: "Model (Portrait)", d: 2, x: 42, y: 38, s: 120, z: 2, cat: "subject" },
      { id: "hair", e: "💇‍♀️", l: "Hair Detail", d: 1.8, x: 48, y: 30, s: 40, z: 2, cat: "subject" },
      // FG — soft foreground blur elements
      { id: "fgPlant", e: "🌿", l: "FG Plant", d: 0.5, x: 10, y: 80, s: 50, z: 3, cat: "fg" },
      { id: "fgLight", e: "✨", l: "FG Bokeh", d: 0.3, x: 85, y: 75, s: 35, z: 3, cat: "fg" },
    ],
  },
  wild: {
    nm: "Wilderness", lt: 0.72,
    bg: cfg?.bgWild || "linear-gradient(180deg,#4a6fa5 0%,#7ba0c4 12%,#9ab8a0 28%,#6d8b4e 45%,#4a6b2f 60%,#3a5522 75%,#2d4018 88%,#1a2a0e 100%)",
    els: [
      // Sky + far BG (infinite dist)
      { id: "sky", e: "☁️", l: "Clouds", d: 999, x: 25, y: 5, s: 50, z: 0, cat: "bg" },
      { id: "sky2", e: "☁️", l: "Clouds", d: 800, x: 70, y: 3, s: 60, z: 0, cat: "bg" },
      { id: "mtn", e: "🏔️", l: "Mountain", d: 500, x: 50, y: 14, s: 200, z: 0, cat: "bg" },
      { id: "ridge", e: "⛰️", l: "Ridge", d: 200, x: 22, y: 22, s: 130, z: 0, cat: "bg" },
      // Mid trees (eye-level horizon)
      { id: "pine1", e: "🌲", l: "Distant Pine", d: 80, x: 8, y: 30, s: 65, z: 0, cat: "still" },
      { id: "pine2", e: "🌲", l: "Distant Pine", d: 60, x: 92, y: 32, s: 70, z: 0, cat: "still" },
      { id: "oak", e: "🌳", l: "Oak Tree", d: 25, x: 15, y: 38, s: 95, z: 1, cat: "still" },
      // Moving animals (speed subjects)
      { id: "eagle", e: "🦅", l: "Eagle (fast)", d: 40, x: 55, y: 16, s: 38, z: 1, cat: "speed", mv: "x", sp: 4, rn: 35 },
      { id: "elk", e: "🦌", l: "Elk (still)", d: 15, x: 62, y: 48, s: 60, z: 2, cat: "subject" },
      { id: "wolf", e: "🐺", l: "Wolf (slow)", d: 18, x: 35, y: 52, s: 40, z: 2, cat: "slow", mv: "x", sp: 0.8, rn: 10 },
      { id: "fox", e: "🦊", l: "Fox (medium)", d: 8, x: 75, y: 58, s: 38, z: 2, cat: "speed", mv: "x", sp: 2, rn: 15 },
      // Close foreground
      { id: "bfly", e: "🦋", l: "Butterfly", d: 1.5, x: 40, y: 55, s: 22, z: 3, cat: "slow", mv: "both", sp: 2.5, rn: 8 },
      { id: "bloom", e: "🌸", l: "Blossom", d: 1, x: 25, y: 72, s: 35, z: 3, cat: "fg" },
      { id: "fern", e: "🌿", l: "Fern FG", d: 0.4, x: 8, y: 82, s: 45, z: 3, cat: "fg" },
      { id: "mush", e: "🍄", l: "Mushroom", d: 0.5, x: 80, y: 80, s: 28, z: 3, cat: "fg" },
    ],
  },
  urban: {
    nm: "Urban Street", lt: 0.82,
    bg: cfg?.bgUrban || "linear-gradient(180deg,#5a6474 0%,#78899a 18%,#9aacbc 32%,#b8c5d0 45%,#8a9aaa 65%,#6a7a8a 80%,#4a5a6a 95%,#3a4a5a 100%)",
    els: [
      { id: "bld1", e: "🏢", l: "Tower", d: 300, x: 10, y: 8, s: 220, z: 0, cat: "bg" },
      { id: "bld2", e: "🏬", l: "Store", d: 200, x: 85, y: 12, s: 180, z: 0, cat: "bg" },
      { id: "bld3", e: "🏗️", l: "Crane", d: 150, x: 50, y: 5, s: 140, z: 0, cat: "bg" },
      { id: "sign", e: "🚦", l: "Signal", d: 12, x: 88, y: 36, s: 45, z: 1, cat: "still" },
      { id: "bus", e: "🚌", l: "Bus (speed)", d: 20, x: 55, y: 62, s: 55, z: 1, cat: "speed", mv: "x", sp: 1.5, rn: 50 },
      { id: "car", e: "🚗", l: "Car (fast)", d: 12, x: 25, y: 68, s: 42, z: 2, cat: "speed", mv: "x", sp: 3, rn: 45 },
      { id: "moto", e: "🏍️", l: "Moto (very fast)", d: 10, x: 70, y: 70, s: 35, z: 2, cat: "speed", mv: "x", sp: 5, rn: 40 },
      // Model on sidewalk (eye-level, overlapping with street)
      { id: "model", e: "👩", l: "Woman Model", d: 3, x: 45, y: 40, s: 100, z: 3, cat: "subject" },
      { id: "walk", e: "🚶", l: "Pedestrian (slow)", d: 5, x: 30, y: 52, s: 45, z: 2, cat: "slow", mv: "x", sp: 0.6, rn: 12 },
      { id: "dog", e: "🐕", l: "Dog (medium)", d: 4, x: 60, y: 58, s: 28, z: 2, cat: "slow", mv: "x", sp: 1, rn: 8 },
      // FG
      { id: "puddle", e: "💧", l: "Puddle Reflection", d: 1, x: 38, y: 82, s: 50, z: 3, cat: "fg" },
      { id: "rail", e: "⛓️", l: "FG Railing", d: 0.5, x: 5, y: 78, s: 40, z: 3, cat: "fg" },
    ],
  },
  dining: {
    nm: "Restaurant", lt: 0.32,
    bg: cfg?.bgDining || "linear-gradient(180deg,#0e0a14 0%,#1a1424 25%,#221a30 45%,#1a1424 70%,#0e0a14 100%)",
    els: [
      { id: "chand", e: "✨", l: "Chandelier", d: 8, x: 50, y: 4, s: 85, z: 0, cat: "bg" },
      { id: "art", e: "🖼️", l: "Painting", d: 10, x: 15, y: 18, s: 60, z: 0, cat: "bg" },
      { id: "bar", e: "🍸", l: "Bar Counter", d: 12, x: 88, y: 35, s: 55, z: 0, cat: "bg" },
      { id: "cpl", e: "👫", l: "Couple Dining", d: 6, x: 72, y: 45, s: 48, z: 1, cat: "still" },
      { id: "waiter", e: "🤵", l: "Waiter (slow)", d: 4, x: 30, y: 42, s: 60, z: 2, cat: "slow", mv: "x", sp: 0.4, rn: 18 },
      { id: "plate", e: "🍽️", l: "Main Course", d: 1.2, x: 48, y: 65, s: 55, z: 3, cat: "subject" },
      { id: "wine", e: "🍷", l: "Wine Glass", d: 1, x: 62, y: 58, s: 40, z: 3, cat: "subject" },
      { id: "candle", e: "🕯️", l: "Candle (warm)", d: 1.3, x: 52, y: 55, s: 25, z: 3, cat: "still" },
      { id: "bread", e: "🥖", l: "Bread Basket", d: 1.5, x: 35, y: 62, s: 30, z: 3, cat: "fg" },
      { id: "napkin", e: "🧻", l: "FG Napkin", d: 0.4, x: 22, y: 80, s: 30, z: 3, cat: "fg" },
    ],
  },
});

const PW = "M@2026";

// ─── PHYSICS ───
const ssV = s => { if (s.includes("/")) { const [a, b] = s.split("/"); return +a / +b; } return +s; };
const evC = (a, s, i) => Math.log2(a * a / ssV(s)) - Math.log2(i / 100);
const dofC = (a, f, d) => { const C = .029, H = f * f / (a * C) + f, dm = d * 1000, n = dm * (H - f) / (H + dm - 2 * f), fa = dm >= H ? Infinity : dm * (H - f) / (H - dm); return { n: Math.max(0, n / 1000), f: fa / 1000, t: fa / 1000 - n / 1000 }; };
const blC = (od, fd, a, f) => { if (Math.abs(od - fd) < .01) return 0; const fl = f / 1000; return Math.min(Math.abs(fl * fl * (od - fd)) / (a * od * (fd - fl) + .001) * 900, 28); };
const mbC = (sp, s) => sp ? Math.min(sp * ssV(s) * 7, 22) : 0;
const brC = (ev, am) => Math.max(.03, Math.min(2.8, am * Math.pow(2, -(ev - 10)) * 1.2));
const noC = i => { if (i <= 200) return 0; if (i <= 800) return .06; if (i <= 3200) return .2; if (i <= 12800) return .5; return .85; };
const wbC = k => { if (k < 3500) return "saturate(.85) hue-rotate(-15deg) sepia(.2)"; if (k < 4500) return "saturate(.9) hue-rotate(-8deg) sepia(.1)"; if (k < 5200) return "saturate(.95) hue-rotate(-3deg)"; if (k < 6000) return "none"; if (k < 7000) return "saturate(1.05) hue-rotate(5deg)"; return "saturate(1.1) hue-rotate(12deg) brightness(1.03)"; };
const fvC = f => 2 * Math.atan(36 / (2 * f)) * 180 / Math.PI;
const M = () => typeof window !== "undefined" && window.innerWidth < 768;

// ─── ICON ───
function I({ n, s: sz = 16 }) {
  const st = { width: sz, height: sz, display: "inline-block", verticalAlign: "middle", flexShrink: 0 };
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (n) {
    case "cam": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>;
    case "sun": return <svg style={st} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72 1.42-1.42"/></svg>;
    case "eye": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
    case "pal": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13a1.67 1.67 0 011.23-2.79H17c3.05 0 5.5-2.5 5.5-5.55C22.5 6 18 2 12 2z"/></svg>;
    case "grid": return <svg style={st} viewBox="0 0 24 24" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>;
    case "lens": return <svg style={st} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
    case "img": return <svg style={st} viewBox="0 0 24 24" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>;
    case "dl": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m4-5 5 5 5-5m-5 5V3"/></svg>;
    case "del": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M3 6h18m-2 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>;
    case "lock": return <svg style={st} viewBox="0 0 24 24" {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
    case "up": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m12-7-5-5-5 5m5-5v12"/></svg>;
    case "ok": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M20 6L9 17l-5-5"/></svg>;
    case "x": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>;
    case "mon": return <svg style={st} viewBox="0 0 24 24" {...p}><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>;
    case "ph": return <svg style={st} viewBox="0 0 24 24" {...p}><rect x="5" y="2" width="14" height="20" rx="2"/></svg>;
    case "bulb": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M9 18h6m-5 4h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z"/></svg>;
    case "menu": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M3 12h18M3 6h18M3 18h18"/></svg>;
    case "home": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></svg>;
    case "zap": return <svg style={st} viewBox="0 0 24 24" {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
    case "book": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20m-13.5-15H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>;
    case "heart": return <svg style={st} viewBox="0 0 24 24" {...p}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>;
    case "star": return <svg style={st} viewBox="0 0 24 24" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
    case "gear": return <svg style={st} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>;
    default: return null;
  }
}

// ─── CSS ───
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#09090d;--s1:#0f0f15;--s2:#161620;--s3:#1c1c28;--s4:#262634;
  --bd:#222232;--tx:#dde;--t2:#8a8aa2;--t3:#5a5a72;
  --ac:#e07820;--acB:rgba(224,120,32,.08);--acD:rgba(224,120,32,.22);
  --gr:#3dc878;--rd:#e05050;--bl:#5090e0;--yl:#e0b830;
  --fn:system-ui,-apple-system,sans-serif;--mn:ui-monospace,'SF Mono',monospace;
}
body{background:var(--bg);color:var(--tx);font-family:var(--fn)}
input[type=range]{-webkit-appearance:none;height:6px;background:var(--s4);border-radius:3px;outline:none;width:100%}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--ac);border:2px solid var(--bg);cursor:pointer;box-shadow:0 0 8px rgba(224,120,32,.3)}
.sc::-webkit-scrollbar{width:4px;height:4px}.sc::-webkit-scrollbar-thumb{background:var(--s4);border-radius:3px}
@keyframes fBl{0%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}
@keyframes fl{0%{opacity:.85}100%{opacity:0}}
@keyframes sI{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes fI{from{opacity:0}to{opacity:1}}
@keyframes pls{0%,100%{opacity:.35}50%{opacity:.9}}
`;

// ─── UI ATOMS ───
const Ct = ({ lb, v, o, fn, fmt }) => {
  const i = o.indexOf(v);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", letterSpacing: .5 }}>{lb}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ac)", fontFamily: "var(--mn)" }}>{fmt ? fmt(v) : v}</span>
      </div>
      <input type="range" min={0} max={o.length - 1} value={i >= 0 ? i : 0} step={1} onChange={e => fn(o[+e.target.value])} />
    </div>
  );
};
const Sl = ({ lb, v, mn, mx, st, fn, fmt }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
      <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", letterSpacing: .5 }}>{lb}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ac)", fontFamily: "var(--mn)" }}>{fmt ? fmt(v) : v}</span>
    </div>
    <input type="range" min={mn} max={mx} step={st} value={v} onChange={e => fn(+e.target.value)} />
  </div>
);
const Tg = ({ children, c = "var(--t3)", bg = "var(--s3)" }) => (
  <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 4, background: bg, color: c, fontFamily: "var(--mn)", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 3 }}>{children}</span>
);
const B = ({ children, on, onClick, sm, sx }) => (
  <button onClick={onClick} style={{
    padding: sm ? "5px 10px" : "7px 14px", borderRadius: 6, fontSize: sm ? 10 : 11, cursor: "pointer",
    border: on ? "1px solid var(--acD)" : "1px solid var(--bd)", background: on ? "var(--acB)" : "var(--s2)",
    color: on ? "var(--ac)" : "var(--t2)", fontFamily: "var(--fn)", fontWeight: 600,
    whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 5, transition: "all .12s", ...(sx || {})
  }}>{children}</button>
);
const EvM = ({ ev }) => {
  const d = Math.max(-3, Math.min(3, ev - 10)), p = ((d + 3) / 6) * 100, ok = Math.abs(d) < .7;
  return (
    <div style={{ margin: "8px 0" }}>
      <div style={{ position: "relative", height: 6, borderRadius: 3, background: "linear-gradient(90deg,#1a3050,var(--gr) 50%,#501a1a)" }}>
        <div style={{ position: "absolute", top: -5, left: `calc(${p}% - 8px)`, width: 16, height: 16, borderRadius: "50%", background: ok ? "var(--gr)" : "var(--rd)", border: "2.5px solid var(--bg)", transition: "left .2s", boxShadow: `0 0 8px ${ok ? "var(--gr)" : "var(--rd)"}40` }} />
      </div>
      <div style={{ fontSize: 9, color: ok ? "var(--gr)" : "var(--rd)", fontFamily: "var(--mn)", marginTop: 5, textAlign: "center", fontWeight: 600 }}>EV {ev.toFixed(1)} {ok ? "✓" : "⚠"}</div>
    </div>
  );
};
const Ht = ({ b }) => {
  const d = useMemo(() => {
    const r = Array(48).fill(0), g = Array(48).fill(0), bl = Array(48).fill(0);
    const cr = Math.floor(Math.min(47, Math.max(0, b * 22)));
    const cg = Math.floor(Math.min(47, Math.max(0, b * 24)));
    const cb = Math.floor(Math.min(47, Math.max(0, b * 20)));
    for (let i = 0; i < 48; i++) {
      r[i] = Math.max(0, 1 - Math.abs(i - cr) / 9) * (.5 + Math.random() * .5);
      g[i] = Math.max(0, 1 - Math.abs(i - cg) / 8) * (.5 + Math.random() * .5);
      bl[i] = Math.max(0, 1 - Math.abs(i - cb) / 10) * (.5 + Math.random() * .5);
    }
    return { r, g, b: bl };
  }, [b]);
  const clipped = b > 1.4 || b < 0.2;
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase" }}>Histogram</span>
        {clipped && <span style={{ fontSize: 7, color: "var(--rd)", fontFamily: "var(--mn)", fontWeight: 600 }}>⚠ CLIPPING</span>}
      </div>
      <div style={{ position: "relative", height: 52, background: "var(--s3)", borderRadius: 4, overflow: "hidden", border: "1px solid var(--bd)" }}>
        {/* Red channel */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", alignItems: "flex-end", gap: 0, height: "100%", padding: "0 1px" }}>
          {d.r.map((v, i) => <div key={`r${i}`} style={{ flex: 1, height: `${v * 100}%`, background: "rgba(220,60,60,.25)" }} />)}
        </div>
        {/* Green channel */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", alignItems: "flex-end", gap: 0, height: "100%", padding: "0 1px" }}>
          {d.g.map((v, i) => <div key={`g${i}`} style={{ flex: 1, height: `${v * 100}%`, background: "rgba(60,200,120,.25)" }} />)}
        </div>
        {/* Blue channel */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", alignItems: "flex-end", gap: 0, height: "100%", padding: "0 1px" }}>
          {d.b.map((v, i) => <div key={`b${i}`} style={{ flex: 1, height: `${v * 100}%`, background: "rgba(60,100,220,.25)" }} />)}
        </div>
        {/* Clipping zones */}
        {b > 1.4 && <div style={{ position: "absolute", top: 0, right: 0, width: "8%", height: "100%", background: "rgba(255,0,0,.15)" }} />}
        {b < 0.2 && <div style={{ position: "absolute", top: 0, left: 0, width: "8%", height: "100%", background: "rgba(0,0,255,.15)" }} />}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 7, fontFamily: "var(--mn)", color: "var(--t3)", marginTop: 2 }}>
        <span>Shadows</span><span>Mids</span><span>Highlights</span>
      </div>
    </div>
  );
};

// ─── PAGE DEFINITIONS ───
const NAV = [
  { k: "home", l: "Home", i: "home" }, { k: "sim", l: "Simulator", i: "cam" },
  { k: "exp", l: "Exposure", i: "sun" }, { k: "dof", l: "DoF", i: "eye" },
  { k: "col", l: "Color", i: "pal" }, { k: "comp", l: "Compose", i: "grid" },
  { k: "lit", l: "Lighting", i: "bulb" },
];
const MORE = [
  { k: "brands", l: "Brands", i: "lens" }, { k: "gal", l: "Gallery", i: "img" },
  { k: "learn", l: "Learn", i: "book" }, { k: "fb", l: "Feedback", i: "heart" },
];

// ═══════════════════════════════════════════════════════
// ───── LANDING ─────
// ═══════════════════════════════════════════════════════
function Landing({ go, adm, cfg }) {
  const m = M();
  return (
    <div className="sc" style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: m ? 20 : 32, textAlign: "center", minHeight: "70vh" }}>
      <div style={{ width: 60, height: 60, borderRadius: 14, background: `linear-gradient(135deg,${cfg.acColor || "var(--ac)"},#a04510)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", marginBottom: 20, boxShadow: `0 8px 32px ${cfg.acColor || "var(--ac)"}40` }}><I n="cam" s={30} /></div>
      <h1 style={{ fontSize: m ? 24 : 36, fontWeight: 800, marginBottom: 6, letterSpacing: -1 }}>{cfg.title}</h1>
      <div style={{ fontSize: m ? 10 : 12, color: "var(--t2)", marginBottom: 16, fontFamily: "var(--mn)", textTransform: "uppercase", letterSpacing: 3 }}>{cfg.sub}</div>
      <p style={{ fontSize: m ? 12 : 14, color: "var(--t2)", maxWidth: 520, margin: "0 auto 24px", lineHeight: 1.7 }}>{cfg.desc}</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <B on onClick={() => go("sim")} sx={{ padding: "10px 24px", fontSize: 13 }}><I n="cam" s={16} /> Simulator</B>
        <B onClick={() => go("exp")} sx={{ padding: "10px 18px" }}><I n="sun" s={14} /> Exposure</B>
        <B onClick={() => go("lit")} sx={{ padding: "10px 18px" }}><I n="bulb" s={14} /> Lighting</B>
      </div>
      {cfg.copyright && <div style={{ marginTop: 32, fontSize: 9, color: "var(--t3)" }}>{cfg.copyright}</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ───── SIMULATOR ─────
// ═══════════════════════════════════════════════════════
function SimP({ onCap, ori, setOri, bL, cEls, scenes, cfg }) {
  const m = M();
  const [sn, setSn] = useState("wild");
  const [li, setLi] = useState(bL ?? 3);
  useEffect(() => { if (bL != null) setLi(bL); }, [bL]);
  const lens = LENSES[li] || LENSES[3];
  const avl = APS.filter(a => a >= lens.ma && a <= lens.mi);
  const [ap, setAp] = useState(2.8);
  const [ss, setSs] = useState("1/250");
  const [iso, setIso] = useState(400);
  const [fd, setFd] = useState(5);
  const [wb, setWb] = useState(0);
  const [tm, setTm] = useState(0);
  const [gd, setGd] = useState(false);
  const [fla, setFla] = useState(false);
  const [fp, setFp] = useState(null);
  const [fl, setFl] = useState(null);
  const [shoot, setShoot] = useState(false);
  const [pan, setPan] = useState(!m);
  const [tab, setTab] = useState("exp");
  const [peak, setPeak] = useState(false);
  const [zebra, setZebra] = useState(false);
  const [camBody, setCamBody] = useState("canon");
  const vr = useRef(null);

  useEffect(() => { if (!avl.includes(ap)) setAp(avl[0] || 2.8); }, [li]);
  useEffect(() => { let r; const lp = t => { setTm(t / 1000); r = requestAnimationFrame(lp); }; r = requestAnimationFrame(lp); return () => cancelAnimationFrame(r); }, []);

  const sc = scenes[sn] || scenes.wild;
  const els = [...sc.els, ...(cEls || [])];
  const ev = evC(ap, ss, iso), dof = dofC(ap, lens.f, fd), br = brC(ev, sc.lt), wf = wbC(WBS[wb].k), ns = noC(iso), ok = Math.abs(ev - 10) < .7;
  const port = ori === "portrait";

  const handleClick = useCallback(e => {
    if (!vr.current) return;
    const r = vr.current.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top, px = cx / r.width * 100, py = cy / r.height * 100;
    let best = null, bd = Infinity;
    els.forEach(el => {
      let ex = el.x, ey = el.y;
      if (el.mv) { if (el.mv === "x" || el.mv === "both") ex += Math.sin(tm * (el.sp || 1) * .5) * (el.rn || 20) * .5; if (el.mv === "y" || el.mv === "both") ey += Math.cos(tm * (el.sp || 1) * .7) * (el.rn || 20) * .3; }
      const dd = Math.sqrt((px - ex) ** 2 + (py - ey) ** 2);
      if (dd < bd && dd < 22) { bd = dd; best = el; }
    });
    if (best) { setFd(best.d); setFl(best); }
    setFp({ x: cx, y: cy }); setTimeout(() => setFp(null), 800);
  }, [els, tm]);

  const capture = useCallback(() => {
    setShoot(true); setFla(true);
    setTimeout(() => setFla(false), 300);
    setTimeout(() => setShoot(false), 1500);
    const meta = {
      camera: BRANDS.find(b => b.id === camBody)?.n || "Unknown",
      lens: lens.n, focal: lens.f, ap, ss, iso,
      wb: `${WBS[wb].n} ${WBS[wb].k}K`, fd: fd.toFixed(1),
      ev: ev.toFixed(1), scene: sc.nm, ori,
      dofNear: dof.n.toFixed(2), dofFar: isFinite(dof.f) ? dof.f.toFixed(2) : "∞",
      fov: fvC(lens.f).toFixed(0), noise: iso > 3200 ? "High" : iso > 800 ? "Moderate" : "Low",
      date: new Date().toLocaleString(),
    };
    try {
      const c = document.createElement("canvas"); c.width = 640; c.height = port ? 1138 : 360;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#111"; ctx.fillRect(0, 0, c.width, c.height);
      els.forEach(el => { ctx.font = `${el.s * .35}px serif`; ctx.fillText(el.e, el.x / 100 * c.width, el.y / 100 * c.height); });
      // Metadata bar at bottom
      ctx.fillStyle = "rgba(0,0,0,.7)"; ctx.fillRect(0, c.height - 36, c.width, 36);
      ctx.fillStyle = "#fff"; ctx.font = "bold 9px monospace";
      ctx.fillText(`${meta.camera} | ${meta.lens} ${meta.focal}mm | f/${meta.ap} | ${meta.ss}s | ISO${meta.iso}`, 6, c.height - 22);
      ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.font = "8px monospace";
      ctx.fillText(`WB:${meta.wb} | Focus:${meta.fd}m | EV:${meta.ev} | ${meta.date}`, 6, c.height - 8);
      onCap?.({ du: c.toDataURL("image/png"), meta, ts: Date.now() });
    } catch (err) { }
  }, [ap, ss, iso, lens, fd, wb, sn, sc, els, br, tm, onCap, ori, port, camBody, ev, dof]);

  return (
    <div style={{ display: "flex", flexDirection: m ? "column" : "row", flex: 1, overflow: "hidden" }}>
      {/* ── VIEWFINDER ── */}
      <div style={{ flex: 1, position: "relative", minHeight: m ? 220 : 340, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* Shooting dimmer outside VF */}
        {shoot && <div style={{ position: "absolute", inset: 0, zIndex: 80, background: "rgba(0,0,0,.55)", pointerEvents: "none", animation: "fI .15s" }} />}
        {/* Spotlight vignette (camera monitor look) */}
        <div ref={vr} onClick={handleClick} style={{
          ...(port ? { width: m ? "50%" : "36%", height: "88%", position: "relative" } : { position: "absolute", inset: 0 }),
          overflow: "hidden", cursor: "crosshair",
          background: sc.bg, filter: `${wf} brightness(${br})`, transition: "filter .2s",
          borderRadius: port ? 4 : 0, zIndex: shoot ? 81 : 1,
          boxShadow: "inset 0 0 60px 20px rgba(0,0,0,.4)",
        }}>
          {/* Scene elements */}
          {els.map(el => {
            const bl = blC(el.d, fd, ap, lens.f);
            const mb = el.mv ? mbC(el.sp || 0, ss) : 0;
            const tb = Math.sqrt(bl * bl + mb * mb);
            let ex = el.x, ey = el.y;
            if (el.mv) {
              if (el.mv === "x" || el.mv === "both") ex += Math.sin(tm * (el.sp || 1) * .5) * (el.rn || 20) * .5;
              if (el.mv === "y" || el.mv === "both") ey += Math.cos(tm * (el.sp || 1) * .7) * (el.rn || 20) * .3;
            }
            const sz = el.s * (m ? .35 : .6) * Math.pow(50 / Math.max(lens.f, 14), .15);
            const isFocusTarget = fl && fl.id === el.id;
            const inFocus = bl < 1.5;
            // per-element exposure: closer+brighter = more exposed
            const elExposure = br * (1 + (el.z >= 2 ? .2 : 0));
            const overExposed = elExposure > 1.35 && inFocus;
            return (
              <div key={el.id} style={{
                position: "absolute", left: `${ex}%`, top: `${ey}%`,
                transform: "translate(-50%,-50%)", fontSize: sz,
                filter: `blur(${tb}px)`, zIndex: el.z * 10 + 5,
                userSelect: "none", pointerEvents: "none",
              }}>
                {el.e}
                {/* Focus peaking — only on THE focused/locked element */}
                {peak && isFocusTarget && inFocus && <div style={{ position: "absolute", inset: -4, border: "2.5px solid #0f0", borderRadius: 4, pointerEvents: "none", boxShadow: "0 0 6px rgba(0,255,0,.3)" }} />}
                {/* Zebra — only on overexposed individual elements */}
                {zebra && overExposed && <div style={{ position: "absolute", inset: -2, borderRadius: 4, pointerEvents: "none", opacity: .5, background: "repeating-linear-gradient(45deg,transparent,transparent 3px,rgba(255,0,0,.5) 3px,rgba(255,0,0,.5) 6px)" }} />}
              </div>
            );
          })}
          {/* Noise overlay */}
          {ns > 0 && <div style={{ position: "absolute", inset: 0, zIndex: 50, pointerEvents: "none", mixBlendMode: "overlay", opacity: ns * .4, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "128px" }} />}
          {/* Vignette + spotlight */}
          <div style={{ position: "absolute", inset: 0, zIndex: 49, pointerEvents: "none", background: `radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(0,0,0,${.2 + Math.max(0, (22 - ap) / 22) * .5}) 85%, rgba(0,0,0,.7) 100%)` }} />
          {/* VF HUD overlay */}
          <div style={{ position: "absolute", inset: 0, zIndex: 58, pointerEvents: "none" }}>
            {/* Corners */}
            {[[5, 5, "Top", "Left"], [5, null, "Top", "Right"], [null, 5, "Bottom", "Left"], [null, null, "Bottom", "Right"]].map(([t, l, vp, hp], i) => (
              <div key={i} style={{ position: "absolute", ...(t != null ? { top: t } : { bottom: 22 }), ...(l != null ? { left: l } : { right: 5 }), width: 14, height: 14, [`border${vp}`]: "1.5px solid rgba(255,255,255,.3)", [`border${hp}`]: "1.5px solid rgba(255,255,255,.3)" }} />
            ))}
            {/* Center focus crosshair (+) */}
            <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 28, height: 28, pointerEvents: "none" }}>
              <div style={{ position: "absolute", left: "50%", top: 0, width: 1, height: "100%", background: "rgba(255,255,255,.25)", transform: "translateX(-50%)" }} />
              <div style={{ position: "absolute", top: "50%", left: 0, width: "100%", height: 1, background: "rgba(255,255,255,.25)", transform: "translateY(-50%)" }} />
              <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 6, height: 6, borderRadius: "50%", border: "1px solid rgba(255,255,255,.2)" }} />
            </div>
            {/* Focus lock */}
            {fl && (
              <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                <div style={{ width: 34, height: 34, border: `1.5px solid ${ok ? "rgba(100,220,150,.6)" : "rgba(240,80,80,.6)"}`, borderRadius: 2, animation: "pls 1.5s infinite" }} />
                <div style={{ fontSize: 7, fontFamily: "var(--mn)", color: "rgba(255,255,255,.6)", marginTop: 2 }}>{fl.l} {fl.d}m</div>
              </div>
            )}
            {/* Grid */}
            {gd && [1, 2].map(i => <div key={`g${i}`}><div style={{ position: "absolute", left: `${i / 3 * 100}%`, top: 0, width: 1, height: "100%", background: "rgba(255,255,255,.1)" }} /><div style={{ position: "absolute", top: `${i / 3 * 100}%`, left: 0, height: 1, width: "100%", background: "rgba(255,255,255,.1)" }} /></div>)}
            {/* Bottom HUD */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(0,0,0,.6))", padding: "12px 8px 4px", display: "flex", justifyContent: "space-between", fontFamily: "var(--mn)", fontSize: m ? 7 : 8, color: "rgba(255,255,255,.55)" }}>
              <span>f/{ap} {ss}s ISO{iso} {lens.f}mm</span>
              <span style={{ color: ok ? "rgba(100,220,150,.8)" : "rgba(240,80,80,.8)" }}>{ok ? "●" : "▲"} EV{ev.toFixed(1)}</span>
            </div>
          </div>
          {fp && <div style={{ position: "absolute", left: fp.x, top: fp.y, width: 36, height: 36, border: "1.5px solid rgba(255,60,60,.8)", borderRadius: 2, zIndex: 60, pointerEvents: "none", animation: "fBl .8s ease-out forwards", transform: "translate(-50%,-50%)" }} />}
          {fla && <div style={{ position: "absolute", inset: 0, zIndex: 100, background: "#fff", animation: "fl .3s ease-out forwards", pointerEvents: "none" }} />}
        </div>
        {/* Shoot button — padded up from bottom */}
        <div style={{ position: "absolute", bottom: m ? 16 : 20, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 8, zIndex: 90 }}>
          <button onClick={capture} style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,var(--rd),var(--ac))", border: "3.5px solid rgba(255,255,255,.55)", cursor: "pointer", boxShadow: "0 4px 16px rgba(224,120,32,.35)" }} />
          <B sm on={pan} onClick={() => setPan(p => !p)}>{pan ? "✕" : "☰"}</B>
        </div>
        {/* DoF transparent vertical zone bar overlay */}
        {dof && <div style={{ position: "absolute", top: 0, bottom: 0, left: `${Math.max(0, Math.min(100, (1 - dof.n / 50) * 100))}%`, width: `${Math.max(2, Math.min(100, (isFinite(dof.f) ? (dof.f - dof.n) / 50 * 100 : 100)))}%`, background: "rgba(64,200,120,.06)", borderLeft: "1px solid rgba(64,200,120,.2)", borderRight: isFinite(dof.f) ? "1px solid rgba(64,200,120,.2)" : "none", zIndex: 47, pointerEvents: "none", transition: "all .3s" }} />}
      </div>

      {/* ── PANEL ── */}
      {pan && (
        <div className="sc" style={{ width: m ? "100%" : 310, background: "var(--s1)", borderLeft: m ? "none" : "1px solid var(--bd)", borderTop: m ? "1px solid var(--bd)" : "none", display: "flex", flexDirection: "column", overflow: "hidden", maxHeight: m ? "46vh" : "none", animation: "sI .12s" }}>
          {/* Control tabs — restructured */}
          <div style={{ display: "flex", borderBottom: "1px solid var(--bd)", flexShrink: 0, overflowX: "auto" }} className="sc">
            {["session", "exp", "view"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ background: "none", border: "none", color: tab === t ? "var(--ac)" : "var(--t3)", fontSize: 9, fontFamily: "var(--mn)", fontWeight: 600, padding: "8px 12px", cursor: "pointer", borderBottom: tab === t ? "2px solid var(--ac)" : "2px solid transparent", whiteSpace: "nowrap" }}>
                {t === "session" ? "Set My Session" : t === "exp" ? "Exposure" : "View & Focus"}
              </button>
            ))}
          </div>
          <div className="sc" style={{ flex: 1, overflowY: "auto", padding: 12 }}>

            {/* ── SET MY SESSION ── */}
            {tab === "session" && <div>
              {/* Camera Body */}
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 4, letterSpacing: .5 }}>Camera Body</div>
              <select value={camBody} onChange={e => setCamBody(e.target.value)} style={{ width: "100%", background: "var(--s3)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 6, padding: "8px 10px", fontSize: 11, fontFamily: "var(--mn)", outline: "none", marginBottom: 10 }}>
                {BRANDS.map(b => <option key={b.id} value={b.id}>{b.n} ({b.mt} mount)</option>)}
              </select>

              {/* Lens — sorted by brand, grouped */}
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 4, letterSpacing: .5 }}>Lens ({BRANDS.find(b => b.id === camBody)?.n} compatible)</div>
              <div className="sc" style={{ maxHeight: 140, overflowY: "auto", marginBottom: 10, background: "var(--s2)", borderRadius: 6, border: "1px solid var(--bd)" }}>
                {LENSES.filter(l => l.b === camBody).map((l, i) => {
                  const idx = LENSES.indexOf(l);
                  return (
                    <div key={i} onClick={() => setLi(idx)} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "6px 8px", cursor: "pointer",
                      background: li === idx ? "var(--acB)" : "transparent",
                      borderBottom: "1px solid var(--s3)",
                      borderLeft: li === idx ? "3px solid var(--ac)" : "3px solid transparent",
                    }}>
                      <span style={{ fontSize: 10 }}>{l.n}</span>
                      <span style={{ fontSize: 10, fontFamily: "var(--mn)", color: "var(--ac)", fontWeight: 600 }}>f/{l.ma}</span>
                    </div>
                  );
                })}
                {LENSES.filter(l => l.b === camBody).length === 0 && (
                  <div style={{ padding: 8, fontSize: 9, color: "var(--t3)" }}>No native lenses for this mount.</div>
                )}
              </div>
              {/* Other brand lenses (adapter) */}
              <details style={{ marginBottom: 10 }}>
                <summary style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", cursor: "pointer", marginBottom: 4 }}>▸ Other brands (with adapter)</summary>
                <div className="sc" style={{ maxHeight: 100, overflowY: "auto", background: "var(--s2)", borderRadius: 6, border: "1px solid var(--bd)" }}>
                  {LENSES.filter(l => l.b !== camBody).map((l, i) => {
                    const idx = LENSES.indexOf(l);
                    const br2 = BRANDS.find(b => b.id === l.b);
                    return (
                      <div key={i} onClick={() => setLi(idx)} style={{
                        display: "flex", justifyContent: "space-between", padding: "5px 8px",
                        cursor: "pointer", borderBottom: "1px solid var(--s3)",
                        background: li === idx ? "var(--acB)" : "transparent", fontSize: 9,
                      }}>
                        <span style={{ color: "var(--t2)" }}>{br2?.n} {l.n}</span>
                        <span style={{ fontFamily: "var(--mn)", color: "var(--t3)" }}>f/{l.ma}</span>
                      </div>
                    );
                  })}
                </div>
              </details>

              {/* Active setup summary */}
              <div style={{ background: "var(--s3)", borderRadius: 6, padding: 10, border: "1px solid var(--bd)", marginBottom: 12 }}>
                <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 4 }}>Active Setup</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ac)" }}>{BRANDS.find(b => b.id === camBody)?.n} + {lens.n}</div>
                <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                  <Tg c="var(--ac)">{lens.f}mm</Tg>
                  <Tg>f/{lens.ma}–f/{lens.mi}</Tg>
                  <Tg>FoV {fvC(lens.f).toFixed(0)}°</Tg>
                </div>
              </div>

              {/* Canvas type — moved to bottom */}
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 6, letterSpacing: .5 }}>Canvas / Scene Type</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {Object.entries(scenes).map(([k, s]) => (
                  <div key={k} onClick={() => setSn(k)} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
                    borderRadius: 6, cursor: "pointer",
                    background: sn === k ? "var(--acB)" : "var(--s2)",
                    border: sn === k ? "1px solid var(--acD)" : "1px solid var(--bd)",
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: sn === k ? "var(--ac)" : "var(--s4)" }} />
                    <span style={{ fontSize: 11, fontWeight: sn === k ? 600 : 400, color: sn === k ? "var(--ac)" : "var(--t2)" }}>{s.nm}</span>
                  </div>
                ))}
              </div>
            </div>}

            {/* ── EXPOSURE ── */}
            {tab === "exp" && <div>
              <Ct lb="Aperture" v={ap} o={avl} fn={setAp} fmt={v => `f/${v}`} />
              <Ct lb="Shutter" v={ss} o={SSS} fn={setSs} fmt={v => `${v}s`} />
              <Ct lb="ISO" v={iso} o={ISOS} fn={setIso} />
              <EvM ev={ev} /><Ht b={br} />
              <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 4 }}>
                {WBS.map((p, i) => <B key={i} sm on={wb === i} onClick={() => setWb(i)}>{p.k}K</B>)}
              </div>

              {/* Metadata display */}
              <div style={{ marginTop: 12, background: "var(--s3)", borderRadius: 6, padding: 8, border: "1px solid var(--bd)" }}>
                <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 4 }}>Metadata</div>
                {[
                  ["Camera", BRANDS.find(b => b.id === camBody)?.n],
                  ["Lens", `${lens.n} (${lens.f}mm)`],
                  ["Aperture", `f/${ap}`],
                  ["Shutter", `${ss}s`],
                  ["ISO", iso],
                  ["WB", `${WBS[wb].n} ${WBS[wb].k}K`],
                  ["Focus", `${fd.toFixed(1)}m`],
                  ["EV", ev.toFixed(1)],
                  ["Scene", sc.nm],
                ].map(([k, v], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "2px 0", fontSize: 9, borderBottom: "1px solid var(--s4)" }}>
                    <span style={{ color: "var(--t3)" }}>{k}</span>
                    <span style={{ fontFamily: "var(--mn)", fontWeight: 600, color: "var(--tx)" }}>{v}</span>
                  </div>
                ))}
              </div>

              {/* Red capture button */}
              <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <button onClick={capture} style={{
                  width: 48, height: 48, borderRadius: "50%",
                  background: "#d02020", border: "3px solid rgba(255,255,255,.5)",
                  cursor: "pointer", boxShadow: "0 4px 16px rgba(208,32,32,.4)", flexShrink: 0,
                }} />
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "var(--rd)" }}>CAPTURE</div>
                  <div style={{ fontSize: 8, color: "var(--t3)" }}>Saves with metadata</div>
                </div>
              </div>
            </div>}

            {/* ── VIEW & FOCUS ── */}
            {tab === "view" && <div>
              {/* Focus controls */}
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 6, letterSpacing: .5 }}>Focus Control</div>
              <Sl lb="Focus Distance" v={fd} mn={0.2} mx={300} st={0.1} fn={v => { setFd(v); setFl(null); }} fmt={v => `${v.toFixed(1)}m`} />
              {fl && <div style={{ fontSize: 10, color: "var(--gr)", marginBottom: 6, fontFamily: "var(--mn)", fontWeight: 600 }}>● Locked: {fl.l} ({fl.d}m)</div>}
              <div className="sc" style={{ maxHeight: 120, overflowY: "auto", marginBottom: 12, background: "var(--s2)", borderRadius: 6, border: "1px solid var(--bd)" }}>
                {[...els].sort((a, b) => a.d - b.d).map(el => {
                  const inf = el.d >= dof.n && el.d <= (isFinite(dof.f) ? dof.f : 99999);
                  return (
                    <div key={el.id} onClick={() => { setFd(el.d); setFl(el); }} style={{
                      display: "flex", justifyContent: "space-between", padding: "5px 8px",
                      cursor: "pointer", background: inf ? "rgba(64,200,120,.06)" : "transparent",
                      borderLeft: inf ? "3px solid var(--gr)" : "3px solid transparent",
                      borderBottom: "1px solid var(--s3)", fontSize: 10,
                    }}>
                      <span>{el.e} {el.l} <Tg c={el.cat === "speed" ? "var(--rd)" : el.cat === "slow" ? "var(--yl)" : "var(--t3)"}>{el.cat}</Tg></span>
                      <span style={{ fontFamily: "var(--mn)", fontSize: 9, color: inf ? "var(--gr)" : "var(--t3)", fontWeight: 600 }}>{el.d}m</span>
                    </div>
                  );
                })}
              </div>

              {/* Viewfinder aids */}
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 6, letterSpacing: .5 }}>Viewfinder Aids</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {[
                  { label: "Rule of Thirds Grid", icon: <I n="grid" s={14} />, on: gd, fn: () => setGd(g => !g), color: "var(--gr)" },
                  { label: "Focus Peaking", icon: "◉", on: peak, fn: () => setPeak(p => !p), color: "#0f0" },
                  { label: "Zebra (overexposed)", icon: "▤", on: zebra, fn: () => setZebra(z => !z), color: "var(--rd)" },
                ].map((a, i) => (
                  <div key={i} onClick={a.fn} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "8px 10px", borderRadius: 6, background: "var(--s2)",
                    border: "1px solid var(--bd)", cursor: "pointer",
                  }}>
                    <span style={{ fontSize: 11, display: "flex", alignItems: "center", gap: 5, color: a.on ? a.color : "var(--tx)" }}>
                      {typeof a.icon === "string" ? a.icon : a.icon} {a.label}
                    </span>
                    <div style={{
                      width: 34, height: 18, borderRadius: 9, padding: 2,
                      background: a.on ? a.color : "var(--s4)", transition: "all .2s",
                      display: "flex", alignItems: "center",
                      justifyContent: a.on ? "flex-end" : "flex-start",
                    }}>
                      <div style={{ width: 14, height: 14, borderRadius: 7, background: "#fff", transition: "all .2s" }} />
                    </div>
                  </div>
                ))}
                {/* Orientation */}
                <div onClick={() => setOri(o => o === "landscape" ? "portrait" : "landscape")} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "8px 10px", borderRadius: 6, background: "var(--s2)",
                  border: "1px solid var(--bd)", cursor: "pointer",
                }}>
                  <span style={{ fontSize: 11, display: "flex", alignItems: "center", gap: 5 }}>
                    <I n={ori === "landscape" ? "mon" : "ph"} s={14} /> {ori === "landscape" ? "Landscape" : "Portrait"}
                  </span>
                  <Tg c="var(--ac)">{ori === "landscape" ? "16:9" : "9:16"}</Tg>
                </div>
              </div>
            </div>}

          </div>
        </div>
      )}
    </div>
  );
}

// ─── EXPOSURE LAB ───
function ExpP() {
  const m = M();
  const [ap, sA] = useState(5.6), [ss, sS] = useState("1/125"), [iso, sI] = useState(200);
  const [tm, sTm] = useState(0);
  useEffect(() => { let r; const lp = t => { sTm(t / 1000); r = requestAnimationFrame(lp); }; r = requestAnimationFrame(lp); return () => cancelAnimationFrame(r); }, []);
  const ev = evC(ap, ss, iso), br = brC(ev, .75), sn = ssV(ss);
  // moving objects
  const foxX = 65 + Math.sin(tm * 1.5) * 12;
  const birdX = 80 + Math.sin(tm * 3) * 15;
  const birdY = 15 + Math.cos(tm * 2) * 5;
  return (
    <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}>
      <h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 10 }}>Exposure Triangle</h2>
      <div style={{ height: m ? 140 : 190, borderRadius: 8, overflow: "hidden", filter: `brightness(${br})`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--bd)", marginBottom: 14, background: "linear-gradient(180deg,#4a6fa5 0%,#7ba0c4 20%,#9ab8a0 45%,#6d8b4e 70%,#3a5522 100%)" }}>
        {/* Layered eye-level scene with moving objects */}
        <div style={{ position: "absolute", left: "15%", top: "18%", fontSize: m ? 28 : 42 }}>🏔️</div>
        <div style={{ position: "absolute", left: "78%", top: "28%", fontSize: m ? 22 : 34 }}>🌲</div>
        <div style={{ position: "absolute", left: "10%", top: "35%", fontSize: m ? 20 : 30 }}>🌳</div>
        {/* Still subject */}
        <div style={{ position: "absolute", left: "45%", top: "33%", fontSize: m ? 42 : 64 }}>🦌</div>
        {/* Moving fox — shows motion blur at slow shutter */}
        <div style={{ position: "absolute", left: `${foxX}%`, top: "55%", fontSize: m ? 18 : 26, filter: `blur(${sn >= 1 / 60 ? Math.min(sn * 5, 12) : 0}px)`, transition: "filter .1s" }}>🦊</div>
        {/* Fast-moving bird */}
        <div style={{ position: "absolute", left: `${birdX}%`, top: `${birdY}%`, fontSize: m ? 14 : 20, filter: `blur(${sn >= 1 / 250 ? Math.min(sn * 8, 16) : 0}px)`, transition: "filter .1s" }}>🦅</div>
        {/* Foreground */}
        <div style={{ position: "absolute", left: "25%", top: "68%", fontSize: m ? 16 : 22 }}>🌸</div>
        <div style={{ position: "absolute", left: "8%", top: "78%", fontSize: m ? 20 : 28 }}>🌿</div>
        <div style={{ position: "absolute", top: 6, left: 6 }}><Tg bg="rgba(0,0,0,.5)" c="#fff">EV {ev.toFixed(1)}</Tg></div>
        {/* Motion indicator */}
        {sn >= 1 / 60 && <div style={{ position: "absolute", bottom: 6, right: 6 }}><Tg bg="rgba(240,80,80,.3)" c="var(--rd)">Motion Blur Active</Tg></div>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[{ lb: "Aperture", v: ap, o: APS.filter(a => a >= 1.4), fn: sA, fmt: v => `f/${v}`, tg: ap <= 2.8 ? "Shallow DoF" : "Deep DoF" }, { lb: "Shutter", v: ss, o: SSS, fn: sS, fmt: v => `${v}s`, tg: ssV(ss) <= 1 / 250 ? "Freeze" : "Motion Blur" }, { lb: "ISO", v: iso, o: ISOS, fn: sI, fmt: v => `ISO ${v}`, tg: iso <= 400 ? "Clean" : "Noisy" }].map((c, i) => (
          <div key={i} style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}>
            <Ct lb={c.lb} v={c.v} o={c.o} fn={c.fn} fmt={c.fmt} /><Tg c="var(--ac)">{c.tg}</Tg>
          </div>
        ))}
      </div>
      <EvM ev={ev} />
    </div>
  );
}

// ─── DoF LAB (with spotlight focus zone) ───
function DofP() {
  const m = M();
  const [fl, sF] = useState(50), [ap, sA] = useState(2.8), [fd, sFd] = useState(3);
  const dof = dofC(ap, fl, fd);
  const objs = [{ e: "🌿", d: 0.4, y: 80, x: 5 }, { e: "🌸", d: 1, y: 70, x: 18 }, { e: "👩", d: 3, y: 38, x: 40 }, { e: "🌳", d: 10, y: 32, x: 70 }, { e: "🏔️", d: 100, y: 16, x: 85 }];
  return (
    <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}>
      <h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 10 }}>Depth of Field</h2>
      <div style={{ height: m ? 150 : 210, background: "linear-gradient(180deg,#8ab4d4 0%,#a0c8a0 40%,#5a8a3a 80%,#3a5522 100%)", borderRadius: 8, overflow: "hidden", position: "relative", border: "1px solid var(--bd)", marginBottom: 14 }}>
        {/* Transparent vertical DoF zone bar — contrast colors */}
        {(() => {
          const maxD = 50, nearP = Math.min(100, dof.n / maxD * 100), farP = Math.min(100, (isFinite(dof.f) ? dof.f : maxD) / maxD * 100);
          const leftP = 100 - farP, widthP = farP - nearP;
          return (
            <div style={{ position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none" }}>
              {/* Out-of-focus zones — blue tint */}
              <div style={{ position: "absolute", top: 0, bottom: 18, left: 0, width: `${leftP}%`, background: "rgba(80,100,220,.1)", borderRight: "2px dashed rgba(240,80,80,.4)" }} />
              {isFinite(dof.f) && <div style={{ position: "absolute", top: 0, bottom: 18, left: `${leftP + widthP}%`, right: 0, background: "rgba(80,100,220,.1)", borderLeft: "2px dashed rgba(240,80,80,.4)" }} />}
              {/* Sharp zone — orange/amber */}
              <div style={{ position: "absolute", top: 0, bottom: 18, left: `${leftP}%`, width: `${Math.max(2, widthP)}%`, background: "rgba(224,160,60,.06)", borderLeft: "2px solid rgba(224,160,60,.4)", borderRight: isFinite(dof.f) ? "2px solid rgba(224,160,60,.4)" : "none", transition: "all .3s" }}>
                <div style={{ position: "absolute", top: 4, left: "50%", transform: "translateX(-50%)", fontSize: 7, fontFamily: "var(--mn)", color: "rgba(224,180,60,.8)", whiteSpace: "nowrap", textShadow: "0 0 4px rgba(0,0,0,.8)", fontWeight: 700 }}>IN FOCUS</div>
                <div style={{ position: "absolute", bottom: 2, left: 2, fontSize: 6, fontFamily: "var(--mn)", color: "rgba(240,80,80,.8)" }}>{dof.n.toFixed(1)}m</div>
                <div style={{ position: "absolute", bottom: 2, right: 2, fontSize: 6, fontFamily: "var(--mn)", color: "rgba(240,80,80,.8)" }}>{isFinite(dof.f) ? dof.f.toFixed(1) + "m" : "∞"}</div>
              </div>
            </div>
          );
        })()}
        {objs.map((o, i) => {
          const bl = blC(o.d, fd, ap, fl);
          const inF = bl < 1.5;
          return (
            <div key={i} style={{ position: "absolute", left: `${o.x}%`, top: `${o.y}%`, fontSize: m ? 22 : 32, filter: `blur(${bl}px)`, userSelect: "none", pointerEvents: "none", transform: "translate(-50%,-50%)" }}>
              {o.e}
              {/* Spotlight on focused area */}
              {inF && <div style={{ position: "absolute", inset: -6, borderRadius: "50%", boxShadow: "0 0 16px 4px rgba(64,200,120,.25)", border: "1px solid rgba(64,200,120,.3)", pointerEvents: "none" }} />}
            </div>
          );
        })}
        {/* DoF zone bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 18, background: "rgba(0,0,0,.5)", display: "flex", alignItems: "center", padding: "0 4px" }}>
          <div style={{ position: "relative", flex: 1, height: 6, background: "var(--s4)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: `${Math.min(dof.n / 50 * 100, 100)}%`, width: `${Math.min((isFinite(dof.f) ? dof.f : 50) / 50 * 100 - dof.n / 50 * 100, 100)}%`, height: "100%", background: "var(--gr)", opacity: .4, borderRadius: 3 }} />
            <div style={{ position: "absolute", left: `${Math.min(fd / 50 * 100, 100)}%`, width: 2, height: "100%", background: "var(--ac)" }} />
          </div>
          <span style={{ fontSize: 7, color: "var(--gr)", fontFamily: "var(--mn)", marginLeft: 4 }}>{isFinite(dof.t) ? dof.t.toFixed(1) + "m" : "∞"}</span>
        </div>
        <div style={{ position: "absolute", top: 4, left: 4 }}><Tg bg="rgba(0,0,0,.6)" c="var(--gr)">DoF: {isFinite(dof.t) ? dof.t.toFixed(1) + "m" : "∞"}</Tg></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr 1fr", gap: 10 }}>
        <div style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}><Ct lb="Aperture" v={ap} o={APS} fn={sA} fmt={v => `f/${v}`} /></div>
        <div style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}><Ct lb="Focal" v={fl} o={LENSES.map(l => l.f)} fn={sF} fmt={v => `${v}mm`} /></div>
        <div style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}><Sl lb="Focus" v={fd} mn={0.3} mx={50} st={.1} fn={sFd} fmt={v => `${v.toFixed(1)}m`} /></div>
      </div>
    </div>
  );
}

// ─── COLOR, COMPOSE, LIGHTING, BRANDS, GALLERY, LEARN, FEEDBACK, ADMIN ───
// (These are kept concise but fully functional + mobile responsive)

function ColP() {
  const m = M(); const [k, sK] = useState(5500), [sat, sS] = useState(100), [sn, sSn] = useState("day");
  const sns = { day: { n: "Day", k: 5500, bg: "linear-gradient(180deg,#87CEEB,#90c090 60%,#5a8a3a)" }, gold: { n: "Gold", k: 4000, bg: "linear-gradient(180deg,#e8a050,#c88040,#806030)" }, tung: { n: "Tungsten", k: 3200, bg: "linear-gradient(180deg,#3a3020,#4a3828,#302018)" }, shade: { n: "Shade", k: 7000, bg: "linear-gradient(180deg,#8090b0,#90a0c0,#6a7a4a)" } };
  const sc = sns[sn], wf = wbC(k), bal = Math.abs(k - sc.k) < 400;
  return <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}><h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 10 }}>Color & WB</h2><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 10 }}>{Object.entries(sns).map(([key, s]) => <B key={key} sm on={sn === key} onClick={() => sSn(key)}>{s.n}</B>)}</div><div style={{ height: m ? 130 : 180, borderRadius: 8, overflow: "hidden", position: "relative", border: "1px solid var(--bd)", marginBottom: 14, background: sc.bg, filter: `${wf} saturate(${sat / 100})` }}><div style={{ position: "absolute", left: "20%", top: "25%", fontSize: m ? 30 : 45 }}>🏔️</div><div style={{ position: "absolute", left: "50%", top: "35%", fontSize: m ? 40 : 60 }}>👩</div><div style={{ position: "absolute", left: "75%", top: "50%", fontSize: m ? 22 : 30 }}>🌳</div><div style={{ position: "absolute", top: 5, left: 5 }}><Tg c={bal ? "var(--gr)" : "var(--yl)"} bg="rgba(0,0,0,.6)">{bal ? "✓" : "⚠"} {k}K</Tg></div></div><div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr", gap: 10 }}><div style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}><Sl lb="WB" v={k} mn={2500} mx={10000} st={100} fn={sK} fmt={v => `${v}K`} /><div style={{ height: 8, borderRadius: 4, background: "linear-gradient(90deg,#4060ff,#fff,#ff4020)" }} /></div><div style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}><Sl lb="Saturation" v={sat} mn={0} mx={200} st={1} fn={sS} fmt={v => `${v}%`} /></div></div></div>;
}

function CompP() {
  const m = M(); const [r, sR] = useState("thirds"), [ov, sO] = useState(true);
  const ro = r2 => { if (r2 === "thirds") return [1, 2].map(i => <div key={`t${i}`}><div style={{ position: "absolute", left: `${i / 3 * 100}%`, top: 0, width: 1, height: "100%", background: "rgba(255,200,50,.4)" }} /><div style={{ position: "absolute", top: `${i / 3 * 100}%`, left: 0, height: 1, width: "100%", background: "rgba(255,200,50,.4)" }} /></div>); if (r2 === "golden") { const a = 1 / 2.618, b = 1 - a; return [a, b].map((p, i) => <div key={`g${i}`}><div style={{ position: "absolute", left: `${p * 100}%`, top: 0, width: 1, height: "100%", background: "rgba(200,150,255,.4)" }} /><div style={{ position: "absolute", top: `${p * 100}%`, left: 0, height: 1, width: "100%", background: "rgba(200,150,255,.4)" }} /></div>); } if (r2 === "diag") return <svg key="d" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="0" y1="0" x2="100" y2="100" stroke="rgba(100,200,255,.4)" strokeWidth=".5" /><line x1="100" y1="0" x2="0" y2="100" stroke="rgba(100,200,255,.4)" strokeWidth=".5" /></svg>; return null; };
  return <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}><h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 10 }}>Composition</h2><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 10 }}>{["thirds", "golden", "diag"].map(k => <B key={k} sm on={r === k} onClick={() => sR(k)}>{k}</B>)}</div><div style={{ height: m ? 160 : 240, borderRadius: 8, overflow: "hidden", position: "relative", border: "1px solid var(--bd)", background: "linear-gradient(180deg,#4a6fa5,#9ab8a0 35%,#6d8b4e 60%,#3a5522 100%)" }}><div style={{ position: "absolute", left: "33%", top: "30%", fontSize: m ? 42 : 60 }}>👩</div><div style={{ position: "absolute", left: "68%", top: "48%", fontSize: m ? 24 : 34 }}>🌳</div><div style={{ position: "absolute", left: "15%", top: "18%", fontSize: m ? 26 : 38 }}>🏔️</div><div style={{ position: "absolute", left: "80%", top: "65%", fontSize: m ? 16 : 22 }}>🌸</div>{ov && ro(r)}<div style={{ position: "absolute", top: 5, right: 5 }}><B sm on onClick={() => sO(o => !o)} sx={{ background: "rgba(0,0,0,.5)", border: "1px solid rgba(255,255,255,.2)", color: "#fff" }}>{ov ? "Hide" : "Show"}</B></div></div></div>;
}

function LitP() {
  const m = M();
  const [ky, sK] = useState({ a: 45, i: 100, c: "#fff8e0" });
  const [fi, sF] = useState({ a: -30, i: 50, c: "#e8f0ff" });
  const [bk, sB] = useState({ a: 160, i: 70, c: "#ffe8d0" });
  const [pov, sPov] = useState("front");
  const rt = (ky.i / (fi.i || 1)).toFixed(1);
  const lS = l => { const rad = l.a * Math.PI / 180; return { left: `${50 + Math.cos(rad) * 35}%`, top: `${50 - Math.sin(rad) * (pov === "top" ? 35 : 20)}%`, background: `radial-gradient(circle,${l.c}${Math.floor(l.i * 2.55).toString(16).padStart(2, "0")},transparent 70%)`, width: pov === "top" ? 100 : 120, height: pov === "top" ? 100 : 120, borderRadius: "50%", position: "absolute", transform: "translate(-50%,-50%)", pointerEvents: "none" }; };
  // Light body indicator
  const lB = (l, label) => { const rad = l.a * Math.PI / 180; return <div style={{ position: "absolute", left: `${50 + Math.cos(rad) * 42}%`, top: `${50 - Math.sin(rad) * (pov === "top" ? 42 : 26)}%`, transform: "translate(-50%,-50%)", zIndex: 10, textAlign: "center" }}><div style={{ width: 14, height: 14, borderRadius: 3, background: l.c, border: "2px solid rgba(255,255,255,.3)", boxShadow: `0 0 8px ${l.c}80` }} /><div style={{ fontSize: 6, color: "rgba(255,255,255,.5)", fontFamily: "var(--mn)", marginTop: 1 }}>{label}</div></div>; };

  return <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}>
    <h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 4 }}>3-Key Lighting</h2>
    <p style={{ fontSize: 10, color: "var(--t2)", marginBottom: 10 }}>Adjust key, fill, back light. Switch POV to see light positions from different angles.</p>
    <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>{["front", "top", "dop"].map(v => <B key={v} sm on={pov === v} onClick={() => sPov(v)}>{v === "front" ? "Front View" : v === "top" ? "Bird's Eye" : "DoP View"}</B>)}</div>
    <div style={{ height: m ? 200 : 280, background: "radial-gradient(ellipse at 50% 50%,var(--s3),var(--bg))", borderRadius: 8, overflow: "hidden", position: "relative", border: "1px solid var(--bd)", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={lS(ky)} /><div style={lS(fi)} /><div style={lS(bk)} />
      {lB(ky, "Key")}{lB(fi, "Fill")}{lB(bk, "Back")}
      {/* Subject with 3D-ish depth via shadow + perspective */}
      <div style={{ fontSize: m ? 60 : 90, zIndex: 5, position: "relative", filter: `brightness(${.3 + ky.i / 140 + fi.i / 280})`, textShadow: pov === "top" ? "none" : `${-Math.cos(ky.a * Math.PI / 180) * 8}px ${Math.sin(ky.a * Math.PI / 180) * 8}px 12px rgba(0,0,0,.6)`, transform: pov === "top" ? "rotateX(70deg)" : pov === "dop" ? "perspective(200px) rotateY(-15deg)" : "none" }}>{pov === "top" ? "🔵" : "👤"}</div>
      <div style={{ position: "absolute", top: 5, left: 5, display: "flex", gap: 3 }}><Tg bg="rgba(0,0,0,.6)" c="var(--yl)">Key:{ky.i}%</Tg><Tg bg="rgba(0,0,0,.6)" c="var(--bl)">Fill:{fi.i}%</Tg><Tg bg="rgba(0,0,0,.6)" c="var(--ac)">{rt}:1</Tg></div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr 1fr", gap: 10 }}>
      {[{ n: "Key", l: ky, s: sK, c: "var(--yl)" }, { n: "Fill", l: fi, s: sF, c: "var(--bl)" }, { n: "Back", l: bk, s: sB, c: "var(--ac)" }].map((lt, i) => (
        <div key={i} style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--bd)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: lt.c, marginBottom: 8, fontFamily: "var(--mn)" }}>{lt.n}</div>
          <Sl lb="Angle" v={lt.l.a} mn={-180} mx={180} st={5} fn={v => lt.s({ ...lt.l, a: v })} fmt={v => `${v}°`} />
          <Sl lb="Power" v={lt.l.i} mn={0} mx={100} st={1} fn={v => lt.s({ ...lt.l, i: v })} fmt={v => `${v}%`} />
          <div style={{ display: "flex", gap: 4, marginTop: 4 }}>{["#fff8e0", "#e8f0ff", "#ffe8d0", "#ffd0d0", "#d0ffe0", "#d0d0ff"].map(c => <div key={c} onClick={() => lt.s({ ...lt.l, c })} style={{ width: 20, height: 20, borderRadius: 4, background: c, cursor: "pointer", border: lt.l.c === c ? "2.5px solid var(--ac)" : "1px solid var(--bd)" }} />)}</div>
        </div>
      ))}
    </div>
  </div>;
}

function BrandsP({ onSel }) {
  const m = M(); const [sb, sSb] = useState(null);
  const fl = sb ? LENSES.filter(l => l.b === sb) : LENSES;
  return <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}><h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 10 }}>Brands & Lenses</h2><div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 12 }}><B sm on={!sb} onClick={() => sSb(null)}>All ({LENSES.length})</B>{BRANDS.map(b => <B key={b.id} sm on={sb === b.id} onClick={() => sSb(sb === b.id ? null : b.id)}>{b.n}</B>)}</div><div style={{ background: "var(--s2)", borderRadius: 8, border: "1px solid var(--bd)" }}><div style={{ maxHeight: 400, overflowY: "auto" }} className="sc">{fl.map((l, i) => { const li = LENSES.indexOf(l); return <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderBottom: "1px solid var(--s3)" }}><div><div style={{ fontSize: 11, fontWeight: 600 }}>{BRANDS.find(b => b.id === l.b)?.n} {l.n}</div><div style={{ display: "flex", gap: 4, marginTop: 3 }}><Tg>{l.t}</Tg><Tg c="var(--ac)">f/{l.ma}</Tg></div></div><div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--mn)", color: "var(--ac)" }}>{l.f}mm</div><B sm on onClick={() => onSel(li)}><I n="zap" s={10} /> Use</B></div></div>; })}</div></div></div>;
}

function GalP({ caps, onDel }) {
  const m = M(); const [sel, sS] = useState(null);
  const dl = (c) => {
    const a = document.createElement("a");
    a.href = c.du;
    a.download = `phomulator_${c.meta?.camera || "photo"}_${c.meta?.focal || ""}mm_f${c.meta?.ap || ""}_${c.meta?.ss || ""}_ISO${c.meta?.iso || ""}.png`;
    a.click();
  };
  const dlMeta = (c) => {
    const txt = Object.entries(c.meta || {}).map(([k, v]) => `${k}: ${v}`).join("\n");
    const blob = new Blob([txt], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `phomulator_metadata_${c.meta?.focal || ""}mm.txt`; a.click();
  };
  return (
    <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}>
      <h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 10 }}><I n="img" /> Gallery</h2>
      {caps.length === 0 ? <div style={{ textAlign: "center", padding: 30, color: "var(--t3)", fontSize: 12 }}>No captures yet.</div> : (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(${m ? 140 : 200}px,1fr))`, gap: 8 }}>
          {caps.map((c, i) => (
            <div key={i} onClick={() => sS(sel === i ? null : i)} style={{
              background: "var(--s2)", borderRadius: 6, overflow: "hidden",
              border: sel === i ? "1px solid var(--acD)" : "1px solid var(--bd)", cursor: "pointer",
            }}>
              <img src={c.du} alt="" style={{ width: "100%", height: m ? 80 : 110, objectFit: "cover", display: "block" }} />
              <div style={{ padding: "6px 8px" }}>
                <div style={{ fontSize: 9, fontFamily: "var(--mn)", color: "var(--ac)", fontWeight: 600 }}>
                  {c.meta?.camera} {c.meta?.focal}mm f/{c.meta?.ap} {c.meta?.ss}s ISO{c.meta?.iso}
                </div>
                <div style={{ fontSize: 7, color: "var(--t3)", marginTop: 1 }}>
                  {c.meta?.scene} | WB:{c.meta?.wb} | EV:{c.meta?.ev}
                </div>
                <div style={{ fontSize: 7, color: "var(--t3)" }}>{c.meta?.date}</div>
                {sel === i && (
                  <div style={{ marginTop: 6 }}>
                    {/* Full metadata */}
                    <div style={{ background: "var(--s3)", borderRadius: 4, padding: 6, marginBottom: 6, border: "1px solid var(--bd)" }}>
                      {Object.entries(c.meta || {}).map(([k, v], j) => (
                        <div key={j} style={{ display: "flex", justifyContent: "space-between", fontSize: 8, padding: "1px 0", borderBottom: "1px solid var(--s4)" }}>
                          <span style={{ color: "var(--t3)", textTransform: "capitalize" }}>{k}</span>
                          <span style={{ fontFamily: "var(--mn)", color: "var(--tx)" }}>{v}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 4 }}>
                      <B sm on onClick={e => { e.stopPropagation(); dl(c); }}><I n="dl" s={10} /> Image</B>
                      <B sm onClick={e => { e.stopPropagation(); dlMeta(c); }}><I n="dl" s={10} /> Metadata</B>
                      <B sm onClick={e => { e.stopPropagation(); onDel(i); sS(null); }} sx={{ color: "var(--rd)" }}><I n="del" s={10} /></B>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LearnP({ media, onAdd, onDel, adm }) {
  const m = M(); const [sh, sSh] = useState(false), [t, sT] = useState(""), [d, sD] = useState(""), [cat, sCat] = useState("composition"), [ty, sTy] = useState("photo"), [u, sU] = useState(""), [ft, sFt] = useState("all");
  const cats = ["composition", "color", "exposure", "lighting", "portrait", "landscape"];
  const fl = ft === "all" ? media : media.filter(mm => mm.cat === ft);
  const add = () => { if (!t.trim()) return; onAdd({ title: t, desc: d, cat, typ: ty, url: u, ts: Date.now() }); sT(""); sD(""); sU(""); sSh(false); };
  return <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}><h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700 }}><I n="book" /> Learn</h2>{adm && <B sm onClick={() => sSh(!sh)}><I n="up" s={11} /> Upload</B>}</div>{adm && sh && <div style={{ background: "var(--s2)", borderRadius: 8, padding: 12, border: "1px solid var(--acD)", marginBottom: 12 }}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 6 }}><input value={t} onChange={e => sT(e.target.value)} placeholder="Title" style={{ background: "var(--s3)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "6px 8px", fontSize: 11, outline: "none" }} /><input value={u} onChange={e => sU(e.target.value)} placeholder="Image/Video URL" style={{ background: "var(--s3)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "6px 8px", fontSize: 11, outline: "none" }} /></div><div style={{ display: "flex", gap: 5, marginBottom: 6 }}><select value={cat} onChange={e => sCat(e.target.value)} style={{ background: "var(--s3)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "5px 8px", fontSize: 10, outline: "none" }}>{cats.map(c => <option key={c} value={c}>{c}</option>)}</select><B sm on={ty === "photo"} onClick={() => sTy("photo")}>Photo</B><B sm on={ty === "video"} onClick={() => sTy("video")}>Video</B></div><B sm on onClick={add}><I n="ok" s={10} /> Add</B></div>}<div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 12 }}><B sm on={ft === "all"} onClick={() => sFt("all")}>All</B>{cats.map(c => <B key={c} sm on={ft === c} onClick={() => sFt(c)}>{c}</B>)}</div>{fl.length === 0 ? <div style={{ textAlign: "center", padding: 24, color: "var(--t3)" }}>No content.</div> : <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(${m ? 150 : 190}px,1fr))`, gap: 8 }}>{fl.map((mm, i) => <div key={i} style={{ background: "var(--s2)", borderRadius: 6, overflow: "hidden", border: "1px solid var(--bd)" }}><div style={{ height: 90, background: "var(--s3)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>{mm.url ? <img src={mm.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { e.target.style.display = "none"; }} /> : <span style={{ fontSize: 22 }}>📷</span>}</div><div style={{ padding: "7px 9px" }}><div style={{ fontSize: 11, fontWeight: 600 }}>{mm.title}</div><div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}><Tg>{mm.cat}</Tg>{adm && <span onClick={() => onDel(i)} style={{ cursor: "pointer", color: "var(--rd)" }}><I n="del" s={11} /></span>}</div></div></div>)}</div>}</div>;
}

// ─── FEEDBACK PAGE ───
function FbP({ fb, setFb }) {
  const m = M();
  return (
    <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 600, margin: "0 auto", width: "100%", textAlign: "center" }}>
      <h2 style={{ fontSize: m ? 18 : 22, fontWeight: 700, marginBottom: 6 }}><I n="heart" /> Feedback</h2>
      <p style={{ fontSize: 11, color: "var(--t2)", marginBottom: 24 }}>How do you feel about Phomulator?</p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 24 }}>
        {[{ e: "❤️", k: "love", l: "Love It" }, { e: "👍", k: "like", l: "Like It" }, { e: "🤔", k: "meh", l: "It's OK" }].map(r => (
          <div key={r.k} onClick={() => setFb(p => ({ ...p, [r.k]: (p[r.k] || 0) + 1 }))} style={{ cursor: "pointer", textAlign: "center", padding: 16, borderRadius: 12, background: "var(--s2)", border: "1px solid var(--bd)", minWidth: 90, transition: "transform .1s" }} onMouseDown={e => e.currentTarget.style.transform = "scale(.95)"} onMouseUp={e => e.currentTarget.style.transform = ""}>
            <div style={{ fontSize: 36, marginBottom: 6 }}>{r.e}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "var(--t2)" }}>{r.l}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "var(--ac)", fontFamily: "var(--mn)", marginTop: 4 }}>{fb[r.k] || 0}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 10, color: "var(--t3)" }}>Total: {Object.values(fb).reduce((a, b) => a + b, 0)} reactions</div>
    </div>
  );
}

// ─── ADMIN CONFIG ───
function AdminP({ cfg, setCfg, cEls, setCEls, pageEls, setPageEls }) {
  const m = M();
  const [emo, sE] = useState("⭐"), [lb, sL] = useState(""), [di, sD] = useState(5);
  const [elPage, setElPage] = useState("sim");
  const [newX, setNewX] = useState(50), [newY, setNewY] = useState(50), [newS, setNewS] = useState(40);
  const [newCat, setNewCat] = useState("still"), [newUrl, setNewUrl] = useState("");
  const addEl = () => {
    if (!lb) return;
    const el = { id: `c${Date.now()}`, e: emo, l: lb, d: di, x: newX, y: newY, s: newS, z: 2, cat: newCat, url: newUrl || "" };
    if (elPage === "sim") { setCEls(p => [...p, el]); }
    else { setPageEls(p => ({ ...p, [elPage]: [...(p[elPage] || []), el] })); }
    sL(""); setNewUrl("");
  };
  const delEl = (page, idx) => {
    if (page === "sim") setCEls(p => p.filter((_, j) => j !== idx));
    else setPageEls(p => ({ ...p, [page]: (p[page] || []).filter((_, j) => j !== idx) }));
  };
  const curEls = elPage === "sim" ? cEls : (pageEls[elPage] || []);

  const inp = (label, key, type = "text") => (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
      <input value={cfg[key] || ""} onChange={e => setCfg(p => ({ ...p, [key]: e.target.value }))} type={type}
        style={{ width: "100%", background: "var(--s3)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "7px 10px", fontSize: 11, outline: "none" }} />
    </div>
  );

  const pages = [
    { k: "sim", l: "Simulator" }, { k: "exp", l: "Exposure" }, { k: "dof", l: "DoF" },
    { k: "col", l: "Color" }, { k: "comp", l: "Compose" }, { k: "lit", l: "Lighting" },
  ];

  return (
    <div className="sc" style={{ flex: 1, overflowY: "auto", padding: m ? 12 : 16, maxWidth: 860, margin: "0 auto", width: "100%" }}>
      <h2 style={{ fontSize: m ? 16 : 18, fontWeight: 700, marginBottom: 4 }}><I n="gear" /> Admin Config</h2>
      <p style={{ fontSize: 10, color: "var(--t2)", marginBottom: 14 }}>Configure all pages, colors, backgrounds, and scene elements.</p>

      <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "1fr 1fr", gap: 12 }}>
        <div style={{ background: "var(--s2)", borderRadius: 8, padding: 14, border: "1px solid var(--bd)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ac)", marginBottom: 10 }}>Landing Page</div>
          {inp("App Title", "title")}
          {inp("Subtitle", "sub")}
          {inp("Description", "desc")}
          {inp("Copyright Text", "copyright")}
        </div>
        <div style={{ background: "var(--s2)", borderRadius: 8, padding: 14, border: "1px solid var(--bd)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ac)", marginBottom: 10 }}>Theme & Backgrounds</div>
          {inp("Accent Color (hex)", "acColor")}
          {inp("Button Border Radius (px)", "btnRadius")}
          {inp("Portrait BG (CSS/URL)", "bgPortrait")}
          {inp("Wilderness BG (CSS/URL)", "bgWild")}
          {inp("Urban BG (CSS/URL)", "bgUrban")}
          {inp("Restaurant BG (CSS/URL)", "bgDining")}
        </div>
      </div>

      {/* Per-page element manager */}
      <div style={{ background: "var(--s2)", borderRadius: 8, padding: 14, border: "1px solid var(--bd)", marginTop: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ac)", marginBottom: 10 }}>Page Element Manager</div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
          {pages.map(p => <B key={p.k} sm on={elPage === p.k} onClick={() => setElPage(p.k)}>{p.l}</B>)}
        </div>

        <div style={{ background: "var(--s3)", borderRadius: 6, padding: 10, marginBottom: 10 }}>
          <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", marginBottom: 6 }}>ADD ELEMENT TO: {pages.find(p => p.k === elPage)?.l}</div>
          <div style={{ display: "grid", gridTemplateColumns: m ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: 6, marginBottom: 8 }}>
            <input value={emo} onChange={e => sE(e.target.value)} placeholder="Emoji/Icon" style={{ background: "var(--s4)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "6px", fontSize: 14, outline: "none", textAlign: "center" }} />
            <input value={lb} onChange={e => sL(e.target.value)} placeholder="Label" style={{ background: "var(--s4)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "6px 8px", fontSize: 10, outline: "none" }} />
            <input type="number" value={di} onChange={e => sD(+e.target.value)} placeholder="Distance (m)" style={{ background: "var(--s4)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "6px", fontSize: 10, outline: "none" }} />
            <select value={newCat} onChange={e => setNewCat(e.target.value)} style={{ background: "var(--s4)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "5px", fontSize: 9, outline: "none" }}>
              {["bg", "still", "slow", "speed", "subject", "fg"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 8 }}>
            <Sl lb="X %" v={newX} mn={0} mx={100} st={1} fn={setNewX} fmt={v => v} />
            <Sl lb="Y %" v={newY} mn={0} mx={100} st={1} fn={setNewY} fmt={v => v} />
            <Sl lb="Size" v={newS} mn={10} mx={200} st={5} fn={setNewS} fmt={v => v} />
          </div>
          <input value={newUrl} onChange={e => setNewUrl(e.target.value)} placeholder="Image/SVG/Video URL (optional — renders as <img> if provided)" style={{ width: "100%", background: "var(--s4)", color: "var(--tx)", border: "1px solid var(--bd)", borderRadius: 5, padding: "6px 8px", fontSize: 10, outline: "none", marginBottom: 8 }} />
          <B sm on onClick={addEl}><I n="ok" s={10} /> Add to {pages.find(p => p.k === elPage)?.l}</B>
        </div>

        {/* Current elements for selected page */}
        <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--mn)", marginBottom: 6 }}>ELEMENTS IN {pages.find(p => p.k === elPage)?.l.toUpperCase()} ({curEls.length})</div>
        {curEls.length === 0 ? <div style={{ fontSize: 10, color: "var(--t3)", padding: 8 }}>No custom elements. Use the form above to add.</div> : (
          <div style={{ maxHeight: 200, overflowY: "auto" }} className="sc">
            {curEls.map((el, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", borderBottom: "1px solid var(--s4)", fontSize: 10 }}>
                <span>{el.e} {el.l} <Tg>{el.cat}</Tg> <span style={{ color: "var(--t3)" }}>({el.d}m, {el.x}%x{el.y}%)</span></span>
                <span onClick={() => delEl(elPage, i)} style={{ cursor: "pointer", color: "var(--rd)", padding: "2px 6px" }}>✕</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AUTH MODAL ───
function Auth({ onOk, onX }) {
  const [pw, sP] = useState(""), [er, sE] = useState(false);
  const go = () => { if (pw === PW) { onOk(); onX(); } else { sE(true); setTimeout(() => sE(false), 1500); } };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(0,0,0,.7)", display: "flex", alignItems: "center", justifyContent: "center", animation: "fI .15s" }} onClick={onX}>
      <div onClick={e => e.stopPropagation()} style={{ background: "var(--s1)", borderRadius: 10, padding: 24, border: "1px solid var(--bd)", width: 300, animation: "sI .2s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}><I n="lock" /><span style={{ fontSize: 14, fontWeight: 700 }}>Admin Login</span></div>
        <input type="password" value={pw} onChange={e => sP(e.target.value)} onKeyDown={e => e.key === "Enter" && go()} style={{ width: "100%", background: "var(--s3)", color: "var(--tx)", border: er ? "1px solid var(--rd)" : "1px solid var(--bd)", borderRadius: 6, padding: "10px 12px", fontSize: 12, fontFamily: "var(--mn)", outline: "none", marginBottom: 6 }} placeholder="Password" autoFocus />
        {er && <div style={{ fontSize: 9, color: "var(--rd)", marginBottom: 4 }}>Wrong password</div>}
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}><B on onClick={go}><I n="ok" s={12} /> Login</B><B onClick={onX}><I n="x" s={12} /></B></div>
      </div>
    </div>
  );
}

// ═══════════════════════════════
// ─── MAIN APP ───
// ═══════════════════════════════
export default function App() {
  const m = M();
  const [pg, sPg] = useState("home");
  const [caps, sCaps] = useState([]);
  const [ori, sOri] = useState("landscape");
  const [adm, sAdm] = useState(false);
  const [auth, sAuth] = useState(false);
  const [moreOpen, sMo] = useState(false);
  const [bL, sBL] = useState(null);
  const [cEls, sCEls] = useState([]);
  const [pageEls, sPageEls] = useState({ exp: [], dof: [], col: [], comp: [], lit: [] });
  const [fb, sFb] = useState({ love: 12, like: 8, meh: 2 });
  const [media, sMedia] = useState([
    { title: "Rule of Thirds", desc: "Subject at intersection.", cat: "composition", typ: "photo", url: "", ts: 1 },
    { title: "Golden Hour", desc: "Warm tones.", cat: "color", typ: "photo", url: "", ts: 2 },
  ]);
  const [cfg, sCfg] = useState({
    title: "Phomulator", sub: "Photography Simulator & Learning Platform",
    desc: "Master exposure, depth of field, composition, and lighting with real-time simulators. No camera needed.",
    copyright: "© 2026 Phomulator. All rights reserved.",
    acColor: "", bgPortrait: "", bgWild: "", bgUrban: "", bgDining: "",
  });

  const scenes = useMemo(() => mkScenes(cfg), [cfg]);
  const go = p => { sPg(p); sMo(false); };

  const page = () => {
    switch (pg) {
      case "home": return <Landing go={go} adm={adm} cfg={cfg} />;
      case "sim": return <SimP onCap={c => sCaps(p => [c, ...p])} ori={ori} setOri={sOri} bL={bL} cEls={cEls} scenes={scenes} cfg={cfg} />;
      case "exp": return <ExpP />;
      case "dof": return <DofP />;
      case "col": return <ColP />;
      case "comp": return <CompP />;
      case "lit": return <LitP />;
      case "brands": return <BrandsP onSel={i => { sBL(i); go("sim"); }} />;
      case "gal": return <GalP caps={caps} onDel={i => sCaps(p => p.filter((_, j) => j !== i))} />;
      case "learn": return <LearnP media={media} onAdd={mm => sMedia(p => [mm, ...p])} onDel={i => sMedia(p => p.filter((_, j) => j !== i))} adm={adm} />;
      case "fb": return <FbP fb={fb} setFb={sFb} />;
      case "admin": return <AdminP cfg={cfg} setCfg={sCfg} cEls={cEls} setCEls={sCEls} pageEls={pageEls} setPageEls={sPageEls} />;
      default: return <Landing go={go} adm={adm} cfg={cfg} />;
    }
  };

  // Dynamic accent color
  const acStyle = cfg.acColor ? `<style>:root{--ac:${cfg.acColor};--acB:${cfg.acColor}14;--acD:${cfg.acColor}38}</style>` : "";

  return (
    <div style={{ background: "var(--bg)", color: "var(--tx)", fontFamily: "var(--fn)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <style>{CSS}</style>
      {acStyle && <style dangerouslySetInnerHTML={{ __html: acStyle.replace(/<\/?style>/g, "") }} />}
      {auth && <Auth onOk={() => sAdm(true)} onX={() => sAuth(false)} />}

      {/* HEADER */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px", height: 44, borderBottom: "1px solid var(--bd)", background: "var(--s1)", flexShrink: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }} onClick={() => go("home")}>
          <div style={{ width: 26, height: 26, borderRadius: 6, background: "linear-gradient(135deg,var(--ac),#a04510)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I n="cam" s={14} /></div>
          {!m && <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: -.3 }}>{cfg.title || "Phomulator"}</span>}
        </div>

        <nav style={{ display: "flex", gap: 2, overflowX: "auto", maxWidth: m ? "48vw" : "none" }} className="sc">
          {NAV.map(p => (
            <button key={p.k} onClick={() => go(p.k)} style={{
              background: pg === p.k ? "var(--acB)" : "transparent",
              border: pg === p.k ? "1px solid var(--acD)" : "1px solid transparent",
              color: pg === p.k ? "var(--ac)" : "var(--t2)",
              padding: m ? "4px 5px" : "5px 10px", borderRadius: 5,
              cursor: "pointer", fontSize: m ? 8 : 9, fontWeight: 600,
              whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 3
            }}><I n={p.i} s={m ? 10 : 13} />{!m && p.l}</button>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 4, position: "relative" }}>
          {caps.length > 0 && <B sm onClick={() => go("gal")}><I n="img" s={10} /><span style={{ background: "var(--ac)", color: "#fff", fontSize: 7, borderRadius: 5, padding: "1px 4px", fontWeight: 700 }}>{caps.length}</span></B>}
          <B sm on={moreOpen} onClick={() => sMo(!moreOpen)}><I n="menu" s={12} /></B>
          {moreOpen && (
            <div style={{ position: "absolute", top: 38, right: 0, background: "var(--s1)", border: "1px solid var(--bd)", borderRadius: 8, padding: 6, minWidth: 160, zIndex: 200, animation: "sI .12s", boxShadow: "0 8px 32px rgba(0,0,0,.5)" }}>
              {MORE.map(p => <div key={p.k} onClick={() => go(p.k)} style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 10px", borderRadius: 5, cursor: "pointer", fontSize: 11, fontWeight: 500, color: pg === p.k ? "var(--ac)" : "var(--t2)", background: pg === p.k ? "var(--acB)" : "transparent" }}><I n={p.i} s={14} />{p.l}</div>)}
              {adm && <div style={{ borderTop: "1px solid var(--bd)", marginTop: 4, paddingTop: 4 }}><div onClick={() => go("admin")} style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 10px", borderRadius: 5, cursor: "pointer", fontSize: 11, color: "var(--ac)" }}><I n="gear" s={14} />Admin Config</div></div>}
            </div>
          )}
          <button onClick={() => { if (adm) sAdm(false); else sAuth(true); }} style={{ background: adm ? "var(--acB)" : "transparent", border: adm ? "1px solid var(--acD)" : "1px solid var(--bd)", color: adm ? "var(--ac)" : "var(--t3)", padding: "4px 8px", borderRadius: 5, cursor: "pointer", fontSize: 9, fontFamily: "var(--mn)", fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}><I n="lock" s={11} />{adm ? "Admin" : "Login"}</button>
        </div>
      </header>

      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>{page()}</main>
    </div>
  );
}
