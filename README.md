# Nordic Tech – Landing Page

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (preparado).

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Personalização

Todo o conteúdo (contatos, textos, serviços e valores, FAQ) está em
[`src/config/site.ts`](src/config/site.ts). Troque WhatsApp, e-mail, Instagram,
LinkedIn, endereço e preços ali.

## Supabase

1. Crie um projeto no Supabase.
2. Execute [`supabase/schema.sql`](supabase/schema.sql) no SQL Editor (cria a tabela `contacts` com RLS).
3. Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

Enquanto as chaves não existirem, o formulário avisa o visitante para usar WhatsApp/e-mail.
