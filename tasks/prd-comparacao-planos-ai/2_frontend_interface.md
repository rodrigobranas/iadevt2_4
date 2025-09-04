---
status: pending
parallelizable: true
blocked_by: []
---

<task_context>
<domain>frontend/ui</domain>
<type>implementation</type>
<scope>core_feature</scope>
<complexity>medium</complexity>
<dependencies>react_tailwind</dependencies>
<unblocks>3.0</unblocks>
</task_context>

# Tarefa 2.0: Frontend React - Interface Completa

## Visão Geral
Desenvolver interface completa em React para comparação de planos de ferramentas AI. A interface deve incluir tabela comparativa responsiva, slider de orçamento ($0-$200), filtro de segmentação (Individual/Enterprise) e gerenciamento de estado eficiente. Utilizar Tailwind CSS e componentes Shadcn já instalados no projeto.

## Requisitos
- React com componentes funcionais e hooks
- Tailwind CSS para estilização
- Componentes Shadcn/ui já disponíveis
- Design responsivo mobile-first
- Acessibilidade WCAG 2.1 Level AA
- Cache client-side após primeira requisição

## Subtarefas

### 2.1 Criar Hook de Gerenciamento de Estado
- [ ] Criar arquivo `frontend/src/hooks/usePlans.js`
- [ ] Implementar estado para planos, filtros e loading
- [ ] Criar função para buscar dados da API
- [ ] Implementar cache em memória após primeira requisição
- [ ] Adicionar lógica de filtragem client-side
- [ ] Gerenciar estados de erro e loading

### 2.2 Desenvolver Componente Principal
- [ ] Criar arquivo `frontend/src/components/plans/PlanComparison.jsx`
- [ ] Estruturar layout com grid/flexbox responsivo
- [ ] Integrar hook usePlans para gerenciamento de estado
- [ ] Orquestrar renderização dos sub-componentes
- [ ] Implementar tratamento de estados (loading, error, empty)
- [ ] Adicionar meta tags e título da página

### 2.3 Implementar Tabela Comparativa
- [ ] Criar arquivo `frontend/src/components/plans/PlanTable.jsx`
- [ ] Desenvolver layout de tabela para desktop
- [ ] Criar arquivo `frontend/src/components/plans/PlanCard.jsx` para mobile
- [ ] Implementar scroll horizontal em mobile
- [ ] Adicionar formatação de moeda (USD)
- [ ] Exibir todos os campos: nome, preço, requisições, modelos, privacidade
- [ ] Aplicar design system com cores e tipografia consistentes

### 2.4 Criar Slider de Orçamento
- [ ] Criar arquivo `frontend/src/components/plans/BudgetSlider.jsx`
- [ ] Implementar slider com range $0-$200 (incrementos de $10)
- [ ] Exibir valor selecionado em tempo real
- [ ] Integrar com Shadcn Slider component
- [ ] Adicionar labels e aria-labels para acessibilidade
- [ ] Aplicar callback onChange para filtragem
- [ ] Estilizar com Tailwind para match do design system

### 2.5 Desenvolver Filtro de Segmentação
- [ ] Criar arquivo `frontend/src/components/plans/SegmentFilter.jsx`
- [ ] Implementar toggle/tabs para Individual e Enterprise
- [ ] Utilizar componente Tabs do Shadcn
- [ ] Manter estado sincronizado com hook principal
- [ ] Aplicar visual feedback para opção ativa
- [ ] Garantir navegação por teclado

### 2.6 Criar Service de Comunicação
- [ ] Criar arquivo `frontend/src/services/planService.js`
- [ ] Implementar função fetchPlans() com fetch nativo
- [ ] Adicionar tratamento de erros de rede
- [ ] Configurar base URL para API backend
- [ ] Implementar construção de query string para filtros
- [ ] Adicionar timeout para requisições

## Sequenciamento
- **Bloqueado por**: Nenhuma tarefa
- **Desbloqueia**: Tarefa 3.0 (Integração e Testes)
- **Paralelizável**: Sim, pode ser executada em paralelo com Tarefa 1.0

## Detalhes de Implementação

### Estrutura de Componentes
```
PlanComparison (principal)
├── BudgetSlider
├── SegmentFilter
└── PlanTable
    └── PlanCard (mobile)
```

### Estado do Hook usePlans
```javascript
const usePlans = () => {
  const [state, setState] = useState({
    plans: [],
    filteredPlans: [],
    loading: false,
    error: null,
    filters: {
      budget: 50,
      segment: 'individual'
    }
  });
  
  // Lógica de fetch, cache e filtragem
  return { ...state, updateBudget, updateSegment };
}
```

### Breakpoints Responsivos
- Mobile: < 640px (cards empilhados)
- Tablet: 640px - 1024px (grid 2 colunas)
- Desktop: > 1024px (tabela horizontal completa)

### Paleta de Cores (Tailwind)
- Background: bg-gray-50 dark:bg-gray-900
- Cards: bg-white dark:bg-gray-800
- Borders: border-gray-200 dark:border-gray-700
- Primary: bg-blue-600 hover:bg-blue-700
- Text: text-gray-900 dark:text-gray-100

## Critérios de Sucesso
- [ ] Interface renderizando em http://localhost:5173
- [ ] Tabela exibindo todos os planos corretamente
- [ ] Slider filtrando planos por orçamento em tempo real
- [ ] Toggle de segmentação alternando entre Individual/Enterprise
- [ ] Layout responsivo funcionando em mobile, tablet e desktop
- [ ] Navegação completa por teclado (Tab, Arrow keys)
- [ ] Contraste adequado para acessibilidade (4.5:1 mínimo)
- [ ] Loading state durante fetch inicial
- [ ] Tratamento de erros com mensagem amigável
- [ ] Cache funcionando para evitar re-fetch desnecessário
- [ ] Sem erros no console do navegador
- [ ] Performance adequada (First Contentful Paint < 2s)