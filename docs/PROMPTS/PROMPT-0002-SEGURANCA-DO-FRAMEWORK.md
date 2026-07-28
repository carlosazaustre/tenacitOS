# PROMPT-0002 — Executar M0.2

Use somente depois de M0.1 aprovado e em uma mudança separada.

---

Leia `AGENTS.md` e a etapa M0.2 de `docs/SPECS/SPEC-0001-AMBIENTE-DE-DESENVOLVIMENTO.md`. Confirme que M0.1 está aprovado e a árvore de trabalho está limpa.

Implemente somente a atualização segura do Next.js 16 e a migração de `middleware.ts` para `proxy.ts`.

Regras:

- consulte avisos oficiais e escolha a menor atualização segura compatível;
- fixe versões exatas;
- preserve todas as rotas e formatos;
- não implemente ainda Supabase Auth;
- não altere funções de negócio;
- não corrija lint não relacionado;
- não use correção forçada de dependências;
- registre retorno para a versão anterior.

Teste login, logout, rota pública, rota protegida, API pública e API protegida. Rode instalação congelada, tipos, build e auditoria. Pare ao concluir M0.2.

---
