// ╔══════════════════════════════════════════════════════════════════════╗
// ║          🚀  GREEN SCIENCE — HOMEPAGE FEATURES                      ║
// ║                                                                      ║
// ║  Quick Access Cards · Scrollable Category Tabs · Module Grid         ║
// ╚══════════════════════════════════════════════════════════════════════╝


// ══════════════════════════════════════════════════
// §1  QUICK ACCESS CARDS (data-driven)
// ══════════════════════════════════════════════════
//  Reads from quickAccessCards[] in data.js.
//  A card can link to a page (href) or scroll to a section (scrollTo).
//  hrefFn (optional) decides the link at render time.

function renderQuickAccess() {
  var el = document.getElementById('quickAccessStrip');
  if (!el || typeof quickAccessCards === 'undefined') return;
  var arrowIcon = '<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

  var h = '';
  quickAccessCards.forEach(function(card) {
    var link = (card.hrefFn ? card.hrefFn() : card.href) || '';
    var onclick = '';
    if (!link && card.scrollTo) {
      link = '#' + card.scrollTo;
      onclick = ' onclick="document.getElementById(\'' + card.scrollTo + '\').scrollIntoView({behavior:\'smooth\'});return false;"';
    }
    var gradStyle = card.gradientCSS ? ' style="background:' + card.gradientCSS + '"' : '';
    h += '<a href="' + (link || '#') + '" class="qa-card ' + card.gradient + '"' + onclick + gradStyle + '>' +
      (card.illustration || '') +
      '<div class="qa-content">' +
        '<div class="qa-badge">' + card.icon + ' ' + localText(card.badge) + '</div>' +
        '<div class="qa-title">' + localText(card.title) + '</div>' +
        '<div class="qa-count">' + (card.countFn ? card.countFn() : 0) + ' ' + tr(card.countLabel).toLowerCase() + '</div>' +
      '</div>' +
      '<div class="qa-arrow">' + arrowIcon + '</div></a>';
  });
  el.innerHTML = h;
}


// ══════════════════════════════════════════════════
// §2  SCROLLABLE CATEGORY TABS (with arrows)
// ══════════════════════════════════════════════════

function renderCatTabs() {
  var el = document.getElementById('moduleCatTabs');
  if (!el) return;
  var counts = {};
  var total = modules.length;
  modules.forEach(function(mod) {
    var sc = (typeof moduleSuperCategories !== 'undefined' && moduleSuperCategories[mod.id]) || 'other';
    counts[sc] = (counts[sc] || 0) + 1;
  });
  var h = '<div class="cat-scroll-wrap">';
  h += '<button class="cat-scroll-arrow cat-arrow-l" onclick="scrollCatTabs(-1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg></button>';
  h += '<div class="cat-scroll-inner" id="catTabsScroll">';
  // All tab
  h += '<button class="module-cat-tab' + (activeSuperCat === 'all' ? ' active' : '') + '" onclick="filterModules(\'all\')">📋 ' + tr('catFilterAll') + ' <span class="cat-count">(' + total + ')</span></button>';
  superCategoryOrder.forEach(function(catId) {
    var c = counts[catId] || 0;
    if (c === 0) return;
    h += '<button class="module-cat-tab' + (activeSuperCat === catId ? ' active' : '') + '" onclick="filterModules(\'' + catId + '\')">' +
      superCategoryIcons[catId] + ' ' + tr(superCategoryLabels[catId]) +
      ' <span class="cat-count">(' + c + ')</span></button>';
  });
  h += '</div>';
  h += '<button class="cat-scroll-arrow cat-arrow-r" onclick="scrollCatTabs(1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 6 15 12 9 18"/></svg></button>';
  h += '</div>';
  el.innerHTML = h;
  setTimeout(updateCatArrows, 50);
}

function scrollCatTabs(dir) {
  var c = document.getElementById('catTabsScroll');
  if (c) c.scrollBy({ left: dir * 180, behavior: 'smooth' });
  setTimeout(updateCatArrows, 400);
}

function updateCatArrows() {
  var c = document.getElementById('catTabsScroll');
  if (!c) return;
  var wrap = c.closest('.cat-scroll-wrap');
  if (!wrap) return;
  var al = wrap.querySelector('.cat-arrow-l');
  var ar = wrap.querySelector('.cat-arrow-r');
  if (al) al.style.opacity = c.scrollLeft <= 4 ? '0.2' : '1';
  if (ar) ar.style.opacity = (c.scrollLeft + c.clientWidth >= c.scrollWidth - 4) ? '0.2' : '1';
}


// ══════════════════════════════════════════════════
// §3  MODULE GRID
// ══════════════════════════════════════════════════
//  Modules with content first (alphabetical), then "coming soon" ones.
//  Shows up to MODULES_GRID_LIMIT; a "view all" link appears beyond that.

function renderModuleGrid(activeSuperCat) {
  var g = document.getElementById('grid');
  var viewAll = document.getElementById('viewAllModulesLink');
  if (!g) return;
  g.innerHTML = '';
  if (viewAll) viewAll.style.display = 'none';

  var limit = typeof MODULES_GRID_LIMIT !== 'undefined' ? MODULES_GRID_LIMIT : 12;

  var filtered = modules.filter(function(mod) {
    if (activeSuperCat === 'all') return true;
    var sc = (typeof moduleSuperCategories !== 'undefined' && moduleSuperCategories[mod.id]) || 'other';
    return sc === activeSuperCat;
  });

  var sorted = filtered.slice().sort(function(a, b) {
    var aS = isComingSoon(a) ? 1 : 0, bS = isComingSoon(b) ? 1 : 0;
    if (aS !== bS) return aS - bS;
    return localText(a.title).localeCompare(localText(b.title), currentLang);
  });

  sorted.slice(0, limit).forEach(function(mod) {
    g.insertAdjacentHTML('beforeend', buildModCardHTML(mod));
  });

  if (filtered.length > limit && viewAll) {
    viewAll.style.display = 'block';
    viewAll.innerHTML = '<a href="pages/modules.html" class="view-all-btn">' + tr('viewAllModules') +
      ' (' + modules.length + ') <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:14px;height:14px;vertical-align:middle"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>';
  }
}

function buildModCardHTML(mod) {
  var soon = isComingSoon(mod);
  return '<a href="pages/module.html?id=' + mod.id + '" class="card' + (soon ? ' card-soon' : '') + '">' + buildModCardInner(mod, soon) + '</a>';
}

function buildModCardInner(mod, soon) {
  var subC = mod.subModules ? mod.subModules.length : 0;
  var topC = countModuleTopics(mod);
  var grad = catGradients[mod.category] || catGradients.general;
  var clipSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 5h6"/></svg>';
  var arrSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
  var stats = soon
    ? '<span class="soon-badge">⏳ ' + tr('servicesComingSoon') + '</span>'
    : '<span class="stat">' + clipSvg + subC + ' ' + tr('subModulesLabel').toLowerCase() + '</span>' +
      '<span class="stat-dot">·</span>' +
      '<span class="stat">' + topC + ' ' + tr('topicsLabel').toLowerCase() + '</span>';
  return '<div class="card-top">' +
    '<div class="card-icon" style="background:' + grad + '">' + mod.icon + '</div>' +
    '<div class="card-info"><div class="card-title">' + localText(mod.title) + '</div>' +
    '<div class="card-desc">' + localText(mod.description) + '</div></div></div>' +
    '<div class="card-stats">' + stats +
      '<div class="card-arrow">' + arrSvg + '</div></div>';
}
