# 🔵 FASE 4: Recursos Avançados

**Duração estimada**: 2 semanas
**Prioridade**: MÉDIA (Opcional mas recomendado)
**Pré-requisito**: Fases 1 e 3 completas
**Objetivo**: Transformar o portfólio em aplicação web profissional de alto nível

---

## 📋 Visão Geral

Esta fase foca em aspectos técnicos avançados:
- PWA (funcionar offline, instalável)
- Analytics (entender visitantes)
- Acessibilidade WCAG AA
- Performance otimizada
- Testes automatizados

---

## ✅ Checklist da Fase 4

- [ ] 4.1 - Progressive Web App (PWA)
- [ ] 4.2 - Analytics e Monitoramento
- [ ] 4.3 - Auditoria de Acessibilidade WCAG
- [ ] 4.4 - Performance Budget
- [ ] 4.5 - Testes Automatizados

---

## 📱 4.1 - Progressive Web App (PWA)

### Objetivo
Tornar o portfólio instalável e funcional offline.

### Componentes Necessários

**1. manifest.json**
```json
{
  "name": "Lucas Fonseca - Portfólio",
  "short_name": "LF Portfolio",
  "description": "Portfólio de Lucas Fonseca - Engenheiro de Dados Jr",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1a1a1a",
  "theme_color": "#4d9de0",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/assets/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/assets/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

**2. Service Worker (service-worker.js)**
```javascript
const CACHE_NAME = 'portfolio-v1.0.0';
const urlsToCache = [
  '/',
  '/assets/css/styles.css',
  '/assets/js/script.js',
  '/assets/images/profile/perfil.jpg',
  // Adicionar outros assets críticos
];

// Install
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// Fetch (Cache First para assets, Network First para HTML)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
```

**3. Registrar Service Worker (script.js)**
```javascript
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => console.log('SW registrado'))
      .catch(err => console.error('Erro no SW:', err));
  });
}
```

**Arquivos**:
- `melhorias/fase-4/manifest.json`
- `melhorias/fase-4/service-worker.js`
- `melhorias/fase-4/offline.html` (página offline)

**Gerar Ícones**: Use [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator)

---

## 📊 4.2 - Analytics e Monitoramento

### Opções

**Opção A: Google Analytics 4** (Mais completo)
```html
<!-- No <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Opção B: Microsoft Clarity** (Gratuito + Heatmaps)
```html
<script type="text/javascript">
  (function(c,l,a,r,i,t,y){
    // Código do Clarity
  })(window, document, "clarity", "script", "SEU_ID");
</script>
```

**Opção C: Plausible** (Privacy-first, pago)
```html
<script defer data-domain="seudominio.com" src="https://plausible.io/js/script.js"></script>
```

### Eventos Customizados para Trackear
```javascript
// Download CV
document.querySelector('.cv-button').addEventListener('click', () => {
  gtag('event', 'download_cv', {
    'event_category': 'engagement',
    'event_label': 'CV Download'
  });
});

// Clique em projeto
document.querySelectorAll('.projeto-link.demo').forEach(link => {
  link.addEventListener('click', (e) => {
    gtag('event', 'project_click', {
      'event_category': 'projects',
      'event_label': e.target.closest('.projeto-card').querySelector('.projeto-titulo').textContent
    });
  });
});
```

**Arquivo**:
- `melhorias/fase-4/js/analytics.js`

---

## ♿ 4.3 - Auditoria de Acessibilidade WCAG

### Ferramentas para Auditoria
1. [WAVE Web Accessibility Tool](https://wave.webaim.org/)
2. [axe DevTools](https://www.deque.com/axe/devtools/) (extensão Chrome/Firefox)
3. Lighthouse (Chrome DevTools)
4. Screen reader: NVDA (Windows) ou VoiceOver (Mac)

### Checklist WCAG AA

**Contraste**:
- [ ] Texto normal: mínimo 4.5:1
- [ ] Texto grande (18pt+): mínimo 3:1
- [ ] Elementos UI: mínimo 3:1

**Navegação por Teclado**:
- [ ] Todos os elementos interativos acessíveis via Tab
- [ ] Ordem de foco lógica
- [ ] Focus indicator visível
- [ ] Skip links ("Pular para conteúdo")

**HTML Semântico**:
- [ ] Só um `<h1>` por página
- [ ] Headings hierárquicos (H1 > H2 > H3)
- [ ] Landmarks: `<nav>`, `<main>`, `<footer>`, `<aside>`
- [ ] `<section>` com heading ou aria-label

**ARIA**:
- [ ] aria-label em ícones sem texto
- [ ] aria-expanded em menus/acordeões
- [ ] aria-hidden em elementos decorativos
- [ ] aria-live para notificações

**Imagens**:
- [ ] Alt text descritivo
- [ ] Alt vazio (`alt=""`) para imagens decorativas

**Formulários**:
- [ ] Label associado a cada input (`for` e `id`)
- [ ] Mensagens de erro anunciadas
- [ ] Required fields indicados

### Correções Comuns

**Antes (Problema)**:
```html
<a href="#" onclick="openModal()">
  <i class="fas fa-info-circle"></i>
</a>
```

**Depois (Corrigido)**:
```html
<button onclick="openModal()" aria-label="Ver detalhes do projeto">
  <i class="fas fa-info-circle" aria-hidden="true"></i>
</button>
```

**Arquivo de Relatório**:
- `melhorias/fase-4/docs/ACCESSIBILITY_AUDIT.md`

---

## ⚡ 4.4 - Performance Budget

### Definir Limites

```javascript
// lighthouserc.json
{
  "ci": {
    "collect": {
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}],
        "first-contentful-paint": ["error", {"maxNumericValue": 2000}],
        "interactive": ["error", {"maxNumericValue": 3500}],
        "total-byte-weight": ["error", {"maxNumericValue": 1500000}]
      }
    }
  }
}
```

### Otimizações

**1. Minificar CSS/JS**
```bash
# Usar terser (JS) e cssnano (CSS)
npm install -g terser cssnano-cli

terser script.js -o script.min.js
cssnano styles.css styles.min.css
```

**2. Comprimir Imagens** (já feito na Fase 1)

**3. Lazy Load**
```html
<img src="..." loading="lazy" alt="...">
<iframe src="..." loading="lazy"></iframe>
```

**4. Preload Recursos Críticos**
```html
<link rel="preload" href="assets/css/styles.css" as="style">
<link rel="preload" href="assets/fonts/poppins.woff2" as="font" type="font/woff2" crossorigin>
```

**5. Defer JavaScript**
```html
<script defer src="assets/js/script.js"></script>
```

**Arquivo**:
- `melhorias/fase-4/lighthouserc.json`
- `melhorias/fase-4/docs/PERFORMANCE_REPORT.md`

---

## 🧪 4.5 - Testes Automatizados

### GitHub Actions (CI/CD)

```yaml
# .github/workflows/tests.yml
name: Tests and Quality Checks

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Validate HTML
        run: |
          npm install -g html-validator-cli
          html-validator index.html

      - name: Validate CSS
        run: |
          npm install -g stylelint
          stylelint "assets/css/*.css"

      - name: Lighthouse CI
        run: |
          npm install -g @lhci/cli
          lhci autorun
        env:
          LHCI_GITHUB_APP_TOKEN: ${{ secrets.LHCI_GITHUB_APP_TOKEN }}

      - name: Accessibility Test
        run: |
          npm install -g pa11y
          pa11y index.html
```

### Testes Manuais

**Checklist de Teste**:
```markdown
## Funcional
- [ ] Todos os links funcionam
- [ ] Navegação entre seções suave
- [ ] Menu mobile abre/fecha
- [ ] Formulário valida e envia
- [ ] Modal de projeto abre/fecha
- [ ] Filtro de projetos funciona
- [ ] Tema claro/escuro alterna

## Visual
- [ ] Layout consistente em todas as páginas
- [ ] Imagens carregam corretamente
- [ ] Animações suaves (60fps)
- [ ] Sem overflow/scroll horizontal indesejado

## Cross-browser
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (se possível)
- [ ] Mobile browsers (iOS Safari, Chrome Android)

## Responsivo
- [ ] Mobile (320px - 767px)
- [ ] Tablet (768px - 1023px)
- [ ] Desktop (1024px+)
- [ ] Orientação landscape

## Performance
- [ ] Lighthouse Performance > 90
- [ ] Sem console errors
- [ ] Assets carregam rapidamente
```

**Arquivo**:
- `melhorias/fase-4/.github/workflows/tests.yml`
- `melhorias/fase-4/docs/TESTING_CHECKLIST.md`

---

## 📦 Entregáveis da Fase 4

```
melhorias/fase-4/
├── manifest.json
├── service-worker.js
├── offline.html
├── lighthouserc.json
├── .github/
│   └── workflows/
│       └── tests.yml
├── js/
│   └── analytics.js
├── docs/
│   ├── ACCESSIBILITY_AUDIT.md
│   ├── PERFORMANCE_REPORT.md
│   └── TESTING_CHECKLIST.md
└── assets/
    └── icons/
        ├── icon-192x192.png
        └── icon-512x512.png
```

---

## ✅ Validação Final da Fase 4

**PWA**:
- [ ] Manifest válido
- [ ] Service Worker registrado
- [ ] Funciona offline (página básica)
- [ ] Instalável no mobile/desktop

**Analytics**:
- [ ] Ferramenta instalada e funcionando
- [ ] Eventos customizados trackeando
- [ ] Dashboard configurado

**Acessibilidade**:
- [ ] Lighthouse Accessibility score 100
- [ ] axe DevTools sem erros críticos
- [ ] Navegação por teclado completa
- [ ] Testado com screen reader

**Performance**:
- [ ] Lighthouse Performance > 90
- [ ] Core Web Vitals "bons"
- [ ] Budget respeitado
- [ ] Assets minificados

**Testes**:
- [ ] GitHub Actions configurado
- [ ] Testes passando
- [ ] Checklist manual completo

---

## 📚 Recursos

- [PWA Builder](https://www.pwabuilder.com/) - Gerar PWA assets
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) - CI/CD performance
- [axe DevTools](https://www.deque.com/axe/devtools/) - Acessibilidade
- [WebPageTest](https://www.webpagetest.org/) - Performance detalhado

---

**Tempo estimado**: 10-14 dias trabalhando 2h/dia
**Dificuldade**: ⭐⭐⭐⭐ Avançada
**Impacto**: 🚀🚀🚀 ALTO (profissionalismo técnico)

Próxima fase: `docs/FASE_5_EXTRAS_POLIMENTO.md` (Opcional)
