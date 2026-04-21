import { services } from "@/lib/content";

export function ServicesSection() {
  return (
    <section id="services" className="section-block bg-steel text-[#111111]">
      <div className="site-grid border-x border-black/30">
        <div className="grid grid-cols-12 border-b border-black/30 p-5 md:p-8 lg:p-10">
          <h2 data-reveal className="headline-secondary col-span-12 uppercase">
            Expertise
          </h2>
        </div>

        <ul className="grid grid-cols-12">
          {services.map((service) => (
            <li key={service.id} data-panel className="col-span-12 grid grid-cols-12 border-b border-black/30">
              <div className="col-span-12 border-b border-black/30 px-5 py-4 text-[clamp(0.7rem,0.58vw,0.8rem)] uppercase tracking-[0.18em] md:col-span-2 md:border-b-0 md:border-r md:px-8 md:py-8 lg:px-10">
                {service.id}
              </div>
              <div className="col-span-12 border-b border-black/30 px-5 py-4 md:col-span-5 md:border-b-0 md:border-r md:px-8 md:py-8 lg:px-10">
                <h3 className="text-[clamp(1.7rem,3.25vw,3.9rem)] uppercase leading-[0.9] tracking-[-0.03em]">
                  {service.title}
                </h3>
              </div>
              <div className="col-span-12 px-5 py-4 md:col-span-5 md:px-8 md:py-8 lg:px-10">
                <p className="max-w-[48ch] text-[clamp(0.92rem,1vw,1.06rem)] leading-[1.35] text-black/80">
                  {service.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
