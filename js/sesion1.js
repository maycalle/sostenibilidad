/* ===== Sesión 1 · Tu móvil tiene pasado (y futuro) ===== */
const S1 = 's1_';

/* ---------- 1. EL CAJÓN ---------- */
const DRAWER = [
  { id: 'movil', ico: '📱', name: 'Móvil', kg: 0.18 },
  { id: 'tablet', ico: '📟', name: 'Tablet', kg: 0.5 },
  { id: 'portatil', ico: '💻', name: 'Portátil', kg: 2.0 },
  { id: 'cargador', ico: '🔌', name: 'Cargador', kg: 0.1 },
  { id: 'cable', ico: '➰', name: 'Cable', kg: 0.05 },
  { id: 'auris', ico: '🎧', name: 'Auriculares', kg: 0.08 },
  { id: 'consola', ico: '🎮', name: 'Consola o mando', kg: 0.4 },
  { id: 'reloj', ico: '⌚', name: 'Reloj o pulsera', kg: 0.05 },
  { id: 'altavoz', ico: '🔊', name: 'Altavoz bluetooth', kg: 0.5 },
  { id: 'raton', ico: '🖱️', name: 'Ratón o teclado', kg: 0.4 },
  { id: 'router', ico: '📡', name: 'Router o decodificador', kg: 0.5 },
  { id: 'power', ico: '🔋', name: 'Power bank', kg: 0.25 },
  { id: 'pendrive', ico: '💾', name: 'Pendrive o disco', kg: 0.1 },
  { id: 'camara', ico: '📷', name: 'Cámara', kg: 0.4 },
  { id: 'mando', ico: '📺', name: 'Mando a distancia', kg: 0.1 },
  { id: 'juguete', ico: '🧸', name: 'Juguete con pilas', kg: 0.3 }
];

function initDrawer() {
  const grid = $('#drawer');
  const counts = Store.get(S1 + 'drawer', {});
  DRAWER.forEach(d => {
    const el = document.createElement('div');
    el.className = 'counter';
    el.innerHTML = `<span class="ico">${d.ico}</span><span class="name">${d.name}<small>≈ ${fmt(d.kg * 1000)} g</small></span>
      <span class="ctl"><button type="button" aria-label="Quitar ${d.name}">−</button><span>${counts[d.id] || 0}</span><button type="button" aria-label="Añadir ${d.name}">+</button></span>`;
    const [minus, plus] = $$('button', el); const out = $('.ctl span', el);
    const set = v => { counts[d.id] = Math.max(0, Math.min(30, v)); out.textContent = counts[d.id]; Store.set(S1 + 'drawer', counts); render(); };
    minus.onclick = () => set((counts[d.id] || 0) - 1);
    plus.onclick = () => set((counts[d.id] || 0) + 1);
    grid.appendChild(el);
  });
  function render() {
    let n = 0, kg = 0;
    DRAWER.forEach(d => { n += counts[d.id] || 0; kg += (counts[d.id] || 0) * d.kg; });
    $('#dr-items').textContent = n;
    $('#dr-kg').textContent = fmt(kg, kg < 10 ? 1 : 0) + ' kg';
    $('#dr-phones').textContent = counts.movil || 0;
    let msg;
    if (n === 0) msg = 'Empieza a contar…';
    else if (kg < 2) msg = `Tu cajón es ligero. Aun así: la media mundial es de 7,8 kg de basura electrónica por persona y año, y en Europa ronda los 17,6 kg (la región que más genera).`;
    else if (kg < 7.8) msg = `Tienes ${fmt(kg, 1)} kg dormidos. Para comparar: cada persona del planeta genera de media 7,8 kg de basura electrónica al año; en Europa, unos 17,6 kg.`;
    else msg = `¡${fmt(kg, 1)} kg! Más que la media mundial anual por persona (7,8 kg). Si cada estudiante de clase tuviera lo mismo, multiplícalo por 25…`;
    if ((counts.movil || 0) > 0) msg += ` Y esos ${counts.movil} móvil(es) guardados contienen oro, cobre y cobalto que se podrían recuperar… o una segunda vida para alguien.`;
    $('#dr-msg').textContent = msg;
  }
  render();
}

/* ---------- 2. DESMONTA EL MÓVIL ---------- */
const PARTS = {
  screen: {
    t: '📱 Pantalla', mats: ['Vidrio (sílice)', 'Aluminio', 'Potasio', 'Indio (In)', 'Estaño (Sn)'],
    body: `<p>El vidrio se refuerza con aluminio y potasio para que aguante golpes. Para que sea <strong>táctil</strong> lleva una capa finísima y transparente de <strong>óxido de indio y estaño</strong> que conduce la electricidad.</p>
    <p>El <strong>indio</strong> es escaso: se obtiene como subproducto de la minería del zinc y China produce más de la mitad.</p>`,
    recy: 10, recyTxt: 'El indio casi no se recupera'
  },
  camera: {
    t: '📷 Cámara', mats: ['Silicio (Si)', 'Vidrio óptico', 'Neodimio (Nd)', 'Cobre (Cu)'],
    body: `<p>El sensor es un chip de <strong>silicio</strong> con millones de fotodiodos. El autoenfoque y la estabilización usan diminutos motores con <strong>imanes de neodimio</strong>, una tierra rara.</p>
    <p>Los móviles llevan cada vez <strong>más cámaras</strong>: más piezas, más materiales y más cosas que se pueden romper.</p>`,
    recy: 15, recyTxt: 'Se recupera el cobre; las tierras raras, casi nada'
  },
  speaker: {
    t: '🔊 Altavoz, micro y vibración', mats: ['Neodimio (Nd)', 'Praseodimio (Pr)', 'Disprosio (Dy)', 'Cobre (Cu)'],
    body: `<p>Altavoces, micrófonos y el motor de vibración funcionan con <strong>imanes de tierras raras</strong>, muy potentes para su tamaño.</p>
    <p>China controla la mayor parte de la extracción y, sobre todo, del <strong>refinado</strong> de tierras raras. Por eso la UE las considera <strong>materias primas críticas</strong>. Y solo alrededor del <strong>1 %</strong> de su demanda se cubre con reciclaje.</p>`,
    recy: 1, recyTxt: '≈ 1 % de la demanda viene del reciclaje'
  },
  board: {
    t: '🧠 Placa base y chips', mats: ['Oro (Au)', 'Plata (Ag)', 'Cobre (Cu)', 'Paladio (Pd)', 'Tantalio (Ta)', 'Estaño (Sn)', 'Silicio (Si)'],
    body: `<p>Aquí está el “cerebro”: procesador, memoria, módem… Los contactos llevan <strong>oro</strong> y <strong>plata</strong> porque conducen muy bien y no se oxidan. Las soldaduras son de <strong>estaño</strong>.</p>
    <p>Los condensadores usan <strong>tantalio</strong>, que se obtiene del <strong>coltán</strong>. Gran parte procede del este de la R. D. del Congo, donde su comercio ha financiado grupos armados. Por eso la UE tiene una ley de <strong>“minerales de conflicto”</strong> (estaño, tantalio, wolframio y oro) que obliga a las empresas importadoras a vigilar su origen.</p>`,
    recy: 60, recyTxt: 'Oro, plata y cobre se recuperan bien… si llega a la planta'
  },
  battery: {
    t: '🔋 Batería', mats: ['Litio (Li)', 'Cobalto (Co)', 'Níquel (Ni)', 'Grafito (C)', 'Aluminio', 'Cobre'],
    body: `<p>Las baterías de <strong>ion-litio</strong> son la pieza que antes se “gasta”: tras unos cientos de ciclos de carga pierden capacidad por pura química.</p>
    <p>El <strong>cobalto</strong> sale sobre todo de la R. D. del Congo (alrededor del 70 % mundial). El <strong>litio</strong>, de Australia y del “triángulo del litio” (Chile, Argentina y Bolivia), donde se extrae evaporando enormes cantidades de agua de los salares, en zonas muy secas.</p>
    <p>👉 Si la batería se puede cambiar fácilmente, el móvil puede durar años más. Por eso la UE obligará a que las baterías de los aparatos portátiles sean <strong>reemplazables por el usuario a partir de 2027</strong>.</p>`,
    recy: 35, recyTxt: 'El cobalto y el níquel se recuperan; el litio, mucho menos'
  },
  case: {
    t: '🛡️ Carcasa y marco', mats: ['Aluminio (Al)', 'Acero inoxidable', 'Titanio (Ti)', 'Plásticos', 'Vidrio'],
    body: `<p>El marco suele ser de <strong>aluminio</strong> (algunos de gama alta usan acero o titanio) y la trasera de vidrio o plástico.</p>
    <p>El aluminio es fácil de reciclar y ahorra mucha energía respecto a fabricarlo desde la bauxita. Los plásticos mezclados con aditivos (por ejemplo, retardantes de llama) son más difíciles de reciclar.</p>`,
    recy: 70, recyTxt: 'El aluminio se recicla bien'
  }
};

function initTeardown() {
  const seen = new Set(Store.get(S1 + 'parts', []));
  const info = $('#part-info');
  const updateCount = () => {
    $('#td-count').textContent = `${seen.size} / 6 exploradas`;
    if (seen.size === 6 && $('#td-final').hidden) {
      $('#td-final').hidden = false;
      mcQuiz($('#td-final'), [{
        q: 'Pregunta final: ¿qué parte del móvil depende de un mineral asociado a conflictos armados en la R. D. del Congo?',
        options: ['La carcasa (aluminio)', 'La placa base (tantalio del coltán)', 'La cámara (vidrio óptico)', 'El altavoz (cobre)'],
        correct: 1,
        explain: 'Los condensadores de la placa usan tantalio, que se extrae del coltán. Por eso se habla de “minerales de conflicto”.'
      }]);
    }
  };
  $$('.part').forEach(btn => {
    const id = btn.dataset.part;
    if (seen.has(id)) btn.classList.add('seen');
    btn.addEventListener('click', () => {
      const p = PARTS[id];
      $$('.part').forEach(b => b.classList.remove('active'));
      btn.classList.add('active', 'seen');
      seen.add(id); Store.set(S1 + 'parts', [...seen]);
      const col = p.recy >= 50 ? 'var(--green)' : p.recy >= 20 ? 'var(--amber)' : 'var(--coral)';
      info.innerHTML = `<h3>${p.t}</h3><div class="mats">${p.mats.map(m => `<span class="mat">${m}</span>`).join('')}</div>${p.body}
        <div class="recy"><span>♻ ¿Se recupera?</span><span class="bar"><i style="width:${Math.max(4, p.recy)}%;background:${col}"></i></span><span style="font-weight:500;color:var(--muted);font-size:.9rem">${p.recyTxt}</span></div>`;
      updateCount();
      if (window.innerWidth < 720) info.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
  updateCount();
}


/* ---------- 4. CICLO DE VIDA ---------- */
const LCA = [
  { id: 'fab', ico: '⛏️🏭', t: 'Extracción y fabricación', pct: 79,
    b: '<p>Incluye extraer y refinar los minerales, fabricar los chips, la pantalla y la batería, y montarlo todo. Fabricar chips es especialmente costoso: necesita salas ultralimpias, agua muy pura y muchísima electricidad.</p><p>Por eso <strong>casi todo el impacto de un móvil ya está hecho antes de que lo saques de la caja</strong>.</p>' },
  { id: 'tra', ico: '🚢', t: 'Transporte', pct: 4,
    b: '<p>Los componentes viajan entre fábricas de distintos países y el móvil terminado viaja hasta la tienda o tu casa, en barco, avión o camión.</p><p>Pesa poco en el total porque un móvil es pequeño y ligero, aunque el transporte en avión emite mucho más que en barco.</p>' },
  { id: 'uso', ico: '🔌', t: 'Uso', pct: 16,
    b: '<p>Es la electricidad que gasta el móvil al cargarlo durante los años que lo usas. Un móvil consume muy poca energía: cargarlo cada día durante un año gasta menos que una nevera en unos pocos días.</p><p>Ojo: aquí no se cuentan los centros de datos que hacen funcionar tus apps y la nube. Hablaremos de ellos en la sesión 2.</p>' },
  { id: 'fin', ico: '♻️', t: 'Fin de vida', pct: 1,
    b: '<p>Recoger, transportar y reciclar el móvil. Su impacto es muy pequeño, y además el reciclaje <strong>evita</strong> tener que extraer nuevos materiales.</p><p>El problema no es lo que contamina reciclarlo, sino lo que se pierde cuando <strong>no</strong> se recicla.</p>' }
];
function initLCA() {
  const bet = $('#lca-bet'), box = $('#lca'), st = $('#lca-stages'), info = $('#lca-info');
  const seen = new Set();
  LCA.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'opt'; b.textContent = `${s.ico} ${s.t}`;
    b.onclick = () => {
      $$('.opt', bet).forEach(x => x.disabled = true);
      b.classList.add(s.id === 'fab' ? 'ok' : 'bad');
      const msg = document.createElement('p'); msg.className = 'bet-msg';
      msg.innerHTML = s.id === 'fab' ? '✅ ¡Bien apostado! Ahora explora las etapas para entender por qué.' : `Has apostado por <strong>${s.t.toLowerCase()}</strong>. Explora las etapas y comprueba si acertaste.`;
      bet.after(msg); box.hidden = false; show(LCA[0]);
    };
    bet.appendChild(b);
    const sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'lca-stage'; sb.dataset.id = s.id;
    sb.innerHTML = `<span class="ico">${s.ico}</span><span class="t">${s.t}</span><span class="pct">?</span>`;
    sb.onclick = () => show(s);
    st.appendChild(sb);
  });
  function show(s) {
    seen.add(s.id);
    $$('.lca-stage', st).forEach(x => { x.classList.toggle('on', x.dataset.id === s.id); if (seen.has(x.dataset.id)) { const d = LCA.find(l => l.id === x.dataset.id); $('.pct', x).textContent = '≈ ' + d.pct + ' %'; x.classList.add('seen'); } });
    info.innerHTML = `<h3>${s.ico} ${s.t}</h3><div class="lca-bar"><i style="width:${s.pct}%"></i><span>≈ ${s.pct} % de la huella total</span></div>${s.b}` +
      (seen.size === LCA.length ? `<div class="lca-total">${LCA.map(l => `<i style="flex:${Math.max(l.pct, 1.5)}" title="${l.t}: ${l.pct} %" class="c-${l.id}"></i>`).join('')}</div><p class="sources-inline">✔ Has visto las 4 etapas. La barra muestra el reparto completo (valores aproximados; cambian según el modelo).</p>` : `<p class="sources-inline">Etapas vistas: ${seen.size} / 4</p>`);
  }
}

function initAmort() {
  const FIX = 51, USE = 3;
  const y = $('#am-y'), chart = $('#am-chart');
  const per = n => FIX / n + USE;
  const max = per(1);
  chart.innerHTML = [1, 2, 3, 4, 5, 6, 7].map(n => `<div class="am-col" data-n="${n}"><span class="v">${fmt(per(n), 0)}</span><i style="height:${(per(n) / max) * 100}%"></i><span class="k">${n} ${n === 1 ? 'año' : 'años'}</span></div>`).join('');
  const upd = () => {
    const n = +y.value;
    $('#am-o').textContent = n + (n === 1 ? ' año' : ' años');
    $('#am-kg').textContent = fmt(per(n), 1);
    $$('.am-col', chart).forEach(c => c.classList.toggle('on', +c.dataset.n === n));
    const vs2 = Math.round((1 - per(n) / per(2)) * 100);
    $('#am-msg').innerHTML = n === 1 ? 'Cambiar de móvil cada año es la opción con más impacto: cada año “paga” una fabricación entera.'
      : n === 2 ? 'Dos años es lo que dura un móvil en muchos bolsillos. Prueba a moverlo hacia la derecha…'
      : `Usándolo ${n} años, cada año de uso emite un <strong>${vs2} % menos</strong> que si lo cambiaras a los 2 años.`;
  };
  y.addEventListener('input', upd); upd();
}

/* ---------- 5. EL VIAJE DEL MÓVIL (paso a paso) ---------- */
const JOURNEY = [
  { ico: '📦', t: 'Lo entregas', b: 'Lo llevas a un <strong>punto limpio</strong>, a una tienda (recogida 1×1 o 1×0) o a un contenedor específico de móviles. Es gratis: de hecho, <strong>ya lo pagaste</strong>, porque parte del precio de cada aparato nuevo financia su reciclaje.', tip: 'Antes de entregarlo: copia de seguridad, cierra sesión en tus cuentas, restablece de fábrica y saca la SIM y la tarjeta de memoria.' },
  { ico: '🚚', t: 'Transporte y clasificación', b: 'Los aparatos se agrupan por tipos, porque cada uno se trata de forma distinta: frigoríficos y aires acondicionados, pantallas, lámparas, grandes aparatos, pequeños aparatos (como tu móvil)…', tip: 'Por eso un móvil y una nevera no acaban en la misma línea de la planta.' },
  { ico: '🧯', t: 'Descontaminación', b: 'Es el paso <strong>más importante</strong> y va primero: se retiran a mano o con máquinas las piezas peligrosas, como <strong>baterías</strong>, condensadores, el mercurio de algunas lámparas o los gases de los frigoríficos.', tip: 'Si una batería de litio pasa a la trituradora, puede provocar un incendio en la planta.' },
  { ico: '⚙️', t: 'Trituración', b: 'Lo que queda se tritura en trozos pequeños, de pocos centímetros. Así se pueden separar los distintos materiales, que en el móvil están pegados, soldados o atornillados entre sí.', tip: 'Un móvil se tritura en segundos, aunque fabricarlo requirió minerales de varios continentes.' },
  { ico: '🧲', t: 'Separación', b: 'Una cinta transporta los trozos y distintas técnicas los separan: <strong>imanes</strong> para el hierro y el acero, <strong>corrientes de Foucault</strong> que “lanzan” el aluminio y el cobre, <strong>sensores ópticos</strong> y chorros de aire para los plásticos, y separación por <strong>densidad</strong>.', tip: 'Es física aplicada: magnetismo, inducción electromagnética y densidad.' },
  { ico: '🔥', t: 'Fundición y refinado', b: 'Las placas electrónicas, la parte más valiosa, van a hornos especializados donde se recuperan <strong>oro, plata, cobre, paladio o platino</strong>. En Madrid, el CSIC ha puesto en marcha la primera planta piloto europea de este tipo: un <strong>horno de lanza sumergida que trabaja a más de 1.200 ºC</strong> y que, en su primera prueba con basura electrónica, ya consiguió recuperar oro, plata, platino y cobre.', tip: 'A esto se le llama minería urbana: la “mina” son nuestros aparatos viejos.' },
  { ico: '🔁', t: 'Una nueva vida', b: 'Según Ecotic (una de las organizaciones que gestionan el reciclaje de aparatos en España), en las plantas autorizadas se recicla entre el <strong>85 % y el 95 %</strong> de los materiales. Los metales y plásticos recuperados acaban sobre todo en la <strong>industria del automóvil</strong> y en la de la <strong>electrónica</strong>.', tip: 'Ojo: los materiales “críticos”, como el litio y las tierras raras, todavía se recuperan muy poco.' }
];
function initJourney() {
  const root = $('#journey'); if (!root) return;
  let i = 0;
  root.innerHTML = `<div class="st-dots">${JOURNEY.map((j, k) => `<button type="button" class="st-dot" data-k="${k}" aria-label="Paso ${k + 1}: ${j.t}">${j.ico}</button>`).join('')}</div>
    <div class="st-card"></div>
    <div class="row st-nav"><button class="btn ghost small" type="button" data-d="-1">← Anterior</button><span class="st-count"></span><button class="btn small" type="button" data-d="1">Siguiente →</button></div>`;
  const card = $('.st-card', root), cnt = $('.st-count', root);
  const [prev, next] = $$('.st-nav button', root);
  const show = k => {
    i = Math.max(0, Math.min(JOURNEY.length - 1, k));
    const j = JOURNEY[i];
    card.innerHTML = `<div class="st-ico">${j.ico}</div><div><h4>Paso ${i + 1} · ${j.t}</h4><p>${j.b}</p><p class="st-tip">💡 ${j.tip}</p></div>`;
    $$('.st-dot', root).forEach((d, k2) => { d.classList.toggle('on', k2 === i); if (k2 <= i) d.classList.add('seen'); });
    cnt.textContent = `${i + 1} / ${JOURNEY.length}`;
    prev.disabled = i === 0; next.disabled = i === JOURNEY.length - 1;
  };
  prev.onclick = () => show(i - 1); next.onclick = () => show(i + 1);
  $$('.st-dot', root).forEach(d => d.onclick = () => show(+d.dataset.k));
  show(0);
}


/* ---------- Motor de clasificación (arrastrar o tocar) ---------- */
function sortGame(cfg) {
  const { tray, bins: binsEl, fb, score: scoreEl, reset, BINS: B, ITEMS: I, wrongMsg, doneMsg, store } = cfg;
  let selected = null, firstTry = 0, done = 0;
  const tried = new Set();
  B.forEach(b => {
    const el = document.createElement('div');
    el.className = 'bin'; el.dataset.bin = b.id; el.tabIndex = 0;
    el.innerHTML = `<h4>${b.ico} ${b.t}</h4><p>${b.d}</p><div class="drop"></div>`;
    el.addEventListener('click', () => { if (selected) place(selected, b.id); });
    el.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && selected) { ev.preventDefault(); place(selected, b.id); } });
    el.addEventListener('dragover', ev => { ev.preventDefault(); el.classList.add('hot'); });
    el.addEventListener('dragleave', () => el.classList.remove('hot'));
    el.addEventListener('drop', ev => { ev.preventDefault(); el.classList.remove('hot'); const i = ev.dataTransfer.getData('text/plain'); const it = $(`.item[data-i="${i}"]`, tray); if (it) place(it, b.id); });
    binsEl.appendChild(el);
  });
  function build() {
    tray.innerHTML = ''; $$('.drop', binsEl).forEach(d => d.innerHTML = '');
    selected = null; firstTry = 0; done = 0; tried.clear();
    shuffle(I.map((_, i) => i)).forEach(i => {
      const it = I[i];
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'item'; el.dataset.i = i; el.draggable = true;
      el.innerHTML = `<span>${it.ico}</span>${it.t}`;
      el.addEventListener('click', ev => {
        if (el.classList.contains('placed-ok')) {
          if (selected) return; // deja que el clic llegue al contenedor
          ev.stopPropagation(); fb.innerHTML = `<strong>${it.ico} ${it.t}:</strong> ${it.why}`; return;
        }
        ev.stopPropagation();
        $$('.item.selected', tray).forEach(x => x.classList.remove('selected'));
        selected = el; el.classList.add('selected');
        fb.textContent = `Has elegido “${it.t}”. Ahora toca el destino.`;
      });
      el.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/plain', i); });
      tray.appendChild(el);
    });
    fb.textContent = cfg.startMsg || 'Elige un objeto para empezar.'; scoreEl.textContent = '';
  }
  function place(el, binId) {
    const it = I[+el.dataset.i];
    el.classList.remove('selected'); selected = null;
    if (it.ok.includes(binId)) {
      if (!tried.has(el.dataset.i)) firstTry++;
      done++;
      el.classList.add('placed-ok'); el.draggable = false;
      $(`.bin[data-bin="${binId}"] .drop`, binsEl).appendChild(el);
      const others = it.ok.filter(b => b !== binId).map(b => B.find(x => x.id === b).t.toLowerCase());
      fb.innerHTML = `✅ <strong>${it.t}:</strong> ${it.why}${others.length ? ` <em>(También valdría: ${others.join(', ')}.)</em>` : ''}`;
    } else {
      tried.add(el.dataset.i);
      el.classList.add('placed-bad'); setTimeout(() => el.classList.remove('placed-bad'), 900);
      fb.innerHTML = `❌ <strong>${it.t}</strong>: ${wrongMsg(it, binId)} Prueba otra vez.`;
    }
    scoreEl.textContent = `Colocados: ${done}/${I.length} · Acertados a la primera: ${firstTry}`;
    if (done === I.length) { fb.innerHTML += `<br><strong>🎉 ¡Completado! ${firstTry} de ${I.length} a la primera.</strong> ${doneMsg}`; Store.set(S1 + store, firstTry); }
  }
  reset.addEventListener('click', build);
  build();
}

/* ---------- 5b. LA PLANTA DE SEPARACIÓN ---------- */
const MACHINES = [
  { id: 'iman', ico: '🧲', t: 'Separador magnético', d: 'Atrae materiales ferromagnéticos.' },
  { id: 'foucault', ico: '⚡', t: 'Corrientes de Foucault', d: 'Lanza metales conductores no magnéticos.' },
  { id: 'optico', ico: '💡', t: 'Sensor óptico + aire', d: 'Reconoce plásticos por infrarrojos.' },
  { id: 'densidad', ico: '💧', t: 'Tanque de densidad', d: 'Lo ligero flota, lo pesado se hunde.' },
  { id: 'fundicion', ico: '🔥', t: 'Fundición de placas', d: 'Recupera metales preciosos.' },
  { id: 'alarma', ico: '🚨', t: '¡Alarma! No debía estar aquí', d: 'Tenía que haberse retirado antes.' }
];
const FRAGMENTS = [
  { ico: '🔩', t: 'Tornillos y piezas de acero', ok: ['iman'], why: 'El acero contiene hierro, que es <strong>ferromagnético</strong>: el imán lo atrae y lo saca de la cinta. Es lo primero que se separa.' },
  { ico: '⬜', t: 'Trozos del marco de aluminio', ok: ['foucault'], why: 'El aluminio no es magnético, pero conduce muy bien: en él se inducen <strong>corrientes de Foucault</strong> que lo repelen y lo lanzan fuera de la cinta.' },
  { ico: '🟠', t: 'Hilos y bobinas de cobre', ok: ['foucault'], why: 'Igual que el aluminio: el cobre es un gran conductor no magnético, así que el separador de <strong>corrientes de Foucault</strong> lo expulsa.' },
  { ico: '🟦', t: 'Plástico de la carcasa', ok: ['optico', 'densidad'], why: 'Un sensor de <strong>infrarrojos</strong> identifica el tipo de plástico y un chorro de aire lo desvía. También se puede separar por densidad, porque es ligero.' },
  { ico: '🪟', t: 'Vidrio de la pantalla', ok: ['densidad', 'optico'], why: 'El vidrio es mucho más denso que el plástico: en el tanque <strong>se hunde</strong>. Los sensores ópticos también pueden reconocerlo.' },
  { ico: '🟩', t: 'Trozos de placa base', ok: ['fundicion'], why: 'Las placas son la parte más valiosa: llevan oro, plata, cobre y paladio. Van a <strong>fundiciones especializadas</strong> que separan cada metal.' },
  { ico: '🔋', t: 'Batería de litio', ok: ['alarma'], why: '¡Nunca debería llegar a la trituradora! Las baterías se retiran en la <strong>descontaminación</strong>, al principio, porque si se aplastan pueden incendiarse. Luego se reciclan por separado.' },
  { ico: '🧷', t: 'Clip metálico de la bandeja SIM', ok: ['iman'], why: 'Es de acero: el <strong>imán</strong> lo atrae.' }
];
function initPlant() {
  sortGame({
    tray: $('#plant-tray'), bins: $('#plant-bins'), fb: $('#plant-fb'), score: $('#plant-score'), reset: $('#plant-reset'),
    BINS: MACHINES, ITEMS: FRAGMENTS, store: 'plant', startMsg: 'Elige un trozo para empezar.',
    wrongMsg: (it, b) => b === 'alarma' ? 'Este material sí debe llegar a la cinta: no hay que dar la alarma.'
      : b === 'iman' ? 'Ese material no es ferromagnético: el imán no lo atrae.'
      : b === 'foucault' ? 'Este separador solo funciona con metales que conducen bien y no son magnéticos.'
      : b === 'fundicion' ? 'La fundición especializada es para las placas electrónicas, con metales preciosos.'
      : 'Esa máquina no es la más adecuada para este material.',
    doneMsg: 'Acabas de aplicar magnetismo, inducción electromagnética, óptica y densidad: ¡física en estado puro!'
  });
}

/* ---------- 6. ¿DÓNDE LO TIRO? ---------- */
const BINS = [
  { id: 'punto', ico: '🏢', t: 'Punto limpio', d: 'Instalación municipal (fija o móvil) para residuos especiales.' },
  { id: 'tienda', ico: '🛒', t: 'Tienda de electrónica', d: 'Recogida 1×1 al comprar, o 1×0 en tiendas grandes.' },
  { id: 'pilas', ico: '🔋', t: 'Contenedor de pilas', d: 'En tiendas, supermercados, institutos…' },
  { id: 'vida', ico: '🔁', t: 'Darle otra vida', d: 'Reparar, vender, donar, reutilizar.' },
  { id: 'amarillo', ico: '🟨', t: 'Contenedor amarillo o de resto', d: 'El de la calle.' }
];
const ITEMS = [
  { ico: '📱', t: 'Móvil viejo que aún funciona', ok: ['vida'], why: 'Si funciona, lo mejor es que alguien lo siga usando: véndelo, regálalo o dónalo (borrando antes tus datos y quitando la SIM). Reciclar es la última opción.' },
  { ico: '💔', t: 'Móvil que no enciende', ok: ['punto', 'tienda', 'vida'], why: 'Primero pregunta si tiene arreglo (a veces es solo la batería). Si no, al punto limpio o a la tienda: tiene batería y metales valiosos.' },
  { ico: '🪥', t: 'Cepillo de dientes eléctrico estropeado', ok: ['punto', 'tienda'], why: 'Aunque sea pequeño, es un aparato eléctrico con batería y circuito: es un RAEE. En el contenedor puede provocar incendios. Punto limpio o tienda.' },
  { ico: '🪫', t: 'Pilas gastadas', ok: ['pilas', 'punto'], why: 'Contenedor específico de pilas o punto limpio. Contienen metales que contaminan suelos y agua.' },
  { ico: '🔌', t: 'Cargadores y cables que sobran', ok: ['punto', 'tienda', 'vida'], why: 'Si funcionan, alguien puede necesitarlos (¡con el USB-C universal, más todavía!). Si no, al punto limpio: el cobre se recicla muy bien.' },
  { ico: '💡', t: 'Bombilla LED fundida', ok: ['punto', 'tienda'], why: 'Las LED tienen electrónica dentro. Son RAEE: punto limpio o tienda. Solo se recicla un 5 % de las lámparas.' },
  { ico: '💻', t: 'Portátil que va lento', ok: ['vida'], why: '¡No está roto! Más memoria RAM, un disco SSD o un sistema operativo ligero (como Linux) pueden revivirlo durante años.' },
  { ico: '🖨️', t: 'Cartucho de tinta vacío', ok: ['punto', 'tienda', 'vida'], why: 'Muchos se pueden rellenar o devolver a la tienda o al fabricante. Si no, punto limpio.' },
  { ico: '🛴', t: 'Batería de patinete eléctrico', ok: ['punto', 'tienda'], why: 'Batería de litio grande: riesgo de incendio. Punto limpio o tienda. Nunca a la basura.' },
  { ico: '🎧', t: 'Auriculares bluetooth rotos', ok: ['punto', 'tienda'], why: 'Llevan una batería diminuta pegada. Punto limpio o tienda (caben en la recogida 1×0).' },
  { ico: '🧸', t: 'Juguete con luces y sonido', ok: ['punto', 'tienda', 'vida'], why: 'Si funciona, a otro niño o niña. Si no, saca las pilas (al contenedor de pilas) y lleva el juguete al punto limpio.' },
  { ico: '🔋', t: 'Power bank hinchada', ok: ['punto', 'tienda'], why: '¡Peligro! No la cargues ni la perfores. Llévala con cuidado al punto limpio o a la tienda.' }
];


function initSorting() {
  sortGame({
    tray: $('#tray'), bins: $('#bins'), fb: $('#sort-fb'), score: $('#sort-score'), reset: $('#sort-reset'),
    BINS, ITEMS, store: 'sort',
    wrongMsg: (it, binId) => binId === 'amarillo'
      ? 'El amarillo es solo para envases (latas, briks, plásticos) y el de resto no se separa. Un aparato con cable, pila o batería <strong>nunca</strong> va ahí.'
      : binId === 'pilas' ? 'El contenedor de pilas es solo para pilas y baterías pequeñas sueltas, no para aparatos.'
      : binId === 'vida' ? 'Este objeto ya no tiene una segunda vida segura o útil.'
      : it.ok.includes('vida') ? 'Hay una opción mejor: ¿podría alguien seguir usándolo?'
      : 'Ese no es el sitio adecuado para este objeto.',
    doneMsg: 'Recuerda: el contenedor amarillo nunca es la respuesta para un aparato.'
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDrawer(); initTeardown(); initLCA(); initAmort(); initJourney(); initPlant(); initSorting();
  initSavedFields(S1);
});
