(() => {
  'use strict';

  const whatsapp = 'https://wa.me/584249571287';

  // A local signal only. Do not add form values, page URLs or WhatsApp URLs to it.
  function recordIntent() {
    (window.dataLayer = window.dataLayer || []).push({event: 'whatsapp_click'});
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const link = event.target?.closest?.('a[href]');
    if (link?.href === whatsapp || link?.href.startsWith(whatsapp + '?')) {
      recordIntent();
    }
  });

  const form = document.getElementById('appointmentForm');
  const fallback = document.getElementById('appointmentFallback');
  if (!form || !fallback) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    // Keep requests in WhatsApp, not in a form URL or the analytics signal.
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const service = document.getElementById('patientService').value;
    const date = document.getElementById('preferredDate').value;
    const message = [
      'Hola, quiero solicitar una cita en Clínica Sonría & Prestigio.',
      'Nombre: ' + name,
      'Teléfono: ' + phone,
      'Tratamiento: ' + service,
      date ? 'Fecha preferida: ' + date : ''
    ].filter(Boolean).join('\n');
    recordIntent();
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });
  form.hidden = false;
  fallback.hidden = true;
})();
