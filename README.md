# enoqueleal.github.io

URL: https://enoque.dev

## Descrição
Esse é o repositório do meu site pessoal, construído para divulgação do meu portfólio e de conteúdo que venho criando ao passar do tempo.

| Caminho publicado | Origem no repositório | Tecnologia |
|---|---|---|
| `/` | `index.html`, `css/`, `js/`, `fonts/`, `img/` | HTML 5, CSS 3, JavaScript, Bootstrap 3.3, jQuery |
| `/blog/` (PT) e `/blog/en/` (EN) | `blog/` | [Hugo](https://gohugo.io) extended + tema [hugo-book](https://github.com/alex-shpak/hugo-book) (submódulo) |
| `/design-patterns-quiz/` | `design-patterns-quiz/` | HTML, CSS, jQuery |

## Clonar

```sh
git clone --recurse-submodules https://github.com/enoqueleal/enoqueleal.github.io.git
# se já clonou sem submódulos:
git submodule update --init --recursive
```

## Blog (Hugo)

**Versão do Hugo: `0.158.0` extended**, a mesma usada no CI (`HUGO_VERSION` em `.github/workflows/deploy.yml`). Ao atualizar uma, atualize a outra.

Instalação no macOS sem Homebrew: baixe `hugo_extended_<versão>_darwin-universal.pkg` em https://github.com/gohugoio/hugo/releases, instale e confira:

```sh
hugo version   # deve mostrar a versão acima com "+extended"
```

Comandos (a partir da raiz do repositório):

```sh
hugo server --source blog                                       # desenvolvimento em http://localhost:1313/blog/
hugo new --source blog content.pt/posts/meu-artigo.md           # novo artigo em português
hugo new --source blog content.en/posts/meu-artigo.md           # tradução (mesmo nome de arquivo = páginas vinculadas)
hugo new --source blog content.pt/docs/java/streams.md          # nova página na trilha Java
```

### Organização

| Pasta | No menu | URL (PT / EN) | Para quê |
|---|---|---|---|
| `posts/` | **Artigos** (a home é a lista; não aparecem um a um) | `/blog/posts/<slug>/` · `/blog/en/posts/<slug>/` | Textos com data e tags, em ordem cronológica, com RSS (`/blog/posts/index.xml`) |
| `docs/` | **Trilhas**, em árvore | `/blog/trilhas/<trilha>/` · `/blog/en/tracks/<trilha>/` | Conteúdo de referência por assunto: `java`, `aws`, `devops`, `observability` |
| `sobre.md` | **Sobre** | `/blog/sobre/` · `/blog/en/about/` | Resumo do blog: propósito, temas e organização |

- Os artigos nascem com `draft: true`. Remova a linha para publicar. Use `tags` (ex.: `["java", "aws"]`) e, se quiser, `summary` para o resumo da lista. As tags são hashtags: só minúsculas e dígitos, sem acento, espaço ou hífen (`bancodedados`), exibidas como `#java`.
- **A home do blog é a lista de artigos**, paginada e em cartões, gerada por `layouts/home.html` (cartão em `layouts/_partials/docs/post-card.html`, igual ao da lista do tema). `/blog/posts/` e `/blog/en/posts/` redirecionam para a home (`aliases` no `_index.md` de cada idioma); a seção `posts/` só gera o RSS (`outputs: [rss]`).
- O item **Artigos** do menu fica em `languages.<idioma>.menus.before`, no `hugo.yaml`, para ter o nome traduzido. As redes e enoque.dev (`menus.after`) são uma lista só, compartilhada pelos dois idiomas com a âncora YAML `&menuAfter`.
- `BookSection: /` faz o menu mostrar **todas as pastas de primeiro nível**. Uma pasta nova nesse nível aparece no menu, a menos que o `_index.md` dela tenha `bookHidden: true`.
- **Trilhas** aparece recolhida no menu (`bookCollapseSection: true` em `docs/_index.md`). O texto e a seta abrem e fecham a seção, graças ao override `layouts/_partials/docs/menu-filetree.html`, e ela vem aberta quando o leitor está numa trilha. Uma trilha com subpáginas também fica recolhível, como Java e o Car Store. Com `bookMenuOverview: true` no `_index.md`, ela ganha o subitem "Visão geral", que leva à página da própria seção, já que o título só abre e fecha. **Artigos** não tem subitens.
- Links internos usam o caminho do conteúdo (`/docs/java/`), não a URL final; o tema avisa no build se o destino não existir.
- Ícones do menu ficam em `blog/assets/icons/` (licenças em `LICENSES.md`).
- O Google Analytics só é incluído no build de produção, então o `hugo server` não coleta métricas.

### Car Store (trilha Java)

O Car Store é uma série de vídeo-aulas em 8 laboratórios: uma aplicação Java Web construída do zero. Fica em `docs/java/carstore/`, com um bundle por lab (`lab-1/` … `lab-8/`).

- **Ordem:** vem de `weight`. A `date` é a data de publicação do primeiro vídeo do lab, exibida abaixo do título pelo shortcode `{{</* video-date */>}}`.
- **Vídeos:** use `{{</* video id="<id>" title="<título no YouTube>" */>}}`.
  - A capa vem do YouTube (`i.ytimg.com/vi/<id>/maxresdefault.jpg`, sem cookies e sem referrer). Trocar a capa no canal atualiza o blog, depois do cache do YouTube. Sem capa em alta resolução, o `video-embed.js` usa a `hqdefault`.
  - O player, de `youtube-nocookie.com`, carrega só no clique; sem JavaScript, vira um link para o YouTube.
  - Na versão em inglês, aparece "Video in Portuguese.".
- **Imagens:** todas as imagens do blog carregam sob demanda (`loading="lazy"`, com largura e altura), pelo render hook `layouts/_markup/render-image.html`. Os GIFs dos labs ficam no formato original.
- **Traduções:** não copie as imagens para o bundle em inglês. Quando a imagem não está no bundle da tradução, o Hugo usa a do bundle em português, e o build publica um arquivo só.
- **Lista de subpáginas:** a página da série e a página Java usam `{{</* child-pages */>}}`, que ignora rascunhos. O shortcode `section` do tema está depreciado.
- **Rascunhos:** o Lab 8 é rascunho nos dois idiomas, porque o texto está incompleto. Os labs 1 a 7 e a página da série estão publicados em PT e EN. Uma tradução nova nasce com `draft: true` e só é publicada depois da revisão do autor.

### Tema claro/escuro

O menu do blog tem o seletor Automático/Claro/Escuro. A escolha fica em `localStorage.preferredTheme` (`auto`, `light` ou `dark`) e também vale no quiz. A página principal ainda não tem modo escuro.

### Identidade visual

O blog usa a mesma identidade do site e do quiz: verde-água, Roboto nos títulos e Open Sans no texto.

- **Cores:** variáveis no início de `blog/assets/styles/custom.css`, uma por papel (fundo, texto, link, destaque, foco…), nos temas claro e escuro. Os valores vêm da paleta do quiz (`design-patterns-quiz/style.css`). Para mudar uma cor, troque a variável, não as regras.
- **Sem editar o tema:** as variáveis do hugo-book ficam em `@layer theme`, e o `custom.css`, fora de camada, as sobrescreve.
- **Fontes:** em `blog/static/fonts/` (Fontsource 5.3.0, licença OFL nos arquivos `LICENSE-*.txt`), declaradas no `custom.css`. O `inject/head.html` faz `preload` das duas usadas em toda página.
- **Contraste:** o verde `#83af9d` é só decorativo (traços e barras); os links usam `#3d6b5a` no claro e `#93c5b1` no escuro. O teste `e2e/tests/identity.spec.ts` confere cores, fontes e acessibilidade (axe-core) nos dois temas.
- **Marca:** o ícone `</>` vem de `layouts/_partials/docs/brand.html`, override do partial do tema. Ele vale para o menu lateral e o cabeçalho do celular.
- **Cartões:** na lista de artigos e nas páginas de tag, cada artigo é um cartão, só por CSS (`.book-post:has(> h2)`). A página do artigo, cujo título é `h1`, não vira cartão. As capas aparecem inteiras, na proporção do arquivo.

## Internacionalização

A página principal e o quiz traduzem no navegador (`js/i18n.js`, `design-patterns-quiz/i18n.js`). O blog gera páginas por idioma. Os três compartilham a preferência `localStorage.preferredLanguage` com os valores `pt` ou `en`. Quem escolhe um idioma em uma parte do site encontra o mesmo idioma nas outras.

## Deploy

Todo push na `master` dispara `.github/workflows/deploy.yml`, que:

1. builda o blog em `_site/blog/`;
2. copia a página principal, o quiz e o `CNAME` para `_site/`;
3. publica `_site/` no GitHub Pages.

Requer **Settings → Pages → Source = GitHub Actions**. Para voltar ao modo antigo (publicar a branch direto), mude a fonte para "Deploy from a branch" (`master`, `/`). Nesse modo o blog não é publicado.

Para simular o deploy localmente:

```sh
rm -rf _site && hugo --source blog --minify --gc --baseURL http://localhost:8000/blog/ --destination ../_site/blog
cp -R index.html CNAME css js fonts img design-patterns-quiz _site/
python3 -m http.server 8000 --directory _site
```
