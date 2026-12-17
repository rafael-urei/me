# rafaelssurei.com.br

Portfolio of Rafael Souza, frontend engineer (web and mobile).

**Live:** [rafaelssurei.com.br](https://www.rafaelssurei.com.br) (PT-BR) · [rafaelssurei.com.br/en](https://www.rafaelssurei.com.br/en) (EN)

## Stack

- **SvelteKit 2 + Svelte 5** (runes), fully prerendered with `adapter-static` and deployed on Vercel
- **Paraglide JS** for i18n, with URL-based locales: `/` for Portuguese, `/en` for English
- **Tailwind CSS 4** and **shadcn-svelte** components
- **Threlte** (Three.js) for the 3D background scene
- Directional page transitions and swipe navigation on touch devices, with `prefers-reduced-motion` respected

## Where things live

| Path | What |
|---|---|
| `src/lib/data/portfolio.ts` | Profile, projects and experiments |
| `messages/pt-BR.json`, `messages/en.json` | All copy, in both languages |
| `src/lib/scenes/` | The 3D scene |
| `static/cv/` | Résumé PDFs linked from the home page |
| `vercel.json` | `cleanUrls`, so prerendered pages such as `/projects` load on direct access |

## Running locally

```sh
bun install
bun run dev       # development server
bun run build     # prerender to ./build
bun run preview   # serve the production build
bun run check     # svelte-check
```
