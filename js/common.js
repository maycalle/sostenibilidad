/* Utilidades comunes · Unidad Sostenibilidad Digital */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const Store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pick = a => a[Math.floor(Math.random() * a.length)];
const fmt = (n, d = 0) => Number(n).toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });

function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200);
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Copiado al portapapeles ✔'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Copiado al portapapeles ✔'); } catch (_) { toast('No se pudo copiar'); }
    ta.remove();
  }
}

/* Campos que se guardan solos en este navegador */
function initSavedFields(prefix) {
  $$('[data-save]').forEach(el => {
    const k = prefix + el.dataset.save;
    const v = Store.get(k, null);
    if (v !== null) { if (el.type === 'checkbox') el.checked = v; else el.value = v; }
    const ev = el.type === 'checkbox' ? 'change' : 'input';
    el.addEventListener(ev, () => Store.set(k, el.type === 'checkbox' ? el.checked : el.value));
  });
}

/* Barra de progreso de lectura + marcado del índice */
function initProgress() {
  const bar = $('.progress');
  const links = $$('.toc a');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, (h.scrollHeight - h.clientHeight));
    if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
  };
  document.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window && links.length) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        const l = links.find(a => a.getAttribute('href') === '#' + e.target.id);
        if (l) l.classList.add('done');
      }
    }), { rootMargin: '0px 0px -60% 0px' });
    $$('section.block[id]').forEach(s => io.observe(s));
  }
}

/* Motor de preguntas tipo test
   questions: [{q, options:[], correct:idx, explain}]
   opts: {oneByOne, noShuffle, onFinish(score,total), scoreEl} */
function mcQuiz(root, questions, opts = {}) {
  const okMsgs = ['¡Correcto!', '¡Bien visto!', '¡Exacto!', '¡Eso es!'];
  const badMsgs = ['No exactamente.', 'Casi…', 'Ojo:', 'Mmm, no.'];
  let score = 0, answered = 0;
  const cards = [];
  const update = () => {
    if (opts.scoreEl) {
      opts.scoreEl.innerHTML = `<span>Aciertos: ${score} / ${questions.length}</span><span class="meter"><i style="width:${(score / questions.length) * 100}%"></i></span>`;
    }
    if (answered === questions.length && opts.onFinish) opts.onFinish(score, questions.length);
  };
  questions.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.innerHTML = `<p class="q-text"><span class="q-num">${i + 1}</span><span>${q.q}</span></p><div class="q-opts"></div><div class="q-feedback" hidden></div>`;
    const box = $('.q-opts', card), fb = $('.q-feedback', card);
    const idx = q.options.map((_, k) => k);
    const order = (opts.noShuffle || q.noShuffle) ? idx : shuffle(idx);
    order.forEach(k => {
      const b = document.createElement('button');
      b.className = 'opt'; b.type = 'button'; b.textContent = q.options[k]; b.dataset.k = k;
      b.addEventListener('click', () => {
        if (card.dataset.done) return;
        card.dataset.done = '1'; answered++;
        const ok = k === q.correct; if (ok) score++;
        if (opts.onAnswer) opts.onAnswer(i, ok);
        $$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.k === q.correct) x.classList.add('ok'); });
        if (!ok) b.classList.add('bad');
        fb.hidden = false; fb.className = 'q-feedback ' + (ok ? 'ok' : 'bad');
        fb.innerHTML = `<strong>${pick(ok ? okMsgs : badMsgs)}</strong> ${q.explain || ''}`;
        if (opts.oneByOne) {
          const nx = document.createElement('button');
          nx.className = 'btn small'; nx.style.marginTop = '10px'; nx.type = 'button';
          nx.textContent = i < questions.length - 1 ? 'Siguiente →' : 'Ver resultado';
          nx.onclick = () => { card.hidden = true; if (cards[i + 1]) { cards[i + 1].hidden = false; } update(); };
          fb.after(nx);
        } else update();
      });
      box.appendChild(b);
    });
    if (opts.oneByOne && i > 0) card.hidden = true;
    cards.push(card); root.appendChild(card);
  });
  update();
  return { get score() { return score; } };
}

/* Respuestas abiertas → texto descargable */
function collectAnswers(title, selector) {
  const lines = [title, '='.repeat(title.length), 'Fecha: ' + new Date().toLocaleString('es-ES'), ''];
  $$(selector).forEach(el => {
    const lab = el.closest('.field')?.querySelector('label')?.textContent?.trim() || el.dataset.save;
    lines.push('▸ ' + lab); lines.push((el.value || '(sin responder)').trim()); lines.push('');
  });
  return lines.join('\n');
}

document.addEventListener('DOMContentLoaded', initProgress);
