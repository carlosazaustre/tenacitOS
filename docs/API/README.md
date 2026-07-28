# Regras para as APIs

Código: ARC-004
Versão: 0.1

## Objetivo de compatibilidade

As telas atuais devem continuar funcionando durante a proteção do sistema. Preserve endereço, método e formato de resposta de uma rota sempre que isso não perpetuar uma falha de segurança.

## Caminho padrão

`rota -> sessão -> autorização -> serviço de aplicação -> adaptador -> auditoria`

Uma rota não deve acessar diretamente arquivo, SQLite, shell, Docker, OpenClaw ou integração externa.

## Contexto obrigatório

Toda operação interna recebe:

- `user_id`;
- `tenant_id`;
- `role`;
- `correlation_id`;
- origem da solicitação;
- aprovação associada, quando necessária.

## Operações existentes

| Grupo atual | Tratamento |
| --- | --- |
| agentes, sessões, skills, memória, relatórios e busca | adaptar para leitura por empresa |
| atividades, custos, analytics e notificações | manter contrato e migrar persistência |
| arquivos e mídia | resolver identificador lógico em pasta permitida |
| cron | validar identificador e usar executor protegido |
| monitoramento, health e logs | coletor Docker/host somente leitura |
| terminal, Git, ações e serviços | manter tela; substituir execução livre |
| autenticação | manter fluxo visual; usar identidade individual |

## Efeitos externos

- Toda chamada que possa ser repetida usa chave de idempotência.
- Timeout não é confirmação de falha nem de sucesso; o estado precisa ser consultado.
- Retentativa ocorre pela fila, com limite e espaçamento.
- Uma alteração aprovada executa exatamente a versão aprovada.
