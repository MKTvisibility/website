const menu = document.querySelector('.wolf-menu');
const links = document.querySelector('.wolf-links');

if (menu && links) {
  const collapseMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;

  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'));
  });

  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) collapseMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      collapseMenu();
      menu.focus();
    }
  });
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (link && link.origin === location.origin && link.pathname === '/visibility-check.html') {
    window.gtag?.('event', 'visibility_check_click');
  }
});

/* Match the approved homepage navigation on secondary pages; preserve legacy
   resource destinations in the footer. The static navigation remains a no-JS fallback. */
if (document.body.classList.contains('wolf-site') && links) {
  const core = [
    ['Home','/'],['Services','/#services'],['Claim Your Colorado Business Profile','/claim-your-business.html'],['Our Network','/#network'],
    ['The Traveling Camera','/traveling-cameras.html'],['For Authors','/author-mini-dramas.html'],
    ['About','/about.html'],['Contact','/contact.html#contact-form'],
    ['Request a Quote','/contact.html#contact-form']
  ];
  links.replaceChildren(...core.map(([label,href])=>{
    const a=document.createElement('a');a.textContent=label;a.href=href;
    if(label==='Request a Quote')a.className='wolf-button';
    else if(location.pathname===new URL(href,location.origin).pathname && !href.startsWith('/#'))a.setAttribute('aria-current','page');
    return a;
  }));
  const footer=document.querySelector('.draft-footer-links');
  const firstRow=footer?.querySelector('.draft-footer-row')||footer;
  if(firstRow){
    const extra=[['Careers','/careers.html'],['Our Network','/#network'],['The Traveling Camera','/traveling-cameras.html'],['AI & Automation','/ai-and-automation.html'],['Blog','/blog.html'],['FAQ','/#faq'],['MKT Colorado','https://mktcolorado.com/'],['Free directory listing','/claim-your-business.html#claim-listing']];
    for(const [label,href] of extra){
      const absolute=new URL(href,location.origin);
      if([...footer.querySelectorAll('a')].some(a=>a.href===absolute.href))continue;
      const a=document.createElement('a');a.href=href;a.textContent=label;
      if(absolute.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}
      firstRow.append(a);
    }
  }
}
