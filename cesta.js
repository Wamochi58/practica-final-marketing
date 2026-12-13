/* Cítrics i Hort de la Ribera · catálogo y cesta (proyecto académico) */
(function(){
  var PRODUCTOS = [
    { id: 'prueba', nombre: 'Cesta de bienvenida', cat: 'temporada', catNombre: 'Cestas mixtas', desc: 'Una cesta S de 5 kg de fruta y verdura para conocernos, sin compromiso. Una por cliente, en tu primer pedido.', img: 'img/prod_temporada.jpg', alt: 'Caja con naranjas, mandarinas, caquis, limones y acelgas', sello: 'Bienvenida · −33 %', selloNaranja: true, destacado: true, sub: false, sinOferta: true, unica: true, precioAntes: 18, etiqueta: 'primer pedido',
      tamanos: [{ id: 'S', label: 'S · 5 kg', precio: 12 }] },
    { id: 'citricos', nombre: 'Cesta de cítricos', cat: 'citricos', catNombre: 'Cítricos', desc: 'Naranja navelina y mandarina clemenules, para zumo y mesa.', img: 'img/prod_citricos.jpg', alt: 'Caja de cartón con naranjas y mandarinas con hojas', sello: 'En temporada', destacado: true, sub: true,
      tamanos: [{ id: '5', label: '5 kg', precio: 16 }, { id: '10', label: '10 kg', precio: 28 }, { id: '15', label: '15 kg', precio: 38 }] },
    { id: 'caqui', nombre: 'Cesta de caqui', cat: 'caqui', catNombre: 'Caqui', desc: 'Caqui de la Ribera, cogido cuando está en su punto.', img: 'img/prod_caqui.jpg', alt: 'Caja de cartón llena de caquis maduros', sello: 'Últimas semanas', selloNaranja: true, destacado: true, sub: true,
      tamanos: [{ id: '4', label: '4 kg', precio: 15 }, { id: '8', label: '8 kg', precio: 26 }] },
    { id: 'huerta', nombre: 'Cesta de huerta', cat: 'huerta', catNombre: 'Huerta', desc: 'La verdura que toca esta semana: acelgas, alcachofas, coliflor, cebolla tierna y zanahoria.', img: 'img/prod_huerta.jpg', alt: 'Caja con acelgas, alcachofas, coliflor, cebollas tiernas y zanahorias', sello: 'De la huerta', destacado: false, sub: true,
      tamanos: [{ id: '4', label: '4 kg', precio: 15 }, { id: '8', label: '8 kg', precio: 26 }] },
    { id: 'temporada', nombre: 'Cesta de temporada', cat: 'temporada', catNombre: 'Cestas mixtas', desc: 'Una mezcla de fruta y verdura de lo que da el campo. La más pedida.', img: 'img/prod_temporada.jpg', alt: 'Caja con naranjas, mandarinas, caquis, limones y acelgas', sello: 'La favorita', selloNaranja: true, destacado: true, sub: true,
      tamanos: [{ id: 'S', label: 'S · 5 kg', precio: 18 }, { id: 'M', label: 'M · 8 kg', precio: 25 }, { id: 'L', label: 'L · 12 kg', precio: 32 }] },
    { id: 'navidad', nombre: 'Caja de Reyes de la Ribera', cat: 'regalos', catNombre: 'Regalos', desc: 'Naranjas, mandarinas, caqui, miel y mermelada de naranja en caja de madera. Llega antes del 5 de enero.', img: 'img/prod_navidad.jpg', alt: 'Caja de madera con naranjas, caquis, miel y mermelada', sello: 'Edición Reyes', sinOferta: true, destacado: true, sub: false,
      tamanos: [{ id: 'U', label: 'Caja regalo', precio: 35 }] },
    { id: 'gourmet', nombre: 'Cesta Gourmet de la Ribera', cat: 'regalos', catNombre: 'Regalos', desc: 'Naranjas recién cogidas, aceite de oliva virgen extra y un vino de la D.O. Valencia, en caja de madera.', img: 'img/prod_gourmet.jpg', alt: 'Caja de madera con naranjas, una botella de aceite de oliva y una de vino tinto', sello: 'Con productores vecinos', destacado: false, sub: false, sinOferta: true,
      tamanos: [{ id: 'U', label: 'Caja regalo', precio: 39 }] },
    { id: 'esmorzaret', nombre: 'Cesta Esmorzaret', cat: 'regalos', catNombre: 'Regalos', desc: 'El almuerzo valenciano: naranjas para zumo, miel de azahar, mermelada de naranja y pan de pueblo.', img: 'img/prod_esmorzaret.jpg', alt: 'Caja de madera con naranjas, un pan de hogaza, un tarro de miel y otro de mermelada de naranja', sello: 'Sabores valencianos', selloNaranja: true, destacado: false, sub: false, sinOferta: true,
      tamanos: [{ id: 'U', label: 'Caja regalo', precio: 29 }] },
    { id: 'brindis', nombre: 'Cesta Brindis', cat: 'regalos', catNombre: 'Regalos', desc: 'Mandarinas de la Ribera, una botella de cava y turrón. Para celebrar en casa o regalar en la empresa.', img: 'img/prod_brindis.jpg', alt: 'Caja de madera con mandarinas, una botella de cava y turrón', sello: 'Para celebrar', destacado: false, sub: false, sinOferta: true,
      tamanos: [{ id: 'U', label: 'Caja regalo', precio: 34 }] },
    { id: 'apadrina', nombre: 'Apadrina un naranjo', cat: 'regalos', catNombre: 'Regalos', desc: 'Un año de tu árbol: fotos por WhatsApp, su cosecha en casa (15–20 kg estimados) y un día de recogida en la finca.', img: 'img/naranjo.jpg', alt: 'Naranjo cargado de fruta con un cartel de madera colgado', sello: 'Regalo con sentido', destacado: false, sub: false, sinOferta: true, etiqueta: 'al año',
      tamanos: [{ id: 'A', label: 'Cuota anual', precio: 70 }] }
  ];
  var UMBRAL = 2, CLAVE = 'citricsCesta3';
  var estado = { lineas: {}, sub: false };
  try { var g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (g && g.lineas) estado = g; } catch (e) {}
  function guardar(){ try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {} }
  function fmt(n){ return n.toFixed(2).replace('.', ',') + ' €'; }
  function buscar(id){ for (var i = 0; i < PRODUCTOS.length; i++) if (PRODUCTOS[i].id === id) return PRODUCTOS[i]; }
  function precioUnidad(p, t){ return t.precio * (p.sub && estado.sub ? 0.9 : 1); }
  var icoCamion = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';

  /* ---------- Tarjetas de producto ---------- */
  function tarjeta(p){
    var t = p.tamanos[0];
    var tams = p.tamanos.length > 1 ? '<div class="tamanos" role="group" aria-label="Tamaño">' + p.tamanos.map(function(x, i){
      return '<button type="button" data-tam="' + x.id + '" aria-pressed="' + (i === 0) + '">' + x.label + '</button>'; }).join('') + '</div>' : '<p class="desc">' + t.label + '</p>';
    return '<article class="producto" data-id="' + p.id + '" data-cat="' + p.cat + '" data-tam="' + t.id + '" data-cant="1">' +
      '<div class="foto-prod"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"><span class="sello-prod' + (p.selloNaranja ? ' naranja' : '') + '">' + p.sello + '</span></div>' +
      '<div class="cuerpo"><span class="cat">' + p.catNombre + '</span><h3>' + p.nombre + '</h3><p class="desc">' + p.desc + '</p>' + tams +
      '<p class="precio-prod"></p><p class="entrega">' + icoCamion + (p.id === 'apadrina' ? 'Cosecha en casa en invierno' : 'Recogido tras tu pedido · llega el viernes') + '</p>' +
      '<div class="compra">' + (p.unica ? '<p class="una-por-cliente">1 por cliente</p>' : '<div class="cantidad-sel"><button type="button" class="menos" aria-label="Quitar uno">−</button><output>1</output><button type="button" class="mas" aria-label="Añadir uno">+</button></div>') +
      '<button type="button" class="btn btn-verde anadir">Añadir</button></div></div></article>';
  }
  function pintarPrecio(card){
    var p = buscar(card.getAttribute('data-id'));
    var t = p.tamanos.filter(function(x){ return x.id === card.getAttribute('data-tam'); })[0];
    var etiqueta = p.etiqueta || (p.sub ? (estado.sub ? 'en suscripción' : 'una vez') : 'precio final');
    card.querySelector('.precio-prod').innerHTML = (p.precioAntes ? '<s class="antes">' + fmt(p.precioAntes) + '</s> ' : '') + fmt(precioUnidad(p, t)) + ' <small>' + etiqueta + '</small>';
  }
  var contenedores = document.querySelectorAll('[data-productos]');
  contenedores.forEach(function(c){
    var modo = c.getAttribute('data-productos');
    var lista = modo === 'destacados' ? PRODUCTOS.filter(function(p){ return p.destacado; }) : modo === 'regalos' ? PRODUCTOS.filter(function(p){ return p.cat === 'regalos'; }) : PRODUCTOS.filter(function(p){ return p.cat !== 'regalos'; });
    c.innerHTML = lista.map(tarjeta).join('') + '<p class="sin-resultados" hidden>No hemos encontrado nada con esa búsqueda. Prueba con «naranja», «caqui» o «huerta». Los regalos están en <a href="regalos.html">Regalos</a>.</p>';
  });
  function pintarTodosLosPrecios(){ document.querySelectorAll('.producto').forEach(pintarPrecio); }

  document.addEventListener('click', function(e){
    var card = e.target.closest('.producto');
    if (!card) return;
    var out = card.querySelector('output'), cant = parseInt(card.getAttribute('data-cant'), 10);
    if (e.target.closest('.tamanos button')){
      var b = e.target.closest('.tamanos button');
      card.setAttribute('data-tam', b.getAttribute('data-tam'));
      card.querySelectorAll('.tamanos button').forEach(function(x){ x.setAttribute('aria-pressed', String(x === b)); });
      pintarPrecio(card);
    } else if (e.target.closest('.mas')){ cant = Math.min(cant + 1, 20); card.setAttribute('data-cant', cant); out.textContent = cant; }
    else if (e.target.closest('.menos')){ cant = Math.max(cant - 1, 1); card.setAttribute('data-cant', cant); out.textContent = cant; }
    else if (e.target.closest('.anadir')){
      var clave = card.getAttribute('data-id') + '|' + card.getAttribute('data-tam');
      var pa = buscar(card.getAttribute('data-id'));
      if (pa.unica && estado.lineas[clave]){ aviso('Solo una cesta de bienvenida por cliente'); abrirCesta(); return; }
      estado.lineas[clave] = pa.unica ? 1 : (estado.lineas[clave] || 0) + cant;
      if (out){ card.setAttribute('data-cant', 1); out.textContent = 1; }
      pintarCesta(); aviso('Añadido a tu cesta'); abrirCesta();
    }
  });

  /* ---------- Filtros y búsqueda (tienda) ---------- */
  var params = new URLSearchParams(location.search);
  var filtroActual = params.get('cat') || 'todos';
  var consulta = (params.get('q') || '').trim().toLowerCase();
  function sinAcentos(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function aplicarFiltro(){
    var visibles = 0;
    document.querySelectorAll('[data-productos="todos"] .producto').forEach(function(card){
      var p = buscar(card.getAttribute('data-id'));
      var okCat = filtroActual === 'todos' || p.cat === filtroActual;
      var okQ = !consulta || sinAcentos(p.nombre + ' ' + p.desc + ' ' + p.catNombre).indexOf(sinAcentos(consulta)) > -1;
      card.hidden = !(okCat && okQ); if (!card.hidden) visibles++;
    });
    var vacio = document.querySelector('[data-productos="todos"] .sin-resultados'); if (vacio) vacio.hidden = visibles > 0;
    var r = document.getElementById('resultado'); if (r) r.textContent = visibles + (visibles === 1 ? ' producto' : ' productos');
    document.querySelectorAll('.filtros button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === filtroActual)); });
    var av = document.getElementById('aviso-busqueda');
    if (av){ av.hidden = !consulta; if (consulta) av.querySelector('b').textContent = '«' + params.get('q') + '»'; }
  }
  document.querySelectorAll('.filtros button').forEach(function(b){
    b.addEventListener('click', function(){ filtroActual = b.getAttribute('data-cat'); aplicarFiltro(); });
  });
  var buscadorInput = document.querySelector('.buscador input'); if (buscadorInput && consulta) buscadorInput.value = params.get('q');

  /* ---------- Frecuencia ---------- */
  var botonesFrec = document.querySelectorAll('.frecuencia button');
  function pintarFrecuencia(){ botonesFrec.forEach(function(b){ b.setAttribute('aria-pressed', String((b.getAttribute('data-sub') === '1') === estado.sub)); }); }
  botonesFrec.forEach(function(b){ b.addEventListener('click', function(){ estado.sub = b.getAttribute('data-sub') === '1'; pintarFrecuencia(); pintarTodosLosPrecios(); pintarCesta(); }); });

  /* ---------- Cesta lateral ---------- */
  var fondoCesta = document.getElementById('cesta-fondo');
  var listaCesta = document.getElementById('cesta-lista');
  function pintarCesta(){
    var claves = Object.keys(estado.lineas), total = 0, ahorro = 0, unidades = 0;
    var unidadesOferta = 0;
    claves.forEach(function(c){ var pp = buscar(c.split('|')[0]); unidades += estado.lineas[c]; if (pp && !pp.sinOferta) unidadesOferta += estado.lineas[c]; });
    var oferta = !estado.sub && unidadesOferta >= UMBRAL;
    if (!claves.length){
      listaCesta.innerHTML = '<p class="cesta-vacia">Tu cesta está vacía.<br><a href="tienda.html">Ver las cestas de esta semana</a></p>';
    } else {
      var filas = claves.map(function(clave){
        var partes = clave.split('|'), p = buscar(partes[0]); if (!p) return '';
        var t = p.tamanos.filter(function(x){ return x.id === partes[1]; })[0];
        var cant = estado.lineas[clave];
        var conOferta = oferta && !p.sinOferta;
        var normal = precioUnidad(p, t), final = normal * (conOferta ? 0.9 : 1);
        total += final * cant; ahorro += (normal - final) * cant;
        var precioHtml = conOferta ? '<span class="precio-item"><s>' + fmt(normal) + '</s><b>' + fmt(final) + '</b></span>' : '<span class="precio-item">' + fmt(final) + '</span>';
        var nombre = p.nombre + (p.tamanos.length > 1 ? ' · ' + t.label : '');
        return '<div class="cesta-item' + (conOferta ? ' con-oferta' : '') + '" data-clave="' + clave + '"><strong>' + nombre + '</strong>' + precioHtml +
          '<span class="cantidad">Cantidad: ' + cant + (p.sub && estado.sub ? ' · en suscripción' : '') + (p.unica ? ' · solo en tu primer pedido' : '') + '</span>' +
          '<div class="cesta-controles"><button type="button" class="quitar-uno" aria-label="Quitar una unidad de ' + nombre + '">−</button><button type="button" class="agregar-uno" aria-label="Añadir una unidad de ' + nombre + '">+</button><button type="button" class="eliminar" aria-label="Eliminar ' + nombre + ' de la cesta">Eliminar</button></div></div>';
      }).join('');
      var bloque;
      if (estado.sub) bloque = '<div class="cesta-oferta pendiente"><span>Con la suscripción ya tienes un 10 % menos. La oferta de 2 cestas no se acumula.</span></div>';
      else if (oferta) bloque = '<div class="cesta-oferta aplicada"><span class="aviso-sello mini">−10 %</span><span>¡Oferta aplicada! Te ahorras ' + fmt(ahorro) + ' en tus cestas</span></div>';
      else if (unidadesOferta === 0) bloque = '';
      else bloque = '<div class="cesta-oferta pendiente"><span>Añade ' + (UMBRAL - unidadesOferta) + ' cesta más y ahorra un 10 % en tus cestas</span><div class="progreso" role="progressbar" aria-valuemin="0" aria-valuemax="' + UMBRAL + '" aria-valuenow="' + unidadesOferta + '" aria-label="Cestas para la oferta"><span style="width:' + (unidadesOferta / UMBRAL * 100) + '%"></span></div></div>';
      listaCesta.innerHTML = bloque + filas;
    }
    document.getElementById('cesta-total').textContent = fmt(total);
    document.getElementById('cesta-ahorro').hidden = ahorro <= 0;
    document.getElementById('cesta-ahorro-valor').textContent = '−' + fmt(ahorro);
    document.querySelectorAll('[data-cesta-unidades]').forEach(function(el){ el.textContent = unidades; el.hidden = unidades === 0; });
    document.querySelectorAll('[data-cesta-total]').forEach(function(el){ el.textContent = fmt(total); });
    var resumen = claves.map(function(clave){ var pr = clave.split('|'), p = buscar(pr[0]); return estado.lineas[clave] + ' x ' + p.nombre + ' (' + p.tamanos.filter(function(x){ return x.id === pr[1]; })[0].label + ')'; }).join(', ');
    var texto = 'Bon dia! Quiero hacer este pedido: ' + (resumen || '—') + '. Total orientativo: ' + fmt(total) + (estado.sub ? ' (en suscripción, cada 2 o 4 semanas)' : '');
    document.getElementById('pedir-cesta').href = 'https://wa.me/34600000000?text=' + encodeURIComponent(texto);
    guardar();
  }
  listaCesta.addEventListener('click', function(e){
    var item = e.target.closest('.cesta-item'); if (!item) return;
    var clave = item.getAttribute('data-clave');
    if (e.target.classList.contains('quitar-uno')){ estado.lineas[clave]--; if (estado.lineas[clave] < 1) delete estado.lineas[clave]; }
    if (e.target.classList.contains('agregar-uno')){ if (buscar(clave.split('|')[0]).unica){ aviso('Solo una cesta de bienvenida por cliente'); return; } estado.lineas[clave]++; }
    if (e.target.classList.contains('eliminar')){ delete estado.lineas[clave]; }
    pintarCesta();
  });
  function abrirCesta(){ fondoCesta.classList.add('abierta'); fondoCesta.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; document.getElementById('cerrar-cesta').focus(); }
  function cerrarCesta(){ fondoCesta.classList.remove('abierta'); fondoCesta.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  document.querySelectorAll('[data-abrir-cesta]').forEach(function(b){ b.addEventListener('click', abrirCesta); });
  document.getElementById('cerrar-cesta').addEventListener('click', cerrarCesta);
  fondoCesta.addEventListener('click', function(e){ if (e.target === fondoCesta) cerrarCesta(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') cerrarCesta(); });

  var toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast);
  var tt; function aviso(txt){ toast.textContent = txt; toast.classList.add('visible'); clearTimeout(tt); tt = setTimeout(function(){ toast.classList.remove('visible'); }, 1800); }

  pintarFrecuencia(); pintarTodosLosPrecios(); aplicarFiltro(); pintarCesta();
  if (location.hash === '#cesta') abrirCesta();
})();
