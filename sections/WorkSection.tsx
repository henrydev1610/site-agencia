import Link from "next/link";
import { projects } from "@/lib/content";

export function WorkSection() {
  return (
    <section id="work" className="section-block bg-rose text-[#111111]">
      <div className="site-grid border-x border-black/30">
        <div className="grid grid-cols-12 border-b border-black/30 p-5 md:p-8 lg:p-10">
          <h2 data-reveal data-scrub-title className="headline-secondary col-span-12 uppercase">
            Selected Work
          </h2>
        </div>

        <ul className="col-span-12">
          {projects.map((project) => (
            <li key={project.id} data-panel className="group grid grid-cols-12 border-b border-black/30 transition-colors duration-300 ease-brutal hover:bg-black hover:text-paper">
              <div className="col-span-12 border-b border-black/30 px-5 py-4 text-[clamp(0.85rem,0.8vw,0.95rem)] uppercase tracking-[0.18em] group-hover:border-white/30 md:col-span-2 md:border-b-0 md:border-r md:px-8 md:py-8 lg:px-10">
                {project.id}
              </div>
              <div className="col-span-12 border-b border-black/30 px-5 py-4 md:col-span-6 md:border-b-0 md:border-r md:px-8 md:py-8 lg:px-10">
                <h3 className="text-[clamp(2rem,3.9vw,4.7rem)] uppercase leading-[0.88] tracking-[-0.03em]">
                  {project.title}
                </h3>
              </div>
              <div className="col-span-12 border-b border-black/30 px-5 py-4 md:col-span-3 md:border-b-0 md:border-r md:px-8 md:py-8 lg:px-10">
                <p className="mb-3 text-[clamp(0.68rem,0.55vw,0.78rem)] uppercase tracking-[0.17em] text-current/70">
                  {project.category}
                </p>
                <p className="text-[clamp(0.93rem,0.95vw,1.08rem)] leading-[1.35] text-current/85">
                  {project.description}
                </p>
              </div>
              <div className="col-span-12 px-5 py-4 md:col-span-1 md:px-8 md:py-8 lg:px-10">
                <Link href="#" className="interactive-link text-[clamp(0.68rem,0.52vw,0.78rem)] uppercase tracking-[0.16em]">
                  {project.cta}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
