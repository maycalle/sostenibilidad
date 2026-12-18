/* ===== Guía práctica · asistente de decisión ===== */
const DATA_TIP = '<div class="callout warn" style="margin:12px 0 0"><strong>🔐 Antes de entregarlo</strong>Si guarda datos (móvil, tablet, ordenador, reloj, disco…): copia de seguridad, cierra sesión en tus cuentas, restablece de fábrica y saca la SIM y la tarjeta de memoria.</div>';

const NODES = {
  start: { q: '¿El aparato funciona?', a: [['✅ Sí, funciona', 'works'], ['❌ No, está roto', 'broken'], ['🤔 Funciona a medias (lento, poca batería…)', 'half']] },
  works: { q: '¿Lo vas a seguir usando tú?', a: [['Sí, me lo quedo', 'r_keep'], ['No, ya no lo uso', 'r_give']] },
  half: { q: '¿Qué le pasa?', a: [['🐢 Va lento', 'r_slow'], ['🔋 La batería dura poco', 'r_battery'], ['📱 La pantalla está rota pero funciona', 'r_screen']] },
  broken: { q: '¿Has preguntado si tiene arreglo?', a: [['Sí, y no compensa o no tiene', 'battery_q'], ['No, todavía no', 'r_ask']] },
  battery_q: { q: '¿Tiene pila o batería?', a: [['Sí', 'r_recycle_bat'], ['No, solo cable', 'r_recycle'], ['No lo sé', 'r_recycle_bat']] },

  r_keep: { r: '👍 ¡La opción más sostenible!', b: '<p>El aparato más sostenible es el que ya tienes. Para que te dure:</p><ul><li>Funda y protector de pantalla.</li><li>Evita el calor y mantén la batería entre el 20 % y el 80 %.</li><li>Instala las actualizaciones de seguridad.</li></ul>' },
  r_give: { r: '🔁 Dale otra vida', b: '<p>Si funciona, que lo use otra persona: <strong>véndelo</strong> en una app o tienda de segunda mano, <strong>regálalo</strong> a alguien que lo necesite o <strong>dónalo</strong> a una asociación.</p><p>Guardado en un cajón no sirve a nadie, y cada año pierde valor.</p>', data: true },
  r_slow: { r: '🐢 Probablemente tiene solución', b: '<ul><li>Libera espacio: borra apps, fotos repetidas y vídeos que no usas.</li><li>Actualiza el sistema y las apps.</li><li>En un ordenador: más memoria RAM, un disco SSD o un sistema operativo más ligero (como Linux) pueden revivirlo.</li><li>Como último paso, un restablecimiento de fábrica (con copia de seguridad antes) lo deja como nuevo.</li></ul>' },
  r_battery: { r: '🔋 Cambia la batería, no el móvil', b: '<p>La batería es la pieza que antes se gasta, y cambiarla cuesta mucho menos que un móvil nuevo. Pide presupuesto en un taller o en el servicio técnico.</p><p>⚠️ Si la batería está <strong>hinchada</strong>, deja de cargarla y llévala a revisar cuanto antes.</p>' },
  r_screen: { r: '📱 Repárala antes de que vaya a más', b: '<p>Una pantalla rota puede cortar, dejar entrar polvo y agua y acabar fallando del todo. Pide presupuesto: si la reparación cuesta menos de la mitad que un móvil nuevo, suele merecer la pena.</p><p>Y después… ¡protector de pantalla!</p>' },
  r_ask: { r: '🔧 Primero, pregunta', b: '<p>Muchas averías tienen arreglo: batería, pantalla, conector de carga, botones… Pide presupuesto en un taller o en el servicio técnico de la marca. Si todavía está en <strong>garantía</strong>, la reparación es gratis.</p><p>Cuando sepas si tiene arreglo, vuelve a empezar.</p>' },
  r_recycle_bat: { r: '♻️ Al punto limpio o a la tienda… ¡con cuidado!', b: '<ul><li>Llévalo al <strong>punto limpio</strong> o a una <strong>tienda</strong> de electrónica (recogida 1×1 o 1×0).</li><li>Si la batería o las pilas se pueden sacar, sácalas y llévalas a su contenedor.</li><li>🚫 <strong>Nunca</strong> al contenedor amarillo ni al de resto: las baterías de litio pueden incendiarse en el camión o en la planta.</li></ul>', data: true },
  r_recycle: { r: '♻️ Al punto limpio o a la tienda', b: '<ul><li>Llévalo al <strong>punto limpio</strong> de tu municipio o a una <strong>tienda</strong> de electrónica (recogida 1×1 o 1×0).</li><li>Allí lo descontaminan, lo trituran y recuperan sus metales y plásticos.</li><li>🚫 <strong>Nunca</strong> al contenedor amarillo ni al de resto.</li></ul>', data: true }
};

function initWizard() {
  const root = $('#wizard');
  const path = [];
  const render = id => {
    const n = NODES[id];
    const back = path.length ? '<button class="btn small ghost" type="button" data-back>← Atrás</button>' : '';
    if (n.q) {
      root.innerHTML = `<p class="wz-q">${n.q}</p><div class="poll">${n.a.map(([t, to]) => `<button type="button" class="opt" data-to="${to}">${t}</button>`).join('')}</div><div class="row" style="margin-top:12px">${back}</div>`;
    } else {
      root.innerHTML = `<div class="wz-res"><h3>${n.r}</h3>${n.b}${n.data ? DATA_TIP : ''}</div><div class="row" style="margin-top:12px">${back}<button class="btn small" type="button" data-restart>Empezar con otro aparato</button></div>`;
    }
    $$('[data-to]', root).forEach(b => b.onclick = () => { path.push(id); render(b.dataset.to); });
    const bk = $('[data-back]', root); if (bk) bk.onclick = () => render(path.pop());
    const rs = $('[data-restart]', root); if (rs) rs.onclick = () => { path.length = 0; render('start'); };
  };
  render('start');
}
document.addEventListener('DOMContentLoaded', initWizard);
