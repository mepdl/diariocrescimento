import { Post } from '@/lib/types';

export const ArticleSchema = ({ post }: { post: Post }) => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.featured_image ? [post.featured_image] : undefined,
    datePublished: post.published_at,
    dateModified: post.published_at,
    author: {
      '@type': 'Organization',
      name: 'Diário de Crescimento'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Diário de Crescimento'
    }
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
};
