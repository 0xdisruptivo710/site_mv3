# Grupo MV3 — Site institucional

Site institucional do Grupo MV3 (Comércio, Distribuição e Manutenção) construído em
**Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript**, pronto para deploy na Vercel.

A loja (e-commerce) continua na plataforma atual e é apenas linkada
(`site.storeUrl` em `lib/site.ts`).

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (todas as páginas saem estáticas)
npm start        # servir o build
```

## Estrutura

```
app/
  layout.tsx           # Header + Footer + FAB, fonte Poppins, metadata/SEO
  page.tsx             # Home (hero, 3 frentes, Girassol, manutenção, frota, sobre)
  sobre/               # História, Missão, Visão, Valores
  servicos/            # Serviços técnicos (RBC, ABNT, equipamentos, processo)
  frota/               # Frota própria, benefícios, cobertura
  contato/             # Formulário (compõe msg no WhatsApp) + dados + mapa
  trabalhe-conosco/    # Cultura + envio de currículo
  sitemap.ts, robots.ts
components/             # Header, Footer, WhatsappButton/Fab, Reveal, Counter, Ticker, ...
lib/site.ts            # Dados reais (contatos, frota, normas, links) — fonte única
```

## Design system

Tokens em `app/globals.css` (`@theme`):

| Token   | Valor     | Uso                           |
| ------- | --------- | ----------------------------- |
| `navy`  | `#131E3C` | âncora da marca (fundos/dark) |
| `royal` | `#0A66C2` | acento azul (links, ícones)   |
| `wa`    | `#25D366` | CTA WhatsApp                  |
| Fonte   | Poppins   | via `next/font`               |

Animações: `Reveal` (fade-up on-scroll), `Counter` (números), ticker e pulso do
WhatsApp — todas respeitam `prefers-reduced-motion`.

## ⚠️ Placeholders a substituir por conteúdo real

1. **Fotos** — hoje usamos imagens do Unsplash (`images.unsplash.com`). Trocar por
   fotos reais da frota, produtos, equipe e tratamento de piso. Ver objeto `img`
   em `app/page.tsx` e os `<Image>` das páginas internas.
2. **Logos de clientes/parceiros** — seção "Clientes e parceiros" na home usa
   placeholders de texto.
3. **Endereço/CEP** — confira `lib/site.ts`: o site antigo tinha dois CEPs
   diferentes (24808-320 e 24800-037). Confirmar o correto.
4. **Domínio** — `metadataBase` e URLs de SEO apontam para `https://grupomv3.com.br`.

## Deploy (Vercel)

`npm i -g vercel && vercel` na raiz, ou conectar o repositório no painel da Vercel.
Sem variáveis de ambiente necessárias.
