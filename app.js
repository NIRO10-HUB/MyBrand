/* ============================================
   MyBrand — app.js
   Full interactive JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ========== THEME ========== */
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Auto-detect system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = localStorage.getItem('mb-theme');

  function applyTheme(theme) {
    if (theme === 'light') {
      html.setAttribute('data-theme', 'light');
    } else {
      html.removeAttribute('data-theme');
    }
    localStorage.setItem('mb-theme', theme);
  }

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    applyTheme(prefersDark.matches ? 'dark' : 'light');
  }

  prefersDark.addEventListener('change', (e) => {
    if (!localStorage.getItem('mb-theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
  });

  /* ========== PRELOADER ========== */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hide');
      startCounters();
    }, 1000);
  });

  /* ========== NAVBAR ========== */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.boxShadow = '0 4px 32px rgba(0,0,0,0.25)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    // Back to top
    backTop.classList.toggle('show', window.scrollY > 400);
  });

  // Mobile menu
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navLinkItems.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkItems.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => observer.observe(s));

  /* ========== BACK TO TOP ========== */
  const backTop = document.getElementById('backTop');
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ========== COUNTER ANIMATION ========== */
  function startCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.target);
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString('ar-SA');
        if (current >= target) clearInterval(timer);
      }, 25);
    });
  }

  /* ========== FEATURE CARDS ANIMATION ========== */
  const featureCards = document.querySelectorAll('.feature-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  featureCards.forEach(card => cardObserver.observe(card));

  /* ========== HERO SHIRT COLOR PICKER ========== */
  const cpBtns = document.querySelectorAll('.cp-btn');
  const shirtPath = document.querySelector('.shirt-svg path');
  
  cpBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cpBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const color = btn.dataset.color;
      document.documentElement.style.setProperty('--shirt-color', color);
      if (shirtPath) shirtPath.setAttribute('fill', color);
      updateCanvas();
    });
  });

  /* ========== GALLERY ========== */
  const galleryData = [
    { emoji: '👕', name: 'Urban Classic', type: 'tshirt', color: '#6C63FF', bg: 'rgba(108,99,255,0.15)' },
    { emoji: '🧥', name: 'Street Hoodie', type: 'hoodie', color: '#FF6B6B', bg: 'rgba(255,107,107,0.15)' },
    { emoji: '👕', name: 'Minimal White', type: 'tshirt', color: '#FFFFFF', bg: 'rgba(200,200,200,0.15)' },
    { emoji: '🧢', name: 'Cap Pro', type: 'cap', color: '#FFD93D', bg: 'rgba(255,217,61,0.15)' },
    { emoji: '👔', name: 'Business Polo', type: 'polo', color: '#43E97B', bg: 'rgba(67,233,123,0.15)' },
    { emoji: '🧥', name: 'Dark Hoodie', type: 'hoodie', color: '#0A0A0A', bg: 'rgba(50,50,80,0.3)' },
    { emoji: '👕', name: 'Retro Vibe', type: 'tshirt', color: '#FF9800', bg: 'rgba(255,152,0,0.15)' },
    { emoji: '👕', name: 'Ocean Blue', type: 'tshirt', color: '#2196F3', bg: 'rgba(33,150,243,0.15)' },
  ];

  const galleryGrid = document.getElementById('galleryGrid');
  const gfBtns = document.querySelectorAll('.gf-btn');

  function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    galleryData.forEach((item, i) => {
      if (filter !== 'all' && item.type !== filter) return;
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.dataset.type = item.type;
      div.style.animationDelay = (i * 60) + 'ms';
      div.innerHTML = `
        <div class="gallery-thumb" style="background:${item.bg}">
          <span style="filter:drop-shadow(0 4px 12px ${item.color}88)">${item.emoji}</span>
        </div>
        <div class="gallery-info">
          <h4>${item.name}</h4>
          <span>${typeLabel(item.type)}</span>
        </div>
      `;
      div.addEventListener('click', () => {
        showNotification(`تم اختيار تصميم "${item.name}" 🎨`);
      });
      galleryGrid.appendChild(div);
      setTimeout(() => div.style.opacity = '1', i * 60);
    });
  }

  function typeLabel(t) {
    return { tshirt: 'تيشرت', hoodie: 'هودي', polo: 'بولو', cap: 'قبعة' }[t] || t;
  }

  renderGallery();

  gfBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      gfBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  /* ========== NOTIFICATION ========== */
  function showNotification(msg) {
    let notif = document.getElementById('notif');
    if (!notif) {
      notif = document.createElement('div');
      notif.id = 'notif';
      notif.style.cssText = `
        position:fixed; bottom:90px; right:28px; z-index:9999;
        background:var(--surface); border:1px solid var(--border);
        border-radius:14px; padding:14px 20px; font-size:0.9rem; font-weight:600;
        box-shadow:0 8px 32px rgba(0,0,0,0.25);
        transform:translateY(20px); opacity:0; transition:all 0.3s;
        max-width:280px;
      `;
      document.body.appendChild(notif);
    }
    notif.textContent = msg;
    setTimeout(() => { notif.style.opacity = '1'; notif.style.transform = 'translateY(0)'; }, 10);
    setTimeout(() => { notif.style.opacity = '0'; notif.style.transform = 'translateY(20px)'; }, 3000);
  }

  /* ========== DESIGNER APP ========== */
  let designState = {
    type: 'tshirt',
    color: '#6C63FF',
    text: 'MyBrand',
    textColor: '#FFFFFF',
    font: 'Cairo',
    rotation: 0,
    view: 'front',
  };

  const canvas = document.getElementById('previewCanvas');
  const ctx = canvas.getContext('2d');

  function drawGarment() {
    const { color, text, textColor, font, rotation } = designState;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rotation * Math.PI / 180);

    // Shadow
    ctx.shadowColor = color + '66';
    ctx.shadowBlur = 40;

    // Draw shape based on type
    const shapes = {
      tshirt: drawTshirt,
      hoodie: drawHoodie,
      polo: drawPolo,
      cap: drawCap,
    };
    (shapes[designState.type] || drawTshirt)(ctx, color);

    ctx.shadowBlur = 0;

    // Text
    if (text) {
      ctx.fillStyle = textColor;
      ctx.font = `bold 28px '${font}', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // Text position depends on type
      const textY = designState.type === 'cap' ? 20 : 30;
      ctx.fillText(text.slice(0, 15), 0, textY);
    }

    ctx.restore();
  }

  function drawTshirt(ctx, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    // Body
    ctx.rect(-90, -60, 180, 175);
    ctx.fill();
    // Left sleeve
    ctx.beginPath();
    ctx.moveTo(-90, -60);
    ctx.lineTo(-150, -20);
    ctx.lineTo(-120, 20);
    ctx.lineTo(-90, 5);
    ctx.closePath();
    ctx.fill();
    // Right sleeve
    ctx.beginPath();
    ctx.moveTo(90, -60);
    ctx.lineTo(150, -20);
    ctx.lineTo(120, 20);
    ctx.lineTo(90, 5);
    ctx.closePath();
    ctx.fill();
    // Collar
    ctx.fillStyle = shadeColor(color, -20);
    ctx.beginPath();
    ctx.arc(0, -60, 30, 0, Math.PI, false);
    ctx.fill();
  }

  function drawHoodie(ctx, color) {
    ctx.fillStyle = color;
    // Body
    ctx.beginPath();
    ctx.roundRect(-95, -55, 190, 195, 10);
    ctx.fill();
    // Sleeves
    ctx.beginPath();
    ctx.rect(-165, -55, 75, 150);
    ctx.fill();
    ctx.beginPath();
    ctx.rect(90, -55, 75, 150);
    ctx.fill();
    // Hood
    ctx.fillStyle = shadeColor(color, -15);
    ctx.beginPath();
    ctx.arc(0, -55, 55, Math.PI, 0, false);
    ctx.fill();
    // Kangaroo pocket
    ctx.fillStyle = shadeColor(color, -25);
    ctx.beginPath();
    ctx.roundRect(-45, 50, 90, 50, 8);
    ctx.fill();
  }

  function drawPolo(ctx, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.rect(-85, -50, 170, 175);
    ctx.fill();
    // Short sleeves
    ctx.beginPath();
    ctx.rect(-130, -50, 50, 70);
    ctx.fill();
    ctx.beginPath();
    ctx.rect(80, -50, 50, 70);
    ctx.fill();
    // Collar
    ctx.fillStyle = shadeColor(color, -30);
    ctx.beginPath();
    ctx.moveTo(-25, -50);
    ctx.lineTo(25, -50);
    ctx.lineTo(15, 20);
    ctx.lineTo(-15, 20);
    ctx.closePath();
    ctx.fill();
    // Buttons
    ctx.fillStyle = shadeColor(color, 30);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(0, -20 + i * 20, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCap(ctx, color) {
    // Brim
    ctx.fillStyle = shadeColor(color, -20);
    ctx.beginPath();
    ctx.ellipse(20, 60, 130, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    // Main cap body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, 120, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();
    // Button on top
    ctx.fillStyle = shadeColor(color, -30);
    ctx.beginPath();
    ctx.arc(0, -118, 12, 0, Math.PI * 2);
    ctx.fill();
    // Seam line
    ctx.strokeStyle = shadeColor(color, -20);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-60, -40);
    ctx.quadraticCurveTo(0, 30, 60, -40);
    ctx.stroke();
  }

  function shadeColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + percent));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + percent));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + percent));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }

  function updateCanvas() { drawGarment(); }

  // Clothes type
  document.querySelectorAll('.cloth-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cloth-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      designState.type = btn.dataset.type;
      updateCanvas();
    });
  });

  // Full color grid
  document.querySelectorAll('.fc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fc-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      designState.color = btn.dataset.c;
      document.getElementById('customColor').value = btn.dataset.c;
      updateCanvas();
    });
  });

  // Custom color
  document.getElementById('customColor').addEventListener('input', (e) => {
    designState.color = e.target.value;
    document.querySelectorAll('.fc-btn').forEach(b => b.classList.remove('active'));
    updateCanvas();
  });

  // Brand text
  document.getElementById('brandText').addEventListener('input', (e) => {
    designState.text = e.target.value;
    updateCanvas();
  });

  // Font style
  document.getElementById('fontStyle').addEventListener('change', (e) => {
    designState.font = e.target.value;
    updateCanvas();
  });

  // Text color
  document.querySelectorAll('.tc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tc-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      designState.textColor = btn.dataset.tc;
      updateCanvas();
    });
  });

  // View controls
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.view;
      designState.rotation = view === 'front' ? 0 : view === 'back' ? 180 : view === 'left' ? -15 : 15;
      updateCanvas();
    });
  });

  // Drag to rotate
  let isDragging = false, lastX = 0;
  const garmentPreview = document.getElementById('garmentPreview');

  garmentPreview.addEventListener('mousedown', (e) => { isDragging = true; lastX = e.clientX; });
  garmentPreview.addEventListener('touchstart', (e) => { isDragging = true; lastX = e.touches[0].clientX; });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const delta = e.clientX - lastX;
    designState.rotation += delta * 0.5;
    lastX = e.clientX;
    updateCanvas();
  });
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const delta = e.touches[0].clientX - lastX;
    designState.rotation += delta * 0.5;
    lastX = e.touches[0].clientX;
    updateCanvas();
  });
  window.addEventListener('mouseup', () => isDragging = false);
  window.addEventListener('touchend', () => isDragging = false);

  // Export PNG
  document.getElementById('exportBtn').addEventListener('click', () => {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = 800;
    exportCanvas.height = 900;
    const ectx = exportCanvas.getContext('2d');
    ectx.scale(2, 2);
    ectx.clearRect(0, 0, 400, 450);
    ectx.drawImage(canvas, 0, 0);
    const link = document.createElement('a');
    link.download = `MyBrand-${designState.type}-${Date.now()}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    showNotification('✅ تم تصدير التصميم بنجاح!');
  });

  // Init canvas
  updateCanvas();

  /* ========== CONTACT FORM ========== */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type=submit]');
    btn.textContent = 'جارٍ الإرسال…';
    btn.disabled = true;
    setTimeout(() => {
      formSuccess.classList.add('show');
      contactForm.reset();
      btn.textContent = 'إرسال الرسالة ✉️';
      btn.disabled = false;
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1500);
  });

  /* ========== SMOOTH SCROLL ========== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('%cMyBrand 🎨', 'font-size:24px; font-weight:bold; color:#7c6fff;');
  console.log('%cFree 3D Clothing Designer — Built with ❤️', 'color:#ff6bbb;');
});
