# Padrões de Componentes, Acessibilidade e Arquitetura Front-End

Este guia documenta os padrões de criação de componentes React 18 integrados ao **Materialize CSS**, com foco em acessibilidade e código reutilizável.

---

## 1. Princípios de Componentização

1. **Separação de Responsabilidades**:
   - Componentes visuais atômicos (`MaterializeButton`, `MaterializeInput`, `Navbar`) devem ser desacoplados de regras de negócio.
   - Telas e formulários orquestram o estado da aplicação e consomem componentes atômicos.
2. **Uso de Props Nativas**:
   - Estenda sempre as interfaces HTML padrão (`React.ButtonHTMLAttributes<HTMLButtonElement>`, `React.InputHTMLAttributes<HTMLInputElement>`).
   - Encapsule atributos de acessibilidade (`aria-invalid`, `aria-describedby`, `aria-required`).
3. **Encapsulamento com `React.forwardRef`**:
   - Permite que componentes pais ou bibliotecas de formulário controlem o foco diretamente no elemento nativo.

---

## 2. Formulários Acessíveis com `useId`

O hook `useId` do React 18 garante identificadores estáveis entre o `<label>` e o `<input>`, prevenindo colisões de ID:

```tsx
import React, { useId } from 'react';

export function FormField({ label, error, helperText, ...props }) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="input-field col s12 custom-input-field">
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        className={error ? 'invalid' : ''}
        {...props}
      />
      <label htmlFor={inputId}>{label}</label>
      {error && (
        <span id={errorId} role="alert" className="error-message">
          {error}
        </span>
      )}
      {!error && helperText && (
        <span id={helperId} className="helper-text">
          {helperText}
        </span>
      )}
    </div>
  );
}
```

---

## 3. Estados de Interface Mandatórios

Toda interface de dados deve tratar 4 estados fundamentais:
1. **Carregando (*Loading*)**: Desabilitar botões interativos e exibir feedback textual acessível (`aria-busy="true"`, `aria-live="polite"`).
2. **Vazio (*Empty State*)**: Mensagem descritiva explicando a ausência de registros.
3. **Erro (*Error State*)**: Mensagem explicativa em tom amigável com destaque visual de alto contraste e foco no campo incorreto.
4. **Sucesso (*Success State*)**: Notificação clara com `role="status"` confirmando a conclusão da ação.
