# enoqueleal.github.io

URL: https://enoque.dev

## Descrição
Esse é o repositório do meu site pessoal, construído para divulgação do meu portfólio e de conteúdo que venho criando ao passar do tempo.

| Caminho publicado | Origem no repositório | Tecnologia |
|---|---|---|
| `/` | `index.html`, `css/`, `js/`, `fonts/`, `img/` | HTML 5, CSS 3, JavaScript, Bootstrap 3.3, jQuery |
| `/design-patterns-quiz/` | `design-patterns-quiz/` | HTML, CSS, jQuery |

O blog fica em https://blog.enoque.dev (PT) e https://blog.enoque.dev/en/ (EN), no repositório [blog.enoque.dev](https://github.com/enoqueleal/blog.enoque.dev). Até dezembro de 2026 ele morava aqui, em `blog/`. `enoque.dev/blog/` não existe mais e responde 404, sem redirecionamento.

## Clonar

```sh
git clone https://github.com/enoqueleal/enoqueleal.github.io.git
```

## Internacionalização e preferências

A página principal e o quiz traduzem no navegador (`js/i18n.js`, `design-patterns-quiz/i18n.js`). O blog gera páginas por idioma.

O site, o quiz e o blog compartilham duas preferências:
- `preferredLanguage`: `pt` ou `en`;
- `preferredTheme`: `auto`, `light` ou `dark`, escolhida no blog e respeitada pelo quiz. A página principal ainda não tem modo escuro.

Como o blog está em outra origem (`blog.enoque.dev`), o `localStorage` não basta. O contrato fica em `js/prefs.js`, uma cópia idêntica do `assets/prefs.js` do blog:

- **Gravação:** um cookie com o mesmo nome e `Domain=enoque.dev`, `Path=/`, `SameSite=Lax`, `Secure` e validade de um ano. O cookie vale em `enoque.dev` e em `blog.enoque.dev`. A preferência também vai para o `localStorage`, como reserva.
- **Leitura:** o cookie, se existir. Senão, o `localStorage`, e um valor válido encontrado lá é gravado no cookie. O valor legado `pt-BR` vira `pt`.
- **Ambiente local:** fora de `enoque.dev`, como em `localhost`, o cookie é gravado sem `Domain`.

Uma mudança no contrato precisa ser feita nos dois repositórios.

## Deploy

Todo push na `master` dispara `.github/workflows/deploy.yml`, que copia a página principal, o quiz e o `CNAME` para `_site/` e publica no GitHub Pages. O blog tem deploy próprio, no repositório dele.

Requer **Settings → Pages → Source = GitHub Actions**, com o domínio `enoque.dev` e "Enforce HTTPS".

Para simular o deploy localmente:

```sh
rm -rf _site && mkdir _site
cp -R index.html CNAME css js fonts img design-patterns-quiz _site/
python3 -m http.server 8000 --directory _site
```
