# Guia de Testes Cypress e Cobertura Mínima de 80%

Este guia estabelece os procedimentos para criar, executar e comprovar testes automatizados end-to-end com **Cypress** e medição de cobertura real com **Istanbul / NYC**.

---

## 1. Requisito de Cobertura Mínima (80%)

A meta de **no mínimo 80%** de Code Coverage é obrigatória nas seguintes dimensões:
- **Linhas (Lines / Statements)**: >= 80%
- **Funções (Functions)**: >= 80%
- **Branches (Condicionais / Branches)**: >= 80%

> [!WARNING]
> Estimativas ou suposições verbais não são aceitas. A cobertura deve ser comprovada através da geração dos arquivos reais em `.nyc_output/` e do relatório HTML gerado pelo `nyc report` / `@cypress/code-coverage`.

---

## 2. Arquitetura de Instrumentação com Vite

Para que o Cypress colete métricas de cobertura no ambiente React 18 / Vite:
1. **Instrumentação**: O plugin `vite-plugin-istanbul` instrumenta o código durante o build/dev quando `VITE_COVERAGE=true` ou em modo de teste.
2. **Captura no Browser**: O plugin `@cypress/code-coverage` lê o objeto `window.__coverage__` exposto pelo navegador após cada teste.
3. **Geração do Relatório**: O Cypress consolida os dados e dispara o `nyc` para gerar a tabela de cobertura e os relatórios em `coverage/`.

### Configuração no `vite.config.ts`:
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig({
  plugins: [
    react(),
    istanbul({
      include: 'src/**/*',
      exclude: ['node_modules', 'cypress/**/*'],
      extension: ['.ts', '.tsx'],
      requireEnv: false,
      forceBuildInstrument: true,
    }),
  ],
  server: {
    port: 5173,
  },
});
```

---

## 3. Configuração do Cypress (`cypress.config.ts`)

```typescript
import { defineConfig } from 'cypress';
import codeCoverageTask from '@cypress/code-coverage/task';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    setupNodeEvents(on, config) {
      codeCoverageTask(on, config);
      return config;
    },
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: false,
  },
});
```

E em `cypress/support/e2e.ts`:
```typescript
import '@cypress/code-coverage/support';
```

---

## 4. Testes Obrigatórios por Viewport (Mobile-First)

Todo fluxo crítico deve ser validado nas 3 resoluções mínimas:
1. **Mobile**: `cy.viewport('iphone-x')` (375x812) ou 375x667.
2. **Tablet**: `cy.viewport('ipad-2')` (768x1024).
3. **Desktop**: `cy.viewport(1280, 720)`.

```typescript
describe('Validação Responsiva Mobile First', () => {
  it('garante que a página não possui scroll horizontal em smartphone', () => {
    cy.viewport(375, 667);
    cy.visit('/');
    cy.window().then((win) => {
      expect(win.document.documentElement.scrollWidth).to.be.lte(win.innerWidth);
    });
  });
});
```

---

## 5. Como Executar e Validar

No `package.json`:
```json
{
  "scripts": {
    "test:cypress": "cypress run",
    "test:coverage": "start-server-and-test dev http://localhost:5173 \"cypress run\""
  }
}
```

Ao final da execução, o resumo da tabela de cobertura é impresso no terminal, exibindo:
- `% Stmts`
- `% Branch`
- `% Funcs`
- `% Lines`

Se qualquer métrica for inferior a 80%, novos casos de teste devem ser adicionados cobrindo os caminhos condicionais e funções pendentes.
