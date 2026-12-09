// her era. by aura: site behaviour (menu, form choices, form messages, donation tracker)

// Update these figures to change the donation tracker on the Foundation page.
var DONATIONS = {
  raised: 0, // amount raised so far, in naira
  goal: 0,   // fundraising goal, in naira
  donors: 0  // number of donors
};

(function () {
  // Mobile menu
  var menu = document.getElementById('mobile-menu');
  var openers = document.querySelectorAll('[data-open-menu]');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    openers.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    if (open) {
      var first = menu.querySelector('[data-close-menu]');
      if (first) first.focus();
    }
  }
  openers.forEach(function (b) { b.addEventListener('click', function () { setMenu(true); }); });
  document.querySelectorAll('[data-close-menu]').forEach(function (el) {
    el.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && !menu.hidden) setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && menu && !menu.hidden) setMenu(false);
  });

  // Choice chips
  document.querySelectorAll('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });

  // Forms: show the thank-you message (connect a form service to actually collect entries)
  var formView = document.querySelector('[data-form-view]');
  var successView = document.querySelector('[data-success-view]');
  document.querySelectorAll('[data-submit]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var form = btn.closest('form');
      if (form && !form.reportValidity()) return;
      if (formView) formView.hidden = true;
      if (successView) { successView.hidden = false; successView.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  });
  document.querySelectorAll('[data-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (formView) {
        formView.hidden = false;
        var form = formView.querySelector('form');
        if (form) form.reset();
        formView.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      }
      if (successView) successView.hidden = true;
    });
  });

  // Donation tracker
  var fill = document.querySelector('[data-don-fill]');
  if (fill) {
    var naira = function (n) { return '₦' + Number(n).toLocaleString('en-NG'); };
    var pct = DONATIONS.goal > 0 ? Math.min(100, Math.round((DONATIONS.raised / DONATIONS.goal) * 100)) : 0;
    var text = {
      raisedText: DONATIONS.raised > 0 ? naira(DONATIONS.raised) : '₦[Amount]',
      goalText: DONATIONS.goal > 0 ? naira(DONATIONS.goal) : '₦[Goal]',
      pctText: DONATIONS.goal > 0 ? pct + '%' : '[0]%',
      donorsText: DONATIONS.donors > 0 ? Number(DONATIONS.donors).toLocaleString('en-NG') : '[000]'
    };
    document.querySelectorAll('[data-don]').forEach(function (el) { el.textContent = text[el.getAttribute('data-don')]; });
    fill.style.width = pct + '%';
    var bar = document.querySelector('[data-don-bar]');
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
  }
})();
