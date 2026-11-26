# Guia de Acessibilidade WCAG 2.1 (Nível AA e AAA)

Acessibilidade digital não é opcional; é um requisito mandatório para todos os componentes criados neste projeto.

---

## 1. Contraste de Cores (Critério WCAG 1.4.3)

A taxa mínima de contraste exigida pela WCAG 2.1 Nível AA é:
- **4.5:1** para texto normal (< 18pt ou < 14pt em negrito).
- **3.0:1** para texto grande (>= 18pt ou >= 14pt em negrito) e componentes de interface.

### Análise da Cor Primária `#bf0087`:
- Fundo `#bf0087` com texto Branco (`#ffffff`): **Contraste 5.41:1** ✅ (Aprovado em WCAG AA para texto normal e grande).
- Texto `#bf0087` sobre fundo branco (`#ffffff`): **Contraste 5.41:1** ✅ (Aprovado em WCAG AA).
- Texto `#bf0087` sobre fundo cinza claro (`#f8fafc`): **Contraste 5.08:1** ✅ (Aprovado).
- ⚠️ **Atenção**: Nunca utilize texto cinza claro sobre `#bf0087` ou texto amarelo/verde sem verificar o contraste.

---

## 2. Navegação por Teclado (Critério WCAG 2.1.1)

1. **Ordem Lógica de Foco**: Os elementos recebem foco na mesma ordem visual do fluxo da página.
2. **Sem Foco Oculto**: Todo elemento focado deve apresentar anel visível.
   ```css
   :focus-visible {
     outline: 2px solid #bf0087;
     outline-offset: 2px;
   }
   ```
3. **Sem Armadilha de Teclado**: O usuário deve conseguir entrar e sair de qualquer componente (incluindo modais e menus) usando apenas `Tab`, `Shift+Tab` e `Escape`.

---

## 3. Rótulos e Formulários Acessíveis (Critério WCAG 1.3.1 e 3.3.2)

- Todo `<input>` deve ter um `<label>` associado via atributo `htmlFor`:
  ```tsx
  const id = useId();
  <label htmlFor={id}>Nome Completo</label>
  <input id={id} type="text" />
  ```
- Se o campo for obrigatório, informe explicitamente com `required` e texto legível para leitores de tela:
  ```html
  <span aria-hidden="true">*</span>
  <span class="sr-only">obrigatório</span>
  ```

---

## 4. Tratamento de Erros e Mensagens Dinâmicas (Critério WCAG 3.3.1 e 4.1.3)

Quando houver erro em um campo:
1. Adicione `aria-invalid="true"` ao campo com erro.
2. Adicione `aria-describedby="id-da-mensagem-de-erro"` ligando o campo à mensagem.
3. Coloque `role="alert"` ou `aria-live="polite"` na mensagem de erro para que os leitores de tela a anunciem imediatamente.

```tsx
<input
  id={id}
  aria-invalid={!!error}
  aria-describedby={error ? errorId : undefined}
/>
{error && (
  <span id={errorId} role="alert" className="error-message">
    {error}
  </span>
)}
```

---

## 5. Mobile Touch Targets (Critério WCAG 2.5.5)

Em telas sensíveis ao toque (smartphones):
- Todos os botões e áreas interativas devem ter no mínimo **44x44 pixels** de área de toque.
- Espaçamento adequado entre links e botões para evitar toques acidentais.
