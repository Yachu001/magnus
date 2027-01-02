"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import * as THREE from "three";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600", "700"] });

const NAV_CLEARANCE = 145; // px gap below navbar before 3D smartphone starts

// Swap these for your real images
const PERSON = "/hero-char.webp"; // transparent cut-out
const COLLAGE = [
  { src: "/magnus/ambassador.jpg", alt: "Magnus ambassador and mentorship", corner: "tl" },
  { src: "/magnus/students.jpg", alt: "Students in practical lab", corner: "tr" },
  { src: "/magnus/workbench.jpg", alt: "Chip-level repair workbench", corner: "bl" },
  { src: "/magnus/laptop.jpg", alt: "Laptop diagnostics training", corner: "br" },
] as const;

const STATS = [
  ["100+", "Professionals"],
  ["24/7", "Mentor support"],
  ["100%", "Job with legal agreement"],
];

const COURSES = [
  {
    tag: "Mobile track, 12m + 12m OJT",
    title: "Smartphone Technology",
    href: "/mobile-phone-repair-course",
    image: "/magnus/workbench.jpg",
    topics: [
      "Fault diagnosis and testing",
      "Micro-soldering and IC reballing",
      "Schematic reading and tracing",
    ],
  },
  {
    tag: "Dual track, most popular, 12m + 12m OJT",
    title: "Smartphone + Laptop Technology",
    href: "/smartphone-laptop-course",
    image: "/magnus/laptop.jpg",
    topics: [
      "Everything in mobile repair",
      "Laptop board-level diagnostics",
      "BIOS flashing and power-rail tracing",
    ],
  },
];

// Vector outlines traced from the Magnus logo
const LOGO = {
  w: 546,
  h: 172,
  white:
    "M464.5 150.8L467 150.8L471 152.5L472.8 154.5L474 157.5L474 162.2L472.8 165.0L470.2 167.5L468 168.5L464.8 168.8L462 167.8L459.5 165.8L457.8 162.5L457.8 157.0L459 154.2L461.8 151.8ZM415 150.8L417.8 150.8L421.2 152.2L423 154.0L424.5 158.0L424.5 161.5L423 165.2L420.2 167.8L417 168.8L414.8 168.5L411 166.8L408.8 164.0L408 161.8L408 157.8L409.5 154.2L412.5 151.5ZM218.8 150.8L222 150.8L224.2 151.5L227 154.0L228.5 157.5L228 163.8L225 167.2L221 168.8L218.5 168.5L215 166.8L212.8 164.0L212 161.2L212 158.0L213 155.0L216.5 151.5ZM514.8 147.2L514 148.5L521.8 163.0L521.8 171.2L522.2 172.0L525.5 172.0L526 171.2L526 163.2L533.8 148.5L533.8 147.5L530 147.2L529.2 147.8L524.8 157.8L523.8 158.2L518.5 147.8ZM436.2 147.2L435.8 148.0L435.8 171.2L436.2 172.0L447.5 172.0L448.2 171.2L448.2 169.0L440.5 168.8L439.8 167.8L440 148.0L439.5 147.2ZM376.8 147.5L376.8 171.8L380 172.0L380.5 171.5L380.8 155.8L381.5 155.2L392.8 172.0L396.5 172.0L396.5 147.2L393.2 147.2L392.8 148.0L393 164.0L392.5 164.5L390.8 162.8L381.5 148.5L380.2 147.2ZM348.8 147.5L348.8 171.8L352.5 172.0L352.8 162.0L353.5 161.2L363.2 161.2L364 162.0L364.2 172.0L368 171.8L368 147.5L364.2 147.2L364 157.2L363.2 158.0L353.5 158.0L352.8 157.2L352.5 147.2ZM296.8 147.5L296.8 171.8L309.5 172.0L310 171.2L309.5 168.8L301.2 168.8L300.8 168.2L300.8 162.0L301.5 161.2L308.5 161.2L309 160.5L309 158.2L308.5 157.8L301.2 157.8L300.8 157.2L300.8 151.2L301.8 150.5L309.2 150.8L310 150.0L309.8 147.5ZM272.8 147.2L272.2 147.8L272.5 150.5L278.2 150.8L278.8 151.2L278.8 171.2L279.2 172.0L282.5 172.0L283 171.2L283 151.2L283.5 150.8L289.5 150.5L289.2 148.0L288.5 147.2ZM253.8 147.2L240 147.5L239.8 171.2L240.2 172.0L243.5 172.0L244 171.2L244 162.0L244.8 161.2L252 161.0L251.5 158.0L244.8 158.0L244 157.2L244 151.2L244.5 150.8L253.8 150.8L254.5 150.2L254.5 148.0ZM175.8 147.2L175.2 147.8L175.2 171.5L175.8 172.0L188.5 172.0L188.5 168.8L180.2 168.8L179.5 168.0L179.5 162.0L180.2 161.2L187.8 161.0L187.5 157.8L180.2 157.8L179.5 157.0L179.5 151.5L180.2 150.8L188.2 150.8L188.8 150.2L188.5 147.2ZM151.2 147.2L150.8 148.0L151 150.5L156.8 150.8L157.5 151.5L157.5 171.2L158.2 172.0L161 172.0L161.5 171.5L161.5 151.5L162.2 150.8L168 150.5L168 148.0L167.5 147.2ZM124.8 147.5L124.8 165.0L125.5 167.5L128 170.5L131.2 172.0L136.2 172.2L139 171.5L142.5 168.5L143.8 166.0L143.8 147.5L140.2 147.2L139.8 148.0L139.8 164.5L139 166.2L136 168.5L132.5 168.5L129.8 166.5L128.8 164.0L128.5 147.2ZM101.2 147.2L100.5 148.0L100.8 150.5L106 150.5L107 151.2L107.2 172.0L110.5 172.0L111.2 171.2L111 151.2L111.5 150.8L117.2 150.8L117.8 150.2L117.5 147.2ZM65.2 147.2L65 150.2L65.5 150.8L70.8 150.8L71.5 151.5L71.5 171.2L72.2 172.0L75.5 172.0L75.8 151.2L76.8 150.5L81.5 150.8L82.2 150.2L82.2 148.0L81.5 147.2ZM13.8 147.2L13.2 147.8L13.2 171.5L13.8 172.0L16.5 172.0L17.2 171.2L17.2 155.5L17.8 155.2L19 156.2L29.5 172.0L33 172.0L33.5 171.5L33.5 147.8L33 147.2L30.2 147.2L29.5 148.0L29.2 163.2L28.2 163.8L17.5 147.5ZM495.8 147.0L492.2 147.8L486.8 151.5L484.2 156.8L484 161.0L485.2 165.5L488.5 169.5L491.8 171.5L498 172.2L503.2 170.5L506.8 167.2L508.5 164.0L509 159.2L508.2 158.5L496 158.5L495.2 159.0L495.5 161.5L503 161.5L504 162.0L503.8 164.0L501.8 166.8L498 168.5L495.2 168.5L491.5 166.8L489.2 164.0L488.5 161.8L488.8 156.5L491.5 152.5L495 151.0L498.2 151.0L500 151.5L503.2 154.5L508 154.2L506.5 151.5L503.8 149.0L501.2 147.8ZM463.2 147.2L458.8 149.0L455.2 152.5L453.2 157.5L453.2 161.5L454 164.5L456 168.0L459 170.5L463.8 172.2L468 172.2L472.8 170.5L476 167.5L477.8 164.5L478.5 158.0L476.8 153.0L473 149.0L468.2 147.2ZM415 147.0L409.5 148.8L406 152.0L404 156.0L404 163.5L405.2 166.2L409 170.2L414.5 172.2L418.5 172.2L423.2 170.5L426.5 167.5L428.8 162.8L428.8 157.0L426.8 152.2L423.2 148.8L419 147.2ZM328.2 147.0L322.5 148.8L319.2 151.8L317 156.0L316.8 161.2L318 165.8L321.8 170.0L326.5 172.0L331 172.2L337 170.0L340.8 165.0L336 164.8L333.5 167.5L331.2 168.5L327.5 168.5L325.5 167.8L321.8 164.0L321.2 162.0L321.8 155.2L324.5 152.2L328.2 150.8L332.2 151.2L336 154.5L340.5 154.5L340.8 154.0L339 151.2L336.2 148.8L334 147.8ZM219 147.0L213.5 148.8L210.2 151.8L208 156.2L208 163.2L210 167.2L213 170.2L218.2 172.2L222.2 172.2L227.2 170.5L230.5 167.5L232.8 162.8L232.8 157.0L231.2 153.0L227.5 149.0L225 147.8ZM47.8 147.2L45 148.0L42.2 150.2L41.2 153.2L41.2 155.5L42 157.5L44 159.5L52.5 162.5L54 164.0L54.2 165.8L53.8 167.0L51.2 168.8L47.8 168.2L46 166.5L45.5 165.0L41.8 165.2L41.2 167.0L42 168.8L44.8 171.2L47.8 172.2L52 172.2L55.5 170.8L57.8 168.2L58.5 166.0L58 162.5L56.8 160.5L54.5 159.0L46.8 156.2L45.5 153.5L46 152.2L48 150.8L51.2 151.0L54.2 154.0L57.5 154.0L58 152.8L57.5 151.0L54.5 148.0L51 147.0ZM89.2 146.8L89 171.2L93.5 171.5L93.8 147.0ZM0.2 146.8L0 171.2L4.5 171.5L4.8 147.0ZM157.8 18.5L161.2 17.8L169 18.0L172.5 19.5L174.8 22.2L174.8 82.0L174.2 82.5L155 82.8L154.2 82.2L154.2 21.8L155.5 19.8ZM145.2 3.8L141.2 5.8L136.8 9.0L132 14.2L129.8 19.0L129.8 122.5L130.2 123.2L154.5 123.2L154.8 100.0L155.2 99.5L174.5 99.5L175.2 100.2L175.5 123.2L198.5 123.2L198.8 18.8L197.5 15.2L195 11.5L191.2 7.8L187.2 5.0L181 2.2L175.2 0.8L160 0.2L151.2 1.8ZM7.8 7.2L3 12.5L0.8 18.2L0.8 123.0L1.2 123.5L25.8 123.0L25.8 21.0L29.8 17.8L37 17.2L39 17.5L41.2 18.8L43.2 21.5L43.2 123.2L67.5 123.2L67.5 22.0L68.2 20.5L71.5 18.0L78.5 17.2L82.2 18.5L85 21.5L85 123.2L109.2 123.5L109.5 16.8L106 10.8L100.2 5.8L95 3.0L88.5 1.0L83 0.2L68.8 0.8L60.5 2.8L55.2 5.0L41.2 0.8L28.5 0.2L17.5 2.2L11 5.0ZM545.2 0.2L511.2 0.0L508.8 1.8L500 11.2L496 17.2L492 25.5L488.5 38.8L489 49.0L493 61.0L497 69.0L504 80.2L509 90.2L510 93.8L510 97.8L509 101.8L504.2 109.8L498 116.5L491.8 121.5L490.8 123.0L522.2 122.8L526.8 117.0L530.8 109.5L532.8 104.5L534.2 96.8L533.8 89.5L530.8 82.2L515.8 56.5L512.8 47.8L512.8 37.5L515.8 29.5L518.8 24.5L523.5 18.5L531.8 10.5L539.2 4.8L544.8 1.5ZM400.2 0.2L399.5 1.0L399.5 105.5L400 107.0L404.2 113.2L409.5 117.5L415.8 120.5L422 122.2L429 123.2L439.8 123.2L446.8 122.2L457.2 118.5L461.5 115.5L465.2 111.8L467.5 108.5L469.5 103.5L469.5 0.5L468 0.0L445.8 0.2L445.2 0.8L445.2 101.2L444 103.5L440.8 105.8L438 106.5L433.2 106.5L426.8 104.5L425 103.0L424.2 101.2L424.2 0.8L423.8 0.0ZM379 0.5L355 0.0L354.5 0.5L354.5 38.2L354 38.8L310.8 0.8L309.8 1.0L309.8 122.5L310.2 123.2L334.8 123.2L335.2 122.8L335.2 57.0L335.8 56.5L354.5 72.5L354.5 122.8L355 123.2L378.8 123.2L379.2 122.8Z",
  blue:
    "M287.5 0.2L272 3.0L261.8 5.8L252.8 9.0L244.8 12.8L232.5 20.8L223 30.5L217.2 40.2L215.2 45.8L214 52.0L213.5 64.0L214.2 69.0L216.2 75.5L221.2 85.0L224 89.0L232.5 97.5L237.2 101.2L250 109.2L263.5 115.5L281.5 121.5L289 123.0L289.2 58.2L288.5 57.8L264.8 57.8L264.2 58.2L264.2 94.5L263.8 95.0L260.8 93.8L254 88.8L246.8 81.2L243.8 77.0L240.8 71.0L239 65.8L238 60.0L238 53.2L239.8 46.0L242.8 40.2L248.8 33.8L257.8 27.5L266 23.5L277.8 19.5L289 17.0L289.2 1.2L288.8 0.5Z",
};
const MARK = {
  w: 109,
  h: 124,
  d: "M7 7.0L2.2 12.2L0 18.0L0 122.8L0.5 123.2L25 122.8L25 20.8L29 17.5L36.2 17.0L38.2 17.2L40.5 18.5L42.5 21.2L42.5 123.0L66.8 123.0L66.8 21.8L67.5 20.2L70.8 17.8L77.8 17.0L81.5 18.2L84.2 21.2L84.2 123.0L108.5 123.2L108.8 16.5L105.2 10.5L99.5 5.5L94.2 2.8L87.8 0.8L82.2 0.0L68 0.5L59.8 2.5L54.5 4.8L40.5 0.5L27.8 0.0L16.8 2.0L10.2 4.8Z",
};

function stamp(
  c: CanvasRenderingContext2D,
  d: string,
  color: string,
  w: number,
  h: number,
  x: number,
  y: number,
  width: number
) {
  const k = width / w;
  c.save();
  c.translate(x - width / 2, y - (h * k) / 2);
  c.scale(k, k);
  c.fillStyle = color;
  c.fill(new Path2D(d), "evenodd");
  c.restore();
}

// Dynamic Island with camera lens & green dot (no sky-blue circle)
function drawDynamicIsland(c: CanvasRenderingContext2D) {
  c.save();
  c.fillStyle = "#000000";
  c.beginPath();
  c.roundRect(174, 28, 220, 54, 27);
  c.fill();

  c.strokeStyle = "rgba(255, 255, 255, 0.12)";
  c.lineWidth = 2;
  c.stroke();

  c.fillStyle = "#1e293b";
  c.beginPath();
  c.arc(216, 55, 6, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = "#22c55e";
  c.shadowColor = "#22c55e";
  c.shadowBlur = 10;
  c.beginPath();
  c.arc(326, 55, 5, 0, Math.PI * 2);
  c.fill();
  c.shadowBlur = 0;

  // Front camera lens without sky-blue outer ring
  c.fillStyle = "#0c172a";
  c.beginPath();
  c.arc(360, 55, 13, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = "rgba(255, 255, 255, 0.25)";
  c.beginPath();
  c.arc(356, 51, 3.2, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => {
  const t = clamp(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape(),
    x = -w / 2,
    y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function texture(w: number, h: number, paint: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d")!);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function face(w: number, h: number, r: number, map: THREE.Texture) {
  map.repeat.set(1 / w, 1 / h);
  map.offset.set(0.5, 0.5);
  return new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRect(w, h, r), 16),
    new THREE.MeshBasicMaterial({ map })
  );
}

function buildPhone() {
  const phone = new THREE.Group();
  const metal = new THREE.MeshPhongMaterial({
    color: 0x162145,
    specular: 0x26abe2,
    shininess: 95,
  });
  const dark = new THREE.MeshPhongMaterial({
    color: 0x0b0f18,
    specular: 0x26abe2,
    shininess: 120,
  });

  const shell = new THREE.ExtrudeGeometry(roundedRect(146, 306, 24), {
    depth: 12,
    bevelEnabled: true,
    bevelSize: 3,
    bevelThickness: 3,
    bevelSegments: 5,
    curveSegments: 24,
  });
  shell.translate(0, 0, -6);
  phone.add(new THREE.Mesh(shell, metal));

  const screen = face(
    142,
    302,
    22,
    texture(568, 1208, (c) => {
      const bg = c.createLinearGradient(0, 0, 0, 1208);
      bg.addColorStop(0, "#010536");
      bg.addColorStop(0.55, "#0e1846");
      bg.addColorStop(1, "#001633");
      c.fillStyle = bg;
      c.fillRect(0, 0, 568, 1208);
      drawDynamicIsland(c);
      c.textAlign = "center";
      stamp(c, LOGO.white, "#fff", LOGO.w, LOGO.h, 284, 580, 470);
      stamp(c, LOGO.blue, "#24aae1", LOGO.w, LOGO.h, 284, 580, 470);
      c.font = "600 30px sans-serif";
      c.fillStyle = "#4ade80";
      c.fillText("● Admissions open", 284, 1112);
    })
  );
  screen.position.z = 9.2;
  phone.add(screen);

  const back = face(
    142,
    302,
    22,
    texture(568, 1208, (c) => {
      const bg = c.createLinearGradient(0, 0, 568, 1208);
      bg.addColorStop(0, "#0e1846");
      bg.addColorStop(1, "#010536");
      c.fillStyle = bg;
      c.fillRect(0, 0, 568, 1208);
      stamp(c, MARK.d, "#29abe2", MARK.w, MARK.h, 284, 620, 116);
    })
  );
  back.rotation.y = Math.PI;
  back.position.z = -9.2;
  phone.add(back);

  const block = new THREE.ExtrudeGeometry(roundedRect(68, 72, 18), {
    depth: 4,
    bevelEnabled: true,
    bevelSize: 1.5,
    bevelThickness: 1.5,
  });
  const island = new THREE.Mesh(block, metal);
  island.position.set(30, 102, -14.5);
  phone.add(island);

  [
    [46, 118],
    [46, 86],
    [16, 102],
  ].forEach(([x, y]) => {
    [
      [13, 6, metal],
      [9.5, 8, dark],
    ].forEach(([r, d, m]) => {
      const lens = new THREE.Mesh(
        new THREE.CylinderGeometry(r as number, r as number, d as number, 40),
        m as THREE.Material
      );
      lens.rotation.x = Math.PI / 2;
      lens.position.set(x, y, -14.5);
      phone.add(lens);
    });
  });

  [
    [-76, 78, 24],
    [-76, 40, 42],
    [-76, -12, 42],
    [76, 45, 60],
  ].forEach(([x, y, h]) => {
    const button = new THREE.Mesh(new THREE.BoxGeometry(4, h, 7), metal);
    button.position.set(x, y, 0);
    phone.add(button);
  });

  return phone;
}

function teamScreen() {
  let ctx!: CanvasRenderingContext2D;
  const map = texture(568, 1208, (c) => {
    ctx = c;
    c.fillStyle = "#0e1846";
    c.fillRect(0, 0, 568, 1208);
  });
  const previous = document.createElement("canvas");
  previous.width = 568;
  previous.height = 1208;
  const cache = new Map<string, HTMLImageElement>();

  const load = (src: string, fallback: string) => {
    let img = cache.get(src);
    if (!img) {
      const next = new Image();
      next.crossOrigin = "anonymous";
      next.onerror = () => {
        next.onerror = null;
        next.src = fallback;
      };
      next.src = src.startsWith("http")
        ? `${src}${src.includes("?") ? "&" : "?"}cors=1`
        : src;
      cache.set(src, (img = next));
    }
    return img;
  };

  let shown = "",
    start = 0,
    done = true;

  const update = (d: DOMStringMap, now: number) => {
    const img = load(d.src!, d.fallback!);
    if (!img.complete || !img.naturalWidth) return;
    if (shown !== d.src) {
      shown = d.src!;
      previous.getContext("2d")!.drawImage(ctx.canvas, 0, 0);
      start = now;
      done = false;
    }
    if (done) return;
    const k = clamp((now - start) / 450);
    done = k === 1;

    ctx.drawImage(previous, 0, 0);
    ctx.save();
    ctx.globalAlpha = ease(k);
    ctx.fillStyle = "#010536";
    ctx.fillRect(0, 0, 568, 1208);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 568, 1087); // photo: top 90% of the screen
    ctx.clip();
    const s =
      Math.max(568 / img.naturalWidth, 1087 / img.naturalHeight) *
      mix(1.08, 1, ease(k));
    const w = img.naturalWidth * s;
    ctx.drawImage(img, (568 - w) / 2, 0, w, img.naturalHeight * s);
    ctx.restore();

    // fade: solid over the bottom 10%, clear at 20% from the bottom
    const shade = ctx.createLinearGradient(0, 966, 0, 1087);
    shade.addColorStop(0, "rgba(1, 5, 54, 0)");
    shade.addColorStop(1, "#010536");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 966, 568, 242);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.font = "700 42px sans-serif";
    ctx.fillText(d.name!, 284, 1045, 480);
    ctx.font = "500 26px sans-serif";
    ctx.fillText(d.role!, 284, 1094, 460);
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(`${d.branch} Branch`, 284, 1142, 360);
    ctx.restore();

    drawDynamicIsland(ctx);
    map.needsUpdate = true;
  };

  const preload = () =>
    document
      .querySelectorAll<HTMLImageElement>(".team-side-grid img")
      .forEach((i) => load(i.getAttribute("src")!, i.dataset.fallback!));

  return { map, update, preload };
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  branch: string;
  photo: string;
  fallback: string;
}

const MEMBERS = [
  ["Jasir", "Chief Executive Officer", "Manjeri"],
  ["Ganesh P", "Chief Operating Officer", "Marthandam"],
  ["Midhun", "Chief Technology Officer", "Attingal"],
  ["Rinshad", "Chief Financial Officer", "Palakkad"],
  ["Safvan", "Chief Marketing Officer", "Nagpur"],
  ["Shameem", "General Manager", "Kochi"],
  ["Vijesh", "Operations Manager", "Manjeri"],
  ["Gaurav Devtare", "Branch Manager", "Nagpur"],
  ["Shyam", "Branch Manager", "Attingal"],
  ["Arundas P", "Academic Manager", "Palakkad"],
  ["Sreejith N", "Placement Manager", "Kochi"],
  ["Abhimanyu Mahendra P", "Admissions Manager", "Manjeri"],
  ["Saidh Ali", "HOD, Smartphone Technology", "Marthandam"],
  ["Nidhin P", "HOD, Laptop Technology", "Attingal"],
  ["Priyesh A K", "HOD, Practical Labs", "Palakkad"],
  ["Arjun K", "HOD, Student Support", "Nagpur"],
  ["Fathima N", "Head of Human Resources", "Kochi"],
  ["Rahul M", "Head of Accounts", "Manjeri"],
];

const makeFallback = (name: string) => {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1b2a63"/>
        <stop offset="100%" stop-color="#070b2c"/>
      </linearGradient>
    </defs>
    <rect width="400" height="520" fill="url(#g)"/>
    <circle cx="200" cy="210" r="68" fill="#26abe2" fill-opacity="0.18" stroke="#26abe2" stroke-opacity="0.45" stroke-width="2"/>
    <text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="#e0f2fe" font-family="system-ui,sans-serif" font-size="44" font-weight="700">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const TEAM: TeamMember[] = MEMBERS.map(([name, role, branch], i) => ({
  id: i + 1,
  name,
  role,
  branch,
  photo: `https://i.pravatar.cc/600?img=${((i * 3) % 70) + 1}`,
  fallback: makeFallback(name),
}));

const LEFT_TEAM = TEAM.slice(0, 9).map((member, idx) => ({ member, index: idx }));
const RIGHT_TEAM = TEAM.slice(9, 18).map((member, idx) => ({
  member,
  index: idx + 9,
}));

function TeamSection() {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const person = TEAM[active];

  const getSrc = (member: TeamMember) =>
    failed[member.id] ? member.fallback : member.photo;

  const markFailed = (id: number) =>
    setFailed((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

  const step = (delta: number) =>
    setActive((prev) => (prev + delta + TEAM.length) % TEAM.length);

  const onGridKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const renderGrid = (items: { member: TeamMember; index: number }[], label: string) => (
    <ul className="team-side-grid" aria-label={label}>
      {items.map(({ member, index }) => {
        const isActive = index === active;
        return (
          <li key={member.id}>
            <button
              type="button"
              aria-label={`${member.name}, ${member.role}, ${member.branch}`}
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
              onFocus={() => setActive(index)}
            >
              <img
                src={getSrc(member)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                data-fallback={member.fallback}
                onError={() => markFailed(member.id)}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="team" className="team" aria-labelledby="team-title">
      <div className="team-wrap">
        <header>
          <h2 id="team-title">The Brains Behind Magnus</h2>
          <p>Our leadership, managers and department heads.</p>
        </header>

        <div className="team-body" onKeyDown={onGridKeyDown}>
          {renderGrid(LEFT_TEAM, "Team members left")}

          <div className="team-center">
            <div
              className="team-slot"
              data-phone-slot
              data-src={getSrc(person)}
              data-fallback={person.fallback}
              data-name={person.name}
              data-role={person.role}
              data-branch={person.branch}
            >
              <div className="team-device">
                <div className="team-island" aria-hidden="true">
                  <span className="ti-sensor" />
                  <span className="ti-dot" />
                  <span className="ti-cam" />
                </div>
                <img
                  key={person.id}
                  src={getSrc(person)}
                  alt=""
                  onError={() => markFailed(person.id)}
                />
                <div className="team-info">
                  <span>{person.branch} Branch</span>
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </div>
              </div>
            </div>

            <p className="team-sr" aria-live="polite">
              {person.name}, {person.role}, {person.branch} Branch
            </p>
          </div>

          {renderGrid(RIGHT_TEAM, "Team members right")}
        </div>
      </div>

      <style>{`
        .team {
          position: relative;
          background:
            radial-gradient(ellipse at 15% 20%, rgba(38, 171, 226, 0.16), transparent 50%),
            radial-gradient(ellipse at 85% 85%, rgba(22, 104, 138, 0.16), transparent 50%),
            #03062a;
          color: #fff;
          min-height: 100svh;
          padding: 90px clamp(16px, 5vw, 96px) 96px;
          font-family: var(--font-satoshi), sans-serif;
          overflow: hidden;
        }
        .team-wrap { max-width: 1320px; margin: 0 auto; }
        .team header { text-align: center; margin-bottom: 22px; }
        .team h2 {
          margin: 0;
          font-family: var(--font-clash), sans-serif;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.1;
          letter-spacing: -0.015em;
        }
        .team h2::after {
          content: "";
          display: block;
          width: 56px;
          height: 3px;
          margin: 10px auto 0;
          border-radius: 2px;
          background: #26abe2;
        }
        .team header p {
          margin: 10px auto 0;
          max-width: 50ch;
          color: rgba(255, 255, 255, 0.72);
          font-size: 15px;
        }
        .team-body {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px 12px;
        }
        .team-center {
          grid-column: 1 / -1;
          order: -1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .team-slot {
          position: relative;
          height: clamp(380px, 60svh, 540px);
          aspect-ratio: 152 / 320;
        }
        .team-device {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border: 4px solid #162145;
          border-radius: 17.8% / 8.4%;
          background: #010536;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
          container-type: size;
        }
        .team-island {
          position: absolute;
          z-index: 3;
          top: 2.3%;
          left: 50%;
          transform: translateX(-50%);
          width: 39%;
          height: 4.5%;
          border-radius: 99px;
          background: #000;
          border: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 7%;
          box-sizing: border-box;
        }
        .ti-sensor {
          width: 6px;
          height: 6px;
          border-radius: 99px;
          background: radial-gradient(circle at 35% 35%, #38bdf8, #0f172a 70%);
        }
        .ti-dot {
          width: 5px;
          height: 5px;
          border-radius: 99px;
          margin-left: auto;
          margin-right: 10%;
          background: #22c55e;
          box-shadow: 0 0 6px #22c55e;
        }
        /* Neutral dark lens with no sky-blue ring */
        .ti-cam {
          width: 10px;
          height: 10px;
          border-radius: 99px;
          background: radial-gradient(circle at 35% 35%, #334155 0%, #0c172a 60%, #000 100%);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }
        .team-device img {
          width: 100%;
          height: 90%;
          display: block;
          object-fit: cover;
          object-position: center top;
          animation: teamFade 0.4s ease both;
        }
        @keyframes teamFade { from { opacity: 0; transform: scale(1.06); } }
        .team-info {
          position: absolute;
          inset: auto 0 0;
          height: 20%;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 0 16px 16px;
          background: linear-gradient(
            to top,
            #010536 0 50%,
            rgba(1, 5, 54, 0.75) 72%,
            rgba(1, 5, 54, 0) 100%
          );
          line-height: 1.2;
          white-space: nowrap;
        }
        .team-info > * { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
        .team-info strong { order: 1; font-size: max(15px, 3.2cqh); color: #fff; }
        .team-info small { order: 2; margin-top: 3px; font-size: max(11px, 2.1cqh); color: rgba(255, 255, 255, 0.88); }
        .team-info span { order: 3; margin-top: 4px; font-size: max(10.5px, 1.9cqh); font-weight: 600; color: #7dd3fc; }
        .team-slot[data-live]:not([data-landed]) .team-device { visibility: hidden; }
        .team-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
        }
        .team-side-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .team-side-grid li { aspect-ratio: 3 / 4; min-width: 0; }
        .team-side-grid button {
          width: 100%;
          height: 100%;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          overflow: hidden;
          background: linear-gradient(160deg, #1b2a63, #070b2c);
          cursor: pointer;
          filter: grayscale(1) brightness(0.72);
          transition: filter 0.3s ease, border-color 0.3s ease,
            transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }
        .team-side-grid button img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        .team-side-grid button:hover { filter: grayscale(0.2) brightness(0.95); transform: translateY(-2px); }
        .team-side-grid button[aria-pressed="true"] {
          filter: none;
          transform: translateY(-3px);
          border-color: #26abe2;
          box-shadow: 0 10px 24px rgba(38, 171, 226, 0.38);
        }
        @media (min-width: 901px) {
          .team-body {
            grid-template-columns: minmax(0, 1fr) 370px minmax(0, 1fr);
            align-items: center;
            gap: 22px;
          }
          .team-center { grid-column: auto; order: 0; }
          .team-slot, .team-side-grid { height: clamp(460px, calc(100svh - 215px), 740px); }
          .team-side-grid { grid-template-rows: repeat(3, minmax(0, 1fr)); }
          .team-side-grid li { aspect-ratio: auto; min-height: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .team * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </section>
  );
}

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paint = (k: number) =>
      (el.textContent = value.replace(/\d+/g, (n) => String(Math.round(+n * k))));
    let frame = 0;
    paint(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const k = clamp((now - start) / 1600);
          paint(1 - Math.pow(1 - k, 3));
          if (k < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{value}</span>;
}

export default function HomeHero() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.setAttribute("data-in", "")),
      { threshold: 0.2 }
    );
    el.querySelectorAll("section").forEach((s) => reveal.observe(s));

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas.current!,
        alpha: true,
        antialias: true,
      });
    } catch (err) {
      console.error("HomeHero 3D failed:", err);
      return () => reveal.disconnect();
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 10, 6000);
    const phone = buildPhone();
    scene.add(phone, new THREE.AmbientLight(0xffffff, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-1, 1.5, 2);
    const rim = new THREE.DirectionalLight(0x26abe2, 1.8);
    rim.position.set(2, -0.5, 0.5);
    scene.add(key, rim);

    const screen = phone.children[1] as THREE.Mesh;
    const screenMat = screen.material as THREE.MeshBasicMaterial;
    const lockMap = screenMat.map!;
    const team = teamScreen();
    team.map.repeat.copy(lockMap.repeat);
    team.map.offset.copy(lockMap.offset);
    let preloaded = false;
    let usingTeamMap = false;

    const resize = () => {
      const w = window.innerWidth,
        h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = (2 * Math.atan(h / 3000) * 180) / Math.PI;
      camera.position.z = 1500;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const q = (s: string) => el.querySelector(s) as HTMLElement;
    const hero = q(".hero"),
      about = q(".about"),
      courses = q(".courses");
    const heroSlot = q(".hero .slot"),
      courseSlot = q(".courses .slot");
    let y = window.scrollY,
      frame = 0,
      prev = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(now - prev, 50);
      prev = now;
      const rawY = window.scrollY || document.documentElement.scrollTop || 0;
      y = calm ? rawY : mix(y, rawY, 1 - Math.exp(-dt / 120));

      const W = window.innerWidth,
        H = window.innerHeight,
        wide = W > 900;
      const top = (n: HTMLElement) => n.getBoundingClientRect().top + rawY;
      const aTop = top(about),
        cTop = top(courses),
        heroTop = top(hero);
      const h = heroSlot.getBoundingClientRect(),
        c = courseSlot.getBoundingClientRect();

      const phoneScaleHero = h.height / 320;
      const phoneHeightPx = 312 * phoneScaleHero;
      // Place smartphone right below the navbar with NAV_CLEARANCE padding
      const startY = wide
        ? NAV_CLEARANCE + phoneHeightPx / 2
        : top(heroSlot) + h.height / 2 - rawY;

      const courseY = wide
        ? c.top + rawY - cTop + c.height / 2 - Math.max(0, y - cTop)
        : top(courseSlot) + c.height / 2 - rawY;

      const teamSlot = document.querySelector<HTMLElement>("[data-phone-slot]");
      const t = teamSlot?.getBoundingClientRect();
      let arrive = 0,
        teamDoc = 0,
        courseDoc = 0;
      if (t) {
        teamDoc = t.top + rawY + t.height / 2;
        courseDoc = c.top + rawY + c.height / 2;
        const from = Math.max(cTop, courseDoc - H / 2);
        const sectionTop = top(teamSlot!.closest("section")!);
        const to = Math.min(sectionTop, document.documentElement.scrollHeight - H);
        const p = clamp((y - from) / Math.max(1, to - from));
        arrive = p * p * (3 - 2 * p);
      }

      const enter = ease((y - heroTop) / Math.max(1, aTop - heroTop));
      const leave = ease((y - (cTop - H)) / H);
      const path = clamp((y - aTop) / Math.max(1, cTop - H - aTop));

      const gapX = wide ? W / 2 : W - 22;
      const gapY = mix(H * 0.34, H * 0.68, path);
      let x = mix(mix(h.left + h.width / 2, gapX, enter), c.left + c.width / 2, leave);
      let py = mix(mix(startY, gapY, enter), courseY, leave) - Math.max(0, heroTop - y);
      let size = mix(
        mix(phoneScaleHero, (H * (wide ? 0.56 : 0.24)) / 310, enter),
        c.height / 320,
        leave
      );

      if (t && teamSlot && arrive > 0) {
        const sy = mix(y, rawY, arrive);
        x = mix(x, t.left + t.width / 2, arrive);
        py = mix(courseDoc, teamDoc, arrive) - sy;
        size = mix(size, t.height / 320, arrive);
      }

      const float = calm
        ? 0
        : Math.sin(now / 900) * (1 - enter + leave) * (1 - arrive);
      const travel = Math.sin(arrive * Math.PI);
      phone.position.set(x - W / 2, H / 2 - py + float * 7, 0);
      phone.scale.setScalar(size);
      phone.rotation.set(
        travel * -0.12,
        (enter + leave + 2 * arrive) * (Math.PI / 2) + float * 0.12,
        travel * 0.14
      );

      if (teamSlot?.dataset.src) {
        if (!preloaded && arrive > 0) {
          team.preload();
          preloaded = true;
        }
        team.update(teamSlot.dataset, now);
        teamSlot.dataset.live = "";
      }
      const landed = arrive > 0.995;
      phone.visible = !landed;
      teamSlot?.toggleAttribute("data-landed", landed);

      const shouldShowTeam = arrive > 0.05;
      if (shouldShowTeam !== usingTeamMap) {
        usingTeamMap = shouldShowTeam;
        screenMat.map = shouldShowTeam ? team.map : lockMap;
        screenMat.needsUpdate = true;
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reveal.disconnect();
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      team.map.dispose();
      lockMap.dispose();
      document.querySelector("[data-phone-slot]")?.removeAttribute("data-live");
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div ref={root} className={`${body.className} mg`}>
        <section className="hero">
          <div>
            <h1 className={`${display.className} a`}>
              India&apos;s No.1 Technical Institute
            </h1>
            <p className="lead a">
              Hands-on smartphone and laptop chip-level engineering with real diagnostic
              labs, micro-soldering practice, and career guidance.
            </p>
            <div className="btns a">
              <Link className="btn solid" href="#courses">
                Enroll now
              </Link>
              <Link className="btn" href="#courses">
                View courses
              </Link>
            </div>
          </div>
          <div className="slot" />
          <img
            className="person a"
            src={PERSON}
            alt="Magnus instructor holding smartphones"
          />
        </section>

        <section className="about" id="about">
          <div className="pin">
            <div className="collage-wrap">
              <div className="collage">
                {COLLAGE.map((item) => (
                  <div key={item.src} className={`tile a tile-${item.corner}`}>
                    <img src={item.src} alt={item.alt} />
                  </div>
                ))}
              </div>
              <div className="center-seal" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="seal-spin">
                  <defs>
                    <path
                      id="mgSealPath"
                      d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text fill="#ffffff" fontSize="7.8" fontWeight="700">
                    <textPath href="#mgSealPath" textLength="236" lengthAdjust="spacing">
                      MAGNUS INSTITUTE OF TECHNOLOGY •
                    </textPath>
                  </text>
                </svg>
                <svg className="seal-m" viewBox={`0 0 ${MARK.w} ${MARK.h}`}>
                  <path d={MARK.d} fill="#29abe2" fillRule="evenodd" />
                </svg>
              </div>
            </div>

            <div aria-hidden="true" />

            <div>
              <p className="pill a">About us</p>
              <h2 className={`${display.className} a`}>
                Building careers in tech repair mastery
              </h2>
              <p className="lead a">
                We empower aspiring technicians with comprehensive, industry-aligned
                smartphone and laptop chip-level training. Through intensive hands-on lab
                work, legal placement assurance, and earn-while-you-learn opportunities,
                we transform beginners into certified repair professionals.
              </p>
              <div className="stats a">
                {STATS.map(([n, label]) => (
                  <div key={label}>
                    <b className={display.className}>
                      <CountUp value={n} />
                    </b>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="courses" id="courses">
          <div>
            <p className="pill a">Our programs</p>
            <h2 className={`${display.className} a`}>
              Master chip-level tech repair
            </h2>
            <p className="lead a">
              Comprehensive hands-on smartphone and laptop chip-level training with live
              diagnostic labs, micro-soldering, and real-world service benches.
            </p>
            <ul className="perks a">
              <li>100% job guarantee with legal agreement</li>
              <li>Earn while you learn (OJT)</li>
              <li>Easy monthly installments</li>
              <li>Govt education loan assistance</li>
            </ul>
          </div>
          <div className="slot" />
          <div>
            {COURSES.map((course) => (
              <article
                key={course.title}
                className="course a"
                style={{
                  backgroundImage: `linear-gradient(160deg, rgba(1,5,54,.9), rgba(1,5,54,.66)), url(${course.image})`,
                }}
              >
                <small>{course.tag}</small>
                <h3 className={display.className}>{course.title}</h3>
                <ul>
                  {course.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href={course.href}>
                  Explore course
                  <i>
                    <ArrowRight size={16} aria-hidden="true" />
                  </i>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <canvas ref={canvas} aria-hidden="true" />

        <style>{`
          .mg {
            width: 100%;
            background: #f4fbfe;
            color: #010536;
            overflow-x: clip;
            line-height: 1.65;
          }
          .mg canvas {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            z-index: 20;
            pointer-events: none;
          }
          .mg section { position: relative; width: 100%; }
          .mg h1 { font-size: clamp(36px, 4.2vw, 66px); line-height: 1.08; margin: 0 0 18px; color: #fff; }
          .mg h2 { font-size: clamp(30px, 3vw, 48px); line-height: 1.1; margin: 16px 0; color: #0e1846; }
          .mg h3 { font-size: 20px; line-height: 1.25; margin: 6px 0; }
          .mg .lead { max-width: 56ch; color: #475569; }
          .mg .pill {
            display: inline-block;
            border: 1px solid rgba(38, 171, 226, 0.45);
            background: #fff;
            color: #0e1846;
            border-radius: 99px;
            padding: 5px 18px;
            font-weight: 700;
          }
          .mg .hero, .mg .courses {
            width: 100%;
            max-width: none;
            box-sizing: border-box;
            min-height: 100svh;
            display: grid;
            grid-template-columns: 1fr .8fr 1fr;
            gap: 32px;
            align-items: center;
            padding: 100px 5vw 40px;
          }
          .mg .hero {
            padding: 112px 5vw 36px;
            color: #fff;
            background:
              radial-gradient(circle at 50% 48%, rgba(0, 191, 255, 0.22), transparent 55%),
              linear-gradient(180deg, #010536, #0a1244);
          }
          .mg .hero .lead { color: rgba(255, 255, 255, 0.82); }
          .mg .hero .btn { color: #fff; border-color: rgba(255, 255, 255, 0.4); }
          .mg .hero .btn.solid { background: #00bfff; border-color: #00bfff; color: #010536; }
          .mg .slot { height: 68svh; min-height: 380px; }
          .mg .person {
            width: 100%;
            max-height: 80svh;
            object-fit: contain;
            object-position: bottom;
            align-self: end;
            filter: drop-shadow(0 24px 30px rgba(1, 5, 54, 0.25));
          }
          .mg .btns { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 26px; }
          .mg .btn {
            border: 2px solid #0e1846;
            border-radius: 99px;
            padding: 10px 26px;
            font-weight: 700;
            text-decoration: none;
            transition: transform 0.2s ease, background-color 0.2s ease;
          }
          .mg .btn.solid:hover {
            background: #26abe2;
            border-color: #26abe2;
            color: #010536;
          }
          .mg .about { height: 220svh; background: linear-gradient(180deg, #f4fbfe 0%, #ffffff 100%); }
          .mg .pin {
            position: sticky;
            top: 0;
            height: 100svh;
            display: grid;
            grid-template-columns: 1fr clamp(120px, 16vw, 300px) 1fr;
            align-items: center;
            padding: 80px 4vw 20px;
          }
          .mg .collage-wrap { position: relative; width: 100%; }
          .mg .collage { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
          .mg .tile {
            position: relative;
            aspect-ratio: 4 / 3;
            overflow: hidden;
            border-radius: 18px;
            box-shadow: 0 12px 28px rgba(1, 5, 54, 0.12);
            background: #0e1846;
          }
          .mg .tile img { width: 100%; height: 100%; object-fit: cover; display: block; }
          .mg .center-seal {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            z-index: 5;
            width: 108px;
            height: 108px;
            border-radius: 999px;
            background: linear-gradient(135deg, #010536, #26abe2);
            border: 5px solid #00bfff;
            box-shadow: 0 14px 30px rgba(1, 5, 54, 0.25);
            display: grid;
            place-items: center;
            pointer-events: none;
          }
          .mg .seal-spin { position: absolute; inset: 0; width: 100%; height: 100%; animation: mgSpin 18s linear infinite; }
          .mg .seal-m { position: relative; width: 18px; z-index: 1; }
          @keyframes mgSpin { to { transform: rotate(360deg); } }
          .mg .tile-tl, .mg .tile-tr, .mg .tile-bl, .mg .tile-br {
            -webkit-mask-image: radial-gradient(circle at var(--at), transparent 59px, #000 60px);
            mask-image: radial-gradient(circle at var(--at), transparent 59px, #000 60px);
          }
          .mg .tile-tl { --at: calc(100% + 7px) calc(100% + 7px); border-bottom-right-radius: 0; }
          .mg .tile-tr { --at: -7px calc(100% + 7px); border-bottom-left-radius: 0; }
          .mg .tile-bl { --at: calc(100% + 7px) -7px; border-top-right-radius: 0; }
          .mg .tile-br { --at: -7px -7px; border-top-left-radius: 0; }
          .mg .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 22px; }
          .mg .stats div {
            position: relative;
            overflow: hidden;
            background: #fff;
            border: 1px solid rgba(38, 171, 226, 0.28);
            border-radius: 16px;
            padding: 14px;
            font-weight: 700;
            line-height: 1.3;
            box-shadow: 0 8px 28px rgba(1, 5, 54, 0.08);
            transition: transform .3s, box-shadow .3s;
          }
          .mg .stats div:hover { transform: translateY(-6px); box-shadow: 0 16px 34px rgba(0, 191, 255, .28); }
          .mg .stats b { display: block; font-size: 30px; color: #26abe2; font-variant-numeric: tabular-nums; }
          .mg .stats div::after {
            content: "";
            position: absolute;
            inset: auto 0 0;
            height: 4px;
            background: linear-gradient(90deg, #0077b6, #00bfff);
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 1.6s cubic-bezier(.2,.8,.2,1) .3s;
          }
          .mg section[data-in] .stats div::after { transform: scaleX(1); }
          .mg .courses {
            background: radial-gradient(circle at 50% 50%, #0e1846, #010536 72%);
            color: #fff;
          }
          .mg .courses h2 { color: #fff; }
          .mg .courses .lead { color: rgba(255, 255, 255, 0.82); }
          .mg .courses .pill { background: rgba(38, 171, 226, 0.16); color: #7dd3fc; }
          .mg .perks { list-style: none; padding: 0; margin-top: 18px; display: grid; gap: 10px; }
          .mg .perks li {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px;
            border-radius: 14px;
            font-weight: 700;
            background: linear-gradient(90deg, rgba(0,191,255,.2), rgba(0,191,255,.03));
            border: 1px solid rgba(125, 211, 252, .28);
            transition: transform .25s, border-color .25s;
          }
          .mg .perks li:hover { transform: translateX(8px); border-color: #00bfff; }
          .mg .perks li::before {
            content: "✓";
            flex: none;
            width: 24px;
            height: 24px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: #00bfff;
            color: #010536;
            box-shadow: 0 0 14px rgba(0, 191, 255, .8);
          }
          .mg .course {
            position: relative;
            isolation: isolate;
            min-height: 250px;
            background-size: cover;
            background-position: center;
            border: 1px solid rgba(125, 211, 252, 0.32);
            border-radius: 20px;
            padding: 20px;
            margin: 12px 0;
            transition: opacity .8s ease, translate 1s cubic-bezier(.16,1,.3,1), transform .35s ease, box-shadow .35s ease;
          }
          .mg .course:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 22px 44px rgba(0, 191, 255, .32); }
          .mg .course small { color: #7dd3fc; font-weight: 600; }
          .mg .course ul { list-style: disc; padding-left: 18px; margin: 8px 0 14px; color: rgba(255, 255, 255, 0.88); }
          .mg .course a {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            background: #26abe2;
            color: #010536;
            border-radius: 12px;
            padding: 9px;
            font-weight: 700;
            text-decoration: none;
          }
          .mg .course a i {
            display: grid;
            place-items: center;
            width: 26px;
            height: 26px;
            border-radius: 50%;
            background: #010536;
            color: #fff;
            animation: mgNudge 1.2s ease-in-out infinite;
          }
          @keyframes mgNudge { 50% { transform: translateX(7px); } }
          @property --mg-angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
          @keyframes mgTurn { to { --mg-angle: 360deg; } }
          .mg .btn { position: relative; animation: mgGlow 2.4s ease-in-out infinite; }
          .mg .btn::before, .mg .course::before {
            content: "";
            position: absolute;
            inset: -2px;
            padding: 2px;
            border-radius: inherit;
            background: conic-gradient(from var(--mg-angle), transparent 20%, #00bfff, #fff, #00bfff, transparent 80%);
            -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            animation: mgTurn 3s linear infinite;
            pointer-events: none;
          }
          .mg .course::before { opacity: .45; inset: -1px; }
          .mg .course:last-child::before, .mg .course:hover::before { opacity: 1; }
          @keyframes mgGlow {
            0%, 100% { box-shadow: 0 0 6px rgba(0, 191, 255, 0.3); }
            50% { box-shadow: 0 0 22px rgba(0, 191, 255, 0.75); }
          }
          .mg .a { opacity: 0; translate: 0 32px; transition: opacity .8s ease, translate 1s cubic-bezier(.16,1,.3,1); }
          .mg section[data-in] .a { opacity: 1; translate: 0 0; }
          .mg section[data-in] .a:nth-child(2) { transition-delay: .12s; }
          .mg section[data-in] .a:nth-child(3) { transition-delay: .24s; }
          .mg section[data-in] .a:nth-child(4) { transition-delay: .36s; }
          @media (min-width: 901px) {
            .mg .hero {
              width: 100%;
              max-width: none;
              box-sizing: border-box;
              height: 100svh;
              min-height: 640px;
              padding: 112px 5vw 36px;
              grid-template-rows: minmax(0, 1fr);
            }
            .mg .hero .slot { height: 68svh; min-height: 0; }
            .mg .hero .person { height: 100%; max-height: 100%; min-height: 0; }
          }
          @media (max-width: 900px) {
            .mg .hero, .mg .courses, .mg .pin { grid-template-columns: 1fr; }
            .mg .about { height: auto; }
            .mg .pin { position: static; height: auto; gap: 24px; padding: 60px 20px; }
            .mg .slot { height: 420px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .mg .a { opacity: 1; translate: none; transition: none; }
            .mg *, .mg *::before, .mg *::after { animation: none !important; }
          }
        `}</style>
      </div>

      <TeamSection />
    </>
  );
}