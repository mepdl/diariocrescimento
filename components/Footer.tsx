import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Diário de Crescimento.</p>
        <div className="footer-links">
          <Link href="/about">Sobre</Link>
          <Link href="/privacy">Política de Privacidade</Link>
          <Link href="/legal">Aviso Legal</Link>
        </div>
      </div>
    </footer>
  );
};
