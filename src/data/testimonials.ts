// import depo1 from '../assets/images/depo1.jpg';
// import depo2 from '../assets/images/depo2.jpg';
// import depo3 from '../assets/images/depo3.jpg';
// import depo4 from '../assets/images/depo4.jpg';
// import depo5 from '../assets/images/depo5.jpg';
// import depo6 from '../assets/images/depo6.jpg';

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  date?: string;
  imageSrc?: string; // Caminho ou import do print real do WhatsApp / Instagram
  text: string;
  rating?: number;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: 'Talita',
    role: 'Noiva 2025',
    date: 'Outubro de 2025',
    imageSrc: '',
    text: 'Tive o privilégio de ser maquiada pela Day no meu casamento e não poderia estar mais feliz com a minha escolha! 💕 O trabalho dela foi simplesmente impecável, conseguiu realçar a minha beleza de forma natural, exatamente como eu queria. Desde o primeiro contato senti uma conexão muito boa, e isso fez toda a diferença em um momento tão especial. O teste de maquiagem e penteado já foi um sucesso, a Day entendeu de imediato o que eu queria e acertou em cada detalhe. No grande dia, a preparação foi leve, descontraída e gostosa, tornando o momento ainda mais especial e tranquilo. Além disso, a equipe que a acompanha é fantástica, transmitindo profissionalismo e carinho do início ao fim. A Day é um amor de pessoa, talentosa, dedicada e cheia de sensibilidade. Ela não só arrasou no resultado, mas também tornou toda a experiência inesquecível. Recomendo de olhos fechados!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Joyce',
    role: 'Noiva 2026',
    date: 'Julho de 2026',
    imageSrc: '',
    text: 'A Day começou a fazer minha maquiagem em 2024, no meu casamento civil, e desde então nunca mais deixei de me maquiar com ela. É uma profissional impecável, extremamente talentosa e dedicada, além de ser uma pessoa maravilhosa. É claro que não poderia ser outra profissional no dia da minha festa de casamento, em 2026. Ela simplesmente me deixou perfeita! Seu trabalho é feito com muito carinho, atenção aos detalhes e o resultado é sempre impecável. Sou muito grata por tê-la escolhido para fazer parte de momentos tão especiais da minha vida. Recomendo de olhos fechados!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Silmara',
    role: 'Noiva',
    date: 'Julho de 2026',
    imageSrc: '',
    text: 'Conheci o trabalho dela no casamento da minha filha, um dia que acabou se tornando ainda mais inesquecível porque foi lá que fui pedida em casamento. Naquele dia, ela maquiou tanto a minha filha quanto a mim, e nós duas ficamos simplesmente maravilhosas. Quando chegou a hora de organizar o meu casamento, eu não tive nenhuma dúvida sobre quem escolher. Contratei ela com a maior confiança, e foi uma das melhores decisões que tomei. No grande dia, ela foi impecável. Além de extremamente talentosa, é uma profissional dedicada, atenciosa, calma e muito prestativa. Minha maquiagem ficou exatamente como eu sonhava e permaneceu linda até o final da festa. Recebi inúmeros elogios, e isso só confirmou o quanto o trabalho dela é de excelência. Ela não entrega apenas uma maquiagem bonita; ela faz a gente se sentir segura, valorizada e ainda mais especial em um momento tão importante. Indico de olhos fechados. Se você procura uma profissional competente, caprichosa e apaixonada pelo que faz, pode confiar sem medo. Muito obrigada por ter feito parte de dois dos momentos mais marcantes da minha vida. Que Deus continue abençoando o seu talento e a sua carreira. Você é maravilhosa! ❤️',
    rating: 5,
  },
  {
    id: 4,
    name: 'Erika',
    role: 'Noiva 2025',
    date: 'Dezembro de 2025',
    imageSrc: '',
    text: 'Falar da Day, é falar da melhor fornecedora que tive. Sempre muito atenta e maravilhosa, desde o teste de noiva até o dia do meu casamento, a make ficou perfeita e o penteado tbm, eu e minha mãe amamos. Não poderia ter escolhido alguém melhor, a Day é muito maravilhosa, fico muito feliz de ter escolhido ela. Escolheria ela novamente, quantas vezes fossem necessário... Em renovações futuras, ela é a minha primeira referência! Indico de olhos fechados, linda e dedicada por dentro e por fora, amei muito minha experiência ❤️',
    rating: 5,
  },
  {
    id: 5,
    name: 'Feliciano',
    role: 'Noivo 2025',
    date: 'Dezembro de 2025',
    imageSrc: '',
    text: 'A Day e a Equipe são maravilhosas, não me arrependo de nada!! Desde do dia que conversamos e fechamos o contrato ao grande dia foram dias incríveis enchi o saco mais ela sempre estava ali. Eu ameeei cada detalhe e ajuda. Sou grata 😍',
    rating: 5,
  },
  {
    id: 6,
    name: 'Anne',
    role: 'Noiva 2025',
    date: 'Novembro de 2025',
    imageSrc: '',
    text: 'A Day foi perfeita! Desde a entrevista para passar o que eu queria, o teste de cabelo e maquiagem, o dia da noiva e o retoque, tudo feito com muito carinho e qualidade. Ela foi perfeita em cada detalhe, me ajudou em tanta coisa, fez mto mais do que eu imaginava e cabelo e maquiagem ficaram lindos, impecáveis, duraram a noite toda. Me casei em São Paulo, ela e a equipe chegaram cedinho, além do meu dia da noiva, também fizeram cabelo e maquiagem da minha mãe, minha irmã e minha prima, todas ficaram prontas antes dos fotógrafos chegarem, conseguimos fazer a sessão de fotos bem tranquilas e ainda chegar com antecedência na igreja, o dia foi leve, calmo, perfeito como tinha que ser, só temos a agradecer. Recomendo com toda certeza, amamos!!',
    rating: 5,
  },
];