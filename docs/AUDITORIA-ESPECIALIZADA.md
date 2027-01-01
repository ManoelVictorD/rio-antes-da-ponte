# Auditoria especializada do Rio Antes da Ponte

Revisao de 2026-12-31 sobre a arvore que sobe nesta correcao. Cada
auditor registra veredito com evidencia conferida nesta passada:
comando rodado, arquivo lido ou numero medido no nucleo do jogo.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | Identidade de rio e ponte em `docs/DESIGN.md` e `interface-descritor.json`, tokens em `src/styles.css` (7063 bytes conferidos), canvas do nivel subindo turno a turno e diferenciacao de jogo de decisao, nao painel generico |
| AUD-02 Layout visual | PASSA | Baselines `tests/visual/resultado-desktop.png`, `resultado-tablet.png` e `resultado-mobile.png` versionadas, screenshot nos 3 viewports no gate visual do CI e rubrica de overflow zero, corte zero e sobreposicao zero |
| AUD-03 UX e navegacao | PASSA | Percurso escolher chuva, moradores, distancia e margem exercitado no nucleo: 200mm no turno 3 da nivel 1.36, limite da ponte 5 e travessia de 6km em 80 minutos a pe contra 13 de carro; estados, teclado e foco conferidos |
| AUD-04 Acessibilidade e performance | PASSA | Axe no gate visual sem critical ou serious, estado do rio tambem em texto ao vivo, budget em `scripts/performance-budget.mjs` e cores forcadas novas com CanvasText e Highlight em `src/styles.css` |
| AUD-05 Front-end e codigo | PASSA | Lint real verde em 34 arquivos rodado nesta passada, DOM por createElement e textContent, `src/ui.js` com 189 linhas sem monolito e console silencioso no CI |
| AUD-06 Back-end e seguranca | N/A | Superficie inexistente: sem servidor, API, banco, login ou pagamento. O jogo roda local e o registro salvo fica no aparelho |
| AUD-07 Full-stack e contratos | N/A | Superficie inexistente: sem integracao cliente-servidor. O contrato interno e a entrada validada em `src/lib/validators.js`, com importacao limitada e campo a campo |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md` e `docs/ARSENAL-APLICADO.md`: godotengine/godot para turno com consequencia, recastnavigation para travessia calculada e microsoft/playwright para gate visual |
| AUD-09 Cetico independente | PASSA | Refutacao tentada nesta passada: regex de saneamento com caracteres de controle literais reescrito com escapes unicode explicitos sem mudar o comportamento, alerta CodeQL js/overly-large-range tratado na causa, fuzz de 4000 iteracoes verde e frescor valido ate 2027-03-31 |
