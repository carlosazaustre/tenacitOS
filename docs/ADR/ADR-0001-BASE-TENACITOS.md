# ADR-0001 — Usar o tenacitOS como base integral

Data: 28/07/2026
Status: aceita

## Contexto

O tenacitOS já contém uma interface ampla, rotas de API, parsers, cálculos e integrações diretas com OpenClaw. Recriar essas funções aumentaria prazo e risco.

## Decisão

Reaproveitar interface e servidor. Preservar os contratos atuais e envolver operações de risco com autenticação individual, empresa, permissão, aprovação e adaptadores seguros.

## Alternativas descartadas

- Usar somente o front-end: desperdiça lógica já existente.
- Implantar o código sem adaptação: não atende isolamento, aprovação e auditoria.
- Reescrever tudo: custo e risco desnecessários.

## Consequências

- Menor volume de trabalho.
- Migração gradual sem interromper telas.
- Algumas implementações internas serão trocadas, mas as funções continuarão disponíveis.
- O aviso da licença MIT será preservado.
