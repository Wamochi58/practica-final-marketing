(function(){
  var f = document.getElementById('form-alta'); if (!f) return;
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var err = document.getElementById('error-alta'), primero = null;
    f.querySelectorAll('input[required]').forEach(function(i){
      var malo = !i.checkValidity(); i.setAttribute('aria-invalid', String(malo)); if (malo && !primero) primero = i;
    });
    if (primero){ err.textContent = primero.name === 'privacidad' ? 'Tienes que aceptar la política de privacidad.' : 'Revisa los campos marcados en rojo.'; primero.focus(); return; }
    err.textContent = '';
    var intereses = Array.prototype.map.call(f.querySelectorAll('input[name=interes]:checked'), function(c){ return c.value; }).join(', ') || 'lo que haya esta semana';
    var texto = 'Bon dia! Soy ' + f.contacto.value.trim() + ' de ' + f.tienda.value.trim() + ' (' + f.tipo.value + ', ' + f.poblacion.value.trim() + '). Me interesa: ' + intereses + '.' + (f.mensaje.value.trim() ? ' ' + f.mensaje.value.trim() : '');
    document.getElementById('g-tienda').textContent = f.tienda.value.trim();
    document.getElementById('g-tel').textContent = f.telefono.value.trim();
    document.getElementById('g-wa').href = 'https://wa.me/34600000000?text=' + encodeURIComponent(texto);
    f.hidden = true; var g = document.getElementById('gracias-alta'); g.hidden = false; g.setAttribute('tabindex', '-1'); g.focus();
  });
})();
