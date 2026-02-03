import { Post } from './types';

export const buildPostMetadata = (post: Post) => {
  const title = `${post.title} | Diário de Crescimento`;
  const description = post.excerpt || 'Aprenda com insights práticos sobre crescimento pessoal e negócios.';
  const url = `https://diariocrescimento.com/posts/${post.slug}`;
  return { title, description, url };
};
