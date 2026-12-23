/* ORKA · outras demonstrações em cima do painel de exemplo:
   bancada no celular, análise de vendas e estoque. Tudo com dados de exemplo, sem servidor. */
(function () {
  var figura = document.querySelector(".painel-previa");
  var painel = document.getElementById("demo");
  if (!figura || !painel) return;

  var endereco = figura.querySelector(".painel-endereco");
  var calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DEMOS = [
    { id: "gestor", nome: "Painel do gestor", end: "app.usaorka.com.br · Painel do gestor" },
    { id: "bancada", nome: "Bancada no celular", end: "app.usaorka.com.br · Bancada" },
    { id: "analise", nome: "Análise de vendas", end: "app.usaorka.com.br · Análise" },
    { id: "estoque", nome: "Estoque", end: "app.usaorka.com.br · Estoque" }
  ];
  var ICONE = {
    gestor: '<rect x="3.5" y="3.5" width="7" height="8" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="14.5" width="7" height="6" rx="1.5"/>',
    bancada: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
    analise: '<path d="M3 17l5.5-6 4 3.5L21 6"/><path d="M15 6h6v6"/>',
    estoque: '<path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5v8"/>'
  };
  function ic(n, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 16) + '" height="' + (s || 16) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONE[n] + "</svg>"; }

  // ---------- menu em cima do painel ----------
  var menu = document.createElement("div");
  menu.className = "demos-menu revelar";
  menu.setAttribute("role", "tablist");
  menu.setAttribute("aria-label", "Escolha a demonstração");
  menu.innerHTML = '<span class="demos-pilula" aria-hidden="true"></span>' + DEMOS.map(function (d) {
    return '<button type="button" role="tab" data-demo="' + d.id + '" aria-selected="' + (d.id === "gestor") + '">' + ic(d.id) + "<span>" + d.nome + "</span></button>";
  }).join("");
  figura.parentNode.insertBefore(menu, figura);
  setTimeout(function () { menu.classList.add("visivel"); }, 60);

  var palcos = { gestor: painel };
  DEMOS.slice(1).forEach(function (d) {
    var el = document.createElement("div");
    el.className = "demo-x";
    el.dataset.demo = d.id;
    el.hidden = true;
    painel.parentNode.insertBefore(el, painel.nextSibling);
    palcos[d.id] = el;
  });
  var montado = {}, atual = "gestor";

  function pilula() {
    var b = menu.querySelector('[data-demo="' + atual + '"]'), p = menu.querySelector(".demos-pilula");
    p.style.width = b.offsetWidth + "px";
    p.style.transform = "translateX(" + b.offsetLeft + "px)";
  }
  function trocar(id) {
    if (id === atual) return;
    var antes = palcos[atual], depois = palcos[id];
    atual = id;
    menu.querySelectorAll("[data-demo]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.demo === id ? "true" : "false"); });
    pilula();
    if (endereco) endereco.textContent = DEMOS.filter(function (d) { return d.id === id; })[0].end;
    if (!montado[id] && MONTAR[id]) { MONTAR[id](depois); montado[id] = true; }
    antes.hidden = true;
    depois.hidden = false;
    if (!calmo) { depois.classList.remove("demos-entra"); void depois.offsetWidth; depois.classList.add("demos-entra"); }
  }
  menu.addEventListener("click", function (e) { var b = e.target.closest("[data-demo]"); if (b) trocar(b.dataset.demo); });
  menu.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var ids = DEMOS.map(function (d) { return d.id; }), i = ids.indexOf(atual) + (e.key === "ArrowRight" ? 1 : -1);
    i = (i + ids.length) % ids.length; trocar(ids[i]); menu.querySelector('[data-demo="' + ids[i] + '"]').focus();
  });
  addEventListener("resize", pilula);
  if (document.fonts) document.fonts.ready.then(pilula);
  requestAnimationFrame(pilula);

  function toast(raiz, txt) {
    var t = raiz.querySelector(".dx-toast");
    t.textContent = txt;
    t.classList.remove("on"); void t.offsetWidth; t.classList.add("on");
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  var MONTAR = {};

  // ---------- Bancada no celular ----------
  MONTAR.bancada = function (raiz) {
    var ETAPA = ["Separação", "Produção", "Revisão", "Pronto"];
    var COR = ["#8a9aa1", "#4c8dff", "#a07bff", "#34c38f"];
    var fila = [
      { n: "1845", cli: "Ana Clara Rocha", peca: "Anel de formatura · Ouro 18k", e: 1, prev: "02/12" },
      { n: "1823", cli: "Mariana Souza", peca: "Aliança lisa 3mm · Ouro 18k", e: 1, prev: "28/11", atraso: true },
      { n: "1856", cli: "Carlos Eduardo", peca: "Aliança com pedra 5mm · Ouro", e: 1, prev: "05/12" },
      { n: "1861", cli: "Bianca Teixeira", peca: "Aparador meia-aliança · Ouro 18k", e: 1, prev: "04/12" }
    ];
    var reserva = [
      { n: "1866", cli: "Marcos Vieira", peca: "Par de alianças retas 4mm · Prata 995", e: 1, prev: "09/12" },
      { n: "1868", cli: "Clara Ribeiro", peca: "Solitário fino · Ouro 18k", e: 1, prev: "10/12" }
    ];
    var feitos = 0;
    raiz.innerHTML =
      '<div class="dx dx-bancada">' +
        '<div class="dx-texto"><p class="dx-etiqueta">Bancada no celular</p><h3>Cada pessoa vê só os pedidos que estão com ela.</h3>' +
        '<p>Terminou a parte dela, bipa ou toca em "Terminei". O pedido vai sozinho para a próxima etapa e o gestor vê na hora.</p>' +
        '<ul class="dx-dicas"><li>Toque em <b>Terminei</b> num pedido</li><li>Ou use o <b>Bipar</b> embaixo da tela</li></ul></div>' +
        '<div class="dx-cel"><div class="dx-cel-tela">' +
          '<div class="dx-cel-topo"><span>14:32</span><span class="dx-cel-ilha"></span><span>100%</span></div>' +
          '<div class="dx-cel-ola"><div><small>Bancada do Otávio</small><b>Bom dia, Otávio</b></div><span class="dx-cel-av">O</span></div>' +
          '<div class="dx-cel-resumo"><div><b data-qtd>4</b><small>com você</small></div><div><b data-feitos>0</b><small>terminados hoje</small></div><div><b class="dx-vermelho" data-atraso>1</b><small>atrasado</small></div></div>' +
          '<div class="dx-cel-lista" data-lista></div>' +
          '<button type="button" class="dx-cel-bipar" data-bipar><span class="dx-codigo" aria-hidden="true"><i></i></span>Bipar pedido</button>' +
        '</div></div>' +
      '</div><div class="dx-toast" role="status" aria-live="polite"></div>';
    var lista = raiz.querySelector("[data-lista]");
    function cartao(p) {
      return '<article class="dx-ped' + (p.atraso ? " atraso" : "") + '" data-n="' + p.n + '">' +
        '<div class="dx-ped-topo"><b>#' + p.n + '</b><span class="dx-etapa" style="--c:' + COR[p.e] + '">' + ETAPA[p.e] + "</span></div>" +
        "<p>" + p.cli + "</p><small>" + p.peca + "</small>" +
        '<div class="dx-ped-pe"><span class="' + (p.atraso ? "dx-vermelho" : "") + '">' + (p.atraso ? "Atrasado · " : "Entrega ") + p.prev + '</span><button type="button" data-terminei="' + p.n + '">Terminei</button></div></article>';
    }
    function desenhar() {
      lista.innerHTML = fila.length ? fila.map(cartao).join("") :
        '<div class="dx-vazio"><b>Tudo feito por aqui.</b><small>Nenhum pedido com você agora.</small><button type="button" data-mais>Pegar mais pedidos</button></div>';
      raiz.querySelector("[data-qtd]").textContent = fila.length;
      raiz.querySelector("[data-feitos]").textContent = feitos;
      raiz.querySelector("[data-atraso]").textContent = fila.filter(function (p) { return p.atraso; }).length;
    }
    function terminar(n) {
      var i = fila.findIndex(function (p) { return p.n === n; });
      if (i < 0) return;
      var el = lista.querySelector('[data-n="' + n + '"]');
      var p = fila[i];
      el.classList.add("sai");
      setTimeout(function () {
        fila.splice(i, 1); feitos++; desenhar();
        toast(raiz, "#" + p.n + " foi para a Revisão. O gestor já está vendo.");
      }, calmo ? 0 : 420);
    }
    raiz.addEventListener("click", function (e) {
      var t = e.target.closest("[data-terminei]"); if (t) return terminar(t.dataset.terminei);
      if (e.target.closest("[data-mais]")) { fila = reserva.splice(0, 2); if (!fila.length) { fila = [{ n: "1870", cli: "Paula Moreira", peca: "Aliança fosca 4mm · Ouro 18k", e: 1, prev: "11/12" }]; } desenhar(); return; }
      var b = e.target.closest("[data-bipar]");
      if (b && fila.length && !b.classList.contains("lendo")) {
        b.classList.add("lendo");
        setTimeout(function () { b.classList.remove("lendo"); terminar(fila[0].n); }, calmo ? 0 : 900);
      }
    });
    desenhar();
  };

  // ---------- Análise de vendas ----------
  MONTAR.analise = function (raiz) {
    // dados de exemplo fixos: 30 dias, um número por dia
    var DIAS = [100, 118, 124, 112, 168, 170, 196, 182, 174, 180, 182, 180, 160, 176, 166, 196, 188, 162, 170, 205, 158, 175, 171, 182, 190, 166, 177, 168, 160, 174];
    var NOMES_MES = ["nov", "dez"];
    function rotulo(i) { var d = i + 1; return d <= 30 ? (d + 0) + " " + NOMES_MES[0] : (d - 30) + " " + NOMES_MES[1]; }
    var estado = { periodo: 14, tipo: "linha", foco: -1 };
    raiz.innerHTML =
      '<div class="dx dx-analise">' +
        '<section class="dx-grafico" data-grafico>' +
          '<div class="dx-g-topo"><div class="dx-g-tit"><b>Total de pedidos</b><div class="dx-g-tipo" role="group" aria-label="Tipo de gráfico">' +
            '<button type="button" data-tipo="linha" aria-label="Linha" class="on"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 17l5-6 4 3 8-9"/></svg></button>' +
            '<button type="button" data-tipo="barras" aria-label="Barras"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20V11M10 20V5M15 20v-8M20 20v-5"/></svg></button></div></div>' +
            '<div class="dx-g-per"><span class="dx-g-var" data-var></span><div class="dx-sel"><button type="button" data-per-btn aria-haspopup="listbox" aria-expanded="false"><span data-per-txt>Últimos 14 dias</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button>' +
            '<ul role="listbox" data-per-lista><li data-per="7">Últimos 7 dias</li><li data-per="14">Últimos 14 dias</li><li data-per="30">Últimos 30 dias</li></ul></div></div></div>' +
          '<div class="dx-g-corpo"><div class="dx-g-total" data-total></div><div class="dx-g-area" data-area><svg data-svg preserveAspectRatio="none"></svg><div class="dx-g-balao" data-balao hidden></div></div></div>' +
          '<div class="dx-g-pe"><span><b class="dx-verde" data-hoje>+4</b> hoje</span><span data-mmm></span></div>' +
        "</section>" +
        '<section class="dx-cartao"><b class="dx-c-tit">Produtos que mais vendem</b><small>Curva ABC dos últimos 30 dias</small><ol class="dx-abc">' +
          [["Aliança lisa 3mm", "A", 38], ["Solitário clássico", "A", 24], ["Par de alianças de namoro", "B", 14], ["Anel de formatura", "B", 11], ["Pingente coração", "C", 7], ["Aparador cravejado", "C", 6]].map(function (r, i) {
            return '<li style="--v:' + r[2] / 38 + ';--i:' + i + '"><span>' + r[0] + '</span><em class="dx-abc-' + r[1].toLowerCase() + '">' + r[1] + "</em><i></i><b>" + r[2] + "</b></li>";
          }).join("") +
        "</ol></section>" +
        '<section class="dx-cartao"><b class="dx-c-tit">Vendedoras no mês</b><small>Pedidos e meta de cada uma</small><ul class="dx-vend">' +
          [["Helena", 64, 70], ["Bianca", 58, 60], ["Lívia", 41, 50]].map(function (r, i) {
            return '<li style="--v:' + Math.min(1, r[1] / r[2]) + ';--i:' + i + '"><span class="dx-vend-av">' + r[0][0] + "</span><div><p><b>" + r[0] + "</b><small>" + r[1] + " de " + r[2] + "</small></p><i></i></div></li>";
          }).join("") +
        "</ul></section>" +
      '</div><div class="dx-toast" role="status" aria-live="polite"></div>';

    var area = raiz.querySelector("[data-area]"), svg = raiz.querySelector("[data-svg]"), balao = raiz.querySelector("[data-balao]");
    var anim = null;
    function serie(p) { return DIAS.slice(30 - p); }
    function fmt(n) { return n >= 1000 ? (n / 1000).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " mil" : String(n); }
    function totalAnimado(fim) {
      var el = raiz.querySelector("[data-total]"), ini = +(el.dataset.v || 0), t0 = performance.now();
      el.dataset.v = fim;
      if (calmo) { el.textContent = fmt(fim); return; }
      (function q(t) { var k = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(ini + (fim - ini) * e)); if (k < 1) requestAnimationFrame(q); })(t0);
    }
    function desenhar(animar) {
      var s = serie(estado.periodo), W = area.clientWidth, H = area.clientHeight;
      if (!W || !H) return;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      var max = Math.max.apply(null, s) * 1.08, min = 0;
      var px = function (i) { return s.length === 1 ? W / 2 : (i / (s.length - 1)) * W; };
      var py = function (v) { return H - 8 - ((v - min) / (max - min)) * (H - 26); };
      var html = '<defs><linearGradient id="dx-gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--dx-cor)" stop-opacity=".28"/><stop offset="1" stop-color="var(--dx-cor)" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="dx-gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--dx-cor)"/><stop offset="1" stop-color="var(--dx-cor)" stop-opacity=".35"/></linearGradient>' +
        '<pattern id="dx-pts" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,.06)"/></pattern></defs><rect width="100%" height="100%" fill="url(#dx-pts)"/>';
      if (estado.tipo === "linha") {
        // curva suave (Catmull-Rom para Bézier)
        var d = "M" + px(0) + " " + py(s[0]);
        for (var i = 0; i < s.length - 1; i++) {
          var p0 = [px(Math.max(0, i - 1)), py(s[Math.max(0, i - 1)])], p1 = [px(i), py(s[i])], p2 = [px(i + 1), py(s[i + 1])], p3 = [px(Math.min(s.length - 1, i + 2)), py(s[Math.min(s.length - 1, i + 2)])];
          d += " C" + (p1[0] + (p2[0] - p0[0]) / 6) + " " + (p1[1] + (p2[1] - p0[1]) / 6) + " " + (p2[0] - (p3[0] - p1[0]) / 6) + " " + (p2[1] - (p3[1] - p1[1]) / 6) + " " + p2[0] + " " + p2[1];
        }
        html += '<path class="dx-area-p" d="' + d + " L" + W + " " + H + " L0 " + H + ' Z" fill="url(#dx-gl)"/><path class="dx-linha-p" d="' + d + '" fill="none" stroke="var(--dx-cor)" stroke-width="2.4" stroke-linecap="round"/>';
        html += '<line class="dx-mira" x1="0" x2="0" y1="0" y2="' + H + '" style="display:none"/><circle class="dx-ponto" r="6" style="display:none"/>';
      } else {
        var gap = Math.max(3, Math.min(14, (W / s.length) * 0.28)), bw = (W - gap * (s.length - 1)) / s.length;
        s.forEach(function (v, i) {
          var x = i * (bw + gap), y = py(v);
          html += '<rect class="dx-barra" data-i="' + i + '" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (H - y) + '" rx="' + Math.min(6, bw / 3) + '" fill="url(#dx-gb)" style="--d:' + i * (0.5 / s.length) + 's"/>';
        });
      }
      svg.innerHTML = html;
      if (animar && !calmo) {
        var lp = svg.querySelector(".dx-linha-p");
        if (lp) { var L = lp.getTotalLength(); lp.style.strokeDasharray = L; lp.style.strokeDashoffset = L; lp.getBoundingClientRect(); lp.style.transition = "stroke-dashoffset .9s cubic-bezier(.22,1,.36,1)"; lp.style.strokeDashoffset = 0; svg.querySelector(".dx-area-p").classList.add("dx-sobe"); }
        svg.querySelectorAll(".dx-barra").forEach(function (b) { b.classList.add("dx-cresce"); });
      }
      var total = s.reduce(function (a, b) { return a + b; }, 0);
      totalAnimado(total);
      var ant = DIAS.slice(Math.max(0, 30 - 2 * estado.periodo), 30 - estado.periodo);
      var var_ = ant.length ? ((s.reduce(function (a, b) { return a + b; }, 0) / s.length) / (ant.reduce(function (a, b) { return a + b; }, 0) / ant.length) - 1) * 100 : 0;
      var vEl = raiz.querySelector("[data-var]");
      vEl.className = "dx-g-var" + (var_ > 0.5 ? " sobe" : var_ < -0.5 ? " desce" : "");
      vEl.innerHTML = (var_ > 0.5 ? "&uarr; " : var_ < -0.5 ? "&darr; " : "&rarr; ") + Math.abs(var_).toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + "%";
      raiz.querySelector("[data-mmm]").innerHTML = "<b>" + Math.max.apply(null, s) + "</b> máx · <b>" + Math.min.apply(null, s) + "</b> mín · <b>" + Math.round(total / s.length) + "</b> média";
      raiz.querySelector("[data-grafico]").classList.toggle("dx-verde-on", var_ > 0.5);
    }
    function focar(clientX) {
      var s = serie(estado.periodo), r = area.getBoundingClientRect(), W = r.width, H = r.height;
      var i = Math.round(((clientX - r.left) / W) * (s.length - 1));
      if (estado.tipo === "barras") i = Math.floor(((clientX - r.left) / W) * s.length);
      i = Math.max(0, Math.min(s.length - 1, i));
      var max = Math.max.apply(null, s) * 1.08;
      var x = estado.tipo === "barras" ? (i + 0.5) * (W / s.length) : (i / (s.length - 1)) * W;
      var y = H - 8 - (s[i] / max) * (H - 26);
      var dia = 30 - s.length + i;
      balao.hidden = false;
      balao.innerHTML = "<b>" + s[i] + " pedidos</b><small>" + rotulo(dia) + " 2026</small>";
      balao.style.left = Math.min(W - 70, Math.max(70, x)) + "px";
      balao.style.top = Math.max(0, y - 64) + "px";
      var m = svg.querySelector(".dx-mira"), pt = svg.querySelector(".dx-ponto");
      if (m) { m.style.display = ""; m.setAttribute("x1", x); m.setAttribute("x2", x); pt.style.display = ""; pt.setAttribute("cx", x); pt.setAttribute("cy", y); }
      svg.querySelectorAll(".dx-barra").forEach(function (b) { b.classList.toggle("on", +b.dataset.i === i); });
    }
    area.addEventListener("pointermove", function (e) { focar(e.clientX); });
    area.addEventListener("pointerdown", function (e) { focar(e.clientX); });
    area.addEventListener("pointerleave", function () { balao.hidden = true; var m = svg.querySelector(".dx-mira"); if (m) { m.style.display = "none"; svg.querySelector(".dx-ponto").style.display = "none"; } svg.querySelectorAll(".dx-barra.on").forEach(function (b) { b.classList.remove("on"); }); });

    raiz.querySelectorAll("[data-tipo]").forEach(function (b) {
      b.addEventListener("click", function () {
        estado.tipo = b.dataset.tipo;
        raiz.querySelectorAll("[data-tipo]").forEach(function (x) { x.classList.toggle("on", x === b); });
        desenhar(true);
      });
    });
    var sel = raiz.querySelector(".dx-sel"), selBtn = raiz.querySelector("[data-per-btn]");
    selBtn.addEventListener("click", function () { var a = sel.classList.toggle("aberta"); selBtn.setAttribute("aria-expanded", a); });
    raiz.querySelectorAll("[data-per]").forEach(function (li) {
      li.setAttribute("role", "option");
      li.addEventListener("click", function () {
        estado.periodo = +li.dataset.per;
        raiz.querySelector("[data-per-txt]").textContent = li.textContent;
        raiz.querySelectorAll("[data-per]").forEach(function (x) { x.setAttribute("aria-selected", x === li); });
        sel.classList.remove("aberta"); selBtn.setAttribute("aria-expanded", "false");
        desenhar(true);
      });
    });
    raiz.querySelector('[data-per="14"]').setAttribute("aria-selected", "true");
    document.addEventListener("pointerdown", function (e) { if (!sel.contains(e.target)) { sel.classList.remove("aberta"); selBtn.setAttribute("aria-expanded", "false"); } });
    requestAnimationFrame(function () { desenhar(true); });
    addEventListener("resize", function () { if (!raiz.hidden) desenhar(false); });
  };

  // ---------- Estoque ----------
  MONTAR.estoque = function (raiz) {
    var itens = [
      { nome: "Ouro 18k", un: "g", tem: 412, min: 150, passo: 40 },
      { nome: "Prata 995", un: "g", tem: 1840, min: 600, passo: 180 },
      { nome: "Zircônia 2mm", un: "un", tem: 96, min: 80, passo: 12 },
      { nome: "Caixinha de veludo", un: "un", tem: 38, min: 30, passo: 6 },
      { nome: "Banho de ródio", un: "ml", tem: 260, min: 120, passo: 30 },
      { nome: "Lixa d'água 1200", un: "un", tem: 22, min: 10, passo: 4 }
    ];
    itens.forEach(function (it) { it.max = it.tem * 1.25; });
    raiz.innerHTML =
      '<div class="dx dx-estoque">' +
        '<section class="dx-cartao dx-est-lista"><div class="dx-est-topo"><div><b class="dx-c-tit">Estoque de material</b><small>Toque em <b>Usar</b> para dar baixa, como a bancada faz ao produzir.</small></div><span class="dx-est-alerta" data-alerta hidden></span></div><div data-itens></div></section>' +
        '<section class="dx-cartao dx-est-compras"><b class="dx-c-tit">Lista de compras</b><small>Entra sozinho o que passou do mínimo.</small><ul data-compras></ul>' +
        '<button type="button" class="dx-est-mandar" data-mandar disabled>Mandar lista por e-mail</button></section>' +
      '</div><div class="dx-toast" role="status" aria-live="polite"></div>';
    function f(n, un) { return (un === "g" && n >= 1000 ? (n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " kg" : n.toLocaleString("pt-BR") + " " + un); }
    function desenhar() {
      raiz.querySelector("[data-itens]").innerHTML = itens.map(function (it, i) {
        var baixo = it.tem <= it.min;
        return '<div class="dx-est-item' + (baixo ? " baixo" : "") + '"><div class="dx-est-nome"><b>' + it.nome + "</b><small>mínimo " + f(it.min, it.un) + "</small></div>" +
          '<div class="dx-est-barra"><i style="width:' + Math.max(2, (it.tem / it.max) * 100) + '%"></i><em style="left:' + (it.min / it.max) * 100 + '%"></em></div>' +
          '<span class="dx-est-qtd">' + f(it.tem, it.un) + (baixo ? '<small>Acabando</small>' : "") + '</span><button type="button" data-usar="' + i + '"' + (it.tem <= 0 ? " disabled" : "") + ">Usar</button></div>";
      }).join("");
      var falta = itens.filter(function (it) { return it.tem <= it.min; });
      raiz.querySelector("[data-compras]").innerHTML = falta.length ? falta.map(function (it) {
        return "<li><b>" + it.nome + "</b><span>comprar " + f(Math.round(it.max - it.tem), it.un) + "</span></li>";
      }).join("") : '<li class="dx-est-vazia">Nada para comprar agora.</li>';
      raiz.querySelector("[data-mandar]").disabled = !falta.length;
      var al = raiz.querySelector("[data-alerta]");
      al.hidden = !falta.length;
      al.textContent = falta.length + (falta.length === 1 ? " material acabando" : " materiais acabando");
    }
    raiz.addEventListener("click", function (e) {
      var b = e.target.closest("[data-usar]");
      if (b) {
        var it = itens[+b.dataset.usar], antes = it.tem <= it.min;
        it.tem = Math.max(0, it.tem - it.passo);
        desenhar();
        if (!antes && it.tem <= it.min) toast(raiz, it.nome + " passou do mínimo. Entrou na lista de compras.");
        return;
      }
      if (e.target.closest("[data-mandar]")) {
        toast(raiz, "Lista enviada para o e-mail de compras da fábrica.");
        itens.forEach(function (it) { if (it.tem <= it.min) it.tem = Math.round(it.max * 0.9); });
        setTimeout(desenhar, 900);
      }
    });
    desenhar();
  };
})();
