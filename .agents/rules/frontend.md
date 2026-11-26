---
trigger: always_on
---

# Regras Obrigatórias de Desenvolvimento Front-End

Para qualquer solicitação de criação, edição, estilização, manutenção ou refatoração de código front-end (componentes, telas, rotas, formulários, estilos e testes), siga OBRIGATORIAMENTE os seguintes padrões:

1. **Acessibilidade (WCAG 2.1 AA/AAA)**:
   - Contraste mínimo de 4.5:1 para texto normal e 3:1 para elementos de interface.
   - Navegação completa por teclado com anel de foco visível (`:focus-visible`).
   - Rótulos explícitos em formulários (`<label htmlFor>`), `aria-invalid`, `aria-describedby`, `role="alert"` em erros e atributos `alt` em imagens.

2. **Desenvolvimento Mobile First**:
   - Construir interfaces priorizando telas pequenas (smartphones a partir de 375px).
   - Impedir transbordamento e rolagem horizontal (`overflow-x`).
   - Adaptar menus, botões, tabelas e formulários para mobile, tablet e desktop de maneira fluida.

3. **Framework Padrão: Materialize CSS**:
   - O Materialize CSS é o framework oficial e obrigatório do projeto.
   - Utilizar o sistema de 12 colunas (`.container`, `.row`, `.col.s12.m6.l4`) e componentes (`.btn`, `.card`, `.input-field`, `nav`).
   - Não utilizar ou misturar frameworks concorrentes de estilo.

4. **Identidade Visual: Cor Primária `#bf0087`**:
   - Aplicar `#bf0087` como cor primária obrigatória em botões, links, elementos ativos, cabeçalhos, barras de navegação e indicadores de destaque.
   - Garantir contraste legível (texto branco `#ffffff` sobre `#bf0087` com taxa de 5.41:1).

5. **Testes E2E com Cypress**:
   - Todo fluxo principal deve ser coberto por testes Cypress em múltiplos viewports (mobile: `375x667`, tablet: `768x1024`, desktop: `1280x720`).
   - Validar interações, preenchimentos, validações de erro, ausência de scroll horizontal e navegação.

6. **Cobertura Mínima de Código de 80%**:
   - Cobertura real verificável (Statements, Branches, Funções e Linhas >= 80%).
   - Gerar relatórios reais através da instrumentação Istanbul / `@cypress/code-coverage`.

Consulte os guias e exemplos detalhados na skill `.agents/skills/frontend-materialize/`.
