import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="ct-title" className="ct">
      <Link href="/contact" className="ct-card">
        <div>
          <h2 id="ct-title">Talk to us before you pick a course</h2>
          <p>Ask about batches, fees, installments or lab visits.</p>
        </div>
        <span className="ct-go">
          Contact us
          <span className="ct-arrow"><ArrowUpRight size={22} /></span>
        </span>
      </Link>

      <style>{`
        .ct { padding: 56px 20px; background: #ffffff; font-family: var(--font-satoshi), sans-serif; }
        .ct .ct-card { position: relative; overflow: hidden; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px; max-width: 1200px; margin: 0 auto; padding: clamp(28px, 5vw, 64px); border-radius: 32px; background: linear-gradient(120deg, #000033, #0077b6); color: #fff; text-decoration: none; transition: transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s; }
        .ct-card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(0,191,255,.25) 50%, transparent 65%); transform: translateX(-100%); transition: transform .9s ease; pointer-events: none; }
        .ct .ct-card:hover, .ct .ct-card:focus-visible { transform: translateY(-6px); box-shadow: 0 28px 60px rgba(0,119,182,.35); }
        .ct .ct-card:focus-visible { outline: 3px solid #00bfff; outline-offset: 4px; }
        .ct-card:hover::after, .ct-card:focus-visible::after { transform: translateX(100%); }
        .ct h2 { margin: 0; max-width: 620px; font-family: var(--font-clash), sans-serif; font-size: clamp(28px, 3.6vw, 46px); line-height: 1.1; }
        .ct p { margin: 12px 0 0; color: rgba(255,255,255,.78); }
        .ct-go { display: inline-flex; align-items: center; gap: 14px; padding: 8px 8px 8px 24px; border-radius: 99px; background: #fff; color: #000033; font-weight: 700; }
        .ct-arrow { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #00bfff; transition: transform .4s; }
        .ct-card:hover .ct-arrow, .ct-card:focus-visible .ct-arrow { transform: rotate(45deg); }
        @media (prefers-reduced-motion: reduce) {
          .ct .ct-card, .ct-card::after, .ct-arrow { transition: none; }
        }
      `}</style>
    </section>
  );
}