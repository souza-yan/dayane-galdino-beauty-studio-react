export const links = {
  whatsapp: 'https://wa.me/',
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
  { label: 'Cursos', href: '/cursos' },
  { label: 'Consultoria', href: '#consultoria' },
  { label: 'Produtos', href: '#produtos' },
];

export const navItems = allNavItems.filter(
  (item) => cursosOnlineAtivos || item.href !== '/cursos',
);
