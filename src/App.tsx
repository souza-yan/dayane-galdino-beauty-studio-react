import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';

import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { cursosOnlineAtivos, links, navItems, whatsappLink, whatsappMessages } from './data/content';
import heroImage from './assets/images/dayanepose.webp';
import notebookImage from './assets/images/dayanecomputador.webp';
import portraitImage from './assets/images/dayane.webp';
import ctaImage from './assets/images/dayanemake.webp';
import logoImage from './assets/images/logo.webp';
import noiva1Image from './assets/images/noiva1.webp';
import studioImage from './assets/images/studio.webp';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  // Esconde o menu ao rolar para baixo e mostra ao rolar para cima.
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const y = window.scrollY;

        if (menuOpen || y <= 80) setShowHeader(true);
        else if (y > lastScrollY.current + 10) setShowHeader(false);
        else if (y < lastScrollY.current - 10) setShowHeader(true);

        lastScrollY.current = y;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  // Menu aberto no celular: trava a rolagem da página e fecha com Esc.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <a className="skipLink" href="#conteudo">Pular para o conteúdo</a>

      <header className={`header ${showHeader ? '' : 'isHidden'} ${menuOpen ? 'isMenuOpen' : ''}`}>
        <a href="#inicio" className="headerLogo" onClick={closeMenu} aria-label="Dayane Galdino Beauty Studio, início">
          <img src={logoImage} alt="" width={480} height={384} />
        </a>

        <nav id="menu" className={`nav ${menuOpen ? 'isOpen' : ''}`} aria-label="Menu principal">
          {navItems.map((item) =>
            item.href.startsWith('/') ? (
              <Link key={item.href} to={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ),
          )}

          <a
            className="navCta"
            href={whatsappLink(whatsappMessages.agendar)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Agendar
          </a>
        </nav>

        <button
          type="button"
          className="menuButton"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="conteudo">
        {/* INÍCIO */}
        <section id="inicio" className="hero">
          <div className="heroText">
            <h1>
              Sua beleza merece ser <em>inesquecível.</em>
            </h1>

            <p>
              Cada detalhe é pensado para que você viva seu grande dia com
              tranquilidade, segurança e a certeza de estar na sua melhor versão.
            </p>

            <div className="heroActions">
              <a
                className="button primary"
                href={whatsappLink(whatsappMessages.agendar)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar pelo WhatsApp
              </a>
              <Link className="textLink" to="/atendimento">
                Ver os pacotes de noiva
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="heroPhoto">
            <img
              src={heroImage}
              alt="Dayane Galdino sorrindo, com as mãos apoiadas no queixo"
              width={1024}
              height={1536}
              fetchPriority="high"
            />
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="about">
          <div className="wrap aboutInner">
            <figure className="aboutPhoto">
              <img
                src={portraitImage}
                alt="Dayane Galdino maquiando uma noiva"
                width={1066}
                height={1522}
                loading="lazy"
              />
            </figure>

            <div className="aboutText">
              <h2>
                Mais do que maquiagem, <em>uma experiência que transforma.</em>
              </h2>

              <p>
                Sou Dayane Galdino, especialista em noivas e fundadora da Dayane Galdino Beauty.
                Há mais de 8 anos acompanho mulheres em alguns dos momentos mais importantes de suas vidas,
                criando uma beleza elegante, atemporal e personalizada.
              </p>

              <p>
                Com a experiência adquirida ao longo dessa jornada,
                desenvolvi também materiais e treinamentos para ajudar outras maquiadoras
                a se posicionarem de forma mais profissional, organizada e valorizada.
              </p>

              <p className="aboutQuote">
                Porque quando a experiência é premium, o valor percebido também é.
              </p>

              <div className="aboutActions">
                <a
                  className="button outline"
                  href={whatsappLink(whatsappMessages.pacotesNoiva)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conheça os Pacotes de Noiva
                </a>
                <a className="textLink" href={links.instagram} target="_blank" rel="noopener noreferrer">
                  Conheça mais sobre mim
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ATENDIMENTO */}
        <section id="atendimento" className="services">
          <div className="wrap">
            <div className="sectionHeading">
              <h2>
                Beleza criada para valorizar <em>quem você é</em>
              </h2>
              <p>
                Cada detalhe é pensado para que você viva uma experiência leve, elegante e inesquecível.
              </p>
            </div>

            <div className={`serviceGrid ${cursosOnlineAtivos ? 'hasThree' : ''}`}>
              <article className="service">
                <img src={noiva1Image} alt="Noiva maquiada pela equipe Dayane Galdino" width={854} height={1280} loading="lazy" />

                <h3>Beleza da Noiva</h3>
                <p>
                  Escolha a experiência que deseja viver e entre em contato para receber um atendimento personalizado.
                </p>

                <ul className="rowLinks">
                  <li>
                    <Link to="/atendimento">
                      Conheça os nossos pacotes
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <a href={whatsappLink(whatsappMessages.madrinhas)} target="_blank" rel="noopener noreferrer">
                      Pacote de Madrinhas
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={whatsappLink(whatsappMessages.social)} target="_blank" rel="noopener noreferrer">
                      Atendimento Social
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </article>

              {/* CURSOS ONLINE (desligado por enquanto: cursosOnlineAtivos) */}
              {cursosOnlineAtivos && (
                <article className="service">
                  <img src={notebookImage} alt="Dayane Galdino no computador" width={2000} height={1333} loading="lazy" />

                  <h3>Cursos Online</h3>
                  <p>Aprenda técnicas e descubra novos conhecimentos através dos meus cursos e conteúdos.</p>

                  <ul className="rowLinks">
                    <li>
                      <Link to="/cursos">
                        Conhecer cursos
                        <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  </ul>
                </article>
              )}

              <article className="service">
                <img src={studioImage} alt="Estúdio Dayane Galdino Beauty, com bancadas de maquiagem" width={720} height={1280} loading="lazy" />

                <h3>Cursos Presenciais</h3>
                <p>Descubra a formação ideal para o seu momento profissional.</p>

                <ul className="rowLinks">
                  <li>
                    <Link to="/cursos-presenciais">
                      Conheça nossos cursos
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* PRODUTOS */}
        <section id="produtos" className="products">
          <div className="wrap productsInner">
            <div className="productsText">
              <h2>
                Produtos que fazem parte da <em>minha rotina</em>
              </h2>
              <p>
                Confira a seleção de produtos e itens que recomendo
                para complementar sua experiência de beleza.
              </p>
              <a className="button light" href={links.shopee} target="_blank" rel="noopener noreferrer">
                Ver produtos na Shopee
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>

            {/* Quadro só decorativo (a Dayane pediu para não ter foto dela aqui).
                No celular fica escondido para não parecer um segundo botão. */}
            <div className="productsVisual" aria-hidden="true">
              <span className="productsRing" aria-hidden="true">
                <Sparkles size={30} strokeWidth={1.5} />
              </span>
              <span className="productsLabel">
                Beauty
                <br />
                Essentials
              </span>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section className="closing">
          <img src={ctaImage} alt="" width={1333} height={2000} loading="lazy" />

          <div className="closingText">
            <h2>
              Vamos criar uma experiência <em>especial para você.</em>
            </h2>
            <a className="button light" href={links.whatsapp} target="_blank" rel="noopener noreferrer">
              Entrar em contato
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
