# enoqueleal.github.io

URL: https://enoque.dev

## Descrição
Esse é o repositório do meu site pessoal, construído para divulgação do meu portfólio e de conteúdo que venho criando ao passar do tempo.

| Caminho publicado | Origem no repositório | Tecnologia |
|---|---|---|
| `/` | `index.html`, `css/`, `js/`, `fonts/`, `img/` | HTML 5, CSS 3, JavaScript, Bootstrap 3.3, jQuery |
| `/portais/` | `portais/index.html` | HTML e CSS puros |
| `/newsletter/` | `newsletter/` (inscrição, `confirmado/`, `link-invalido/`, `erro/`) | HTML e CSS puros, Cloudflare Turnstile |

O blog fica em https://blog.enoque.dev (PT) e https://blog.enoque.dev/en/ (EN), no repositório [blog.enoque.dev](https://github.com/enoqueleal/blog.enoque.dev). Até dezembro de 2026 ele morava aqui, em `blog/`. `enoque.dev/blog/` não existe mais e responde 404, sem redirecionamento.

Os quizzes ficam em https://quizzes.enoque.dev, no repositório [quizzes.enoque.dev](https://github.com/enoqueleal/quizzes.enoque.dev), com o link "Quizzes" no menu "Mais" (junto com Blog e Links; as seções da página ficam direto no menu). Até dezembro de 2026 o Design Patterns Quiz morava aqui, em `design-patterns-quiz/`. `enoque.dev/design-patterns-quiz/` não existe mais e responde 404, sem redirecionamento.

## Página de portais

`https://enoque.dev/portais/` reúne atalhos para todos os projetos publicados (o site, o blog, os quizzes, os links com o painel de admin, o motors, o Grade Checker e o Diário de Mamadas), com o link do repositório nos projetos da conta enoqueleal. É de uso próprio e **não é listada**: nenhuma página do site leva até ela, ela tem `noindex, nofollow` e não carrega o Google Analytics. Vale salvá-la na tela inicial do celular para abrir qualquer projeto com um toque.

Ela não é privada, porque o repositório é público. Por isso só pode ter endereços públicos, sem tokens, senhas ou dados pessoais. Quando um projeto novo entrar no ar, acrescente um cartão em `portais/index.html` e atualize a lista em `e2e/tests/portais.spec.ts`.

## Newsletter

Há dois formulários de inscrição, com o mesmo script (`js/newsletter.js`):

- **Na página principal**, o bloco "Newsletter" depois de "Tecnologias", antes de "Contato". Começa só com o e-mail; ao tocar nele aparecem o consentimento e o Turnstile (carregado só nesse momento). O item "News" do menu leva até ele.
- **Em `https://enoque.dev/newsletter/`**, a página dedicada, para divulgar fora do site. Segue o visual do site com um CSS próprio (`newsletter/newsletter.css`), sem Bootstrap nem jQuery.

O backend (a Lambda de inscrição e o envio pela Resend) fica no repositório `enoqueleal/newsletter`. Uma inscrição aceita gera o evento `sign_up` no GA4, com `origem` `home` ou `pagina` (para ver a origem nos relatórios, registre `origem` como dimensão personalizada no GA).

Contrato com o backend, que não muda sem ajustar os dois lados:

- Os formulários fazem `POST {API}/inscrever` com `{"email", "nome", "consentimento", "turnstile", "site"}` (no bloco da página principal, `nome` vai vazio). A URL da função (`API`, sem a barra final) e a chave pública do Turnstile para `enoque.dev` (`SITEKEY`) ficam só em `js/newsletter.js`. As duas são públicas.
- O CORS da função só aceita a origem `https://enoque.dev`, então a inscrição de verdade só funciona com a página publicada.
- A função redireciona para `/newsletter/confirmado/`, `/newsletter/link-invalido/` e `/newsletter/erro/` (parâmetros do deploy do backend). Essas três páginas têm `noindex`.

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
cp -R index.html CNAME css js fonts img portais newsletter _site/
python3 -m http.server 8000 --directory _site
```
