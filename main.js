(function () {
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('stuck', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Scroll reveal
  var targets = document.querySelectorAll(
    'section > .sechead, footer > .sechead, .grid2, .factgrid, .job, .projects, .skillgroup, .lead-item, .awards, footer h2, .connect'
  );
  targets.forEach(function (el) {
    el.classList.add('rv');
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -50px 0px' }
    );
    targets.forEach(function (el) {
      io.observe(el);
    });

    // Index-line scroll spy
    var heads = [].slice.call(document.querySelectorAll('.sechead'));
    if (heads.length) {
      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            var head = e.target.querySelector('.sechead');
            if (head) head.classList.toggle('live', e.isIntersecting);
          });
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      );
      document.querySelectorAll('section, footer').forEach(function (s) {
        if (s.querySelector('.sechead')) spy.observe(s);
      });
    }
  } else {
    targets.forEach(function (el) {
      el.classList.add('in');
    });
  }

  // Project modals
  var openModal = null;
  var lastTrigger = null;

  function open(id, trigger) {
    var m = document.getElementById(id);
    if (!m) return;
    lastTrigger = trigger || document.activeElement;
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    m.scrollTop = 0;
    openModal = m;
    var x = m.querySelector('[data-close]');
    if (x) x.focus();
  }

  function close() {
    if (!openModal) return;
    openModal.classList.remove('open');
    openModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    openModal = null;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-modal]').forEach(function (b) {
    b.addEventListener('click', function () {
      open(b.getAttribute('data-modal'), b);
    });
  });
  document.querySelectorAll('[data-close]').forEach(function (b) {
    b.addEventListener('click', close);
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
