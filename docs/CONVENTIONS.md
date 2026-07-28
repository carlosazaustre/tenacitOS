# Convenções de desenvolvimento

Código: OPS-001
Versão: 0.1
Status: obrigatório

## Texto e arquivos

- UTF-8 sem BOM.
- Final de linha LF.
- Uma quebra de linha no fim de cada arquivo de texto.
- Nomes de código em inglês; textos da interface e documentação do negócio em português.
- Datas de integração em ISO 8601 e UTC; apresentação em `America/Sao_Paulo`.
- Valores financeiros usam unidade monetária explícita e tipo decimal no banco.

## Mudanças

- Uma alteração resolve um único problema.
- Não combinar atualização de dependência com recurso de negócio.
- Não reformatar arquivos não relacionados.
- Não regenerar arquivos inteiros sem necessidade.
- Mudanças em segurança, dados, integrações ou escopo exigem atualização documental.

## Dependências

- Node.js e npm com versões exatas no projeto.
- Instalação automatizada usa o arquivo de dependências congelado.
- Dependências de produção não usam intervalo aberto.
- `npm audit fix`, atualização maior ou `--force` nunca são automáticos.
- Toda mudança de versão registra motivo, impacto e rollback.

## APIs

- Entrada validada antes de chegar ao domínio.
- Usuário, papel e empresa vêm da sessão autenticada.
- A API não recebe caminho absoluto ou comando de shell.
- Operações com efeito externo recebem identificador único para impedir duplicação.
- Erros têm código estável e não expõem caminho, segredo ou comando interno.
- O formato atual do tenacitOS é preservado quando possível.

## Logs

Cada evento relevante registra:

- horário;
- empresa;
- usuário ou agente;
- serviço e ação;
- resultado;
- identificador de correlação;
- aprovação associada, quando houver.

Nunca registrar senha, token, conteúdo confidencial completo ou cabeçalho de autorização.

## Portões de qualidade

O fluxo automatizado deve falhar quando houver:

- arquivo inválido, truncado, fora do padrão de texto ou não analisável;
- alteração não planejada ou exclusão inesperada;
- erro de tipos, lint, teste ou build;
- segredo detectado;
- vulnerabilidade crítica ou alta sem exceção formal;
- imagem de contêiner com falha crítica;
- quebra de contrato de API;
- quebra de isolamento entre empresas.

## Evidência

“Funciona” significa comando executado com sucesso e resultado registrado. Captura de tela ou opinião não substitui teste automatizado para regras de acesso, aprovação, integridade ou dados.
