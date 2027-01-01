# Operacao do Rio Antes da Ponte em semana de chuva

Quem mantem este jogo cuida de uma pagina que ensina familia de area
de rio a sair antes de a ponte fechar. Nao ha servidor, conta nem
sensor: o nivel que sobe na tela e premissa de jogo a partir da
projecao do INMET, e o registro salvo fica no celular de quem joga.
Por isso o incidente mais serio aqui nao e pagina fora do ar, e sim
numero velho ou premissa escondida fazendo a familia esperar demais.

## Subida de cenario novo ou correcao de regra

1. Fonte nova entra primeiro em `src/lib/dados.js`, com data da fonte
   e validade nova. Formula de nivel, limite da ponte e travessia
   moram em `src/lib/core.js`; texto da tela nao corrige regra.
2. Rode `npm test`, `npm run check:frescor` e `npm run fuzz`. O
   frescor reprova depois de 2027-03-31 ate a projecao ser reconferida.
3. Confira tres numeros na mao antes de subir: 200mm no turno 3 da
   nivel 1.36, limite da ponte em 5 para 200mm e travessia de 6km em
   80 minutos a pe. Divergiu sem fonte nova, nao sobe.
4. O merge na branch principal publica pelo workflow `pages.yml`.
   Abra a pagina publica, jogue um turno e confirme que o canvas e o
   texto ao vivo contam a mesma historia.

## Saude do jogo e da projecao

O workflow `uptime.yml` vigia a pagina, mas saude de verdade e a
projecao dentro da validade e a antecedencia coerente: mais chuva
fecha a ponte mais cedo, mais moradores e mais distancia pedem sair
antes, carro encurta a travessia sem apagar o risco. Se chuva maior
passar a dar mais tempo, e defeito grave mesmo com uptime perfeito.
O gate de frescor e o alarme que nao pode ser silenciado.

## Diagnostico pelos sintomas de quem joga

- Familia diz que saiu a tempo no jogo mas a ponte fechou: reproduza
  chuva, moradores, distancia, margem e carro exatos. Compare nivel,
  limite e minutos de travessia em `src/lib/core.js` antes de mexer
  em texto de conselho.
- Nivel nao sobe entre turnos: confira `passoJogo` e a tabela de base
  por acumulado. Turno parado e defeito de estado, nao de desenho.
- Pagina antiga no celular: service worker servindo casca velha.
  Publicar de novo troca o hash; nunca peca para a familia limpar
  cache no meio de uma semana de chuva.
- Alerta de seguranca novo no repositorio: leia o alerta, corrija a
  causa no codigo e deixe o scanner fechar. Dispensar sem correcao
  nao e caminho neste projeto.

## Rollback quando o cenario piora a decisao

Rollback e republicar a versao anterior pelo fluxo de
`docs/ROLLBACK.md`. O registro salvo da familia fica no aparelho e
nao e tocado pela reversao. Se a projecao nova estiver errada, volte
a pagina e corrija a fonte em versao seguinte; nunca edite a tag ja
publicada nem apague a premissa declarada para esconder o erro.

## Escalacao em vespera de enchente

O mantenedor e o dono do repositorio. Projecao oficial mudando com
chuva em curso escala na hora por issue de alerta: ou a fonte e
reconferida e a validade renovada, ou a pagina ganha aviso visivel de
cenario vencido. Suspeita de copia do jogo pedindo dado ou senha
segue o canal privado de `SECURITY.md`. Em emergencia real, a
orientacao continua sendo defesa civil e orgao oficial, nunca o jogo.
