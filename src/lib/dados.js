// dados.js - fatos, fontes e validade do Rio Antes da Ponte.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'rio-antes-da-ponte';
export const NOME = "Rio Antes da Ponte";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "chuvaMm",
    "rotulo": "Acumulado de chuva do cenário em mm",
    "tipo": "select",
    "opcoes": [
      {
        "valor": 60,
        "rotulo": "60 mm, faixa menor do Sul"
      },
      {
        "valor": 100,
        "rotulo": "100 mm"
      },
      {
        "valor": 150,
        "rotulo": "150 mm"
      },
      {
        "valor": 200,
        "rotulo": "200 mm"
      },
      {
        "valor": 250,
        "rotulo": "250 mm, ponto extremo do noroeste gaúcho"
      }
    ]
  },
  {
    "nome": "moradores",
    "rotulo": "Pessoas que vão sair",
    "tipo": "numero"
  },
  {
    "nome": "distanciaKm",
    "rotulo": "Distância até o ponto seguro em km",
    "tipo": "numero",
    "passo": "0.1"
  },
  {
    "nome": "margem",
    "rotulo": "A casa fica em",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "baixa",
        "rotulo": "Margem baixa, perto do rio"
      },
      {
        "valor": "media",
        "rotulo": "Margem média"
      },
      {
        "valor": "alta",
        "rotulo": "Parte alta do bairro"
      }
    ]
  },
  {
    "nome": "temCarro",
    "rotulo": "A família sai de carro",
    "tipo": "checkbox"
  }
];
export const EXEMPLO = {
  "chuvaMm": 200,
  "moradores": 4,
  "distanciaKm": 3,
  "margem": "baixa",
  "temCarro": true
};
export const REGRAS = {
  "inmet": {
    "fonte": "INMET, Informativo Meteorológico Semanal 52/2026, de 28/12/2026: acumulados de 100 a 200 mm em áreas do Rio Grande do Sul e de Santa Catarina entre 28/12/2026 e 04/01/2027, com pontos perto de 250 mm no norte e noroeste gaúcho",
    "dataFonte": "2026-12-28"
  },
  "saida": {
    "fonte": "Orientação de Defesa Civil para área de rio: decidir cedo, com rota seca e ponto seguro combinados, e nunca atravessar rua ou ponte com água corrente",
    "dataFonte": "2026-12-28"
  }
};
