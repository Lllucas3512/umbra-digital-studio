"use client";

import { useEffect, useState } from "react";

const WA_MESSAGE =
  "Olá! Conheci a Umbra pelo site e gostaria de conversar sobre a criação de um site para o meu negócio.";

const WA = `https://wa.me/5515988311292?text=${encodeURIComponent(WA_MESSAGE)}`;

const INSTAGRAM = "https://www.instagram.com/umbra_digitalstudio";

const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    ↗
  </span>
);

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={`mark ${small ? "small" : ""}`} aria-hidden="true">
      <i />
    </span>
  );
}

function Logo() {
  return (
    <a
      className="logo"
      href="#inicio"
      aria-label="Umbra Digital Studio — início"
    >
      <Mark small />
      <span>
        <b>UMBRA</b>
        <small>DIGITAL STUDIO</small>
      </span>
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.3 23.5l6-1.6a11.7 11.7 0 0 0 5.6 1.4h.1A11.8 11.8 0 0 0 20.5 3.5Zm-8.5 17.8h-.1a9.7 9.7 0 0 1-4.9-1.3l-.4-.2-3.5.9.9-3.4-.2-.4a9.8 9.8 0 1 1 8.2 4.4Zm5.4-7.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-2.3-1.4 8.8 8.8 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5H8c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.8 1.2 3c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}

function ProcessVisual({ step }: { step: number }) {
  return (
    <div className={`processVisual pv${step}`} aria-hidden="true">
      {step === 0 && (
        <>
          <span className="ideaTag t1">OBJETIVO</span>
          <span className="ideaTag t2">PÚBLICO</span>
          <span className="ideaTag t3">MARCA</span>
          <i className="ideaNode n1" />
          <i className="ideaNode n2" />
          <i className="ideaNode n3" />
        </>
      )}

      {step === 1 && (
        <>
          <div className="wireBrowser">
            <i />
            <i />
            <div>
              <span />
              <span />
              <span />
            </div>
          </div>

          <b className="measure m1">24</b>
          <b className="measure m2">08</b>
        </>
      )}

      {step === 2 && (
        <>
          <div className="buildBrowser">
            <i />
            <i />
            <div>
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="codeLines">
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div className="liveBrowser">
            <i />
            <i />
            <div>
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="online">
            <i /> SITE ONLINE
          </div>

          <div className="deployPulse" />
        </>
      )}
    </div>
  );
}

const projects = [
  {
    name: "TopClean",
    type: "Site institucional",
    concept: "Projeto real",
    image: "/projects/topclean.webp",
    alt: "Página inicial do site da TopClean Estética Automotiva",
    url: "https://topclean-estetica-automotiva.lucascarvalho35122.workers.dev",
    note: "Uma presença digital criada para uma estética automotiva, com foco em apresentar serviços, fortalecer a presença local e facilitar agendamentos.",
  },
  {
    name: "Barbearia Tatuí",
    type: "Site institucional",
    concept: "Projeto conceitual",
    image: "/projects/barbearia-tatui.webp",
    alt: "Página inicial do projeto conceitual Barbearia Tatuí, com identidade preta, branca e amarela",
    url: "https://barbearia-tatui.lucascarvalho35122.workers.dev",
    note: "Uma presença direta e marcante para uma barbearia moderna, com foco em serviços, localização e agendamento.",
  },
  {
    name: "Lua",
    type: "Experiência digital",
    concept: "Projeto conceitual",
    image: "/projects/lua.webp",
    alt: "Página inicial do projeto conceitual Lua, em azul-marinho e dourado, explicando as fases lunares",
    url: "https://fases-da-lua.lucascarvalho35122.workers.dev",
    note: "Uma experiência editorial e imersiva que transforma conteúdo educativo em uma jornada visual.",
  },
];

const serviceData = [
  {
    name: "Sites Institucionais",
    summary:
      "Uma presença digital completa para apresentar sua empresa, serviços e diferenciais.",
    fit: "Empresas e profissionais que precisam transmitir confiança e facilitar o contato.",
    includes:
      "Estrutura personalizada, design responsivo, WhatsApp, formulário, SEO básico e publicação.",
    how: "Planejamos conteúdo e navegação, criamos a interface e desenvolvemos a experiência para todos os dispositivos.",
  },
  {
    name: "Landing Pages",
    summary:
      "Páginas objetivas criadas para uma campanha, produto, serviço ou ação específica.",
    fit: "Lançamentos, anúncios, captação de contatos e ofertas que precisam de um caminho claro.",
    includes:
      "Design focado em conversão, CTAs, formulário, integração com WhatsApp e acompanhamento de publicação.",
    how: "Definimos uma mensagem central e construímos a página para conduzir o visitante até a ação principal.",
  },
  {
    name: "Manutenção",
    summary:
      "Evolução e cuidado contínuo para manter seu site atualizado e funcionando.",
    fit: "Projetos que recebem novos conteúdos, melhorias ou precisam de suporte recorrente.",
    includes:
      "Atualizações, correções, ajustes de conteúdo, melhorias visuais e suporte técnico.",
    how: "As necessidades são avaliadas e organizadas em demandas pontuais ou acompanhamento contínuo.",
  },
  {
    name: "Hospedagem & Domínio",
    summary:
      "Configuração da estrutura necessária para manter seu site acessível na internet.",
    fit: "Quem deseja orientação para escolher, registrar e configurar os serviços corretamente.",
    includes:
      "Apoio com domínio, hospedagem, DNS, SSL, publicação e entrega dos acessos.",
    how: "A Umbra orienta e configura; o domínio permanece registrado em nome do cliente.",
  },
  {
    name: "SEO Básico",
    summary:
      "Base técnica e semântica para que mecanismos de busca compreendam o site.",
    fit: "Projetos que precisam começar com uma estrutura organizada para presença no Google.",
    includes:
      "Metadados, headings, descrições, estrutura semântica, indexação e otimização inicial.",
    how: "Aplicamos boas práticas técnicas sem prometer posições específicas nos resultados de busca.",
  },
];

const quoteTypes = [
  {
    name: "Site institucional",
    description:
      "Para apresentar sua empresa, serviços, diferenciais e formas de contato em um espaço profissional e completo.",
  },
  {
    name: "Landing page",
    description:
      "Uma página focada em uma ação específica, como gerar contatos, apresentar uma oferta ou divulgar um produto ou serviço.",
  },
  {
    name: "Manutenção / melhorias",
    description:
      "Para quem já possui um site e precisa de ajustes, novas seções, atualizações ou melhorias na experiência.",
  },
  {
    name: "Ainda não sei",
    description:
      "Sem problema. Conte o que você precisa e a Umbra ajuda a identificar a solução mais adequada.",
  },
];

const quoteGoals = [
  "Apresentar minha empresa",
  "Conseguir mais contatos ou orçamentos",
  "Divulgar um produto ou serviço",
  "Melhorar minha presença digital",
  "Modernizar um site existente",
  "Outro objetivo",
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const [mode, setMode] = useState(0);
  const [service, setService] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const [ready] = useState(true);

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteStep, setQuoteStep] = useState(0);
  const [quoteType, setQuoteType] = useState("");
  const [quoteGoal, setQuoteGoal] = useState("");
  const [quoteContext, setQuoteContext] = useState("");

  const openQuote = () => {
    setQuoteStep(0);
    setQuoteType("");
    setQuoteGoal("");
    setQuoteContext("");
    setQuoteOpen(true);
  };

  const closeQuote = () => {
    setQuoteOpen(false);
  };

  const openDirectWhatsApp = () => {
    window.open(WA, "_blank", "noopener,noreferrer");
  };

  const sendQuoteToWhatsApp = () => {
    const message = [
      "Olá! Conheci a Umbra pelo site e gostaria de conversar sobre um projeto.",
      "",
      `Tipo de projeto: ${quoteType}`,
      `Objetivo principal: ${quoteGoal}`,
      quoteContext.trim()
        ? `Sobre o projeto: ${quoteContext.trim()}`
        : "Sobre o projeto: Prefiro explicar durante a conversa.",
    ].join("\n");

    const url = `https://wa.me/5515988311292?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");

    closeQuote();
  };

  useEffect(() => {

    let headerState = false;

    const onScroll = () => {
      const next = scrollY > 40;

      if (next !== headerState) {
        headerState = next;
        setScrolled(next);
      }
    };

    onScroll();

    addEventListener("scroll", onScroll, { passive: true });

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("in")
        ),
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".reveal,.reveal-side")
      .forEach((el) => reveal.observe(el));

    const motion = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.target.classList.toggle(
            "motion-active",
            entry.isIntersecting
          )
        ),
      { rootMargin: "10% 0px", threshold: 0 }
    );

    document
      .querySelectorAll(".hero,.lab,.process,.finalCta")
      .forEach((el) => motion.observe(el));

    const sections = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && setActive(entry.target.id)
        ),
      { rootMargin: "-40% 0px -52%", threshold: 0 }
    );

    document
      .querySelectorAll("main>section[id]")
      .forEach((el) => sections.observe(el));

    return () => {
      removeEventListener("scroll", onScroll);
      reveal.disconnect();
      motion.disconnect();
      sections.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!quoteOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeQuote();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [quoteOpen]);

  const faqs = [
    [
      "Quanto custa criar um site?",
      "O investimento depende do tamanho, das funcionalidades e das necessidades de cada projeto. Conte sua ideia para receber uma proposta personalizada.",
    ],
    [
      "Quanto tempo leva para ficar pronto?",
      "O prazo varia conforme o escopo e a complexidade. Depois do briefing, apresentamos um cronograma claro para as etapas do projeto.",
    ],
    [
      "O site funciona no celular?",
      "Sim. Todos os projetos são desenvolvidos para oferecer uma boa experiência em celulares, tablets e computadores.",
    ],
    [
      "Vocês cuidam do domínio e da hospedagem?",
      "Sim. Podemos orientar e configurar domínio e hospedagem. Os acessos são entregues e o domínio permanece pertencendo ao cliente.",
    ],
    [
      "Meu site aparecerá no Google?",
      "Os projetos podem receber uma estrutura básica de SEO. O posicionamento também depende de conteúdo, concorrência e autoridade; por isso não prometemos posições específicas.",
    ],
    [
      "Posso atualizar o site depois?",
      "Sim. A Umbra pode realizar manutenções, atualizações e evoluções futuras conforme as necessidades do negócio.",
    ],
  ];

  const labModes = [
    {
      n: "01",
      name: "DESIGN.",
      copy: "Identidade, hierarquia e experiência trabalhando juntas para transformar informação em uma interface clara e memorável.",
      icon: "✦",
    },
    {
      n: "02",
      name: "TECNOLOGIA.",
      copy: "Desenvolvimento moderno, responsivo e otimizado para transformar o design em uma experiência rápida e confiável.",
      icon: "⌬",
    },
    {
      n: "03",
      name: "MOVIMENTO.",
      copy: "Animações e interações usadas com propósito para orientar, comunicar e dar personalidade à experiência.",
      icon: "↗",
    },
  ];

  const nav = [
    ["Início", "inicio"],
    ["Projetos", "projetos"],
    ["Serviços", "servicos"],
    ["Processo", "processo"],
    ["Sobre", "sobre"],
    ["Contato", "contato"],
  ];

  return (
    <main className={quoteOpen ? "siteReady quote-open" : "siteReady"}>
      <div className="siteIntro" aria-hidden="true">
        <div className="introEclipse" />
        <span>UMBRA</span>
      </div>
      <header className={scrolled ? "scrolled" : ""}>
        <Logo />

        <nav
          className={menu ? "open" : ""}
          aria-label="Navegação principal"
        >
          {nav.map(([label, id]) => (
            <a
              className={active === id ? "active" : ""}
              onClick={() => setMenu(false)}
              href={`#${id}`}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          className="headerCta"
          href="#orcamento"
          onClick={(event) => {
            event.preventDefault();
            openQuote();
          }}
        >
          Solicitar orçamento <Arrow />
        </a>

        <button
          className={`menuBtn ${menu ? "open" : ""}`}
          onClick={() => setMenu(!menu)}
          aria-label={menu ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menu}
        >
          <span />
          <span />
        </button>
      </header>

      <section id="inicio" className="hero">
        <div className="heroGrid" />
        <div className="noise" />

        <div className="heroCopy">
          <div className="eyebrow heroReveal r1">
            <i /> Design · Tecnologia · Experiência
          </div>

          <h1>
            <span className="maskLine">
              <b>IDEIAS GANHAM</b>
            </span>
            <br />
            <span className="maskLine">
              <b>
                <em>FORMA DIGITAL.</em>
              </b>
            </span>
          </h1>

          <p className="heroReveal r3">
            Sites profissionais, rápidos e personalizados para transformar sua
            presença digital em novas oportunidades para o seu negócio.
          </p>

          <div className="actions heroReveal r4">
            <a
              className="btn primary"
              href="#orcamento"
              onClick={(event) => {
                event.preventDefault();
                openQuote();
              }}
            >
              Solicitar orçamento <Arrow />
            </a>

            <a className="btn ghost" href="#projetos">
              Ver projetos <span>↓</span>
            </a>
          </div>
        </div>

        <div className="eclipseWrap" aria-hidden="true">
          <div className="orbit o1" />
          <div className="orbit o2" />
          <div className="corona" />
          <div className="eclipse">
            <div className="flare" />
          </div>
          <span className="axis a1">08°</span>
          <span className="axis a2">UMBRA / 01</span>
        </div>

        <div className="scrollCue" aria-hidden="true">
          <span>Role para explorar</span>
          <i />
        </div>
      </section>

      <section
        className="benefits shell reveal"
        aria-label="Diferenciais"
      >
        {[
          [
            "01",
            "Design estratégico",
            "Visual pensado para comunicar, posicionar e converter.",
          ],
          [
            "02",
            "Tecnologia moderna",
            "Sites rápidos, seguros e construídos com tecnologias atuais.",
          ],
          [
            "03",
            "100% responsivo",
            "Experiência otimizada para celular, tablet e computador.",
          ],
          [
            "04",
            "Foco em objetivos",
            "Cada decisão existe para apoiar o propósito do seu projeto.",
          ],
        ].map((item) => (
          <article key={item[0]}>
            <span>{item[0]}</span>

            <div className="benefitIcon" aria-hidden="true">
              {item[0] === "01"
                ? "◫"
                : item[0] === "02"
                ? "⌘"
                : item[0] === "03"
                ? "▯"
                : "↗"}
            </div>

            <h2>{item[1]}</h2>
            <p>{item[2]}</p>
          </article>
        ))}
      </section>

      <section id="projetos" className="section shell projects">
        <div className="sectionHead reveal">
          <div>
            <div className="eyebrow">
              <i /> 01 — Projetos em destaque
            </div>

            <h2>
              IDENTIDADES DIFERENTES.
              <br />
              <em>EXPERIÊNCIAS ÚNICAS.</em>
            </h2>
          </div>

          <p>
            Projetos desenvolvidos para explorar soluções, linguagens e necessidades distintas — entre trabalhos reais e experiências conceituais.
          </p>
        </div>

        <div className="projectList">
          {projects.map((project, index) => (
            <article
              className={`project ${index % 2 ? "reverse" : ""} reveal`}
              key={project.name}
            >
              <a
                className="projectMedia"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar projeto ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width={index ? 1189 : 922}
                  height={index ? 771 : 813}
                  loading="lazy"
                  decoding="async"
                />

                <span>
                  ABRIR PROJETO <Arrow />
                </span>
              </a>

              <div className="projectInfo">
          <span className="projectIndex">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>

          <div>
            <span className="projectType">
              {project.type} <i /> {project.concept}
            </span>

            <h3>{project.name}</h3>
            <p>{project.note}</p>

            <a
              className="textLink"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              VISITAR SITE <Arrow />
            </a>
          </div>
        </div>
            </article>
          ))}
        </div>

        <div className="sectionCta reveal">
          <p>
            Do institucional ao experimental, cada projeto recebe uma direção
            própria.
          </p>

          <a
            className="btn ghost"
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversar sobre meu projeto <Arrow />
          </a>
        </div>
      </section>

      <section className="section valueSection">
        <div className="shell">
          <div className="valueIntro reveal-side">
            <div className="eyebrow">
              <i /> Presença digital
            </div>

            <h2>
              SEU NEGÓCIO JÁ FUNCIONA.
              <br />
              <em>SEU SITE PRECISA ACOMPANHAR.</em>
            </h2>

            <p>
              Uma presença digital profissional não serve apenas para mostrar
              quem você é. Ela organiza informações, fortalece sua marca e cria
              um caminho claro entre quem conhece sua empresa e quem decide
              entrar em contato.
            </p>
          </div>

          <div className="comparison reveal">
            {[
              ["Informações espalhadas", "Tudo em um só lugar"],
              [
                "Dependência apenas das redes sociais",
                "Um canal próprio para sua empresa",
              ],
              [
                "Dúvidas repetidas no atendimento",
                "Informações disponíveis a qualquer momento",
              ],
              [
                "Apresentação improvisada",
                "Uma presença coerente com sua marca",
              ],
              [
                "Contato sem direção",
                "WhatsApp e orçamento a poucos cliques",
              ],
            ].map((row, i) => (
              <div className="compareRow" key={row[0]}>
                <span className="compareNum">0{i + 1}</span>
                <p>{row[0]}</p>
                <i aria-hidden="true">→</i>
                <strong>{row[1]}</strong>
              </div>
            ))}
          </div>

          <div className="socialTogether reveal">
            <div className="socialDiagram" aria-hidden="true">
              <span>REDES</span>
              <i>+</i>
              <span>SITE</span>
              <b>UMA PRESENÇA COMPLETA</b>
            </div>

            <div>
              <h3>
                NÃO É SITE OU REDE SOCIAL.
                <br />
                <em>É UMA PRESENÇA DIGITAL COMPLETA.</em>
              </h3>

              <p>
                Um site não precisa substituir suas redes. Eles podem trabalhar
                juntos: as redes ajudam pessoas a descobrirem e acompanharem sua
                marca; o site oferece um espaço próprio para conhecer sua
                empresa, seus serviços e entrar em contato.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="section shell servicesV3">
        <div className="sectionHead reveal">
          <div>
            <div className="eyebrow">
              <i /> 02 — Serviços
            </div>

            <h2>
              DO PRIMEIRO PIXEL
              <br />À <em>PUBLICAÇÃO.</em>
            </h2>
          </div>

          <p>
            Entenda qual solução faz sentido e o que pode fazer parte da
            entrega.
          </p>
        </div>

        <div className="serviceExplorer reveal">
          <div
            className="serviceTabs"
            role="tablist"
            aria-label="Serviços da Umbra"
          >
            {serviceData.map((item, i) => (
              <button
                role="tab"
                aria-selected={service === i}
                className={service === i ? "active" : ""}
                onClick={() => setService(i)}
                key={item.name}
              >
                <span>0{i + 1}</span>
                {item.name}
              </button>
            ))}
          </div>

          <div className="servicePanel" role="tabpanel">
            <span className="panelLabel">
              SERVIÇO / 0{service + 1}
            </span>

            <h3>{serviceData[service].name}</h3>
            <p className="serviceLead">{serviceData[service].summary}</p>

            <div className="serviceDetails">
              <div>
                <span>PARA QUEM FAZ SENTIDO</span>
                <p>{serviceData[service].fit}</p>
              </div>

              <div>
                <span>O QUE PODE INCLUIR</span>
                <p>{serviceData[service].includes}</p>
              </div>

              <div>
                <span>COMO FUNCIONA</span>
                <p>{serviceData[service].how}</p>
              </div>
            </div>

            <a
              className="textLink"
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
            >
              FALAR SOBRE ESTE SERVIÇO <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section whyUmbra">
        <div className="shell">
          <div className="sectionHead reveal">
            <div>
              <div className="eyebrow">
                <i /> Por que Umbra
              </div>

              <h2>
                MAIS QUE UM SITE.
                <br />
                <em>UMA PRESENÇA PENSADA PARA VOCÊ.</em>
              </h2>
            </div>

            <p>
              Clareza na experiência, na entrega e na relação durante todo o
              projeto.
            </p>
          </div>

          <div className="trustGrid reveal">
            {[
              [
                "01",
                "Feito para sua marca",
                "Design desenvolvido conforme a identidade, as necessidades e os objetivos do projeto — sem aparência genérica de template.",
              ],
              [
                "02",
                "Pensado para quem usa",
                "Hierarquia, navegação, responsividade e caminhos claros para informações e ações importantes.",
              ],
              [
                "03",
                "Tecnologia com propósito",
                "Performance, movimento e recursos visuais usados para melhorar a experiência, não apenas chamar atenção.",
              ],
              [
                "04",
                "Processo transparente",
                "Escopo, etapas, aprovações, prazos, custos e responsabilidades definidos com clareza.",
              ],
            ].map((item) => (
              <article key={item[0]}>
                <span>{item[0]}</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </article>
            ))}
          </div>

          <div className="deliverables reveal">
            <div>
              <span className="panelLabel">UMA ENTREGA CONCRETA</span>
              <h3>O que seu projeto pode incluir</h3>
              <p>
                A composição final depende do escopo, mas você sempre sabe o que
                está sendo planejado e entregue.
              </p>
            </div>

            <ul>
              {[
                "Design personalizado",
                "Desktop e mobile",
                "Integração com WhatsApp",
                "Formulário de contato",
                "Domínio e hospedagem",
                "SEO básico",
                "Publicação",
                "Suporte inicial",
                "Orientação de uso",
              ].map((item) => (
                <li key={item}>
                  <i>✓</i>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="lab section">
        <div className="labIntro shell reveal-side">
          <div>
            <div className="eyebrow">
              <i /> Umbra Lab / Experiência com propósito
            </div>

            <h2>
              DESIGN, TECNOLOGIA
              <br />E MOVIMENTO.
            </h2>
          </div>

          <p>
            Três disciplinas trabalhando juntas. A demonstração apoia a
            mensagem — não compete com ela.
          </p>
        </div>

        <div className="labStage shell reveal">
          <div className="modeList">
            {labModes.map((item, i) => (
              <button
                aria-pressed={mode === i}
                className={mode === i ? "active" : ""}
                onClick={() => setMode(i)}
                key={item.name}
              >
                <span>{item.n}</span>
                {item.name}
              </button>
            ))}
          </div>

          <div className="modeContent">
            <span>{labModes[mode].n} / 03</span>
            <p>{labModes[mode].copy}</p>
          </div>

          <div className={`kinetic k${mode}`} aria-hidden="true">
            <div className="kineticGrid" />

            <div className="designBits">
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="techNodes">
              {Array.from({ length: 6 }, (_, i) => (
                <i key={i} />
              ))}
            </div>

            <div className="motionWaves">
              <i />
              <i />
              <i />
            </div>

            <div className="core">
              <span>{labModes[mode].icon}</span>
            </div>

            <div className="ring r1" />
            <div className="ring r2" />
          </div>
        </div>
      </section>

      <section id="processo" className="section shell process">
        <div className="sectionHead reveal-side">
          <div>
            <div className="eyebrow">
              <i /> 03 — Processo
            </div>

            <h2>
              CLAREZA EM
              <br />
              <em>CADA ETAPA.</em>
            </h2>
          </div>

          <p>
            Um processo objetivo, colaborativo e transparente — da primeira
            conversa ao site no ar.
          </p>
        </div>

        <div className="processTrack reveal">
          <div className="processBeam" />

          {[
            [
              "01",
              "Briefing",
              "Entendemos o negócio, os objetivos e as necessidades do projeto.",
            ],
            [
              "02",
              "Estratégia & Design",
              "Planejamos a estrutura e desenvolvemos a experiência visual.",
            ],
            [
              "03",
              "Desenvolvimento",
              "Construímos o site, sua responsividade e suas funcionalidades.",
            ],
            [
              "04",
              "Publicação",
              "Revisamos, configuramos e colocamos o novo site no ar.",
            ],
          ].map((item, i) => (
            <article key={item[0]}>
              <div className="stepTop">
                <span>{item[0]}</span>
                <i>{i === 3 ? "●" : "○"}</i>
              </div>

              <ProcessVisual step={i} />

              <div className="stepCopy">
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="processPromise reveal">
          <div>
            <span className="panelLabel">DO INÍCIO À ENTREGA</span>
            <h3>UM PROCESSO CLARO.</h3>
          </div>

          <ul>
            {[
              "Orçamento e escopo definidos",
              "Contrato eletrônico",
              "Cronograma definido",
              "Aprovação do projeto",
              "Revisões combinadas",
              "Publicação acompanhada",
              "Entrega dos acessos",
              "Suporte inicial",
            ].map((item) => (
              <li key={item}>
                <i />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sobre" className="section shell about reveal">
        <div className="aboutOrb">
          <Mark />
          <span>FORMA / FUNÇÃO</span>
        </div>

        <div className="aboutCopy">
          <div className="eyebrow">
            <i /> 04 — Sobre a Umbra
          </div>

          <h2>
            Criamos experiências digitais que dão forma a{" "}
            <em>boas ideias.</em>
          </h2>

          <p>
            A Umbra une design, tecnologia e estratégia para desenvolver sites
            modernos, funcionais e pensados para objetivos reais — com clareza,
            identidade e uma experiência bem construída.
          </p>

          <a
            className="textLink"
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            CONVERSE COM A UMBRA <Arrow />
          </a>
        </div>
      </section>

      <section id="faq" className="section shell faq">
        <div className="faqTitle reveal">
          <div className="eyebrow">
            <i /> 05 — FAQ
          </div>

          <h2>
            PERGUNTAS
            <br />
            <em>FREQUENTES.</em>
          </h2>

          <p>Ainda tem alguma dúvida?</p>

          <a
            className="textLink"
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            FALE COM A GENTE <Arrow />
          </a>
        </div>

        <div className="accordion reveal">
          {faqs.map((item, i) => (
            <article
              className={faq === i ? "open" : ""}
              key={item[0]}
            >
              <button
                onClick={() => setFaq(faq === i ? null : i)}
                aria-expanded={faq === i}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{item[0]}</b>
                <i>{faq === i ? "−" : "+"}</i>
              </button>

              <div className="answer">
                <p>{item[1]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contato" className="finalCta">
        <div className="finalLines" />

        <div className="finalOrb" aria-hidden="true">
          <div className="eclipse">
            <div className="flare" />
          </div>
        </div>

        <div className="finalCopy reveal">
          <div className="eyebrow">
            <i /> Seu próximo projeto começa aqui
          </div>

          <h2>
            PRONTO PARA TIRAR
            <br />
            SUA IDEIA <em>DO PAPEL?</em>
          </h2>

          <p>
            Conte sobre seu negócio e o que você deseja construir. A primeira
            conversa é o começo para transformar a ideia em uma presença digital
            profissional.
          </p>

          <a
            className="btn primary"
            href="#orcamento"
            onClick={(event) => {
              event.preventDefault();
              openQuote();
            }}
          >
            Solicitar orçamento <Arrow />
          </a>
        </div>
      </section>

      <footer className="shell">
        <div className="footerTop">
          <Logo />

          <p>
            Sites profissionais que unem design, tecnologia, performance e
            estratégia.
          </p>

          <a className="backTop" href="#inicio">
            VOLTAR AO TOPO ↑
          </a>
        </div>

        <div className="footerGrid">
          <div>
            <span>NAVEGAÇÃO</span>
            <a href="#projetos">Projetos</a>
            <a href="#servicos">Serviços</a>
            <a href="#processo">Processo</a>
            <a href="#sobre">Sobre</a>
            <a href="#faq">FAQ</a>
          </div>

          <div>
            <span>SERVIÇOS</span>
            <a href="#servicos">Sites Institucionais</a>
            <a href="#servicos">Landing Pages</a>
            <a href="#servicos">Manutenção</a>
            <a href="#servicos">Hospedagem & Domínio</a>
            <a href="#servicos">SEO Básico</a>
          </div>

          <div>
            <span>CONTATO</span>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
            >
              +55 15 98831-1292 ↗
            </a>

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
            >
              @umbra_digitalstudio ↗
            </a>
          </div>
        </div>

        <div className="footerBottom">
          <span>© 2026 UMBRA DIGITAL STUDIO</span>
          <span>DESIGN · TECNOLOGIA · PERFORMANCE</span>
        </div>
      </footer>

      <a
        className="whatsappFloat"
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com a Umbra pelo WhatsApp"
      >
        <WhatsAppIcon />
        <span>FALAR COM A UMBRA</span>
      </a>

      {quoteOpen && (
        <div
          className="quoteOverlay"
          role="presentation"
          onMouseDown={closeQuote}
        >
          <div
            id="orcamento"
            className="quoteModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="quoteClose"
              type="button"
              onClick={closeQuote}
              aria-label="Fechar orçamento"
            >
              ×
            </button>

            <div className="quoteTop">
              <span>UMBRA / NOVO PROJETO</span>

              {quoteStep > 0 && (
                <div className="quoteProgress">
                  <i className={quoteStep >= 1 ? "active" : ""} />
                  <i className={quoteStep >= 2 ? "active" : ""} />
                  <i className={quoteStep >= 3 ? "active" : ""} />
                </div>
              )}
            </div>

            {quoteStep === 0 && (
              <div className="quoteScreen">
                <span className="quoteEyebrow">
                  SEU PRÓXIMO PROJETO COMEÇA AQUI
                </span>

                <h2 id="quote-title">
                  VAMOS COMEÇAR
                  <br />
                  <em>SEU PROJETO.</em>
                </h2>

                <p>
                  Responda algumas perguntas rápidas para chegarmos ao WhatsApp
                  com uma ideia melhor do que você precisa — ou fale diretamente
                  com a Umbra.
                </p>

                <div className="quoteStartActions">
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => setQuoteStep(1)}
                  >
                    RESPONDER ALGUMAS PERGUNTAS <Arrow />
                  </button>

                  <button
                    type="button"
                    className="quoteDirect"
                    onClick={openDirectWhatsApp}
                  >
                    PREFIRO CONVERSAR DIRETO NO WHATSAPP <Arrow />
                  </button>
                </div>
              </div>
            )}

            {quoteStep === 1 && (
              <div className="quoteScreen">
                <span className="quoteEyebrow">
                  01 — PROJETO
                </span>

                <h2>
                  O QUE VOCÊ
                  <br />
                  <em>PRECISA?</em>
                </h2>

                <p>
                  Escolha a opção que mais se aproxima do seu projeto. Se ainda
                  não souber, sem problema.
                </p>

                <div className="quoteOptions quoteTypeOptions">
                  {quoteTypes.map((item, index) => (
                    <button
                      type="button"
                      key={item.name}
                      className={
                        quoteType === item.name
                          ? "quoteOption selected"
                          : "quoteOption"
                      }
                      onClick={() => setQuoteType(item.name)}
                    >
                      <span>0{index + 1}</span>

                      <div>
                        <strong>{item.name}</strong>
                        <p>{item.description}</p>
                      </div>

                      <i aria-hidden="true">
                        {quoteType === item.name ? "●" : "○"}
                      </i>
                    </button>
                  ))}
                </div>

                <div className="quoteNavigation">
                  <button
                    type="button"
                    className="quoteBack"
                    onClick={() => setQuoteStep(0)}
                  >
                    ← VOLTAR
                  </button>

                  <button
                    type="button"
                    className="btn primary"
                    disabled={!quoteType}
                    onClick={() => setQuoteStep(2)}
                  >
                    CONTINUAR <Arrow />
                  </button>
                </div>

                <button
                  type="button"
                  className="quoteSkip"
                  onClick={openDirectWhatsApp}
                >
                  PULAR E CONVERSAR NO WHATSAPP ↗
                </button>
              </div>
            )}

            {quoteStep === 2 && (
              <div className="quoteScreen">
                <span className="quoteEyebrow">
                  02 — OBJETIVO
                </span>

                <h2>
                  QUAL É O PRINCIPAL
                  <br />
                  <em>OBJETIVO?</em>
                </h2>

                <p>
                  Isso ajuda a entender qual direção o projeto deve seguir.
                </p>

                <div className="quoteOptions quoteGoalOptions">
                  {quoteGoals.map((goal, index) => (
                    <button
                      type="button"
                      key={goal}
                      className={
                        quoteGoal === goal
                          ? "quoteGoal selected"
                          : "quoteGoal"
                      }
                      onClick={() => setQuoteGoal(goal)}
                    >
                      <span>0{index + 1}</span>
                      <strong>{goal}</strong>

                      <i aria-hidden="true">
                        {quoteGoal === goal ? "●" : "○"}
                      </i>
                    </button>
                  ))}
                </div>

                <div className="quoteNavigation">
                  <button
                    type="button"
                    className="quoteBack"
                    onClick={() => setQuoteStep(1)}
                  >
                    ← VOLTAR
                  </button>

                  <button
                    type="button"
                    className="btn primary"
                    disabled={!quoteGoal}
                    onClick={() => setQuoteStep(3)}
                  >
                    CONTINUAR <Arrow />
                  </button>
                </div>

                <button
                  type="button"
                  className="quoteSkip"
                  onClick={openDirectWhatsApp}
                >
                  PULAR E CONVERSAR NO WHATSAPP ↗
                </button>
              </div>
            )}

            {quoteStep === 3 && (
              <div className="quoteScreen">
                <span className="quoteEyebrow">
                  03 — CONTEXTO
                </span>

                <h2>
                  CONTE UM POUCO
                  <br />
                  <em>SOBRE O PROJETO.</em>
                </h2>

                <p>
                  Esse campo é opcional. Uma frase já ajuda a tornar nossa
                  primeira conversa mais objetiva.
                </p>

                <textarea
                  className="quoteTextarea"
                  value={quoteContext}
                  onChange={(event) =>
                    setQuoteContext(event.target.value)
                  }
                  maxLength={600}
                  placeholder="Ex.: Tenho uma clínica e quero apresentar os serviços, facilitar o contato e transmitir uma imagem mais profissional."
                />

                <div className="quoteTextareaInfo">
                  <span>OPCIONAL</span>
                  <span>{quoteContext.length} / 600</span>
                </div>

                <div className="quoteSummary">
                  <div>
                    <span>TIPO DE PROJETO</span>
                    <strong>{quoteType}</strong>
                  </div>

                  <div>
                    <span>OBJETIVO</span>
                    <strong>{quoteGoal}</strong>
                  </div>
                </div>

                <div className="quoteNavigation">
                  <button
                    type="button"
                    className="quoteBack"
                    onClick={() => setQuoteStep(2)}
                  >
                    ← VOLTAR
                  </button>

                  <button
                    type="button"
                    className="btn primary"
                    onClick={sendQuoteToWhatsApp}
                  >
                    CONTINUAR NO WHATSAPP <Arrow />
                  </button>
                </div>

                <button
                  type="button"
                  className="quoteSkip"
                  onClick={openDirectWhatsApp}
                >
                  PREFIRO EXPLICAR TUDO NO WHATSAPP ↗
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}