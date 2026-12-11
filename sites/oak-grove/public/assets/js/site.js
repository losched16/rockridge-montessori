/* Rockridge Montessori: small progressive enhancements. The site works without this file. */
(function () {
  'use strict';
  var doc = document;

  // ---- Mobile menu ----
  var btn = doc.querySelector('.menu-btn');
  var panel = doc.getElementById('mobile-nav');
  function setMenu(open) {
    if (!btn || !panel) return;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.menu-btn__label').textContent = open ? 'Close' : 'Menu';
    panel.hidden = !open;
    doc.documentElement.style.overflow = open ? 'hidden' : '';
  }
  if (btn && panel) {
    btn.addEventListener('click', function () { setMenu(panel.hidden); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { setMenu(false); btn.focus(); } });
    window.matchMedia('(min-width: 1280px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  // ---- Desktop dropdowns (hover/focus work in CSS; this adds touch + Escape + aria-expanded) ----
  var subs = doc.querySelectorAll('.has-sub');
  function closeAll(except) {
    subs.forEach(function (li) {
      if (li === except) return;
      li.classList.remove('open');
      var t = li.querySelector('.nav__toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }
  subs.forEach(function (li) {
    var t = li.querySelector('.nav__toggle');
    if (!t) return;
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.classList.contains('open');
      closeAll(li);
      li.classList.toggle('open', open);
      t.setAttribute('aria-expanded', String(open));
    });
    li.addEventListener('mouseenter', function () { t.setAttribute('aria-expanded', 'true'); });
    li.addEventListener('mouseleave', function () { if (!li.classList.contains('open')) t.setAttribute('aria-expanded', 'false'); });
    li.addEventListener('focusin', function () { t.setAttribute('aria-expanded', 'true'); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget) && !li.classList.contains('open')) t.setAttribute('aria-expanded', 'false'); });
  });
  doc.addEventListener('click', function () { closeAll(); });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openLi = doc.querySelector('.has-sub.open');
    if (openLi) { closeAll(); var t = openLi.querySelector('.nav__toggle'); if (t) t.focus(); }
  });

  // ---- Campus preselect from the URL hash on the tour page (#book-oak-grove) ----
  function campusFromHash() {
    var m = /#book-(rockridge|oak-grove)/.exec(location.hash);
    return m ? m[1] : '';
  }
  var tourSelect = doc.querySelector('[data-form="tour"] select[name="campus"]');
  if (tourSelect && !tourSelect.value) { var c = campusFromHash(); if (c) tourSelect.value = c; }
  window.addEventListener('hashchange', function () {
    var c2 = campusFromHash();
    if (tourSelect && c2) tourSelect.value = c2;
  });

  // ---- Buttons with data-pick-campus preselect that campus in the form they point to ----
  doc.querySelectorAll('[data-pick-campus]').forEach(function (a) {
    a.addEventListener('click', function () {
      var box = doc.querySelector(a.getAttribute('href'));
      var sel = box && box.querySelector('select[name="campus"]');
      if (sel) sel.value = a.getAttribute('data-pick-campus');
    });
  });
  // ?campus=rockridge|oak-grove on any page with a campus select (e.g. /tuition/?campus=oak-grove#request-guide)
  var qp = new URLSearchParams(location.search).get('campus');
  if (qp === 'rockridge' || qp === 'oak-grove') {
    doc.querySelectorAll('form select[name="campus"]').forEach(function (sel) { if (!sel.value) sel.value = qp; });
  }

  // ---- Forms ----
  // Without a configured endpoint, compose an email to the chosen campus (honest fallback:
  // nothing is "submitted"). With an endpoint the form posts normally and this does nothing.
  doc.querySelectorAll('form[data-mailto]').forEach(function (form) {
    var map = JSON.parse(form.getAttribute('data-mailto'));
    var status = form.querySelector('[data-form-status]');
    var purpose = form.getAttribute('data-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, bad = [];
      ['name', 'email', 'campus'].forEach(function (n) {
        var el = f[n];
        var ok = el && el.value.trim() && (n !== 'email' || /^\S+@\S+\.\S+$/.test(el.value.trim()));
        if (el) el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok) bad.push(el);
      });
      if (bad.length) {
        status.textContent = 'Please complete the highlighted fields.';
        status.className = 'form__status is-error';
        bad[0].focus();
        return;
      }
      var campusLabel = f.campus.options[f.campus.selectedIndex].text;
      var body = [
        'Parent name: ' + f.name.value.trim(),
        'Email: ' + f.email.value.trim(),
        'Phone: ' + (f.phone.value.trim() || '-'),
        'Campus of interest: ' + campusLabel,
        "Child's age: " + (f.age.value.trim() || '-'),
        '', f.message.value.trim()
      ].join('\n');
      var subject = ({ tour: 'Tour request', tuition: 'Tuition guide request' }[purpose] || 'Website inquiry') + ' - ' + campusLabel;
      status.textContent = 'Opening your email app. If nothing opens, email ' + map[f.campus.value] + ' directly.';
      status.className = 'form__status';
      location.href = 'mailto:' + map[f.campus.value] + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  });

})();
