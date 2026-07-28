# Isolamento entre empresas

Código: SEC-001
Versão: 0.1
Status: obrigatório

“Empresa” é o limite de segurança do sistema. Nenhum recurso é considerado pronto sem teste de isolamento.

## Papéis iniciais

| Papel | Alcance |
| --- | --- |
| Administrador global — Sergio e Viviani | Visão das três empresas, configuração e auditoria global |
| Aprovador de negócio — Sergio | Aprovação de ações sensíveis, salvo delegação explícita |
| Gerente — Matheus, Talita ou Chicão | Operação, auditoria e reprocessamento apenas da própria empresa |
| Agente | Ferramentas e dados da empresa à qual a execução pertence |
| Serviço técnico | Somente a operação específica concedida, sem acesso humano |

## Regras de dados

- Toda tabela operacional inclui `tenant_id`.
- Toda execução, aprovação, documento, tarefa, sessão e evento de auditoria inclui `tenant_id`.
- A empresa é derivada da sessão autenticada; a tela não escolhe livremente esse valor.
- Consultas comuns sempre filtram uma empresa.
- A visão consolidada é uma permissão explícita de administrador.
- A proteção do Supabase deve bloquear no banco uma consulta indevida, mesmo que a aplicação tenha erro.
- Cache, filas, arquivos e logs também usam separação por empresa.

## OpenClaw e arquivos

- O sistema mantém um cadastro de empresa para instância/workspace autorizado do OpenClaw.
- Caminhos físicos nunca são recebidos diretamente da tela.
- O adaptador resolve um identificador lógico para uma pasta permitida.
- Documentações importantes são montadas ou abertas em modo somente leitura.
- Uma empresa não pode enumerar workspaces, agentes, sessões ou arquivos de outra.

## Teste mínimo obrigatório

Para cada nova função:

1. criar empresa A e empresa B;
2. criar usuários e dados equivalentes;
3. provar que A lê e altera apenas A;
4. provar que B lê e altera apenas B;
5. provar que um identificador conhecido de B continua inacessível para A;
6. provar que o administrador tem visão consolidada auditada;
7. registrar evidência automatizada.
