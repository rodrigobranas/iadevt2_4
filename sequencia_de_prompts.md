1 - /criar-prd implementar uma funcionalidade para fazer uma comparação entre os planos das ferramentas mais relevantes de AI para devs do mercado. Essa comparação deve ser feita por meio de uma barra (do tipo slider) onde o usuário arrasta selecionando quantos dólares quer   gastar (entre $0 e $200), conforme arrasta devem ser exibidos em quatro colunas os planos disponíveis em cada ferramenta (faça apenas para copilot, cursor, claude cod   e windsurf). Conforme arrasta para o lado direito, em  direção aos $200, vai mostrando mais opções de planos

2 - 

  1. Onde será implementada - Site próprio, portal existente ou
  ferramenta standalone?
  existe uma pasta @frontend, implemente lá, use o mesmo, já existe, não crie outro
  
  2. Ações do usuário - Além de comparar, poderá assinar diretamente?
  claro que não, é só para comparar
  
  3. Métricas de sucesso - Como medir o sucesso?
  esqueça métricas, não precisamos

  4. Público-alvo - Devs individuais, times ou ambos?
  ambos

  5. Informações extras - Que detalhes além do preço mostrar?
  mostre os pontos mais relevantes sobre os planos, além do nome e preço cite a quantidade de requisições, modelos disponíveis, informações sobre privicidade

  6. Moedas - Apenas USD ou múltiplas moedas?
  somente dólar

  7. Incrementos do slider - Contínuo ou valores específicos?
  pode incrementar de 10 em 10

  8. Filtro - Mostrar só o que cabe no orçamento ou todos?
  mostra sempre tudo que cabe no orçamento selecionado

  9. Pagamento - Como tratar planos mensais vs anuais?
  somente plano mensal

  10. Fonte de dados - Hardcoded ou APIs?
  os dados devem vir do backend, que está em @backend, já existe o projeto, use o mesmo

  11. Atualização - Frequência de atualização dos preços?
  não precisa, faça hardcoded, pegue os dados uma vez e deixe em memória

  12. Planos enterprise - Incluir ou não?
  pode incluir, mas faça algum filtro de seleção para chavear entre planos individuais e enterprise

  13. Dispositivos - Mobile ou desktop first?
  suporte responsivo mobiel

  14. Comparação detalhada - Expandir para ver features?
  não precisa expandir

  15. Estado vazio - O que mostrar quando não há planos no range?
  não mostre nada
  
  3 - /criar-techspec @tasks/prd-comparacao-planos-ai/prd.md

  4 - /criar-tarefas prd-comparacao-planos-ai  

  5 - não vai rolar, é uma implementação simples, faça em apenas 3 tarefas   

6 - execute a tarefa @tasks/prd-comparacao-planos-ai/1_backend_api.md

7 - /executar-tarefa prd-comparacao-planos-ai @tasks/prd-comparacao-planos-ai/2_frontend_interface.md USE CONTEXT7 MCP se precisar saber mais sobre as bibliotecas como shadcn    

8 - /executar-tarefa prd-comparacao-planos-ai @tasks/prd-comparacao-planos-ai/3_integracao_testes.md USE playwright mcp para testar  
