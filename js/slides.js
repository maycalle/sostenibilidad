/* Visor de diapositivas: escala el lienzo de 1920×1080 al ancho disponible. */
(function () {
  function initDeck(deck) {
    const stage = deck.querySelector('.deck-stage');
    const canvas = deck.querySelector('.deck-canvas');
    const slides = Array.from(deck.querySelectorAll('.d-slide'));
    const count = deck.querySelector('[data-count]');
    const prev = deck.querySelector('[data-prev]');
    const next = deck.querySelector('[data-next]');
    const full = deck.querySelector('[data-full]');
    const dots = deck.querySelector('[data-dots]');
    let i = 0;

    slides.forEach((s, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Diapositiva ' + (k + 1));
      b.addEventListener('click', () => show(k));
      dots.appendChild(b);
    });

    function fit() {
      const w = stage.clientWidth, h = stage.clientHeight;
      const sc = Math.min(w / 1920, h / 1080);
      const x = (w - 1920 * sc) / 2, y = (h - 1080 * sc) / 2;
      canvas.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + sc + ')';
    }

    function show(k) {
      i = Math.max(0, Math.min(slides.length - 1, k));
      slides.forEach((s, n) => {
        s.hidden = n !== i;
        s.setAttribute('aria-hidden', n !== i ? 'true' : 'false');
      });
      count.textContent = (i + 1) + ' / ' + slides.length;
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      Array.from(dots.children).forEach((d, n) => d.setAttribute('aria-current', n === i ? 'true' : 'false'));
    }

    prev.addEventListener('click', () => show(i - 1));
    next.addEventListener('click', () => show(i + 1));
    stage.addEventListener('click', () => stage.focus());
    stage.addEventListener('keydown', e => {
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); show(i + 1); }
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); show(i - 1); }
      else if (e.key === 'Home') { e.preventDefault(); show(0); }
      else if (e.key === 'End') { e.preventDefault(); show(slides.length - 1); }
    });

    let x0 = null;
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    if (!stage.requestFullscreen) full.hidden = true;
    full.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else stage.requestFullscreen().then(() => stage.focus()).catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => {
      full.textContent = document.fullscreenElement === stage ? '✕ Salir de pantalla completa' : '⛶ Pantalla completa';
      fit();
    });

    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage);
    window.addEventListener('resize', fit);
    fit();
    show(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-deck]').forEach(initDeck);
  });
})();
