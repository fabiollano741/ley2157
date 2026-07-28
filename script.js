/* ============================================================
   script.js
   Interacciones: acordeón FAQ, año dinámico en footer,
   animación de aparición al hacer scroll, y aviso simple
   para los enlaces de política (placeholders).
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Año dinámico en el footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Acordeón de preguntas frecuentes ---------- */
  var accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(function (item) {
    var trigger = item.querySelector('.accordion-trigger');
    var panel = item.querySelector('.accordion-panel');

    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      // Cierra los demás ítems (comportamiento tipo acordeón exclusivo)
      accordionItems.forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
          other.querySelector('.accordion-panel').style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Animación de aparición al hacer scroll ---------- */
  var revealTargets = document.querySelectorAll(
    '.feature-card, .apply-card, .timeline-step, .section-title, .accordion-item'
  );

  revealTargets.forEach(function (el) {
    el.classList.add('reveal-on-scroll');
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: si no hay soporte, mostrar todo de inmediato
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Enlaces de política (placeholders informativos) ---------- */
  var privacyLink = document.getElementById('privacy-link');
  var dataLink = document.getElementById('data-link');

  [privacyLink, dataLink].forEach(function (link) {
    if (!link) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      alert('Reemplaza este enlace con la URL de tu documento de Política de Privacidad / Tratamiento de Datos Personales.');
    });
  });

});
