import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-base pb-10 text-paper">
      <div className="site-grid border-x border-t border-white/20">
        <div className="grid grid-cols-12">
          <div className="col-span-12 border-b border-white/20 p-5 md:col-span-8 md:border-b-0 md:border-r md:p-8 lg:p-10">
            <p className="text-[clamp(2.4rem,7vw,8rem)] uppercase leading-[0.84] tracking-[-0.04em]">
              LET&apos;S TALK
            </p>
          </div>
          <div className="col-span-12 p-5 md:col-span-4 md:p-8 lg:p-10">
            <ul className="flex flex-col gap-2 text-[clamp(0.72rem,0.58vw,0.84rem)] uppercase tracking-[0.17em]">
              <li><Link className="interactive-link" href="#">Instagram</Link></li>
              <li><Link className="interactive-link" href="#">GitHub</Link></li>
              <li><Link className="interactive-link" href="#">X / Twitter</Link></li>
            </ul>
            <p className="mt-8 text-[clamp(0.65rem,0.52vw,0.75rem)] uppercase tracking-[0.15em] text-paper/45">
              © 2026 Studio Portfolio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
