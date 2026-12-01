import { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock3,
  Crown,
  HeartHandshake,
  MessageSquareHeart,
  Sparkles,
  Star,
} from 'lucide-react';
import aboutImage from '../assets/images/noivas2.webp';
import aboutImageTwo from '../assets/images/noiva3.webp';
import aboutImageThree from '../assets/images/noivas.webp';
import aboutImageFour from '../assets/images/modelomadrinha.webp';
import ctaImage from '../assets/images/dayanelogo.webp';
import noiva2Image from '../assets/images/noiva2.webp';
import Header from '../components/Header';
import equipe1 from '../assets/images/equipe1.webp';
import equipe2 from '../assets/images/equipe2.webp';
import equipe3 from '../assets/images/equipe3.webp';
import { testimonialsData } from '../data/testimonials';
import { links, whatsappLink, whatsappMessages } from '../data/content';

const aboutGallery = [
  { src: aboutImage, alt: 'Dayane Galdino em retrato' },
  { src: aboutImageTwo, alt: 'Dayane Galdino trabalhando' },
  { src: aboutImageThree, alt: 'Dayane Galdino em maquiagem' },
  { src: aboutImageFour, alt: 'Dayane Galdino perfil' },
];

const TESTIMONIAL_TEXT_LIMIT = 180;

function Atendimento() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  // Sempre que mudar de card/slide, retorna os cards ao tamanho padrão compacto
  useEffect(() => {
    setExpandedIds([]);
  }, [currentIndex]);

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const card = container.firstElementChild as HTMLElement | null;
    if (!card) return;
    const cardWidth = card.offsetWidth + 24; // card width + gap
    const index = Math.round(container.scrollLeft / cardWidth);
    setCurrentIndex(Math.min(Math.max(0, index), testimonialsData.length - 1));
  };

  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return;
    setExpandedIds([]);
    const container = carouselRef.current;
    const card = container.firstElementChild as HTMLElement | null;
    if (!card) return;
    const cardWidth = card.offsetWidth + 24;
    container.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    });
    setCurrentIndex(index);
  };

  const handlePrev = () => {
    if (!carouselRef.current) return;
    setExpandedIds([]);
    const container = carouselRef.current;
    const card = container.firstElementChild as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 24 : 360;
    if (container.scrollLeft <= 10) {
      container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (!carouselRef.current) return;
    setExpandedIds([]);
    const container = carouselRef.current;
    const card = container.firstElementChild as HTMLElement | null;
    const cardWidth = card ? card.offsetWidth + 24 : 360;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (container.scrollLeft >= maxScroll - 10) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeftState(carouselRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    carouselRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="atendimentoPage">
      <Header backTo="/" backLabel="Home" backAriaLabel="Voltar para a página inicial" ctaLabel="Agendar" ctaHref={whatsappLink(whatsappMessages.agendar)} showCta />

      <main>
        <section className="atendimentoHero atendimentoSection">
          <div className="atendimentoHeroContent">
            <span className="eyebrow dark">BELEZA DA NOIVA</span>

            <h1>
              Experiência Dayane Galdino Beauty
            </h1>

            <p>
              O Dia da Noiva foi criado para noivas que desejam viver o seu grande dia com tranquilidade, segurança e a certeza de que cada detalhe da sua beleza está sendo cuidadosamente conduzido por uma especialista.
            </p>

            <p>
              Para mulheres que valorizam uma experiência exclusiva, organizada e sofisticada, onde beleza e acolhimento caminham juntos para tornar esse momento ainda mais especial.
            </p>

            <a href="#offer" className="button primary">
              Obter acesso
              <ArrowRight size={18} />
            </a>

          </div>

          <div className="atendimentoHeroVisual">
            <img src={noiva2Image} alt="Dayane Galdino em atendimento" />
          </div>
        </section>

        <section className="atendimentoSection">
          <div className="sectionHeading">
            <span className="eyebrow dark">O QUE VOCÊ IRÁ VIVER</span>
            <h2>
              Mais do que maquiagem e penteado,
              <br />
              <em>uma experiência completa</em>
            </h2>
          </div>

          <div className="featuresGrid">
            {[
              {
                icon: Sparkles,
                title: 'Atendimento exclusivo e personalizado',
                text: 'Um cuidado pensado para valorizar sua beleza, seu estilo e a sua essência.',
              },
              {
                icon: BadgeCheck,
                title: 'Briefing De Beleza',
                text: 'Consultoria de imagem e direcionamento estético para um resultado alinhado ao seu momento.',
              },
              {
                icon: Crown,
                title: 'Teste de maquiagem e penteado',
                text: 'Definição do seu estilo com escolha certeira para a sua aparência no grande dia.',
              },
              {
                icon: Sparkles,
                title: 'Técnica de alta performance',
                text: 'Pele de alta resistência para manter sua beleza impecável por mais tempo.',
              },
              {
                icon: Clock3,
                title: 'Cronograma estratégico',
                text: 'Planejamento para um dia tranquilo, organizado e sem imprevistos.',
              },
              {
                icon: HeartHandshake,
                title: 'Organização dos atendimentos',
                text: 'Acompanhamento cuidadoso de mães, madrinhas e familiares para manter todo o processo harmonioso.',
              },
              {
                icon: Sparkles,
                title: 'Suporte para making of, fotos e filmagens',
                text: 'Assistência para que seus registros fiquem ainda mais especiais e naturais.',
              },
              {
                icon: BadgeCheck,
                title: 'Direção de beleza',
                text: 'Orientação para valorizar cada detalhe dos seus registros com elegância.',
              },
              {
                icon: Crown,
                title: 'Equipe preparada',
                text: 'Excelência em cada etapa para que você viva o seu dia com leveza e confiança.',
              },
              {
                icon: HeartHandshake,
                title: 'Acompanhamento profissional do início ao fim',
                text: 'Uma experiência cuidadosa e segura em cada momento da sua preparação.',
              },
              {
                icon: BadgeCheck,
                title: 'Contrato, planejamento e atendimento',
                text: 'Tudo conduzido com total profissionalismo e organização para sua tranquilidade.',
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="featureCard" key={feature.title}>
                  <div className="featureIcon">
                    <Icon size={18} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="atendimentoSection aboutDayaneSection" id="sobre-dayane">
          <div className="aboutDayaneGallery" aria-label="Galeria de fotos da Dayane Galdino">
            {aboutGallery.map((image) => (
              <div className="aboutDayanePhoto" key={image.alt}>
                <img src={image.src} alt={image.alt} />
              </div>
            ))}
          </div>
        </section>

        {/* SEÇÃO DE DEPOIMENTOS / FEEDBACKS */}
        <section className="atendimentoSection testimonialsSection" id="depoimentos">
          <div className="sectionHeading">
            <span className="eyebrow dark">FEEDBACKS & EXPERIÊNCIAS</span>
            <h2>
              O que dizem sobre
              <br />
              <em>o nosso atendimento</em>
            </h2>
            <p>
              Veja o relato de quem confiou na nossa equipe para viver um dia inesquecível, com tranquilidade e beleza impecável.
            </p>
          </div>

          <div className="testimonialsCarouselContainer">
            <div className="carouselWrapper">
              <button
                type="button"
                className="carouselNavBtn prev"
                onClick={handlePrev}
                aria-label="Depoimento anterior"
              >
                <ChevronLeft size={22} />
              </button>

              <div
                ref={carouselRef}
                className={`carouselTrack ${isDragging ? 'isDragging' : ''}`}
                onScroll={handleScroll}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
              >
                {testimonialsData.map((item) => {
                  const isExpanded = expandedIds.includes(item.id);
                  const isLongText = item.text.length > TESTIMONIAL_TEXT_LIMIT;
                  const displayText = !isExpanded && isLongText
                    ? `${item.text.slice(0, TESTIMONIAL_TEXT_LIMIT).trim()}...`
                    : item.text;

                  return (
                    <article className="testimonialCarouselCard" key={item.id}>
                      {/* Placeholder ou Imagem do Print */}
                      <div className="testimonialPrintArea">
                        {item.imageSrc ? (
                          <img
                            src={item.imageSrc}
                            alt={`Depoimento de ${item.name}`}
                            className="testimonialPrintImg"
                            loading="lazy"
                          />
                        ) : (
                          <div className="testimonialPrintPlaceholder">
                            <div className="testimonialPrintPlaceholderIcon">
                              <MessageSquareHeart size={22} />
                            </div>
                            <span className="testimonialPrintBadge">Feedback Real</span>
                            <span>Print do depoimento</span>
                          </div>
                        )}
                      </div>

                      {/* Estrelas de Avaliação */}
                      <div className="testimonialStars" aria-label={`Avaliação de ${item.rating || 5} estrelas`}>
                        {[...Array(item.rating || 5)].map((_, i) => (
                          <Star key={i} size={15} fill="currentColor" />
                        ))}
                      </div>

                      {/* Texto do Depoimento com Leia mais */}
                      <div className="testimonialTextWrap">
                        <p className="testimonialText">
                          "{displayText}"
                        </p>
                        {isLongText && (
                          <button
                            type="button"
                            className="testimonialReadMoreBtn"
                            onClick={() => toggleExpand(item.id)}
                            aria-expanded={isExpanded}
                            aria-label={
                              isExpanded
                                ? `Ler menos do depoimento de ${item.name}`
                                : `Ler depoimento completo de ${item.name}`
                            }
                          >
                            <span>{isExpanded ? 'Ler menos' : 'Leia mais...'}</span>
                            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                          </button>
                        )}
                      </div>

                      {/* Autor / Identificação */}
                      <div className="testimonialFooter">
                        <div className="testimonialAvatarPlaceholder" aria-hidden="true">
                          {item.name.charAt(0)}
                        </div>
                        <div className="testimonialAuthorInfo">
                          <strong className="testimonialAuthorName">{item.name}</strong>
                          <span className="testimonialAuthorRole">{item.role}</span>
                          {item.date && (
                            <span className="testimonialAuthorDate">{item.date}</span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="carouselNavBtn next"
                onClick={handleNext}
                aria-label="Próximo depoimento"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Indicadores / Dots */}
            <div className="carouselDots" role="tablist" aria-label="Navegação pelos depoimentos">
              {testimonialsData.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === index}
                  aria-label={`Ir para depoimento ${index + 1}`}
                  className={`carouselDot ${currentIndex === index ? 'active' : ''}`}
                  onClick={() => scrollToIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="atendimentoSection" id="equipe">
          <div className="sectionHeading">
            <span className="eyebrow dark">NOSSA EQUIPE</span>
            <h2>
              Profissionais dedicadas para
              <br />
              <em>cuidar de cada detalhe do seu dia</em>
            </h2>
          </div>

          <p>
            Por trás de cada noiva impecável existe uma equipe treinada, atenciosa e apaixonada
            pelo que faz. Maquiadoras, cabeleireiras e assistentes trabalham em sintonia para
            garantir agilidade, cuidado e um resultado à altura do seu grande dia.
          </p>
          
          <div className="atendimentoEquipeGallery">
          <div className="atendimentoEquipeImage">
            <img src={equipe1} alt="Dayane Galdino em atendimento" />
          </div>
          
          <div className="atendimentoEquipeImage">
            <img src={equipe2} alt="Dayane Galdino em atendimento" />
          </div>
          <div className="atendimentoEquipeImage">
            <img src={equipe3} alt="Dayane Galdino em atendimento" />
          </div>
          </div>

        </section>

        <section className="atendimentoSection awardSection">
          <div className="awardContent">
            <span className="eyebrow dark">WEDDING AWARDS</span>
            <h2>
              Reconhecimento de destaque para
              <br />
              <em>uma experiência de alto padrão.</em>
            </h2>
            <p>
              A profissional foi reconhecida com os prêmios Wedding Awards 2024, 2025 e 2026 do
              Casamentos.com, reforçando sua presença e excelência no universo de beleza para noivas.
            </p>
          </div>

          <div className="awardBadge">
            <a
              href={links.casamentos}
              target="_blank"
              rel="noopener noreferrer"
              title="Dayane Galdino Beauty, ganhador Casamentos Awards 2024 de Casamentos.com.br"
            >
              <img
                src="https://cdn1.casamentos.com.br/img/badges/2024/badge-weddingawards_pt_BR.jpg"
                alt="Dayane Galdino Beauty, ganhador Casamentos Awards 2024 de Casamentos.com.br"
                loading="lazy"
              />
            </a>
            <a
              href={links.casamentos}
              target="_blank"
              rel="noopener noreferrer"
              title="Dayane Galdino Beauty, ganhador Casamentos Awards 2025 de Casamentos.com.br"
            >
              <img
                src="https://cdn1.casamentos.com.br/img/badges/2025/badge-weddingawards_pt_BR.jpg"
                alt="Dayane Galdino Beauty, ganhador Casamentos Awards 2025 de Casamentos.com.br"
                loading="lazy"
              />
            </a>
            <a
              href={links.casamentos}
              target="_blank"
              rel="noopener noreferrer"
              title="Dayane Galdino Beauty, ganhador Casamentos Awards 2026 de Casamentos.com.br"
            >
              <img
                src="https://cdn1.casamentos.com.br/img/badges/2026/badge-weddingawards_pt_BR.jpg"
                alt="Dayane Galdino Beauty, ganhador Casamentos Awards 2026 de Casamentos.com.br"
                loading="lazy"
              />
            </a>
          </div>
        </section>


        <section className="atendimentoSection finalCtaSection">
          <img src={ctaImage} alt="Dayane Galdino Beauty Studio" />
          <div className="finalCtaOverlay" />

          <div className="finalCtaContent">
            <span className="eyebrow" id="offer">
              PRONTA PARA O SEU DIA?
            </span>
            <div className="finalCtaConcerto">
              <h2>
                Vamos conversar sobre o seu
                <br />
                <em>grande dia?</em>
              </h2>
            </div>
            <a className="button light" href={whatsappLink(whatsappMessages.pacotesNoiva)} target="_blank" rel="noopener noreferrer">
              Conheça os Pacotes de Noiva
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Atendimento;
