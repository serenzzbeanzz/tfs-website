// Full-screen mobile navigation
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const mobile = matchMedia('(max-width: 900px)');
const pageRegions = document.querySelectorAll('main, footer, header .brand');
function setMenu(open, restoreFocus = false) {
  open = open && mobile.matches;
  nav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  pageRegions.forEach(el => { el.inert = open; });
  if (restoreFocus) menu.focus();
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
mobile.addEventListener('change', () => setMenu(false));
window.addEventListener('pageshow', () => setMenu(false));
document.addEventListener('keydown', e => {
  if (!nav.classList.contains('open')) return;
  if (e.key === 'Escape') setMenu(false, true);
  if (e.key === 'Tab') {
    const links = [menu, ...nav.querySelectorAll('a')];
    const first = links[0], last = links[links.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// Existing site interactions
document.querySelector('#contact-form')?.addEventListener('submit',async e=>{e.preventDefault();const data=new FormData(e.target);const message=`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;try{await navigator.clipboard.writeText(message);document.querySelector('#status').textContent='Message copied. Paste it into the existing TFS contact page.';}catch{document.querySelector('#status').textContent='Clipboard unavailable. Please copy your message manually.';}});

const header=document.querySelector('header');function updateHeader(){header?.classList.toggle('scrolled',scrollY>10)}window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}})},{threshold:0.08});document.querySelectorAll('main > section:not(:first-child):not(.logos), .team article, .gallery a').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-pending');observer.observe(el)}})}
document.querySelectorAll('.logo-toggle').forEach(btn=>btn.addEventListener('click',()=>{const paused=btn.closest(".logos").querySelector(".logo-window").classList.toggle('paused');btn.classList.toggle('is-paused',paused);const label=paused?'Play logos':'Pause logos';btn.setAttribute('aria-label',label);btn.title=label}));
// Replace these platform homepages with the official TFS profile URLs.
const socialLinks={linkedin:'https://www.linkedin.com/',instagram:'https://www.instagram.com/'};document.querySelectorAll('[data-social]').forEach(a=>{a.href=socialLinks[a.dataset.social]});
