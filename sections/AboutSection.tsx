export function AboutSection() {
  return (
    <section id="about" className="section-block bg-sage text-[#121212]">
      <div className="site-grid border-x border-black/30">
        <div className="grid grid-cols-12">
          <div className="col-span-12 border-b border-black/30 p-5 md:col-span-7 md:border-r md:p-8 lg:p-10">
            <p className="eyebrow text-black/70">Manifesto</p>
            <div className="reveal-wrap mt-4">
              <p data-reveal className="text-balance text-[clamp(1.6rem,3.5vw,3.35rem)] font-medium leading-[0.98] tracking-[-0.02em]">
                Direção de arte com rigor de produto. Cada bloco, cada linha e cada transição existe para comunicar valor real.
              </p>
            </div>
          </div>
          <div className="col-span-12 p-5 md:col-span-5 md:p-8 lg:p-10">
            <p data-reveal className="max-w-[36ch] text-[clamp(0.92rem,1vw,1.08rem)] leading-[1.45] text-black/75">
              Trabalho na interseção entre identidade visual, arquitetura de interface e performance front-end.
              Resultado: experiências memoráveis, precisas e prontas para escala.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
