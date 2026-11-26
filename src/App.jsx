
import { useState } from "react";
import {
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCode,
  FaBullseye,
  FaLightbulb,
  FaBriefcase,
  FaBars,
  FaXmark,
  FaChartLine,
  FaLaptopCode,
  FaRocket,
  FaGraduationCap,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

const email = "cundiaticelso@gmail.com";

const skills = [
  {
    category: "Desenvolvimento",
    icon: <FaCode />,
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Python",
      "Django",
      "PostgreSQL",
      "Docker",
      "Celery",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Git",
    ],
  },
  {
    category: "Marketing e estratégia",
    icon: <FaChartLine />,
    items: [
      "Marketing Digital",
      "Growth",
      "Posicionamento de Marca",
      "Estratégia de Conteúdo",
      "Gestão de Campanhas",
      "Análise de Negócios",
      "Gestão de Redes Sociais",
    ],
  },
  {
    category: "Ferramentas e produtividade",
    icon: <FaLaptopCode />,
    items: [
      "Microsoft Excel",
      "Microsoft Word",
      "PowerPoint",
      "VBA",
      "Figma",
      "Prompt Engineering",
      "APIs REST",
    ],
  },
];

const experiences = [
  {
    company: "Humar",
    role: "Marketing Digital e Estratégia",
    period: "Mais de 1 ano",
    description:
      "Participação na gestão e execução de estratégias de marketing digital, com envolvimento em mais de cinco contratos com empresas de diferentes sectores. Experiência no contacto com diferentes negócios, necessidades comerciais e desafios de posicionamento.",
    tags: ["Marketing Digital", "Estratégia", "Growth"],
  },
  {
    company: "TICNES, Lda.",
    role: "Estágio em Desenvolvimento Web",
    period: "Experiência de estágio",
    description:
      "Participação no desenvolvimento da aplicação TICNES Store, colaborando na construção de soluções web e no contacto com processos de desenvolvimento de software.",
    tags: ["Desenvolvimento Web", "TICNES Store"],
  },
  {
    company: "Image Agency",
    role: "Estágio em Marketing Estratégico",
    period: "2 semanas",
    description:
      "Análise do posicionamento da empresa e de Grace Mendes. Elaboração e apresentação de propostas de marketing digital de curto, médio e longo prazo, com foco no posicionamento, crescimento e diferenciação no mercado.",
    tags: ["Análise de Mercado", "Posicionamento", "Estratégia"],
  },
];

const projects = [
  {
    name: "Biblioteca IPIL",
    type: "Sistema de gestão e acesso inteligente",
    description:
      "Projecto académico orientado para a modernização da gestão e do acesso aos serviços de uma biblioteca escolar, integrando tecnologias web e recursos inteligentes.",
    stack: ["React", "Python", "Django", "PostgreSQL"],
    status: "Projecto académico",
    link: "https://bibliotecaipil2026.vercel.app/",
    github: "https://github.com/celsocundiati/bbltcipil",
    number: "01",
  },
  {
    name: "EduIPIL",
    type: "Sistema de gestão escolar",
    description:
      "Plataforma para apoiar processos administrativos e pedagógicos de uma instituição de ensino, com funcionalidades organizadas por perfis e responsabilidades.",
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL"],
    status: "Em desenvolvimento",
    link: "https://sistema-gestao-escolar-beta.vercel.app/",
    github: "https://github.com/celsocundiati/sistema-gestao-escolar",
    number: "02",
  },
  {
    name: "Encomendavas Já",
    type: "Plataforma digital de encomendas",
    description:
      "Conceito de plataforma de encomendas orientada para aproximar estabelecimentos comerciais e consumidores, começando pelo sector das padarias.",
    stack: ["React", "TypeScript", "Python"],
    status: "Em desenvolvimento",
    link: "",
    github: "https://github.com/celsocundiati/Encomendavas-Ja",
    number: "03",
  },
];

const principles = [
  {
    icon: <FaLightbulb />,
    title: "Pensamento estratégico",
    description:
      "Procuro compreender o problema antes de propor uma solução.",
  },
  {
    icon: <FaRocket />,
    title: "Aprendizagem contínua",
    description:
      "Acredito na evolução constante e na capacidade de adaptação.",
  },
  {
    icon: <FaBullseye />,
    title: "Orientação para resultados",
    description:
      "Valorizo soluções funcionais, relevantes e com impacto real.",
  },
];

function SectionTitle({ eyebrow, title, highlight, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A65BFF]">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-white md:text-5xl">
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      {description && (
        <p className="mt-5 leading-8 text-white/55">{description}</p>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Início", "#inicio"],
    ["Sobre", "#sobre"],
    ["Competências", "#competencias"],
    ["Experiência", "#experiencia"],
    ["Projectos", "#projectos"],
    ["Contacto", "#contacto"],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/6 bg-[#09090F]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#inicio" className="text-xl font-black tracking-tight text-white">
          CELSO<span className="text-[#8200FE]">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-white/65 transition hover:text-[#B66AFF]"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href={`mailto:${email}`}
          className="hidden rounded-full bg-[#8200FE] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9A35FF] lg:block"
        >
          Vamos conversar
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
          className="text-2xl text-white lg:hidden"
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#0D0B14] px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-white/80 transition hover:text-[#B66AFF]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-10"
    >
      <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#8200FE]/20 blur-[130px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8200FE]/15 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#8200FE]/30 bg-[#8200FE]/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#A65BFF] shadow-[0_0_12px_#8200FE]" />
            <span className="text-xs font-medium tracking-wide text-white/80">
              TECNOLOGIA · ESTRATÉGIA · CRESCIMENTO
            </span>
          </div>

          <p className="mb-4 text-lg text-white/60">Olá, sou</p>

          <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Celso
            <br />
            <span className="gradient-text">Cundiati.</span>
          </h1>

          <h2 className="mt-7 max-w-2xl text-xl font-semibold leading-relaxed text-white/90 md:text-2xl">
            Desenvolvedor de soluções digitais e profissional de marketing
            estratégico.
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-white/55">
            Combino desenvolvimento tecnológico, pensamento estratégico e
            criatividade para transformar ideias em soluções digitais com
            propósito e valor.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projectos"
              className="inline-flex items-center gap-3 rounded-full bg-[#8200FE] px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#9A35FF]"
            >
              Explorar projectos <FaArrowRight />
            </a>
            <a
              href="#sobre"
              className="rounded-full border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-[#8200FE] hover:text-[#B66AFF]"
            >
              Conhecer o meu percurso
            </a>
          </div>

          <div className="mt-12 flex items-center gap-5">
            <a
              href="https://www.linkedin.com/in/celsocundiati-b65486324/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-xl text-white/60 transition hover:text-[#A65BFF]"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://github.com/celsocundiati"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-xl text-white/60 transition hover:text-[#A65BFF]"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.facebook.com/celsocundiati0/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-xl text-white/60 transition hover:text-[#A65BFF]"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/celsocundiati/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-xl text-white/60 transition hover:text-[#A65BFF]"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.tiktok.com/@celsocundiati"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="text-xl text-white/60 transition hover:text-[#A65BFF]"
            >
              <FaTiktok />
            </a>

            <a
              href={`mailto:${email}`}
              aria-label="E-mail"
              className="text-xl text-white/60 transition hover:text-[#A65BFF]"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-5 rounded-4xl  bg-linear-to-br from-[#8200FE]/40 via-transparent to-[#8200FE]/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-[#15121D] p-3 shadow-2xl">
            <img
              src="https://res.cloudinary.com/degsmhalt/image/upload/v1795728023/celsocundiati_-_nova_imagem_ljxjn9.png"
              alt="Celso Cundiati"
              className="aspect-4/5 w-full rounded-3xl object-cover object-center"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-b-3xl bg-linear-to-t from-black/90 via-black/50 to-transparent p-6 pt-16">
              <p className="text-xl font-bold text-white">Celso Cundiati</p>
              <p className="mt-1 text-sm text-white/65">
                Pensar além. Construir melhor. Evoluir sempre.
              </p>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-8 hidden rounded-2xl border border-white/10 bg-[#15121D] p-4 shadow-xl sm:block">
            <span className="text-xs text-white/50">A minha abordagem</span>
            <p className="mt-1 font-semibold text-white">
              Criar. Aprender. Evoluir.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Sobre mim"
          title="Mais do que competências,"
          highlight="uma visão."
          description="Acredito que a tecnologia e a estratégia têm maior valor quando trabalham juntas para resolver problemas reais."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="leading-8 text-white/65">
              Sou formado em Gestão de Sistemas Informáticos pelo Makarenko, e profissional
              independente, com interesse em desenvolvimento de software,
              inovação e marketing digital.
            </p>
            <p className="mt-5 leading-8 text-white/65">
              Ao longo do meu percurso, tenho procurado unir conhecimentos
              técnicos à compreensão dos negócios. A experiência em diferentes
              projectos e contextos empresariais permitiu-me desenvolver uma
              visão mais abrangente sobre tecnologia, comunicação e criação de
              valor.
            </p>
            <p className="mt-5 leading-8 text-white/65">
              Sou movido pela aprendizagem contínua e pela
              vontade de construir soluções que tenham utilidade para pessoas
              e organizações.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-[#8200FE]/30 bg-[#8200FE]/10 px-4 py-2 text-sm text-[#C99AFF]">
                Aprendizagem rápida
              </span>
              <span className="rounded-full border border-[#8200FE]/30 bg-[#8200FE]/10 px-4 py-2 text-sm text-[#C99AFF]">
                Adaptabilidade
              </span>
              <span className="rounded-full border border-[#8200FE]/30 bg-[#8200FE]/10 px-4 py-2 text-sm text-[#C99AFF]">
                Pensamento estratégico
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#12111A] p-6 transition hover:-translate-y-1 hover:border-[#8200FE]/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8200FE]/15 text-xl text-[#B66AFF]">
                  {item.icon}
                </div>
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  {item.description}
                </p>
              </div>
            ))}
            <div className="rounded-2xl border border-[#8200FE]/30 bg-linear-to-br from-[#8200FE]/20 to-[#15121D] p-6 sm:col-span-2">
              <FaGraduationCap className="mb-4 text-2xl text-[#B66AFF]" />
              <h3 className="font-bold text-white">Formação</h3>
              <p className="mt-2 text-sm leading-7 text-white/60">
                Gestão de Sistemas Informáticos — Instituto Politécnico
                Industrial de Luanda (IPIL).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="competencias" className="bg-[#0D0C13] px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Competências"
          title="Conhecimento para"
          highlight="construir."
          description="Áreas em que tenho desenvolvido conhecimentos e experiência prática, com foco na aplicação e resolução de problemas."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-white/10 bg-[#15131D] p-7 transition hover:border-[#8200FE]/50"
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8200FE]/15 text-xl text-[#B66AFF]">
                  {group.icon}
                </span>
                <h3 className="font-bold text-white">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-white/65"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Percurso profissional"
          title="Experiências que"
          highlight="constroem visão."
          description="Diferentes contextos profissionais contribuíram para o desenvolvimento das minhas capacidades técnicas, estratégicas e de adaptação."
        />

        <div className="relative space-y-6">
          <div className="absolute bottom-5 left-[19px] top-5 hidden w-px bg-linear-to-b from-[#8200FE] to-transparent md:block" />
          {experiences.map((item, index) => (
            <article
              key={item.company}
              className="relative grid gap-5 rounded-2xl border border-white/10 bg-[#12111A] p-6 transition hover:border-[#8200FE]/50 md:grid-cols-[45px_1fr] md:p-8"
            >
              <div className="relative z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-[#8200FE]/40 bg-[#1A1028] text-[#B66AFF] md:flex">
                <FaBriefcase />
              </div>
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#A65BFF]">
                      {item.role}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-white">
                      {item.company}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/55">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 max-w-3xl text-sm leading-8 text-white/55">
                  {item.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#8200FE]/10 px-3 py-1.5 text-xs text-[#C99AFF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projectos" className="bg-[#0D0C13] px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Projectos em destaque"
          title="Ideias transformadas"
          highlight="em soluções."
          description="Projectos que representam a minha evolução no desenvolvimento tecnológico e a procura por soluções para necessidades concretas."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#15131D] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#8200FE]/50"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-4xl font-black text-[#8200FE]/30">
                  {project.number}
                </span>
                <FaCode className="text-xl text-[#B66AFF]" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-wider text-[#A65BFF]">
                {project.type}
              </span>
              <h3 className="mt-3 text-2xl font-bold text-white">
                {project.name}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-white/55">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-white/40">{project.status}</span>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-[#B66AFF] transition hover:text-white"
                  >
                    GitHub <FaArrowUpRightFromSquare />
                  </a>
                ) : (
                  <span className="text-xs text-white/30">Link em breve</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const sender = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(`Contacto pelo portfólio — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${sender}\n\nMensagem:\n${message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contacto" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-[#8200FE]/20 bg-linear-to-br from-[#8200FE]/20 via-[#15121D] to-[#0D0C13] p-8 md:p-14">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C99AFF]">
                Contacto
              </span>
              <h2 className="mt-5 text-4xl font-black leading-tight text-white md:text-5xl">
                Tens uma ideia?
                <br />
                <span className="gradient-text">Vamos conversar.</span>
              </h2>
              <p className="mt-6 max-w-md leading-8 text-white/60">
                Estou aberto a oportunidades, colaborações e conversas sobre
                tecnologia, desenvolvimento, marketing e inovação.
              </p>

              <a
                href={`mailto:${email}`}
                className="mt-8 inline-flex items-center gap-3 text-white transition hover:text-[#C99AFF]"
              >
                <FaEnvelope className="text-[#B66AFF]" />
                {email}
              </a>

              <div className="mt-7 flex gap-5">
                <a
                  href="https://www.linkedin.com/in/celsocundiati-b65486324/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-2xl text-white/65 transition hover:text-[#B66AFF]"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://github.com/celsocundiati"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-2xl text-white/65 transition hover:text-[#B66AFF]"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.facebook.com/celsocundiati0/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="text-2xl text-white/65 transition hover:text-[#B66AFF]"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.instagram.com/celsocundiati/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="text-2xl text-white/65 transition hover:text-[#B66AFF]"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.tiktok.com/@celsocundiati"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="text-2xl text-white/65 transition hover:text-[#B66AFF]"
                >
                  <FaTiktok />
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                type="text"
                required
                placeholder="O teu nome"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#8200FE]"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="O teu e-mail"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#8200FE]"
              />
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Escreve a tua mensagem..."
                className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#8200FE]"
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#8200FE] px-6 py-4 font-semibold text-white transition hover:bg-[#9A35FF]"
              >
                Preparar mensagem <FaArrowRight />
              </button>
              <p className="text-xs text-white/35">
                O botão abre o teu programa de e-mail com a mensagem preparada.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/6 bg-[#09090F] px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
        <a href="#inicio" className="text-lg font-black text-white">
          CELSO<span className="text-[#8200FE]">.</span>
        </a>
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Celso Cundiati. Todos os direitos reservados.
        </p>
        <a
          href="#inicio"
          className="text-sm text-white/55 transition hover:text-[#B66AFF]"
        >
          Voltar ao início ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090F] font-sans text-white selection:bg-[#8200FE] selection:text-white">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
