(() => {
  'use strict';
  const products = JSON.parse(document.getElementById('product-data').textContent);
  const keys = { saved: 'clearharbor-shortlist-v1', compare: 'clearharbor-compare-v1' };
  const read = key => { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? [...new Set(value.filter(id => typeof id === 'string' && Object.hasOwn(products, id)))].slice(0, key === keys.compare ? 3 : 20) : []; } catch { return []; } };
  let saved = read(keys.saved), comparison = read(keys.compare), timer;
  const toast = message => { const el = document.querySelector('.toast'); el.textContent = message; el.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('show'), 3000); };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { toast('Browser storage is unavailable. This selection lasts for this page.'); return false; } };
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const bookmark = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';
  const renderSaved = () => {
    const grid = document.querySelector('[data-saved-grid]');
    if (!grid) return;
    grid.innerHTML = saved.map(id => {
      const p = products[id], title = escape(p.brand + ' ' + p.name);
      return `<article class="product-card"><a href="/product/?id=${encodeURIComponent(id)}" tabindex="-1" aria-hidden="true"><div class="product-art tone-${escape(p.tone)}"><span class="art-grid"></span><span class="brand-word">${escape(p.brand)}</span><span class="art-title">${escape(p.name)}</span><span class="art-bottom">YOUR SHORTLIST <span>↗</span></span></div></a><div class="product-body"><p class="eyebrow">${escape(p.tag)}</p><h3><a href="/product/?id=${encodeURIComponent(id)}">${title}</a></h3><p class="platforms">${escape(p.platforms.join(' · '))}</p><div class="card-bottom"><a class="text-link" href="/product/?id=${encodeURIComponent(id)}">Explore product →</a><button class="save icon-button" data-save="${escape(id)}" aria-pressed="true" aria-label="Remove ${title} from shortlist">${bookmark}</button></div><label class="compare-choice"><input type="checkbox" data-compare="${escape(id)}"> Add to comparison</label></div></article>`;
    }).join('');
    document.querySelector('[data-saved-empty]').hidden = saved.length > 0;
    document.querySelector('[data-export-list]').disabled = saved.length === 0;
  };
  const update = () => {
    document.querySelectorAll('[data-list-count]').forEach(el => el.textContent = saved.length);
    document.querySelectorAll('[data-save]').forEach(button => {
      const active = saved.includes(button.dataset.save);
      button.setAttribute('aria-pressed', String(active));
      const p = products[button.dataset.save];
      button.setAttribute('aria-label', `${active ? 'Remove' : 'Save'} ${p.brand} ${p.name}${active ? ' from shortlist' : ''}`);
      const label = button.querySelector('[data-save-label]');
      if (label) label.textContent = active ? 'Saved to shortlist' : 'Save to shortlist';
    });
    document.querySelectorAll('[data-compare]').forEach(input => input.checked = comparison.includes(input.dataset.compare));
    document.querySelector('.compare-dock').hidden = comparison.length === 0;
    document.querySelector('[data-compare-count]').textContent = comparison.length;
    document.querySelector('[data-compare-link]').href = '/compare/?ids=' + comparison.map(encodeURIComponent).join(',');
  };
  document.addEventListener('click', event => {
    const save = event.target.closest('[data-save]');
    if (save) {
      const id = save.dataset.save;
      if (!Object.hasOwn(products, id)) return;
      const removing = saved.includes(id);
      saved = removing ? saved.filter(value => value !== id) : [...saved, id];
      write(keys.saved, saved); renderSaved(); update();
      toast(removing ? 'Removed from your shortlist.' : 'Saved. Take another look whenever you’re ready.');
    }
    if (event.target.closest('[data-clear-compare]')) { comparison = []; write(keys.compare, comparison); update(); toast('Comparison cleared.'); }
    if (event.target.closest('[data-top]')) window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-compare]')) return;
    const id = event.target.dataset.compare;
    if (!Object.hasOwn(products, id)) return;
    if (event.target.checked && comparison.length >= 3 && !comparison.includes(id)) { event.target.checked = false; toast('Choose up to three products for a useful comparison.'); return; }
    comparison = event.target.checked ? [...new Set([...comparison, id])] : comparison.filter(value => value !== id);
    write(keys.compare, comparison); update();
  });
  window.addEventListener('storage', event => { if (Object.values(keys).includes(event.key) || event.key === null) { saved = read(keys.saved); comparison = read(keys.compare); renderSaved(); update(); } });
  const menu = document.querySelector('.menu-toggle');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); document.querySelector('.main-nav').classList.toggle('open', open); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { menu.click(); menu.focus(); } });
  const download = (name, text) => { const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); const link = document.createElement('a'); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  document.querySelector('[data-export-list]')?.addEventListener('click', () => {
    if (!saved.length) return;
    download('clearharbor-shortlist.txt', 'CLEARHARBOR SECURITY — YOUR SHORTLIST\n\n' + saved.map(id => { const p = products[id]; return `${p.brand} ${p.name}\nPlatforms: ${p.platforms.join(', ')}\nManufacturer: ${p.source}\n`; }).join('\n') + '\nConfirm device limits, activation region, term and renewal conditions before purchase. This list is not an order.');
    toast('Your shortlist download is ready.');
  });
  document.querySelector('[data-enquiry]')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form), message = String(data.get('message')).trim();
    if (message.length < 10) { form.querySelector('textarea').setCustomValidity('Add a little more detail, at least 10 characters.'); form.reportValidity(); return; }
    download('clearharbor-note.txt', `CLEARHARBOR SECURITY — YOUR NOTE\n\nTopic: ${data.get('topic')}\nProduct/page: ${data.get('product') || 'Not specified'}\n\n${message}\n\nPrepared locally. This note has not been sent.`);
    document.querySelector('[data-form-status]').textContent = 'Your note is ready to download. Nothing has been sent.';
  });
  document.querySelector('[data-enquiry] textarea')?.addEventListener('input', event => event.target.setCustomValidity(''));
  renderSaved(); update();
  if (location.pathname === '/compare/' && !new URLSearchParams(location.search).has('ids') && comparison.length >= 2) location.replace('/compare/?ids=' + comparison.map(encodeURIComponent).join(','));
})();
