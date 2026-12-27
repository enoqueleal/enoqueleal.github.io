/*
 * Inscrição na newsletter: usado pelo bloco da página principal (#newsletter-section)
 * e pela página dedicada (/newsletter/). Specs site-newsletter-signup e site-newsletter-pages.
 *
 * Contrato com o backend (repositório enoqueleal/newsletter), que não muda sem ajustar os dois lados:
 *   POST {API}/inscrever com {"nome", "email", "site", "consentimento", "turnstile"}
 *   200 {"ok": true} | 400 {"ok": false, "erro": "..."} | 502 em falha temporária
 *   CORS só aceita a origem https://enoque.dev.
 * A URL da função e a chave do Turnstile são públicas.
 */
(function () {
    'use strict';

    var API = 'https://r6cjbmif45j7gi2gefv3il2c4e0rnbrh.lambda-url.sa-east-1.on.aws';
    var SITEKEY = '0x4AAAAAAHEfRl2Ze-t9sPRE';
    var TURNSTILE_JS = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__enoqueTurnstilePronto';
    var ESPERA_TOKEN_MS = 10000;
    var TEMPO_ENVIO_MS = 15000;
    var TEMPO_CARGA_MS = 15000;

    var MENSAGENS = {
        pt: {
            enviando: 'Enviando...',
            sucesso: 'Quase lá! Enviei um e-mail com o link de confirmação. Confira a caixa de entrada (e o spam, por via das dúvidas).',
            falha: 'Não foi possível concluir agora. Tente de novo em instantes.',
            reserva: 'Se continuar, faça a inscrição pela página da newsletter.'
        },
        en: {
            enviando: 'Sending...',
            sucesso: 'Almost there! I sent you an email with the confirmation link. Check your inbox (and the spam folder, just in case).',
            falha: 'This could not be completed right now. Please try again in a moment.',
            reserva: 'If it keeps happening, subscribe on the newsletter page.'
        }
    };

    /** Idioma ativo no momento (o da página principal muda sem recarregar). */
    function idioma() {
        return window.I18n && window.I18n.currentLanguage === 'en' ? 'en' : 'pt';
    }

    function texto(chave) {
        return MENSAGENS[idioma()][chave];
    }

    /* ---------- Turnstile, carregado uma única vez ---------- */
    var cargaTurnstile = null;

    function carregarTurnstile() {
        if (cargaTurnstile) return cargaTurnstile;
        cargaTurnstile = new Promise(function (resolve, reject) {
            if (window.turnstile && window.turnstile.render) return resolve(window.turnstile);
            var limite = setTimeout(function () { reject(new Error('turnstile: tempo esgotado')); }, TEMPO_CARGA_MS);
            window.__enoqueTurnstilePronto = function () {
                clearTimeout(limite);
                resolve(window.turnstile);
            };
            var script = document.createElement('script');
            script.src = TURNSTILE_JS;
            script.async = true;
            script.onerror = function () {
                clearTimeout(limite);
                reject(new Error('turnstile: não carregou'));
            };
            document.head.appendChild(script);
        });
        // Uma falha de carga pode ser tentada de novo no próximo envio
        cargaTurnstile.catch(function () { cargaTurnstile = null; });
        return cargaTurnstile;
    }

    function esperar(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    /**
     * Liga um formulário de inscrição.
     * opcoes.origem: 'home' | 'pagina' (vai no evento do GA)
     * opcoes.mensagem: elemento da região aria-live
     * opcoes.turnstile: elemento onde o widget é criado
     * opcoes.carregar: 'agora' (página dedicada) | 'ao-abrir' (bloco da página principal)
     * opcoes.aparencia: 'always' | 'interaction-only'
     * opcoes.aoAbrir: função chamada na primeira abertura (bloco compacto)
     * opcoes.esconderAoConcluir: esconde o formulário no sucesso (bloco compacto)
     * opcoes.linkReserva: mostra o link para /newsletter/ quando o Turnstile não carrega
     */
    function ligar(form, opcoes) {
        var mensagem = opcoes.mensagem;
        var botao = form.querySelector('[type="submit"]');
        var widget = null;
        var token = null;
        var enviando = false;
        var aberto = false;

        function mostrar(texto_, comReserva) {
            mensagem.textContent = texto_;
            if (comReserva && opcoes.linkReserva) {
                var a = document.createElement('a');
                a.href = '/newsletter/';
                a.textContent = texto('reserva');
                mensagem.appendChild(document.createTextNode(' '));
                mensagem.appendChild(a);
            }
        }

        function criarWidget() {
            return carregarTurnstile().then(function (ts) {
                if (widget !== null) return ts;
                widget = ts.render(opcoes.turnstile, {
                    sitekey: SITEKEY,
                    appearance: opcoes.aparencia || 'always',
                    theme: 'dark',
                    language: idioma() === 'en' ? 'en' : 'pt-BR',
                    callback: function (t) { token = t; },
                    'expired-callback': function () { token = null; },
                    'error-callback': function () { token = null; }
                });
                return ts;
            });
        }

        function abrir() {
            if (aberto) return;
            aberto = true;
            if (opcoes.aoAbrir) opcoes.aoAbrir();
            criarWidget().catch(function () { /* o envio mostra a falha */ });
        }

        function esperarToken() {
            var inicio = Date.now();
            return (function tentar() {
                if (token) return Promise.resolve(token);
                if (Date.now() - inicio >= ESPERA_TOKEN_MS) return Promise.reject(new Error('sem token'));
                return esperar(200).then(tentar);
            })();
        }

        function enviar() {
            var dados = new FormData(form);
            var controle = typeof AbortController === 'function' ? new AbortController() : null;
            var limite = setTimeout(function () { if (controle) controle.abort(); }, TEMPO_ENVIO_MS);
            return fetch(API + '/inscrever', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: controle ? controle.signal : undefined,
                body: JSON.stringify({
                    nome: dados.get('nome') || '',
                    email: dados.get('email') || '',
                    site: dados.get('site') || '',
                    consentimento: form.querySelector('[name="consentimento"]').checked,
                    turnstile: token || ''
                })
            }).then(function (resposta) {
                clearTimeout(limite);
                return resposta.json().catch(function () { return {}; }).then(function (corpo) {
                    return { ok: resposta.ok && corpo.ok === true, erro: corpo.erro };
                });
            }, function (erro) {
                clearTimeout(limite);
                throw erro;
            });
        }

        function concluido() {
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'sign_up', { method: 'newsletter', origem: opcoes.origem });
            }
            form.reset();
            mostrar(texto('sucesso'));
            if (opcoes.esconderAoConcluir) {
                form.hidden = true;
                mensagem.focus();
            }
        }

        if (opcoes.carregar === 'agora') {
            abrir();
        } else {
            var email = form.querySelector('[name="email"]');
            email.addEventListener('focus', abrir);
            email.addEventListener('input', abrir);
            botao.addEventListener('click', abrir);
        }

        form.addEventListener('submit', function (evento) {
            evento.preventDefault();
            if (enviando) return;
            enviando = true;
            botao.disabled = true;
            mostrar(texto('enviando'));

            criarWidget().then(function () {
                return esperarToken().then(function () {
                    return enviar().then(function (resultado) {
                        if (resultado.ok) concluido();
                        else mostrar(resultado.erro || texto('falha'));
                    }, function () {
                        mostrar(texto('falha'));
                    });
                }, function () {
                    mostrar(texto('falha'));
                });
            }, function () {
                mostrar(texto('falha'), true);
            }).then(function () {
                enviando = false;
                botao.disabled = false;
                token = null;
                if (widget !== null && window.turnstile) window.turnstile.reset(widget);
            });
        });
    }

    window.enoqueNewsletter = { ligar: ligar };
})();
