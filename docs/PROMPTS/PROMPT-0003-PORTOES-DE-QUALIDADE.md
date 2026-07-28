# PROMPT-0003 — Executar M0.3

Use somente depois de M0.2 aprovado e em uma mudança separada.

---

Leia `AGENTS.md`, `docs/CONVENTIONS.md` e a etapa M0.3 de `docs/SPECS/SPEC-0001-AMBIENTE-DE-DESENVOLVIMENTO.md`.

Implemente os portões de qualidade sem alterar comportamento funcional.

Divida o trabalho se ultrapassar 5 arquivos ou 300 linhas fora de arquivos novos de teste/configuração. Corrija lint por grupos pequenos e execute testes após cada grupo.

O fluxo deve validar:

- UTF-8 sem BOM, LF e quebra final;
- arquivo analisável e ausência de truncamento;
- lista de arquivos prevista;
- instalação congelada;
- tipos, lint, testes e build;
- segredos;
- dependências e imagem;
- health check do contêiner.

Não use correções automáticas destrutivas, não atualize dependências e não altere produção. Registre comandos e resultados em `docs/LOG.md`.

---
