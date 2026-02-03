'use client';

import { useState } from 'react';
import { PostCard } from '@/components/PostCard';
import { searchPosts } from '@/lib/posts';
import { Post } from '@/lib/types';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    const data = await searchPosts(query.trim());
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Buscar</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="search"
          placeholder="Procure por título ou tema"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" className="cta">
          Buscar
        </button>
      </form>
      {loading && <p>Carregando...</p>}
      <div className="grid">
        {results.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
