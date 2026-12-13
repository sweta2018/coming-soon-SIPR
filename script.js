/* ==========================================================================
   SIPR — Coming Soon Page (Minimal Split-Composition Edition)
   Vanilla JS: loader, countdown, reveal, background parallax, cursor glow,
   button hover lift, footer year
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIG
  ------------------------------------------------------------------ */
  // Launch date — 1st February 2027 opening date (IST).
  var LAUNCH_DATE = new Date('2027-02-01T00:00:00+05:30').getTime();
  var LOADER_MIN_DURATION = 2500; // ms

  /* ------------------------------------------------------------------
     ELEMENT REFERENCES
  ------------------------------------------------------------------ */
  var loader = document.getElementById('loader');
  var page = document.getElementById('page');
  var cursorGlow = document.getElementById('cursorGlow');
  var notifyBtn = document.getElementById('notifyBtn');
  var toast = document.getElementById('toast');
  var yearEl = document.getElementById('year');
  var visualImg = document.getElementById('visualImg');


  var loaderLogo = document.querySelector('.loader__logo');
  var loaderRings = document.querySelectorAll('.loader__ring');
  var prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  var canHover = window.matchMedia('(hover: hover)').matches;

  /* ------------------------------------------------------------------
     PREMIUM LOADER + PAGE REVEAL
  ------------------------------------------------------------------ */
  function revealPage() {
    if (loader) {
      loader.classList.add('is-hidden');
    }
    if (page) {
      page.classList.add('is-visible');
      var countdownBoxes = document.querySelectorAll('.countdown__box');
      countdownBoxes.forEach(function (box, index) {
        box.style.animationDelay = (1.18 + index * 0.1) + 's';
      });
    }

    if (typeof document !== 'undefined') {
      var contentPanel = document.querySelector('.content');
      if (contentPanel) {
        contentPanel.scrollTop = 0;
        if (typeof contentPanel.scrollTo === 'function') {
          contentPanel.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  // Generates dust spans dynamically within brand dust container
  function initLoaderDust() {
    var brandDust = document.getElementById('brandDust');
    if (!brandDust) return;
    for (var i = 0; i < 18; i++) {
      var dot = document.createElement('span');
      dot.style.left = (Math.random() * 100) + '%';
      dot.style.top = (Math.random() * 100) + '%';
      dot.style.animationDelay = (Math.random() * 8) + 's';
      dot.style.animationDuration = (10 + Math.random() * 10) + 's';
      brandDust.appendChild(dot);
    }
  }

  function initLoaderAnimation() {
    if (typeof gsap === 'undefined') {
      revealPage();
      return;
    }

    initLoaderDust();

    // Select letters individually
    var sLetter = document.querySelector('.letter-s');
    var cupTarget = document.querySelector('.brand-cup-container') || document.querySelector('.letter-cup');
    var pContainer = document.querySelector('.brand-p-container') || document.querySelector('.letter-p');
    var rLetter = document.querySelector('.brand-r-container') || document.querySelector('.letter-r');
    var dropSplash = document.querySelector('.brand-logo__drop');
    var taglineBlock = document.querySelector('.brand-loader__tagline');
    var logoGroup = document.getElementById('brandLogoGroup');
    var brandGlow = document.getElementById('brandGlow');
    var brandBubbles = document.getElementById('loaderBubbles');

    // Make sure elements exist before target animating
    if (!sLetter || !cupTarget || !pContainer || !rLetter || !dropSplash || !taglineBlock) {
      revealPage();
      return;
    }

    // Set initial states for elements
    gsap.set(brandGlow, { opacity: 0, scale: 0.85 });
    gsap.set([sLetter, cupTarget, pContainer, rLetter], {
      opacity: 0,
      y: 30,
      scale: 0.96,
      filter: 'blur(12px)'
    });
    gsap.set(dropSplash, { opacity: 0, y: -45, scale: 0.6 });
    gsap.set(taglineBlock, { opacity: 0, y: 10, letterSpacing: '-0.08em' });

    // Main cinematic loader timeline sequence (target duration total: 3.8s to 4.2s)
    var tl = gsap.timeline({
      onComplete: function () {
        // Hold full logo for 0.8s
        gsap.delayedCall(0.8, revealPage);
      }
    });

    // Step 1: Ambient warm glow fade in behind logo
    tl.to(brandGlow, {
      opacity: 1,
      scale: 1,
      duration: 0.45,
      ease: 'power3.out'
    });

    // Step 2: Reveal letters sequentially (S -> I/Cup -> P -> R)
    tl.to([sLetter, cupTarget, pContainer, rLetter], {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration: 0.6,
      stagger: 0.18,
      ease: 'power3.out'
    }, '-=0.25');

    // Step 3: Rising Bubble Animation from the top rim of the glass (in front of cup)
    tl.call(function () {
      var bubbles = document.querySelectorAll('.bubble-particle');
      if (!bubbles.length) return;

      bubbles.forEach(function (bubble, i) {
        var duration = 1.25 + (i % 4) * 0.28;
        var driftX = (i % 2 === 0 ? 1 : -1) * (3 + (i % 3) * 3);
        var riseY = -(18 + (i % 4) * 6);
        var bubbleTl = gsap.timeline({ repeat: -1, delay: i * 0.18 });

        bubbleTl.fromTo(
          bubble,
          { y: 0, x: 0, scale: 0.4, opacity: 0 },
          { y: riseY, x: driftX, scale: 1.15, duration: duration, ease: 'power1.out' },
          0
        );
        bubbleTl.to(bubble, { opacity: 0.9, duration: duration * 0.25, ease: 'power1.inOut' }, 0);
        bubbleTl.to(bubble, { opacity: 0, duration: duration * 0.35, ease: 'power1.in' }, duration * 0.65);
      });
    }, null, '-=0.55');

    if (brandBubbles) {
      tl.to(brandBubbles, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out'
      }, '-=0.5');
    }

    // Step 4: Red splash drop drop animation
    tl.to(dropSplash, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: 'back.out(2)'
    }, '-=0.2');

    // Step 5: Reveal Tagline
    tl.to(taglineBlock, {
      opacity: 1,
      y: 0,
      letterSpacing: '0.12em',
      duration: 0.65,
      ease: 'expo.out'
    }, '-=0.15');

    // Step 6: Start subtle floating animation loop once tagline finishes
    tl.call(function () {
      if (logoGroup) {
        logoGroup.classList.add('is-floating');
      }
    });
  }

  function initFloatingBeans() {
    var container = document.getElementById('beansContainer');
    if (!container || typeof gsap === 'undefined') return;
    
    var numBeans = 8;
    for (var i = 0; i < numBeans; i++) {
      var bean = document.createElement('img');
      bean.src = 'beans.png';
      bean.className = 'floating-bean';
      container.appendChild(bean);
      
      // Random initial placement within container bounds
      gsap.set(bean, {
        x: Math.random() * container.offsetWidth,
        y: Math.random() * container.offsetHeight,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.8,
        opacity: 0
      });
      
      // Fade in slowly
      gsap.to(bean, {
        opacity: 0.3 + Math.random() * 0.5,
        duration: 2 + Math.random() * 2,
        delay: Math.random() * 1.5,
        ease: 'power2.out'
      });
      
      // Continuous floating animation
      gsap.to(bean, {
        y: "+=" + (100 + Math.random() * 150) * (Math.random() > 0.5 ? 1 : -1),
        x: "+=" + (50 + Math.random() * 100) * (Math.random() > 0.5 ? 1 : -1),
        rotation: "+=" + (Math.random() > 0.5 ? 180 : -180),
        duration: 15 + Math.random() * 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
  }

  function revealPage() {
    if (typeof gsap === 'undefined') {
      if (loader) loader.classList.add('is-hidden');
      if (page) page.classList.add('is-visible');
      initFloatingBeans();
      return;
    }

    var timelineClose = gsap.timeline({
      onComplete: function() {
        gsap.killTweensOf('.bubble-particle');
        if (loader) {
          loader.style.display = 'none';
          loader.classList.add('is-hidden');
        }
        initFloatingBeans();
      }
    });

    // Animate loader fade out
    timelineClose.to(loader, {
      opacity: 0,
      duration: 0.9,
      ease: 'power3.inOut'
    });

    // Reveal homepage contents smoothly
    if (page) {
      page.classList.add('is-visible');
      var contentPanel = document.querySelector('.content');
      if (contentPanel) {
        contentPanel.scrollTop = 0;
      }
      timelineClose.fromTo('.content__inner > *', {
        opacity: 0,
        y: 20
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out'
      }, '-=0.7');
    }
  }

  window.addEventListener('load', function () {
    initLoaderAnimation();
  });

  // Fallback in case 'load' takes too long (8s maximum)
  setTimeout(function () {
    if (loader && !loader.classList.contains('is-hidden')) {
      revealPage();
    }
  }, 8000);

  /* ------------------------------------------------------------------
     COUNTDOWN TIMER (Pure Text Flip Style)
  ------------------------------------------------------------------ */
  function pad(num) {
    return String(Math.max(num, 0)).padStart(2, '0');
  }

  function flipUnit(unitId, nextValue) {
    var unit = document.getElementById('unit-' + unitId);
    if (!unit) return;
    var currentVal = unit.getAttribute('data-val');
    if (currentVal === nextValue) return; // no change
    unit.setAttribute('data-val', nextValue);

    var valTop = unit.querySelector('.val-top span');
    var valBottom = unit.querySelector('.val-bottom span');
    var flapTop = unit.querySelector('.flap-top');
    var flapTopSpan = flapTop.querySelector('span');
    var flapBottom = unit.querySelector('.flap-bottom');
    var flapBottomSpan = flapBottom.querySelector('span');

    // Set up the flip state
    valTop.textContent = nextValue;
    valBottom.textContent = currentVal;
    flapTopSpan.textContent = currentVal;
    flapBottomSpan.textContent = nextValue;

    if (typeof gsap === 'undefined' || prefersReducedMotion) {
      valTop.textContent = nextValue;
      valBottom.textContent = nextValue;
      flapTopSpan.textContent = nextValue;
      flapBottomSpan.textContent = nextValue;
      return;
    }

    if (unit._flipTl) {
      unit._flipTl.kill();
    }
    gsap.killTweensOf([flapTop, flapBottom]);
    gsap.set(flapTop, { rotationX: 0 });
    gsap.set(flapBottom, { rotationX: 90 });

    var tl = gsap.timeline({
      onComplete: function () {
        valTop.textContent = nextValue;
        valBottom.textContent = nextValue;
        flapTopSpan.textContent = nextValue;
        flapBottomSpan.textContent = nextValue;
        gsap.set(flapTop, { rotationX: 0 });
        gsap.set(flapBottom, { rotationX: 0 });
      }
    });
    unit._flipTl = tl;
    tl.to(flapTop, { rotationX: -90, duration: 0.35, ease: 'power1.in' })
      .to(flapBottom, { rotationX: 0, duration: 0.35, ease: 'power1.out' });
  }

  function updateCountdown() {
    var now = new Date();
    var launch = new Date(LAUNCH_DATE);
    var distanceMs = launch.getTime() - now.getTime();

    if (distanceMs <= 0) {
      flipUnit('months', '00');
      flipUnit('days', '00');
      flipUnit('hours', '00');
      flipUnit('minutes', '00');
      flipUnit('seconds', '00');
      return;
    }

    // Rough but reliable approximation for months/days to match visual
    var tempDate = new Date(now);
    var months = (launch.getFullYear() - now.getFullYear()) * 12 + (launch.getMonth() - now.getMonth());
    tempDate.setMonth(now.getMonth() + months);
    
    if (tempDate > launch) {
      months--;
      tempDate = new Date(now);
      tempDate.setMonth(now.getMonth() + months);
    }

    var diffMs = launch.getTime() - tempDate.getTime();
    var days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    diffMs -= days * 1000 * 60 * 60 * 24;
    var hours = Math.floor(diffMs / (1000 * 60 * 60));
    diffMs -= hours * 1000 * 60 * 60;
    var minutes = Math.floor(diffMs / (1000 * 60));
    diffMs -= minutes * 1000 * 60;
    var seconds = Math.floor(diffMs / 1000);

    flipUnit('months', pad(months));
    flipUnit('days', pad(days));
    flipUnit('hours', pad(hours));
    flipUnit('minutes', pad(minutes));
    flipUnit('seconds', pad(seconds));
  }

  var clockContainer = document.getElementById('countdownBlock');
  if (clockContainer) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ------------------------------------------------------------------
     MOUSE PARALLAX — background visual image only (very subtle)
  ------------------------------------------------------------------ */
  var parallaxTargetX = 0;
  var parallaxTargetY = 0;
  var parallaxCurrentX = 0;
  var parallaxCurrentY = 0;
  var MAX_SHIFT = 14; // px, kept small so it stays subtle

  function onPointerMove(e) {
    var x = (e.clientX / window.innerWidth) - 0.5;
    var y = (e.clientY / window.innerHeight) - 0.5;
    parallaxTargetX = x;
    parallaxTargetY = y;

    if (cursorGlow) {
      cursorGlow.style.transform =
        'translate(' + e.clientX + 'px, ' + e.clientY + 'px) translate(-50%, -50%)';
      cursorGlow.classList.add('is-active');
    }
  }

  function onPointerLeave() {
    if (cursorGlow) {
      cursorGlow.classList.remove('is-active');
    }
  }

  function animateParallax() {
    parallaxCurrentX += (parallaxTargetX - parallaxCurrentX) * 0.05;
    parallaxCurrentY += (parallaxTargetY - parallaxCurrentY) * 0.05;

    if (visualImg) {
      var tx = parallaxCurrentX * MAX_SHIFT;
      var ty = parallaxCurrentY * MAX_SHIFT;
      visualImg.style.marginLeft = tx + 'px';
      visualImg.style.marginTop = ty + 'px';
    }

    requestAnimationFrame(animateParallax);
  }

  if (!prefersReducedMotion && canHover) {
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave, { passive: true });
    requestAnimationFrame(animateParallax);
  }
  /* ------------------------------------------------------------------
     BACKGROUND MUSIC
  ------------------------------------------------------------------ */
  var bgMusic = document.getElementById('bgMusic');
  if (bgMusic) {
    bgMusic.volume = 0.6; // Ensure volume is set
    
    var tryPlay = function() {
      var p = bgMusic.play();
      if (p !== undefined) {
        p.catch(function(e) {
          console.log('Autoplay blocked:', e);
        });
      }
    };
    
    // Attempt autoplay
    tryPlay();
    
    // Force play on ANY interaction
    var forcePlay = function() {
      if (bgMusic.paused) {
        bgMusic.play();
      }
      // Remove listeners once playing
      window.removeEventListener('click', forcePlay, true);
      window.removeEventListener('touchstart', forcePlay, true);
      window.removeEventListener('keydown', forcePlay, true);
    };
    
    window.addEventListener('click', forcePlay, true);
    window.addEventListener('touchstart', forcePlay, true);
    window.addEventListener('keydown', forcePlay, true);
  }

  /* ------------------------------------------------------------------
     FOOTER YEAR
  ------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
