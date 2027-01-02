"use client";

import { useState, type CSSProperties } from "react";

interface BenefitCard {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
}

const CARDS: BenefitCard[] = [
  { id: "mentoring", number: "01", title: "24×7 Mentor Support", summary: "Expert guidance, whenever you need it.", detail: "Get help with lab challenges, schematics and troubleshooting from experienced mentors.", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85", alt: "Electronics technician working at a technical workbench" },
  { id: "updates", number: "02", title: "Free Updation Classes", summary: "Keep pace with evolving technology.", detail: "Refresh your skills with sessions covering new ICs, board revisions and repair methods.", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85", alt: "Technical training and electronics workbench" },
  { id: "installments", number: "03", title: "Easy Installments", summary: "A more manageable way to learn.", detail: "Flexible fee schedules designed to make your training journey easier to plan.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85", alt: "Planning finances and reviewing paperwork" },
  { id: "loan", number: "04", title: "Loan Assistance", summary: "Support with your funding journey.", detail: "Guidance with documentation and the process for eligible education funding.", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85", alt: "Professional reviewing and organising documents" },
  { id: "careers", number: "05", title: "India & Abroad Jobs", summary: "Prepare for opportunities worldwide.", detail: "Build job-ready skills for technical service and repair opportunities across markets.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85", alt: "Professionals collaborating in a modern workplace" },
  { id: "labs", number: "06", title: "Live Rework Labs", summary: "Learn by working on real hardware.", detail: "Practise with BGA stations, microscopes and hands-on fault diagnosis exercises.", image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1000&q=85", alt: "Electronics engineering lab with technical equipment" },
];

export default function BenefitsCarouselSection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <section id="split-highlights" className="benefits-section" aria-labelledby="benefits-title">
      <div className="benefits-shell">
        <header className="benefits-header">
          <div>
            <span className="benefits-eyebrow"><span className="eyebrow-line" /> THE MAGNUS ADVANTAGE</span>
            <h2 id="benefits-title">More than training.<span> A head start.</span></h2>
          </div>
          <p className="benefits-intro">Everything you need to build confidence, sharpen your skills and move forward in your technical career.</p>
        </header>

        <div className="benefits-grid">
          {CARDS.map((card, index) => {
            const style = { "--card-image": `url("${card.image}")`, "--card-index": index } as CSSProperties;
            const isActive = activeCard === card.id;
            return (
              <article
                key={card.id}
                className={`benefit-card${isActive ? " is-active" : ""}`}
                style={style}
                onMouseEnter={() => setActiveCard(card.id)}
                onMouseLeave={() => setActiveCard(null)}
                onFocus={() => setActiveCard(card.id)}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveCard(null); }}
                tabIndex={0}
                aria-label={`${card.title}. ${card.detail}`}
              >
                <div className="benefit-image" role="img" aria-label={card.alt} />
                <div className="benefit-shade" />
                <div className="benefit-topline">
                  <span className="benefit-number">{card.number}</span>
                  <span className="benefit-index-label">MAGNUS / BENEFITS</span>
                </div>
                <div className="benefit-content">
                  <span className="benefit-kicker">YOUR NEXT STEP</span>
                  <h3>{card.title}</h3>
                  <p className="benefit-summary">{card.summary}</p>
                  <p className="benefit-detail">{card.detail}</p>
                  <span className="benefit-rule" aria-hidden="true" />
                </div>
                <span className="benefit-corner" aria-hidden="true" />
              </article>
            );
          })}
        </div>

        <div className="benefits-footer" aria-hidden="true">
          <span>LEARN WITH PURPOSE</span><span className="footer-track"><i /></span><span>BUILD WHAT&apos;S NEXT</span>
        </div>
      </div>

      <style>{`
        .benefits-section{--navy:#06152f;position:relative;box-sizing:border-box;min-height:100svh;padding:clamp(64px,8vh,96px) clamp(18px,3.2vw,52px) clamp(64px,8vh,96px);overflow:hidden;color:#f7fbff;background:radial-gradient(ellipse at 78% 8%,rgba(38,171,226,.13),transparent 32%),radial-gradient(ellipse at 8% 88%,rgba(38,171,226,.08),transparent 30%),#06152f;font-family:var(--font-satoshi),sans-serif}
        .benefits-section:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.18;background-image:linear-gradient(rgba(139,190,220,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(139,190,220,.09) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(to bottom,black,transparent 88%)}
        .benefits-shell{position:relative;z-index:1;width:min(100%,1540px);min-height:calc(100svh - 160px);margin:0 auto;display:flex;flex-direction:column}
        .benefits-header{display:flex;align-items:end;justify-content:space-between;gap:28px;margin-bottom:clamp(20px,3vh,34px)}
        .benefits-eyebrow{display:inline-flex;align-items:center;gap:10px;margin-bottom:12px;color:#72d4fb;font-size:10px;font-weight:800;letter-spacing:.2em}
        .eyebrow-line{width:26px;height:1px;background:#42c2f2;box-shadow:0 0 10px rgba(66,194,242,.7)}
        .benefits-header h2{max-width:720px;margin:0;color:#f7fbff;font-family:var(--font-clash),sans-serif;font-size:clamp(30px,4vw,54px);font-weight:600;letter-spacing:-.045em;line-height:.98}
        .benefits-header h2 span{color:#64c9f2}
        .benefits-intro{width:min(360px,34%);margin:0 2px 3px 0;color:rgba(224,239,250,.68);font-size:14px;line-height:1.65}
        .benefits-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:13px;flex:1;min-height:0}
        .benefit-card{position:relative;isolation:isolate;display:flex;min-width:0;min-height:390px;overflow:hidden;flex-direction:column;justify-content:space-between;border:1px solid rgba(180,218,240,.2);border-radius:17px;outline:none;background:#102849;box-shadow:0 18px 40px rgba(0,0,0,.2);cursor:default;animation:benefit-enter .7s both;animation-delay:calc(var(--card-index)*75ms);transition:border-color .35s ease,box-shadow .35s ease,transform .35s cubic-bezier(.2,.7,.2,1)}
        .benefit-card:hover,.benefit-card:focus-visible,.benefit-card.is-active{z-index:2;transform:translateY(-7px);border-color:rgba(91,207,249,.72);box-shadow:0 22px 48px rgba(0,0,0,.34),0 0 0 1px rgba(91,207,249,.12)}
        .benefit-image{position:absolute;z-index:-2;inset:0;background-image:var(--card-image);background-size:cover;background-position:center;transform:scale(1.015);filter:saturate(.78);transition:transform .8s cubic-bezier(.2,.7,.2,1),filter .5s ease}
        .benefit-card:hover .benefit-image,.benefit-card:focus-visible .benefit-image,.benefit-card.is-active .benefit-image{transform:scale(1.085);filter:saturate(1)}
        .benefit-shade{position:absolute;z-index:-1;inset:0;background:linear-gradient(180deg,rgba(3,13,31,.42),rgba(3,13,31,.04) 30%,rgba(3,13,31,.45) 53%,rgba(3,13,31,.96)),linear-gradient(135deg,rgba(7,27,58,.26),transparent 55%)}
        .benefit-topline{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 15px}
        .benefit-number{display:grid;width:34px;height:34px;place-items:center;border:1px solid rgba(255,255,255,.45);border-radius:50%;color:#fff;background:rgba(5,20,43,.3);backdrop-filter:blur(8px);font-size:11px;font-weight:800;letter-spacing:.04em}
        .benefit-index-label{color:rgba(255,255,255,.78);font-size:8px;font-weight:700;letter-spacing:.12em;white-space:nowrap}
        .benefit-content{padding:18px 15px 20px}
        .benefit-kicker{display:block;margin-bottom:9px;color:#75d7ff;font-size:8px;font-weight:800;letter-spacing:.18em}
        .benefit-content h3{margin:0;color:#fff;font-family:var(--font-clash),sans-serif;font-size:clamp(17px,1.45vw,22px);font-weight:600;letter-spacing:-.025em;line-height:1.08;text-wrap:balance}
        .benefit-summary{margin:9px 0 0;color:rgba(242,248,255,.86);font-size:11px;line-height:1.45}
        .benefit-detail{max-height:0;margin:0;overflow:hidden;color:rgba(231,243,252,.76);font-size:11px;line-height:1.55;opacity:0;transform:translateY(7px);transition:max-height .4s ease,margin .4s ease,opacity .3s ease,transform .4s ease}
        .benefit-card:hover .benefit-detail,.benefit-card:focus-visible .benefit-detail,.benefit-card.is-active .benefit-detail{max-height:100px;margin-top:9px;opacity:1;transform:translateY(0)}
        .benefit-rule{display:block;width:28px;height:2px;margin-top:15px;border-radius:2px;background:#53c9f4;box-shadow:0 0 12px rgba(83,201,244,.55);transition:width .35s ease}
        .benefit-card:hover .benefit-rule,.benefit-card:focus-visible .benefit-rule{width:54px}
        .benefit-corner{position:absolute;top:0;right:0;width:38px;height:38px;border-top:1px solid rgba(120,215,250,.55);border-right:1px solid rgba(120,215,250,.55);border-radius:0 16px 0 0;opacity:.65;pointer-events:none}
        .benefits-footer{display:flex;align-items:center;gap:16px;padding-top:18px;color:rgba(160,194,216,.58);font-size:8px;font-weight:800;letter-spacing:.18em}
        .footer-track{position:relative;flex:1;height:1px;overflow:hidden;background:rgba(142,190,218,.18)}
        .footer-track i{position:absolute;top:0;left:0;width:20%;height:1px;background:linear-gradient(90deg,transparent,#55cafa,transparent);animation:footer-flow 4s ease-in-out infinite}
        @keyframes benefit-enter{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes footer-flow{from{transform:translateX(-110%)}to{transform:translateX(550%)}}
        @media(min-width:1200px) and (min-height:700px){.benefit-card{min-height:0}}
        @media(max-width:1100px){.benefits-section{min-height:auto}.benefits-shell{min-height:auto}.benefits-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.benefit-card{min-height:340px}.benefit-content h3{font-size:clamp(19px,2.2vw,25px)}}
        @media(max-width:680px){.benefits-section{padding:64px 18px 64px}.benefits-header{display:block;margin-bottom:24px}.benefits-header h2{font-size:clamp(34px,9vw,46px)}.benefits-intro{width:100%;max-width:440px;margin-top:14px;font-size:13px}.benefits-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.benefit-card{min-height:310px;border-radius:14px}.benefit-topline{padding:12px 10px}.benefit-index-label{font-size:7px}.benefit-content{padding:14px 11px 15px}.benefit-content h3{font-size:18px}.benefit-summary{font-size:10px}.benefit-detail{display:none}.benefits-footer{padding-top:15px;font-size:7px}}
        @media(max-width:390px){.benefits-grid{grid-template-columns:1fr}.benefit-card{min-height:300px}}
        @media(prefers-reduced-motion:reduce){.benefits-section *, .benefits-section *:before,.benefits-section *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>
    </section>
  );
}