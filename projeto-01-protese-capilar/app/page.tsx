"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

function createWhatsappUrl(message: string) {
  return whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : "#contato";
}

const slides = [
  {
    kicker: "PRÓTESE CAPILAR PERSONALIZADA",
    titleA: "Uma escolha feita",
    titleB: "para o seu rosto",
    titleC: "e a sua rotina.",
    text: "A avaliação considera formato do rosto, cor, textura, densidade e os cuidados que cabem no seu dia a dia.",
  },
  {
    kicker: "COR, TEXTURA E DENSIDADE",
    titleA: "O resultado muda",
    titleB: "nos detalhes",
    titleC: "do acabamento.",
    text: "A proposta é comparar opções e explicar com clareza o que pode funcionar em cada caso, sem resultado padronizado.",
  },
  {
    kicker: "APLICAÇÃO E MANUTENÇÃO",
    titleA: "Os cuidados começam",
    titleB: "antes da aplicação",
    titleC: "da prótese.",
    text: "Método de fixação, frequência de manutenção e hábitos da rotina precisam entrar na conversa desde o início.",
  },
  {
    kicker: "ATENDIMENTO INDIVIDUAL",
    titleA: "Primeiro, entenda",
    titleB: "as possibilidades",
    titleC: "e as limitações.",
    text: "Uma boa avaliação serve para tirar dúvidas e ajudar na decisão — inclusive quando outra solução fizer mais sentido.",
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
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const appointmentUrl = createWhatsappUrl("Olá! Gostaria de agendar uma avaliação.");
  const informationUrl = createWhatsappUrl("Olá! Gostaria de saber mais sobre prótese capilar.");
  const currentSlide = slides[slide];

  useEffect(() => {
    if (carouselPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  function nextSlide() {
    setCarouselPaused(true);
    setSlide((current) => (current + 1) % slides.length);
  }

  function previousSlide() {
    setCarouselPaused(true);
    setSlide((current) => (current === 0 ? slides.length - 1 : current - 1));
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

        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Navegação principal">
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#solucoes" onClick={() => setMenuOpen(false)}>Soluções</a>
          <a href="#resultados" onClick={() => setMenuOpen(false)}>Resultados</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>

        <a
          className="headerCta"
          href={appointmentUrl}
          target={whatsappNumber ? "_blank" : undefined}
          rel={whatsappNumber ? "noopener noreferrer" : undefined}
        >
          {whatsappNumber ? "Agendar avaliação" : "Ver contato"}
        </a>

        <button
          type="button"
          className="menuButton"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="heroGlow" aria-hidden="true" />
        <div className="heroNoise" aria-hidden="true" />

        <button type="button" className="slideArrow left" onClick={previousSlide} aria-label="Apresentação anterior">
          <Arrow direction="left" />
        </button>

        <div className="heroContent" key={slide} aria-live={carouselPaused ? "polite" : "off"}>
          <div className="heroCopy">
            <p className="eyebrow">{currentSlide.kicker}</p>
            <h1>
              {currentSlide.titleA}
              <span>{currentSlide.titleB}</span>
              {currentSlide.titleC}
            </h1>
            <p className="heroText">{currentSlide.text}</p>

            <div className="heroActions">
              <a
                className="primaryButton"
                href={appointmentUrl}
                target={whatsappNumber ? "_blank" : undefined}
                rel={whatsappNumber ? "noopener noreferrer" : undefined}
              >
                {whatsappNumber ? "Agendar pelo WhatsApp" : "Ver informações de contato"}
              </a>
              <a className="secondaryButton" href="#sobre">
                Saiba mais <Arrow />
              </a>
            </div>
          </div>

          <div className="heroVisual">
            <div className="portraitHalo" aria-hidden="true" />
            <div className="portraitFrame">
              <Image
                src="/images/hero-protese.png"
                alt="Retrato ilustrativo usado na demonstração da landing page"
                className="heroPhoto"
                fill
                priority
                sizes="(max-width: 900px) 78vw, 38vw"
              />
            </div>
            <div className="glassCard">
              <small>DEMONSTRAÇÃO</small>
              <strong>Identidade visual criada para este projeto.</strong>
            </div>
            <small className="imageDisclaimer">Imagem ilustrativa gerada para esta demonstração</small>
          </div>
        </div>

        <button type="button" className="slideArrow right" onClick={nextSlide} aria-label="Próxima apresentação">
          <Arrow />
        </button>

        <div className="slideControls">
          <span>{String(slide + 1).padStart(2, "0")}</span>
          <div className="dots">
            {slides.map((item, index) => (
              <button
                type="button"
                key={item.kicker}
                className={slide === index ? "active" : ""}
                aria-label={`Abrir apresentação ${index + 1}`}
                aria-current={slide === index ? "true" : undefined}
                onClick={() => {
                  setCarouselPaused(true);
                  setSlide(index);
                }}
              />
            ))}
          </div>
          <span>{String(slides.length).padStart(2, "0")}</span>
          <button
            type="button"
            className="rotationToggle"
            onClick={() => setCarouselPaused((paused) => !paused)}
          >
            {carouselPaused ? "Reproduzir" : "Pausar"}
          </button>
        </div>
      </section>

      <section className="trustStrip" aria-label="Etapas do atendimento">
        <div><strong>01</strong><span>Avaliação individual</span></div>
        <div><strong>02</strong><span>Escolha de materiais</span></div>
        <div><strong>03</strong><span>Orientação de cuidados</span></div>
        <div><strong>04</strong><span>Manutenção planejada</span></div>
      </section>

      <section className="section about" id="sobre">
        <p className="sectionLabel">01 / SOBRE</p>
        <div className="aboutGrid">
          <div>
            <p className="eyebrow">AVALIAÇÃO, APLICAÇÃO E MANUTENÇÃO</p>
            <h2>Uma solução capilar precisa <span>fazer sentido na rotina.</span></h2>
          </div>
          <div className="bodyCopy">
            <p>
              Cada atendimento começa pela rotina, pelo resultado esperado e pelas características capilares da pessoa.
              Cor, textura, densidade e método de fixação precisam ser avaliados em conjunto.
            </p>
            <p>
              A orientação deve explicar possibilidades, limitações e cuidados de manutenção sem prometer um resultado
              idêntico para todos os casos.
            </p>
          </div>
        </div>
      </section>

      <section className="section solutions" id="solucoes">
        <div className="sectionHeading">
          <div>
            <p className="sectionLabel">02 / SOLUÇÕES</p>
            <h2>Quatro etapas, <span>sem mistério.</span></h2>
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
          <h2>Proporção e acabamento <span>mudam o resultado.</span></h2>
          <p>
            Um resultado convincente depende de proporção, acabamento e coerência com o rosto e estilo de cada pessoa.
          </p>
        </div>

        <div className="resultGallery">
          <figure className="resultCard resultOne">
            <span>ANTES</span>
            <Image
              src="/images/antes.png"
              alt="Imagem ilustrativa da situação anterior à solução capilar"
              className="resultPhoto"
              fill
              sizes="(max-width: 900px) 100vw, 34vw"
            />
          </figure>
          <figure className="resultCard resultTwo">
            <span>DEPOIS</span>
            <Image
              src="/images/depois.png"
              alt="Imagem ilustrativa do resultado após a solução capilar"
              className="resultPhoto"
              fill
              sizes="(max-width: 900px) 100vw, 34vw"
            />
          </figure>
          <div className="resultQuote">
            <strong>Imagens demonstrativas</strong>
            <p>As imagens desta seção foram geradas para o projeto e não representam um atendimento real.</p>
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
              type="button"
              key={item.q}
              className={`faqItem ${faqOpen === index ? "open" : ""}`}
              onClick={() => setFaqOpen(faqOpen === index ? null : index)}
              aria-expanded={faqOpen === index}
              aria-controls={`faq-answer-${index}`}
            >
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.q}</strong>
                <i>{faqOpen === index ? "−" : "+"}</i>
              </div>
              <p id={`faq-answer-${index}`}>{item.a}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="finalCta" id="contato">
        <p className="eyebrow">CONTATO</p>
        <h2>Tire dúvidas antes de <span>agendar uma avaliação.</span></h2>
        {!whatsappNumber && (
          <p className="demoNotice">O WhatsApp está desativado nesta demonstração. Configure o número para habilitar o contato.</p>
        )}
        {whatsappNumber ? (
          <a
            className="primaryButton"
            href={appointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agendar uma avaliação <Arrow />
          </a>
        ) : (
          <span className="primaryButton disabledContact" aria-disabled="true">
            Contato demonstrativo
          </span>
        )}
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
        href={informationUrl}
        target={whatsappNumber ? "_blank" : undefined}
        rel={whatsappNumber ? "noopener noreferrer" : undefined}
        aria-label="Falar pelo WhatsApp"
      >
        <span>{whatsappNumber ? "Fale conosco" : "Contato"}</span>
      </a>
    </main>
  );
}
