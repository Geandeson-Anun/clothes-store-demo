document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. EFEITO DE SCROLL NA NAVBAR
  // ==========================================
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(61, 16, 26, 0.95)';
      navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
      navbar.style.background = 'rgba(88, 24, 37, 0.85)';
      navbar.style.boxShadow = 'none';
    }
  });
// ==========================================
  // MENU HAMBÚRGUER MOBILE
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      
      // Alterna o ícone entre as três barras (hambúrguer) e o 'X' de fechar
      if (menuIcon) {
        if (navLinks.classList.contains('active')) {
          menuIcon.classList.remove('fa-bars');
          menuIcon.classList.add('fa-xmark');
        } else {
          menuIcon.classList.remove('fa-xmark');
          menuIcon.classList.add('fa-bars');
        }
      }
    });

    // Fecha a gaveta do menu automaticamente ao clicar em qualquer item
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (menuIcon) {
          menuIcon.classList.remove('fa-xmark');
          menuIcon.classList.add('fa-bars');
        }
      });
    });
  }

  // ==========================================
  // 2. ROLAGEM SUAVE COM OFFSET DA NAVBAR
  // ==========================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Desconta a altura da navbar para não cobrir o título
        const navHeight = navbar.offsetHeight + 24;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // 3. EFEITO SANFONA NO FAQ (FECHA OUTROS AO ABRIR UM)
  // ==========================================
  const faqItems = document.querySelectorAll('#faq details');

  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.removeAttribute('open');
          }
        });
      }
    });
  });

  // ==========================================
  // 4. ANIMAÇÃO DE ENTRADA AO ROLAR (INTERSECTION OBSERVER)
  // ==========================================
  // Seletores sincronizados com o HTML atualizado
  const animatedElements = document.querySelectorAll(
    '.vip-card, .insta-card-featured, .insta-card-side, .location-wrapper'
  );

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  animatedElements.forEach(el => observer.observe(el));
});