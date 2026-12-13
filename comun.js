(function(){
  var boton = document.querySelector('.boton-menu'), nav = document.getElementById('menu');
  if (boton && nav){
    boton.addEventListener('click', function(){ var a = nav.classList.toggle('abierto'); boton.setAttribute('aria-expanded', String(a)); });
    nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); }); });
  }
  try {
    var u = JSON.parse(localStorage.getItem('citricsUsuario') || 'null');
    if (u && u.sesion) document.querySelectorAll('[data-enlace-cuenta] .accion-texto').forEach(function(el){ el.textContent = 'Hola, ' + u.nombre; });
  } catch (e) {}
  document.querySelectorAll('.boletin form').forEach(function(f){
    f.addEventListener('submit', function(e){ e.preventDefault(); f.outerHTML = '<p class="gracias">¡Gràcies! Te avisaremos cada lunes de lo que sale del campo.</p>'; });
  });
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('video[autoplay]').forEach(function(v){ v.removeAttribute('autoplay'); v.pause(); v.setAttribute('controls',''); });
  }
})();
