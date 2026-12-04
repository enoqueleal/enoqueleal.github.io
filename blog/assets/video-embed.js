// Vídeos sob demanda (shortcode `video`): a página mostra só a miniatura local.
// O player do YouTube (domínio youtube-nocookie.com) só é carregado quando o leitor clica.
(function () {
  document.querySelectorAll(".video-embed-frame[data-video-id]").forEach(function (frame) {
    var play = frame.querySelector(".video-embed-play");
    if (!play) return;
    play.setAttribute("role", "button");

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
