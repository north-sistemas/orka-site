// Botão flutuante do WhatsApp: abre a conversa com a ORKA em qualquer página do site.
(function () {
  var NUMERO = "5516992407453";
  var css = document.createElement("style");
  css.textContent =
    ".zap-flutuante{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:60;width:58px;height:58px;border-radius:50%;" +
    "display:grid;place-items:center;background:#25D366;color:#fff;box-shadow:0 10px 26px rgba(7,18,20,.28),0 2px 6px rgba(7,18,20,.18);text-decoration:none;" +
    "transition:transform .2s ease,box-shadow .2s ease;animation:zap-entra .5s ease .8s both}" +
    ".zap-flutuante:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 14px 32px rgba(7,18,20,.32),0 2px 6px rgba(7,18,20,.18)}" +
    ".zap-flutuante:focus-visible{outline:3px solid #34d3b1;outline-offset:3px}" +
    ".zap-flutuante svg{width:30px;height:30px}" +
    ".zap-flutuante .zap-dica{position:absolute;right:70px;white-space:nowrap;background:#0b1b1e;color:#fff;font:600 13px/1 Inter,system-ui,sans-serif;padding:10px 12px;border-radius:12px;" +
    "opacity:0;transform:translateX(6px);pointer-events:none;transition:opacity .2s,transform .2s}" +
    ".zap-flutuante:hover .zap-dica,.zap-flutuante:focus-visible .zap-dica{opacity:1;transform:none}" +
    "@keyframes zap-entra{from{opacity:0;transform:translateY(14px) scale(.8)}to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.zap-flutuante{animation:none;transition:none}}" +
    "@media print{.zap-flutuante{display:none}}";
  document.head.appendChild(css);

  var a = document.createElement("a");
  a.className = "zap-flutuante";
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", "Falar com a ORKA no WhatsApp");
  a.innerHTML =
    '<span class="zap-dica">Fale com a gente</span>' +
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.3.66 4.45 1.8 6.27L4 29l7.98-1.77a12.07 12.07 0 0 0 4.06.7h.01C22.68 27.93 28 22.57 28 15.96 28 9.36 22.68 3 16.04 3Zm0 22.9h-.01c-1.3 0-2.58-.26-3.77-.76l-.27-.11-4.74 1.05 1.02-4.6-.18-.29a9.88 9.88 0 0 1-1.6-5.4c0-5.5 4.5-9.97 10.04-9.97 5.53 0 9.95 4.47 9.95 9.97 0 5.5-4.47 10.1-10.44 10.1Zm5.5-7.43c-.3-.15-1.78-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.46-2.42-1.48-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.25-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.62.72.23 1.37.2 1.88.12.57-.08 1.78-.72 2.03-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg>';

  function link() {
    var texto = "Olá! Vim pelo site e quero conhecer a ORKA.";
    try { var ind = localStorage.getItem("orka-indicacao"); if (ind) texto += "\n\nIndicado por: " + ind; } catch (e) {}
    return "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto);
  }
  a.href = link();
  a.addEventListener("click", function () { a.href = link(); });
  document.body.appendChild(a);
})();
