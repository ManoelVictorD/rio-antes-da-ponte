# Modelo de ameaças do Rio Antes da Ponte

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/rio-antes-da-ponte. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.


## Cobertura por catalogo de ameacas (A57 a A64) e matriz A65

- **A57 catalogo de ameacas:** a superficie e o jogo de decisao no navegador da familia. Entrada hostil no formulario, importacao gigante e regra vencida da projecao do INMET sao as ameacas centrais. Conta, servidor e pagamento nao existem.
- **A58 ASVS:** nivel 1 para pagina estatica sem autenticacao. Saneamento em `src/lib/validators.js`, DOM so com textContent e CSP por meta cobrem o aplicavel. Sessao e transacao sao superficie inexistente.
- **A59 LLM, agente e MCP:** nao aplicavel. O nivel do rio e a antecedencia saem de formula deterministica em `src/lib/core.js`, sem modelo e sem agente decidindo pela familia.
- **A60 KEV contra inventario:** inventario e o lockfile npm com SBOM no CI, cruzado por Dependabot, Trivy e auditoria npm. Biblioteca fora do lockfile nao entra no jogo.
- **A61 SLSA e proveniencia:** sem binario publico. O Pages publica a partir do commit da branch principal e o SBOM fica como artefato do CI.
- **A62 nuvem, Kubernetes, IoT, mobile e desktop:** nao aplicavel alem da PWA no navegador do celular. Nenhum sensor de rio, cluster ou aplicativo nativo integra a entrega.
- **A63 fator humano:** o risco humano e tratar o jogo como previsao oficial e esperar demais. A tela declara premissa de modelo, fonte com data e manda sair antes da ponte fechar, sem prometer nivel exato.
- **A64 deteccao e resposta exercitada:** canario A49 com trava, uptime e `docs/INCIDENT-RESPONSE.md`. O cenario exercitado e projecao vencida em tela, barrado pelo frescor com validade 2027-03-31.
- **A65 matriz de testes por camada:** `docs/MATRIZ-TESTES.md` lista unidade, integracao, ponta a ponta, fuzz, mutacao, seguranca, performance e acessibilidade com evidencia, e nao aplicavel nomeado onde a superficie nao existe.

Canario A49 plantado para este repositorio: https://canarytokens.com/terms/about/0qoutqv8n8xr5eurzuid64xgs/index.html (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteudo for copiado para fora do contexto).
