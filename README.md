# Aris Licitações — site estático

Site do Aris (licitações sem juridiquês), pronto para GitHub Pages. Sem build: HTML + CSS + JS puros.

## Estrutura
- `index.html` — página principal (hero, 8 ferramentas, jornada, blog, FAQ)
- `blog/index.html` — índice do blog
- `blog/<slug>.html` — um arquivo por artigo
- `assets/style.css`, `assets/app.js` — estilo e utilidades no navegador
- `assets/aris.jpg`, `assets/aris-selo.png` — imagens do Aris

## Como adicionar um artigo (a cada 3 dias)
1. Copie `blog/lei-14133-o-que-mudou.html` para `blog/<novo-slug>.html`.
2. Troque título, descrição, data, categoria e o corpo do artigo. Assine como Aris e cite fontes oficiais.
3. Adicione um card no topo da lista em `blog/index.html` **e** na seção Blog de `index.html` (há um comentário `NOVO ARTIGO` marcando o lugar). O mais novo fica primeiro.
4. Publique (commit/push no repositório do GitHub Pages).

## Notas
- Ferramentas rodam 100% no navegador; checklists usam `localStorage`. Nenhum dado é coletado.
- Boletins: apenas geração de perfil copiável; envio automático ainda não existe (sinalizado no site).
- Conteúdo informativo; não substitui orientação jurídica.
