---
name: frontend-materialize
description: >-
  Skill padrão e obrigatória para desenvolvimento Front-end no projeto. Use SEMPRE que o usuário
  solicitar criação, estilização, manutenção ou refatoração de telas e componentes front-end.
  Abrange desenvolvimento Mobile First, acessibilidade WCAG, framework Materialize CSS com
  identidade visual primária #bf0087, React 18, testes automatizados E2E com Cypress e
  exigência de cobertura mínima de 80% de código.
---

# Padrão Obrigatório de Front-End: React 18, Materialize CSS, WCAG e Cypress

Esta skill define as diretrizes obrigatórias e inegociáveis para o desenvolvimento front-end do projeto. Toda interface, componente, formulário, página ou teste criado ou refatorado deve atender rigorosamente a estes padrões.

---

## 1. Princípios e Requisitos Obrigatórios

### 1.1 Acessibilidade (WCAG 2.1 Nível AA/AAA)
- **Contraste de Cores**:
  - Mínimo de **4.5:1** para texto normal e **3.0:1** para componentes visuais e texto em destaque.
  - A cor primária `#bf0087` apresenta contraste de **5.41:1** contra fundo branco (`#ffffff`), atendendo integralmente ao critério WCAG AA.
- **Navegação por Teclado e Foco Visível**:
  - Todos os elementos interativos devem ser plenamente acessíveis via `Tab`, `Enter` e `Espaço`.
  - É proibido remover a indicação visual de foco. Deve-se manter anel visível de alto contraste (`:focus-visible`).
- **Semântica HTML e ARIA**:
  - Utilizar elementos semânticos (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<button>`).
  - Todo campo deve ter um `<label htmlFor={id}>` correspondente gerado com o hook `useId` do React 18.
  - Formulários com validação devem indicar erros através de `aria-invalid="true"`, mensagens vinculadas via `aria-describedby` e `role="alert"`.

### 1.2 Desenvolvimento Mobile-First e Responsividade
- **Prioridade Mobile**: As interfaces devem ser concebidas e estruturadas primeiro para a menor resolução (smartphones: 375px) e adaptadas fluidamente para tablets (768px) e desktops (1280px).
- **Sem Rolagem Horizontal**: É estritamente proibido qualquer transbordamento de largura (`overflow-x`). As larguras devem ser relativas e fluidas.
- **Grid do Materialize CSS**:
  - Utilizar o sistema de 12 colunas do Materialize: `.container`, `.row`, `.col.s12` (mobile), `.col.m6` ou `.col.m8` (tablet) e `.col.l4` ou `.col.l6` (desktop).
  - Tabelas devem usar `.responsive-table`.

### 1.3 Framework Padrão de Estilização: Materialize CSS
- **Framework Oficial e Exclusivo**: O **Materialize CSS** é o único framework de estilização adotado no projeto.
- **Resolução de Conflitos**:
  - Não utilizar utilitários ou frameworks concorrentes (como Tailwind CSS ou Bootstrap) na estilização das interfaces.
  - Toda a estrutura de layout e componentes deve basear-se no Materialize CSS (`.btn`, `.btn-large`, `.card`, `.input-field`, `.row`, `.col`, `.navbar`).
  - O tema padrão do Materialize é customizado para aplicar a identidade visual corporativa do projeto.

### 1.4 Identidade Visual Obrigatória (Cor Primária `#bf0087`)
- **Cor Primária Oficial**: `#bf0087` (Magenta corporativo).
- **Aplicação Mandatória**:
  - Botões de ação principal (`.btn-primary-theme` ou `.btn` customizado).
  - Barra de navegação (`nav`), cabeçalhos de destaque e links ativos.
  - Estados de foco e bordas ativas de campos de formulário (`.input-field input:focus`).
  - Títulos principais de formulários e indicadores visuais.
  - Variações tonais permitidas para interação:
    - Hover / Foco: `#a60075` (escurecimento sutil).
    - Fundo de hover leve / destaque sutil: `#fdf2f9` (tint a 5%).

### 1.5 Testes Automatizados com Cypress
- **Cobertura de Fluxos E2E**: Testar os fluxos ponta a ponta: renderização, validação de campos obrigatórios, regras de formatação (e-mail, tamanho mínimo), mensagens de erro acessíveis, submissão com sucesso e ação de limpar campos.
- **Validação Multi-Viewport**:
  - Mobile (Smartphone): `cy.viewport(375, 667)`
  - Tablet: `cy.viewport(768, 1024)`
  - Desktop: `cy.viewport(1280, 720)`
- **Verificação de Ausência de Scroll Horizontal**:
  ```typescript
  cy.window().then((win) => {
    expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
  });
  ```

### 1.6 Cobertura Mínima Obrigatória de 80% (Code Coverage)
- **Métrica Inegociável**: Todo código front-end testável deve atingir no mínimo **80% de cobertura** real nas métricas:
  - **Statements / Linhas**: >= 80%
  - **Funções**: >= 80%
  - **Branches**: >= 80%
- **Instrumentação e Relatórios**:
  - Instrumentação real em tempo de execução via `vite-plugin-istanbul`.
  - Captura durante os testes E2E do Cypress via `@cypress/code-coverage`.
  - Relatórios gerados em `coverage/` e no terminal via `nyc report`.

---

## 2. Estrutura Padrão de Arquivos do Front-End

```text
frontend/
├── cypress/
│   ├── e2e/
│   │   └── accessibility-and-flows.cy.ts # Testes responsivos, WCAG e fluxos
│   └── support/
│       ├── commands.ts
│       └── e2e.ts                        # Import de @cypress/code-coverage/support
├── src/
│   ├── components/
│   │   ├── MaterializeButton.tsx         # Botão acessível com cor #bf0087
│   │   ├── MaterializeInput.tsx          # Input acessível com useId e ARIA
│   │   └── Navbar.tsx                    # Barra de navegação responsiva
│   ├── styles/
│   │   └── materialize-custom.css        # Sobrescrita de tema do Materialize (#bf0087)
│   ├── App.tsx                           # Interface principal responsiva
│   └── main.tsx                          # createRoot do React 18
├── cypress.config.ts                     # Configuração Cypress com codeCoverageTask
├── vite.config.ts                        # Configuração Vite com vite-plugin-istanbul
├── package.json
└── tsconfig.json
```

---

## 3. Checklist Obrigatório para Qualquer Tarefa de Front-End

- [ ] **Materialize CSS**: Utilizou o sistema de colunas (`col s12 m6 l4`) e componentes do Materialize?
- [ ] **Identidade Visual**: Aplicou a cor primária `#bf0087` em botões, links, destaques e foco?
- [ ] **WCAG**: Os contrastes atendem a 4.5:1? Existe `<label htmlFor>` para todo input? Há foco visível por teclado? Erros possuem `role="alert"`?
- [ ] **Mobile First**: Foi validado em resolução móvel (`375x667`) sem rolagem horizontal indesejada?
- [ ] **Cypress E2E**: O fluxo foi coberto por testes automatizados em mobile, tablet e desktop?
- [ ] **Code Coverage**: Os testes foram executados e a cobertura comprovada é de no mínimo **80%**?

---

## 4. Documentação e Exemplos de Referência

- [Guia do Materialize CSS e Tema #bf0087](./references/materialize-theme-guide.md)
- [Guia de Acessibilidade WCAG 2.1](./references/accessibility-wcag-guide.md)
- [Guia de Testes Cypress e Cobertura 80%](./references/cypress-coverage-guide.md)
- [Recursos do React 18 e Renderização Concorrente](./references/react18-features.md)
- [Padrões de Componentes e Arquitetura](./references/component-patterns.md)
- [Exemplo de CSS de Tema Materialize](./examples/materialize-theme.css)
- [Exemplo de Botão Materialize](./examples/MaterializeButton.tsx)
- [Exemplo de Input Materialize](./examples/MaterializeInput.tsx)
- [Exemplo de Testes Cypress Multi-Viewport](./examples/form-flow.cy.ts)
