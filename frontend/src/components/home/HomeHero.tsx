"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600", "700"] });

// Swap these for your real images
const PERSON = "/hero-char.png"; // transparent cut-out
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
    topics: [
      "Everything in mobile repair",
      "Laptop board-level diagnostics",
      "BIOS flashing and power-rail tracing",
    ],
  },
];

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
    color: 0xc9d4e3,
    specular: 0xffffff,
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
      c.strokeStyle = "#26abe2";
      c.lineWidth = 4;
      c.shadowColor = "#26abe2";
      c.shadowBlur = 22;
      for (let i = 0; i < 9; i++) {
        const x = 60 + i * 56;
        c.beginPath();
        c.moveTo(x, 920);
        c.lineTo(x, 800 - (i % 3) * 50);
        c.lineTo(284 + (i - 4) * 14, 650);
        c.stroke();
        c.beginPath();
        c.arc(x, 928, 8, 0, 7);
        c.stroke();
      }
      c.strokeRect(214, 520, 140, 130);
      c.shadowBlur = 0;
      c.textAlign = "center";
      c.fillStyle = "#000";
      c.beginPath();
      c.roundRect(194, 28, 180, 52, 26);
      c.fill();
      c.fillStyle = "#dbeafe";
      c.font = "600 32px sans-serif";
      c.fillText(
        new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "short",
        }),
        284,
        170
      );
      c.font = "700 150px sans-serif";
      c.fillText("10:00", 284, 310);
      c.font = "700 46px sans-serif";
      c.fillText("MAGNUS", 284, 604);
      c.font = "600 30px sans-serif";
      c.fillText("Institute of Technology", 284, 1060);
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
      bg.addColorStop(0.5, "#26abe2");
      bg.addColorStop(1, "#010536");
      c.fillStyle = bg;
      c.fillRect(0, 0, 568, 1208);
      c.fillStyle = "#fff";
      c.textAlign = "center";
      c.font = "700 190px sans-serif";
      c.fillText("M", 284, 690);
      c.font = "600 34px sans-serif";
      c.fillText("MAGNUS", 284, 760);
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
      y = calm ? window.scrollY : mix(y, window.scrollY, 1 - Math.exp(-dt / 120));

      const W = window.innerWidth,
        H = window.innerHeight,
        wide = W > 900;
      const top = (n: HTMLElement) => n.getBoundingClientRect().top + window.scrollY;
      const aTop = top(about),
        cTop = top(courses),
        heroTop = top(hero);
      const h = heroSlot.getBoundingClientRect(),
        c = courseSlot.getBoundingClientRect();

      const heroY = wide
        ? h.top + window.scrollY - heroTop + h.height / 2
        : top(heroSlot) + h.height / 2 - y;
      const courseY = wide
        ? c.top + window.scrollY - cTop + c.height / 2 - Math.max(0, y - cTop)
        : top(courseSlot) + c.height / 2 - y;

      const enter = ease((y - heroTop) / Math.max(1, aTop - heroTop));
      const leave = ease((y - (cTop - H)) / H);
      const path = clamp((y - aTop) / Math.max(1, cTop - H - aTop));

      const gapX = wide ? W / 2 : W - 22;
      const gapY = mix(H * 0.34, H * 0.68, path);
      const x = mix(mix(h.left + h.width / 2, gapX, enter), c.left + c.width / 2, leave);
      const py = mix(mix(heroY, gapY, enter), courseY, leave) - Math.max(0, heroTop - y);
      const size = mix(
        mix(h.height / 320, (H * (wide ? 0.56 : 0.24)) / 310, enter),
        c.height / 320,
        leave
      );

      const float = calm ? 0 : Math.sin(now / 900) * (1 - enter + leave);
      phone.position.set(x - W / 2, H / 2 - py + float * 7, 0);
      phone.scale.setScalar(size);
      phone.rotation.set(0, (enter + leave) * (Math.PI / 2) + float * 0.12, 0);

      renderer.render(scene, camera);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reveal.disconnect();
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={root} className={`${body.className} mg`}>
      <section className="hero">
        <div>
          <p className="pill a">Admissions open</p>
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
                <text fill="#ffffff" fontSize="7.4" fontWeight="700" letterSpacing="1.1">
                  <textPath href="#mgSealPath">
                    MAGNUS INSTITUTE OF TECHNOLOGY •
                  </textPath>
                </text>
              </svg>
              <span className={display.className}>M</span>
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
                  <b className={display.className}>{n}</b>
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
            <article key={course.title} className="course a">
              <small>{course.tag}</small>
              <h3 className={display.className}>{course.title}</h3>
              <ul>
                {course.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Link href={course.href}>Explore course</Link>
            </article>
          ))}
        </div>
      </section>

      <canvas ref={canvas} aria-hidden="true" />

      <style>{`
        .mg {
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
        .mg section { position: relative; }
        .mg h1 { font-size: clamp(36px, 4.2vw, 66px); line-height: 1.08; margin: 18px 0; color: #010536; }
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
          min-height: 100svh;
          display: grid;
          grid-template-columns: 1fr .8fr 1fr;
          gap: 32px;
          align-items: center;
          padding: 100px 5vw 40px;
        }
        .mg .hero {
          background: radial-gradient(circle at 50% 50%, rgba(38, 171, 226, 0.2), transparent 56%);
        }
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
          color: #0e1846;
          text-decoration: none;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .mg .btn.solid {
          background: #010536;
          border-color: #010536;
          color: #fff;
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
        .mg .collage {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }
        .mg .tile {
          position: relative;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border-radius: 18px;
          box-shadow: 0 12px 28px rgba(1, 5, 54, 0.12);
          background: #0e1846;
        }
        .mg .tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        /* Concave inner curves hugging the centered rotating seal */
        .mg .tile-tl {
          border-bottom-right-radius: 68px;
          -webkit-mask-image: radial-gradient(circle at 100% 100%, transparent 0 46px, #000 47px);
          mask-image: radial-gradient(circle at 100% 100%, transparent 0 46px, #000 47px);
        }
        .mg .tile-tr {
          border-bottom-left-radius: 68px;
          -webkit-mask-image: radial-gradient(circle at 0% 100%, transparent 0 46px, #000 47px);
          mask-image: radial-gradient(circle at 0% 100%, transparent 0 46px, #000 47px);
        }
        .mg .tile-bl {
          border-top-right-radius: 68px;
          -webkit-mask-image: radial-gradient(circle at 100% 0%, transparent 0 46px, #000 47px);
          mask-image: radial-gradient(circle at 100% 0%, transparent 0 46px, #000 47px);
        }
        .mg .tile-br {
          border-top-left-radius: 68px;
          -webkit-mask-image: radial-gradient(circle at 0% 0%, transparent 0 46px, #000 47px);
          mask-image: radial-gradient(circle at 0% 0%, transparent 0 46px, #000 47px);
        }
        .mg .center-seal {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
          width: 96px;
          height: 96px;
          border-radius: 999px;
          background: linear-gradient(135deg, #010536, #26abe2);
          border: 4px solid #ffffff;
          box-shadow: 0 14px 30px rgba(1, 5, 54, 0.25);
          display: grid;
          place-items: center;
          pointer-events: none;
        }
        .mg .seal-spin {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          animation: mgSpin 18s linear infinite;
        }
        .mg .center-seal span {
          position: relative;
          z-index: 1;
          color: #ffffff;
          font-size: 26px;
          line-height: 1;
        }
        @keyframes mgSpin { to { transform: rotate(360deg); } }

        .mg .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 22px; }
        .mg .stats div {
          background: #fff;
          border: 1px solid rgba(38, 171, 226, 0.28);
          border-radius: 16px;
          padding: 14px;
          font-weight: 700;
          line-height: 1.3;
          box-shadow: 0 8px 28px rgba(1, 5, 54, 0.08);
        }
        .mg .stats b { display: block; font-size: 30px; color: #26abe2; }
        .mg .courses {
          background: radial-gradient(circle at 50% 50%, #0e1846, #010536 72%);
          color: #fff;
        }
        .mg .courses h2 { color: #fff; }
        .mg .courses .lead { color: rgba(255, 255, 255, 0.82); }
        .mg .courses .pill { background: rgba(38, 171, 226, 0.16); color: #7dd3fc; }
        .mg .perks { list-style: "✓  "; padding-left: 18px; margin-top: 18px; color: #e0f2fe; }
        .mg .course {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(125, 211, 252, 0.32);
          border-radius: 20px;
          padding: 20px;
          margin: 12px 0;
        }
        .mg .course small { color: #7dd3fc; font-weight: 600; }
        .mg .course ul { list-style: disc; padding-left: 18px; margin: 8px 0 14px; color: rgba(255, 255, 255, 0.88); }
        .mg .course a {
          display: block;
          text-align: center;
          background: #26abe2;
          color: #010536;
          border-radius: 12px;
          padding: 9px;
          font-weight: 700;
          text-decoration: none;
        }
        .mg .a { opacity: 0; translate: 0 32px; transition: opacity .8s ease, translate 1s cubic-bezier(.16,1,.3,1); }
        .mg section[data-in] .a { opacity: 1; translate: 0 0; }
        .mg section[data-in] .a:nth-child(2) { transition-delay: .12s; }
        .mg section[data-in] .a:nth-child(3) { transition-delay: .24s; }
        .mg section[data-in] .a:nth-child(4) { transition-delay: .36s; }
        @media (max-width: 900px) {
          .mg .hero, .mg .courses, .mg .pin { grid-template-columns: 1fr; }
          .mg .about { height: auto; }
          .mg .pin { position: static; height: auto; gap: 24px; padding: 60px 20px; }
          .mg .slot { height: 420px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .mg .a { opacity: 1; translate: none; transition: none; }
          .mg .seal-spin { animation: none; }
        }
      `}</style>
    </div>
  );
}