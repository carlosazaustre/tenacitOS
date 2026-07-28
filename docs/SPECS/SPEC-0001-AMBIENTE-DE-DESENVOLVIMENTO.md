# SPEC-0001 — Ambiente de desenvolvimento reproduzível

Código: OPS-002
Versão: 0.1
Data: 28/07/2026
Status: pronto para execução por etapas

## Objetivo

Preparar o tenacitOS para desenvolvimento seguro e repetível, sem alterar funções de negócio e sem tocar na VPS de produção.

## Decisão de ambiente

Criar uma VPS não produtiva inicial com perfil sugerido de 4 vCPU, 8 GiB de RAM e 120 GiB de disco. Esse perfil deve ser monitorado e ampliado se Supabase e OpenClaw completos forem executados juntos.

Na mesma VPS podem existir:

- desenvolvimento, com dados sintéticos e integrações simuladas;
- homologação, com serviços e banco próprios para aceite.

Eles não compartilham banco, volume, rede, segredos ou OpenClaw. Produção permanece na VPS atual.

## Estado real da base analisada

| Verificação | Resultado |
| --- | --- |
| Instalação congelada com `npm ci` | falha: arquivo de dependências fora de sincronia |
| Instalação normal | concluída em cópia de análise |
| Verificação TypeScript | passa |
| Lint | falha: 31 erros e 59 avisos |
| Build | falha ao tentar baixar fontes externas |
| Auditoria de dependências de produção | 8 ocorrências; 5 altas |
| Testes automatizados | não encontrados |
| Contêiner da aplicação | não existe |
| Separação de ambientes | não existe |

O build falhou por dependência de fontes remotas. Mesmo quando houver internet, a construção não deve depender de um download imprevisível.

## Ferramentas fixadas

- Ubuntu 24.04 LTS.
- Docker e Compose na VPS não produtiva.
- Node.js 24 LTS dentro do contêiner, começando por 24.18.0.
- npm com versão exata registrada no projeto.
- Next.js 16 atualizado para uma versão corrigida e validada.

Node.js não precisa ser instalado no host de produção.

## Plano obrigatório

Cada etapa gera uma mudança separada. Não avançar quando a etapa anterior falhar.

### M0.1 — Construção reproduzível

Escopo:

- fixar Node.js e npm;
- corrigir o arquivo de dependências sem atualizar pacotes além do necessário;
- remover o download remoto de fontes durante o build;
- criar imagem Docker sem root e com saída `standalone`;
- criar perfil local simulado;
- documentar variáveis sem valores reais.

Aceite:

- checkout limpo instala com comando congelado;
- verificação de tipos e build passam;
- build não acessa provedor de fontes;
- contêiner inicia e responde ao health check;
- nenhuma página, API ou regra de negócio é alterada.

### M0.2 — Atualização de segurança do framework

Escopo:

- atualizar Next.js e pacotes diretamente ligados para versão segura compatível;
- migrar `middleware.ts` para o mecanismo `proxy.ts` do Next.js 16;
- preservar todas as rotas;
- revisar o login atual sem ainda implantar a autenticação multiempresa.

Aceite:

- build e verificação de tipos passam;
- nenhum alerta crítico ou alto permanece sem exceção documentada;
- páginas públicas e protegidas continuam com o mesmo comportamento;
- mudança isolada, com plano de retorno.

### M0.3 — Portões de qualidade

Escopo:

- corrigir os erros de lint sem mudança funcional;
- adicionar testes dos parsers, cálculos e validações existentes;
- adicionar verificação de UTF-8, LF, BOM, quebra final e arquivos truncados;
- adicionar busca de segredo;
- adicionar testes de build e contêiner;
- criar fluxo automatizado para cada mudança.

Aceite:

- lint, tipos, testes e build passam;
- o fluxo reprova arquivo corrompido, segredo e exclusão inesperada;
- o fluxo não corrige dependências automaticamente;
- relatório mostra comandos e resultados reais.

### M0.4 — VPS não produtiva

Escopo:

- instalar Docker e Compose;
- criar usuário técnico sem root;
- manter somente SSH público inicialmente;
- implantar desenvolvimento e homologação isolados;
- usar dados sintéticos;
- configurar backup dos dados de teste e ensaio de restauração;
- registrar inventário e procedimento de atualização.

Aceite:

- produção não foi acessada nem alterada;
- os dois ambientes não compartilham dados;
- nenhum serviço de banco ou OpenClaw fica público;
- a imagem implantada é a mesma aprovada pelo fluxo;
- restauração de teste é comprovada.

## Fora do escopo desta especificação

- autenticação definitiva;
- migração para Supabase das informações locais;
- conexão com Monday, WhatsApp, e-mail, NP/OneDrive ou Obsidian;
- alteração da VPS de produção;
- correção funcional das telas;
- refatoração ampla das APIs.

## Evidências exigidas

Para cada etapa:

- lista de arquivos alterados;
- resumo do motivo;
- comandos executados e resultado;
- inventário de versões;
- riscos e retorno;
- atualização de `docs/LOG.md`.
