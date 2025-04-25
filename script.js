// Animação suave para navegação
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Adicionar efeito de destaque ao menu ativo
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Efeito de clique para botões
const buttons = document.querySelectorAll('.social-icon, .cv-button');

buttons.forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', function() {
        if (this.classList.contains('cv-button')) {
            this.style.transform = 'translateY(-5px)';
        } else {
            this.style.transform = 'translateY(-5px)';
        }
    });
    
    button.addEventListener('mouseleave', function() {
        if (this.classList.contains('cv-button')) {
            this.style.transform = 'translateY(0)';
        } else {
            this.style.transform = 'translateY(0)';
        }
    });
});

// Efeito de tooltip para botões sociais
const socialIcons = document.querySelectorAll('.social-icon');

socialIcons.forEach(icon => {
    // Criar tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    
    if (icon.classList.contains('github')) {
        tooltip.textContent = 'GitHub';
    } else if (icon.classList.contains('linkedin')) {
        tooltip.textContent = 'LinkedIn';
    }
    
    tooltip.style.position = 'absolute';
    tooltip.style.bottom = '-30px';
    tooltip.style.left = '50%';
    tooltip.style.transform = 'translateX(-50%)';
    tooltip.style.backgroundColor = '#333';
    tooltip.style.color = '#fff';
    tooltip.style.padding = '5px 10px';
    tooltip.style.borderRadius = '4px';
    tooltip.style.fontSize = '12px';
    tooltip.style.opacity = '0';
    tooltip.style.transition = 'opacity 0.3s ease';
    tooltip.style.pointerEvents = 'none';
    
    icon.style.position = 'relative';
    icon.appendChild(tooltip);
    
    icon.addEventListener('mouseenter', () => {
        tooltip.style.opacity = '1';
    });
    
    icon.addEventListener('mouseleave', () => {
        tooltip.style.opacity = '0';
    });
});

// Efeito de download para o botão CV
const cvButton = document.querySelector('.cv-button');

if (cvButton) {
    cvButton.addEventListener('click', function(e) {
        // Não prevenir o comportamento padrão para permitir o download real
        // Guardar o texto original para restaurar depois
        const originalText = this.innerHTML;
        
        // Mostrar animação de carregamento
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Baixando...';
        
        // Simular o tempo de download e mostrar feedback de sucesso
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Download CV';
            
            // Restaurar o texto original após alguns segundos
            setTimeout(() => {
                this.innerHTML = originalText;
            }, 2000);
        }, 1500);
    });
}

// Adicionar efeito de destaque para seção atual na navegação
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('nav ul li a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Adicionar efeito de parallax sutil para o fundo
window.addEventListener('scroll', function() {
    const scrollValue = window.scrollY;
    document.body.style.backgroundPositionY = scrollValue * 0.05 + 'px';
});

// Adicionar efeito de digitação para o texto de apresentação
document.addEventListener('DOMContentLoaded', function() {
    const bioText = document.querySelector('.profile-info .bio');
    const originalText = bioText.textContent;
    bioText.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            bioText.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Iniciar o efeito após um pequeno delay
    setTimeout(typeWriter, 1000);
});

// Adicionar som ao clicar nos botões
function createClickSound() {
    const audio = new Audio();
    audio.src = 'https://assets.mixkit.co/sfx/preview/mixkit-light-button-click-1113.mp3';
    audio.volume = 0.2;
    return audio;
}

const clickSound = createClickSound();

document.querySelectorAll('.social-icon, .cv-button').forEach(button => {
    button.addEventListener('click', () => {
        clickSound.currentTime = 0;
        clickSound.play();
    });
});

// Animação de entrada para a seção Sobre
const observerSobre = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s forwards ease';
            observerSobre.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.addEventListener('DOMContentLoaded', () => {
    // Animar elementos da seção Sobre
    const sobreElements = document.querySelectorAll('.sobre-header, .sobre-text .bio, .skills-container');
    sobreElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.2}s`;
        observerSobre.observe(el);
    });
    
    // Adicionar efeito de destaque nas skills ao passar o mouse
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            skillTags.forEach(otherTag => {
                if (otherTag !== tag) {
                    otherTag.style.opacity = '0.6';
                }
            });
        });
        
        tag.addEventListener('mouseleave', () => {
            skillTags.forEach(otherTag => {
                otherTag.style.opacity = '1';
            });
        });
        
        // Adicionar efeito de clique
        tag.addEventListener('click', (event) => {
            // Criar efeito de onda
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.background = 'rgba(255, 255, 255, 0.4)';
            ripple.style.pointerEvents = 'none';
            
            // Posicionar o efeito onde o usuário clicou
            tag.appendChild(ripple);
            
            const rect = tag.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${event.clientX - rect.left - size/2}px`;
            ripple.style.top = `${event.clientY - rect.top - size/2}px`;
            
            // Animar o efeito
            ripple.style.animation = 'ripple 0.6s linear';
            
            // Remover o efeito após a animação
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});


// Melhorias na seção de projetos
document.addEventListener('DOMContentLoaded', function() {
    // Animação de entrada para os cards de projeto
    function animateProjetoCards() {
        const cards = document.querySelectorAll('.projeto-card');
        
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }
    
    // Filtro de projetos
    function setupProjectFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.projeto-card');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Atualizar botão ativo
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                projectCards.forEach(card => {
                    // Reset animation
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    
                    if (filterValue === 'todos') {
                        card.style.display = 'flex';
                        card.style.animation = 'fadeInUp 0.6s forwards ease';
                    } else {
                        const categories = card.getAttribute('data-category').split(' ');
                        
                        if (categories.includes(filterValue)) {
                            card.style.display = 'flex';
                            card.style.animation = 'fadeInUp 0.6s forwards ease';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
                
                // Reordenar os delays de animação
                const visibleCards = document.querySelectorAll('.projeto-card[style*="display: flex"]');
                visibleCards.forEach((card, index) => {
                    card.style.animationDelay = `${index * 0.1}s`;
                });
            });
        });
    }
    
    // Efeito de hover nos cards
    function setupCardHoverEffects() {
        const cards = document.querySelectorAll('.projeto-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                // Adicionar classe de destaque
                this.classList.add('highlight');
                
                // Reduzir opacidade dos outros cards
                cards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.style.opacity = '0.6';
                        otherCard.style.transform = 'scale(0.98)';
                    }
                });
            });
            
            card.addEventListener('mouseleave', function() {
                // Remover classe de destaque
                this.classList.remove('highlight');
                
                // Restaurar opacidade de todos os cards
                cards.forEach(otherCard => {
                    otherCard.style.opacity = '1';
                    otherCard.style.transform = '';
                });
            });
        });
    }
    
    // Efeito de clique nos links de projeto
    function setupProjectLinks() {
        const projectLinks = document.querySelectorAll('.projeto-link');
        
        projectLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Criar efeito de onda
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.transform = 'scale(0)';
                ripple.style.background = 'rgba(255, 255, 255, 0.4)';
                ripple.style.pointerEvents = 'none';
                
                // Posicionar o efeito onde o usuário clicou
                this.appendChild(ripple);
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height) * 2;
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${e.clientX - rect.left - size/2}px`;
                ripple.style.top = `${e.clientY - rect.top - size/2}px`;
                
                // Animar o efeito
                ripple.style.animation = 'ripple 0.6s linear';
                
                // Remover o efeito após a animação
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
    
    // Animação para o botão "Ver mais"
    function setupVerMaisButton() {
        const verMaisBtn = document.querySelector('.ver-mais-btn');
        
        if (verMaisBtn) {
            verMaisBtn.addEventListener('mouseenter', function() {
                const arrow = this.querySelector('i');
                if (arrow) arrow.style.transform = 'translateX(5px)';
            });
            
            verMaisBtn.addEventListener('mouseleave', function() {
                const arrow = this.querySelector('i');
                if (arrow) arrow.style.transform = 'translateX(0)';
            });
        }
    }
    
    // Inicializar todas as funcionalidades
    function initProjectsSection() {
        animateProjetoCards();
        setupProjectFilters();
        setupCardHoverEffects();
        setupProjectLinks();
        setupVerMaisButton();
        
        // Adicionar observador de interseção para animações ao rolar
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll('.projeto-card').forEach(card => {
            observer.observe(card);
        });
    }
    
    // Iniciar a seção de projetos
    initProjectsSection();
});

// Funções para a seção de Projetos Power BI
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar os cards de projetos Power BI
    initPowerBIProjectsSection();
    
    function initPowerBIProjectsSection() {
        // Observador para animação de entrada dos cards
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });
        
        // Observar todos os cards de projeto
        document.querySelectorAll('#powerbi-projects .project-card').forEach(card => {
            observer.observe(card);
        });
        
        // Adicionar efeitos de hover nos cards
        setupPowerBICardHoverEffects();
        
        // Efeito de clique nos links de projeto
        setupPowerBIProjectLinks();
    }
    
    function setupPowerBICardHoverEffects() {
        const cards = document.querySelectorAll('#powerbi-projects .project-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                // Destacar o card atual e diminuir a opacidade dos outros
                cards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.style.opacity = '0.7';
                        otherCard.style.transform = 'scale(0.98)';
                    }
                });
            });
            
            card.addEventListener('mouseleave', function() {
                // Restaurar todos os cards
                cards.forEach(otherCard => {
                    otherCard.style.opacity = '';
                    otherCard.style.transform = '';
                });
            });
        });
    }
    
    function setupPowerBIProjectLinks() {
        const projectLinks = document.querySelectorAll('#powerbi-projects .project-link');
        
        projectLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Criar efeito de ripple ao clicar
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.transform = 'scale(0)';
                ripple.style.background = 'rgba(255, 255, 255, 0.4)';
                ripple.style.pointerEvents = 'none';
                
                // Posicionar o efeito
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height) * 2;
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${e.clientX - rect.left - size/2}px`;
                ripple.style.top = `${e.clientY - rect.top - size/2}px`;
                
                // Animar e remover após a animação
                ripple.style.animation = 'ripple 0.6s linear';
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
    
    // Botão "Ver mais projetos de Power BI"
    const verMaisBtnPowerBI = document.querySelector('#powerbi-projects .cv-button');
    
    if (verMaisBtnPowerBI) {
        verMaisBtnPowerBI.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        verMaisBtnPowerBI.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    }
});

// Adicionar keyframe para efeito de ripple se não existir
if (!document.querySelector('style#ripple-animation')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation';
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}
