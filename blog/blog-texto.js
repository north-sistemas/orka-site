/* Texto dos posts do blog da ORKA (o mesmo arquivo vai para o site). Formato simples, sempre escapado:
   ## Título, ### Subtítulo, - item, 1. item, **negrito**, *itálico*, [texto](https://link), linha em branco separa parágrafos. */
(function (g) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const linha = t => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, (m, txt, url) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`);
  function blogTexto(corpo) {
    const out = []; let lista = null, par = [];
    const fecharPar = () => { if (par.length) { out.push('<p>' + par.map(linha).join('<br>') + '</p>'); par = []; } };
    const fecharLista = () => { if (lista) { out.push(`<${lista.t}>${lista.itens.map(i => '<li>' + linha(i) + '</li>').join('')}</${lista.t}>`); lista = null; } };
    for (const bruta of String(corpo || '').replace(/\r/g, '').split('\n')) {
      const l = bruta.trim(); let m;
      if (!l) { fecharPar(); fecharLista(); continue; }
      if ((m = l.match(/^(#{2,3})\s+(.+)$/))) { fecharPar(); fecharLista(); out.push(`<h${m[1].length}>${linha(m[2])}</h${m[1].length}>`); continue; }
      if ((m = l.match(/^[-*]\s+(.+)$/)) || (m = l.match(/^\d+[.)]\s+(.+)$/))) {
        const t = /^\d/.test(l) ? 'ol' : 'ul'; fecharPar();
        if (!lista || lista.t !== t) { fecharLista(); lista = { t, itens: [] }; }
        lista.itens.push(m[1]); continue;
      }
      fecharLista(); par.push(l);
    }
    fecharPar(); fecharLista();
    return out.join('\n');
  }
  // Botão de curtir (like button do transitions.dev): coração que enche, pula e solta 8 pontinhos
  const CORACAO = '<svg class="t-like-heart" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.7C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4Z" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  function botaoCurtir(curti, n) {
    return `<button type="button" class="t-like" data-liked="${!!curti}" aria-pressed="${!!curti}" aria-label="Curtir"><span class="t-like-icon">${CORACAO}</span><span class="t-like-particles" aria-hidden="true">${'<i></i>'.repeat(8)}</span><span class="t-like-n">${n || 0}</span></button>`;
  }
  function estourar(bt) {
    const dist = parseFloat(getComputedStyle(bt).getPropertyValue('--like-particle-dist')) || 20;
    bt.querySelectorAll('.t-like-particles i').forEach((p, i) => {
      const ang = (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.5, d = dist * (0.8 + Math.random() * 0.6);
      p.style.setProperty('--px', (Math.cos(ang) * d).toFixed(1) + 'px'); p.style.setProperty('--py', (Math.sin(ang) * d).toFixed(1) + 'px');
      p.style.setProperty('--psize', (0.7 + Math.random() * 0.8).toFixed(2)); p.style.setProperty('--pdelay', Math.round(Math.random() * 60) + 'ms');
      p.style.setProperty('--pdur', Math.round(480 + Math.random() * 240) + 'ms'); p.style.setProperty('--p-end-scale', (0.3 + Math.random() * 0.5).toFixed(2));
    });
    bt.classList.remove('is-bursting'); void bt.offsetWidth; bt.classList.add('is-bursting');
    clearTimeout(bt._t); bt._t = setTimeout(() => bt.classList.remove('is-bursting'), 900);
  }
  // Liga o clique: troca na hora e confirma com o servidor (desfaz se der erro)
  function ligarCurtir(bt, enviar) {
    bt.addEventListener('click', async () => {
      if (bt.dataset.ocupado) return;
      const quer = bt.dataset.liked !== 'true', nEl = bt.querySelector('.t-like-n'), antes = Number(nEl.textContent) || 0;
      bt.dataset.liked = String(quer); bt.setAttribute('aria-pressed', String(quer)); nEl.textContent = Math.max(0, antes + (quer ? 1 : -1));
      if (quer) estourar(bt);
      bt.dataset.ocupado = '1';
      try { const r = await enviar(quer); nEl.textContent = r.curtidas; }
      catch (e) { bt.dataset.liked = String(!quer); bt.setAttribute('aria-pressed', String(!quer)); nEl.textContent = antes; }
      finally { delete bt.dataset.ocupado; }
    });
  }
  g.blogTexto = blogTexto; g.blogCurtir = { botao: botaoCurtir, ligar: ligarCurtir };
})(window);
