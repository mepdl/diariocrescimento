import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { PostCard } from '@/components/PostCard';
import { fetchPopularPosts, fetchRecentPosts } from '@/lib/posts';

export default async function HomePage() {
  const [recentPosts, popularPosts] = await Promise.all([fetchRecentPosts(), fetchPopularPosts()]);

  return (
    <div className="container">
      <section className="hero">
        <div>
          <h1>Diário de Crescimento</h1>
          <p>
            Estratégias práticas para acelerar seus resultados em negócios, dinheiro, mentalidade, hábitos e tecnologia.
          </p>
          <Link className="cta" href="/search">
            Explorar conteúdos
          </Link>
        </div>
        <div className="hero-card">
          <h2>Post popular</h2>
          {popularPosts[0] ? <PostCard post={popularPosts[0]} /> : <p>Em breve novos conteúdos.</p>}
        </div>
      </section>

      <AdSlot label="Topo do site" />

      <section>
        <div className="section-header">
          <h2>Posts recentes</h2>
          <Link href="/search">Ver todos</Link>
        </div>
        <div className="grid">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2>Posts populares</h2>
        </div>
        <div className="grid">
          {popularPosts.slice(1).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
