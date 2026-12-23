/* ORKA · Relevo: o painel de exemplo entra inclinado e se endireita conforme a página rola.
   Com o mouse por perto ele inclina de leve; com o mouse em cima fica reto, para clicar sem errar. */
(function () {
  var raiz = document.querySelector("[data-relevo]");
  if (!raiz || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var painel = raiz.firstElementChild;
  // o painel tem a própria animação de entrada; a inclinação vai num invólucro por dentro do relevo
  var palco = document.createElement("div");
  palco.className = "relevo-palco";
  raiz.insertBefore(palco, painel);
  palco.appendChild(painel);

  var fino = window.matchMedia("(pointer: fine)").matches;
  var mouse = { x: 0, y: 0, dentro: false, perto: false };
  var atual = { rx: 0, ry: 0, s: 1 }, rodando = false;

  function alvo() {
    var r = palco.getBoundingClientRect();
    // 0 quando o topo do painel está no fim da tela, 1 quando ele chega a um terço da altura
    var p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.66)));
    var entrada = 1 - p;
    var rx = 8 * entrada, ry = 0, s = 0.97 + 0.03 * p;
    if (fino && mouse.perto && !mouse.dentro && p > 0.95) {
      var nx = (mouse.x - (r.left + r.width / 2)) / (r.width / 2);
      var ny = (mouse.y - (r.top + r.height / 2)) / (r.height / 2);
      nx = Math.max(-1, Math.min(1, nx)); ny = Math.max(-1, Math.min(1, ny));
      ry = nx * 3; rx += -ny * 2;
    }
    return { rx: rx, ry: ry, s: s };
  }
  function passo() {
    var a = alvo(), k = 0.1;
    atual.rx += (a.rx - atual.rx) * k;
    atual.ry += (a.ry - atual.ry) * k;
    atual.s += (a.s - atual.s) * k;
    palco.style.transform = "rotateX(" + atual.rx.toFixed(3) + "deg) rotateY(" + atual.ry.toFixed(3) + "deg) scale(" + atual.s.toFixed(4) + ")";
    if (Math.abs(a.rx - atual.rx) + Math.abs(a.ry - atual.ry) + Math.abs(a.s - atual.s) * 50 > 0.01) requestAnimationFrame(passo);
    else rodando = false;
  }
  function pedir() { if (!rodando) { rodando = true; requestAnimationFrame(passo); } }

  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  if (fino) {
    addEventListener("pointermove", function (e) {
      var r = palco.getBoundingClientRect();
      mouse.x = e.clientX; mouse.y = e.clientY;
      mouse.dentro = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      mouse.perto = e.clientY > r.top - 260 && e.clientY < r.bottom + 120;
      pedir();
    }, { passive: true });
  }
  var a0 = alvo(); atual = a0;
  palco.style.transform = "rotateX(" + a0.rx + "deg) scale(" + a0.s + ")";
})();
