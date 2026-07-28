# PROMPT-0001 — Executar M0.1

Use este texto em uma sessão nova do agente de código.

---

Leia integralmente `AGENTS.md`, `docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md` e `docs/SPECS/SPEC-0001-AMBIENTE-DE-DESENVOLVIMENTO.md`.

Implemente somente a etapa M0.1 — Construção reproduzível.

Antes de editar:

1. mostre `git status`;
2. rode e registre a instalação congelada, tipos, lint e build atuais;
3. liste os arquivos que pretende alterar;
4. confirme que não existe conexão ou credencial de produção.

Restrições:

- não altere páginas, componentes, APIs ou regras de negócio;
- não corrija lint nesta etapa;
- não atualize Next.js nesta etapa;
- não use `npm audit fix`, `--force` ou versões abertas;
- não use fontes que precisem ser baixadas durante o build;
- não execute nada na VPS de produção;
- não prossiga para M0.2.

Entregue:

- Node.js 24.18.0 e npm fixados;
- arquivo de dependências sincronizado com mudança mínima;
- fontes locais;
- imagem Docker sem root e com saída `standalone`;
- perfil simulado sem credenciais reais;
- health check;
- comandos de verificação documentados.

Se uma saída estiver truncada, releia em blocos antes de editar. Ao final, releia todos os arquivos alterados, rode os critérios de aceite de M0.1 e atualize `docs/LOG.md`. Se qualquer teste falhar, pare e informe a falha; não esconda nem avance.

---
