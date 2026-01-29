const imageList = [
  'images-we-do/1690290796_original.jpg',
  'images-we-do/1Floral-Backdrop.jpg',
  'images-we-do/28ddfe3b586004.jpg',
  'images-we-do/44908410.webp',
  'images-we-do/789345a1896d8cead73ccd677a85f15b.jpg',
  'images-we-do/81MJxwcJUxL._AC_UF1000,1000_QL80_.jpg',
  'images-we-do/81cEaXnJYQL.jpg',
  'images-we-do/88782363-e291-48a4-b499-cf32975ec9f4.webp',
  'images-we-do/Red-&-White-Roses-Basket.webp',
  'images-we-do/SKU-01.webp',
  'images-we-do/Wedding-Car-Rental-4.jpg',
  'images-we-do/WhatsAppImage2025-01-20at17.08.12_dd700164.webp',
  'images-we-do/image16-1.png',
  'images-we-do/images-1.jpg',
  'images-we-do/images-2.jpg',
  'images-we-do/images-3.jpg',
  'images-we-do/images-4.jpg',
  'images-we-do/photo-1521543832500-49e69fb2bea2.jpg',
  'images-we-do/simple_wedding_stage_deocration_05_925b438371.webp',
  'images-we-do/th_null-wedding-package-1.jpg',
  'images-we-do/new-product.jpg',
  'images-we-do/outdoor-birthday-decoration.jpg',
  'images-we-do/Customised_Chocolate_Bouquet.webp',
  'images-we-do/images.jpg'
];

const categories = ['Wedding', 'Party', 'Corporate', 'Floral', 'Lighting', 'Stage'];

function populateGallery() {
  const grid = document.querySelector('#gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';
  imageList.forEach((src, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'gallery-item reveal';
    const img = document.createElement('img');
    img.src = src;
    img.loading = 'lazy';
    img.alt = 'Blooming event decor photo';
    img.addEventListener('error', () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = 'true';
      const svg = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 800'><defs><linearGradient id='g' x1='0%' x2='100%' y1='0%' y2='100%'><stop stop-color='#e38ce8' offset='0%'/><stop stop-color='#b880ff' offset='50%'/><stop stop-color='#0b0614' offset='100%'/></linearGradient></defs><rect width='600' height='800' fill='url(#g)'/><text x='50%' y='55%' fill='white' font-size='42' font-family='Manrope, sans-serif' text-anchor='middle'>BLOOMING</text></svg>`);
      img.src = `data:image/svg+xml,${svg}`;
    }, { once: true });
    const overlay = document.createElement('span');
    overlay.textContent = categories[idx % categories.length];
    wrap.append(img, overlay);
    wrap.addEventListener('click', () => openLightbox(src));
    grid.appendChild(wrap);
  });
}

let lightbox;
function openLightbox(src) {
  lightbox = lightbox || document.querySelector('.lightbox');
  const lbImg = lightbox?.querySelector('img');
  if (!lightbox || !lbImg) return;
  lbImg.src = src;
  lightbox.classList.add('active');
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('active');
}

function activateVideoBlocks() {
  document.querySelectorAll('.video-block, .video-wide').forEach(block => {
    const video = block.querySelector('video');
    const overlay = block.querySelector('.video-overlay');
    if (!video) return;
    video.muted = true;

    const playVideo = () => {
      video.play();
      block.classList.add('playing');
    };

    const pauseVideo = () => {
      video.pause();
      video.currentTime = 0;
      block.classList.remove('playing');
    };

    block.addEventListener('mouseenter', playVideo);
    block.addEventListener('mouseleave', pauseVideo);

    block.addEventListener('click', () => {
      if (video.paused) playVideo(); else pauseVideo();
    });

    block.addEventListener('touchstart', () => {
      if (video.paused) playVideo(); else pauseVideo();
    }, { passive: true });

    if (overlay) overlay.addEventListener('click', playVideo);
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.18 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function setActiveNav() {
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (href === 'index.html' && path === '')) {
      link.classList.add('active');
    }
  });
}

function buildHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;
  const slides = imageList.slice(0, 5);
  slides.forEach((src, i) => {
    const div = document.createElement('div');
    div.className = 'hero-slide';
    div.style.backgroundImage = `linear-gradient(180deg, rgba(11,6,20,0.35), rgba(11,6,20,0.85)), url(${src})`;
    if (i === 0) div.classList.add('active');
    slider.appendChild(div);
  });

  let current = 0;
  setInterval(() => {
    const nodes = slider.querySelectorAll('.hero-slide');
    if (!nodes.length) return;
    nodes.forEach((n, i) => n.classList.toggle('active', i === current));
    current = (current + 1) % nodes.length;
  }, 3800);
}

function attachLightboxClose() {
  const lb = document.querySelector('.lightbox');
  if (!lb) return;
  lb.addEventListener('click', (e) => {
    if (e.target.classList.contains('lightbox') || e.target.classList.contains('close-btn')) {
      closeLightbox();
    }
  });
}

function handleContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const statusEl = form.querySelector('.form-status');
  const submitBtn = form.querySelector('#contact-submit');
  const endpoint = 'https://formsubmit.co/ajax/blossomingdreams11@gmail.com';

  const showStatus = (message, tone = 'info') => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.dataset.tone = tone;
  };

  const setLoading = (loading) => {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.dataset.loading = loading ? 'true' : 'false';
    submitBtn.textContent = loading ? 'Sending…' : 'Send Message';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name')?.toString().trim(),
      phone: formData.get('phone')?.toString().trim(),
      message: formData.get('message')?.toString().trim(),
      _subject: formData.get('_subject'),
      _captcha: formData.get('_captcha')
    };

    if (!payload.name || !payload.phone || !payload.message) {
      showStatus('Please fill in all fields.', 'warn');
      return;
    }

    setLoading(true);
    showStatus('Sending your note…', 'info');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Network response was not ok');

      showStatus('Thanks! We received your message and will call back shortly.', 'success');
      form.reset();
    } catch (err) {
      console.error('Form submit failed', err);
      showStatus('Could not send right now. Please try again or email us directly.', 'error');
      // Fallback: open mail client with prefilled body
      const mailto = new URL(`mailto:blossomingdreams11@gmail.com`);
      mailto.searchParams.set('subject', 'BLOOMING enquiry');
      mailto.searchParams.set('body', `Name: ${payload.name}\nPhone: ${payload.phone}\nMessage: ${payload.message}`);
      window.location.href = mailto.toString();
    } finally {
      setLoading(false);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  populateGallery();
  activateVideoBlocks();
  revealOnScroll();
  buildHeroSlider();
  attachLightboxClose();
  handleContactForm();
});
