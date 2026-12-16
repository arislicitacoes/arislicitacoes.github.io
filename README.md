# Aris Licitações — site estático

Site do Aris (licitações sem juridiquês), pronto para GitHub Pages. Sem build: HTML + CSS + JS puros.

## Estrutura
- `index.html` — página principal (hero, 8 ferramentas, jornada, planos, O Aris, blog, FAQ)
- `blog/index.html` — índice do blog (hero + cards visuais com imagem/categoria/data/resumo)
- `blog/<slug>.html` — um arquivo por artigo (modelo rico, abaixo)
- `assets/style.css`, `assets/app.js` — estilo, ferramentas e chat flutuante do Aris
- `assets/aris.jpg`, `assets/aris-selo.png` — imagens do Aris

## Elementos em todas as páginas
- Header completo: logo do Aris, menu Planos / Ferramentas ▾ (dropdown com as 8) / O Aris / Ajuda / Blog, botões “Acessar conta” e “Cadastrar” (levam ao perfil de boletins — ainda não há login; Planos é honesto: gratuito agora, boletins em breve, sem preço inventado).
- Chat flutuante “Fale com o Aris” (canto inferior direito): formulário nome/e-mail/telefone/assunto/dúvida e assistente automático local com respostas por palavra-chave. Sem backend: dados só no `localStorage` do visitante; sem promessa de retorno humano.

## Como adicionar um artigo (a cada 3 dias)
1. Copie `blog/lei-14133-o-que-mudou.html` para `blog/<novo-slug>.html` — ele já traz o modelo rico:
   - faixa hero com imagem do Aris + overlay verde e breadcrumb `Home » Blog » Artigos » título`;
   - card branco sobreposto, título grande centralizado e meta (última atualização, autor Aris, comentários);
   - corpo com subtítulos `<h2 id="...">` fortes;
   - **sumário lateral fixo (sticky) e recolhível** à direita, com uma âncora por seção (no mobile vai para cima do texto). Ao trocar as seções, atualize os `id` dos `<h2>` **e** os links do sumário.
2. Troque título, descrição, data, categoria e corpo. Assine como Aris e cite fontes oficiais.
3. Adicione um card visual (imagem, categoria, data, título, resumo) no topo de `blog/index.html` **e** da seção Blog de `index.html` (comentário `NOVO ARTIGO`). O mais novo fica primeiro.
4. Publique (commit/push no repositório do GitHub Pages).

## Notas
- Ferramentas e chat rodam 100% no navegador; checklists e conversa usam `localStorage`. Nenhum dado é coletado nem enviado a servidor.
- Boletins: apenas geração de perfil copiável; envio automático ainda não existe (sinalizado no site).
- Conteúdo informativo; não substitui orientação jurídica.
