'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';
import { createSupabaseClient } from '@/lib/supabase';
import { AffiliateRecommendation, Post, PostStatus } from '@/lib/types';
import { CATEGORY_LABELS } from '@/lib/posts';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-');

const emptyPost = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: CATEGORY_LABELS[0],
  tags: [],
  status: 'draft' as PostStatus,
  featured_image: '',
  recommendations: [] as AffiliateRecommendation[],
  published_at: ''
};

export default function AdminPage() {
  const supabase = useMemo(() => createSupabaseClient(), []);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [formData, setFormData] = useState(emptyPost);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const fetchPosts = async () => {
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
    setPosts(data ?? []);
  };

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      setSessionEmail(data.session?.user.email ?? null);
      if (data.session) {
        fetchPosts();
      }
    };
    init();
  }, [supabase]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setMessage('Erro ao autenticar.');
      return;
    }
    setSessionEmail(email);
    fetchPosts();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSessionEmail(null);
  };

  const handleEdit = (post: Post) => {
    setEditingId(post.id);
    setFormData({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tags: post.tags,
      status: post.status,
      featured_image: post.featured_image ?? '',
      recommendations: post.recommendations ?? [],
      published_at: post.published_at ?? ''
    });
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) {
      setMessage('Erro ao excluir.');
      return;
    }
    fetchPosts();
  };

  const handleUpload = async (file: File) => {
    const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ?? 'media';
    const filePath = `featured/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
      cacheControl: '3600',
      upsert: true
    });
    if (error) {
      setMessage('Erro ao enviar imagem.');
      return;
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    setFormData((prev) => ({ ...prev, featured_image: data.publicUrl }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      title: formData.title,
      slug: formData.slug || slugify(formData.title),
      excerpt: formData.excerpt,
      content: formData.content,
      category: formData.category,
      tags: formData.tags,
      status: formData.status,
      featured_image: formData.featured_image || null,
      recommendations: formData.recommendations,
      published_at: formData.status === 'published' ? formData.published_at || new Date().toISOString() : null
    };

    if (editingId) {
      const { error } = await supabase.from('posts').update(payload).eq('id', editingId);
      if (error) {
        setMessage('Erro ao atualizar.');
        return;
      }
    } else {
      const { error } = await supabase.from('posts').insert(payload);
      if (error) {
        setMessage('Erro ao criar.');
        return;
      }
    }

    setMessage('Post salvo com sucesso.');
    setFormData(emptyPost);
    setEditingId(null);
    fetchPosts();
  };

  const updateRecommendation = (index: number, field: keyof AffiliateRecommendation, value: string) => {
    setFormData((prev) => {
      const recommendations = [...prev.recommendations];
      recommendations[index] = { ...recommendations[index], [field]: value };
      return { ...prev, recommendations };
    });
  };

  const addRecommendation = () => {
    setFormData((prev) => ({
      ...prev,
      recommendations: [...prev.recommendations, { title: '', url: '', description: '' }]
    }));
  };

  if (!sessionEmail) {
    return (
      <div className="container">
        <h1>Admin</h1>
        <form onSubmit={handleLogin} className="auth-form">
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Senha" required />
          <button type="submit" className="cta">
            Entrar
          </button>
        </form>
        {message && <p>{message}</p>}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="admin-header">
        <h1>Painel Admin</h1>
        <button type="button" className="cta" onClick={handleLogout}>
          Sair
        </button>
      </div>

      <form onSubmit={handleSubmit} className="admin-form">
        <input
          type="text"
          placeholder="Título"
          value={formData.title}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              title: event.target.value,
              slug: slugify(event.target.value)
            }))
          }
          required
        />
        <input
          type="text"
          placeholder="Slug (editável)"
          value={formData.slug}
          onChange={(event) => setFormData((prev) => ({ ...prev, slug: event.target.value }))}
        />
        <textarea
          placeholder="Resumo"
          value={formData.excerpt}
          onChange={(event) => setFormData((prev) => ({ ...prev, excerpt: event.target.value }))}
          required
        />
        <div className="rich-editor">
          <ReactQuill theme="snow" value={formData.content} onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))} />
        </div>
        <select
          value={formData.category}
          onChange={(event) => setFormData((prev) => ({ ...prev, category: event.target.value }))}
        >
          {CATEGORY_LABELS.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Tags (separadas por vírgula)"
          value={formData.tags.join(', ')}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              tags: event.target.value.split(',').map((tag) => tag.trim()).filter(Boolean)
            }))
          }
        />
        <select
          value={formData.status}
          onChange={(event) => setFormData((prev) => ({ ...prev, status: event.target.value as PostStatus }))}
        >
          <option value="draft">Rascunho</option>
          <option value="published">Publicado</option>
        </select>
        <input
          type="datetime-local"
          value={formData.published_at}
          onChange={(event) => setFormData((prev) => ({ ...prev, published_at: event.target.value }))}
        />
        <input type="file" accept="image/*" onChange={(event) => event.target.files && handleUpload(event.target.files[0])} />
        {formData.featured_image && <img src={formData.featured_image} alt="Imagem destacada" className="preview" />}

        <div className="affiliate-admin">
          <h3>Recomendações afiliadas</h3>
          {formData.recommendations.map((item, index) => (
            <div key={`rec-${index}`} className="affiliate-row">
              <input
                type="text"
                placeholder="Título"
                value={item.title}
                onChange={(event) => updateRecommendation(index, 'title', event.target.value)}
              />
              <input
                type="url"
                placeholder="URL"
                value={item.url}
                onChange={(event) => updateRecommendation(index, 'url', event.target.value)}
              />
              <input
                type="text"
                placeholder="Descrição"
                value={item.description ?? ''}
                onChange={(event) => updateRecommendation(index, 'description', event.target.value)}
              />
            </div>
          ))}
          <button type="button" onClick={addRecommendation}>
            + Adicionar recomendação
          </button>
        </div>

        <button type="submit" className="cta">
          {editingId ? 'Atualizar' : 'Criar'} post
        </button>
        {message && <p>{message}</p>}
      </form>

      <section className="admin-list">
        <h2>Posts</h2>
        <div className="admin-table">
          {posts.map((post) => (
            <div key={post.id} className="admin-row">
              <div>
                <strong>{post.title}</strong>
                <p>{post.status}</p>
              </div>
              <div className="admin-actions">
                <button type="button" onClick={() => handleEdit(post)}>
                  Editar
                </button>
                <button type="button" onClick={() => handleDelete(post.id)}>
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
