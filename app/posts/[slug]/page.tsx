import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateList } from '@/components/AffiliateBlock';
import { ArticleSchema } from '@/components/ArticleSchema';
import { fetchAllSlugs, fetchPostBySlug } from '@/lib/posts';
import { buildPostMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  const slugs = await fetchAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await fetchPostBySlug(params.slug);
  if (!post) {
    return {};
  }

  const { title, description, url } = buildPostMetadata(post);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: post.featured_image ? [post.featured_image] : []
    }
  };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await fetchPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="container post-layout">
      <article className="post-content">
        <AdSlot label="Topo do post" />
        <h1>{post.title}</h1>
        <p className="post-meta">
          {post.category} • {post.published_at ? new Date(post.published_at).toLocaleDateString('pt-BR') : ''}
        </p>
        {post.featured_image && <img src={post.featured_image} alt={post.title} className="post-hero" />}
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />
        <AdSlot label="Meio do post" />
        <AffiliateList items={post.recommendations || []} />
        <AdSlot label="Rodapé do post" />
        <ArticleSchema post={post} />
      </article>
      <aside className="post-sidebar">
        <AdSlot label="Sidebar" />
      </aside>
    </div>
  );
}
