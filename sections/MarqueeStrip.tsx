export function MarqueeStrip() {
  return (
    <section aria-label="Marquee" className="section-block overflow-hidden border-y border-black/30 bg-clay text-[#111111]">
      <div className="marquee-track">
        <p className="marquee-item">
          CREATIVE DIRECTION • UX ARCHITECTURE • NEXT.JS • GSAP • DESIGN SYSTEMS • MOTION ENGINEERING • PERFORMANCE •
        </p>
        <p aria-hidden className="marquee-item">
          CREATIVE DIRECTION • UX ARCHITECTURE • NEXT.JS • GSAP • DESIGN SYSTEMS • MOTION ENGINEERING • PERFORMANCE •
        </p>
      </div>
    </section>
  );
}
