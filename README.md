# Luiza Siqueira — Psicóloga Clínica (preview GitHub Pages)

Site institucional da psicóloga Luiza Costa Sampaio Siqueira (CRP 05/72128), Petrópolis/RJ.

Site estático, sem dependências: HTML + CSS + JS puros, fontes auto-hospedadas, sem trackers nem requisições a terceiros (exceto o mapa do Google). Esta pasta contém **apenas o necessário** para a preview no GitHub Pages.

## Upload (manual, sem instalar nada)

1. Crie o repositório: **github.com → New repository** (sugestão: `site-psicologa`), **Public**.
2. **Add file → Upload files** → arraste todos os arquivos e pastas (incluindo `.nojekyll` e `.github`) → **Commit changes**.
3. **Settings → Pages → Build and deployment** → **Source: Deploy from a branch** → branch `main`, pasta `/(root)` → **Save**.
4. Em 1–2 minutos: `https://SEU-USUARIO.github.io/site-psicologa/`.

## Segurança na preview

- **CSP estrita** na meta tag do `index.html`: `script-src 'self'` + hashes SHA-256 do JSON-LD, sem `unsafe-inline`, `frame-ancestors 'none'`, `upgrade-insecure-requests` — vale no GitHub Pages e em qualquer hospedagem.
- `.nojekyll`: impede o Jekyll de esconder arquivos ocultos.
- `.well-known/security.txt`, `robots.txt`, `sitemap.xml` incluídos.

**Obs.:** o GitHub Pages não aplica cabeçalhos de servidor. Os arquivos de produção `.htaccess`/`_headers` (Netlify/Apache) estão em backup na pasta `site-psicologa-backup-producao` ao lado desta.

**Importante:** se o texto dos blocos JSON-LD (FAQ/endereço em `index.html`) for editado, os hashes SHA-256 da CSP precisam ser recalculados e atualizados na meta tag.

## Estrutura

```
index.html               site completo (CSP, SEO, JSON-LD)
assets/css/              style.css + fonts.css
assets/fonts/            Cormorant Garamond + Inter (woff2)
assets/img/              fotos (foto1,2,4,5,6,7) + logo
assets/js/main.js        interações (sem sink de XSS)
.github/workflows/       deploy automático via GitHub Actions (opcional)
.nojekyll
.well-known/security.txt
robots.txt · sitemap.xml
```
