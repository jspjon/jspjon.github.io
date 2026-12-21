(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motionOK = !!(window.anime) && !reduce;

  /* pestaña activa automática según la URL actual */
  var here = location.pathname.replace(/\/index\.html?$/, '/');
  document.querySelectorAll('.navlinks a').forEach(function(a){
    if (a.getAttribute('href') === here){ a.classList.add('active'); }
  });

  /* separar en letras */
  function split(el){
    if(!el || el.dataset.split) return;
    var text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    text.split('').forEach(function(ch){
      var s = document.createElement('span');
      s.className = 'lt';
      s.textContent = (ch === ' ') ? '\u00A0' : ch;
      el.appendChild(s);
    });
    el.dataset.split = '1';
  }
  if (motionOK){
    document.querySelectorAll('[data-split]').forEach(split);
    document.querySelectorAll('.hero-title .line').forEach(split);
  }

  /* máquina de escribir + cursor
     Ritmo lento y humano (los golpes deben ser audibles):
     - base: 90–145 ms por carácter
     - +40–70 ms extra tras un espacio
     - +90–150 ms extra tras coma o punto  */
  function typeText(el, startDelay){
    var text = el.getAttribute('data-type') || '';
    var i = 0;
    el.textContent = '';
    setTimeout(function(){
      (function tick(){
        if (i <= text.length){
          el.textContent = text.slice(0, i);
          var prev = (i > 0) ? text.charAt(i - 1) : '';
          i++;
          var pause = 90 + Math.random() * 55;
          if (prev === ' ')                pause += 40 + Math.random() * 30;
          if (prev === ',' || prev === '.') pause += 90 + Math.random() * 60;
          setTimeout(tick, pause);
        }
      })();
    }, startDelay || 0);
  }
  if (!motionOK){
    document.querySelectorAll('.fn-type-text').forEach(function(el){
      el.textContent = el.getAttribute('data-type') || '';
    });
  }

  /* intro de carga */
  if (motionOK){
    anime.set('.topnav [data-nav]', { opacity: 0, translateY: -8 });
    anime.set('.hero-eyebrow, .hero-sub, .hero-meta > *, .fn-jump a, .scroll-cue', { opacity: 0, translateY: 16 });
    anime.set('.hero-title .lt', { translateY: '115%', rotate: 5 });
    anime.timeline({ easing: 'easeOutExpo' })
      .add({ targets: '.topnav [data-nav]', opacity: 1, translateY: 0, delay: anime.stagger(60), duration: 600 })
      .add({ targets: '.hero-eyebrow', opacity: 1, translateY: 0, duration: 600 }, '-=350')
      .add({ targets: '.hero-title .line-1 .lt', translateY: '0%', rotate: 0, duration: 950, delay: anime.stagger(38) }, '-=350')
      .add({ targets: '.hero-title .line-2 .lt', translateY: '0%', rotate: 0, duration: 950, delay: anime.stagger(38) }, '-=720')
      .add({ targets: '.hero-sub', opacity: 1, translateY: 0, duration: 700 }, '-=420')
      .add({ targets: '.hero-meta > *, .fn-jump a', opacity: 1, translateY: 0, delay: anime.stagger(60), duration: 600 }, '-=480')
      .add({ targets: '.scroll-cue', opacity: 1, translateY: 0, duration: 500,
             complete: function(){
               anime({ targets: '.scroll-cue', translateY: [0, 8], direction: 'alternate', loop: true, easing: 'easeInOutSine', duration: 900 });
             } }, '-=250');
  }

  /* reveals al hacer scroll (dispara la máquina de escribir) */
  if (motionOK){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var sec = en.target;
        anime({ targets: sec.querySelectorAll('[data-rv]'), opacity: 1, translateY: 0, duration: 800, delay: anime.stagger(70), easing: 'easeOutExpo' });
        sec.querySelectorAll('[data-split]').forEach(function(t){
          anime({ targets: t.querySelectorAll('.lt'), opacity: 1, translateY: 0, duration: 620, delay: anime.stagger(16), easing: 'easeOutExpo' });
        });
        var typeEl = sec.querySelector('.fn-type-text');
        if (typeEl && !typeEl.dataset.done){
          typeEl.dataset.done = '1';
          typeText(typeEl, 320);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('[data-reveal]').forEach(function(sec){
      anime.set(sec.querySelectorAll('[data-rv]'), { opacity: 0, translateY: 26 });
      sec.querySelectorAll('[data-split]').forEach(function(t){
        anime.set(t.querySelectorAll('.lt'), { opacity: 0, translateY: '0.8em' });
      });
      io.observe(sec);
    });
  }

  /* acordeones (se usan en cualquier página que tenga .note-row) */
  document.querySelectorAll('.note-head').forEach(function(btn){
    btn.addEventListener('click', function(){
      var row = btn.closest('.note-row');
      var open = row.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var arrow = row.querySelector('.note-arrow');
      if (motionOK){
        anime({ targets: arrow, rotate: open ? 45 : 0, duration: 420, easing: 'easeOutExpo' });
      } else {
        arrow.style.transform = open ? 'rotate(45deg)' : '';
      }
    });
  });
  var firstArrow = document.querySelector('.note-row.open .note-arrow');
  if (firstArrow){
    if (motionOK){ anime.set(firstArrow, { rotate: 45 }); }
    else { firstArrow.style.transform = 'rotate(45deg)'; }
  }
})();
