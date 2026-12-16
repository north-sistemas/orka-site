/* Efeitos dos cartões e botões da ORKA, sem React:
   - Magic Bento (React Bits): luz que segue o mouse por um grupo de cartões e acende a borda de quem está perto.
   - Card tilt (transitions.dev): o cartão inclina na direção do mouse, com brilho.
   - Click Spark (React Bits): faíscas saindo do ponto do clique nos botões principais.
   Tudo respeita "reduzir movimento" do sistema e só liga com mouse (no toque fica parado). */
(function (g) {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const rgb = c => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = '#000'; x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', '); };
  const corAc = el => rgb(getComputedStyle(el).getPropertyValue('--ac').trim() || '#34d3b1');

  // ---------- Magic Bento + tilt ----------
  const ligados = new WeakSet();
  function bento(grupo, seletor, opcoes) {
    if (!grupo || ligados.has(grupo) || reduz.matches || !mouse.matches) return;
    ligados.add(grupo);
    const o = Object.assign({ raio: 260, tilt: 7 }, opcoes || {});
    grupo.classList.add('mb-grupo');
    grupo.style.setProperty('--mb-rgb', corAc(grupo));
    grupo.style.setProperty('--mb-raio', o.raio + 'px');
    const cartoes = () => [...grupo.querySelectorAll(seletor)];
    const preparar = () => cartoes().forEach(c => {
      if (c.querySelector(':scope > .mb-borda')) return;
      c.classList.add('mb-cartao');
      c.insertAdjacentHTML('afterbegin', '<span class="mb-luz" aria-hidden="true"></span><span class="mb-borda" aria-hidden="true"></span>');
    });
    preparar();
    new MutationObserver(preparar).observe(grupo, { childList: true });
    let raf = 0, ev = null, ativo = null;
    const pintar = () => {
      raf = 0; if (!ev) return;
      for (const c of cartoes()) {
        const r = c.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
        const dx = Math.max(r.left - ev.clientX, 0, ev.clientX - r.right), dy = Math.max(r.top - ev.clientY, 0, ev.clientY - r.bottom);
        const perto = Math.max(0, 1 - Math.hypot(dx, dy) / (o.raio * 0.75));
        c.style.setProperty('--mb-x', x.toFixed(1) + 'px'); c.style.setProperty('--mb-y', y.toFixed(1) + 'px');
        c.style.setProperty('--mb-perto', perto.toFixed(3));
        const dentro = dx === 0 && dy === 0;
        c.style.setProperty('--mb-dentro', dentro ? '1' : '0');
        if (o.tilt && dentro) {
          const px = x / r.width, py = y / r.height;
          c.classList.add('mb-inclina');
          c.style.setProperty('--tilt-ry', ((px - 0.5) * o.tilt).toFixed(2) + 'deg');
          c.style.setProperty('--tilt-rx', ((0.5 - py) * o.tilt).toFixed(2) + 'deg');
          ativo = c;
        } else if (c.classList.contains('mb-inclina')) soltar(c);
      }
    };
    const soltar = c => { c.classList.remove('mb-inclina'); c.style.setProperty('--tilt-rx', '0deg'); c.style.setProperty('--tilt-ry', '0deg'); };
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; ev = e; if (!raf) raf = requestAnimationFrame(pintar); }, { passive: true });
    grupo.addEventListener('pointerleave', () => { if (ativo) soltar(ativo); ativo = null; });
    document.documentElement.addEventListener('pointerleave', () => cartoes().forEach(c => { c.style.setProperty('--mb-perto', '0'); soltar(c); }));
  }

  // ---------- Click Spark ----------
  let tela = null, ctx = null, faiscas = [], rodando = 0;
  function faisca(x, y, cor) {
    if (reduz.matches) return;
    if (!tela) {
      tela = document.createElement('canvas'); tela.className = 'mb-faiscas'; tela.setAttribute('aria-hidden', 'true');
      document.body.appendChild(tela); ctx = tela.getContext('2d');
      const medir = () => { const d = Math.min(devicePixelRatio || 1, 2); tela.width = innerWidth * d; tela.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
      medir(); addEventListener('resize', medir);
    }
    const t0 = performance.now();
    for (let i = 0; i < 8; i++) faiscas.push({ x, y, ang: (2 * Math.PI * i) / 8, t0, cor });
    if (!rodando) rodando = requestAnimationFrame(desenhar);
  }
  function desenhar(agora) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const DUR = 420, RAIO = 18, TAM = 9;
    faiscas = faiscas.filter(f => {
      const p = (agora - f.t0) / DUR; if (p >= 1) return false;
      const e = p * (2 - p), dist = e * RAIO, tam = TAM * (1 - e);
      const x1 = f.x + dist * Math.cos(f.ang), y1 = f.y + dist * Math.sin(f.ang);
      ctx.strokeStyle = f.cor; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + tam * Math.cos(f.ang), y1 + tam * Math.sin(f.ang)); ctx.stroke();
      return true;
    });
    rodando = faiscas.length ? requestAnimationFrame(desenhar) : 0;
  }
  function ligarFaiscas(seletor) {
    document.addEventListener('pointerdown', e => {
      const b = e.target.closest(seletor); if (!b || b.disabled) return;
      faisca(e.clientX, e.clientY, getComputedStyle(b).getPropertyValue('--ac').trim() || getComputedStyle(b).backgroundColor);
    }, { passive: true });
  }

  // ---------- To-do reorder (transitions.dev): arrastar para reordenar uma lista vertical ----------
  // A linha arrastada segue o dedo; as outras abrem espaço; o DOM só muda quando solta. Teclado: Alt + seta.
  function reordenar(lista, aoMudar) {
    let drag = null, pend = null;
    const ms = (n, f) => { const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)); return Number.isFinite(v) ? v : f; };
    const passo = () => { const gap = parseFloat(getComputedStyle(lista).rowGap) || 0; return lista.children[0].getBoundingClientRect().height + gap; };
    lista.addEventListener('pointerdown', e => {
      const item = e.target.closest('.t-reorder-item'); if (!item || e.button !== 0 || e.target.closest('button:not(.t-reorder-alca)')) return;
      if (pend) { clearTimeout(pend.timer); pend.run(); }
      const rows = [...lista.children];
      drag = { item, rows, from: rows.indexOf(item), to: rows.indexOf(item), y0: e.clientY, step: passo() };
      try { item.setPointerCapture(e.pointerId); } catch (x) {}
      item.classList.add('is-dragging'); item.style.setProperty('--dy', '0px');
    });
    lista.addEventListener('pointermove', e => {
      if (!drag) return;
      const dy = e.clientY - drag.y0; drag.item.style.setProperty('--dy', dy + 'px');
      const to = Math.max(0, Math.min(drag.rows.length - 1, drag.from + Math.round(dy / drag.step)));
      if (to === drag.to) return; drag.to = to;
      drag.rows.forEach((row, i) => {
        if (row === drag.item) return; let sh = 0;
        if (drag.from < to && i > drag.from && i <= to) sh = -drag.step;
        if (drag.from > to && i >= to && i < drag.from) sh = drag.step;
        row.style.transform = `translateY(${sh}px)`;
      });
    });
    const fim = () => {
      if (!drag) return; const d = drag; drag = null;
      d.item.classList.remove('is-dragging'); d.item.style.setProperty('--rest', (d.to - d.from) * d.step + 'px'); d.item.classList.add('is-settling');
      const run = () => {
        if (!pend) return; pend = null;
        const ref = d.rows[d.to > d.from ? d.to + 1 : d.to]; lista.insertBefore(d.item, ref || null);
        d.rows.forEach(r => { r.style.transition = 'none'; r.style.transform = ''; r.style.removeProperty('--dy'); r.style.removeProperty('--rest'); });
        d.item.classList.remove('is-settling'); void lista.offsetHeight; d.rows.forEach(r => { r.style.transition = ''; });
        if (d.to !== d.from && aoMudar) aoMudar();
      };
      pend = { run, timer: setTimeout(run, reduz.matches ? 0 : ms('--reorder-drop', 260)) };
    };
    lista.addEventListener('pointerup', fim); lista.addEventListener('pointercancel', fim);
    lista.addEventListener('keydown', e => {
      const item = e.target.closest('.t-reorder-item'); if (!item || !e.altKey || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault(); const viz = e.key === 'ArrowUp' ? item.previousElementSibling : item.nextElementSibling; if (!viz) return;
      if (e.key === 'ArrowUp') lista.insertBefore(item, viz); else lista.insertBefore(viz, item);
      item.focus(); if (aoMudar) aoMudar();
    });
  }

  g.orkaEfeitos = { bento, faisca, ligarFaiscas, reordenar };
})(window);
