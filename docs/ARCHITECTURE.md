# Arquitetura inicial

Código: ARC-002
Versão: 0.1
Status: proposta aprovada para a fundação

## Decisão

Começar como uma aplicação única e modular. Não dividir em vários serviços antes de existir necessidade comprovada. O Next.js atual continua servindo telas e APIs. Supabase controla usuários, empresas, permissões, aprovações e auditoria. OpenClaw continua como motor dos agentes.

```mermaid
flowchart TD
    U["Painel tenacitOS"] --> A["Aplicação Next.js"]
    A --> S["Supabase: acesso e auditoria"]
    A --> C["Adaptador protegido"]
    C --> O["OpenClaw por empresa"]
    C --> I["Monday, WhatsApp e documentos"]
```

## Responsabilidades

| Parte | Responsabilidade | Não deve fazer |
| --- | --- | --- |
| Painel tenacitOS | Exibir, solicitar e acompanhar ações | Decidir permissão no navegador |
| Aplicação Next.js | Validar sessão, empresa, entrada e resposta | Executar comando arbitrário do usuário |
| Supabase | Usuários, empresas, papéis, aprovações, auditoria e estado | Guardar segredos em tabelas comuns |
| Adaptador protegido | Traduzir chamadas para OpenClaw e integrações | Aceitar caminhos ou comandos livres |
| OpenClaw | Executar agentes, skills, sessões e memória | Aprovar sua própria ação |
| Integrações | Ler ou alterar sistemas externos conforme contrato | Misturar dados de empresas |

## Fontes de verdade

| Informação | Fonte |
| --- | --- |
| Usuário, papel e empresa | Supabase |
| Aprovações e auditoria | Supabase |
| Processos oficiais | Obsidian via MCP |
| Tarefas operacionais | Monday |
| Sessões, agentes, skills e memória operacional | OpenClaw |
| Documentos NP/OneDrive | Sistema documental externo, com regras de leitura |
| Contratos e regras do produto | Pasta `docs/` deste repositório |

## Estratégia para preservar o tenacitOS

- Manter URLs e formatos das APIs quando não houver defeito de contrato.
- Colocar a seleção da empresa e a verificação de papel antes das rotas atuais.
- Extrair acesso a arquivos, banco e comandos para adaptadores testáveis.
- Reutilizar parsers, cálculos, componentes e transformações.
- Migrar dados locais de JSON/SQLite somente quando a necessidade multiempresa exigir.
- Conservar compatibilidade visual enquanto o mecanismo interno é protegido.

## Ambientes

- Desenvolvimento: dados sintéticos e integrações simuladas.
- Homologação: cópia isolada, integrações de teste e aceite humano.
- Produção: VPS atual, somente após promoção de uma imagem já testada.

Desenvolvimento e homologação podem compartilhar inicialmente uma VPS não produtiva, mas devem ter redes, bancos, volumes e segredos separados. Produção nunca compartilha esses recursos.
