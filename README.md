# Rio Antes da Ponte

Jogo educativo de decisão para família em área de rio: turnos de chuva, nível subindo, ponte que fecha e plano de saída com antecedência calculada, a partir da projeção do INMET para a virada de 2026.

**Usar agora:** https://manoelvictord.github.io/rio-antes-da-ponte/

## A dor

Chuva de 100 a 200 mm, com pontos perto de 250 mm no norte e noroeste gaúcho, é projetada para o Sul entre 28/12/2026 e 04/01/2027 (INMET, informativo semanal 52) e família em área de rio decide sair tarde demais.

## O que o produto faz

- Jogo de decisão: sair antes de a ponte fechar.
- Resultado com sinal por sinal, cada um com fonte nomeada e data da fonte.
- Números do caso com contexto, lista de conferência, roteiro e texto pronto para copiar.
- Registros salvos só neste aparelho, com exportação e importação em JSON.
- Funciona offline depois da primeira visita, sem cadastro e sem pedir senha, CPF ou cartão.

## Como rodar localmente

Requer Node.js 24 ou mais novo.

```bash
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

## Verificação

```bash
npm run lint
npm run design-lint
npm run knip
npm run links
npm run typecheck
npm run test:coverage
npm run fuzz
npm run build
```

O gate visual completo, com console silencioso, axe, regressão visual em três tamanhos de tela e orçamento de performance, roda no CI a cada push. A mutação com Stryker roda semanalmente e sob demanda, com quebra abaixo do piso medido.

## Fontes e frescor

Dados conferidos em 31/12/2026 e válidos até 31/03/2027. O teste de frescor falha depois dessa data até as fontes serem reconferidas. Cada fato exibido carrega fonte e data em `src/lib/dados.js`; número que a fonte não pública não é inventado e premissa de modelo é declarada como premissa.

## Limites honestos

Ferramenta educativa e local. Não substitui profissional da área, órgão oficial nem a conferência do caso concreto. Ausência de sinal numa checagem não é certificado de segurança nem garantia de resultado.

## Segurança e privacidade

Sem servidor, sem analytics e sem telemetria. O dado da pessoa fica no armazenamento local do navegador e só sai se ela exportar o JSON. Veja [THREAT-MODEL.md](THREAT-MODEL.md), [SECURITY.md](SECURITY.md) e [PRIVACY.md](PRIVACY.md).

## Licença

MIT. Veja [LICENSE](LICENSE).


## Deteccao de copia nao autorizada

Canario A49 plantado para este repositorio: https://canarytokens.com/terms/about/0qoutqv8n8xr5eurzuid64xgs/index.html (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteudo for copiado para fora do contexto).
