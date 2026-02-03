import { notFound } from 'next/navigation';
import { PostCard } from '@/components/PostCard';
import { CATEGORY_LABELS, CATEGORY_SLUGS, fetchPostsByCategory } from '@/lib/posts';

const slugToCategory = (slug: string) => CATEGORY_SLUGS[slug.toLowerCase()] ?? null;

export async function generateStaticParams() {
  return Object.keys(CATEGORY_SLUGS).map((slug) => ({ slug }));
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = slugToCategory(params.slug);
  if (!category) {
    notFound();
  }

  const posts = await fetchPostsByCategory(category);

  return (
    <div className="container">
      <div className="section-header">
        <h1>{category}</h1>
      </div>
      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
