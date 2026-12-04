// Preferências compartilhadas entre enoque.dev, blog.enoque.dev e o quiz.
// Contrato (spec shared-preferences), o mesmo nos dois repositórios:
//   - preferredLanguage: 'pt' | 'en'; preferredTheme: 'auto' | 'light' | 'dark'.
//   - Gravação: cookie com o mesmo nome (Domain=enoque.dev em enoque.dev e
//     subdomínios; sem Domain fora dele, como em localhost) e localStorage.
//   - Leitura: cookie; senão localStorage, migrando o valor válido para o cookie.
//   - Valor legado 'pt-BR' vira 'pt'. Valores inválidos são ignorados.
//   - Cookies ou localStorage bloqueados nunca geram erro.
// Expõe window.enoquePrefs = { get(chave), set(chave, valor) }.
(function () {
  "use strict";
  var VALID = {
    preferredLanguage: ["pt", "en"],
    preferredTheme: ["auto", "light", "dark"]
  };
  var LEGACY = { "pt-BR": "pt" };
  var ONE_YEAR = 31536000;
  var host = location.hostname;
  var domain = host === "enoque.dev" || /\.enoque\.dev$/.test(host) ? "; Domain=enoque.dev" : "";
  var secure = location.protocol === "https:" ? "; Secure" : "";

  function normalize(key, value) {
    if (value == null || !VALID[key]) return null;
    value = LEGACY[value] || value;
    return VALID[key].indexOf(value) >= 0 ? value : null;
  }

  function readCookie(key) {
    try {
      var match = document.cookie.match(new RegExp("(?:^|; )" + key + "=([^;]*)"));
      return match ? decodeURIComponent(match[1]) : null;
    } catch (e) {
      return null;
    }
  }

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function set(key, value) {
    value = normalize(key, value);
    if (!value) return;
    try {
      document.cookie = key + "=" + encodeURIComponent(value) + "; Path=/; Max-Age=" + ONE_YEAR +
        "; SameSite=Lax" + domain + secure;
    } catch (e) {}
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function get(key) {
    var raw = readCookie(key);
    var value = normalize(key, raw);
    if (!value) {
      raw = readStorage(key);
      value = normalize(key, raw);
      if (!value) return null;
      set(key, value);
    } else if (value !== raw) {
      set(key, value);
    }
    return value;
  }

  window.enoquePrefs = { get: get, set: set };
})();
