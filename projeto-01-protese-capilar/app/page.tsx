"use client";

import { useEffect, useState } from "react";

const WHATSAPP = "5500000000000";

const slides = [
  {
    kicker: "PRÓTESE CAPILAR PREMIUM",
    titleA: "Recupere sua",
    titleB: "autoestima",
    titleC: "com naturalidade",
    text: "Soluções capilares personalizadas, acabamento natural e atendimento pensado para devolver confiança em cada detalhe.",
  },
  {
    kicker: "RESULTADO NATURAL",
    titleA: "Visual leve.",
    titleB: "Acabamento",
    titleC: "imperceptível.",
    text: "Planejamento individual, escolha cuidadosa de textura, densidade e cor para um resultado coerente com o seu estilo.",
  },
  {
    kicker: "CONFORTO NO DIA A DIA",
    titleA: "Liberdade para",
    titleB: "viver sua",
    titleC: "rotina.",
    text: "Uma experiência pensada para oferecer segurança, praticidade e conforto no trabalho, lazer e momentos importantes.",
  },
  {
    kicker: "ATENDIMENTO PERSONALIZADO",
    titleA: "Cada história",
    titleB: "merece um",
    titleC: "projeto único.",
    text: "Da avaliação inicial à manutenção, você recebe orientação clara e acompanhamento em todas as etapas.",
  },
];

const faq = [
  {
    q: "A prótese capilar fica natural?",
    a: "O objetivo do procedimento é alcançar um resultado visual natural por meio da combinação de cor, textura, densidade e acabamento adequados ao perfil de cada pessoa.",
  },
  {
    q: "Como funciona a avaliação?",
    a: "A avaliação serve para entender seus objetivos, rotina e características capilares. A partir disso, é possível definir a solução mais adequada para o caso.",
  },
  {
    q: "Precisa de manutenção?",
    a: "Sim. A frequência depende do método utilizado, rotina, cuidados e características individuais. O ideal é definir um cronograma durante o atendimento.",
  },
  {
    q: "Posso praticar atividades normalmente?",
    a: "A proposta é permitir uma rotina ativa. Os cuidados específicos variam conforme o sistema escolhido e devem ser explicados durante a avaliação.",
  },
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return <span aria-hidden="true">{direction === "left" ? "←" : "→"}</span>;
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const current = slides[slide];

  function next() {
    setSlide((currentSlide) => (currentSlide + 1) % slides.length);
  }

  function previous() {
    setSlide((currentSlide) =>
      currentSlide === 0 ? slides.length - 1 : currentSlide - 1
    );
  }

  return (
    <main>
      <header className="header">
        <a href="#inicio" className="brand" aria-label="Voltar ao início">
          <span className="brandMark">P</span>
          <span>
            <strong>Pamela Dantas</strong>
            <small>PRÓTESE CAPILAR</small>
          </span>
        </a>

        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#solucoes" onClick={() => setMenuOpen(false)}>Soluções</a>
          <a href="#resultados" onClick={() => setMenuOpen(false)}>Resultados</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>

        <a
          className="headerCta"
          href={`https://wa.me/${WHATSAPP}?text=Olá! Gostaria de agendar uma avaliação.`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar avaliação
        </a>

        <button
          type="button"
          className="menuButton"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="heroGlow" />
        <div className="heroNoise" />

        <button className="slideArrow left" onClick={previous} aria-label="Slide anterior">
          <Arrow direction="left" />
        </button>

        <div className="heroContent" key={slide}>
          <div className="heroCopy">
            <p className="eyebrow">{current.kicker}</p>
            <h1>
              {current.titleA}
              <span>{current.titleB}</span>
              {current.titleC}
            </h1>
            <p className="heroText">{current.text}</p>

            <div className="heroActions">
              <a
                className="primaryButton"
                href={`https://wa.me/${WHATSAPP}?text=Olá! Gostaria de agendar uma avaliação.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>◉</span>
                Agende pelo WhatsApp
              </a>
              <a className="secondaryButton" href="#sobre">
                Saiba mais <Arrow />
              </a>
            </div>
          </div>

          <div className="heroVisual">
            <div className="portraitHalo" />
            <img
              src="/images/hero-protese.png"
              alt="Modelo demonstrando resultado capilar com aparência natural"
              className="heroPhoto"
            />
            <div className="glassCard">
              <small>RESULTADO</small>
              <strong>Naturalidade em cada detalhe.</strong>
            </div>
          </div>
        </div>

        <button className="slideArrow right" onClick={next} aria-label="Próximo slide">
          <Arrow />
        </button>

        <div className="slideControls">
          <span>{String(slide + 1).padStart(2, "0")}</span>
          <div className="dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={slide === index ? "active" : ""}
                aria-label={`Ir para slide ${index + 1}`}
                onClick={() => setSlide(index)}
              />
            ))}
          </div>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
      </section>

      <section className="trustStrip">
        <div><strong>01</strong><span>Atendimento individual</span></div>
        <div><strong>02</strong><span>Acabamento natural</span></div>
        <div><strong>03</strong><span>Projeto personalizado</span></div>
        <div><strong>04</strong><span>Acompanhamento</span></div>
      </section>

      <section className="section about" id="sobre">
        <p className="sectionLabel">01 / SOBRE</p>
        <div className="aboutGrid">
          <div>
            <p className="eyebrow">NATURALIDADE, TÉCNICA E CUIDADO</p>
            <h2>Mais do que cabelo. <span>Confiança de volta.</span></h2>
          </div>
          <div className="bodyCopy">
            <p>
              Cada atendimento começa entendendo quem você é, o resultado que procura e como deseja se sentir.
              A proposta é combinar estética, conforto e praticidade em uma solução personalizada.
            </p>
            <p>
              Todo o processo é pensado para ser discreto, acolhedor e objetivo — sem promessas irreais, com
              orientação clara sobre possibilidades e manutenção.
            </p>
          </div>
        </div>
      </section>

      <section className="section solutions" id="solucoes">
        <div className="sectionHeading">
          <div>
            <p className="sectionLabel">02 / SOLUÇÕES</p>
            <h2>Um processo pensado <span>nos detalhes.</span></h2>
          </div>
          <p>Da avaliação inicial ao cuidado contínuo, cada etapa tem um propósito.</p>
        </div>

        <div className="serviceGrid">
          <article>
            <span>01</span>
            <h3>Avaliação</h3>
            <p>Entendimento do perfil, objetivo, rotina e resultado esperado.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Personalização</h3>
            <p>Definição de densidade, textura, cor e acabamento compatíveis com você.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Aplicação</h3>
            <p>Procedimento cuidadoso com foco em conforto, segurança e naturalidade.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Manutenção</h3>
            <p>Orientação para preservar aparência, durabilidade e bem-estar no dia a dia.</p>
          </article>
        </div>
      </section>

      <section className="section results" id="resultados">
        <p className="sectionLabel">03 / RESULTADOS</p>
        <div className="resultsIntro">
          <h2>Naturalidade que <span>não precisa explicar.</span></h2>
          <p>
            Um resultado convincente depende de proporção, acabamento e coerência com o rosto e estilo de cada pessoa.
          </p>
        </div>

        <div className="resultGallery">
          <div className="resultCard resultOne">
            <span>ANTES</span>
            <img
              src="/images/antes.png"
              alt="Exemplo demonstrativo antes da solução capilar"
              className="resultPhoto"
            />
          </div>
          <div className="resultCard resultTwo">
            <span>DEPOIS</span>
            <img
              src="/images/depois.png"
              alt="Exemplo demonstrativo após a solução capilar"
              className="resultPhoto"
            />
          </div>
          <div className="resultQuote">
            <span className="quoteMark">“</span>
            <p>O melhor resultado é aquele que parece simplesmente fazer parte de você.</p>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="faqIntro">
          <p className="sectionLabel">04 / FAQ</p>
          <h2>Dúvidas <span>frequentes.</span></h2>
        </div>

        <div className="faqList">
          {faq.map((item, index) => (
            <button
              key={item.q}
              className={`faqItem ${faqOpen === index ? "open" : ""}`}
              onClick={() => setFaqOpen(faqOpen === index ? null : index)}
            >
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.q}</strong>
                <i>{faqOpen === index ? "−" : "+"}</i>
              </div>
              <p>{item.a}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="finalCta">
        <p className="eyebrow">SEU PRÓXIMO PASSO</p>
        <h2>Pronto para conversar sobre <span>o seu resultado?</span></h2>
        <a
          className="primaryButton"
          href={`https://wa.me/${WHATSAPP}?text=Olá! Gostaria de agendar uma avaliação.`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar uma avaliação <Arrow />
        </a>
      </section>

      <footer>
        <a href="#inicio" className="brand footerBrand">
          <span className="brandMark">P</span>
          <span>
            <strong>Pamela Dantas</strong>
            <small>PRÓTESE CAPILAR</small>
          </span>
        </a>
        <p>Projeto demonstrativo desenvolvido para portfólio.</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>

      <a
        className="floatingWhatsapp"
        href={`https://wa.me/${WHATSAPP}?text=Olá! Gostaria de saber mais.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
      >
        ◉ <span>Fale conosco</span>
      </a>
    </main>
  );
}
