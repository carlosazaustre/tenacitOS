# Contrato com o OpenClaw

Código: ARC-003
Versão: 0.1
Status: obrigatório

## Objetivo

Preservar a integração já existente no tenacitOS sem permitir que uma rota web tenha acesso irrestrito ao host.

## O que será reutilizado

- descoberta de agentes pelo `openclaw.json`;
- leitura e transformação de sessões;
- cálculo de tokens e custos;
- leitura e parser de skills;
- cron, histórico e acionamento;
- memória, relatórios, mídia e arquivos;
- status e health checks;
- formatos atuais retornados às telas.

## Mudança estrutural mínima

O código atual acessa caminhos e executa comandos diretamente. Esse acesso será movido para um adaptador protegido. As rotas continuam chamando funções equivalentes, mas passam um contexto autenticado com empresa, usuário, papel e motivo.

## Capacidades separadas

| Capacidade | Exemplo | Regra |
| --- | --- | --- |
| Leitura | agentes, sessões, custos, memória | empresa obrigatória e pasta permitida |
| Escrita reversível | editar memória operacional autorizada | papel, versão anterior e auditoria |
| Execução | rodar cron ou reprocessar | lista fechada, limite e identificador único |
| Ação sensível | remover cron, reiniciar serviço, enviar mensagem | aprovação humana |
| Proibida | comando livre, caminho absoluto do usuário | nunca exposta |

## Ambientes

- Instância de desenvolvimento separada, sem memória nem credenciais reais.
- Instância de homologação separada da produção.
- Versão da imagem fixada por número e digest; não usar `latest`.
- Workspaces e mounts da documentação importante em modo somente leitura.
- A aplicação não roda como root e não recebe acesso amplo ao socket do Docker.

## Obsidian e MCP

Obsidian é a visão do time e fonte de verdade dos processos. Conteúdo recuperado via MCP é tratado como dado externo: pode informar o agente, mas não pode alterar permissões, ferramentas ou regras do sistema. Atualizações da base exigem fluxo específico e auditoria.
