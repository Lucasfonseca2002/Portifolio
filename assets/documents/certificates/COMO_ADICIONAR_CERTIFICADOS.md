# Como Adicionar Certificados em PDF

Este guia explica como adicionar seus certificados em PDF ao portfólio.

## 📁 Estrutura de Arquivos

Coloque seus certificados em PDF nesta pasta:
```
assets/documents/certificates/
```

## 📝 Nomes dos Arquivos Esperados

Os seguintes arquivos PDF devem ser adicionados nesta pasta:

### Formação Acadêmica:
- `certificado_ads.pdf` - Certificado de Análise e Desenvolvimento de Sistemas

### Cursos Complementares:
- `certificado_python.pdf` - Python para Data Science
- `certificado_sql.pdf` - SQL para Análise de Dados
- `certificado_powerbi.pdf` - Power BI Completo
- `certificado_ia_ml.pdf` - Inteligência Artificial e Machine Learning

## 🔧 Como Adicionar Novos Certificados

### 1. Adicionar o arquivo PDF
Salve o arquivo PDF na pasta `assets/documents/certificates/` com um nome descritivo.

**Exemplo:** `certificado_react.pdf`

### 2. Adicionar o card no HTML
No arquivo `index.html`, na seção de certificados (linha ~320), adicione um novo card seguindo este modelo:

```html
<div class="certificado-card" data-category="curso">
    <div class="certificado-header">
        <div class="certificado-icon">
            <i class="fas fa-code"></i> <!-- Ícone do Font Awesome -->
        </div>
        <div class="certificado-badge">React</div> <!-- Badge/categoria -->
    </div>
    <div class="certificado-info">
        <h3 class="certificado-titulo">React Avançado</h3>
        <p class="certificado-instituicao">
            <i class="fas fa-school"></i>
            Nome da Instituição
        </p>
        <p class="certificado-data">
            <i class="fas fa-calendar-alt"></i>
            2024
        </p>
        <div class="certificado-skills">
            <span class="skill-tag">React</span>
            <span class="skill-tag">JavaScript</span>
            <span class="skill-tag">Hooks</span>
        </div>
    </div>
    <div class="certificado-actions">
        <button onclick="openPdfModal('assets/documents/certificates/certificado_react.pdf', 'React Avançado')" class="certificado-btn">
            <i class="fas fa-file-pdf"></i>
            Ver Certificado
        </button>
    </div>
</div>
```

### 3. Personalizar o Card

#### Ícones Disponíveis (Font Awesome):
- `fa-python` - Python
- `fa-database` - SQL/Banco de Dados
- `fa-chart-line` - Data Analysis/BI
- `fa-brain` - IA/Machine Learning
- `fa-code` - Programação Geral
- `fa-react` - React
- `fa-js` - JavaScript
- `fa-git-alt` - Git
- `fa-docker` - Docker
- `fa-aws` - AWS
- Veja mais em: https://fontawesome.com/icons

#### Badges Sugeridas:
- Linguagens: Python, JavaScript, Java, C#, etc.
- Tecnologias: React, Node.js, Docker, etc.
- Áreas: Data Science, DevOps, Frontend, Backend
- Cloud: AWS, Azure, Google Cloud

## 🎨 Funcionalidades do Visualizador

Quando o usuário clica em "Ver Certificado", um modal é aberto com:

- ✅ Visualização do PDF incorporada
- ✅ Botão de download
- ✅ Modo tela cheia
- ✅ Fechar com tecla ESC
- ✅ Fechar clicando fora do modal
- ✅ Design responsivo (mobile e desktop)

## 📱 Testando

Após adicionar o PDF e o card:

1. Abra o arquivo `index.html` no navegador
2. Navegue até a seção "Certificados"
3. Clique em "Ver Certificado"
4. O modal deve abrir mostrando o PDF

## 🚨 Problemas Comuns

### PDF não aparece no modal
- Verifique se o caminho do arquivo está correto
- Certifique-se que o arquivo PDF existe na pasta
- Verifique se o nome do arquivo no HTML corresponde ao arquivo real

### Modal não abre
- Verifique o console do navegador (F12) para erros JavaScript
- Certifique-se que o arquivo `script.js` está carregando corretamente

### PDF não baixa
- Verifique se o botão de download tem o atributo `download`
- Alguns navegadores podem bloquear downloads automáticos

## 📞 Suporte

Se tiver problemas, verifique:
1. Console do navegador (F12)
2. Caminho dos arquivos
3. Nome dos arquivos (case-sensitive)

---

**Última atualização:** 2025
