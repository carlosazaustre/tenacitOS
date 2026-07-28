# Aprovação humana e autonomia dos agentes

Código: SEC-002
Versão: 0.1
Status: obrigatório

## Regra central

Se a ação representar a empresa diante de uma pessoa, cliente, fornecedor, sistema externo ou compromisso formal, ela exige aprovação humana. A IA pode preparar o conteúdo, mas não pode enviá-lo ou efetivá-lo sozinha.

## Estados

```mermaid
stateDiagram-v2
    [*] --> proposed
    proposed --> approval_pending
    approval_pending --> approved
    approval_pending --> rejected
    approved --> executing
    executing --> completed
    executing --> failed
    failed --> retry_pending
```

## Conteúdo de uma solicitação

- empresa;
- autor da proposta;
- ação exata;
- destino;
- conteúdo ou alteração que será aplicada;
- risco e justificativa;
- data de expiração;
- aprovador permitido;
- identificador único para impedir duplicação.

## Regras

- O agente que propõe nunca pode aprovar.
- Aprovação não pode ser inferida de silêncio ou mensagem ambígua.
- Alterar conteúdo, destino, prazo, responsável ou valor após aprovação invalida a decisão anterior.
- Toda decisão registra quem, quando, canal e versão do conteúdo.
- A aprovação expira e não pode ser reaproveitada para outra ação.
- Falha externa coloca a ação na fila; uma nova tentativa não duplica o efeito.
- Cancelamento e reprocessamento de gerente ficam limitados à própria empresa.
- Parar o sistema inteiro é ação exclusiva de Sergio.

## Canais

O painel próprio é a fonte do estado. O WhatsApp pode avisar e receber a decisão, mas a mensagem deve ser vinculada a uma solicitação existente e autenticada.
