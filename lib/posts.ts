import { createSupabaseClient } from './supabase';
import { Post } from './types';

const supabase = createSupabaseClient();

export const CATEGORY_LABELS = [
  'Negócios',
  'Dinheiro',
  'Mentalidade',
  'Hábitos',
  'Tecnologia'
];

export const CATEGORY_SLUGS: Record<string, string> = {
  negocios: 'Negócios',
  dinheiro: 'Dinheiro',
  mentalidade: 'Mentalidade',
  habitos: 'Hábitos',
  tecnologia: 'Tecnologia'
};

export const fetchRecentPosts = async (): Promise<Post[]> => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(6);

  if (error) {
    return [];
  }

  return data ?? [];
};

export const fetchPopularPosts = async (): Promise<Post[]> => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('views', { ascending: false })
    .limit(4);

  if (error) {
    return [];
  }

  return data ?? [];
};

export const fetchPostsByCategory = async (category: string): Promise<Post[]> => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .eq('category', category)
    .order('published_at', { ascending: false });

  if (error) {
    return [];
  }

  return data ?? [];
};

export const fetchPostBySlug = async (slug: string): Promise<Post | null> => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error) {
    return null;
  }

  return data ?? null;
};

export const fetchAllSlugs = async (): Promise<string[]> => {
  const { data } = await supabase
    .from('posts')
    .select('slug')
    .eq('status', 'published');

  return data?.map((item) => item.slug) ?? [];
};

export const searchPosts = async (term: string): Promise<Post[]> => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .ilike('title', `%${term}%`)
    .order('published_at', { ascending: false });

  if (error) {
    return [];
  }

  return data ?? [];
};
