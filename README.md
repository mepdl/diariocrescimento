# Diário de Crescimento

Blog construído com Next.js (App Router) com foco em SEO, performance e exportação estática para hospedagem na HostGator.

## ✅ Recursos entregues
- Home com posts recentes e populares.
- Categorias: Negócios, Dinheiro, Mentalidade, Hábitos, Tecnologia.
- Páginas por categoria e por post (slug amigável).
- Busca simples via Supabase (client-side).
- SEO completo com meta title/description, Open Graph e schema Article.
- Slots de anúncio (topo, meio, rodapé e sidebar).
- Blocos reutilizáveis de afiliados.
- Páginas institucionais: Sobre, Política de Privacidade, Aviso Legal.
- Painel admin em `/admin` com login, CRUD de posts, upload de imagem e editor rich text.

## CMS Headless escolhido: Supabase
O conteúdo vem do Supabase (Postgres + Storage + Auth).

### Estrutura recomendada no Supabase
1. **Tabela `posts`**:
```sql
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  excerpt text not null,
  content text not null,
  category text not null,
  tags text[] default '{}',
  status text not null default 'draft',
  featured_image text,
  recommendations jsonb default '[]'::jsonb,
  published_at timestamptz,
  created_at timestamptz default now(),
  views integer default 0
);
```

2. **Storage**
Crie um bucket chamado `media` (ou altere `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET`).

3. **Auth**
Crie um usuário admin via Supabase Auth (email/senha).

### Variáveis de ambiente
Crie um arquivo `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://<sua-instancia>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<sua-chave-anon>
NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=media
```

## Deploy na HostGator (export estático)
1. Instale dependências e faça o build:
```
npm install
npm run build
npm run export
```
2. A pasta `out/` será gerada com o site estático.
3. Faça upload do conteúdo de `out/` para o `public_html` da HostGator.
4. Garanta que as variáveis de ambiente estejam configuradas **antes do build**.

## Observações de SEO e performance
- Imagens são servidas como estáticas (sem otimização) para compatibilidade com export.
- `generateMetadata` cria tags dinâmicas por post para SEO.
- O schema Article é injetado na página de post.

## Scripts
- `npm run dev` — desenvolvimento.
- `npm run build` — build de produção.
- `npm run export` — export estático.
