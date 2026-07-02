document.addEventListener('DOMContentLoaded', () => {
  const loader = document.querySelector('.loader');
  if (loader) {
    window.setTimeout(() => loader.classList.add('hidden'), 900);
  }

  const cursor = document.querySelector('.cursor');
  if (cursor) {
    window.addEventListener('mousemove', (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    });

    document.querySelectorAll('a, button, input, textarea, select, .portfolio-card, .service-card').forEach((item) => {
      item.addEventListener('mouseenter', () => cursor.classList.add('active'));
      item.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }

  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('nav-open');
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  document.querySelectorAll('.nav-links a').forEach((link) => {
    if (link.getAttribute('href') === window.location.pathname.split('/').pop() || (window.location.pathname.endsWith('index.html') && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const value = Number(target.dataset.count || 0);
        const suffix = target.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.round(value / 55));
        const timer = window.setInterval(() => {
          current += step;
          if (current >= value) {
            current = value;
            window.clearInterval(timer);
          }
          target.textContent = `${current}${suffix}`;
        }, 30);
        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.7 });

  document.querySelectorAll('.count').forEach((item) => counterObserver.observe(item));

  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      cards.forEach((card) => {
        const matches = !filter || filter === 'all' || card.dataset.category === filter;
        card.style.display = matches ? 'block' : 'none';
      });
    });
  });

  const form = document.querySelector('[data-form]');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const message = document.querySelector('[data-form-message]');
      if (button) {
        button.textContent = 'Mensagem enviada';
        button.disabled = true;
      }
      if (message) {
        message.textContent = 'Obrigado! A sua proposta foi registada e entraremos em contacto dentro de 24 horas.';
      }
    });
  }

  const year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const particleCanvas = document.getElementById('particles');
  if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d');
    let width = particleCanvas.width = particleCanvas.offsetWidth;
    let height = particleCanvas.height = particleCanvas.offsetHeight;
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.dx;
        particle.y += particle.dy;
        if (particle.x < 0 || particle.x > width) particle.dx *= -1;
        if (particle.y < 0 || particle.y > height) particle.dy *= -1;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
      window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', () => {
      width = particleCanvas.width = particleCanvas.offsetWidth;
      height = particleCanvas.height = particleCanvas.offsetHeight;
    });
    draw();
  }

  // Theme toggle: create button, persist choice and apply on load
  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.documentElement.classList.toggle('light-theme', isLight);
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
  };

  // Create toggle button if header exists
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const existing = document.querySelector('.theme-toggle');
    if (!existing) {
      const btn = document.createElement('button');
      btn.className = 'theme-toggle';
      btn.type = 'button';
      btn.title = 'Alternar tema claro/escuro';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
      // insert before nav-toggle when present
      const navToggle = navbar.querySelector('.nav-toggle');
      if (navToggle && navToggle.parentNode) navToggle.parentNode.insertBefore(btn, navToggle.nextSibling);
      else navbar.appendChild(btn);

      btn.addEventListener('click', () => {
        const current = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        const next = current === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', next);
        applyTheme(next);
      });
    }

    // apply saved theme or system preference
    const saved = localStorage.getItem('theme');
    if (saved) applyTheme(saved);
    else {
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      applyTheme(prefersLight ? 'light' : 'dark');
    }
  }
});
