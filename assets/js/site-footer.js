/* ------------------------------------------------------------------
   Footer partage — Wigs by H
   Injecte le meme pied de page sur toutes les pages du site.
   Aucun fetch : le balisage est embarque, donc ca marche aussi en
   file:// et hors ligne.
   Pour modifier le footer : editer uniquement ce fichier.
   ------------------------------------------------------------------ */
(function () {
  var script = document.currentScript || (function () {
    var s = document.getElementsByTagName('script');
    return s[s.length - 1];
  })();

  /* Racine du site = tout ce qui precede /assets/ dans l'URL du script.
     Permet des liens corrects a n'importe quelle profondeur. */
  var assetPath = new URL(script.src, location.href).pathname;
  var cut = assetPath.indexOf('/assets/');
  var root = cut >= 0 ? assetPath.slice(0, cut) : '';

  var rest = location.pathname.indexOf(root) === 0
    ? location.pathname.slice(root.length)
    : location.pathname;
  var segs = rest.split('/').filter(Boolean);
  if (rest.charAt(rest.length - 1) !== '/') segs.pop();  /* retirer le fichier .html */
  var depth = segs.length;
  var R = new Array(depth + 1).join('../');

  /* Section courante : on l'ajoute a la liste "Explorer" comme avant. */
  var SECTIONS = {
    'collection': 'La Collection',
    'academy': 'Academie',
    'salon': 'Le Salon',
    'our-story': 'Notre histoire',
    'journal': 'Journal capillaire',
    'book': 'Rendez-vous & Contact'
  };
  var here = segs.length ? segs[0] : '';
  var extraLink = '';
  if (SECTIONS[here]) {
    extraLink =
      '<li><a href="' + R + here + '/index.html" class="ulink text-[#efe3f2] hover:text-gold-hi" aria-current="page">' +
      SECTIONS[here] + '</a></li>';
  }

  var html = (function (R) {
    return `  <footer class="velvet grain relative overflow-hidden border-t border-gold/30 pt-24 pb-10">
  <img src="${R}assets/images/brand/profile-900.webp" alt="" aria-hidden="true" loading="lazy" class="pointer-events-none absolute -right-24 bottom-0 h-[95%] w-auto opacity-[.13] max-lg:hidden">
  <div class="wrap relative">
    <div class="flex flex-col items-center text-center">
      <img src="${R}assets/images/brand/logo.png?v=4" width="854" height="886" alt="Wigs by H" loading="lazy" class="h-28 w-auto">
      <p class="mt-6 font-script text-[clamp(2.4rem,6vw,4.4rem)] leading-none text-gold-hi">Your Hair, Your Crown</p>
      <div class="rule-gold mt-10 w-full max-w-md"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 size-5">
<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z" /><path d="M5 19h14" /></svg>
</div>
    </div>
    <div class="mt-14 grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
      <div>
        <span class="inline-flex items-center gap-2.5 sm:gap-3 h-16">
<img src="${R}assets/images/brand/logo.png?v=4" width="854" height="886" alt="Wigs by H" class="h-full w-auto drop-shadow-[0_2px_8px_rgba(201,162,74,.35)]">
  </span>
        <p class="mt-6 max-w-[42ch] text-[#d9c9de]" >Handmade Wigs | Beauty & Confidence — Perruques faites à la main, prêtes à porter, coiffage de précision et fabrication de perruques. Formation pour débutantes et perfectionnement pour perruquiers confirmés. Depuis notre studio à Calavi, Bénin.</p>
        <div class="mt-6 flex gap-3">
                      
                      <a href="https://www.instagram.com/wigs_by_h/" target="_blank" rel="noopener" class="grid size-11 place-items-center rounded-full text-gold-hi ring-1 ring-gold/40 transition hover:bg-gold hover:text-plum" aria-label="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0">
<rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
</a>
                    <a href="https://wa.me/22990944732" target="_blank" rel="noopener" class="grid size-11 place-items-center rounded-full text-gold-hi ring-1 ring-gold/40 transition hover:bg-gold hover:text-plum" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0">
<path d="M4 20l1.3-4A8 8 0 1 1 8 18.9L4 20Z" /><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1-1.2 1.8.8c-.2 1.2-1.2 1.9-2.3 1.8-3-.3-5.6-2.9-5.9-5.9-.1-1.1.6-2.1 1.8-2.3l.8 1.8L9 9.5Z" /></svg>
</a>
        </div>
      </div>
      <div>
        <p class="eyebrow !text-gold" >Explorer</p>
        <ul class="mt-5 grid gap-2.5">
                      <li><a href="${R}index.html" class="ulink text-[#efe3f2] hover:text-gold-hi">Accueil</a></li>
                      <li><a href="${R}collection/index.html" class="ulink text-[#efe3f2] hover:text-gold-hi">La Collection</a></li>
                      <li><a href="${R}our-story/index.html" class="ulink text-[#efe3f2] hover:text-gold-hi">Notre histoire</a></li>
                      <li><a href="${R}journal/index.html" class="ulink text-[#efe3f2] hover:text-gold-hi">Journal capillaire</a></li>
                      <li><a href="${R}payment-terms/index.html" class="ulink text-[#efe3f2] hover:text-gold-hi">Conditions de paiement</a></li>
                      <li><a href="${R}book/index.html" class="ulink text-[#efe3f2] hover:text-gold-hi">Rendez-vous &amp; Contact</a></li>
                  </ul>
      </div>
      <div>
        <p class="eyebrow !text-gold" >Nous trouver &amp; Contact</p>
        <ul class="mt-5 grid gap-4 text-[#efe3f2]">
          <li class="flex gap-3"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5 text-gold">
<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
<span >Calavi, Bénin</span></li>          <li class="flex gap-3"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5 text-gold">
<path d="M5 3h3.5l1.7 4.4-2.2 1.4a11 11 0 0 0 7.2 7.2l1.4-2.2L21 15.5V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg>
<span class="grid gap-1" ><a href="tel:+22990944732" class="ulink">+229 90 94 47 32</a><a href="tel:+22990944732" class="ulink">+229 90 94 47 32</a></span></li>
          <li class="flex gap-3"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5 text-gold">
<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
<a href="mailto:wigsbyh@gmail.com" class="ulink" >wigsbyh@gmail.com</a></li>          <li class="flex gap-3"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5 text-gold">
<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
<span>Sur rendez-vous uniquement</span></li>
        </ul>
      </div>
    </div>
    <div class="mt-16 flex flex-col gap-4 border-t border-gold/20 pt-8 text-sm text-[#b9a6bf] sm:flex-row sm:items-center sm:justify-between">
      <p>© 2026 Wigs by H. Tous droits réservés.</p>
      <p class="flex gap-6"><a href="${R}privacy/index.html" class="ulink">Confidentialité</a><a href="${R}terms/index.html" class="ulink">Conditions</a><a href="${R}payment-terms/index.html" class="ulink">Paiement</a><a href="https://adx.tech" target="_blank" rel="noopener" class="ulink">Site réalisé par ADX</a></p>
    </div>
  </div>
</footer>`;
  })(R);

  if (extraLink) {
    html = html.replace('</li>\n                  </ul>', '</li>' + extraLink + '\n                  </ul>');
  }

  function mount() {
    var host = document.querySelector('[data-site-footer]');
    if (!host) {
      host = document.createElement('div');
      host.setAttribute('data-site-footer', '');
      var float = document.querySelector('[data-wa-float]');
      if (float && float.parentNode) float.parentNode.insertBefore(host, float);
      else document.body.appendChild(host);
    }
    if (host.getAttribute('data-footer-mounted')) return;
    host.setAttribute('data-footer-mounted', '');
    host.innerHTML = html;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
