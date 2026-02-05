# 🟡 FASE 2: Melhorias Visuais e UX

**Duração estimada**: 2-3 semanas
**Prioridade**: ALTA
**Pré-requisito**: Fase 1 completa
**Objetivo**: Criar experiência visual moderna e profissional

---

## ⚠️ IMPORTANTE: TRABALHE EM ARQUIVOS CLONES

Estrutura para esta fase:
```
melhorias/fase-2/
├── sections/
│   ├── hero-v2.html           ← Seção hero melhorada
│   ├── skills-v2.html         ← Seção skills melhorada
│   ├── projects-v2.html       ← Seção projetos melhorada
│   └── modal-project.html     ← Modal de projeto
├── css/
│   ├── animations.css         ← Sistema de animações
│   ├── hero-enhanced.css      ← Estilos hero
│   ├── skills-enhanced.css    ← Estilos skills
│   ├── projects-enhanced.css  ← Estilos projetos
│   ├── modal.css              ← Estilos modal
│   └── themes.css             ← Tema claro/escuro
└── js/
    ├── animations.js          ← Lógica de animações
    ├── hero-effects.js        ← Efeitos do hero
    ├── skills-interactive.js  ← Interatividade skills
    ├── projects-filter.js     ← Filtro de projetos
    ├── project-modal.js       ← Modal de projeto
    └── theme-switcher.js      ← Alternador de tema
```

---

## ✅ Checklist da Fase 2

- [ ] 2.1 - Hero Section Melhorada
- [ ] 2.2 - Sistema de Animações
- [ ] 2.3 - Skills Interativas
- [ ] 2.4 - Cards de Projetos Aprimorados
- [ ] 2.5 - Modal de Projeto Expandido
- [ ] 2.6 - Filtro e Busca de Projetos
- [ ] 2.7 - Tema Claro/Escuro

---

## 🎨 2.1 - Hero Section Melhorada

### Objetivo
Transformar a primeira impressão com elementos visuais impactantes.

### Melhorias
✅ Typing animation no texto
✅ Background animado sutil
✅ Foto com borda gradiente
✅ CTA mais destacado
✅ Scroll indicator

### 🤖 Prompt de IA

```
Você é um desenvolvedor front-end especializado em hero sections impactantes.

CONTEXTO:
Hero section atual (index.html linhas 28-48):
- Foto de perfil à esquerda
- Info à direita: nome, bio, links sociais
- Design simples, funcional mas sem "wow factor"

TAREFA:
Crie versão melhorada com:

1. **Typing Animation**:
   - Texto: "Análise de Sistemas, Engenharia de Dados e IA"
   - Usar biblioteca Typed.js OU implementação vanilla
   - Alternar entre variações:
     * "Engenheiro de Dados Jr"
     * "Especialista em Python & SQL"
     * "Criador de Dashboards e ETLs"
     * "Analista de Dados"

2. **Background Dinâmico** (escolher uma opção):
   Opção A (Simples): Gradiente animado CSS
   ```css
   background: linear-gradient(45deg, #1a1a1a, #2a2a3a, #1a1a1a);
   background-size: 200% 200%;
   animation: gradientMove 15s ease infinite;
   ```

   Opção B (Moderada): Partículas sutis com particles.js
   - Poucos pontos (30-50)
   - Movimento lento
   - Cor: #4d9de0 com opacidade baixa

3. **Foto de Perfil Melhorada**:
   - Borda com gradiente animado rotativo
   - Efeito hover: leve zoom + brilho
   - Shape decorativo ao redor (opcional)

4. **CTAs Destacados**:
   ```html
   <div class="cta-buttons">
     <a href="#projetos" class="btn-primary">
       Ver Projetos
       <i class="fas fa-arrow-down"></i>
     </a>
     <a href="assets/documents/cv/Currículo Lucas.pdf" class="btn-secondary" download>
       <i class="fas fa-download"></i>
       Download CV
     </a>
   </div>
   ```
   - Primary: destaque forte, animação sutil
   - Secondary: estilo ghost/outline

5. **Scroll Indicator**:
   ```html
   <div class="scroll-indicator">
     <div class="mouse">
       <div class="wheel"></div>
     </div>
     <p>Role para baixo</p>
   </div>
   ```
   - Animação de bounce infinita
   - Posição: centro inferior do hero

ESTRUTURA:
```html
<section id="home" class="hero enhanced">
  <div class="hero-background">
    <!-- Partículas ou gradiente -->
  </div>

  <div class="hero-content">
    <div class="profile-image-wrapper">
      <div class="profile-border-gradient"></div>
      <img src="..." alt="...">
    </div>

    <div class="profile-info">
      <p class="greeting">Olá, eu sou</p>
      <h1>Lucas Fonseca</h1>
      <div class="typing-container">
        <span id="typed-text"></span>
        <span class="cursor">|</span>
      </div>

      <div class="cta-buttons">
        <!-- Botões -->
      </div>

      <div class="social-links">
        <!-- Links sociais existentes -->
      </div>
    </div>
  </div>

  <div class="scroll-indicator">
    <!-- Indicador -->
  </div>
</section>
```

ARQUIVOS:
- HTML: melhorias/fase-2/sections/hero-v2.html
- CSS: melhorias/fase-2/css/hero-enhanced.css
- JS: melhorias/fase-2/js/hero-effects.js

REQUISITOS:
- Performance: 60fps
- Mobile-friendly
- Sem bibliotecas pesadas (se usar particles, versão lite)
- Acessível (textos legíveis, contraste)
```

---

## ✨ 2.2 - Sistema de Animações

### Objetivo
Adicionar animações sutis ao scroll para engajamento visual.

### 🤖 Prompt de IA

```
Você é um especialista em animações web performáticas.

TAREFA:
Crie sistema de animações para o portfólio usando Intersection Observer API.

ANIMAÇÕES A CRIAR:

1. **Fade In Up** (padrão para seções):
   - Elemento começa invisível e abaixo
   - Aparece com fade e move para cima
   - Duração: 600ms

2. **Fade In Left/Right**:
   - Para elementos alternados
   - Cards de projetos: esquerda/direita intercalados

3. **Scale In**:
   - Para cards e imagens
   - Começam em 0.9, escalam para 1

4. **Stagger** (sequencial):
   - Múltiplos elementos aparecem em sequência
   - Delay de 100ms entre cada
   - Exemplo: skill cards, project cards

5. **Progress Bar Animation**:
   - Barras de habilidade animam de 0 até valor final
   - Só quando entram no viewport
   - Easing suave

IMPLEMENTAÇÃO:

CSS (animations.css):
```css
/* Utilitários de animação */
.animate-on-scroll {
  opacity: 0;
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.animate-on-scroll.animated {
  opacity: 1;
}

.fade-in-up {
  transform: translateY(30px);
}

.fade-in-up.animated {
  transform: translateY(0);
}

/* ... outras animações */

/* Respeitar preferência de movimento reduzido */
@media (prefers-reduced-motion: reduce) {
  .animate-on-scroll {
    animation: none !important;
    transition: none !important;
  }
}
```

JavaScript (animations.js):
```javascript
// Intersection Observer para animações ao scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');

      // Animações especiais
      if (entry.target.classList.contains('progress-bar')) {
        animateProgressBar(entry.target);
      }

      if (entry.target.classList.contains('stagger-parent')) {
        staggerChildren(entry.target);
      }
    }
  });
}, observerOptions);

// Observar todos os elementos com classe .animate-on-scroll
document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});
```

CLASSES HTML (adicionar nos elementos):
```html
<!-- Seção inteira -->
<section class="animate-on-scroll fade-in-up">

<!-- Cards individuais -->
<div class="skill-card animate-on-scroll scale-in">

<!-- Stagger (cards aparecem em sequência) -->
<div class="projetos-grid stagger-parent">
  <div class="projeto-card animate-on-scroll fade-in-up" style="--stagger-index: 0">
  <div class="projeto-card animate-on-scroll fade-in-up" style="--stagger-index: 1">
  <div class="projeto-card animate-on-scroll fade-in-up" style="--stagger-index: 2">
</div>
```

ARQUIVOS:
- melhorias/fase-2/css/animations.css
- melhorias/fase-2/js/animations.js
- melhorias/fase-2/sections/exemplo-uso.html

IMPORTANTE:
- Performance: usar transform e opacity (GPU-accelerated)
- Acessibilidade: respeitar prefers-reduced-motion
- Mobile: animações mais sutis
```

---

## 🎯 2.3 - Skills Interativas

### Objetivo
Tornar a seção de habilidades mais informativa e engajadora.

### 🤖 Prompt de IA

```
Crie versão aprimorada da seção de habilidades com interatividade.

MELHORIAS:

1. **Barras de Progresso Animadas**:
   - Animam de 0% até valor final ao entrar no viewport
   - Número de porcentagem contador animado
   - Duração: 1.5s com easing suave

2. **Níveis Textuais**:
   - 0-40%: "Básico"
   - 41-70%: "Intermediário"
   - 71-100%: "Avançado"
   - Exibir badge com cor diferente

3. **Tooltip ao Hover**:
   ```html
   <div class="skill-tooltip">
     <p><strong>Experiência:</strong> 2 anos</p>
     <p><strong>Projetos:</strong> 5+</p>
     <p><strong>Última vez usado:</strong> Dezembro 2024</p>
   </div>
   ```

4. **Alternância de Visualização** (opcional):
   - Botões: "Barras" | "Radar"
   - Gráfico radar usando Chart.js (lite)
   - Salvar preferência em localStorage

ESTRUTURA HTML:
```html
<div class="skill-card animate-on-scroll" data-skill="Python">
  <div class="skill-icon-wrapper">
    <i class="fab fa-python skill-icon"></i>
  </div>

  <div class="skill-content">
    <div class="skill-header">
      <span class="skill-name">Python</span>
      <span class="skill-badge skill-level-intermediate">Intermediário</span>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar">
        <div class="progress-fill" data-value="65"></div>
      </div>
      <span class="progress-percentage">0%</span>
    </div>

    <!-- Tooltip (hidden por padrão) -->
    <div class="skill-tooltip">
      <p><strong>Experiência:</strong> 2 anos</p>
      <p><strong>Projetos:</strong> Dashboard COVID-19, ETL Automatizado</p>
      <p><strong>Usado em:</strong> Análise de dados, Web scraping, APIs</p>
    </div>
  </div>
</div>
```

JAVASCRIPT:
```javascript
// Animar barra de progresso
function animateProgressBar(element) {
  const targetValue = parseInt(element.dataset.value);
  const fill = element.querySelector('.progress-fill');
  const percentage = element.closest('.skill-card').querySelector('.progress-percentage');

  let currentValue = 0;
  const duration = 1500;
  const increment = targetValue / (duration / 16);

  const animate = () => {
    currentValue += increment;
    if (currentValue >= targetValue) {
      currentValue = targetValue;
      fill.style.width = targetValue + '%';
      percentage.textContent = targetValue + '%';
      return;
    }

    fill.style.width = currentValue + '%';
    percentage.textContent = Math.round(currentValue) + '%';
    requestAnimationFrame(animate);
  };

  animate();
}

// Tooltip ao hover
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.querySelector('.skill-tooltip').classList.add('active');
  });

  card.addEventListener('mouseleave', () => {
    card.querySelector('.skill-tooltip').classList.remove('active');
  });
});
```

ARQUIVOS:
- melhorias/fase-2/sections/skills-v2.html
- melhorias/fase-2/css/skills-enhanced.css
- melhorias/fase-2/js/skills-interactive.js
```

---

## 🎴 2.4 - Cards de Projetos Aprimorados

### Objetivo
Tornar cards de projetos mais informativos com badges, status e métricas.

### 🤖 Prompt de IA

```
Aprimore os cards de projetos com mais informações visuais.

MELHORIAS:

1. **Status do Projeto**:
   - Badge no canto superior: "Completo", "Em Desenvolvimento", "Arquivado"
   - Cores: Verde (completo), Amarelo (desenvolvimento), Cinza (arquivado)

2. **Projeto em Destaque**:
   - Badge "⭐ Destaque" para projetos principais
   - Borda dourada ou gradiente

3. **Métricas Visíveis**:
   - Ícones + números (ex: 500+ usuários, 40% otimização)
   - Exibir no rodapé do card

4. **Hover Melhorado**:
   - Elevação maior (shadow)
   - Transformação sutil
   - Overlay com mais opções

ESTRUTURA MELHORADA:
```html
<div class="projeto-card featured animate-on-scroll" data-category="python analise">
  <!-- Badges -->
  <div class="card-badges">
    <span class="badge-status status-complete">Completo</span>
    <span class="badge-featured">⭐ Destaque</span>
  </div>

  <!-- Imagem com overlay -->
  <div class="projeto-img">
    <img src="..." alt="..." loading="lazy">
    <div class="projeto-overlay">
      <div class="projeto-links">
        <a href="#" class="projeto-link github" title="GitHub">
          <i class="fab fa-github"></i>
        </a>
        <a href="#" class="projeto-link demo" title="Ver Demo">
          <i class="fas fa-external-link-alt"></i>
        </a>
        <button class="projeto-link details" title="Ver Detalhes">
          <i class="fas fa-info-circle"></i>
        </button>
      </div>
    </div>
  </div>

  <!-- Info -->
  <div class="projeto-info">
    <h3 class="projeto-titulo">Dashboard COVID-19</h3>
    <p class="projeto-descricao">
      Dashboard interativo processando 500k+ registros com atualização em tempo real.
    </p>

    <!-- Métricas -->
    <div class="projeto-metrics">
      <div class="metric">
        <i class="fas fa-users"></i>
        <span>1000+ views</span>
      </div>
      <div class="metric">
        <i class="fas fa-bolt"></i>
        <span>60% mais rápido</span>
      </div>
    </div>

    <!-- Tags de tecnologia -->
    <div class="projeto-tech">
      <span class="tech-tag">Plotly</span>
      <span class="tech-tag">Streamlit</span>
      <span class="tech-tag">Pandas</span>
      <span class="tech-tag">APIs</span>
    </div>

    <!-- Data -->
    <div class="projeto-footer">
      <span class="projeto-date">
        <i class="far fa-calendar"></i>
        Março 2024
      </span>
    </div>
  </div>
</div>
```

CSS:
```css
.projeto-card {
  transition: all 0.3s ease;
}

.projeto-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.3);
}

.projeto-card.featured {
  border: 2px solid #FFD700;
  position: relative;
}

.projeto-card.featured::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(45deg, #FFD700, #FFA500);
  border-radius: inherit;
  z-index: -1;
  opacity: 0.3;
}
```

ARQUIVOS:
- melhorias/fase-2/sections/projects-v2.html
- melhorias/fase-2/css/projects-enhanced.css
```

---

## 🔍 2.5 - Modal de Projeto Expandido

### Objetivo
Ao clicar em um projeto, abrir modal com galeria de imagens e detalhes completos.

### 🤖 Prompt de IA

```
Crie um modal de projeto com design profissional e galeria de imagens.

COMPONENTES:

1. **Header do Modal**:
   - Título do projeto
   - Badges (status, destaque)
   - Botão fechar (X)

2. **Galeria de Imagens**:
   - Carrossel (Swiper.js lite ou implementação vanilla)
   - Thumbnails clicáveis
   - Lightbox para zoom
   - Suporte a vídeo (YouTube embed)

3. **Detalhes do Projeto**:
   - Descrição completa (2-3 parágrafos)
   - Lista de features/funcionalidades
   - Tecnologias (com ícones)
   - Métricas de impacto
   - Desafios enfrentados (opcional)
   - Aprendizados (opcional)

4. **Footer do Modal**:
   - Links (GitHub, Demo, Docs)
   - Navegação (projeto anterior/próximo)

ESTRUTURA:
```html
<div id="projectModal" class="project-modal">
  <div class="modal-backdrop" onclick="closeProjectModal()"></div>

  <div class="modal-content">
    <header class="modal-header">
      <div class="modal-title-wrapper">
        <h2 id="modalTitle">Dashboard COVID-19</h2>
        <div class="modal-badges">
          <span class="badge-status">Completo</span>
          <span class="badge-featured">⭐ Destaque</span>
        </div>
      </div>
      <button class="modal-close" onclick="closeProjectModal()" aria-label="Fechar">
        <i class="fas fa-times"></i>
      </button>
    </header>

    <div class="modal-body">
      <!-- Galeria -->
      <div class="project-gallery">
        <div class="main-image">
          <img src="..." alt="...">
        </div>
        <div class="thumbnails">
          <img src="..." alt="..." onclick="changeImage(0)">
          <img src="..." alt="..." onclick="changeImage(1)">
        </div>
      </div>

      <!-- Detalhes -->
      <div class="project-details">
        <section class="overview">
          <h3>Sobre o Projeto</h3>
          <p>...</p>
        </section>

        <section class="features">
          <h3>Funcionalidades</h3>
          <ul>
            <li>Visualização em tempo real...</li>
            <li>Filtros por estado...</li>
          </ul>
        </section>

        <section class="tech-stack">
          <h3>Tecnologias</h3>
          <div class="tech-list">
            <div class="tech-item">
              <i class="fab fa-python"></i>
              <span>Python</span>
            </div>
            <!-- ... -->
          </div>
        </section>

        <section class="metrics">
          <h3>Impacto</h3>
          <div class="metrics-grid">
            <div class="metric-card">
              <div class="metric-value">500k+</div>
              <div class="metric-label">Registros processados</div>
            </div>
            <!-- ... -->
          </div>
        </section>
      </div>
    </div>

    <footer class="modal-footer">
      <div class="modal-links">
        <a href="#" class="btn-link" target="_blank">
          <i class="fab fa-github"></i>
          Ver no GitHub
        </a>
        <a href="#" class="btn-link btn-primary" target="_blank">
          <i class="fas fa-external-link-alt"></i>
          Ver Demo
        </a>
      </div>

      <div class="modal-navigation">
        <button onclick="previousProject()" class="btn-nav">
          <i class="fas fa-chevron-left"></i>
          Anterior
        </button>
        <button onclick="nextProject()" class="btn-nav">
          Próximo
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </footer>
  </div>
</div>
```

JAVASCRIPT:
```javascript
// Abrir modal
function openProjectModal(projectId) {
  const modal = document.getElementById('projectModal');
  const project = projectsData.find(p => p.id === projectId);

  // Preencher dados
  document.getElementById('modalTitle').textContent = project.titulo;
  // ... preencher outros campos

  // Mostrar modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevenir scroll
}

// Fechar modal
function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Fechar com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProjectModal();
});
```

ARQUIVOS:
- melhorias/fase-2/sections/modal-project.html
- melhorias/fase-2/css/modal.css
- melhorias/fase-2/js/project-modal.js
- melhorias/fase-2/data/projects-data.json
```

---

## 🔎 2.6 - Filtro e Busca de Projetos

### Objetivo
Sistema de filtro multi-critério para encontrar projetos facilmente.

### 🤖 Prompt de IA

```
Implemente sistema de busca e filtro de projetos.

FUNCIONALIDADES:

1. **Barra de Busca**:
   - Busca em tempo real (debounce 300ms)
   - Busca por: título, descrição, tecnologias
   - Case-insensitive
   - Highlight de termos encontrados

2. **Filtro por Tecnologia**:
   - Chips clicáveis (Python, SQL, Power BI, etc.)
   - Múltipla seleção
   - Lógica OR (mostra se tiver qualquer uma)

3. **Filtro por Categoria**:
   - Dropdown ou chips
   - Dashboard, ETL, Análise, etc.

4. **Ordenação**:
   - Mais recentes
   - Alfabética (A-Z)
   - Destaques primeiro

5. **URL Parameters**:
   - Salvar filtros na URL
   - Compartilhável
   - Exemplo: ?tech=python,sql&category=dashboard

INTERFACE:
```html
<div class="projects-filter-bar">
  <!-- Busca -->
  <div class="search-box">
    <i class="fas fa-search"></i>
    <input
      type="text"
      id="projectSearch"
      placeholder="Buscar projetos..."
      autocomplete="off">
    <button id="clearSearch" class="btn-clear" style="display: none;">
      <i class="fas fa-times"></i>
    </button>
  </div>

  <!-- Filtros -->
  <div class="filter-section">
    <div class="filter-group">
      <label>Tecnologias:</label>
      <div class="filter-chips" id="techFilters">
        <button class="chip" data-tech="python">Python</button>
        <button class="chip" data-tech="sql">SQL</button>
        <button class="chip" data-tech="powerbi">Power BI</button>
        <button class="chip" data-tech="pandas">Pandas</button>
        <!-- Gerar dinamicamente de projectsData -->
      </div>
    </div>

    <div class="filter-group">
      <label>Categoria:</label>
      <select id="categoryFilter">
        <option value="">Todas</option>
        <option value="dashboard">Dashboards</option>
        <option value="etl">ETL</option>
        <option value="analise">Análise de Dados</option>
      </select>
    </div>

    <div class="filter-group">
      <label>Ordenar:</label>
      <select id="sortFilter">
        <option value="recent">Mais Recentes</option>
        <option value="alpha">A-Z</option>
        <option value="featured">Destaques</option>
      </select>
    </div>

    <button id="clearFilters" class="btn-clear-all">
      <i class="fas fa-redo"></i>
      Limpar Filtros
    </button>
  </div>

  <!-- Contador de resultados -->
  <div class="results-count">
    <span id="resultsCount">8</span> projetos encontrados
  </div>
</div>
```

JAVASCRIPT:
```javascript
let activeFilters = {
  search: '',
  technologies: [],
  category: '',
  sort: 'recent'
};

// Busca
const searchInput = document.getElementById('projectSearch');
let searchTimeout;

searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    activeFilters.search = e.target.value.toLowerCase();
    filterProjects();
  }, 300);
});

// Filtro de tecnologia
document.querySelectorAll('.filter-chips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const tech = chip.dataset.tech;

    if (activeFilters.technologies.includes(tech)) {
      activeFilters.technologies = activeFilters.technologies.filter(t => t !== tech);
      chip.classList.remove('active');
    } else {
      activeFilters.technologies.push(tech);
      chip.classList.add('active');
    }

    filterProjects();
  });
});

// Função principal de filtro
function filterProjects() {
  const projects = document.querySelectorAll('.projeto-card');
  let visibleCount = 0;

  projects.forEach(project => {
    const matchesSearch = /* lógica */;
    const matchesTech = /* lógica */;
    const matchesCategory = /* lógica */;

    if (matchesSearch && matchesTech && matchesCategory) {
      project.style.display = '';
      project.classList.add('animate-on-scroll');
      visibleCount++;
    } else {
      project.style.display = 'none';
    }
  });

  // Atualizar contador
  document.getElementById('resultsCount').textContent = visibleCount;

  // Atualizar URL
  updateURLParams();
}

// Salvar em URL
function updateURLParams() {
  const params = new URLSearchParams();
  if (activeFilters.search) params.set('q', activeFilters.search);
  if (activeFilters.technologies.length) params.set('tech', activeFilters.technologies.join(','));
  if (activeFilters.category) params.set('cat', activeFilters.category);

  history.replaceState(null, '', `?${params.toString()}`);
}

// Carregar de URL ao iniciar
function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.has('q')) activeFilters.search = params.get('q');
  if (params.has('tech')) activeFilters.technologies = params.get('tech').split(',');
  // ... aplicar filtros
}

window.addEventListener('DOMContentLoaded', loadFromURL);
```

ARQUIVOS:
- melhorias/fase-2/js/projects-filter.js
- melhorias/fase-2/css/filter-bar.css
```

---

## 🌓 2.7 - Tema Claro/Escuro

### Objetivo
Permitir usuário escolher entre tema claro e escuro.

### 🤖 Prompt de IA (RESUMIDO - documento muito grande)

```
Implemente alternância de tema com:
1. Toggle switch no header (sol/lua)
2. Variáveis CSS para ambos os temas
3. Salvar preferência em localStorage
4. Detectar preferência do sistema (prefers-color-scheme)
5. Transição suave entre temas

Arquivos:
- melhorias/fase-2/css/themes.css
- melhorias/fase-2/js/theme-switcher.js

Ver SUGESTOES_MELHORIAS_PORTFOLIO.md seção "Implementar Tema Claro/Escuro" para prompt completo.
```

---

## ✅ Validação Final da Fase 2

- [ ] Hero section tem "wow factor"
- [ ] Animações ao scroll funcionam suavemente
- [ ] Skills têm tooltips e animação de progresso
- [ ] Cards de projetos mostram status e métricas
- [ ] Modal de projeto abre com galeria
- [ ] Filtro/busca funciona corretamente
- [ ] Tema claro/escuro alterna sem bugs
- [ ] Tudo responsivo em mobile/tablet/desktop
- [ ] Performance mantida (Lighthouse > 85)

---

**Tempo estimado**: 10-15 dias trabalhando 2h/dia
**Dificuldade**: ⭐⭐⭐ Intermediária/Avançada
**Impacto**: 🎨🎨🎨 ALTO (experiência visual)

Próxima fase: `docs/FASE_3_CONTEUDO_PROFISSIONAL.md`
