# Requisitos vigentes do Ecossistema S.O.P.

Código: PRD-001
Versão: 0.1
Data: 28/07/2026
Status: base para desenvolvimento

## Prioridade das fontes

1. Respostas posteriores do Sergio e questionário de 11/07/2026.
2. Contrato do Ecossistema de IA, para limites comerciais e entregáveis.
3. Código do tenacitOS, para o que já existe e deve ser aproveitado.
4. Relatório real da VPS coletado em 28/07/2026.
5. Documentos de próximos passos anteriores, apenas como histórico.

## Objetivo inicial

Centralizar gestão executiva, comercial e financeira, com foco em processos, tarefas, prazos e demandas recebidas pelo WhatsApp. A interface e as funções existentes no tenacitOS formam a base do produto.

## Pessoas e empresas

- Sergio e Viviani: acesso administrativo global.
- Matheus, Talita e Chicão: acesso somente à empresa sob sua gestão.
- Cada empresa é um espaço isolado. Dados, documentos, execuções e auditoria não podem atravessar esse limite.
- Sergio mantém a visão consolidada dos três negócios.
- A equivalência de acesso administrativo entre Sergio e Viviani não altera, por si só, a autoridade de aprovação descrita abaixo.

## Decisões funcionais confirmadas

- Migrar integralmente o InCicle para o Monday, buscando preservar todos os dados tecnicamente recuperáveis.
- Monday será o destino operacional de tarefas.
- Obsidian será a base visual do time e a fonte de verdade dos processos, acessada por MCP na VPS.
- A IA poderá consultar documentos autorizados.
- Documentações importantes serão somente leitura.
- Toda demanda recebida por WhatsApp deverá gerar registro e tarefa para a área correspondente.
- Quando uma integração falhar: registrar, alertar, enfileirar e tentar novamente sem duplicar o efeito.

## Ações automáticas

Podem ocorrer sem aprovação quando respeitarem empresa, permissão e limites:

- ler, classificar e resumir;
- registrar informações;
- detectar pendências e gerar alertas;
- criar rascunhos e sugestões;
- sugerir e criar tarefas;
- atualizar campos não sensíveis de tarefas.

## Ações que exigem aprovação

- enviar e-mail externo;
- responder WhatsApp;
- alterar CRM ou Monday de forma sensível;
- alterar prazo, responsável ou estado sensível;
- apagar dados;
- movimentar valores, aprovar compra ou alterar contrato;
- alterar permissões;
- usar credenciais sensíveis;
- publicar ou assinar qualquer conteúdo que represente a empresa;
- reiniciar ou parar serviços que afetem a operação.

Sergio é o aprovador de negócio definido no questionário. Delegações futuras devem ser explícitas e auditadas.

## Auditoria adotada

Até decisão contrária:

- Sergio e Viviani consultam a auditoria global por serem administradores.
- Cada gerente consulta e reprocessa apenas eventos da própria empresa.
- Somente Sergio pode pausar o sistema inteiro.
- Nenhum usuário pode apagar ou alterar um registro de auditoria.

## Pontos ainda dependentes de validação

- Limites técnicos e qualidade da exportação integral do InCicle.
- Solução e fornecedor de WhatsApp.
- Protocolo e fornecedor das caixas de e-mail corporativas.
- Pastas exatas liberadas no NP/OneDrive.
- Política de retenção de documentos, mensagens e auditoria.
- Lista definitiva de campos do Monday considerados sensíveis.
