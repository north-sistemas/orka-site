/* ORKA · Esteira: duas fileiras de cartões de recursos que correm em sentidos opostos conforme a página rola. */
(function () {
  var raiz = document.querySelector("[data-esteira]");
  if (!raiz) return;

  var I = {
    barras: '<path d="M4 5v14M7 5v14M10 5v14M14 5v14M17 5v14M20 5v14"/>',
    celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
    lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    balanca: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z"/>',
    caixa: '<path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5v8"/>',
    elo: '<path d="M9.5 14.5l5-5"/><path d="M11 6.5l1.6-1.6a4 4 0 0 1 5.6 5.6L16.6 12M13 17.5l-1.6 1.6a4 4 0 0 1-5.6-5.6L7.4 12"/>',
    caminhao: '<path d="M2.5 6h11v10h-11zM13.5 10h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    confere: '<path d="M4 12.5l4.5 4.5L20 6.5"/>',
    calendario: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    painel: '<rect x="3.5" y="3.5" width="7" height="8" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="14.5" width="7" height="6" rx="1.5"/>',
    tv: '<rect x="2.5" y="4.5" width="19" height="12.5" rx="2"/><path d="M8 20.5h8"/>',
    sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    balao: '<path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5h-2.5z"/>',
    lua: '<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/>',
    grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    linha: '<path d="M3 17l5.5-6 4 3.5L21 6"/><path d="M15 6h6v6"/>',
    cadeado: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    telas: '<rect x="2.5" y="4.5" width="8.5" height="15" rx="1.5"/><rect x="13" y="4.5" width="8.5" height="15" rx="1.5"/>'
  };

  var MINI = {
    barras: '<div class="est-mini est-barcode" aria-hidden="true"></div><span class="est-pill">Bancada → Revisão</span>',
    revisao: '<div class="est-mini est-pills" aria-hidden="true"><span class="ok">Aprovada</span><span class="volta">Voltou: pedra solta</span></div>',
    estoque: '<div class="est-mini est-nivel" aria-hidden="true"><i style="--v:.18"></i><b>18%</b></div>',
    tiny: '<div class="est-mini est-pills" aria-hidden="true"><span class="ok">Só leitura</span><span>Pedidos · Clientes · Produtos</span></div>',
    painel: '<svg class="est-mini est-spark" viewBox="0 0 200 44" aria-hidden="true"><path d="M0 34 C20 30 30 14 50 18 S80 36 100 26 130 6 150 10 180 22 200 12"/></svg>',
    tv: '<div class="est-mini est-nivel est-meta" aria-hidden="true"><i style="--v:.86"></i><b>86 de 100</b></div>',
    alertas: '<div class="est-mini est-avisos" aria-hidden="true"><span class="ama"></span><span class="ver"></span><span></span></div>',
    recados: '<div class="est-mini est-avatares" aria-hidden="true"><i>AR</i><i>BC</i><i>DF</i><i class="mais">+3</i></div>',
    analise: '<div class="est-mini est-colunas" aria-hidden="true"><i style="--v:.95"></i><i style="--v:.7"></i><i style="--v:.52"></i><i style="--v:.34"></i><i style="--v:.2"></i><i style="--v:.12"></i></div>',
    permissoes: '<div class="est-mini est-chaves" aria-hidden="true"><span>Preços <i class="liga"></i></span><span>Relatórios <i></i></span></div>'
  };

  var FILEIRAS = [
    [
      ["Produção", "barras", "Bipou, mudou de etapa", "Código de barras em todas as etapas. Ninguém precisa digitar nada.", "barras"],
      ["Produção", "celular", "App da bancada", "Cada pessoa vê no celular os pedidos que estão com ela."],
      ["Produção", "lupa", "Revisão de qualidade", "Peça reprovada volta para a etapa certa, com o motivo anotado.", "revisao"],
      ["Produção", "balanca", "Peso e material", "Quanto entrou e quanto voltou em cada etapa, sem caderno."],
      ["Produção", "caixa", "Estoque com aviso", "Quando um material está acabando, a lista de compras chega por e-mail.", "estoque"],
      ["Integração", "elo", "Tiny (Olist)", "Pedidos, clientes e produtos chegam sozinhos. Nada muda no seu ERP.", "tiny"],
      ["Produção", "caminhao", "Expedição sem erro", "Cliente, peça e foto grandes na tela antes de dar a baixa."],
      ["Integração", "confere", "Conferência com o Tiny", "Mostra o que não chegou, o que foi cancelado e o valor diferente."],
      ["Produção", "calendario", "Calendário dos prazos", "Os pedidos de cada dia, com a etapa em que cada um está."]
    ],
    [
      ["Gestão", "painel", "Painel em tempo real", "Tudo que está acontecendo na produção, sem perguntar para ninguém.", "painel"],
      ["Gestão", "tv", "Modo TV para a fábrica", "A meta do dia na parede, com festa quando a equipe bate.", "tv"],
      ["Gestão", "sino", "Parados e atrasados", "O atraso aparece antes de virar reclamação do cliente.", "alertas"],
      ["Gestão", "balao", "Recados da equipe", "Conversa com uma pessoa ou com um grupo, dentro da ORKA.", "recados"],
      ["Gestão", "lua", "Resumo do dia às 18h", "No celular do gestor, sem precisar abrir o sistema."],
      ["Gestão", "grafico", "Análise de vendas", "Curva ABC dos produtos e ranking das vendedoras.", "analise"],
      ["Gestão", "linha", "Previsão de vendas", "Em faixa, com a taxa de acerto na tela e se a bancada dá conta."],
      ["Gestão", "cadeado", "Permissões por pessoa", "Cada um vê só as telas dele. A produção não vê preço.", "permissoes"],
      ["Gestão", "telas", "Duas telas lado a lado", "Pedidos de um lado e o painel do outro, como no Windows."]
    ]
  ];

  function cartao(c) {
    return '<article class="est-cartao">' +
      '<div class="est-cabeca"><span class="est-rotulo">' + c[0] + '</span>' +
      '<span class="est-icone" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[c[1]] + "</svg></span></div>" +
      "<h3>" + c[2] + "</h3><p>" + c[3] + "</p>" + (c[4] ? '<div class="est-pe">' + MINI[c[4]] + "</div>" : "") +
      "</article>";
  }

  var trilhos = [];
  FILEIRAS.forEach(function (fila, n) {
    var faixa = document.createElement("div");
    faixa.className = "est-faixa";
    var trilho = document.createElement("div");
    trilho.className = "est-trilho";
    // a fileira repete uma vez para nunca aparecer buraco nas pontas
    var html = fila.map(cartao).join("");
    trilho.innerHTML = html + html.replace(/<article class="est-cartao">/g, '<article class="est-cartao" aria-hidden="true">');
    faixa.appendChild(trilho);
    raiz.appendChild(faixa);
    trilhos.push({ el: trilho, sentido: n === 0 ? -1 : 1, atual: 0 });
  });

  var parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (parado) { raiz.classList.add("est-parada"); return; }

  // o deslocamento segue a rolagem, com um amortecimento para ficar macio
  var alvo = 0, rodando = false, visivel = false;
  function calcular() {
    var r = raiz.getBoundingClientRect();
    var meio = r.top + r.height / 2 - innerHeight / 2;
    alvo = -meio * 0.45;
  }
  function passo() {
    var mexeu = false;
    trilhos.forEach(function (t) {
      var largura = t.el.scrollWidth / 2;
      var base = t.sentido === -1 ? -largura * 0.18 : -largura * 0.42;
      var quer = base + alvo * t.sentido;
      t.atual += (quer - t.atual) * 0.09;
      if (Math.abs(quer - t.atual) > 0.3) mexeu = true;
      t.el.style.transform = "translate3d(" + t.atual.toFixed(2) + "px,0,0)";
    });
    if (mexeu && visivel) requestAnimationFrame(passo); else rodando = false;
  }
  function pedir() { calcular(); if (!rodando && visivel) { rodando = true; requestAnimationFrame(passo); } }
  new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; if (visivel) pedir(); }, { rootMargin: "100px" }).observe(raiz);
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  // posição inicial sem animação
  calcular();
  trilhos.forEach(function (t) {
    var largura = t.el.scrollWidth / 2;
    t.atual = (t.sentido === -1 ? -largura * 0.18 : -largura * 0.42) + alvo * t.sentido;
    t.el.style.transform = "translate3d(" + t.atual + "px,0,0)";
  });
})();
