# Integrações

Código: ARC-005
Versão: 0.1

| Sistema | Papel | Estado |
| --- | --- | --- |
| Monday | Fonte operacional de tarefas | destino confirmado |
| InCicle | Origem da migração | extrair integralmente quando tecnicamente possível |
| WhatsApp | Entrada, alerta e aprovação | fornecedor/solução pendente |
| NP/OneDrive | Documentos | pastas e permissões pendentes; importantes somente leitura |
| Obsidian via MCP | Fonte de verdade visual dos processos | papel confirmado |
| E-mail corporativo | Comunicação externa | fornecedor/protocolo pendente |
| Diretor Plus/Citel | Sistema operacional existente | contrato técnico pendente |

## Contrato comum

Cada integração deve:

- receber empresa e usuário autenticados;
- validar dados antes do envio;
- registrar identificador de correlação;
- usar chave contra duplicação;
- registrar solicitação e resultado;
- aplicar fila, limite e retentativa;
- nunca expor credencial ao agente;
- exigir aprovação conforme `docs/APPROVALS.md`;
- oferecer modo simulado no desenvolvimento.
