import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="section-block bg-base text-paper">
      <div className="site-grid border-x border-white/20">
        <div className="grid grid-cols-12 border-b border-white/20">
          <div className="col-span-12 border-b border-white/20 p-5 md:col-span-8 md:border-b-0 md:border-r md:p-8 lg:p-10">
            <p className="eyebrow text-paper/60">Contact</p>
            <div className="reveal-wrap mt-4">
              <h2 data-reveal className="headline-secondary uppercase leading-[0.86]">
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                DEFINITIVE
              </h2>
            </div>
          </div>

          <div className="col-span-12 p-5 md:col-span-4 md:p-8 lg:p-10">
            <p data-reveal className="text-[clamp(0.92rem,1vw,1.08rem)] leading-[1.45] text-paper/78">
              Disponível para projetos autorais, squads de produto e parcerias estratégicas.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link className="invert-button w-full text-center" href="mailto:hello@studio.dev">
                hello@studio.dev
              </Link>
              <Link className="interactive-link text-[clamp(0.72rem,0.58vw,0.8rem)] uppercase tracking-[0.18em]" href="#">
                LinkedIn
              </Link>
              <Link className="interactive-link text-[clamp(0.72rem,0.58vw,0.8rem)] uppercase tracking-[0.18em]" href="#">
                Behance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
