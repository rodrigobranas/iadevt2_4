---
status: pending
parallelizable: false
blocked_by: ["1.0", "2.0"]
---

<task_context>
<domain>integration/testing</domain>
<type>integration</type>
<scope>testing</scope>
<complexity>low</complexity>
<dependencies>jest_react_testing_library</dependencies>
<unblocks>deployment</unblocks>
</task_context>

# Tarefa 3.0: Integração Final e Testes

## Visão Geral
Realizar integração completa entre frontend e backend, implementar suite de testes para componentes críticos, validar requisitos de acessibilidade e responsividade, e preparar sistema para deploy. Esta tarefa garante que toda a funcionalidade está operacional e atende aos critérios de qualidade estabelecidos.

## Requisitos
- Backend API funcionando (Tarefa 1.0 completa)
- Frontend interface pronta (Tarefa 2.0 completa)
- Jest e React Testing Library configurados
- Ambiente de desenvolvimento local rodando
- Use Playwright MCP para testar E2E

## Subtarefas

### 3.1 Conectar Frontend com Backend
- [ ] Configurar URL da API no frontend (variável de ambiente)
- [ ] Testar requisição inicial ao carregar página
- [ ] Validar formato de resposta da API
- [ ] Verificar renderização correta dos dados na tabela
- [ ] Testar filtragem com parâmetros reais da API
- [ ] Confirmar CORS funcionando corretamente

### 3.2 Implementar Testes Unitários Backend
- [ ] Criar `backend/test/unit/plan.service.test.ts`
  - Testar filtragem por budget (0, 20, 50, 200)
  - Testar filtragem por segment
  - Testar combinação de filtros
  - Validar ordenação de resultados
- [ ] Criar `backend/test/unit/plan.controller.test.ts`
  - Testar validação de parâmetros
  - Verificar status codes (200, 400, 404, 500)
  - Testar tratamento de erros
- [ ] Executar testes com coverage > 70%

### 3.3 Implementar Testes Unitários Frontend
- [ ] Criar `frontend/test/components/plans/usePlans.test.js`
  - Testar estado inicial
  - Testar atualização de filtros
  - Verificar lógica de cache
  - Simular erros de rede
- [ ] Criar `frontend/test/components/plans/BudgetSlider.test.jsx`
  - Testar interação com slider
  - Verificar callbacks de onChange
  - Validar limites min/max
- [ ] Criar `frontend/test/components/plans/PlanTable.test.jsx`
  - Testar renderização com diferentes datasets
  - Verificar responsividade
  - Testar estados empty/loading
- [ ] Garantir coverage > 60% nos componentes principais

### 3.4 Testes de Integração End-to-End
- [ ] Criar `test/e2e/plan-comparison.test.js`
- [ ] Testar fluxo completo: carregar página → ajustar filtros → ver resultados
- [ ] Validar sincronização entre slider e tabela
- [ ] Testar mudança de segmentação mantendo budget
- [ ] Verificar persistência de filtros durante navegação
- [ ] Testar comportamento com rede lenta (throttling)
- [ ] Validar mensagens de erro quando API falha

### 3.5 Validação de Acessibilidade
- [ ] Executar audit com Lighthouse (score > 90)
- [ ] Testar navegação completa por teclado
- [ ] Verificar funcionamento com screen reader (NVDA/JAWS)
- [ ] Validar contraste de cores (WCAG AA)
- [ ] Testar zoom até 200% sem quebra de layout
- [ ] Verificar ARIA labels em todos os controles
- [ ] Confirmar anúncios de mudanças para screen readers

### 3.6 Testes de Responsividade
- [ ] Testar em iPhone SE (375px)
- [ ] Testar em iPad (768px)
- [ ] Testar em Desktop (1920px)
- [ ] Verificar scroll horizontal em tabela mobile
- [ ] Validar touch events no slider mobile
- [ ] Confirmar layout de cards em telas pequenas
- [ ] Testar orientação portrait/landscape

### 3.7 Ajustes Finais e Documentação
- [ ] Corrigir bugs encontrados durante testes
- [ ] Otimizar performance (bundle size, lazy loading)
- [ ] Adicionar comentários em código complexo
- [ ] Criar README com instruções de setup
- [ ] Documentar endpoints da API
- [ ] Preparar variáveis de ambiente de exemplo (.env.example)
- [ ] Verificar console sem warnings ou erros

## Sequenciamento
- **Bloqueado por**: Tarefas 1.0 e 2.0 (devem estar completas)
- **Desbloqueia**: Deploy para produção
- **Paralelizável**: Não, requer sistema completo funcionando

## Detalhes de Implementação

### Configuração de Testes
```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/test/setup.js'],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 60,
      lines: 70,
      statements: 70
    }
  }
};
```

### Cenários de Teste Críticos
1. **Budget Zero**: Deve mostrar apenas planos gratuitos
2. **Budget $200**: Deve mostrar todos os planos
3. **Segment Enterprise**: Deve filtrar apenas planos empresariais
4. **Sem Resultados**: Deve mostrar mensagem apropriada
5. **API Offline**: Deve mostrar erro e permitir retry
6. **Cache Hit**: Segunda requisição não deve chamar API

## Critérios de Sucesso
- [ ] Sistema completo funcionando em http://localhost:3001
- [ ] Todos os testes unitários passando (backend e frontend)
- [ ] Testes E2E executando sem falhas
- [ ] Score de acessibilidade Lighthouse > 90
- [ ] Zero erros no console em todos os navegadores
- [ ] Responsividade validada em 3+ dispositivos
- [ ] Coverage de testes > 70% backend, > 60% frontend
- [ ] Documentação completa para desenvolvedores
- [ ] Performance dentro dos limites estabelecidos
- [ ] CORS configurado e funcionando
- [ ] Filtros sincronizados entre frontend e backend
- [ ] Cache client-side reduzindo requisições
- [ ] Tratamento de erros com retry automático
- [ ] Sistema pronto para deploy