// WhatsApp da Dayane: 55 (Brasil) + DDD + número, só dígitos.
export const WHATSAPP_NUMBER = '5512981769738';

// Monta o link do WhatsApp já com a mensagem escrita.
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Mensagem de cada botão. Para mudar o texto, mude aqui.
export const whatsappMessages = {
  contato: 'Vim pelo site Dayane Galdino Beauty e gostaria de mais informações.',
  pacotesNoiva: 'Vim pelo site Dayane Galdino Beauty e quero conhecer os Pacotes de Noiva.',
  madrinhas: 'Vim pelo site Dayane Galdino Beauty e quero informações sobre o Pacote de Madrinhas.',
  social: 'Vim pelo site Dayane Galdino Beauty e quero informações sobre o Atendimento Social.',
  agendar: 'Vim pelo site Dayane Galdino Beauty e quero agendar um atendimento.',
};

export const links = {
  whatsapp: whatsappLink(whatsappMessages.contato),
  casamentos: 'https://m.casamentos.com.br/beleza-noivas/dayane-galdino-beauty--e224406',
  hotmart: 'https://hotmart.com/',
  shopee: 'https://collshp.com/dayane888399?share_channel_code=1&view=storefront',
  instagram: 'https://www.instagram.com/dayanegaldinobeauty/',
};

// Cursos online (Hotmart) ainda não estão prontos.
// Para mostrar de novo o card, o item do menu e as páginas /cursos, troque para true.
export const cursosOnlineAtivos = false;

const allNavItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre mim', href: '#sobre' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Cursos online', href: '/cursos' },
  { label: 'Cursos presenciais', href: '/cursos-presenciais' },
  { label: 'Produtos', href: '#produtos' },
];

export const navItems = allNavItems.filter(
  (item) => cursosOnlineAtivos || item.href !== '/cursos',
);
