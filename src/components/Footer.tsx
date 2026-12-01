import { Link } from 'react-router-dom';

import { links } from '../data/content';

// Rodapé usado em todas as páginas.
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footerInner">
        <div className="footerBrand">
          <Link to="/">
            Dayane Galdino
            <span>Beauty Studio</span>
          </Link>
          <p>Beleza, conhecimento e transformação.</p>
        </div>

        <nav className="footerLinks" aria-label="Redes e contato">
          <a href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={links.shopee} target="_blank" rel="noopener noreferrer">Shopee</a>
        </nav>
      </div>

      <p className="wrap copyright">
        © {new Date().getFullYear()} Dayane Galdino Beauty Studio. Todos os direitos reservados.
      </p>
    </footer>
  );
}

export default Footer;
