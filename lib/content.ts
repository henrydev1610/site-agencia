export type ProjectItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  cta: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  detail: string;
};

export const projects: ProjectItem[] = [
  {
    id: "01",
    title: "Atlas Commerce",
    category: "E-commerce Ecosystem",
    description: "Reestruturação completa de jornada e front-end com ganho expressivo de conversão.",
    cta: "Ver Estudo"
  },
  {
    id: "02",
    title: "Nexa Finance",
    category: "Fintech Platform",
    description: "Design system orientado a produto com arquitetura escalável e motion funcional.",
    cta: "Explorar Projeto"
  },
  {
    id: "03",
    title: "Matter Studio",
    category: "Brand + Web Experience",
    description: "Portfólio editorial premium com narrativa visual e performance de nível enterprise.",
    cta: "Abrir Case"
  },
  {
    id: "04",
    title: "Orion AI Console",
    category: "SaaS Interface",
    description: "Interface técnica de alta densidade com componentes robustos e fluidez em escala.",
    cta: "Ver Interface"
  }
];

export const services: ServiceItem[] = [
  {
    id: "01",
    title: "Direction + UX",
    detail: "Estratégia de produto digital, arquitetura e narrativa de experiência." 
  },
  {
    id: "02",
    title: "Design Systems",
    detail: "Sistemas visuais e componentes para consistência, velocidade e governança." 
  },
  {
    id: "03",
    title: "Front-end Engineering",
    detail: "Implementação premium com Next.js, motion avançado e obsessão por performance." 
  },
  {
    id: "04",
    title: "Performance + CRO",
    detail: "Otimização de interfaces para crescimento de métricas e retenção de usuários." 
  }
];
