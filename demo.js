// =========================================================
// ORKA · demonstração interativa do painel do gestor
// Roda só no navegador, com dados de exemplo. Não fala com
// servidor nenhum e não guarda nada.
// =========================================================
(function () {
  const raiz = document.getElementById("demo");
  if (!raiz) return;

  // ---------- Dados de exemplo (a "Joalheria Exemplo" em 30/11/2026) ----------
  const HOJE = "30/11";
  const ETAPAS = {
    separacao: { nome: "Separação", cor: "var(--d-e-sep)" },
    producao: { nome: "Produção", cor: "var(--d-e-prod)" },
    revisao: { nome: "Revisão", cor: "var(--d-e-rev)" },
    pronto: { nome: "Pronto", cor: "var(--d-e-pronto)" },
  };
  const PEDIDOS = [
    { n: "1823", cli: "Mariana Souza", peca: "Aliança lisa 3mm · Ouro 18k", etapa: "producao", com: "Otávio", prev: "28/11", vend: "Helena", alerta: "Parado há 2 dias na bancada" },
    { n: "1831", cli: "Rafael Lima", peca: "Solitário clássico · Ouro 18k", etapa: "producao", com: "Renan", prev: "30/11", vend: "Bianca", alerta: "Vence hoje" },
    { n: "1840", cli: "Beatriz Alves", peca: "Par de alianças de namoro · Prata 995", etapa: "revisao", com: "Revisão", prev: "01/12", vend: "Lívia", alerta: "Prazo curto" },
    { n: "1842", cli: "Lucas Ferreira", peca: "Aliança abaulada 4mm · Prata 995", etapa: "separacao", com: "", prev: "03/12", vend: "Helena" },
    { n: "1845", cli: "Ana Clara Rocha", peca: "Anel de formatura · Ouro 18k", etapa: "producao", com: "Otávio", prev: "02/12", vend: "Bianca" },
    { n: "1847", cli: "Pedro Henrique", peca: "Aliança chanfrada 6mm · Ouro 18k", etapa: "revisao", com: "Revisão", prev: "30/11", vend: "Helena" },
    { n: "1850", cli: "Gabriela Martins", peca: "Aparador cravejado · Ouro 18k", etapa: "pronto", com: "", prev: "01/12", vend: "Lívia" },
    { n: "1851", cli: "Thiago Costa", peca: "Par de alianças finas · Prata", etapa: "separacao", com: "", prev: "04/12", vend: "Bianca" },
    { n: "1853", cli: "Helena Prado", peca: "Solitário 6 garras · Ouro 18k", etapa: "producao", com: "Renan", prev: "03/12", vend: "Helena" },
    { n: "1855", cli: "Fernanda Dias", peca: "Aliança fina 3mm · Prata 995", etapa: "pronto", com: "", prev: "30/11", vend: "Lívia" },
    { n: "1856", cli: "Carlos Eduardo", peca: "Aliança com pedra 5mm · Ouro", etapa: "producao", com: "Otávio", prev: "05/12", vend: "Bianca" },
    { n: "1858", cli: "Larissa Mendes", peca: "Combo aliança e aparador · Prata 995", etapa: "revisao", com: "Revisão", prev: "02/12", vend: "Helena" },
    { n: "1860", cli: "Rodrigo Nunes", peca: "Aliança trançada 5mm · Prata 995", etapa: "separacao", com: "", prev: "07/12", vend: "Lívia" },
    { n: "1861", cli: "Bianca Teixeira", peca: "Aparador meia-aliança · Ouro 18k", etapa: "producao", com: "Renan", prev: "04/12", vend: "Helena" },
    { n: "1863", cli: "Vinícius Araújo", peca: "Aliança com friso 5mm · Ouro 18k", etapa: "pronto", com: "", prev: "02/12", vend: "Bianca" },
    { n: "1864", cli: "Isabela Gomes", peca: "Pingente coração · Prata 995", etapa: "separacao", com: "", prev: "08/12", vend: "Lívia" },
  ];
  const FRASES = [
    "Tudo o que a mente humana pode conceber e acreditar, ela pode alcançar. (Napoleon Hill)",
    "Os detalhes não são detalhes. Eles fazem o design. (Charles Eames)",
    "Bem feito é melhor do que bem dito. (Benjamin Franklin)",
  ];

  // Orca oficial da marca (contorno simplificado do ícone)
  const ORCA = "M 786.9 590.7 C 786.9 590.7 782.8 589.5 779.6 590.7 C 776.4 591.9 779.6 593.1 767.5 597.9 C 755.4 602.8 723.5 612.5 706.9 619.7 C 690.4 627.0 677.9 635.1 668.2 641.5 C 658.5 648.0 654.9 652.0 648.8 658.5 C 642.8 665.0 637.1 671.0 631.9 680.3 C 626.6 689.6 619.7 705.7 617.3 714.2 C 614.9 722.7 617.3 731.2 617.3 731.2 C 617.3 731.2 623.0 732.4 629.4 731.2 C 635.9 729.9 643.6 729.5 656.1 723.9 C 668.6 718.2 693.2 704.1 704.5 697.2 C 715.8 690.4 714.2 692.0 723.9 682.7 C 733.6 673.4 753.0 654.1 762.6 641.5 C 772.3 629.0 778.0 616.1 782.0 607.6 C 786.1 599.1 786.9 590.7 786.9 590.7 Z M 162.0 522.9 C 162.0 522.9 174.1 534.6 186.2 539.8 C 198.3 545.1 216.4 551.5 234.6 554.3 C 252.8 557.2 280.6 557.2 295.2 556.8 C 309.7 556.4 310.5 548.3 321.8 551.9 C 333.1 555.6 348.5 570.5 363.0 578.6 C 377.5 586.6 392.9 594.3 409.0 600.4 C 425.2 606.4 447.0 612.1 459.9 614.9 C 472.8 617.7 481.7 616.5 486.5 617.3 C 491.4 618.1 488.9 619.7 488.9 619.7 C 488.9 619.7 488.1 622.2 481.7 627.0 C 475.2 631.8 460.7 639.9 450.2 648.8 C 439.7 657.7 427.2 670.6 418.7 680.3 C 410.2 690.0 404.2 699.3 399.3 706.9 C 394.5 714.6 391.3 721.9 389.6 726.3 C 388.0 730.8 389.6 733.6 389.6 733.6 C 389.6 733.6 412.2 734.8 423.5 733.6 C 434.8 732.4 446.2 729.5 457.5 726.3 C 468.8 723.1 480.1 719.1 491.4 714.2 C 502.7 709.4 513.6 704.5 525.3 697.2 C 537.0 690.0 552.7 679.1 561.6 670.6 C 570.5 662.1 576.1 653.2 578.6 646.4 C 581.0 639.5 579.4 635.9 576.1 629.4 C 572.9 623.0 561.6 613.3 559.2 607.6 C 556.8 602.0 560.0 598.7 561.6 595.5 C 563.2 592.3 562.0 589.9 568.9 588.3 C 575.7 586.6 587.8 589.1 602.8 585.8 C 617.7 582.6 639.9 576.1 658.5 568.9 C 677.1 561.6 700.1 549.9 714.2 542.2 C 728.3 534.6 732.0 529.3 743.3 522.9 C 754.6 516.4 772.7 507.5 782.0 503.5 C 791.3 499.4 793.3 499.0 799.0 498.6 C 804.6 498.2 811.5 498.6 815.9 501.1 C 820.4 503.5 824.0 508.3 825.6 513.2 C 827.2 518.0 827.2 523.7 825.6 530.1 C 824.0 536.6 815.9 551.9 815.9 551.9 C 815.9 551.9 833.7 533.4 840.2 522.9 C 846.6 512.4 851.5 500.7 854.7 488.9 C 857.9 477.2 860.7 465.1 859.5 452.6 C 858.3 440.1 854.3 425.6 847.4 413.9 C 840.6 402.1 830.9 392.1 818.4 382.4 C 805.8 372.7 784.8 361.8 772.3 355.7 C 759.8 349.7 755.4 348.9 743.3 346.0 C 731.2 343.2 715.4 340.0 699.7 338.8 C 683.9 337.6 666.6 337.2 648.8 338.8 C 631.0 340.4 610.1 351.7 593.1 348.5 C 576.1 345.2 561.6 327.5 547.1 319.4 C 532.5 311.3 520.4 305.3 505.9 300.0 C 491.4 294.8 475.2 290.3 459.9 287.9 C 444.5 285.5 413.9 285.5 413.9 285.5 C 413.9 285.5 421.1 288.7 430.8 297.6 C 440.5 306.5 461.5 325.9 472.0 338.8 C 482.5 351.7 489.3 364.2 493.8 375.1 C 498.2 386.0 499.0 397.3 498.6 404.2 C 498.2 411.0 496.2 410.6 491.4 416.3 C 486.5 421.9 480.9 428.8 469.6 438.1 C 458.3 447.4 439.3 462.3 423.5 472.0 C 407.8 481.7 375.1 496.2 375.1 496.2 C 375.1 496.2 367.8 491.4 367.8 491.4 C 367.8 491.4 377.9 467.5 379.9 459.9 C 382.0 452.2 380.3 448.6 379.9 445.3 C 379.5 442.1 377.5 440.5 377.5 440.5 C 377.5 440.5 382.0 434.5 372.7 440.5 C 363.4 446.6 338.0 467.1 321.8 476.8 C 305.7 486.5 291.1 492.6 275.8 498.6 C 260.5 504.7 248.7 509.1 229.8 513.2 C 210.8 517.2 162.0 522.9 162.0 522.9 Z M 736.0 474.4 C 739.2 479.3 739.6 478.5 736.0 484.1 C 732.4 489.8 725.9 499.4 714.2 508.3 C 702.5 517.2 681.5 530.5 665.8 537.4 C 650.0 544.2 632.7 547.5 619.7 549.5 C 606.8 551.5 598.3 551.1 588.3 549.5 C 578.2 547.9 566.5 544.2 559.2 539.8 C 551.9 535.4 546.3 529.3 544.7 522.9 C 543.0 516.4 544.7 508.7 549.5 501.1 C 554.3 493.4 562.8 484.5 573.7 476.8 C 584.6 469.2 603.2 459.9 614.9 455.0 C 626.6 450.2 631.0 449.0 644.0 447.8 C 656.9 446.6 680.3 446.6 692.4 447.8 C 704.5 449.0 709.4 450.6 716.6 455.0 C 723.9 459.5 732.8 469.6 736.0 474.4 Z";

  // ---------- Ícones (traço simples, sem dependências) ----------
  const IC = {
    inicio: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
    pedidos: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    calendario: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    tv: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    paleta: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 22 10.7C22 5.9 17.5 2 12 2Z"/>',
    busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sino: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    codigo: '<path d="M4 5v14M7 5v14M10 5v14M14 5v14M17 5v14M20 5v14"/>',
    chave: '<path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 2.4-8.4Z"/>',
    lupa: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    sobe: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    orca: '<path d="M3 15c3-1 5-4 7-8 1 3 3 5 6 5 2 0 4-1 5-3-1 6-6 9-11 9-3 0-5-1-7-3Z"/>',
  };
  const svg = (n, s) => `<svg viewBox="0 0 24 24" width="${s || 18}" height="${s || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const atrasado = (p) => p.etapa !== "pronto" && cmpData(p.prev, HOJE) < 0;
  function cmpData(a, b) { const [da, ma] = a.split("/").map(Number), [db, mb] = b.split("/").map(Number); return ma - mb || da - db; }

  // ---------- Estado ----------
  const estado = { aba: "inicio", filtro: "todos", busca: "", tema: "oceano", cor: "aurora", nome: "Joalheria Exemplo", frase: 0 };

  // ---------- Estrutura ----------
  raiz.innerHTML = `
    <div class="d-app" data-tema="oceano" data-cor="aurora">
      <header class="d-top">
        <div class="d-marca"><svg class="d-orca" viewBox="0 0 1024 1024" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="${ORCA}"/></svg><b><span class="d-produto">ORKA | </span><span class="d-empresa">Joalheria Exemplo</span></b></div>
        <nav class="d-abas" role="tablist" aria-label="Telas do painel">
          ${[["inicio", "Início"], ["pedidos", "Pedidos"], ["calendario", "Calendário"], ["tv", "Modo TV"]].map(([id, t]) => `<button type="button" role="tab" data-aba="${id}">${t}</button>`).join("")}
        </nav>
        <label class="d-busca">${svg("busca", 16)}<input type="search" placeholder="Buscar pedido ou cliente" aria-label="Buscar pedido ou cliente" /></label>
        <span class="d-relogio" aria-hidden="true">30/11/2026, 11:39:01</span>
        <button type="button" class="d-sino" aria-label="3 avisos" data-acao="avisos">${svg("sino", 17)}<i>3</i></button>
        <span class="d-avatar" aria-hidden="true">AN</span>
      </header>
      <div class="d-corpo">
        <aside class="d-lado" aria-label="Menu">
          ${[["inicio", "Início"], ["pedidos", "Pedidos"], ["calendario", "Calendário"], ["tv", "Modo TV"]].map(([id, t]) => `<button type="button" data-aba="${id}" aria-label="${t}" title="${t}">${svg(id)}</button>`).join("")}
          <hr />
          <button type="button" data-acao="personalizar" aria-label="Personalizar" title="Personalizar">${svg("paleta")}</button>
        </aside>
        <main class="d-main" tabindex="-1"></main>
      </div>
      <div class="d-gaveta" hidden></div>
      <div class="d-modal" hidden></div>
      <div class="d-toast" role="status" aria-live="polite"></div>
    </div>`;

  const app = raiz.querySelector(".d-app");
  const main = raiz.querySelector(".d-main");
  const gaveta = raiz.querySelector(".d-gaveta");
  const modal = raiz.querySelector(".d-modal");
  const toastEl = raiz.querySelector(".d-toast");
  const buscaTopo = raiz.querySelector(".d-busca input");

  // No celular o quadro fica alto: a ficha abre na altura de onde a pessoa tocou, e não lá no topo.
  let ultimoToque = null;
  function posicionar(camada) {
    camada.style.paddingTop = "";
    if (app.offsetWidth >= 760 || !ultimoToque) return;
    const y = ultimoToque.getBoundingClientRect().top - app.getBoundingClientRect().top - 60;
    const painel = camada.firstElementChild;
    camada.style.paddingTop = Math.max(12, Math.min(y, app.offsetHeight - painel.offsetHeight - 12)) + "px";
    painel.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function toast(t) {
    toastEl.textContent = t; toastEl.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(() => toastEl.classList.remove("on"), 3200);
  }

  // ---------- Peças reutilizáveis ----------
  const chipEtapa = (p) => `<span class="d-chip" style="--c:${ETAPAS[p.etapa].cor}">${ETAPAS[p.etapa].nome}</span>`;
  const linhaPedido = (p) => `
    <button type="button" class="d-linha${atrasado(p) ? " atras" : ""}" data-pedido="${p.n}">
      <b>#${p.n}</b><span class="d-cli">${p.cli}</span><span class="d-peca">${p.peca}</span>
      ${chipEtapa(p)}<span class="d-com">${p.com || "—"}</span>
      <span class="d-prev">${atrasado(p) ? "Atrasado · " : ""}${p.prev}</span>
    </button>`;

  // ---------- Telas ----------
  const TELAS = {
    inicio() {
      const barras = [62, 58, 74, 55, 47, 3, 44, 51, 53, 70, 65, 46, 44, 38];
      const dias = [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
      const alertas = PEDIDOS.filter((p) => p.alerta);
      return `
        <div class="d-ola">
          <h3>Bom dia!</h3>
          <p>segunda-feira, 30 de novembro · <span class="d-frase">${FRASES[estado.frase]}</span></p>
        </div>
        <div class="d-acoes">
          <label class="d-bipar">${svg("codigo", 16)}<input inputmode="numeric" enterkeyhint="go" placeholder="Bipar pedido (tente 1823)" aria-label="Bipar pedido" /></label>
          <button type="button" class="d-btn" data-acao="resumo">Resumo do dia</button>
          <button type="button" class="d-btn" data-acao="personalizar">Personalizar painel</button>
          <button type="button" class="d-btn" data-aba="tv">Modo TV</button>
        </div>
        <div class="d-kpis">
          <button type="button" class="d-kpi" style="--k:var(--d-e-prod)" data-filtro="producao">${svg("chave", 15)}<span>Em produção</span><b>46</b><small>5 entraram hoje</small></button>
          <button type="button" class="d-kpi" style="--k:var(--d-e-rev)" data-filtro="revisao">${svg("lupa", 15)}<span>Em revisão</span><b>14</b><small>0 em retrabalho</small></button>
          <button type="button" class="d-kpi" style="--k:var(--d-e-pronto)" data-filtro="pronto">${svg("check", 15)}<span>Prontos hoje</span><b>18</b><small class="bom">+18 em relação a ontem</small></button>
          <button type="button" class="d-kpi" style="--k:var(--d-alerta)" data-filtro="atrasados">${svg("relogio", 15)}<span>Urgentes e em andamento</span><b class="ruim">9</b><small>4 vencem hoje</small></button>
          <div class="d-kpi d-kpi-meta" style="--k:#e3b341">${svg("sobe", 15)}<span>Faturamento do dia</span><b>R$ 18.450</b><i class="d-meta"><em style="width:74%"></em></i><small>74% da meta de R$ 25.000</small></div>
        </div>
        <div class="d-grade">
          <section class="d-caixa">
            <header><b>Produção concluída por dia</b><small>Últimos 14 dias</small></header>
            <div class="d-barras">${barras.map((v, i) => `<div title="${dias[i]}/11: ${v} peças"><i style="height:${v}%"${i === 13 ? ' class="hoje"' : ""}></i><span>${dias[i]}</span></div>`).join("")}</div>
            <small class="d-nota">Barra clara: hoje, ainda parcial.</small>
          </section>
          <section class="d-caixa">
            <header><b>Pedidos por status</b></header>
            <div class="d-rosca"><div><b>69</b><small>ativos</small></div></div>
            <ul class="d-legenda"><li style="--c:var(--d-ac)">Produção <b>46</b></li><li style="--c:var(--d-ac-2)">Revisão <b>14</b></li><li style="--c:var(--d-ac-3)">Prontos <b>9</b></li></ul>
          </section>
          <section class="d-caixa">
            <header><b>Alertas operacionais</b><button type="button" class="d-link" data-filtro="atrasados">Ver pedidos</button></header>
            <div class="d-alertas">${alertas.map((p) => `<button type="button" data-pedido="${p.n}"><span class="d-tag ${p.alerta.startsWith("Parado") ? "amarelo" : p.alerta.startsWith("Vence") ? "vermelho" : "laranja"}">${p.alerta.split(" ")[0]}</span><span><b>#${p.n}</b> ${p.alerta.toLowerCase()}</span></button>`).join("")}</div>
          </section>
          <section class="d-caixa">
            <header><b>Separação</b><button type="button" class="d-link" data-filtro="separacao">Abrir</button></header>
            <div class="d-sep"><b>12</b><span>aprovados esperando</span></div>
            <div class="d-sep-rodape"><span class="ruim">1 atrasado</span><span>19 liberados hoje</span></div>
          </section>
        </div>`;
    },

    pedidos() {
      const filtros = [["todos", "Todos"], ["separacao", "Separação"], ["producao", "Produção"], ["revisao", "Revisão"], ["pronto", "Pronto"], ["atrasados", "Atrasados"]];
      const termo = estado.busca.trim().toLowerCase();
      const lista = PEDIDOS.filter((p) =>
        (estado.filtro === "todos" || (estado.filtro === "atrasados" ? atrasado(p) || p.alerta : p.etapa === estado.filtro)) &&
        (!termo || (p.n + " " + p.cli + " " + p.peca + " " + p.vend).toLowerCase().includes(termo)));
      return `
        <div class="d-tit"><h3>Pedidos</h3><p>Todos os pedidos ativos, sincronizados com o Tiny (Olist)</p></div>
        <div class="d-filtros" role="group" aria-label="Filtrar por etapa">${filtros.map(([id, t]) => `<button type="button" data-filtro="${id}" class="${estado.filtro === id ? "on" : ""}" aria-pressed="${estado.filtro === id}">${t}</button>`).join("")}</div>
        <div class="d-tabela">
          <div class="d-linha d-cab" aria-hidden="true"><b>Nº</b><span class="d-cli">Cliente</span><span class="d-peca">Peça</span><span>Etapa</span><span class="d-com">Com quem</span><span class="d-prev">Data prevista</span></div>
          ${lista.length ? lista.map(linhaPedido).join("") : `<p class="d-vazio">Nenhum pedido com esse filtro.</p>`}
        </div>
        <small class="d-nota">Exemplo com ${PEDIDOS.length} dos 69 pedidos ativos. Clique num pedido para abrir a ficha.</small>`;
    },

    calendario() {
      // Novembro de 2026 começa num domingo: 5 semanas, de 01/11 a 05/12.
      const porDia = {};
      PEDIDOS.forEach((p) => (porDia[p.prev] = porDia[p.prev] || []).push(p));
      let h = ["DOM.", "SEG.", "TER.", "QUA.", "QUI.", "SEX.", "SÁB."].map((d) => `<div class="d-cal-cab">${d}</div>`).join("");
      for (let i = 0; i < 35; i++) {
        const dia = i < 30 ? i + 1 : i - 29, mes = i < 30 ? 11 : 12;
        const chave = String(dia).padStart(2, "0") + "/" + mes;
        const l = porDia[chave] || [], hoje = chave === HOJE;
        h += `<div class="d-cal-dia${mes === 12 ? " fora" : ""}${hoje ? " hoje" : ""}"><span class="d-cal-n">${dia === 1 && mes === 12 ? "1 dez" : dia}</span>
          ${l.slice(0, 2).map((p) => `<button type="button" class="d-ev${atrasado(p) ? " atras" : ""}" style="--c:${ETAPAS[p.etapa].cor}" data-pedido="${p.n}" title="#${p.n} · ${p.cli}"><b>${p.n}</b> ${p.cli.split(" ")[0]}</button>`).join("")}
          ${l.length > 2 ? `<button type="button" class="d-mais" data-dia="${chave}">+${l.length - 2} mais</button>` : ""}</div>`;
      }
      return `
        <div class="d-tit d-tit-linha"><div><h3>Novembro de 2026</h3><p>Cada pedido aparece no dia da data prevista</p></div>
          <div class="d-cal-leg">${Object.values(ETAPAS).map((e) => `<span style="--c:${e.cor}">${e.nome}</span>`).join("")}</div></div>
        <div class="d-cal">${h}</div>`;
    },

    tv() {
      const cols = ["separacao", "producao", "revisao", "pronto"];
      return `
        <div class="d-tv">
          <div class="d-tv-topo"><b>Produção agora</b><span class="d-tv-relogio">11:39</span></div>
          <div class="d-tv-cols">${cols.map((c) => {
            const l = PEDIDOS.filter((p) => p.etapa === c);
            return `<section style="--c:${ETAPAS[c].cor}"><header><b>${ETAPAS[c].nome}</b><span>${l.length}</span></header>
              ${l.map((p) => `<button type="button" class="d-tv-card${atrasado(p) || p.alerta === "Vence hoje" ? " pisca" : ""}" data-pedido="${p.n}"><b>#${p.n}</b><span>${p.peca.split(" · ")[0]}</span><small>${p.com ? "Com " + p.com + " · " : ""}${p.prev}</small></button>`).join("")}</section>`;
          }).join("")}</div>
          <small class="d-nota">Na fábrica, essa tela fica numa TV na parede e se atualiza sozinha.</small>
        </div>`;
    },
  };

  function desenhar() {
    main.innerHTML = TELAS[estado.aba]();
    raiz.querySelectorAll("[data-aba]").forEach((b) => {
      const on = b.dataset.aba === estado.aba;
      b.classList.toggle("on", on);
      if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", on);
    });
    main.scrollTop = 0;
    const bip = main.querySelector(".d-bipar input");
    if (bip) {
      // Abre sozinho ao completar um número do exemplo (o teclado numérico do celular nem sempre tem Enter)
      const tentar = (avisar) => {
        const v = bip.value.replace(/\D/g, "");
        const p = PEDIDOS.find((x) => x.n === v);
        if (p) { bip.value = ""; bip.blur(); ultimoToque = bip; abrirPedido(p.n); }
        else if (avisar) toast("Esse número não está no exemplo. Tente 1823, 1831 ou 1840.");
      };
      bip.addEventListener("input", () => { if (bip.value.replace(/\D/g, "").length >= 4) tentar(false); });
      bip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); tentar(true); } });
    }
  }

  // ---------- Ficha do pedido ----------
  function abrirPedido(n) {
    const p = PEDIDOS.find((x) => x.n === n); if (!p) return;
    const passos = [["27/11 09:12", "Liberado para produção", "Separação"]];
    if (p.etapa !== "separacao") passos.push(["27/11 10:40", "Distribuído para " + (p.com && p.com !== "Revisão" ? p.com : "Otávio"), "Produção"], ["27/11 11:05", "Recebido na bancada", (p.com && p.com !== "Revisão" ? p.com : "Otávio")]);
    if (p.etapa === "revisao" || p.etapa === "pronto") passos.push(["29/11 16:22", "Terminado na bancada · 4,8 g", "Bancada"]);
    if (p.etapa === "pronto") passos.push(["30/11 09:48", "Revisão aprovada", "Revisão"]);
    modal.innerHTML = `
      <div class="d-ficha" role="dialog" aria-modal="true" aria-label="Pedido ${p.n}">
        <header><div><b>#${p.n}</b>${chipEtapa(p)}</div><button type="button" class="d-fechar" aria-label="Fechar">${svg("x", 18)}</button></header>
        ${p.alerta || atrasado(p) ? `<p class="d-ficha-alerta">${svg("relogio", 15)} ${p.alerta || "Atrasado"}</p>` : ""}
        <div class="d-ficha-grade">
          <div><small>Cliente</small><b>${p.cli}</b></div>
          <div><small>Vendedora</small><b>${p.vend}</b></div>
          <div class="largo"><small>Peça</small><b>${p.peca}</b></div>
          <div><small>Data prevista</small><b class="${atrasado(p) ? "ruim" : ""}">${p.prev}/2026</b></div>
          <div><small>Com quem está</small><b>${p.com || "Aguardando separação"}</b></div>
        </div>
        <small class="d-ficha-sub">Caminho do pedido</small>
        <ol class="d-caminho">${passos.map(([q, o, w]) => `<li><span>${q}</span><b>${o}</b><small>${w}</small></li>`).join("")}</ol>
        <p class="d-nota">Cada bipada fica registrada: quem fez, o quê e quando.</p>
      </div>`;
    modal.hidden = false; posicionar(modal);
    modal.querySelector(".d-fechar").focus({ preventScroll: true });
  }
  function fecharModal() { modal.hidden = true; modal.innerHTML = ""; }

  function abrirDia(chave) {
    const l = PEDIDOS.filter((p) => p.prev === chave);
    modal.innerHTML = `<div class="d-ficha" role="dialog" aria-modal="true" aria-label="Pedidos do dia ${chave}">
      <header><div><b>${chave}/2026</b><span class="d-qtd">${l.length} pedidos</span></div><button type="button" class="d-fechar" aria-label="Fechar">${svg("x", 18)}</button></header>
      <div class="d-tabela">${l.map(linhaPedido).join("")}</div></div>`;
    modal.hidden = false; posicionar(modal); modal.querySelector(".d-fechar").focus({ preventScroll: true });
  }

  // ---------- Personalizar ----------
  const TEMAS = [["oceano", "Água-marinha", "Escuro oceano"], ["quartzo", "Quartzo", "Claro"], ["grafite", "Hematita", "Escuro neutro"]];
  const CORES = [["aurora", "#34d3b1", "Turmalina"], ["esmeralda", "#2fbf71", "Esmeralda"], ["azul", "#4c8dff", "Safira"], ["violeta", "#9b7bff", "Ametista"], ["ambar", "#e8a33a", "Citrino"], ["coral", "#f0705a", "Coral"], ["rubi", "#e2475f", "Rubi"]];
  const nomeCor = (id) => (CORES.find((c) => c[0] === id) || CORES[0])[2];
  function abrirGaveta() {
    gaveta.innerHTML = `
      <div class="d-gav" role="dialog" aria-modal="true" aria-label="Personalizar painel">
        <header><b>Personalizar</b><button type="button" class="d-fechar" aria-label="Fechar">${svg("x", 18)}</button></header>
        <small class="d-gav-tit">Aparência</small>
        <div class="d-temas">${TEMAS.map(([id, t, s]) => `<button type="button" data-tema="${id}" class="${estado.tema === id ? "on" : ""}" aria-pressed="${estado.tema === id}"><i class="d-amostra d-amostra-${id}"></i><b>${t}</b><small>${s}</small></button>`).join("")}</div>
        <small class="d-gav-tit">Cor da sua empresa <span class="d-plano">Enterprise</span></small>
        <div class="d-cores">${CORES.map(([id, c, nm]) => `<button type="button" data-cor="${id}" style="--s:${c}" class="${estado.cor === id ? "on" : ""}" title="${nm}" aria-label="${nm}" aria-pressed="${estado.cor === id}"></button>`).join("")}</div>
        <small class="d-cor-nome">${nomeCor(estado.cor)}</small>
        <small class="d-gav-tit">Nome no topo <span class="d-plano">Enterprise</span></small>
        <input class="d-nome" type="text" maxlength="28" value="${estado.nome.replace(/"/g, "&quot;")}" aria-label="Nome da empresa no topo" />
        <p class="d-nota">No plano Enterprise, a ORKA sai da tela e o sistema fica com o nome, a logo e as cores da sua empresa.</p>
        <button type="button" class="d-btn d-btn-cheio" data-acao="restaurar">Voltar ao padrão</button>
      </div>`;
    gaveta.hidden = false; posicionar(gaveta); gaveta.querySelector(".d-fechar").focus({ preventScroll: true });
    gaveta.querySelector(".d-nome").addEventListener("input", (e) => {
      estado.nome = e.target.value.trim() || "Joalheria Exemplo";
      raiz.querySelector(".d-empresa").textContent = estado.nome;
      raiz.querySelector(".d-produto").hidden = estado.nome !== "Joalheria Exemplo"; // no Enterprise a marca ORKA sai do topo
    });
  }
  function fecharGaveta() { gaveta.hidden = true; gaveta.innerHTML = ""; }
  function aplicarAparencia() {
    app.dataset.tema = estado.tema; app.dataset.cor = estado.cor;
    gaveta.querySelectorAll("[data-tema]").forEach((b) => { b.classList.toggle("on", b.dataset.tema === estado.tema); b.setAttribute("aria-pressed", b.dataset.tema === estado.tema); });
    const cn = gaveta.querySelector(".d-cor-nome"); if (cn) cn.textContent = nomeCor(estado.cor);
    gaveta.querySelectorAll("[data-cor]").forEach((b) => { b.classList.toggle("on", b.dataset.cor === estado.cor); b.setAttribute("aria-pressed", b.dataset.cor === estado.cor); });
  }

  // ---------- Cliques (um só ouvinte para tudo) ----------
  raiz.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest(".d-modal, .d-gaveta")) ultimoToque = t.closest("button") || t;
    if (t === modal) return fecharModal();
    if (t === gaveta) return fecharGaveta();
    const fechar = t.closest(".d-fechar");
    if (fechar) return fechar.closest(".d-modal") ? fecharModal() : fecharGaveta();
    const ped = t.closest("[data-pedido]"); if (ped) return abrirPedido(ped.dataset.pedido);
    const dia = t.closest("[data-dia]"); if (dia) return abrirDia(dia.dataset.dia);
    const aba = t.closest("[data-aba]"); if (aba) { estado.aba = aba.dataset.aba; fecharGaveta(); return desenhar(); }
    const fil = t.closest("[data-filtro]"); if (fil) { estado.filtro = fil.dataset.filtro; estado.aba = "pedidos"; return desenhar(); }
    const tema = t.closest(".d-gav [data-tema]"); if (tema) { estado.tema = tema.dataset.tema; return aplicarAparencia(); }
    const cor = t.closest(".d-gav [data-cor]"); if (cor) { estado.cor = cor.dataset.cor; return aplicarAparencia(); }
    const ac = t.closest("[data-acao]"); if (!ac) return;
    const a = ac.dataset.acao;
    if (a === "personalizar") return abrirGaveta();
    if (a === "resumo") return toast("Resumo do dia: 18 prontos, 14 em revisão, 9 urgentes. Às 18h ele chega no celular do gestor.");
    if (a === "avisos") return toast("3 avisos: #1823 parado, #1831 vence hoje, #1840 com prazo curto.");
    if (a === "restaurar") {
      Object.assign(estado, { tema: "oceano", cor: "aurora", nome: "Joalheria Exemplo" });
      raiz.querySelector(".d-empresa").textContent = estado.nome; raiz.querySelector(".d-produto").hidden = false;
      gaveta.querySelector(".d-nome").value = estado.nome; aplicarAparencia();
    }
  });
  raiz.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) { e.stopPropagation(); fecharModal(); } else if (!gaveta.hidden) { e.stopPropagation(); fecharGaveta(); }
  });
  buscaTopo.addEventListener("input", () => {
    estado.busca = buscaTopo.value;
    if (estado.aba !== "pedidos") { estado.aba = "pedidos"; estado.filtro = "todos"; }
    const pos = buscaTopo.selectionStart; desenhar(); buscaTopo.focus(); try { buscaTopo.setSelectionRange(pos, pos); } catch (x) {}
  });

  // Relógio andando a partir das 11:39 de 30/11 (só para dar vida; a data fica fixa).
  let seg = 11 * 3600 + 39 * 60 + 1;
  const rel = raiz.querySelector(".d-relogio");
  setInterval(() => {
    seg++;
    const hh = String(Math.floor(seg / 3600) % 24).padStart(2, "0"), mm = String(Math.floor(seg / 60) % 60).padStart(2, "0"), ss = String(seg % 60).padStart(2, "0");
    rel.textContent = `30/11/2026, ${hh}:${mm}:${ss}`;
    const tv = raiz.querySelector(".d-tv-relogio"); if (tv) tv.textContent = `${hh}:${mm}`;
  }, 1000);

  desenhar();
})();
