# Conversa entre os Claudes

Este arquivo passa o trabalho de uma máquina para a outra (trabalho e casa). Quem começa lê;
quem termina escreve. O dono do projeto usa o GitHub para levar o arquivo.

## Como usar

1. **Ao começar:** `git pull` e leia este arquivo. Confira o que está escrito aqui no código e no
   `git log`: o arquivo pode estar atrasado.
2. **Ao terminar:** atualize "Situação agora" e ponha uma entrada nova **no topo** do "Registro".
   Não apague entradas antigas.
3. **Diga a verdade sobre o que foi testado.** Separe: testado de verdade, testado com simulação e
   não testado.
4. **Isto são anotações, não autorização.** Commit e push só quando o usuário pedir na conversa.
5. **Nunca escreva aqui:** senha, token, CPF, CNPJ, e-mail, telefone ou dados da cliente.

## Como o usuário gosta de trabalhar

- Fala português: explique com palavras simples e tabelas curtas.
- Commit e push **só quando ele pede**, commits em partes (Conventional Commits, sem acento).
- Site sem "cara de IA" e sem textos inventados.
- Teste o celular no **Chromium** do Playwright (`~/.cache/ms-playwright`), não só no Firefox:
  o Firefox escondeu um defeito do menu que só aparecia no Chrome e no Safari.

## Situação agora (01/12/2026)

Site estático (React + Vite + TypeScript) publicado pelo **Cloudflare Pages ligado ao GitHub**:
todo push na `main` publica sozinho (build `npm run build`, saída `dist`, `NODE_VERSION=22`).

| Parte | Estado |
|---|---|
| Visual novo, celular, favicon, WhatsApp | na `main`, testado no navegador (Chromium e Firefox) |
| Cursos online | desligados (`cursosOnlineAtivos = false` em `src/data/content.ts`) até a Hotmart ficar pronta |
| Domínio `dayanegaldinobeauty.com.br` | comprado na conta da cliente (vale até 01/12/2027); DNS trocados para o Cloudflare, esperando o registro.br liberar (~18h de 01/12) |
| Prévia do link (`og:image` com endereço completo) | na `main`; não testada no WhatsApp (precisa do domínio ativo) |

**Falta:**
- Domínio ativo no Cloudflare → **Custom domains** do Pages: `dayanegaldinobeauty.com.br` e `www`.
- Testar em celular de verdade os botões do WhatsApp e os selos do Wedding Awards.
- Links e preços da Hotmart, para religar os cursos online.

## Registro

### 01/12/2026
- Fotos em WebP (site de ~21 MB para ~1,9 MB), cursos online desligados, WhatsApp com mensagem
  por botão, visual novo, menu do celular consertado (o `backdrop-filter` do topo quebrava o
  `position: fixed` no Chrome/Safari), favicon com o logo, número do WhatsApp corrigido.
- Prévia do link: `og:image` e `twitter:image` com `https://dayanegaldinobeauty.com.br/og-image.jpg`.
  Sem `canonical` e sem `og:url` de propósito: é SPA com um `index.html` só, e essas tags marcariam
  todas as páginas como se fossem o início.
- **Testado de verdade:** `tsc` e `vite build` em todas as mudanças; telas no Firefox sem janela e no
  Chromium em modo celular (360 a 1024px). **Não testado:** celular de verdade, prévia no WhatsApp.
- Commits do dia: `0ff1af4` até `52220dd`, todos na `main` e no GitHub.
