/**
 * Mobile Menu Controller
 * Portfólio Lucas Fonseca - Engenheiro de Dados
 */

class MobileMenu {
  constructor() {
    this.menuToggle = null;
    this.menu = null;
    this.overlay = null;
    this.closeBtn = null;
    this.menuLinks = [];
    this.isOpen = false;
    
    this.init();
  }
  
  init() {
    this.createMenuElements();
    this.attachEventListeners();
  }
  
  createMenuElements() {
    const headerNav = document.querySelector('header nav');
    if (!headerNav) return;
    
    this.menuToggle = document.createElement('button');
    this.menuToggle.className = 'mobile-menu-toggle';
    this.menuToggle.setAttribute('aria-label', 'Menu de navegação');
    this.menuToggle.setAttribute('aria-expanded', 'false');
    this.menuToggle.innerHTML = `
      <div class="hamburger">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </div>
    `;
    document.body.appendChild(this.menuToggle);
    
    this.overlay = document.createElement('div');
    this.overlay.className = 'mobile-menu-overlay';
    document.body.appendChild(this.overlay);
    
    this.menu = document.createElement('div');
    this.menu.className = 'mobile-menu';
    this.menu.setAttribute('role', 'navigation');
    this.menu.setAttribute('aria-label', 'Menu principal mobile');
    
    this.closeBtn = document.createElement('button');
    this.closeBtn.className = 'mobile-menu-close';
    this.closeBtn.setAttribute('aria-label', 'Fechar menu');
    this.closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    
    const nav = document.createElement('nav');
    nav.className = 'mobile-menu-nav';
    
    const links = headerNav.querySelectorAll('a');
    links.forEach(link => {
      const mobileLink = link.cloneNode(true);
      nav.appendChild(mobileLink);
      this.menuLinks.push(mobileLink);
    });
    
    this.menu.appendChild(this.closeBtn);
    this.menu.appendChild(nav);
    document.body.appendChild(this.menu);
  }
  
  attachEventListeners() {
    if (!this.menuToggle || !this.menu) return;
    
    this.menuToggle.addEventListener('click', () => this.toggleMenu());
    this.closeBtn.addEventListener('click', () => this.closeMenu());
    this.overlay.addEventListener('click', () => this.closeMenu());
    
    this.menuLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeMenu();
      }
    });
    
    this.menu.addEventListener('keydown', (e) => this.handleTabKey(e));
  }
  
  toggleMenu() {
    if (this.isOpen) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }
  
  openMenu() {
    this.isOpen = true;
    this.menu.classList.add('active');
    this.overlay.classList.add('active');
    document.body.classList.add('mobile-menu-open');
    this.menuToggle.setAttribute('aria-expanded', 'true');
    
    setTimeout(() => {
      this.closeBtn.focus();
    }, 100);
  }
  
  closeMenu() {
    this.isOpen = false;
    this.menu.classList.remove('active');
    this.overlay.classList.remove('active');
    document.body.classList.remove('mobile-menu-open');
    this.menuToggle.setAttribute('aria-expanded', 'false');
    
    this.menuToggle.focus();
  }
  
  handleTabKey(e) {
    if (e.key !== 'Tab') return;
    
    const focusableElements = this.menu.querySelectorAll(
      'button, a, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new MobileMenu();
  });
} else {
  new MobileMenu();
}
