/* =======================================================================
   KRISTIANS KATT CAFE – all JavaScript på sidan
   Ren vanilla JS, inget bygg-steg, inga bibliotek.

   1. Mobilmeny (hamburgare)
   2. Skugglinje i headern vid scroll
   3. Mjuk intoning av sektioner vid scroll
   4. "kr" bara på riktiga priser
   5. Bokningsformulär -> öppnar e-postprogrammet
   6. Årtal i footern
   ======================================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------------------------------------------------
     1. MOBILMENY
     Hamburgerknappen öppnar/stänger navigationen på små skärmar.
     --------------------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var oppen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', oppen ? 'true' : 'false');
    });

    // Stäng menyn när man klickat på en länk
    nav.querySelectorAll('a').forEach(function (lank) {
      lank.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ---------------------------------------------------------------------
     2. HEADER VID SCROLL
     Lägger till en tunn linje under headern så fort man scrollat en bit.
     --------------------------------------------------------------------- */
  var header = document.getElementById('header');

  function uppdateraHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  uppdateraHeader();
  window.addEventListener('scroll', uppdateraHeader, { passive: true });


  /* ---------------------------------------------------------------------
     3. INTONING VID SCROLL
     Allt med klassen "reveal" tonas in när det syns i fönstret.
     Vill du stänga av effekten: ta bort class="reveal" i index.html.
     --------------------------------------------------------------------- */
  var element = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (poster) {
      poster.forEach(function (post) {
        if (post.isIntersecting) {
          post.target.classList.add('is-visible');
          observer.unobserve(post.target);   // körs bara en gång
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    element.forEach(function (el) { observer.observe(el); });
  } else {
    // Äldre webbläsare: visa allt direkt
    element.forEach(function (el) { el.classList.add('is-visible'); });
  }


  /* ---------------------------------------------------------------------
     4. "kr" BARA PÅ RIKTIGA PRISER
     CSS lägger automatiskt till " kr" efter varje pris. Här markerar vi
     de priser som ännu inte är ifyllda (t.ex. "–") så att de slipper det.
     Skriver du "45" i index.html visas alltså "45 kr" automatiskt.
     --------------------------------------------------------------------- */
  document.querySelectorAll('.menu__price').forEach(function (pris) {
    var text = pris.textContent.trim();
    var arSiffra = /^\d+([.,]\d+)?$/.test(text);
    if (!arSiffra) {
      pris.setAttribute('data-tom', '');   // döljer " kr"
    } else {
      pris.removeAttribute('data-tom');
    }
  });


  /* ---------------------------------------------------------------------
     5. BOKNINGSFORMULÄR
     Sidan är statisk och har ingen server. Formuläret sätter därför ihop
     ett färdigt mejl och öppnar besökarens e-postprogram.
     Mottagaradressen står i index.html: data-mailto="..."
     --------------------------------------------------------------------- */
  var form = document.getElementById('bookingForm');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var namn = (data.get('namn') || '').trim();

      if (!namn) {
        form.querySelector('[name="namn"]').focus();
        return;
      }

      var amne = 'Bordsbokning – ' + namn;
      var text =
        'Namn: ' + namn + '\n' +
        'Antal personer: ' + (data.get('antal') || '') + '\n' +
        'Datum: ' + (data.get('datum') || '') + '\n' +
        'Tid: ' + (data.get('tid') || '') + '\n\n' +
        'Meddelande:\n' + (data.get('meddelande') || '');

      var adress = form.dataset.mailto || '';
      window.location.href =
        'mailto:' + adress +
        '?subject=' + encodeURIComponent(amne) +
        '&body=' + encodeURIComponent(text);
    });
  }


  /* ---------------------------------------------------------------------
     6. ÅRTAL I FOOTERN – uppdateras av sig självt
     --------------------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

});
