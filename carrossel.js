/* Seção "Do seu jeito": os modos da ORKA num carrossel com profundidade.
   O cartão da frente fica em destaque e os dos lados recuam. Dá para arrastar, usar as setas,
   o teclado ou tocar num cartão do lado. As pedras trocam a cor de destaque das prévias. */
(function () {
  const box = document.querySelector('[data-carrossel-modos]');
  if (!box) return;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // fundo da tela, cartão, texto e se o destaque usa a cor escolhida (o Quartzo é neutro)
  const MODOS = [
    { id: 'quartzo', nome: 'Quartzo', d: 'Minimalista, claro e neutro', f: '#f6f7f8', c: '#ffffff', t: '#111418', neutro: true },
    { id: 'perola', nome: 'Pérola', d: 'Claro com a sua cor', f: '#eef3f2', c: '#ffffff', t: '#0b1b1e' },
    { id: 'onix', nome: 'Ônix', d: 'Escuro com a sua cor', f: '#0f1514', c: '#1a2221', t: '#eef3f2' },
    { id: 'agua-marinha', nome: 'Água-marinha', d: 'Escuro com fundo oceano', f: '#0e1a1d', c: '#16252a', t: '#eef3f2' },
    { id: 'hematita', nome: 'Hematita', d: 'Escuro neutro', f: '#121212', c: '#1c1c1e', t: '#f2f2f2' },
    { id: 'cristal', nome: 'Cristal', d: 'Vidro líquido', f: 'linear-gradient(135deg,#1c2224,#2b2f3a 55%,#3a2f35)', c: 'rgba(255,255,255,.12)', t: '#ffffff', vidro: true },
    { id: 'espectro', nome: 'Espectro', d: 'Painel do dia colorido', f: '#f3f6f6', c: '#ffffff', t: '#0b1b1e', espectro: true }
  ];
  const PEDRAS = [['ORKA', '#34D3B1'], ['Turmalina', '#2EC4B6'], ['Esmeralda', '#2FBF71'], ['Rosé', '#E3A08F'], ['Coral', '#FF7B57'], ['Rubelita', '#F36BFF'], ['Ametista', '#A238FF'], ['Safira', '#8EAFFF'], ['Rhubya', '#D7193F'], ['Opala', '#DD2A7B']];
  const ESPECTRO = ['#34d3b1', '#8eafff', '#f5a524', '#f36bff', '#2fbf71', '#ff7a45'];

  // mini tela: menu do lado, título, quatro cartões do painel e uma lista
  const tela = m => {
    const cartao = (k, larg) => `<i class="cm-card" style="background:${m.espectro ? ESPECTRO[k] : m.c};${m.espectro ? 'opacity:.9' : ''}"><b style="background:${m.espectro ? '#fff' : m.t};width:${larg}%"></b><s style="background:${m.espectro ? '#fff' : 'var(--cm-ac)'}"></s></i>`;
    return `<span class="cm-tela${m.vidro ? ' vidro' : ''}" style="background:${m.f};--cm-t:${m.t};--cm-c:${m.c}">
      <span class="cm-lado" style="background:${m.c}"><i style="background:var(--cm-ac)"></i><i></i><i></i><i></i></span>
      <span class="cm-corpo"><b class="cm-tit" style="background:${m.t}"></b>
        <span class="cm-grade">${[60, 45, 70, 50].map((l, k) => cartao(k, l)).join('')}</span>
        <span class="cm-lista" style="background:${m.c}"><i></i><i></i><i></i></span></span></span>`;
  };
  box.innerHTML = '<div class="cm-palco">' + MODOS.map((m, k) => `<button type="button" class="cm-item${m.neutro ? ' neutro' : ''}" data-k="${k}" aria-label="${m.nome}: ${m.d}">${tela(m)}<span class="cm-nome">${m.nome}</span><span class="cm-d">${m.d}</span></button>`).join('') + '</div>' +
    '<div class="cm-nav"><button type="button" class="cm-seta" data-dir="-1" aria-label="Modo anterior"><svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg></button><div class="cm-pontos">' + MODOS.map((m, k) => `<button type="button" data-p="${k}" aria-label="Ver ${m.nome}"></button>`).join('') + '</div><button type="button" class="cm-seta" data-dir="1" aria-label="Próximo modo"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button></div>';

  const pedras = document.querySelector('[data-pedras]');
  if (pedras) {
    pedras.innerHTML = PEDRAS.map(([n, h], k) => `<button type="button" class="cm-pedra${k === 0 ? ' on' : ''}" data-cor="${h}" aria-pressed="${k === 0}"><i style="background:${n === 'Opala' ? 'linear-gradient(135deg,#F58529,#DD2A7B,#8134AF,#515BD4)' : h}"></i>${n}</button>`).join('');
    pedras.addEventListener('click', e => {
      const b = e.target.closest('.cm-pedra'); if (!b) return;
      pedras.querySelectorAll('.cm-pedra').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      box.style.setProperty('--cm-ac', b.dataset.cor);
    });
  }

  const palco = box.querySelector('.cm-palco'), itens = [...box.querySelectorAll('.cm-item')];
  let i = 2;
  const desenhar = () => {
    itens.forEach((el, k) => {
      const o = k - i, a = Math.abs(o);
      el.style.setProperty('--o', o); el.style.setProperty('--a', Math.min(a, 3));
      el.style.zIndex = 50 - a; el.classList.toggle('centro', a === 0); el.classList.toggle('longe', a > 2);
      el.tabIndex = a === 0 ? 0 : -1; el.setAttribute('aria-hidden', a > 2 ? 'true' : 'false');
    });
    box.querySelectorAll('[data-p]').forEach((b, k) => b.classList.toggle('on', k === i));
    box.querySelector('[data-dir="-1"]').disabled = i === 0; box.querySelector('[data-dir="1"]').disabled = i === itens.length - 1;
  };
  const ir = n => { i = Math.max(0, Math.min(itens.length - 1, n)); desenhar(); };
  const medir = () => { palco.style.height = Math.max(...itens.map(el => el.offsetHeight)) + 'px'; };

  let x0 = null, arrastou = false;
  palco.addEventListener('click', e => { const el = e.target.closest('.cm-item'); if (!el || arrastou) return; ir(+el.dataset.k); });
  box.addEventListener('click', e => { const s = e.target.closest('[data-dir]'), p = e.target.closest('[data-p]'); if (s) ir(i + +s.dataset.dir); else if (p) ir(+p.dataset.p); });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); ir(i + (e.key === 'ArrowRight' ? 1 : -1)); itens[i].focus({ preventScroll: true }); } });
  palco.addEventListener('pointerdown', e => { x0 = e.clientX; arrastou = false; });
  addEventListener('pointermove', e => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 8) { arrastou = true; palco.classList.add('arrastando'); palco.style.setProperty('--arr', Math.max(-1, Math.min(1, dx / 280))); } });
  addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; palco.classList.remove('arrastando'); palco.style.setProperty('--arr', 0); if (Math.abs(dx) > 45) ir(i + (dx < 0 ? 1 : -1)); setTimeout(() => { arrastou = false; }, 30); });
  let rodaT = 0;
  palco.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return; e.preventDefault(); const t = Date.now(); if (t - rodaT < 380) return; rodaT = t; ir(i + (e.deltaX > 0 ? 1 : -1)); }, { passive: false });
  if ('ResizeObserver' in window) new ResizeObserver(medir).observe(palco);
  desenhar(); requestAnimationFrame(() => { medir(); box.classList.add('pronto'); });

  // passa sozinho de leve até a pessoa mexer (só quando está na tela)
  if (!calmo && 'IntersectionObserver' in window) {
    let t = null, mexeu = false;
    ['pointerdown', 'keydown', 'wheel'].forEach(ev => box.addEventListener(ev, () => { mexeu = true; clearInterval(t); }, { passive: true }));
    new IntersectionObserver(es => es.forEach(en => {
      clearInterval(t); if (!en.isIntersecting || mexeu) return;
      t = setInterval(() => ir(i >= itens.length - 1 ? 0 : i + 1), 2800);
    }), { threshold: 0.5 }).observe(box);
  }
})();
