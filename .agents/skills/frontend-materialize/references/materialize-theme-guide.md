# Guia do Materialize CSS com a Identidade Visual #bf0087

Este guia detalha a arquitetura de estilização com o **Materialize CSS** no projeto, aplicando a cor primária obrigatória `#bf0087` e garantindo consistência visual.

---

## 1. Por Que Materialize CSS?

O Materialize CSS provê um sistema de componentes e grid fundamentado no Material Design da Google:
- Grid de 12 colunas responsivo e simples (`.row`, `.col.s12.m6.l4`).
- Padrões visuais conhecidos: cartões (`.card`), botões de elevação (`.btn`), inputs de texto flotantes (`.input-field`), tabelas e coleções (`.collection`).
- Efeito de onda Material (`.waves-effect`).

---

## 2. Paleta de Cores e Aplicação da Cor Primária `#bf0087`

A cor primária do projeto é `#bf0087`. Para manter harmonia e conformidade com WCAG:

| Nome do Token | Valor Hex | Uso Principal |
| :--- | :--- | :--- |
| `--color-primary` | `#bf0087` | Botões principais, links, bordas de foco, topo de cards |
| `--color-primary-hover` | `#a60075` | Hover e active em botões e elementos interativos |
| `--color-primary-light` | `#fdf2f9` | Fundos de cards selecionados, chips, badges sutis |
| `--color-text-on-primary` | `#ffffff` | Texto sobre o fundo primário (Contraste 5.4:1 - WCAG AA) |
| `--color-text-main` | `#1e293b` | Texto principal sobre fundo claro |
| `--color-error` | `#c2185b` / `#d32f2f` | Mensagens e bordas de erro com contraste |

---

## 3. Sobrescrita de Estilos do Materialize CSS

Crie o arquivo `src/styles/materialize-custom.css` para aplicar o tema oficial:

```css
:root {
  --primary-color: #bf0087;
  --primary-color-hover: #a60075;
  --primary-color-light: #fdf2f9;
  --text-on-primary: #ffffff;
}

/* Botões do Materialize com a cor primária */
.btn, .btn-large, .btn-small, .btn-floating {
  background-color: var(--primary-color) !important;
  color: var(--text-on-primary) !important;
  border-radius: 6px;
  font-weight: 600;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(191, 0, 135, 0.2);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.btn:hover, .btn-large:hover, .btn-small:hover, .btn-floating:hover {
  background-color: var(--primary-color-hover) !important;
  box-shadow: 0 4px 8px rgba(191, 0, 135, 0.35);
}

.btn:focus, .btn-large:focus {
  outline: 2px solid #000;
  outline-offset: 2px;
}

/* Links */
a {
  color: var(--primary-color);
  text-decoration: underline;
}

a:hover {
  color: var(--primary-color-hover);
}

/* Formulários do Materialize */
.input-field input[type=text]:focus + label,
.input-field input[type=email]:focus + label,
.input-field input[type=password]:focus + label,
.input-field textarea:focus + label {
  color: var(--primary-color) !important;
}

.input-field input[type=text]:focus,
.input-field input[type=email]:focus,
.input-field input[type=password]:focus,
.input-field textarea:focus {
  border-bottom: 2px solid var(--primary-color) !important;
  box-shadow: 0 1px 0 0 var(--primary-color) !important;
}

/* Navbar / Cabeçalho */
nav {
  background-color: var(--primary-color) !important;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

/* Indicadores de progresso */
.progress .determinate,
.progress .indeterminate {
  background-color: var(--primary-color) !important;
}
```

---

## 4. Grid Mobile First no Materialize

O sistema de grid deve ser sempre estruturado a partir da menor resolução:

```html
<div class="container">
  <div class="row">
    <!-- Em telas móveis (s) ocupa 12 colunas (100%) -->
    <!-- Em tablets (m) ocupa 6 colunas (50%) -->
    <!-- Em desktops (l) ocupa 4 colunas (33.3%) -->
    <div class="col s12 m6 l4">
      <div class="card">
        <div class="card-content">
          <span class="card-title">Card Responsivo</span>
          <p>Conteúdo adaptado para todos os dispositivos.</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 5. Resolução de Conflitos Tecnológicos

- **Evite colisão de resets**: O Materialize CSS inclui Normalize.css embutido. Ao importar o Materialize, certifique-se de não carregar outros resets concorrentes.
- **Classes de Grid**: Use `.row` e `.col` do Materialize para estruturação dos layouts.
- **Evitar bibliotecas duplicadas**: Não instalar Bootstrap ou Semantic UI em conjunto com Materialize.
