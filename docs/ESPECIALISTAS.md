# Especialistas e vereditos do Rio Antes da Ponte

Produto do tipo Jogos, lote de 31/12/2026, row 4005 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Chuva de 100 a 200 mm, com pontos perto de 250 mm no norte e noroeste gaúcho, é projetada para o Sul entre 28/12/2026 e 04/01/2027 (INMET, informativo semanal 52) e família em área de rio decide sair tarde demais.

Jogo educativo de decisão para família em área de rio: turnos de chuva, nível subindo, ponte que fecha e plano de saída com antecedência calculada, a partir da projeção do INMET para a virada de 2026.

## Fatos deste documento

- Campos de entrada: chuvaMm, moradores, distanciaKm, margem, temCarro.
- Fontes com data: inmet (2026-12-28); saida (2026-12-28).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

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

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
