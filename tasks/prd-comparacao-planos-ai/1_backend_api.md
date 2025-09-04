---
status: pending
parallelizable: true
blocked_by: []
---

<task_context>
<domain>backend/api</domain>
<type>implementation</type>
<scope>core_feature</scope>
<complexity>medium</complexity>
<dependencies>node_express</dependencies>
<unblocks>3.0</unblocks>
</task_context>

# Tarefa 1.0: Backend API - Implementação Completa

## Visão Geral
Implementar API REST completa no backend Node.js/Express para fornecer dados de planos de ferramentas AI com suporte a filtragem por orçamento e segmentação. A API deve servir dados hardcoded de 4 ferramentas (Copilot, Cursor, Claude Code e Windsurf) com seus respectivos planos individuais e empresariais.

## Requisitos
- Node.js e Express já configurados no projeto
- TypeScript para todo código backend
- Estrutura MVC com separação clara de responsabilidades
- Dados hardcoded (sem necessidade de banco de dados)
- Suporte a CORS para consumo pelo frontend

## Subtarefas

### 1.1 Criar Estrutura de Tipos TypeScript
- [ ] Criar arquivo `backend/src/types/plan.types.ts`
- [ ] Definir interface Plan com todos os campos necessários
- [ ] Definir interface PlanFilters para parâmetros de busca
- [ ] Definir interface PlanResponse para resposta da API
- [ ] Adicionar enum para ferramentas e segmentos

### 1.2 Implementar Repository com Dados Hardcoded
- [ ] Criar arquivo `backend/src/repositories/plan.repository.ts`
- [ ] Criar arquivo `backend/src/data/plans.data.ts` com dados de todas as ferramentas
- [ ] Implementar método findAll() para retornar todos os planos
- [ ] Implementar método findById() para buscar plano específico
- [ ] Garantir dados completos para Copilot, Cursor, Claude Code e Windsurf

### 1.3 Desenvolver Service Layer
- [ ] Criar arquivo `backend/src/services/plan.service.ts`
- [ ] Implementar método getPlans() com lógica de filtragem por budget
- [ ] Implementar filtragem por segment (individual/enterprise)
- [ ] Adicionar método getPlanById() para detalhes específicos
- [ ] Implementar método getAvailableTools() para listar ferramentas

### 1.4 Criar Controller e Validações
- [ ] Criar arquivo `backend/src/controllers/plan.controller.ts`
- [ ] Implementar handler para GET /api/plans com query parameters
- [ ] Implementar handler para GET /api/plans/:id
- [ ] Implementar handler para GET /api/plans/tools
- [ ] Adicionar validação de parâmetros (budget >= 0, segment válido)
- [ ] Implementar tratamento de erros com status codes apropriados

### 1.5 Configurar Rotas Express
- [ ] Criar arquivo `backend/src/routes/plan.router.ts`
- [ ] Definir todas as rotas do módulo de planos
- [ ] Configurar middlewares necessários
- [ ] Integrar router no arquivo principal `backend/src/index.ts`
- [ ] Testar endpoints com ferramentas como Postman ou curl

## Sequenciamento
- **Bloqueado por**: Nenhuma tarefa
- **Desbloqueia**: Tarefa 3.0 (Integração e Testes)
- **Paralelizável**: Sim, pode ser executada em paralelo com Tarefa 2.0

## Detalhes de Implementação

### Estrutura de Dados dos Planos
```typescript
const plansData = [
  // Copilot
  { id: 'github-copilot-individual', name: 'GitHub Copilot Individual', price: 10, segment: 'individual' },
  { id: 'github-copilot-business', name: 'GitHub Copilot Business', price: 19, segment: 'enterprise' },
  
  // Cursor
  { id: 'cursor-free', name: 'Cursor Free', price: 0, segment: 'individual' },
  { id: 'cursor-pro', name: 'Cursor Pro', price: 20, segment: 'individual' },
  { id: 'cursor-business', name: 'Cursor Business', price: 40, segment: 'enterprise' },
  
  // Claude Code
  { id: 'claude-code-free', name: 'Claude Code Free', price: 0, segment: 'individual' },
  { id: 'claude-code-pro', name: 'Claude Code Pro', price: 20, segment: 'individual' },
  
  // Windsurf
  { id: 'windsurf-free', name: 'Windsurf Free', price: 0, segment: 'individual' },
  { id: 'windsurf-pro', name: 'Windsurf Pro', price: 10, segment: 'individual' },
  { id: 'windsurf-team', name: 'Windsurf Team', price: 30, segment: 'enterprise' }
]
```

### Endpoints da API
- `GET /api/plans` - Lista todos os planos com filtros opcionais
- `GET /api/plans/:id` - Retorna detalhes de um plano específico
- `GET /api/plans/tools` - Lista ferramentas disponíveis

### Formato de Resposta
```json
{
  "plans": [...],
  "meta": {
    "total": 10,
    "filtered": 5,
    "timestamp": "2025-01-04T12:00:00Z"
  }
}
```

## Critérios de Sucesso
- [ ] API respondendo em http://localhost:3001/api/plans
- [ ] Filtragem por budget funcionando corretamente (ex: ?maxBudget=20)
- [ ] Filtragem por segment funcionando (ex: ?segment=individual)
- [ ] Combinação de filtros operacional (ex: ?maxBudget=30&segment=enterprise)
- [ ] Tratamento de erros retornando status codes apropriados
- [ ] Logs estruturados para debugging
- [ ] Código TypeScript sem erros de compilação
- [ ] Estrutura preparada para futura migração para banco de dados