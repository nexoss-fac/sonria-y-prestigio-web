(() => {
  'use strict';
  const filters = document.querySelector('#filters');
  const services = [...document.querySelectorAll('.service[data-category]')];
  const results = document.querySelector('#service-result');
  if (filters && services.length && results) {
    filters.hidden = false;
    filters.addEventListener('click', (event) => {
      const selected = event.target.closest('button[data-filter]');
      if (!selected) return;
      const category = selected.dataset.filter;
      for (const button of filters.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button === selected));
      let count = 0;
      for (const service of services) {
        service.hidden = category !== 'Todos' && service.dataset.category !== category;
        if (!service.hidden) count++;
      }
      results.textContent = count + (count === 1 ? ' servicio disponible.' : ' servicios disponibles.');
    });
  }
  const guide = document.querySelector('#guided');
  const select = document.querySelector('#service-select');
  const link = document.querySelector('#booking-link');
  if (!guide || !select || !link) return;
  const base = 'Hola, quisiera solicitar una cita en Clínica Sonría & Prestigio.';
  function setMessage() {
    link.href = 'https://wa.me/584249571287?text=' + encodeURIComponent(
      select.value ? base + ' Me interesa ' + select.value + '.' : base
    );
  }
  guide.hidden = false;
  setMessage();
  select.addEventListener('change', setMessage);
  for (const shortcut of document.querySelectorAll('[data-choose]')) {
    shortcut.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select.value = shortcut.dataset.choose;
      setMessage();
      location.hash = "cita";
      select.focus({preventScroll:true});
    });
  }
})();
