import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { links, whatsappLink, whatsappMessages } from '../data/content';
import { testimonialsData } from '../data/testimonials';
import heroImage from '../assets/images/noiva2.webp';
import galleryOne from '../assets/images/noivas2.webp';
import galleryTwo from '../assets/images/noiva3.webp';
import galleryThree from '../assets/images/noivas.webp';
import galleryFour from '../assets/images/modelomadrinha.webp';
import closingImage from '../assets/images/dayanelogo.webp';
import equipe1 from '../assets/images/equipe1.webp';
import equipe2 from '../assets/images/equipe2.webp';
import equipe3 from '../assets/images/equipe3.webp';

const pacotesLink = whatsappLink(whatsappMessages.pacotesNoiva);

const included = [
  {
    title: 'Atendimento exclusivo e personalizado',
    text: 'Um cuidado pensado para valorizar sua beleza, seu estilo e a sua essência.',
  },
  {
    title: 'Briefing de beleza',
    text: 'Consultoria de imagem e direcionamento estético para um resultado alinhado ao seu momento.',
  },
  {
    title: 'Teste de maquiagem e penteado',
    text: 'Definição do seu estilo com escolha certeira para a sua aparência no grande dia.',
  },
  {
    title: 'Técnica de alta performance',
    text: 'Pele de alta resistência para manter sua beleza impecável por mais tempo.',
  },
  {
    title: 'Cronograma estratégico',
    text: 'Planejamento para um dia tranquilo, organizado e sem imprevistos.',
  },
  {
    title: 'Organização dos atendimentos',
    text: 'Acompanhamento cuidadoso de mães, madrinhas e familiares para manter todo o processo harmonioso.',
  },
  {
    title: 'Suporte para making of, fotos e filmagens',
    text: 'Assistência para que seus registros fiquem ainda mais especiais e naturais.',
  },
  {
    title: 'Direção de beleza',
    text: 'Orientação para valorizar cada detalhe dos seus registros com elegância.',
  },
  {
    title: 'Equipe preparada',
    text: 'Excelência em cada etapa para que você viva o seu dia com leveza e confiança.',
  },
  {
    title: 'Acompanhamento profissional do início ao fim',
    text: 'Uma experiência cuidadosa e segura em cada momento da sua preparação.',
  },
  {
    title: 'Contrato, planejamento e atendimento',
    text: 'Tudo conduzido com total profissionalismo e organização para sua tranquilidade.',
  },
];

const gallery = [
  { src: galleryOne, alt: 'Noiva e madrinhas com vestidos laranja na praia', w: 1600, h: 1067 },
  { src: galleryTwo, alt: 'Noiva maquiada, de olhos fechados, ajeitando o colar', w: 1067, h: 1600 },
  { src: galleryThree, alt: 'Noiva comemorando com as madrinhas no gramado', w: 1067, h: 1600 },
  { src: galleryFour, alt: 'Dayane Galdino finalizando o penteado de uma madrinha', w: 1600, h: 1200 },
];

const team = [
  { src: equipe1, alt: 'Dayane Galdino com duas profissionais da equipe', w: 916, h: 1280 },
  { src: equipe2, alt: 'Equipe reunida em uma selfie durante um dia de noiva', w: 604, h: 640 },
  { src: equipe3, alt: 'Equipe maquiando e penteando uma noiva ao mesmo tempo', w: 1280, h: 854 },
];

const TEXT_LIMIT = 220;

function Atendimento() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState<number[]>([]);
  // Selos que não carregaram (o site do Casamentos às vezes bloqueia): mostra um selo em texto.
  const [badgeFailed, setBadgeFailed] = useState<number[]>([]);

  // Descobre qual depoimento está mais à esquerda na faixa visível.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(track.children) as HTMLElement[];
        const left = track.scrollLeft;
        let best = 0;
        cards.forEach((card, i) => {
          if (Math.abs(card.offsetLeft - track.offsetLeft - left) <
              Math.abs(cards[best].offsetLeft - track.offsetLeft - left)) best = i;
        });
        setCurrent(best);
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const total = testimonialsData.length;
    const next = (index + total) % total;
    const card = track.children[next] as HTMLElement | undefined;
    if (!card) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
  };

  const toggle = (id: number) =>
    setExpanded((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  return (
    <div className="atendimentoPage">
      <Header
        backTo="/"
        backAriaLabel="Voltar para a página inicial"
        ctaLabel="Agendar"
        ctaHref={whatsappLink(whatsappMessages.agendar)}
        showCta
      />

      <main>
        <section className="pageHero">
          <div className="pageHeroText">
            <p className="kicker">Beleza da Noiva</p>
            <h1>Experiência Dayane Galdino Beauty</h1>

            <p>
              O Dia da Noiva foi criado para noivas que desejam viver o seu grande dia com tranquilidade, segurança e a certeza de que cada detalhe da sua beleza está sendo cuidadosamente conduzido por uma especialista.
            </p>
            <p>
              Para mulheres que valorizam uma experiência exclusiva, organizada e sofisticada, onde beleza e acolhimento caminham juntos para tornar esse momento ainda mais especial.
            </p>

            <a className="button primary" href={pacotesLink} target="_blank" rel="noopener noreferrer">
              Conheça os Pacotes de Noiva
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <figure className="pageHeroPhoto">
            <img src={heroImage} alt="Noiva de véu, sorrindo, maquiada pela equipe" width={854} height={1280} fetchPriority="high" />
          </figure>
        </section>

        <section className="included">
          <div className="wrap">
            <div className="sectionHeading">
              <h2>
                Mais do que maquiagem e penteado, <em>uma experiência completa</em>
              </h2>
            </div>

            <dl className="includedList">
              {included.map((item) => (
                <div className="includedItem" key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="gallery" aria-label="Fotos de noivas e madrinhas">
          <div className="wrap galleryGrid">
            {gallery.map((image) => (
              <figure key={image.alt}>
                <img src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>

        <section className="testimonials" id="depoimentos">
          <div className="wrap">
            <div className="testimonialsHead">
              <div className="sectionHeading">
                <h2>
                  O que dizem sobre <em>o nosso atendimento</em>
                </h2>
                <p>
                  Veja o relato de quem confiou na nossa equipe para viver um dia inesquecível, com tranquilidade e beleza impecável.
                </p>
              </div>

              <div className="carouselArrows">
                <button type="button" onClick={() => goTo(current - 1)} aria-label="Depoimento anterior">
                  <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={() => goTo(current + 1)} aria-label="Próximo depoimento">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="carouselTrack" ref={trackRef} tabIndex={0} aria-label="Depoimentos de clientes">
            {testimonialsData.map((item) => {
              const isOpen = expanded.includes(item.id);
              const isLong = item.text.length > TEXT_LIMIT;
              const text = isLong && !isOpen ? `${item.text.slice(0, TEXT_LIMIT).trimEnd()}…` : item.text;

              return (
                <figure className="quote" key={item.id}>
                  {item.imageSrc && (
                    <img className="quotePrint" src={item.imageSrc} alt={`Print do depoimento de ${item.name}`} loading="lazy" />
                  )}

                  <blockquote>
                    <p>{text}</p>
                  </blockquote>

                  {isLong && (
                    <button
                      type="button"
                      className="quoteMore"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? 'Ler menos' : 'Ler depoimento completo'}
                    </button>
                  )}

                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>
                      {item.role}
                      {item.date ? ` · ${item.date}` : ''}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="carouselDots" aria-hidden="true">
            {testimonialsData.map((item, index) => (
              <span key={item.id} className={index === current ? 'isActive' : ''} />
            ))}
          </div>
        </section>

        <section className="team" id="equipe">
          <div className="wrap">
            <div className="teamText">
              <h2>
                Profissionais dedicadas para <em>cuidar de cada detalhe do seu dia</em>
              </h2>
              <p>
                Por trás de cada noiva impecável existe uma equipe treinada, atenciosa e apaixonada
                pelo que faz. Maquiadoras, cabeleireiras e assistentes trabalham em sintonia para
                garantir agilidade, cuidado e um resultado à altura do seu grande dia.
              </p>
            </div>

            <div className="teamPhotos">
              {team.map((image) => (
                <figure key={image.alt}>
                  <img src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="awards">
          <div className="wrap awardsInner">
            <div>
              <h2>
                Reconhecimento de destaque para <em>uma experiência de alto padrão.</em>
              </h2>
              <p>
                A profissional foi reconhecida com os prêmios Wedding Awards 2024, 2025 e 2026 do
                Casamentos.com, reforçando sua presença e excelência no universo de beleza para noivas.
              </p>
            </div>

            <div className="awardBadges">
              {[2024, 2025, 2026].map((year) => (
                <a
                  key={year}
                  href={links.casamentos}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Dayane Galdino Beauty, ganhador Casamentos Awards ${year} de Casamentos.com.br`}
                >
                  {badgeFailed.includes(year) ? (
                    <span className="awardFallback">
                      Wedding Awards
                      <strong>{year}</strong>
                      <small>Casamentos.com.br</small>
                    </span>
                  ) : (
                    <img
                      src={`https://cdn1.casamentos.com.br/img/badges/${year}/badge-weddingawards_pt_BR.jpg`}
                      alt={`Selo Wedding Awards ${year} do Casamentos.com.br`}
                      width={130}
                      height={130}
                      loading="lazy"
                      onError={() => setBadgeFailed((prev) => [...prev, year])}
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="closing">
          <img src={closingImage} alt="" width={1254} height={1254} loading="lazy" />

          <div className="closingText">
            <h2>
              Vamos conversar sobre o seu <em>grande dia?</em>
            </h2>
            <a className="button light" href={pacotesLink} target="_blank" rel="noopener noreferrer">
              Conheça os Pacotes de Noiva
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton href={pacotesLink} />
    </div>
  );
}

export default Atendimento;
