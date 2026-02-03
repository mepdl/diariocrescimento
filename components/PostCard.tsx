import Link from 'next/link';
import { Post } from '@/lib/types';

export const PostCard = ({ post }: { post: Post }) => {
  return (
    <article className="post-card">
      {post.featured_image ? (
        <img src={post.featured_image} alt={post.title} className="post-card-image" />
      ) : (
        <div className="post-card-placeholder" aria-hidden />
      )}
      <div className="post-card-body">
        <span className="post-card-category">{post.category}</span>
        <h3>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
};
