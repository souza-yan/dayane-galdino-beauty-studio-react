import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import logoImage from '../assets/images/logo.webp';
import { links } from '../data/content';

interface HeaderProps {
  backTo: string;
  backLabel?: string;
  backAriaLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
  showCta?: boolean;
}

// Topo das páginas internas: voltar, logo e (opcional) um botão de ação.
function Header({
  backTo,
  backLabel = 'Início',
  backAriaLabel,
  ctaLabel = 'Agendar',
  ctaHref = links.whatsapp,
  showCta = false,
}: HeaderProps) {
  return (
    <header className="pageHeader">
      <Link to={backTo} className="pageHeaderBack" aria-label={backAriaLabel || `Voltar para ${backLabel}`}>
        <ArrowLeft size={18} aria-hidden="true" />
        <span>{backLabel}</span>
      </Link>

      <Link to="/" className="pageHeaderLogo" aria-label="Dayane Galdino Beauty Studio, página inicial">
        <img src={logoImage} alt="" width={480} height={384} />
      </Link>

      {showCta ? (
        <a className="pageHeaderCta" href={ctaHref} target="_blank" rel="noopener noreferrer">
          {ctaLabel}
        </a>
      ) : (
        <span className="pageHeaderCta isEmpty" aria-hidden="true" />
      )}
    </header>
  );
}

export default Header;
