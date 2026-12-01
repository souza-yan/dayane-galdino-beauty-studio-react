# Dayane Galdino Beauty Studio

Site estático (React + Vite + TypeScript) da Dayane Galdino Beauty Studio.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/
npm run preview  # abre o build
```

## Onde mudar as coisas

| O quê | Onde |
|---|---|
| Número do WhatsApp e mensagem de cada botão | `src/data/content.ts` |
| Links (Instagram, Shopee, Casamentos.com.br) | `src/data/content.ts` |
| Ligar/desligar os cursos online | `cursosOnlineAtivos` em `src/data/content.ts` |
| Cursos online (textos, fotos, Hotmart) | `src/data/courses.ts` |
| Depoimentos | `src/data/testimonials.ts` |
| Cores, fontes e layout | `src/styles.css` (variáveis no topo) |
| Título de cada página | `titles` em `src/main.tsx` |
| Favicon e imagem de compartilhamento | `public/` |

Fotos novas: use `.webp` com até ~1600px no lado maior.

## Publicar no Cloudflare Pages

- Comando de build: `npm run build`
- Pasta de saída: `dist`

Sem `404.html`, o Cloudflare Pages trata o site como SPA, então `/atendimento` e `/cursos-presenciais` abrem direto.
Depois de definir o domínio, troque `/og-image.jpg` no `index.html` pelo endereço completo (o WhatsApp exige).
