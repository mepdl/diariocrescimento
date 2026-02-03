import Link from 'next/link';
import { CATEGORY_LABELS, CATEGORY_SLUGS } from '@/lib/posts';

export const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          Diário de Crescimento
        </Link>
        <nav className="nav-links">
          {CATEGORY_LABELS.map((category) => {
            const slug = Object.keys(CATEGORY_SLUGS).find((key) => CATEGORY_SLUGS[key] === category) ?? '';
            return (
              <Link key={category} href={`/category/${slug}`}>
                {category}
              </Link>
            );
          })}
          <Link href="/search">Buscar</Link>
        </nav>
      </div>
    </header>
  );
};
