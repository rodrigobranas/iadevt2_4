# Especificação Técnica - Comparação de Planos de Ferramentas AI

## Resumo Executivo

Esta especificação detalha a implementação de um sistema de comparação de planos de ferramentas AI (Copilot, Cursor, Claude Code e Windsurf) integrado ao projeto "IA para Devs". A solução consiste em uma API REST no backend Node.js/Express fornecendo dados hardcoded de planos, consumida por uma interface React responsiva com tabela comparativa, filtro de orçamento via slider e segmentação Individual/Enterprise. A arquitetura prioriza simplicidade, manutenibilidade e escalabilidade futura, seguindo os padrões estabelecidos do projeto com TypeScript, Tailwind CSS e componentes funcionais React.

## Arquitetura do Sistema

### Visão Geral dos Componentes

**Backend (Node.js/Express):**
- `PlanController`: Gerencia requisições HTTP e validações de entrada
- `PlanService`: Contém lógica de negócio e filtragem de planos
- `PlanRepository`: Fornece dados hardcoded de planos (preparado para futura persistência)
- `PlanRouter`: Define rotas e middlewares da API

**Frontend (React):**
- `PlanComparison`: Componente principal que orquestra a funcionalidade
- `PlanTable`: Renderiza tabela comparativa responsiva
- `BudgetSlider`: Controle de orçamento ($0-$200)
- `SegmentFilter`: Toggle para Individual/Enterprise
- `PlanCard`: Card individual de plano para visualização mobile
- `usePlans`: Hook customizado para gerenciamento de estado e API calls

**Fluxo de Dados:**
1. Frontend faz requisição GET para `/api/plans` com parâmetros de filtro
2. Backend processa filtros e retorna planos correspondentes
3. Frontend armazena em cache local e renderiza interface
4. Interações do usuário disparam re-filtragem client-side com dados em cache

## Design de Implementação

### Interfaces Principais

**TypeScript - Backend:**

```typescript
// src/types/plan.types.ts
interface Plan {
  id: string;
  name: string;
  tool: 'copilot' | 'cursor' | 'claude-code' | 'windsurf';
  price: number;
  currency: 'USD';
  billing: 'monthly';
  requests: number | 'unlimited';
  models: string[];
  privacy: string;
  segment: 'individual' | 'enterprise';
  features?: string[];
}

interface PlanFilters {
  maxBudget?: number;
  segment?: 'individual' | 'enterprise';
}

interface PlanResponse {
  plans: Plan[];
  meta: {
    total: number;
    filtered: number;
    timestamp: string;
  };
}
```

**TypeScript - Frontend:**

```typescript
// src/types/plan.types.ts
interface UsePlansState {
  plans: Plan[];
  filteredPlans: Plan[];
  loading: boolean;
  error: string | null;
  filters: {
    budget: number;
    segment: 'individual' | 'enterprise';
  };
}

interface PlanTableProps {
  plans: Plan[];
  loading: boolean;
}

interface BudgetSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}
```

### Modelos de Dados

**Estrutura de Dados Hardcoded (Backend):**

```typescript
const PLANS_DATA: Plan[] = [
  {
    id: 'github-copilot-individual',
    name: 'GitHub Copilot Individual',
    tool: 'copilot',
    price: 10,
    currency: 'USD',
    billing: 'monthly',
    requests: 'unlimited',
    models: ['GPT-4', 'Codex'],
    privacy: 'Code snippets sent to GitHub',
    segment: 'individual',
    features: ['IDE integration', 'Code completion', 'Chat assistance']
  },
  {
    id: 'cursor-pro',
    name: 'Cursor Pro',
    tool: 'cursor',
    price: 20,
    currency: 'USD',
    billing: 'monthly',
    requests: 2000,
    models: ['GPT-4', 'Claude 3.5'],
    privacy: 'Local-first, optional cloud sync',
    segment: 'individual'
  },
  // ... mais planos
];
```

### Endpoints de API

**GET /api/plans**
- Descrição: Retorna lista de planos filtrada
- Query Parameters:
  - `maxBudget` (number, opcional): Orçamento máximo em USD
  - `segment` (string, opcional): 'individual' ou 'enterprise'
- Response: `PlanResponse` (200 OK)
- Errors: 400 (parâmetros inválidos), 500 (erro servidor)

**GET /api/plans/:id**
- Descrição: Retorna detalhes de um plano específico
- Path Parameters:
  - `id` (string): ID único do plano
- Response: `Plan` (200 OK) ou 404 (não encontrado)

**GET /api/plans/tools**
- Descrição: Retorna lista de ferramentas disponíveis
- Response: `{ tools: string[] }` (200 OK)

## Pontos de Integração

### API Backend Existente

- Integração com Express server em `backend/src/index.ts`
- Reutilização de configuração CORS e middlewares existentes
- Compartilhamento de error handler global
- Uso de dotenv para configurações

### Frontend React Existente

- Integração com App.jsx como ponto de entrada
- Reutilização de configuração Tailwind e tema
- Uso de padrão de fetch existente para API calls
- Compartilhamento de utils (cn function) para classes CSS

## Abordagem de Testes

### Testes Unitários

**Backend:**
- `PlanService.test.ts`: Testar lógica de filtragem por budget e segment
- `PlanController.test.ts`: Validar tratamento de parâmetros e responses
- `PlanRepository.test.ts`: Verificar integridade dos dados hardcoded
- Mock de requisições HTTP com supertest

**Frontend:**
- `usePlans.test.tsx`: Testar hook com React Testing Library
- `BudgetSlider.test.tsx`: Verificar interações e callbacks
- `PlanTable.test.tsx`: Testar renderização com diferentes datasets
- `SegmentFilter.test.tsx`: Validar mudanças de estado
- Mock de fetch API com MSW (Mock Service Worker)

**Cenários Críticos:**
1. Filtragem com budget zero deve mostrar apenas planos gratuitos
2. Mudança de segment deve manter budget selecionado
3. Planos acima do budget não devem aparecer
4. Responsividade mobile com scroll horizontal
5. Cache deve persistir entre navegações

### Testes de Integração

**test/integration/plans.test.ts:**
- Testar fluxo completo de requisição e filtragem
- Validar formato de resposta da API
- Verificar headers CORS
- Testar limites de parâmetros (budget negativo, segment inválido)

**test/e2e/plan-comparison.test.tsx:**
- Fluxo completo de usuário ajustando filtros
- Verificar sincronização entre slider e tabela
- Testar navegação mobile
- Validar acessibilidade com screen readers

### Dependências Técnicas

**Bloqueantes:**
- Nenhuma dependência externa bloqueante
- Projeto base já configurado e funcional

**Nice to have (não bloqueantes):**
- Pode ser página única inicialmente
- Biblioteca de slider (use Shadcn que já está instalado)
- Biblioteca de tabela (use Shadcn que já está instalado)

## Monitoramento e Observabilidade

### Métricas e Logs

**Backend - Logging:**
```typescript
// Usar console com prefixos estruturados
console.log('[PlanAPI] Request received:', { 
  method, 
  path, 
  query, 
  timestamp: new Date().toISOString() 
});

console.error('[PlanAPI] Error:', {
  error: error.message,
  stack: error.stack,
  request: { method, path, query }
});
```

## Considerações Técnicas

### Decisões Principais

1. **Dados Hardcoded vs Database:**
   - Decisão: Usar dados hardcoded inicialmente
   - Justificativa: Simplicidade, sem necessidade de migrations, fácil manutenção
   - Trade-off: Menos flexível para atualizações frequentes
   - Alternativa rejeitada: SQLite/PostgreSQL (overhead desnecessário para MVP)

2. **Cache Client-side vs Server-side:**
   - Decisão: sem cache

3. **Componentes Custom vs Biblioteca UI:**
   - Decisão: Componentes custom com Tailwind e Shadcn
   - Justificativa: Controle total, sem dependências extras, alinhado com projeto
   - Trade-off: Mais código para manter
   - Alternativa rejeitada: Material-UI/Ant Design (bundle size, conflito de estilos)

4. **TypeScript no Frontend:**
   - Decisão: Manter JSX por enquanto, types via JSDoc se necessário
   - Justificativa: Consistência com código existente
   - Trade-off: Menos type safety
   - Migração futura: Converter para TSX quando todo projeto migrar

### Requisitos Especiais

**Acessibilidade:**
- WCAG 2.1 Level AA compliance
- Navegação completa via teclado
- ARIA labels em controles interativos
- Anúncio de mudanças para screen readers
- Contraste mínimo 4.5:1 para texto

### Conformidade com Padrões

**Backend (Node.js):**
- ✅ Todo código em TypeScript
- ✅ Uso de const ao invés de let
- ✅ Async/await para promises
- ✅ Import/export ES6
- ✅ Types explícitos, sem any
- ✅ Express para rotas REST
- ✅ Recursos no plural em inglês
- ✅ Status codes apropriados

**Frontend (React):**
- ✅ Componentes funcionais
- ✅ Hooks com prefixo "use"
- ✅ Estado próximo ao uso
- ✅ Props explícitas sem spread
- ✅ Tailwind para estilização
- ✅ Componentes < 300 linhas
- ⚠️ JSX ao invés de TSX (seguindo padrão existente)
- ⚠️ Sem React Query inicialmente (usar fetch nativo)

## Estrutura de Arquivos Final

```
backend/
├── src/
│   ├── index.ts (modificado)
│   ├── types/
│   │   └── plan.types.ts
│   ├── routes/
│   │   └── plan.router.ts
│   ├── controllers/
│   │   └── plan.controller.ts
│   ├── services/
│   │   └── plan.service.ts
│   ├── repositories/
│   │   └── plan.repository.ts
│   └── data/
│       └── plans.data.ts
└── test/
    ├── unit/
    │   ├── plan.service.test.ts
    │   └── plan.controller.test.ts
    └── integration/
        └── plans.test.ts

frontend/
├── src/
│   ├── App.jsx (modificado)
│   ├── types/
│   │   └── plan.types.js
│   ├── hooks/
│   │   └── usePlans.js
│   ├── components/
│   │   ├── plans/
│   │   │   ├── PlanComparison.jsx
│   │   │   ├── PlanTable.jsx
│   │   │   ├── PlanCard.jsx
│   │   │   ├── BudgetSlider.jsx
│   │   │   └── SegmentFilter.jsx
│   │   └── ui/ (existente)
│   └── services/
│       └── planService.js
└── test/
    └── components/
        └── plans/
            ├── PlanComparison.test.jsx
            └── usePlans.test.js
```
