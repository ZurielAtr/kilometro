// Páginas sala.html y amigo.html: se ven cuando el enlace NO se abrió directo en el juego
// (no está instalado, o el navegador de otra app no lo dejó pasar).
// Mandan a Google Play con la sala o el amigo anotados: al instalar, el juego los lee y sigue ahí (src/enlaces.js).
(() => {
  const $ = id => document.getElementById(id);
  const tipo = document.body.dataset.tipo;                      // 'sala' | 'amigo'
  const crudo = new URLSearchParams(location.search).get(tipo === 'sala' ? 'c' : 'de') || '';
  const valor = crudo.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const bien = valor.length === (tipo === 'sala' ? 5 : 12);
  const APP = 'com.kilometro.trivia';
  const referidor = `utm_source=invitacion&utm_campaign=${tipo}` + (bien ? `&${tipo}=${valor}` : '');
  const tienda = `https://play.google.com/store/apps/details?id=${APP}&referrer=${encodeURIComponent(referidor)}`;
  $('descargar').href = tienda;
  if (!bien) { $('abrir').hidden = true; $('nota').textContent = 'A este enlace le falta una parte. Pide que te lo manden otra vez.'; return; }
  if (tipo === 'sala') { $('codigo').textContent = valor; $('codigo').hidden = false; }

  const ua = navigator.userAgent;
  if (!/Android/i.test(ua)) {
    $('abrir').hidden = true;
    $('nota').textContent = 'Por ahora Kilómetro es solo para Android. Abre este enlace en un celular Android.';
    return;
  }
  // Abre el juego si está instalado; si no, va a Google Play
  const intento = `intent://zurielatr.github.io/kilometro/${tipo}?${tipo === 'sala' ? 'c' : 'de'}=${valor}`
    + `#Intent;scheme=https;package=${APP};S.browser_fallback_url=${encodeURIComponent(tienda)};end`;
  $('abrir').href = intento;
  // En Chrome se intenta solo (dentro de otras apps no: algunas mostrarían un error)
  const dentroDeApp = /; wv\)|FBAN|FBAV|Instagram|TikTok|musical_ly|Bytedance/i.test(ua);
  if (!dentroDeApp && /Chrome\//.test(ua) && !sessionStorage.getItem('intento')) {
    sessionStorage.setItem('intento', '1');
    setTimeout(() => { location.href = intento; }, 400);
  }
})();
