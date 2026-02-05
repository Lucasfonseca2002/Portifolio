// Função genérica para criar efeito ripple
function createRippleEffect(element, event) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'scale(0)';
    ripple.style.background = 'rgba(255, 255, 255, 0.4)';
    ripple.style.pointerEvents = 'none';

    element.style.position = 'relative';
    element.appendChild(ripple);

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size/2}px`;
    ripple.style.top = `${event.clientY - rect.top - size/2}px`;

    ripple.style.animation = 'ripple 0.6s linear';

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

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





// Melhorias na seção de projetos
function initProjectsSection() {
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
    
    // Efeito de hover nos cards (genérico)
    function setupCardHoverEffects(selector = '.projeto-card') {
        const cards = document.querySelectorAll(selector);

        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.classList.add('highlight');

                cards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.style.opacity = '0.6';
                        otherCard.style.transform = 'scale(0.98)';
                    }
                });
            });

            card.addEventListener('mouseleave', function() {
                this.classList.remove('highlight');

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
                createRippleEffect(this, e);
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
    
    // Animação de entrada para os cards de projeto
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

// Funções para a seção de Projetos Power BI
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
    document.querySelectorAll('#powerbi-projects .projeto-card').forEach(card => {
        observer.observe(card);
    });

    // Adicionar efeitos de hover nos cards (usando função genérica)
    setupCardHoverEffects('#powerbi-projects .projeto-card');

    // Efeito de clique nos links de projeto
    setupPowerBIProjectLinks();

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
}

function setupPowerBIProjectLinks() {
    const projectLinks = document.querySelectorAll('#powerbi-projects .projeto-link');

    projectLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            createRippleEffect(this, e);
        });
    });
}

// Animação de entrada para a seção Sobre
const observerSobre = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s forwards ease';
            observerSobre.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// Efeito de digitação para o texto de apresentação
function initTypewriterEffect() {
    const bioText = document.querySelector('.profile-info .bio');
    if (bioText) {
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

        setTimeout(typeWriter, 1000);
    }
}

// Inicializar elementos da seção Sobre
function initSobreSection() {
    const sobreElements = document.querySelectorAll('.sobre-header, .sobre-text .bio, .skills-container');
    sobreElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.2}s`;
        observerSobre.observe(el);
    });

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

        tag.addEventListener('click', (event) => {
            createRippleEffect(tag, event);
        });
    });
}

// Funções para a seção de Certificados
function initCertificadosSection() {
    // Observador para animação de entrada dos cards
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.1 });

    // Observar todos os cards de certificado
    document.querySelectorAll('.certificado-card').forEach(card => {
        observer.observe(card);
    });

    // Adicionar efeitos de hover nos cards
    setupCertificadoCardHoverEffects();

    // Efeito de clique nos botões de certificado
    setupCertificadoButtons();
}

function setupCertificadoCardHoverEffects() {
    const cards = document.querySelectorAll('.certificado-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('highlight');

            cards.forEach(otherCard => {
                if (otherCard !== card && otherCard.closest('.certificados-grid') === card.closest('.certificados-grid')) {
                    otherCard.style.opacity = '0.6';
                    otherCard.style.transform = 'scale(0.98)';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            this.classList.remove('highlight');

            cards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = '';
            });
        });
    });
}

function setupCertificadoButtons() {
    const certificadoBtns = document.querySelectorAll('.certificado-btn');

    certificadoBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            createRippleEffect(this, e);
        });

        btn.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });

        btn.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
}

// Funções para Modal de PDF
function openPdfModal(pdfUrl, title) {
    const modal = document.getElementById('pdfModal');
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfModalTitle = document.getElementById('pdfModalTitle');
    const pdfDownloadBtn = document.getElementById('pdfDownloadBtn');

    // Definir o título
    pdfModalTitle.textContent = title || 'Certificado';

    // Definir a URL do PDF no iframe
    pdfViewer.src = pdfUrl;

    // Definir o link de download
    pdfDownloadBtn.href = pdfUrl;
    pdfDownloadBtn.download = title ? title.replace(/\s+/g, '_') + '.pdf' : 'certificado.pdf';

    // Mostrar o modal
    modal.classList.add('active');

    // Prevenir scroll do body
    document.body.style.overflow = 'hidden';
}

function closePdfModal() {
    const modal = document.getElementById('pdfModal');
    const pdfViewer = document.getElementById('pdfViewer');

    // Limpar o src do iframe
    pdfViewer.src = '';

    // Esconder o modal
    modal.classList.remove('active');
    modal.classList.remove('fullscreen');

    // Restaurar scroll do body
    document.body.style.overflow = '';
}

function togglePdfFullscreen() {
    const modal = document.getElementById('pdfModal');
    const fullscreenBtn = document.getElementById('pdfFullscreenBtn');
    const icon = fullscreenBtn.querySelector('i');

    modal.classList.toggle('fullscreen');

    // Trocar ícone
    if (modal.classList.contains('fullscreen')) {
        icon.classList.remove('fa-expand');
        icon.classList.add('fa-compress');
    } else {
        icon.classList.remove('fa-compress');
        icon.classList.add('fa-expand');
    }
}

// Fechar modal ao clicar fora do conteúdo
document.addEventListener('click', function(e) {
    const modal = document.getElementById('pdfModal');
    if (e.target === modal) {
        closePdfModal();
    }
});

// Fechar modal com tecla ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePdfModal();
    }
});

// DOMContentLoaded consolidado - Inicialização principal
document.addEventListener('DOMContentLoaded', function() {
    // initTypewriterEffect(); // Comentado para otimização de performance
    initSobreSection();
    initCertificadosSection();
    initProjectsSection();
    initPowerBIProjectsSection();

    // Event listener para o botão fullscreen
    const fullscreenBtn = document.getElementById('pdfFullscreenBtn');
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', togglePdfFullscreen);
    }
});
