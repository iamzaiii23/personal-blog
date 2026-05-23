/* =============================================
   SCRIPT.JS — Beyond The Stars Portfolio
   ============================================= */

/* ── 1. STARFIELD CANVAS ── */
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let shootingStars = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.6 + 0.2,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.003 + 0.001,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: Math.random() * W * 0.8,
      y: Math.random() * H * 0.4,
      len: Math.random() * 120 + 60,
      speed: Math.random() * 8 + 6,
      alpha: 1,
      angle: Math.PI / 5 + (Math.random() - 0.5) * 0.3,
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    // Regular stars
    stars.forEach(s => {
      const pulse = Math.sin(t * s.speed + s.phase) * 0.3 + 0.7;
      ctx.save();
      ctx.globalAlpha = s.alpha * pulse;
      ctx.fillStyle = Math.random() > 0.9 ? '#00e5ff' : '#87CEEB';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Shooting stars
    shootingStars = shootingStars.filter(ss => ss.alpha > 0.01);
    shootingStars.forEach(ss => {
      ctx.save();
      ctx.globalAlpha = ss.alpha;
      const grad = ctx.createLinearGradient(
        ss.x, ss.y,
        ss.x - Math.cos(ss.angle) * ss.len,
        ss.y - Math.sin(ss.angle) * ss.len
      );
      grad.addColorStop(0, 'rgba(0,229,255,0.9)');
      grad.addColorStop(1, 'rgba(0,229,255,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(ss.x - Math.cos(ss.angle) * ss.len, ss.y - Math.sin(ss.angle) * ss.len);
      ctx.stroke();
      ctx.restore();

      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.alpha -= 0.018;
    });

    requestAnimationFrame(draw);
  }

  resize();
  createStars(180);
  window.addEventListener('resize', () => { resize(); createStars(180); });

  // Spawn shooting stars periodically
  setInterval(spawnShootingStar, 4000);
  setTimeout(spawnShootingStar, 1000);

  requestAnimationFrame(draw);
})();


/* ── 2. NAVBAR SCROLL BEHAVIOR ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled state
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ── 3. HAMBURGER MOBILE MENU ── */
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const links = menu.querySelectorAll('.mob-link');

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
    });
  });
})();


/* ── 4. SCROLL REVEAL ── */
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if multiple in view
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
})();


/* ── 5. SKILL BARS ANIMATION ── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const pct = fill.getAttribute('data-pct');
        // Small delay for visual polish
        setTimeout(() => {
          fill.style.width = pct + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  fills.forEach(f => observer.observe(f));
})();


/* ── 6. SKILLS TABS ── */
(function initSkillsTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.skills-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById(`tab-${target}`);
      if (panel) {
        panel.classList.add('active');

        // Animate bars in newly visible panel
        panel.querySelectorAll('.skill-fill').forEach(fill => {
          fill.style.width = '0%';
          setTimeout(() => {
            fill.style.width = fill.getAttribute('data-pct') + '%';
          }, 100);
        });
      }
    });
  });
})();


/* ── 7. CONTACT FORM ── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn = form.querySelector('.submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate sending state
    btnText.textContent = 'Mengirim...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      // Reset form
      form.reset();

      // Show success
      successMsg.classList.add('show');
      btnText.textContent = 'Kirim Pesan';
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';

      // Hide success after 5s
      setTimeout(() => {
        successMsg.classList.remove('show');
      }, 5000);
    }, 1500);
  });

  // Floating label focus effects
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('focused');
    });
  });
})();


/* ── 8. SCROLL TO TOP ── */
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ── 9. PARALLAX PLANETS ON MOUSE MOVE ── */
(function initParallax() {
  const planets = document.querySelectorAll('.planet');

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    planets.forEach((planet, i) => {
      const depth = (i + 1) * 8;
      const tx = dx * depth;
      const ty = dy * depth;
      planet.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  });
})();


/* ── 10. SMOOTH ANCHOR SCROLL WITH OFFSET ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navHeight = document.getElementById('navbar').offsetHeight;
      const offsetTop = target.offsetTop - navHeight - 16;

      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
})();


/* ── 11. PROJECT CARD TILT EFFECT ── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotX = ((y - cy) / cy) * -5;
      const rotY = ((x - cx) / cx) * 5;

      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ── 12. TYPED HERO TEXT EFFECT ── */
(function initTypedEffect() {
  const roles = ['UI/UX Designer', 'Visual Designer', 'UX Researcher', 'Prototype Builder'];
  const targets = document.querySelectorAll('.hero-desc strong');
  if (targets.length < 2) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const target = targets[0]; // First strong tag

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 50 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  // Start after initial load
  setTimeout(type, 1200);
})();