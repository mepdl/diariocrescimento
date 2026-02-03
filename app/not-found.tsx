import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container">
      <h1>Conteúdo não encontrado</h1>
      <p>Não encontramos o conteúdo solicitado.</p>
      <Link className="cta" href="/">
        Voltar para a home
      </Link>
    </div>
  );
}
