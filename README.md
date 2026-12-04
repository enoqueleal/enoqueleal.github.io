# enoqueleal.github.io

URL: https://enoque.dev

## Descrição
Esse é o repositório do meu site pessoal, construído para divulgação do meu portfólio e de conteúdo que venho criando ao passar do tempo.

| Caminho publicado | Origem no repositório | Tecnologia |
|---|---|---|
| `/` | `index.html`, `css/`, `js/`, `fonts/`, `img/` | HTML 5, CSS 3, JavaScript, Bootstrap 3.3, jQuery |

O blog fica em https://blog.enoque.dev (PT) e https://blog.enoque.dev/en/ (EN), no repositório [blog.enoque.dev](https://github.com/enoqueleal/blog.enoque.dev). Até dezembro de 2026 ele morava aqui, em `blog/`. `enoque.dev/blog/` não existe mais e responde 404, sem redirecionamento.

Os quizzes ficam em https://quizzes.enoque.dev, no repositório [quizzes.enoque.dev](https://github.com/enoqueleal/quizzes.enoque.dev), com o link "Quizzes" no menu. Até dezembro de 2026 o Design Patterns Quiz morava aqui, em `design-patterns-quiz/`. `enoque.dev/design-patterns-quiz/` não existe mais e responde 404, sem redirecionamento.

## Clonar

```sh
git clone https://github.com/enoqueleal/enoqueleal.github.io.git
```

## Internacionalização e preferências

A página principal traduz no navegador (`js/i18n.js`), assim como os quizzes. O blog gera páginas por idioma.

O site, o blog e os quizzes compartilham duas preferências:
- `preferredLanguage`: `pt` ou `en`;
- `preferredTheme`: `auto`, `light` ou `dark`, escolhida no blog e respeitada pelos quizzes. A página principal ainda não tem modo escuro.

Como o blog e os quizzes estão em outras origens (`blog.enoque.dev` e `quizzes.enoque.dev`), o `localStorage` não basta. O contrato fica em `js/prefs.js`, uma cópia idêntica do `assets/prefs.js` do blog e do `shared/prefs.js` dos quizzes:

- **Gravação:** um cookie com o mesmo nome e `Domain=enoque.dev`, `Path=/`, `SameSite=Lax`, `Secure` e validade de um ano. O cookie vale em `enoque.dev` e em todos os subdomínios. A preferência também vai para o `localStorage`, como reserva.
- **Leitura:** o cookie, se existir. Senão, o `localStorage`, e um valor válido encontrado lá é gravado no cookie. O valor legado `pt-BR` vira `pt`.
- **Ambiente local:** fora de `enoque.dev`, como em `localhost`, o cookie é gravado sem `Domain`.

Uma mudança no contrato precisa ser feita nos três repositórios. Os testes e2e de cada um comparam as cópias, quando os clones estão lado a lado.

## Deploy

Todo push na `master` dispara `.github/workflows/deploy.yml`, que copia a página principal e o `CNAME` para `_site/` e publica no GitHub Pages. O blog e os quizzes têm deploy próprio, cada um no seu repositório.

Requer **Settings → Pages → Source = GitHub Actions**, com o domínio `enoque.dev` e "Enforce HTTPS".

Para simular o deploy localmente:

```sh
rm -rf _site && mkdir _site
cp -R index.html CNAME css js fonts img _site/
python3 -m http.server 8000 --directory _site
```
