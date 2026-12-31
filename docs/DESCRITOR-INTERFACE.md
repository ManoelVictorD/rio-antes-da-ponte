# Descritor de interface do Rio Antes da Ponte

Produto do tipo Jogos, lote de 31/12/2026, row 4005 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Chuva de 100 a 200 mm, com pontos perto de 250 mm no norte e noroeste gaúcho, é projetada para o Sul entre 28/12/2026 e 04/01/2027 (INMET, informativo semanal 52) e família em área de rio decide sair tarde demais.

Jogo educativo de decisão para família em área de rio: turnos de chuva, nível subindo, ponte que fecha e plano de saída com antecedência calculada, a partir da projeção do INMET para a virada de 2026.

## Fatos deste documento

- Campos de entrada: chuvaMm, moradores, distanciaKm, margem, temCarro.
- Fontes com data: inmet (2026-12-28); saída (2026-12-28).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

```json
{
  "nome": "rio-antes-da-ponte",
  "tipo_interface": "Jogos",
  "secoes": ["rio-topo", "canvas-jogo", "formulario", "resultado", "fontes"],
  "header_nav": "marca-esquerda",
  "cards": {"geometria": "cena-jogo", "raio": "16px", "sombra": "profunda", "colunas": 2},
  "tipografia": {"display": "'Liberation Sans', Arial, sans-serif", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "canvas-turnos",
  "rolagem": "pagina-unica"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
