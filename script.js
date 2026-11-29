// Ken's Carpet Cleaning: menu toggle, price estimators, footer year.
(function () {
  'use strict';

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Starting-price estimators. Figures come straight from the client's price list.
  var RULES = {
    carpet: { one: 120, two: 150, extra: 50, max: 12 },      // 1 room $120, 2 rooms $150, $50 each room after
    upholstery: { one: 130, two: 170, extra: 80, max: 12 }   // 1 seater $130, 2 seater $170, $80 each seat after
  };

  function price(rule, n) {
    if (n <= 1) return rule.one;
    return rule.two + rule.extra * (n - 2);
  }

  document.querySelectorAll('[data-estimate]').forEach(function (box) {
    var rule = RULES[box.getAttribute('data-estimate')];
    var out = box.querySelector('output');
    var total = box.querySelector('.estimate-total b');
    var buttons = box.querySelectorAll('button[data-step]');
    var n = parseInt(out.textContent, 10) || 1;

    function render() {
      out.textContent = String(n);
      total.textContent = '$' + price(rule, n);
      buttons[0].disabled = n <= 1;
      buttons[1].disabled = n >= rule.max;
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        n = Math.min(rule.max, Math.max(1, n + parseInt(b.getAttribute('data-step'), 10)));
        render();
      });
    });
    render();
  });

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
