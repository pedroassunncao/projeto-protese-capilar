"use client";

import Image from "next/image";
import { useState } from "react";

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

function createWhatsappUrl(message: string) {
  return whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : "#contato";
}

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

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const appointmentUrl = createWhatsappUrl("Olá! Gostaria de agendar uma avaliação.");
  const informationUrl = createWhatsappUrl("Olá! Gostaria de saber mais sobre prótese capilar.");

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
          Agendar avaliação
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
        <div className="heroContent">
          <div className="heroCopy">
            <p className="eyebrow">PRÓTESE CAPILAR PERSONALIZADA</p>
            <h1>
              Aparência natural,
              <span>decisão informada.</span>
            </h1>
            <p className="heroText">
              Avaliação individual, escolha de textura e densidade e orientação clara sobre aplicação e manutenção.
            </p>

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
            <Image
              src="/images/hero-protese.png"
              alt="Retrato ilustrativo usado na demonstração da landing page"
              className="heroPhoto"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 44vw"
            />
            <small className="imageDisclaimer">Imagem ilustrativa gerada para esta demonstração</small>
          </div>
        </div>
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
