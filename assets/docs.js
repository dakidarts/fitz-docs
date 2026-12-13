/* FITZ docs: theme, mobile nav, search, copy buttons. */
(function () {
  'use strict';

  // Theme
  try {
    var stored = localStorage.getItem('fitz-docs-theme');
    if (stored) document.documentElement.setAttribute('data-theme', stored);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}
  document.querySelectorAll('[data-docs-theme]').forEach(function (button) {
    button.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('fitz-docs-theme', next); } catch (e) {}
    });
  });

  // Mobile sidebar
  var side = document.querySelector('.docs-side');
  var menu = document.querySelector('[data-docs-menu]');
  if (menu && side) {
    menu.addEventListener('click', function () { side.classList.toggle('open'); });
    side.addEventListener('click', function (event) {
      if (event.target.closest('a')) side.classList.remove('open');
    });
  }

  // Copy code
  document.querySelectorAll('.docs-article pre').forEach(function (pre) {
    var button = document.createElement('button');
    button.className = 'copy-code';
    button.type = 'button';
    button.textContent = 'copy';
    button.addEventListener('click', function () {
      var code = pre.querySelector('code');
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent);
      button.textContent = 'copied';
      setTimeout(function () { button.textContent = 'copy'; }, 1300);
    });
    pre.appendChild(button);
  });

  // Search
  var modal = document.getElementById('docsSearchModal');
  var input = document.getElementById('docsSearchInput');
  var results = document.getElementById('docsSearchResults');
  var index = null;
  var active = 0;
  var flat = [];

  function openSearch() {
    if (!modal) return;
    modal.hidden = false;
    setTimeout(function () { input.focus(); }, 10);
    if (index) return;
    fetch('search-index.json')
      .then(function (response) { return response.json(); })
      .then(function (data) { index = data.pages || []; render(''); })
      .catch(function () { results.innerHTML = '<div class="docs-result"><span>Search is unavailable offline.</span></div>'; });
  }

  function closeSearch() { if (modal) modal.hidden = true; }

  function render(query) {
    if (!index) return;
    var q = query.trim().toLowerCase();
    flat = [];
    index.forEach(function (page) {
      var haystack = (page.title + ' ' + page.group + ' ' + page.description + ' ' + (page.headings || []).join(' ') + ' ' + (page.text || '')).toLowerCase();
      if (!q || haystack.indexOf(q) !== -1) {
        flat.push(page);
      }
    });
    flat = flat.slice(0, 24);
    active = 0;
    results.innerHTML = flat.map(function (page, i) {
      return '<a class="docs-result' + (i === 0 ? ' active' : '') + '" href="' + page.url + '"><strong>' + page.title + '</strong><span>' + page.group + ' / ' + page.description + '</span></a>';
    }).join('') || '<div class="docs-result"><span>No results.</span></div>';
  }

  document.querySelectorAll('[data-docs-search]').forEach(function (button) {
    button.addEventListener('click', openSearch);
  });
  if (input) {
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeSearch();
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        active = Math.max(0, Math.min(flat.length - 1, active + (event.key === 'ArrowDown' ? 1 : -1)));
        results.querySelectorAll('.docs-result').forEach(function (row, i) { row.classList.toggle('active', i === active); });
        var current = results.querySelectorAll('.docs-result')[active];
        if (current) current.scrollIntoView({ block: 'nearest' });
      }
      if (event.key === 'Enter' && flat[active]) window.location.href = flat[active].url;
    });
  }
  document.querySelectorAll('[data-docs-close]').forEach(function (button) { button.addEventListener('click', closeSearch); });
  document.addEventListener('keydown', function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
    if (event.key === 'Escape') closeSearch();
  });
  if (modal) modal.addEventListener('click', function (event) { if (event.target === modal) closeSearch(); });
})();

/* Lightbox for documentation screenshots. */
(function () {
  'use strict';
  var box = document.getElementById('shotLightbox');
  if (!box) return;
  var image = box.querySelector('img');
  function open(src, alt) {
    image.src = src;
    image.alt = alt || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function close() {
    box.hidden = true;
    image.src = '';
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-shot]').forEach(function (button) {
    button.addEventListener('click', function () {
      open(button.getAttribute('data-shot'), button.getAttribute('data-shot-alt'));
    });
  });
  box.querySelectorAll('[data-lightbox-close]').forEach(function (button) {
    button.addEventListener('click', close);
  });
  box.addEventListener('click', function (event) { if (event.target === box) close(); });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !box.hidden) close(); });
})();

/* Product tour tabs on the documentation home page. */
(function () {
  'use strict';
  document.querySelectorAll('[data-tour]').forEach(function (tour) {
    var tabs = Array.prototype.slice.call(tour.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(tour.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length) return;
    function activate(tab) {
      tabs.forEach(function (item) {
        var on = item === tab;
        item.classList.toggle('is-active', on);
        item.setAttribute('aria-selected', on ? 'true' : 'false');
        item.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel) {
        var on = panel.id === tab.getAttribute('aria-controls');
        panel.classList.toggle('is-active', on);
        panel.hidden = !on;
      });
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) { event.preventDefault(); activate(next); next.focus(); }
      });
    });
    activate(tabs[0]);
  });
})();
