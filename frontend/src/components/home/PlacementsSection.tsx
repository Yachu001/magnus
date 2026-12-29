"use client";

import type React from "react";

// Dummy photos and details: replace with your placed students
const NAMES = ["Arjun", "Fathima", "Rahul", "Sneha", "Imran", "Divya", "Karthik", "Ayesha", "Vishnu", "Meera"];

const student = (i: number) => ({
  name: NAMES[i % NAMES.length],
  company: `Company ${String.fromCharCode(65 + (i % 8))}`,
  photo: `https://i.pravatar.cc/600?img=${(i % 70) + 1}`,
});

// Each loop is 4 cols x 8 rows: 2 big (2x2) + 24 small = 32 cells
const COLUMNS = [
  { start: 0, big: [{ row: 2, col: 2 }, { row: 6, col: 1 }] },
  { start: 26, big: [{ row: 1, col: 3 }, { row: 5, col: 2 }] },
  { start: 52, big: [{ row: 3, col: 1 }, { row: 7, col: 3 }] },
];

export default function PlacementsSection() {
  return (
    <section id="placements" className="plc" aria-labelledby="plc-title">
      <style>{`
        .plc{position:relative;overflow:hidden;background:#f5f9ff;color:#07143f;
          --plc-py:clamp(4.5rem,9vh,8.5rem);
          padding:var(--plc-py) 0;
          min-height:calc(100vh + var(--plc-py) * 2);
          min-height:calc(100svh + var(--plc-py) * 2);
          box-sizing:border-box;
          --cell:max(calc(100vw / 12),calc(100svh / 7),80px)}
        .plc::before{content:"";position:absolute;inset:0;opacity:.42;pointer-events:none;
          background-image:linear-gradient(rgba(14,116,190,.07) 1px,transparent 1px),
            linear-gradient(90deg,rgba(14,116,190,.07) 1px,transparent 1px);
          background-size:64px 64px}
        /* Text-only title over the wall */
        .plc header{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);
          width:92%;text-align:center;pointer-events:none}
        .plc h2{display:inline-block;margin:0;pointer-events:auto;cursor:default;
          font-size:clamp(42px,8vw,112px);font-weight:900;line-height:1.05;letter-spacing:-.02em;
          color:#07143f;
          text-shadow:0 0 6px #fff,0 0 18px #fff,0 0 36px #fff,0 10px 30px rgba(7,20,63,.45);
          transition:transform .35s ease,filter .35s ease}
        .plc h2 span{display:block;color:#0077b6}
        .plc h2:hover{transform:scale(1.08);filter:brightness(1.25) saturate(1.3)}

        /* Full inner height minus the extra top/bottom padding */
        .plc-wall{position:absolute;top:var(--plc-py);bottom:var(--plc-py);left:0;right:0;overflow:hidden;
          --side:linear-gradient(90deg,transparent 0,rgba(0,0,0,.08) 3%,rgba(0,0,0,.3) 7%,
            rgba(0,0,0,.65) 11%,rgba(0,0,0,.9) 15%,#000 19%,#000 81%,rgba(0,0,0,.9) 85%,
            rgba(0,0,0,.65) 89%,rgba(0,0,0,.3) 93%,rgba(0,0,0,.08) 97%,transparent 100%);
          --ends:linear-gradient(transparent,#000 9%,#000 91%,transparent);
          -webkit-mask-image:var(--side),var(--ends);mask-image:var(--side),var(--ends);
          -webkit-mask-composite:source-in;mask-composite:intersect}
        /* 2 x 2 copies of the tile, so the diagonal loop has no gaps */
        .plc-plane{display:grid;grid-template-columns:1fr 1fr;width:calc(var(--cell) * 24);
          animation:plc-diagonal 55s linear infinite;will-change:transform}
        .plc-tile{display:grid;grid-template-columns:repeat(3,1fr)}
        /* Moves towards the top right */
        @keyframes plc-diagonal{from{transform:translate(-50%,0)}to{transform:translate(0,-50%)}}

        .plc-set{display:grid;aspect-ratio:1/2;
          grid-template-columns:repeat(4,minmax(0,1fr));
          grid-template-rows:repeat(8,minmax(0,1fr))}
        .plc-item{margin:0;min-width:0;min-height:0;display:flex;flex-direction:column;
          align-items:center;justify-content:center}
        .plc-photo{height:92%;max-width:92%;aspect-ratio:1;border-radius:50%;border:0;
          object-fit:cover;box-sizing:border-box;background:#dbeafe}
        .plc-big{grid-area:var(--r) / var(--c) / span 2 / span 2}
        .plc-big .plc-photo{height:82%;box-shadow:0 18px 38px rgba(7,35,91,.18)}
        .plc-big figcaption{margin-top:6px;text-align:center;line-height:1.3;font-size:12px;color:#475569}
        .plc-big strong{display:block;font-size:15px;color:#07143f}

        /* Small screens: bigger cells */
        @media(max-width:900px){
          .plc{--plc-py:clamp(3.25rem,7vh,5.5rem);--cell:max(20vw,calc(100svh / 8),76px)}
          .plc-big .plc-photo{height:76%}
          .plc-big figcaption{margin-top:3px;font-size:10px}
          .plc-big strong{font-size:12px}
        }
        @media(prefers-reduced-motion:reduce){.plc-plane{animation:none}.plc h2{transition:none}}
      `}</style>

      <header>
        <h2 id="plc-title">Magnus <span>Alumni</span></h2>
      </header>

      <div className="plc-wall">
        <div className="plc-plane">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="plc-tile" aria-hidden={copy > 0}>
              {COLUMNS.map((column) => (
                <div key={column.start} className="plc-set">
                  {Array.from({ length: 26 }, (_, i) => {
                    const s = student(column.start + i);
                    const big = column.big[i]; // first two items are the big ones
                    return (
                      <figure
                        key={i}
                        className={big ? "plc-item plc-big" : "plc-item"}
                        style={big ? ({ "--r": big.row, "--c": big.col } as React.CSSProperties) : undefined}
                      >
                        <img
                          className="plc-photo"
                          src={s.photo}
                          alt={`${s.name}, placed at ${s.company}`}
                        />
                        {big && (
                          <figcaption>
                            <strong>{s.name}</strong>
                            Placed at {s.company}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}