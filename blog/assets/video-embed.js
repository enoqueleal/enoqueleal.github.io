// Vídeos sob demanda (shortcode `video`): a página mostra só a capa do vídeo (i.ytimg.com).
// O player do YouTube (domínio youtube-nocookie.com) só é carregado quando o leitor clica.
(function () {
  // Sem capa em alta resolução, o YouTube responde com um cinza de 120×90 (ou 404):
  // nesse caso, usa a hqdefault, que existe para todo vídeo.
  function useFallback(img) {
    var fallback = img.dataset.fallback;
    if (fallback && img.src !== fallback) img.src = fallback;
  }
  function checkThumb(img) {
    if (img.naturalWidth > 0 && img.naturalWidth <= 120) useFallback(img);
  }

  document.querySelectorAll(".video-embed-frame[data-video-id]").forEach(function (frame) {
    var play = frame.querySelector(".video-embed-play");
    if (!play) return;
    play.setAttribute("role", "button");

    var thumb = play.querySelector("img[data-fallback]");
    if (thumb) {
      thumb.addEventListener("error", function () { useFallback(thumb); });
      thumb.addEventListener("load", function () { checkThumb(thumb); });
      if (thumb.complete) {
        if (thumb.naturalWidth === 0 && thumb.currentSrc) useFallback(thumb);
        else checkThumb(thumb);
      }
    }

    function load(event) {
      event.preventDefault();
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(frame.dataset.videoId) + "?autoplay=1&rel=0";
      iframe.title = frame.dataset.videoTitle;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.replaceChildren(iframe);
      iframe.focus();
    }

    play.addEventListener("click", load);
    // role="button": Espaço também ativa, como num botão.
    play.addEventListener("keydown", function (event) {
      if (event.key === " ") load(event);
    });
  });
})();
