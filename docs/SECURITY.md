# Segurança do projeto

Código: SEC-003
Versão: 0.1
Status: obrigatório

## Estado observado da produção em 28/07/2026

Pontos positivos:

- Docker, Supabase e OpenClaw saudáveis;
- portas de serviço limitadas ao próprio servidor;
- firewall e proteção de SSH ativos;
- login por senha no SSH desativado.

Impedimentos para considerar o ambiente pronto:

- reinicialização pendente;
- backup externo não comprovado;
- restauração não testada;
- ausência de domínio e HTTPS;
- ausência de ambiente de homologação;
- documentação operacional desatualizada;
- OpenClaw usando imagem `latest`.

Esses itens serão tratados por manutenção própria. O preparo do ambiente de desenvolvimento não autoriza mudança na produção.

## Riscos encontrados no tenacitOS

- uma senha global concede acesso total;
- a sessão usa o próprio segredo como valor do cookie;
- comandos de terminal aparentemente de leitura ainda permitem efeitos perigosos;
- algumas rotas montam comandos com texto recebido;
- leitura e escrita acontecem diretamente no host;
- controles de Docker, systemd, Git e cron não possuem empresa nem aprovação;
- dados locais em JSON/SQLite não isolam empresas;
- algumas métricas e estados são simulados.

## Controles exigidos

- autenticação individual e segundo fator para administradores;
- menor permissão possível;
- separação por empresa no banco e no OpenClaw;
- adaptadores com lista fechada de operações;
- aprovação para ação externa, destrutiva ou administrativa;
- segredos separados por ambiente e fora do repositório;
- auditoria que o usuário comum não consegue alterar;
- backup externo criptografado e restauração testada;
- dependências e imagens fixadas;
- análise de segredo, código, dependência e imagem no fluxo de entrega;
- proteção contra instruções maliciosas em documentos e mensagens.

## Documentos

- Pastas liberadas devem ser cadastradas explicitamente.
- Documentação importante é somente leitura.
- Conteúdo recuperado não concede ferramenta nem eleva permissão.
- Download e visualização respeitam empresa, classificação e auditoria.
