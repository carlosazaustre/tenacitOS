# Mapa de reaproveitamento do tenacitOS

Código: ARC-001
Versão: 0.1
Status: aprovado para orientar a adaptação

## Regra principal

O tenacitOS será adaptado, não reconstruído. Uma implementação existente só será substituída quando não puder receber isolamento, permissão ou aprovação com segurança. Mesmo nesses casos, a tela e o formato de resposta serão preservados quando forem úteis.

## Inventário encontrado

- 22 arquivos de páginas do painel.
- 73 arquivos de componentes.
- 38 rotas de API.
- 9 bibliotecas internas.
- 27.676 linhas de TypeScript/TSX no total.
- Licença MIT, permitindo uso e modificação com preservação do aviso de licença.

## Classificação

| Área | Decisão | O que será preservado | Ajuste necessário |
| --- | --- | --- | --- |
| Layout, navegação, gráficos e identidade visual | Usar | Componentes e comportamento visual | Marca, idioma, acessibilidade e testes |
| Agentes, sessões, skills e escritório | Usar com proteção | Telas, leitura e formatos das APIs | Seleção da empresa e adaptador do OpenClaw |
| Memória, busca, relatórios e arquivos | Usar com proteção | Navegação, busca, visualização e edição | Pastas permitidas, somente leitura, empresa e auditoria |
| Custos e analytics | Usar com proteção | Cálculos, gráficos e formatos | Persistência por empresa no Supabase |
| Atividades e notificações | Usar com proteção | Telas, eventos e experiência em tempo real | Trocar JSON/SQLite local por dados auditáveis |
| Cron e histórico de execuções | Usar com proteção | Tela, parser e comandos do OpenClaw | Validação, aprovação e fila de execução |
| Saúde, logs e monitoramento | Usar com proteção | Tela e contrato de resposta | Coletores próprios para Docker; remover dados inventados |
| Configurações | Usar com proteção | Formulários e organização | Configuração por ambiente e por empresa |
| Git | Manter tela, trocar mecanismo | Painel e consultas | Biblioteca segura; nenhuma concatenação de comandos |
| Terminal | Manter tela, trocar mecanismo | Experiência de consulta | Catálogo fechado de diagnósticos, sem comando livre |
| Ações rápidas e serviços | Manter tela, trocar mecanismo | Botões, resultado e histórico | Aprovação, lista fechada e executor isolado |
| Autenticação | Substituir mecanismo | Fluxo de entrada e identidade visual | Supabase Auth, usuário, papel e empresa |

## Código especialmente reaproveitável

- `src/lib/cron-parser.ts`
- `src/lib/pricing.ts`
- extração e cálculo em `src/lib/usage-collector.ts`
- consultas e formatos em `src/lib/usage-queries.ts`
- parser de skills em `src/lib/skill-parser.ts`
- componentes de arquivos, Markdown, gráficos, cron, agentes e Office 3D
- formatos de resposta das APIs atuais

## Implementações que não entram diretamente

As seguintes rotas não podem operar no ambiente real na forma atual:

- terminal com comando de texto livre;
- comandos de Git montados por texto;
- atualização e remoção de cron sem validação completa;
- controle direto e amplo de Docker, PM2 e systemd;
- limpeza automática de arquivos temporários e logs;
- autenticação global baseada em uma única senha;
- gravação direta em caminhos do host sem empresa e permissão;
- monitoramento com valores simulados ou fixos.

Isso não significa remover as funções. Significa manter a experiência e substituir somente o executor inseguro.
