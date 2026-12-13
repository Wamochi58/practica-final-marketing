/* Cuenta de demostración: se guarda en este navegador. La contraseña nunca se guarda. */
(function(){
  var CLAVE = 'citricsUsuario';
  function leer(){ try { return JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (e) { return null; } }
  function guardar(u){ try { localStorage.setItem(CLAVE, JSON.stringify(u)); } catch (e) {} }
  var tabs = { registro: document.getElementById('tab-registro'), entrar: document.getElementById('tab-entrar') };
  var forms = { registro: document.getElementById('form-registro'), entrar: document.getElementById('form-entrar') };
  function verPestana(n){
    Object.keys(tabs).forEach(function(k){ tabs[k].setAttribute('aria-selected', String(k === n)); forms[k].hidden = k !== n; });
  }
  tabs.registro.addEventListener('click', function(){ verPestana('registro'); });
  tabs.entrar.addEventListener('click', function(){ verPestana('entrar'); });
  if (location.hash === '#entrar') verPestana('entrar');

  var cp = document.getElementById('r-cp'), cpAyuda = document.getElementById('r-cp-ayuda');
  cp.addEventListener('input', function(){
    cp.value = cp.value.replace(/\D/g, '');
    cpAyuda.textContent = cp.value.length === 5 ? (cp.value.indexOf('46') === 0 ? '¡Envío gratis a tu zona!' : 'Fuera de Valencia: envío con suplemento.') : '';
  });

  function marcar(campo, malo){ campo.setAttribute('aria-invalid', String(malo)); }
  forms.registro.addEventListener('submit', function(e){
    e.preventDefault();
    var f = forms.registro, err = document.getElementById('error-registro'), primero = null, msg = '';
    f.querySelectorAll('input[required], input[pattern]').forEach(function(i){
      var malo = !i.checkValidity(); marcar(i, malo); if (malo && !primero) primero = i;
    });
    if (primero) msg = 'Revisa los campos marcados en rojo.';
    if (!msg && f.pass.value !== f.pass2.value){ marcar(f.pass2, true); primero = f.pass2; msg = 'Las contraseñas no coinciden.'; }
    if (!msg && !f.privacidad.checked){ primero = f.privacidad; msg = 'Tienes que aceptar la política de privacidad.'; }
    err.textContent = msg;
    if (msg){ primero.focus(); return; }
    guardar({ nombre: f.nombre.value.trim(), apellidos: f.apellidos.value.trim(), email: f.email.value.trim(), telefono: f.telefono.value.trim(),
      direccion: f.direccion.value.trim(), cp: f.cp.value, ciudad: f.ciudad.value.trim(), frecuencia: f.frecuencia.value, avisos: f.avisos.checked, sesion: true });
    mostrar();
  });
  forms.entrar.addEventListener('submit', function(e){
    e.preventDefault();
    var f = forms.entrar, err = document.getElementById('error-entrar'), u = leer();
    if (!f.email.checkValidity() || !f.pass.value){ err.textContent = 'Escribe tu correo y tu contraseña.'; return; }
    if (!u || u.email.toLowerCase() !== f.email.value.trim().toLowerCase()){ err.textContent = 'No encontramos una cuenta con ese correo. ¿Quieres crear una?'; return; }
    u.sesion = true; guardar(u); err.textContent = ''; mostrar();
  });
  document.getElementById('cerrar-sesion').addEventListener('click', function(){
    var u = leer(); if (u){ u.sesion = false; guardar(u); } verPestana('entrar'); mostrar();
  });

  function mostrar(){
    var u = leer(), dentro = !!(u && u.sesion);
    document.getElementById('panel-acceso').hidden = dentro;
    document.getElementById('panel-usuario').hidden = !dentro;
    if (dentro){
      document.getElementById('u-nombre').textContent = u.nombre;
      document.getElementById('u-email').textContent = u.email;
      document.getElementById('u-tel').textContent = u.telefono || '—';
      document.getElementById('u-dir').textContent = u.direccion + ', ' + u.cp + ' ' + u.ciudad;
      document.getElementById('u-frec').textContent = u.frecuencia === 'quincenal' ? 'Cesta cada 15 días (−10 %)' : 'Cuando me apetezca';
      var c = null; try { c = JSON.parse(localStorage.getItem('citricsCesta3') || 'null'); } catch (e) {}
      var n = c && c.lineas ? Object.keys(c.lineas).reduce(function(s, k){ return s + c.lineas[k]; }, 0) : 0;
      document.getElementById('u-proxima').textContent = n ? 'Tienes ' + n + (n === 1 ? ' cesta' : ' cestas') + ' en tu carrito. Se reparte el viernes.' : 'Aún no tienes pedidos en curso.';
    }
    document.querySelectorAll('[data-enlace-cuenta] .accion-texto').forEach(function(el){ el.textContent = dentro ? 'Hola, ' + u.nombre : 'Mi cuenta'; });
  }
  mostrar();
})();
