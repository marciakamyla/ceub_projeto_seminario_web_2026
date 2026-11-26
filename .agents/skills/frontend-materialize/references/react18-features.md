# Recursos do React 18: Guia e Boas Práticas

O React 18 introduziu mudanças essenciais no mecanismo de renderização com o modelo concorrente (*Concurrent React*).

---

## 1. createRoot e Modo Estrito (StrictMode)

No React 18, o ponto de entrada da aplicação utiliza `createRoot`:

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Elemento root não encontrado');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

> **Atenção ao StrictMode**: Em ambiente de desenvolvimento, o `StrictMode` monta os componentes duas vezes para detectar efeitos colaterais impuros. Seus `useEffect` devem sempre possuir função de limpeza (*cleanup function*) quando fizerem assinaturas, timers ou ouvintes de eventos.

---

## 2. Automatic Batching

No React 17 e versões anteriores, o React só agrupava atualizações de estado dentro de manipuladores de eventos de clique/teclado.
No React 18, o **Automatic Batching** agrupa atualizações dentro de:
- Promessas (`fetch`, `then`)
- `setTimeout` / `setInterval`
- Manipuladores de eventos nativos

```tsx
// Ambas as atualizações disparam apenas UMA única re-renderização
const fetchData = async () => {
  const res = await api.get('/user');
  setUser(res.data);
  setLoading(false);
};
```

---

## 3. Transições Concorrentes (`useTransition`)

Diferencie o que é **urgente** (digitação, clique imediato, hover) do que é **não-urgente/transição** (atualização de lista, troca de aba, busca pesada).

```tsx
import { useState, useTransition } from 'react';

export function TabContainer() {
  const [tab, setTab] = useState<'home' | 'relatorios' | 'graficos'>('home');
  const [isPending, startTransition] = useTransition();

  function selectTab(nextTab: 'home' | 'relatorios' | 'graficos') {
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <div>
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        <button
          onClick={() => selectTab('home')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium ${tab === 'home' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
        >
          Início
        </button>
        <button
          onClick={() => selectTab('relatorios')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium ${tab === 'relatorios' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
        >
          Relatórios
        </button>
      </div>

      <div className="mt-4">
        {isPending ? (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span className="animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
            Carregando visualização...
          </div>
        ) : (
          <div>{/* Conteúdo da aba selecionada */}</div>
        )}
      </div>
    </div>
  );
}
```

---

## 4. `useDeferredValue`

Útil quando um componente filho é pesado e depende de um valor recebido via props de um componente pai:

```tsx
import { useDeferredValue, memo } from 'react';

const HeavyChartList = memo(function HeavyChartList({ search }: { search: string }) {
  // Lista pesada filtrada por search
  return <div>{/* renderização computacionalmente pesada */}</div>;
});

export function Dashboard({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query);

  return (
    <div className="relative">
      <HeavyChartList search={deferredQuery} />
    </div>
  );
}
```

---

## 5. `useId` para Formulários e Acessibilidade

Evita conflitos de IDs quando o mesmo componente é renderizado múltiplas vezes na tela:

```tsx
import { useId } from 'react';

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}

export function CheckboxField({ label, checked, onChange, description }: CheckboxFieldProps) {
  const id = useId();
  const descId = useId();

  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        aria-describedby={description ? descId : undefined}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1 cursor-pointer"
      />
      <div className="text-sm">
        <label htmlFor={id} className="font-medium text-gray-900 cursor-pointer select-none">
          {label}
        </label>
        {description && (
          <p id={descId} className="text-gray-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
```

---

## 6. Suspense com Carregamento Inteligente

Use `Suspense` em torno de carregamentos assíncronos (`React.lazy`) ou bibliotecas de dados (como TanStack Query / SWR):

```tsx
import React, { Suspense } from 'react';

const ReportDashboard = React.lazy(() => import('./pages/ReportDashboard'));

export function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[400px] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      }
    >
      <ReportDashboard />
    </Suspense>
  );
}
```
