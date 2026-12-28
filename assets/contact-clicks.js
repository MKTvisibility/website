// Count link activations without transmitting phone numbers, addresses or query strings.
(() => {
  const id = 'G-DQ74NDSCVR';
  const host = s => s.toLowerCase().replace(/^www\./,'');
  if (host(location.hostname) !== 'mktvisibility.com' || window.mktClicksInstalled) return;
  window.mktClicksInstalled = true;
  function track(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    if (window['ga-disable-' + id]) return;
    try { if (localStorage.getItem('excludeVisits') === '1') return; } catch {}
    const a = e.target.closest?.('a[href]');
    if (!a || a.hasAttribute('download')) return;
    let u;
    try { u = new URL(a.href, document.baseURI); } catch { return; }
    const domain = host(u.hostname);
    let name;
    if (u.protocol === 'tel:') name = 'phone_click';
    else if (u.protocol === 'mailto:') name = 'email_click';
    else if (['geo:', 'maps:', 'comgooglemaps:'].includes(u.protocol)) name = 'directions_click';
    else if (/^https?:$/.test(u.protocol) && domain !== host(location.hostname)) {
      const map = /^(maps\.google\.|maps\.app\.goo\.gl$|maps\.apple\.com$|(.+\.)?mapquest\.com$|(.+\.)?waze\.com$)/.test(domain)
        || (/^(google\.[a-z.]+|goo\.gl|bing\.com)$/.test(domain) && /^\/maps(\/|$)/i.test(u.pathname))
        || /\bdirections\b/i.test(a.getAttribute('aria-label') || a.textContent);
      name = map ? 'directions_click' : 'website_click';
    } else return;
    const data = {send_to:id, page_location:location.origin + location.pathname, page_referrer:''};
    if (/^https?:$/.test(u.protocol)) data.link_domain = domain;
    const business = document.querySelector('main[data-ll-profile]')?.dataset.llProfile;
    if (/^[a-z0-9-]{1,100}$/.test(business || '')) data.business_id = business;
    function send(){ (window.dataLayer = window.dataLayer || []).push(arguments); }
    send('event', name, data);
  }
  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);
})();

// Form attribution: send only site paths and fixed CTA text, never visitor details.
(() => {
  const routes = new Set(['/contact.html','/claim-your-business.html','/careers.html']);
  const newIds = new Set(['5XLK26','YjrDr5','dblqlq']);
  const safePath = p => /^\/[a-z0-9/_.-]{0,180}$/i.test(p || '') ? p : location.pathname;
  const safeLabel = s => String(s || '').replace(/\s+/g,' ').replace(/[^\p{L}\p{N} &’'!?.,/()\-]/gu,'').trim().slice(0,100);
  function annotate(a) {
    try {
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !routes.has(url.pathname) || url.pathname === location.pathname) return;
      url.searchParams.set('source_page', safePath(location.pathname));
      url.searchParams.set('source_link', safeLabel(a.getAttribute('aria-label') || a.textContent));
      a.href = url.href;
    } catch {}
  }
  function init() {
    document.querySelectorAll('a[href]').forEach(annotate);
    const query = new URLSearchParams(location.search);
    const source = safePath(query.get('source_page'));
    const label = safeLabel(query.get('source_link'));
    document.querySelectorAll('iframe[src], a[href]').forEach(el => {
      const key = el.tagName === 'IFRAME' ? 'src' : 'href';
      try {
        const url = new URL(el.getAttribute(key), location.href);
        if (url.hostname !== 'tally.so' || !newIds.has(url.pathname.split('/').pop())) return;
        url.searchParams.set('source_page', source);
        url.searchParams.set('source_link', label || (location.pathname === '/traveling-cameras.html' ? (url.pathname.endsWith('/dblqlq') ? 'Traveling Cameras creator application' : 'Traveling Cameras project quote') : 'Direct form page'));
        if (el.getAttribute(key) !== url.href) el.setAttribute(key,url.href);
      } catch {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
  document.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (a) annotate(a); }, true);
})();
