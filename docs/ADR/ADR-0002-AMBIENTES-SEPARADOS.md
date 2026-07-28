# ADR-0002 — Separar desenvolvimento de produção

Data: 28/07/2026
Status: aceita

## Contexto

A VPS atual hospeda serviços operacionais, não possui homologação formal e ainda tem pendências de backup, restauração e HTTPS. Vibecoding aumenta o risco de comandos ou alterações fora do objetivo.

## Decisão

Usar uma VPS não produtiva para desenvolvimento e homologação. A VPS de produção será apenas destino de uma imagem versionada e já aprovada.

## Implantação inicial

- Uma VPS não produtiva pode hospedar desenvolvimento e homologação.
- Cada ambiente terá banco, OpenClaw, redes, volumes e segredos próprios.
- O acesso ficará privado por SSH/túnel até existir domínio e HTTPS.
- Nenhuma credencial ou dado real será copiado.

## Consequência

Existe um custo adicional de infraestrutura, compensado pela redução do risco de parada, perda de dados e alteração acidental da produção.
