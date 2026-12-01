import { ArrowUpRight } from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import studio from '../assets/images/studio.webp';
import { whatsappLink } from '../data/content';

const courseBlocks = [
  {
    id: 'maquiagem',
    title: 'Curso de Maquiagem Profissional',
    subtitle:
      'Aprenda a criar maquiagens que impressionam pela beleza, acabamento e durabilidade.',
    paragraph:
      'Um curso completo para quem está começando ou para profissionais que desejam aperfeiçoar suas técnicas e entregar resultados cada vez mais sofisticados.',
    bullets: [
      'Pele impecável e de alta durabilidade',
      'Técnicas modernas de olhos e acabamento profissional',
      'Correções e valorização dos traços da cliente',
      'Atendimento com mais segurança e confiança',
      'Métodos para gerar mais valor ao seu trabalho',
    ],
    finalParagraphs: [
      'Porque uma maquiagem bonita chama atenção. Uma maquiagem bem executada gera indicações e fideliza clientes.',
    ],
    buttonLabel: 'Quero o Curso de Maquiagem',
    buttonMessage:
      'Vim pelo site Dayane Galdino Beauty e quero informações sobre o Curso de Maquiagem Profissional',
  },
  {
    id: 'penteado',
    title: 'Curso de Penteado Profissional',
    subtitle: 'Transforme penteados em verdadeiras obras de arte.',
    paragraph:
      'Aprenda técnicas que unem estrutura, leveza, durabilidade e elegância para atender desde eventos sociais até noivas.',
    bullets: [
      'Estruturas e preparação dos fios',
      'Penteados modernos e atemporais',
      'Técnicas para maior fixação e resistência',
      'Acabamentos refinados e valorizados pelo mercado',
      'Adaptação do penteado ao estilo de cada cliente',
    ],
    finalParagraphs: [
      'Para profissionais que desejam entregar resultados memoráveis e aumentar o valor percebido dos seus atendimentos.',
    ],
    buttonLabel: 'Quero o Curso de Penteado',
    buttonMessage:
      'Vim pelo site Dayane Galdino Beauty e quero informações sobre o Curso de Penteado Profissional',
  },
  {
    id: 'noivas',
    title: 'Formação Especialista em Noivas',
    subtitle:
      'A formação que ensina o que realmente faz uma profissional ser escolhida pelas noivas.',
    paragraph:
      'Você aprenderá muito além da maquiagem e do penteado. Entenderá como criar uma experiência completa, gerar confiança e se tornar referência no mercado de casamentos.',
    bullets: [
      'Como conduzir a jornada da noiva do primeiro contato ao grande dia',
      'Planejamento estratégico e cronograma do Dia da Noiva',
      'Consultoria de imagem e direção de beleza',
      'Organização e gestão dos atendimentos',
      'Posicionamento e autoridade para atrair noivas ideais',
      'Como cobrar mais através da experiência e não apenas da técnica',
      'Relacionamento com assessoras, fotógrafos e fornecedores',
      'Estratégias para encantar, fidelizar e receber indicações constantes',
    ],
    finalParagraphs: [
      'Não se trata apenas de aprender uma profissão. Trata-se de construir uma carreira sólida, valorizada e reconhecida em um dos mercados mais apaixonantes da beleza.',
      'A profissional que você sonha se tornar começa com a decisão que você toma hoje.',
      'Descubra qual formação faz sentido para o seu momento e dê o próximo passo na sua evolução profissional. Conheça os cursos disponíveis e transforme seu talento em autoridade.',
    ],
    buttonLabel: 'Quero a Formação Especialista em Noivas',
    buttonMessage:
      'Vim pelo site Dayane Galdino Beauty e quero informações sobre a Formação Especialista em Noivas',
  },
];

function CursosPresenciais() {
  return (
    <div className="presenciaisPage">
      <Header backTo="/" backAriaLabel="Voltar para a página inicial" />

      <main>
        <section className="pageHero">
          <div className="pageHeroText">
            <p className="kicker">Cursos presenciais</p>
            <h1>Formações que elevam a sua técnica e o seu valor profissional.</h1>
            <p>
              Descubra os cursos pensados para quem quer crescer na beleza, aprimorar a execução e
              se destacar em um mercado cada vez mais exigente.
            </p>

            <ul className="courseIndex">
              {courseBlocks.map((block) => (
                <li key={block.id}>
                  <a href={`#${block.id}`}>{block.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <figure className="pageHeroPhoto">
            <img src={studio} alt="Estúdio Dayane Galdino Beauty, com bancadas de maquiagem" width={720} height={1280} fetchPriority="high" />
          </figure>
        </section>

        {courseBlocks.map((block) => (
          <section key={block.id} id={block.id} className="presencial">
            <div className="wrap presencialInner">
              <div className="presencialHead">
                <h2>{block.title}</h2>
                <p className="presencialLead">{block.subtitle}</p>
                <p>{block.paragraph}</p>
              </div>

              <div className="presencialBody">
                <ul className="dashList">
                  {block.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {block.finalParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <a
                  className="button primary"
                  href={whatsappLink(block.buttonMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {block.buttonLabel}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        ))}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default CursosPresenciais;
