export type PostStatus = 'draft' | 'published';

export type AffiliateRecommendation = {
  title: string;
  url: string;
  description?: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string | null;
  category: string;
  tags: string[];
  status: PostStatus;
  published_at?: string | null;
  created_at: string;
  recommendations: AffiliateRecommendation[];
};
