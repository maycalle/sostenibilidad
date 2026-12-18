/* ===== Sesión 2 · Obsolescencia ===== */
const S2 = 's2_';

/* ---------- 1. ENCUESTA ---------- */
const POLL = [
  { t: '💔 Se rompió y arreglarlo costaba casi como uno nuevo', r: 'Eso es <strong>obsolescencia económica</strong> (y a veces por diseño: si una pieza es muy difícil de cambiar, la reparación sale cara).' },
  { t: '🔋 La batería ya no aguantaba', r: 'La batería se gasta por <strong>desgaste químico real</strong>. El problema aparece cuando no se puede cambiar fácilmente: entonces es <strong>obsolescencia por diseño</strong>.' },
  { t: '🐢 Iba lento o no podía instalar apps', r: 'Esto es <strong>obsolescencia de software</strong>: el hardware sigue ahí, pero el software le pide más de lo que puede dar o deja de actualizarse.' },
  { t: '✨ Quería uno mejor / el mío se veía antiguo', r: 'Esto es <strong>obsolescencia percibida</strong>: funcionaba, pero lo sentíamos viejo. Es la más frecuente… y la que más depende de nosotros.' },
  { t: '🫥 Lo perdí o me lo robaron', r: 'Eso no es obsolescencia, ¡es mala suerte! Pero ojo: ¿tenías activada la función para localizarlo y bloquearlo?' },
  { t: '🏆 Sigo con mi primer móvil', r: '¡Eres la excepción! Cuéntale a la clase cómo lo has conseguido.' }
];
function initPoll() {
  const root = $('#poll'), fb = $('#poll-fb');
  POLL.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.type = 'button'; b.textContent = p.t;
    b.onclick = () => {
      $$('.opt', root).forEach(x => x.classList.remove('ok')); b.classList.add('ok');
      fb.hidden = false; fb.innerHTML = `<strong>🔎 ¿Qué tipo es?</strong>${p.r} Ahora vamos a ver todos los tipos.`;
      Store.set(S2 + 'poll', i);
    };
    root.appendChild(b);
  });
}

/* ---------- 3. CLASIFICA EL CASO ---------- */
const TYPES = ['Programada', 'De software', 'Percibida', 'Por diseño o incompatibilidad', 'Económica'];
const CASES = [
  { q: 'En los años 20, los fabricantes de bombillas acuerdan que ninguna dure más de 1.000 horas y se multan entre ellos si alguien lo incumple.', correct: 0,
    explain: 'El cártel Phoebus es el ejemplo de manual de obsolescencia <strong>programada</strong>: se reduce la vida del producto a propósito.' },
  { q: 'Tu ordenador funciona perfectamente, pero desde octubre de 2025 ya no recibe parches de seguridad gratuitos porque no cumple los requisitos para pasar de Windows 10 a Windows 11.', correct: 1,
    explain: 'Es obsolescencia <strong>de software</strong>. La consultora Canalys estimó que unos 240 millones de PC podrían acabar como residuo por este motivo. Alternativa: instalar un sistema como Linux y seguir usándolo.' },
  { q: 'Tu móvil va genial, pero ha salido el nuevo modelo con otro diseño y en clase “todo el mundo” lo tiene.', correct: 2,
    explain: 'Obsolescencia <strong>percibida</strong>: el aparato no tiene ningún problema, el “problema” lo crean el marketing y la presión social.' },
  { q: 'Te piden 280 € por cambiar la pantalla de un móvil que te costó 320 €.', correct: 4,
    explain: 'Obsolescencia <strong>económica</strong>: técnicamente se puede reparar, pero el precio empuja a comprar otro. Ojo: la nueva etiqueta de la UE no tiene en cuenta el precio de los repuestos.' },
  { q: 'Tus auriculares inalámbricos aguantan cada vez menos y la batería está pegada dentro: es imposible cambiarla sin romperlos.', correct: 3,
    explain: 'Obsolescencia <strong>por diseño</strong>: el desgaste de la batería es normal, pero el diseño impide repararlo. Por eso la UE exigirá baterías reemplazables por el usuario en aparatos portátiles a partir de 2027.' }
];
function initCases() {
  mcQuiz($('#cases'), CASES.map(c => ({ ...c, options: TYPES })), { noShuffle: true, scoreEl: $('#cases-score') });
}


/* ---------- OBSOLESCENCIA PERCIBIDA 2.0 ---------- */
const TECH = ['Prisa o escasez', 'Precio troceado', 'Publicidad de influencer', 'Presión social o moda', 'Modelo nuevo cada año'];
const FOMO = [
  { q: '“⚠️ ¡Solo quedan 2 unidades! Esta oferta termina en 09:59”', correct: 0,
    explain: 'Es un patrón oscuro de <strong>urgencia y escasez</strong>: el contador y las “últimas unidades” buscan que compres sin comparar ni pensarlo.' },
  { q: '“Llévatelo hoy por solo 24,99 €/mes”', correct: 1,
    explain: '<strong>Precio troceado</strong>: ¿cuántos meses son? Multiplica siempre para conocer el precio real (y mira si hay intereses o permanencia).' },
  { q: 'Un youtuber abre la caja del último modelo: “Brutal, os lo recomiendo 100 %”. Abajo, en pequeño: #publi', correct: 2,
    explain: 'Es <strong>publicidad de influencer</strong>. Está bien que lo indique (¡es obligatorio!), pero recuerda: le pagan o le regalan el producto.' },
  { q: '“El color del año: este verano todo el mundo lo lleva en azul glaciar”', correct: 3,
    explain: '<strong>Presión social y moda</strong>: no te habla de lo que hace el móvil, sino de lo que los demás tienen.' },
  { q: '“Nuevo modelo 17: un 8 % más rápido que el 16”', correct: 4,
    explain: 'Un <strong>modelo nuevo cada año</strong> con una mejora pequeña. Para la mayoría de usos, un 8 % no se nota… pero hace que el anterior parezca viejo.' }
];
function initFomo() {
  if (!$('#fomo-quiz')) return;
  mcQuiz($('#fomo-quiz'), FOMO.map(f => ({ ...f, options: TECH })), { noShuffle: true, scoreEl: $('#fomo-score') });
}

/* ---------- QUE TE DURE: MITOS Y VERDADES ---------- */
const MYTHS = [
  { t: 'Hay que gastar la batería hasta el 0 % antes de cargarla.', v: 'mito', e: 'Eso valía para las baterías de níquel antiguas, que tenían “efecto memoria”. Las de litio actuales sufren más con las descargas completas: mejor cargarlas antes de que bajen mucho.' },
  { t: 'El calor es el peor enemigo de la batería.', v: 'real', e: 'El calor acelera la degradación química de la batería. Evita el sol directo, el coche en verano y jugar mientras carga.' },
  { t: 'Cargar el móvil toda la noche lo destroza.', v: 'medias', e: 'Los móviles actuales dejan de cargar al llegar al 100 %. Aun así, pasar muchas horas al 100 % la desgasta un poco: activa la carga optimizada o el límite de carga.' },
  { t: 'Cerrar todas las apps en segundo plano ahorra batería.', v: 'mito', e: 'El sistema ya “congela” las apps que no usas. Volver a abrirlas desde cero puede gastar más. Cierra solo las que se cuelgan o usan el GPS.' },
  { t: 'Cualquier cargador barato sirve.', v: 'mito', e: 'Con el USB-C universal puedes reutilizar cargadores de confianza, pero los muy baratos sin certificar pueden calentarse, estropear la batería o ser peligrosos.' },
  { t: 'Una funda y un protector de pantalla alargan la vida del móvil.', v: 'real', e: 'La pantalla rota es una de las averías más frecuentes y de las reparaciones más caras. Un protector cuesta mucho menos.' },
  { t: 'Con restablecer de fábrica ya puedo vender mi móvil tranquilo.', v: 'medias', e: 'Borra tus datos, sí. Pero antes cierra sesión en tu cuenta (si no, el bloqueo antirrobo impedirá que el nuevo dueño lo use) y saca la SIM y la tarjeta de memoria.' },
  { t: 'Si el móvil va lento, ya no tiene arreglo.', v: 'mito', e: 'A menudo basta con liberar espacio, borrar apps que no usas, actualizar el sistema o, en un ordenador, cambiar el disco por un SSD o instalar un sistema más ligero.' }
];
function initMyths() {
  const root = $('#myths'); if (!root) return;
  const lbl = { mito: '❌ Mito', real: '✅ Realidad', medias: '⚖️ A medias' };
  let seen = 0;
  const upd = () => { $('#myth-count').textContent = `${seen} / ${MYTHS.length} descubiertas`; };
  MYTHS.forEach(m => {
    const c = document.createElement('div');
    c.className = 'myth';
    c.innerHTML = `<p class="myth-t">“${m.t}”</p><div class="row myth-btns"><button type="button" class="btn small ghost" data-g="mito">Mito</button><button type="button" class="btn small ghost" data-g="real">Realidad</button><button type="button" class="btn small ghost" data-g="medias">A medias</button></div><div class="myth-a" hidden></div>`;
    $$('.myth-btns button', c).forEach(b => b.onclick = () => {
      const ok = b.dataset.g === m.v;
      c.classList.add(ok ? 'ok' : 'bad');
      $('.myth-btns', c).hidden = true;
      const a = $('.myth-a', c); a.hidden = false;
      a.innerHTML = `<strong>${lbl[m.v]}</strong> ${ok ? '· ¡Acertaste!' : '· Tú dijiste: ' + lbl[b.dataset.g].slice(2)}<br>${m.e}`;
      seen++; upd();
    });
    root.appendChild(c);
  });
  upd();
}

/* ---------- 4. LÍNEA TEMPORAL ---------- */
const TIMELINE = [
  { y: '1924', t: 'Cártel Phoebus', b: 'Los grandes fabricantes de bombillas acuerdan limitar su vida a 1.000 horas. Se descubrió décadas después al estudiar los documentos internos.' },
  { y: '2015', t: 'Francia convierte la obsolescencia programada en delito', b: 'Es el primer país que la castiga penalmente, con multas y penas de prisión. Desde 2021 también obliga a mostrar un índice de reparabilidad en algunos aparatos.' },
  { y: '2024', t: 'Cargador universal USB-C', b: 'Desde el 28 de diciembre de 2024, móviles, tablets, cámaras, auriculares, consolas portátiles… vendidos en la UE deben cargarse por USB-C. Los portátiles, desde el 28 de abril de 2026. Además, se pueden vender sin cargador: menos cargadores repetidos en los cajones.' },
  { y: '2024', t: 'Se aprueba el “derecho a reparar”', b: 'La Directiva (UE) 2024/1799 obliga a los fabricantes de ciertos productos (móviles, tablets, lavadoras, frigoríficos, aspiradoras…) a ofrecer reparación también <strong>fuera de garantía</strong>, a un precio razonable, y prohíbe trucos de software o hardware que impidan reparar. Si reparas dentro de garantía, esta se amplía 12 meses. También crea una plataforma europea para encontrar talleres.' },
  { y: '2025', t: 'Etiqueta con nota de reparabilidad', b: 'Desde el 20 de junio de 2025, móviles y tablets nuevos en la UE deben: ofrecer repuestos durante <strong>7 años</strong> después de dejar de venderse (y entregarlos en 5-10 días laborables), dar al menos <strong>5 años</strong> de actualizaciones del sistema, tener baterías que aguanten al menos 800 ciclos conservando el 80 % de capacidad, y mostrar una nota de reparabilidad de A a E.' },
  { y: '2026', t: 'Plazo del derecho a reparar', b: 'El 31 de julio de 2026 terminó el plazo para que los países de la UE incorporasen la directiva a sus leyes. A partir de ahí, reparar debe ser más fácil y barato en toda la UE.' },
  { y: '2027', t: 'Baterías que puedes cambiar tú', b: 'El Reglamento europeo de baterías exige que, a partir del 18 de febrero de 2027, las baterías de los aparatos portátiles puedan ser retiradas y sustituidas por el propio usuario (con algunas excepciones).' }
];
function initTimeline() {
  const root = $('#timeline');
  TIMELINE.forEach(e => {
    const it = document.createElement('div');
    it.className = 'tl-item';
    it.innerHTML = `<button type="button" aria-expanded="false"><span class="yr">${e.y}</span><span class="tt">${e.t}</span><span class="plus">+</span></button><div class="tl-body">${e.b}</div>`;
    const b = $('button', it);
    b.onclick = () => { it.classList.toggle('open'); b.setAttribute('aria-expanded', it.classList.contains('open')); };
    root.appendChild(it);
  });
}

/* ---------- 5. ETIQUETA ---------- */
const ECOLS = ['#00a651', '#50b848', '#bed630', '#fff200', '#fdb913', '#f37021', '#ed1c24'];
const PHONES = [
  { name: 'Zentro X5 Pro', brand: 'ZENTRO', energy: 'C', hours: '35 h 20 min', cycles: '800', drop: 'D', rep: 'D', ip: 'IP68' },
  { name: 'Kova Fair 2', brand: 'KOVA', energy: 'A', hours: '46 h 10 min', cycles: '1 200', drop: 'B', rep: 'A', ip: 'IP54' }
];
function labelHTML(p) {
  const L = 'ABCDEFG';
  const scale = [...L].map((l, i) => `<div style="background:${ECOLS[i]};width:${40 + i * 8}%;${i === 3 ? 'color:#222' : ''}" ${l === p.energy ? `class="me" data-l="${l}"` : ''}>${l}</div>`).join('');
  return `<div class="eulabel" aria-label="Etiqueta del ${p.name}">
    <div class="top"><span class="eu">ENERGY · UE</span><span class="model">${p.brand}<br><small style="font-weight:600">${p.name}</small></span></div>
    <div class="scale">${scale}</div>
    <div class="icons">
      <div class="ic">🔋<b>${p.hours}</b><small>autonomía por carga</small></div>
      <div class="ic">🔁<b>${p.cycles}</b><small>ciclos de batería (mín. 80 %)</small></div>
      <div class="ic">📉<b>Clase ${p.drop}</b><small>resistencia a caídas</small></div>
      <div class="ic">💧<b>${p.ip}</b><small>protección polvo y agua</small></div>
      <div class="ic rep">🔧<b>Reparabilidad: clase ${p.rep}</b><small>escala de A (muy fácil) a E (muy difícil)</small></div>
    </div></div>`;
}
const LABEL_Q = [
  { q: '¿Qué móvil será más fácil de reparar?', options: ['Zentro X5 Pro', 'Kova Fair 2', 'Los dos igual', 'La etiqueta no lo dice'], correct: 1,
    explain: 'El Kova tiene <strong>clase A</strong> de reparabilidad; el Zentro, D. La nota tiene en cuenta cómo de fácil es desmontarlo, qué herramientas hacen falta y si hay repuestos e información de reparación.' },
  { q: 'Vas mucho a la playa y a la piscina. ¿Cuál aguanta mejor el agua y el polvo?', options: ['Zentro X5 Pro (IP68)', 'Kova Fair 2 (IP54)', 'Los dos igual'], correct: 0,
    explain: 'En el código IP, el primer número es el polvo (máx. 6) y el segundo el agua (máx. 8). <strong>IP68</strong> soporta inmersión; IP54 solo salpicaduras. ¡No siempre un móvil gana en todo!' },
  { q: '¿Qué dato importante NO aparece en la etiqueta?', options: ['La autonomía', 'La resistencia a caídas', 'El precio de los repuestos y de la reparación', 'La clase de reparabilidad'], correct: 2,
    explain: 'Las asociaciones de consumidores lo critican: una clase A <strong>no garantiza</strong> que la reparación sea barata. El fabricante debe publicar los precios de los repuestos en su web: ¡búscalos antes de comprar!' },
];
function initLabels() {
  $('#labels').innerHTML = PHONES.map(labelHTML).join('');
  mcQuiz($('#label-quiz'), LABEL_Q, { scoreEl: $('#label-score') });
}

/* ---------- TALLER DE REPARACIÓN ---------- */
const WS = [
  { id: 'nimbo', name: 'Nimbo X', ico: '📱', tag: 'Diseño sellado y muy fino',
    info: '<strong>Ficha del fabricante:</strong> batería disponible en el servicio técnico oficial y en talleres autorizados. Hay manual de reparación, pero solo para talleres.',
    steps: [
      { t: 'Apagar el móvil y comprobar que no está caliente.', min: 1 },
      { t: 'Calentar la tapa trasera de cristal con una pistola de calor para ablandar el pegamento.', min: 5, tool: 'Pistola de calor', risk: 'Si te pasas de temperatura, puedes dañar la batería.' },
      { t: 'Levantar el cristal con una ventosa y deslizar púas de plástico por el borde.', min: 10, tool: 'Ventosa y púas', risk: 'El cristal trasero puede romperse.' },
      { t: 'Quitar 8 tornillos de cabeza especial que sujetan una placa protectora.', min: 4, tool: 'Destornillador especial' },
      { t: 'Desconectar la batería de la placa base.', min: 2 },
      { t: 'Despegar la batería: está fijada con adhesivo muy fuerte. Usar alcohol isopropílico y una tarjeta de plástico.', min: 10, tool: 'Alcohol isopropílico', risk: 'Si la batería se dobla o se perfora, puede incendiarse.' },
      { t: 'Colocar la batería nueva y conectarla.', min: 2 },
      { t: 'Poner adhesivo nuevo y volver a pegar la tapa trasera. Si no se hace bien, deja de ser resistente al agua.', min: 8, tool: 'Adhesivo de recambio' },
      { t: 'Encender: aparece un aviso de “pieza no reconocida” porque la batería no está vinculada al móvil.', min: 1, risk: 'Algunas funciones, como el estado de la batería, dejan de mostrarse.' }
    ] },
  { id: 'terra', name: 'Terra 2', ico: '📲', tag: 'Diseño modular',
    info: '<strong>Ficha del fabricante:</strong> batería a la venta para cualquier persona en su web. Guía de reparación gratuita con fotos y vídeo.',
    steps: [
      { t: 'Apagar el móvil.', min: 1 },
      { t: 'Retirar la tapa trasera con la uña, usando la ranura de la esquina.', min: 1 },
      { t: 'Quitar 4 tornillos estándar de estrella.', min: 2, tool: '' },
      { t: 'Tirar de la pestaña de la batería para sacarla: no está pegada.', min: 1 },
      { t: 'Colocar la batería nueva y poner los 4 tornillos.', min: 2 },
      { t: 'Poner la tapa y encender. Todo funciona.', min: 1 }
    ] }
];
let wsDone = 0;
function initWorkshop() {
  const root = $('#workshop'); if (!root) return;
  WS.forEach(ph => {
    const col = document.createElement('div');
    col.className = 'ws-phone';
    col.innerHTML = `<div class="ws-head"><span class="ws-ico">${ph.ico}</span><div><h4>${ph.name}</h4><small>${ph.tag}</small></div></div>
      <p class="ws-info">${ph.info}</p>
      <div class="ws-stats"><div><b class="s-steps">0</b><span>pasos</span></div><div><b class="s-tools">0</b><span>herramientas especiales</span></div><div><b class="s-min">0</b><span>minutos</span></div><div><b class="s-risk">0</b><span>riesgos</span></div></div>
      <ol class="ws-log"></ol>
      <button type="button" class="btn small ws-next">🔧 Siguiente paso</button>`;
    let i = 0, tools = 0, min = 0, risk = 0;
    const btn = $('.ws-next', col), log = $('.ws-log', col);
    btn.onclick = () => {
      const st = ph.steps[i];
      min += st.min; if (st.tool) tools++; if (st.risk) risk++;
      const li = document.createElement('li');
      li.innerHTML = `${st.t}${st.tool ? ` <span class="ws-tag tool">🧰 ${st.tool}</span>` : ''}${st.risk ? `<div class="ws-tag risk">⚠️ ${st.risk}</div>` : ''}`;
      log.appendChild(li);
      i++;
      $('.s-steps', col).textContent = i; $('.s-tools', col).textContent = tools; $('.s-min', col).textContent = min; $('.s-risk', col).textContent = risk;
      if (i === ph.steps.length) {
        btn.disabled = true; btn.textContent = '✅ Batería cambiada';
        col.classList.add('done'); wsDone++;
        if (wsDone === WS.length) { const r = $('#rating'); r.classList.add('ready'); toast('¡Reparaciones terminadas! Ahora, pon nota.'); }
      }
    };
    root.appendChild(col);
  });
}

const CRITERIA = [
  { t: '🪜 Desmontaje', o: ['Muchos pasos y complicados', 'Bastantes pasos', 'Pocos pasos y sencillos'], exp: { nimbo: 0, terra: 2 } },
  { t: '🔩 Uniones', o: ['Piezas pegadas', 'Tornillos y algo de pegamento', 'Tornillos o pestañas'], exp: { nimbo: 0, terra: 2 } },
  { t: '🧰 Herramientas', o: ['Varias especiales', 'Alguna especial', 'Comunes o ninguna'], exp: { nimbo: 0, terra: 2 } },
  { t: '⚠️ Riesgo de romper algo', o: ['Alto', 'Medio', 'Bajo'], exp: { nimbo: 0, terra: 2 } },
  { t: '📦 Repuestos e información', o: ['No hay', 'Solo para talleres', 'Para cualquier persona'], exp: { nimbo: 1, terra: 2 } }
];
const toClass = p => p >= 9 ? 'A' : p >= 7 ? 'B' : p >= 5 ? 'C' : p >= 3 ? 'D' : 'E';
function initRating() {
  const root = $('#rating'); if (!root) return;
  const saved = Store.get(S2 + 'rating', {});
  const sel = (ph, ci) => `<select data-ph="${ph}" data-ci="${ci}" aria-label="${CRITERIA[ci].t} · ${ph}"><option value="">—</option>${CRITERIA[ci].o.map((o, k) => `<option value="${k}" ${saved[ph + ci] === String(k) ? 'selected' : ''}>${k} · ${o}</option>`).join('')}</select>`;
  root.innerHTML = `<div class="rate-wrap"><table class="rate"><thead><tr><th>Criterio</th><th>📱 Nimbo X</th><th>📲 Terra 2</th></tr></thead><tbody>
    ${CRITERIA.map((c, i) => `<tr><td>${c.t}</td><td data-l="📱 Nimbo X">${sel('nimbo', i)}</td><td data-l="📲 Terra 2">${sel('terra', i)}</td></tr>`).join('')}
    <tr class="tot"><td>Total y clase</td><td data-l="📱 Nimbo X"><span id="tot-nimbo">–</span></td><td data-l="📲 Terra 2"><span id="tot-terra">–</span></td></tr></tbody></table></div>
    <div class="row" style="margin-top:10px"><button class="btn small" type="button" id="rate-check">Comparar con el experto</button></div><div id="rate-fb"></div>`;
  const calc = () => {
    ['nimbo', 'terra'].forEach(ph => {
      const v = $$(`select[data-ph="${ph}"]`, root).map(x => x.value);
      const out = $('#tot-' + ph);
      if (v.some(x => x === '')) { out.textContent = '–'; return; }
      const p = v.reduce((a, b) => a + +b, 0);
      out.innerHTML = `${p} / 10 → <span class="rclass c${toClass(p)}">${toClass(p)}</span>`;
    });
  };
  $$('select', root).forEach(x => x.addEventListener('change', () => { saved[x.dataset.ph + x.dataset.ci] = x.value; Store.set(S2 + 'rating', saved); calc(); }));
  calc();
  $('#rate-check').onclick = () => {
    if ($$('select', root).some(x => x.value === '')) { toast('Completa todas las casillas primero'); return; }
    let match = 0;
    $$('select', root).forEach(x => { const e = CRITERIA[+x.dataset.ci].exp[x.dataset.ph]; const ok = Math.abs(+x.value - e) <= 0; x.classList.toggle('ok', ok); x.classList.toggle('bad', !ok); if (ok) match++; });
    const en = CRITERIA.reduce((a, c) => a + c.exp.nimbo, 0), et = CRITERIA.reduce((a, c) => a + c.exp.terra, 0);
    $('#rate-fb').innerHTML = `<div class="callout idea"><strong>Valoración del experto: Nimbo X → ${en}/10, clase ${toClass(en)} · Terra 2 → ${et}/10, clase ${toClass(et)}</strong>
      Coincides en ${match} de 10 casillas (en verde). El Nimbo X necesita muchos pasos, piezas pegadas, herramientas especiales y tiene riesgos; solo suma algo en repuestos, porque los talleres pueden conseguirlos. El Terra 2 se repara en unos minutos con un destornillador normal.<br><br>
      <strong>Ojo:</strong> la nota de reparabilidad no lo es todo. El Nimbo X puede tener mejor cámara o ser más resistente al agua. Al comprar, hay que valorar <em>todo</em> lo que importa para ti.</div>`;
  };
}

/* ---------- DIAGNÓSTICO DEL MÓVIL ---------- */
const OS_HELP = {
  android: '<strong>Dónde buscar en Android</strong> (los menús cambian un poco según la marca): <ul><li><strong>Antigüedad y modelo</strong>: Ajustes › Información del teléfono.</li><li><strong>Batería</strong>: Ajustes › Batería. Algunos modelos muestran el “estado” o la “salud” de la batería.</li><li><strong>Almacenamiento</strong>: Ajustes › Almacenamiento.</li><li><strong>Actualización de seguridad</strong>: Ajustes › Seguridad (o Información del teléfono) › fecha del “parche de seguridad”.</li></ul>',
  ios: '<strong>Dónde buscar en iPhone</strong>: <ul><li><strong>Antigüedad y modelo</strong>: Ajustes › General › Información.</li><li><strong>Batería</strong>: Ajustes › Batería › Estado y carga (aparece la “capacidad máxima”).</li><li><strong>Almacenamiento</strong>: Ajustes › General › Almacenamiento del iPhone.</li><li><strong>Actualizaciones</strong>: Ajustes › General › Actualización de software.</li></ul>'
};
const DIAG_Q = [
  { id: 'age', t: '📅 ¿Cuántos años tiene tu móvil?', o: [['0', 'Menos de 1 año'], ['1', '1-2 años'], ['3', '3-4 años'], ['5', '5 años o más']] },
  { id: 'bat', t: '🔋 Salud de la batería (capacidad máxima)', o: [['g', '90 % o más'], ['a', 'Entre 80 % y 89 %'], ['r', 'Menos del 80 %'], ['?', 'No lo sé']] },
  { id: 'day', t: '🌙 ¿Llegas al final del día con batería?', o: [['g', 'Sí, sin problema'], ['a', 'Justo'], ['r', 'No, tengo que cargarlo antes']] },
  { id: 'sto', t: '💾 Almacenamiento ocupado', o: [['g', 'Menos del 70 %'], ['a', 'Entre 70 % y 90 %'], ['r', 'Más del 90 %'], ['?', 'No lo sé']] },
  { id: 'upd', t: '🛡️ Última actualización de seguridad', o: [['g', 'Hace menos de 3 meses'], ['a', 'Entre 3 y 12 meses'], ['r', 'Hace más de un año, o ya no recibe'], ['?', 'No lo sé']] },
  { id: 'phy', t: '📱 Estado físico', o: [['g', 'Perfecto o con pequeños arañazos'], ['r', 'Pantalla rota'], ['a', 'Otra avería (botón, conector, cámara…)']] },
  { id: 'spd', t: '⚡ ¿Cómo va?', o: [['g', 'Fluido'], ['a', 'A veces lento'], ['r', 'Muy lento o se cuelga']] }
];
let diagText = '';
function initDiagnosis() {
  const tabs = $('#os-tabs'); if (!tabs) return;
  const help = $('#os-help');
  const setOS = os => { help.innerHTML = OS_HELP[os]; $$('button', tabs).forEach(b => b.classList.toggle('ghost', b.dataset.os !== os)); Store.set(S2 + 'os', os); };
  $$('button', tabs).forEach(b => b.onclick = () => setOS(b.dataset.os));
  setOS(Store.get(S2 + 'os', 'android'));
  const form = $('#diag-form');
  form.innerHTML = DIAG_Q.map(q => `<div class="field"><label for="dq-${q.id}">${q.t}</label><select id="dq-${q.id}" data-save="dq-${q.id}"><option value="">Elige una opción</option>${q.o.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`).join('');
  $('#diag-go').onclick = () => {
    const v = Object.fromEntries(DIAG_Q.map(q => [q.id, $('#dq-' + q.id).value]));
    if (Object.values(v).some(x => x === '')) { toast('Responde todas las preguntas'); return; }
    const items = [];
    let batState = v.bat === '?' ? v.day : (v.bat === 'r' || v.day === 'r') ? 'r' : (v.bat === 'a' || v.day === 'a') ? 'a' : 'g';
    items.push({ k: '🔋 Batería', s: batState, txt: batState === 'r' ? 'Está desgastada. <strong>Cambiar solo la batería</strong> cuesta mucho menos que un móvil nuevo y puede darle años de vida.' : batState === 'a' ? 'Tiene el desgaste normal del uso. Cuídala: evita el calor y no la dejes siempre al 0 % o al 100 %.' : 'Está en buena forma. ¡Sigue así!' });
    items.push({ k: '💾 Almacenamiento', s: v.sto === '?' ? 'a' : v.sto, txt: v.sto === 'r' ? 'Casi lleno: <strong>libera espacio</strong> (fotos repetidas, vídeos, apps que no usas). Sin espacio libre el móvil va lento y no puede actualizarse.' : v.sto === 'a' ? 'Vigílalo: haz limpieza de vez en cuando.' : v.sto === '?' ? 'Míralo en Ajustes › Almacenamiento.' : 'Tienes espacio de sobra.' });
    items.push({ k: '🛡️ Seguridad', s: v.upd === '?' ? 'a' : v.upd, txt: v.upd === 'r' ? '<strong>Sin parches de seguridad recientes</strong> tu móvil es más vulnerable. Comprueba si hay actualizaciones pendientes. Si ya no recibe, úsalo para tareas sin datos sensibles o valora un móvil reacondicionado.' : v.upd === 'a' ? 'Busca si hay actualizaciones pendientes e instálalas.' : v.upd === '?' ? 'Busca la fecha del último parche de seguridad en Ajustes.' : 'Está al día. Perfecto.' });
    items.push({ k: '📱 Estado físico', s: v.phy, txt: v.phy === 'r' ? 'Una pantalla rota puede ir a más. Pide presupuesto: si cuesta menos de la mitad que un móvil nuevo, suele compensar repararla. Y después, protector.' : v.phy === 'a' ? 'Pide presupuesto en un taller: muchas averías tienen arreglo.' : 'Sigue usando funda y protector.' });
    items.push({ k: '⚡ Rendimiento', s: v.spd, txt: v.spd === 'g' ? 'Va bien.' : 'Prueba a liberar espacio, actualizar, desinstalar apps que no usas y reiniciarlo. Como último paso, un restablecimiento de fábrica (con copia de seguridad antes).' });
    const reds = items.filter(i => i.s === 'r').map(i => i.k);
    let verdict;
    if (v.upd === 'r') verdict = '🟠 <strong>Tu móvil funciona, pero su seguridad está en riesgo.</strong> Si sigue sin recibir actualizaciones, piensa en un reacondicionado para cuando toque cambiar, y lleva este a reutilizar o reciclar.';
    else if (reds.length) verdict = `🟡 <strong>Tu móvil tiene arreglo.</strong> Céntrate en: ${reds.join(', ')}. Con estas acciones puede durarte bastante más.`;
    else verdict = `🟢 <strong>¡Tu móvil está en forma!</strong> ${+v.age >= 3 ? 'Y ya tiene unos años: cada año extra que lo uses reduce su impacto.' : 'Cuídalo y puede durarte muchos años.'}`;
    const col = { g: '🟢', a: '🟡', r: '🔴' };
    const out = $('#diag-out'); out.hidden = false;
    out.innerHTML = `<div class="diag-report"><h3>🩺 Informe de tu móvil</h3>${items.map(i => `<div class="diag-row"><span class="dot">${col[i.s]}</span><div><strong>${i.k}</strong><br>${i.txt}</div></div>`).join('')}<div class="verdict">${verdict}</div></div>`;
    diagText = ['DIAGNÓSTICO DE MI MÓVIL', ...items.map(i => `${col[i.s]} ${i.k}: ${i.txt.replace(/<[^>]+>/g, '')}`), 'Conclusión: ' + verdict.replace(/<[^>]+>/g, '')].join('\n');
  };
}

/* ---------- TEST FINAL DE LA UNIDAD ---------- */
const TEST = [
  { c: 'RAEE', q: '¿Qué es un RAEE?', options: ['Un aparato eléctrico o electrónico del que su dueño se quiere deshacer', 'Un tipo de batería recargable', 'Una tienda que vende aparatos reacondicionados', 'Un contenedor amarillo especial'], correct: 0, explain: 'RAEE significa Residuo de Aparato Eléctrico y Electrónico. Por ley tiene una recogida propia: nunca va a la basura normal.' },
  { c: 'Análisis de ciclo de vida', q: '¿Para qué sirve un análisis de ciclo de vida (ACV)?', options: ['Para saber cuántos años durará la batería', 'Para medir el impacto de un producto en todas sus etapas, de la extracción al fin de vida', 'Para calcular el precio de un móvil', 'Para decidir cuándo cambiar de móvil'], correct: 1, explain: 'El ACV mide energía, materiales y emisiones “de la cuna a la tumba”. En un móvil muestra que casi todo el impacto está en la fabricación.' },
  { c: 'Huella de carbono', q: 'Según el ciclo de vida, ¿qué reduce más la huella de carbono de un móvil?', options: ['Cargarlo menos veces', 'Bajar el brillo de la pantalla', 'Usarlo durante más años', 'Apagarlo por la noche'], correct: 2, explain: 'Alrededor del 80 % del CO₂ se emite al fabricarlo. Cuantos más años lo usas, más se “reparte” ese impacto.' },
  { c: 'Materias primas críticas', q: '¿Qué son las materias primas críticas?', options: ['Materiales tóxicos prohibidos en la UE', 'Materiales importantes para la tecnología cuyo suministro es arriesgado', 'Los plásticos que no se pueden reciclar', 'Los metales que contiene la carcasa'], correct: 1, explain: 'Son escasos, difíciles de sustituir o se extraen en pocos países: cobalto, litio, tierras raras, tantalio…' },
  { c: 'Planta de reciclaje', q: 'En una planta de reciclaje, ¿qué hay que hacer siempre antes de triturar los aparatos?', options: ['Pintarlos', 'Pesarlos uno a uno', 'Descontaminarlos: retirar baterías y sustancias peligrosas', 'Lavarlos con agua'], correct: 2, explain: 'Si una batería de litio llega a la trituradora puede provocar un incendio. Por eso la descontaminación va primero.' },
  { c: 'Minería urbana', q: '¿Qué es la minería urbana?', options: ['Recuperar metales valiosos de los aparatos desechados', 'Construir minas cerca de las ciudades', 'Buscar aparatos en los vertederos', 'Fabricar móviles en las ciudades'], correct: 0, explain: 'Nuestros aparatos viejos son una “mina” de oro, plata, cobre o cobalto… si llegan a una planta autorizada.' },
  { c: 'Economía circular', q: '¿Qué busca la economía circular?', options: ['Fabricar más rápido', 'Que productos y materiales sigan en uso el máximo tiempo posible', 'Reciclar todo nada más comprarlo', 'Vender productos más baratos'], correct: 1, explain: 'Frente al modelo lineal (extraer, fabricar, usar, tirar), la economía circular alarga la vida de los productos y recupera sus materiales.' },
  { c: 'Jerarquía de residuos', q: 'Según la jerarquía de residuos, ¿cuál es la MEJOR opción?', options: ['Reciclar', 'Prevenir: comprar menos y cuidar lo que tienes', 'Obtener energía del residuo', 'Llevarlo al vertedero'], correct: 1, explain: 'Lo mejor es que el residuo ni siquiera exista. Después vienen reparar y reutilizar, y luego reciclar.' },
  { c: 'Tipos de obsolescencia', q: 'Tu móvil funciona bien, pero lo cambias porque ha salido un modelo nuevo. ¿Qué tipo de obsolescencia es?', options: ['Programada', 'De software', 'Percibida', 'Económica'], correct: 2, explain: 'Es obsolescencia percibida: el aparato está bien, pero el marketing o la presión social nos hacen sentirlo viejo.' },
  { c: 'Reparabilidad', q: '¿Qué hace que un móvil sea fácil de reparar?', options: ['Que sea muy fino', 'Que tenga la batería bien pegada', 'Pocos pasos, tornillos estándar, repuestos e información disponibles', 'Que solo lo pueda abrir el fabricante'], correct: 2, explain: 'Son los criterios de la nota de reparabilidad que aparece en la etiqueta europea, de la A a la E.' },
  { c: 'Garantía y repuestos', q: 'En España, ¿cuánto dura la garantía legal de un producto nuevo?', options: ['6 meses', '1 año', '3 años', '10 años'], correct: 2, explain: 'Desde 2022 son 3 años. Además, los fabricantes deben tener repuestos durante 10 años.' },
  { c: 'Mantenimiento preventivo', q: '¿Qué es el mantenimiento preventivo de un dispositivo?', options: ['Llevarlo al técnico cuando se rompe', 'Revisarlo y cuidarlo antes de que falle: batería, espacio libre, actualizaciones…', 'Cambiarlo cada dos años', 'Restablecerlo de fábrica cada mes'], correct: 1, explain: 'Cuidar el hardware (batería, temperatura, protección) y el software (actualizaciones, espacio) alarga su vida.' }
];

let testText = '';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function initExam() {
  const root = $('#exam'), nameEl = $('#p-name');
  let order, optOrder, answers, i;
  const saved = Store.get(S2 + 'exam', null);
  if (saved) { nameEl.readOnly = true; showResult(saved); } else start();

  function start() {
    nameEl.readOnly = false;
    root.innerHTML = `<div class="exam-start"><p>📝 <strong>${TEST.length} preguntas</strong> · unos 6 minutos</p><button class="btn lime" type="button" id="ex-go">Empezar el test</button></div>`;
    $('#ex-go', root).onclick = () => {
      if (nameEl.value.trim().length < 3) { toast('Escribe tu nombre y grupo para empezar'); nameEl.focus(); return; }
      nameEl.readOnly = true;
      order = shuffle(TEST.map((_, k) => k));
      optOrder = order.map(k => shuffle(TEST[k].options.map((_, o) => o)));
      answers = new Array(TEST.length).fill(null); i = 0;
      render();
    };
  }

  function render() {
    const q = TEST[order[i]];
    const done = answers.filter(a => a !== null).length;
    root.innerHTML = `<div class="exam-top"><span>Pregunta ${i + 1} de ${TEST.length}</span><span>${done} de ${TEST.length} respondidas</span></div>
      <div class="exam-dots">${order.map((_, j) => `<button type="button" class="ed${j === i ? ' on' : ''}${answers[j] !== null ? ' done' : ''}" data-j="${j}" aria-label="Pregunta ${j + 1}">${j + 1}</button>`).join('')}</div>
      <div class="q-card"><p class="q-text"><span class="q-num">${i + 1}</span><span>${q.q}</span></p>
      <div class="q-opts exam-opts">${optOrder[i].map(o => `<button type="button" class="opt${answers[i] === o ? ' sel' : ''}" data-o="${o}" aria-pressed="${answers[i] === o}">${q.options[o]}</button>`).join('')}</div></div>
      <div class="row exam-nav"><button class="btn ghost small" type="button" data-d="-1" ${i === 0 ? 'disabled' : ''}>← Anterior</button><button class="btn small" type="button" data-d="1" ${i === TEST.length - 1 ? 'disabled' : ''}>Siguiente →</button><span class="sp"></span><button class="btn lime small" type="button" id="ex-send">✔ Entregar test</button></div>`;
    $$('.exam-opts .opt', root).forEach(b => b.onclick = () => {
      answers[i] = +b.dataset.o;
      $$('.exam-opts .opt', root).forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
      setTimeout(() => { if (i < TEST.length - 1) i++; render(); }, 280);
    });
    $$('[data-d]', root).forEach(b => b.onclick = () => { i += +b.dataset.d; render(); });
    $$('.ed', root).forEach(b => b.onclick = () => { i = +b.dataset.j; render(); });
    $('#ex-send', root).onclick = () => {
      const left = answers.filter(a => a === null).length;
      const msg = left ? `Te quedan ${left} pregunta(s) sin responder. ¿Entregar igualmente?` : '¿Entregar el test? Después ya no podrás cambiar las respuestas.';
      if (confirm(msg)) finish();
    };
  }

  function finish() {
    const detail = order.map((k, j) => ({ k, a: answers[j] }));
    const score = detail.filter(d => d.a === TEST[d.k].correct).length;
    const attempt = Store.get(S2 + 'attempts', 0) + 1;
    Store.set(S2 + 'attempts', attempt);
    const res = { name: nameEl.value.trim(), date: new Date().toISOString(), score, total: TEST.length, attempt, detail };
    Store.set(S2 + 'exam', res);
    showResult(res);
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showResult(r) {
    const nota = Math.round(r.score / r.total * 100) / 10;
    const d = new Date(r.date);
    const when = d.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' }) + ', ' + d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    const wrong = [...new Set(r.detail.filter(x => x.a !== TEST[x.k].correct).map(x => TEST[x.k].c))];
    const msg = nota >= 9 ? '🏆 ¡Dominas los conceptos de la unidad!' : nota >= 7 ? '🌱 ¡Muy bien! Tienes claros casi todos los conceptos.' : nota >= 5 ? '👍 Aprobado. Repasa los conceptos que has fallado.' : '🔁 Te conviene repasar las dos sesiones.';
    root.innerHTML = `<div class="cert" id="cert">
        <div class="cert-head"><span>♻ Tecnología con futuro · Digitalización 4º ESO</span><strong>Justificante del test final</strong></div>
        <div class="cert-body">
          <div class="cert-data"><div><span>Alumno/a</span><b>${esc(r.name)}</b></div><div><span>Fecha</span><b>${when}</b></div><div><span>Aciertos</span><b>${r.score} de ${r.total}</b></div><div><span>Intento</span><b>nº ${r.attempt}</b></div></div>
          <div class="cert-grade"><span class="n">${fmt(nota, 1)}</span><span class="l">sobre 10</span></div>
        </div>
      </div>
      <p class="tr-msg">${msg}</p>
      <div class="row no-print"><button class="btn" type="button" id="ex-print">🖨 Imprimir o guardar en PDF</button><button class="btn ghost" type="button" id="ex-dl">⬇ Descargar justificante (.txt)</button></div>
      ${wrong.length ? `<p style="margin-top:14px"><strong>Conceptos para repasar:</strong></p><div class="mats">${wrong.map(c => `<span class="concept">${c}</span>`).join('')}</div>` : ''}
      <h4 class="rev-title">Corrección</h4>
      <ol class="review">${r.detail.map(x => { const q = TEST[x.k]; const ok = x.a === q.correct; return `<li class="${ok ? 'ok' : 'bad'}"><p class="rq">${ok ? '✅' : '❌'} ${q.q}</p>${ok ? `<p>Tu respuesta: <strong>${q.options[x.a]}</strong></p>` : `<p>Tu respuesta: <strong>${x.a === null ? 'sin responder' : q.options[x.a]}</strong></p><p>Respuesta correcta: <strong>${q.options[q.correct]}</strong></p>`}<p class="rx">${q.explain}</p></li>`; }).join('')}</ol>
      <div class="row no-print" style="margin-top:12px"><button class="btn ghost small" type="button" id="ex-again">🔁 Hacer un nuevo intento</button></div>`;
    testText = `JUSTIFICANTE DEL TEST FINAL · Tecnología con futuro (Digitalización 4º ESO)\nAlumno/a: ${r.name}\nFecha: ${when}\nNota: ${fmt(nota, 1)} sobre 10 (${r.score} de ${r.total} aciertos)\nIntento nº ${r.attempt}` + (wrong.length ? `\nConceptos para repasar: ${wrong.join(', ')}` : '');
    $('#ex-print', root).onclick = () => { document.body.classList.add('printing-cert'); window.print(); setTimeout(() => document.body.classList.remove('printing-cert'), 500); };
    $('#ex-dl', root).onclick = () => downloadText(`test_final_${r.name.replace(/[^\p{L}\p{N} _-]/gu, '').replace(/\s+/g, '_') || 'alumno'}.txt`, testText);
    $('#ex-again', root).onclick = () => {
      if (!confirm(`Se empezará el intento nº ${Store.get(S2 + 'attempts', 0) + 1}. El justificante mostrará el número de intento. ¿Continuar?`)) return;
      Store.set(S2 + 'exam', null); testText = ''; start();
    };
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initPoll(); initCases(); initFomo(); initWorkshop(); initRating(); initDiagnosis(); initMyths(); initTimeline(); initLabels(); initExam();
  initSavedFields(S2);
});
