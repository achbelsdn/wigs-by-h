/* ------------------------------------------------------------------
   Header + menu mobile partages — Wigs by H
   Injecte la barre de navigation et l'overlay #menu sur toutes les pages.
   IMPORTANT : ce fichier doit etre appele par une balise <script> CLASSIQUE
   (pas defer, pas type=module) placee juste apres <div data-site-header>.
   Il s'execute pendant le parsing, donc AVANT le module du site
   (assets/scripts/site-*.js) qui branche #menu et [data-menu-open].
   Pour modifier la navigation : editer uniquement ce fichier.
   ------------------------------------------------------------------ */
(function () {
  if (document.querySelector('.site-header')) return;      /* deja injecte */

  var script = document.currentScript || (function () {
    var s = document.getElementsByTagName('script');
    return s[s.length - 1];
  })();

  /* Racine du site = tout ce qui precede /assets/ dans l'URL du script. */
  var assetPath = new URL(script.src, location.href).pathname;
  var cut = assetPath.indexOf('/assets/');
  var root = cut >= 0 ? assetPath.slice(0, cut) : '';

  var rest = location.pathname.indexOf(root) === 0
    ? location.pathname.slice(root.length)
    : location.pathname;
  var segs = rest.split('/').filter(Boolean);
  if (rest.charAt(rest.length - 1) !== '/') segs.pop();    /* retirer le fichier */
  var depth = segs.length;
  var R = new Array(depth + 1).join('../');
  var cur = segs.length ? segs[0] : '';                    /* section courante */

  var html = `<header class="site-header fixed inset-x-0 top-0 z-50">
  <div class="wrap flex h-[84px] items-center justify-between gap-4">
    <a href="${R}index.html" class="shrink-0" aria-label="Wigs by H, accueil" >
      <span class="inline-flex items-center gap-2.5 sm:gap-3 h-14 sm:h-16 nl-logo">
<img src="${R}assets/images/brand/logo.png?v=4" width="854" height="886" alt="Wigs by H" class="h-full w-auto drop-shadow-[0_2px_8px_rgba(201,162,74,.35)]">
  </span>
    </a>
    <nav aria-label="Principal" class="hidden xl:block">
      <ul class="flex items-center gap-8">
                  <li><a href="${R}collection/index.html" title="La Collection" class="navlink" >Collection</a></li>
                  <li><a href="${R}our-story/index.html" title="Notre histoire" class="navlink" >Notre histoire</a></li>
                  <li><a href="${R}journal/index.html" title="Journal capillaire" class="navlink" >Journal</a></li>
                  <li><a href="${R}book/index.html" title="Rendez-vous &amp; Contact" class="navlink" >Contact</a></li>
              </ul>
    </nav>
    <div class="flex items-center gap-2">
      <a href="https://wa.me/22990944732?text=Bonjour%20Wigs%20by%20H%2C%20je%20souhaite%20prendre%20rendez-vous." target="_blank" rel="noopener" class="btn btn-gold !min-h-[46px] !px-5 !text-[0.72rem] max-sm:hidden"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0">
<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z" /><path d="M5 19h14" /></svg>
<span >Prendre rendez-vous</span></a>
      <button type="button" data-menu-open class="grid size-12 place-items-center rounded-full text-gold-hi ring-1 ring-gold/50 transition-transform active:scale-95 xl:hidden" aria-expanded="false" aria-controls="menu">
        <span class="sr-only">Menu</span>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M8 14h12" /></svg>
      </button>
    </div>
  </div>
</header>
<div id="menu" class="menu velvet grain fixed inset-0 z-[60] flex flex-col overflow-hidden xl:hidden" inert role="dialog" aria-modal="true" aria-label="Menu">
  <img src="${R}assets/images/brand/profile-450.webp" alt="" class="pointer-events-none absolute -right-16 bottom-0 h-[70%] w-auto opacity-25" aria-hidden="true">
  <div class="wrap relative flex h-[84px] items-center justify-between">
    <span class="inline-flex items-center gap-2.5 sm:gap-3 h-12 sm:h-14">
<img src="${R}assets/images/brand/logo.png?v=4" width="854" height="886" alt="Wigs by H" class="h-full w-auto drop-shadow-[0_2px_8px_rgba(201,162,74,.35)]">
  </span>
    <button type="button" data-menu-close class="grid size-12 place-items-center rounded-full text-gold-hi ring-1 ring-gold/50 active:scale-95">
      <span class="sr-only">Fermer le menu</span>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
    </button>
  </div>
  <nav aria-label="Menu" class="wrap relative flex-1 overflow-y-auto py-6">
    <ul>
              <li class="menu-item border-b border-gold/20" style="--i: 0">
          <a href="${R}index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">Accueil<span class="text-gold">◆</span></a>
        </li>
<li class="menu-item border-b border-gold/20" style="--i: 1">
          <a href="${R}collection/index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">La Collection<span class="text-gold">◆</span></a>
        </li>
<li class="menu-item border-b border-gold/20" style="--i: 2">
          <a href="${R}academy/index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">L’Académie<span class="text-gold">◆</span></a>
        </li>
<li class="menu-item border-b border-gold/20" style="--i: 3">
          <a href="${R}salon/index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">Le Salon<span class="text-gold">◆</span></a>
        </li>
<li class="menu-item border-b border-gold/20" style="--i: 4">
          <a href="${R}our-story/index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">Notre histoire<span class="text-gold">◆</span></a>
        </li>
<li class="menu-item border-b border-gold/20" style="--i: 5">
          <a href="${R}journal/index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">Journal capillaire<span class="text-gold">◆</span></a>
        </li>
<li class="menu-item border-b border-gold/20" style="--i: 6">
          <a href="${R}book/index.html" class="flex items-center justify-between gap-4 py-4 font-display text-[clamp(1.5rem,6.6vw,2.3rem)] tracking-wide text-[#f4ebf6] active:text-gold-hi">Rendez-vous &amp; Contact<span class="text-gold">◆</span></a>
        </li>
          </ul>
  </nav>
  <div class="wrap relative grid gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
    <a href="${R}collection/index.html" data-menu-link class="btn btn-gold w-full"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0">
<path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
<span>Voir la collection</span></a>
    <a href="https://wa.me/22990944732?text=Bonjour%20Wigs%20by%20H%2C%20je%20souhaite%20prendre%20rendez-vous." target="_blank" rel="noopener" data-menu-link class="btn btn-ghost w-full"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0">
<path d="M4 20l1.3-4A8 8 0 1 1 8 18.9L4 20Z" /><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1-1.2 1.8.8c-.2 1.2-1.2 1.9-2.3 1.8-3-.3-5.6-2.9-5.9-5.9-.1-1.1.6-2.1 1.8-2.3l.8 1.8L9 9.5Z" /></svg>
<span>Prendre rendez-vous</span></a>
  </div>
</div>`;

  /* Point d'ancrage : le placeholder de la page, sinon le debut du body. */
  var host = document.querySelector('[data-site-header]');
  if (!host) {
    host = document.createElement('div');
    host.setAttribute('data-site-header', '');
    if (document.body && document.body.firstChild) document.body.insertBefore(host, document.body.firstChild);
    else if (document.body) document.body.appendChild(host);
  }
  host.innerHTML = html;

  /* Sur la page d'accueil, on reproduit le reglage d'origine : logo x1.7
     (regle .nl-logo vivait dans un <style> inline de index.html) + barre 124px. */
  if (cur === '') {
    var row = host.querySelector('.site-header .wrap');
    if (row) row.style.height = '124px';
    var logo = host.querySelector('.site-header .nl-logo');
    if (logo) {
      var mq = window.matchMedia('(min-width:640px)');
      var sizeLogo = function () { logo.style.height = mq.matches ? '109px' : '95px'; };
      sizeLogo();
      if (mq.addEventListener) mq.addEventListener('change', sizeLogo);
    }
  }

  /* ---------------------------------------------------------------
     Navbar : visible a l'arrivee, s'efface quand on defile vers le bas,
     revient des qu'on remonte (ou qu'on revient en haut de page).
     Neutralise au passage le masquage brutal du bundle (seuil 4 px).
     --------------------------------------------------------------- */
  var soften = document.createElement('style');
  soften.textContent = [
    /* Le bundle masque la barre des 4 px de scroll : on neutralise sa regle
       sauf quand c'est NOTRE etat masque qui s'applique. */
    '.site-header[data-hidden]:not(.is-hidden-nav){transform:none!important}',
    /* GSAP ecrit "transform" en inline sur le header : on anime donc la
       propriete "translate" (independante de transform) pour ne pas entrer
       en conflit. Sortie vers le haut + fondu. */
    '.site-header{transition:translate .55s cubic-bezier(.22,1,.36,1),opacity .4s ease,background-color .3s,box-shadow .3s,backdrop-filter .3s!important}',
    '.site-header.is-hidden-nav{translate:0 -110%;opacity:0;pointer-events:none}'
  ].join('\n');
  document.head.appendChild(soften);

  var nav = host.querySelector('.site-header');
  if (nav) {
    var TOP_ALWAYS = 80;   /* en dessous de 80 px de scroll : toujours visible */
    var START_HIDE = 120;  /* on ne masque pas avant 120 px */
    var DELTA = 6;         /* seuil anti-tremblement */
    var lastY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var lastT = 0;
    var CLS = 'is-hidden-nav';

    /* echantillonnage temporel : le site utilise Lenis (defilement lisse),
       les evenements scroll arrivent par petits increments (2-4 px), donc un
       seuil par evenement ne declencherait jamais. */
    var onScroll = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var now = Date.now();

      if (y <= TOP_ALWAYS || y < START_HIDE) {
        nav.classList.remove(CLS);
        lastY = y; lastT = now;
        return;
      }
      if (now - lastT < 100) return;
      var dy = y - lastY;
      if (dy > DELTA) nav.classList.add(CLS);
      else if (dy < -DELTA) nav.classList.remove(CLS);
      lastY = y; lastT = now;
    };

    /* le defilement du site passe par Lenis (rAF) : les evenements scroll ne
       sont pas fiables ici, on echantillonne donc la position par intervalle. */
    window.addEventListener('scroll', onScroll, { passive: true });
    setInterval(onScroll, 150);
    onScroll();
  }

  /* aria-current sur le lien de la section courante (logo + nav + menu) */
  var links = host.querySelectorAll('a[href]');
  for (var n = 0; n < links.length; n++) {
    var href = links[n].getAttribute('href') || '';
    if (href.indexOf('http') === 0 || href.charAt(0) === '#') continue;
    var path = href.replace(/^(\.\.\/)+/, '');
    var match = cur === '' ? path === 'index.html' : path.indexOf(cur + '/') === 0;
    if (match) links[n].setAttribute('aria-current', 'page');
  }
})();
