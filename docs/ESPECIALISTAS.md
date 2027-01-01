# Especialistas do Rio Antes da Ponte

Vereditos de 2026-12-31, amarrados a arvore desta correcao e ao HEAD
que o CI conferir. Cada linha traz referencia, decisao e evidencia
especifica deste jogo. Departamento sem superficie entra como nao
aplicavel nomeado, nunca pulado.

| ID | Departamento | Veredito | Referencia, decisao e evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | Dor da familia que sai tarde: projecao INMET de 100 a 200mm, pontos perto de 250mm, entre 28/12/2026 e 04/01/2027, virando jogo de sair antes da ponte fechar |
| ESP-02 | Arquitetura de software | PASSA | Nucleo puro em `src/lib/core.js` com passo de jogo deterministico, dados com fonte em `src/lib/dados.js` e UI em `src/ui.js` |
| ESP-03 | UX, UI e design system | PASSA | Canvas do rio subindo, estado tambem em texto ao vivo, tokens em `src/styles.css` e alvo de toque conferido no gate visual |
| ESP-04 | Front-end | PASSA | Lint real em 34 arquivos verde, DOM por createElement e textContent, sem innerHTML com dado externo |
| ESP-05 | Back-end e API | N/A | Sem servidor, API ou banco: superficie inexistente. Validacao local em `src/lib/validators.js` cobre o aplicavel |
| ESP-06 | Dados e BI | PASSA | Fonte INMET com data 2026-12-28, premissa de modelo declarada, numero nao publicado nunca vira zero e frescor ate 2027-03-31 |
| ESP-07 | Mobile | PASSA | PWA responsiva para o celular da familia, baselines desktop, tablet e mobile e funcionamento offline depois da primeira visita |
| ESP-08 | Desktop | N/A | Sem aplicativo desktop empacotado: superficie inexistente |
| ESP-09 | IoT e embarcado | N/A | Sem sensor de rio, firmware ou hardware: superficie inexistente. Nivel e premissa de jogo, nao telemetria |
| ESP-10 | Cloud, DevOps e SRE | PASSA | GitHub Pages com custo zero, CI completo, uptime, ZAP agendado e runbook proprio em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | Entrada hostil, importacao gigante e parametro forjado atacados em fuzz de 4000 iteracoes e testes de validadores |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CSP por meta, frame-buster, actions pinadas por SHA, canario A49 plantado em README e THREAT-MODEL com trava https e catalogo A57 a A64 |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | Sem conta, sem telemetria, registro so no aparelho e nenhum pedido de senha, CPF ou cartao; decisao de sair continua da familia |
| ESP-14 | QA e testes em todas as camadas | PASSA | Vitest com coverage threshold 99, Stryker com break, fuzz, golden em `tests/golden.test.js`, visual e axe no CI |
| ESP-15 | Performance | PASSA | Budget em `scripts/performance-budget.mjs`, CSS de 7063 bytes e carregamento medido no gate visual |
| ESP-16 | Acessibilidade | PASSA | Axe sem critical ou serious, estado do jogo em texto ao vivo, foco visivel e cores forcadas com borda dupla para grave em `src/styles.css` |
| ESP-17 | Codigo limpo e higiene | PASSA | Lint real verde em 34 arquivos, knip no CI e nenhum arquivo de UI acima de 800 linhas |
| ESP-18 | Documentacao e DX | PASSA | README, DESIGN, JOGO, matriz A65, runbook, auditoria especializada e arsenal aplicado atualizados na mesma passada |
| ESP-19 | Release e supply chain | PASSA | Lockfile npm, SBOM, Dependabot com cooldown, actions pinadas por SHA e secret scanning com push protection |
| ESP-20 | Observabilidade e incidente | PASSA | Uptime, canario A49, plano em `docs/INCIDENT-RESPONSE.md` e runbook com subida, saude, diagnostico, rollback e escalacao |
| ESP-21 | Dados, ML e IA Aplicada | N/A | Sem modelo, ML ou IA propria: superficie inexistente. Nivel do rio e formula declarada, nao previsao de modelo |

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| godotengine/godot (Jogos) | Jogo com estado, turno e consequencia: cada ação muda o rio, o relogio e a ponte | passoJogo deterministico em src/lib/core.js e canvas jogável em src/ui.js |
| dylantarre/animation-principles (A108, 2026-12-31) | Movimento projetado pelos principios nomeados antes da ferramenta: antecipacao, ritmo e leitura da cena sem som | nivel do rio sobe turno a turno no canvas, com estado também em texto ao vivo para acessibilidade |
| recastnavigation/recastnavigation (A108, 2026-12-31) | Rota e tempo de travessia calculados, não chutados: distancia, moradores e carro mudam a antecedência | travessia e antecedência em src/lib/core.js com variação campo a campo nos testes |
| microsoft/playwright (Testes) | Gate visual em três tamanhos de tela para o jogo não quebrar no celular de quem precisa sair | scripts/console-check.mjs e baselines visuais conferidas no CI |
