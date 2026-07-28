# RUNBOOK — Uso do ambiente de desenvolvimento

Código: OPS-003
Versão: 0.1
Status: planejado; torna-se executável após M0.1

## Início do trabalho

1. Confirmar que está no repositório e ambiente não produtivo.
2. Confirmar a empresa de teste e o perfil simulado.
3. Atualizar a branch sem descartar mudanças locais.
4. Instalar usando o arquivo de dependências congelado.
5. Iniciar somente o perfil de desenvolvimento.
6. Confirmar health check e página inicial.

## Antes de alterar

- Ler a especificação e o prompt da tarefa.
- Conferir `git status`.
- Rodar a verificação de base.
- Listar arquivos permitidos.
- Confirmar que nenhuma variável aponta para produção.

## Antes de entregar

- Rodar o comando único de verificação criado em M0.3.
- Conferir mudanças e arquivos apagados.
- Testar com duas empresas sintéticas quando houver dados multiempresa.
- Atualizar documentação e log.
- Solicitar revisão humana.

## Encerramento

- Parar processos locais.
- Não apagar volumes compartilhados.
- Não copiar banco, logs ou credenciais.
- Registrar falhas abertas.

## Incidente

Se houver indício de acesso à produção, segredo exposto ou mistura de empresas:

1. parar a execução;
2. preservar o registro;
3. não tentar “limpar” o histórico;
4. comunicar o responsável;
5. seguir o procedimento de incidente aprovado.
