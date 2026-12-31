
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (![60, 100, 150, 200, 250].includes(e.chuvaMm)) erros.push('Escolha o acumulado de chuva do cenario.');
  if (!Number.isFinite(e.moradores) || e.moradores < 1 || e.moradores > 20) erros.push('Informe quantas pessoas vão sair, de 1 a 20.');
  if (!Number.isFinite(e.distanciaKm) || e.distanciaKm <= 0 || e.distanciaKm > 100) erros.push('Informe a distância até o ponto seguro, em km.');
  if (!['baixa', 'media', 'alta'].includes(e.margem)) erros.push('Informe se a casa fica em margem baixa, media ou alta.');
  return erros;
}
export function velocidade(e) { return e.temCarro ? 28 : 4.5; }
export function minutosTravessia(e) { return Math.ceil((e.distanciaKm / velocidade(e)) * 60); }
export function nivelRio(chuvaMm, turno) {
  const base = { 60: 0.4, 100: 0.7, 150: 1.0, 200: 1.35, 250: 1.7 }[chuvaMm] || 0.7;
  return arredondar(base * (0.35 + turno * 0.22), 2);
}
export function limitePonte(chuvaMm) { return chuvaMm >= 200 ? 5 : chuvaMm >= 150 ? 6 : 8; }
export function passoJogo(estado, acao) {
  const s = { ...estado, itens: [...estado.itens] };
  s.turno += 1;
  s.nivel = nivelRio(s.chuvaMm, s.turno);
  if (acao === 'mochila') { s.itens.push('mochila'); s.mensagem = 'Mochila pronta com documentos, remedio, água e lanterna.'; }
  else if (acao === 'vizinho') { s.itens.push('vizinho'); s.mensagem = 'Vizinho avisado. Quem avisa cedo não sai sozinho no escuro.'; }
  else if (acao === 'esperar') s.mensagem = 'Esperar vendo a chuva. O rio não espera junto.';
  else if (acao === 'sair') {
    s.saiu = true;
    s.seguro = s.turno <= limitePonte(s.chuvaMm) && s.nivel < 2.2;
    s.mensagem = s.seguro
      ? 'Saiu antes de a ponte fechar. Travessia com água ainda baixa e tempo de sobra.'
      : 'Saiu tarde: a ponte já esta interditada ou a água passou do limite seguro. No jogo, volte e saia mais cedo. Na vida real, não atravesse água corrente.';
  }
  if (!s.saiu && s.turno >= limitePonte(s.chuvaMm)) {
    s.ponteFechada = true;
    if (!s.mensagem.includes('ponte')) s.mensagem += ' A ponte fechou neste turno.';
  }
  s.pontos = (s.seguro ? 100 : 0) + s.itens.length * 15 - Math.max(0, s.turno - 3) * 5;
  return s;
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const travessia = minutosTravessia(e);
  const margemExtra = e.margem === 'baixa' ? 90 : e.margem === 'media' ? 45 : 15;
  const antecedencia = travessia + margemExtra + e.moradores * 5;
  const cenario = e.chuvaMm >= 200 ? 'grave' : e.chuvaMm >= 150 ? 'alto' : e.chuvaMm >= 100 ? 'moderado' : 'baixo';
  const r = resultadoBase(cenario === 'grave' ? 'grave' : cenario === 'alto' ? 'atencao' : 'ok',
    `Cenário ${cenario}, sair com ${antecedencia} min de antecedência`,
    cenario === 'grave' || cenario === 'alto' ? 'SAIR ANTES DA PONTE FECHAR' : 'PLANO DE SAIDA PRONTO',
    `Jogo de decisão com a chuva projetada para o Sul na virada: ${e.chuvaMm} mm acumulados no cenário escolhido, ${e.moradores} pessoa(s), ${numero(e.distanciaKm, 1)} km até o ponto seguro ${e.temCarro ? 'de carro' : 'a pe'}. A travessia leva cerca de ${travessia} minutos; somando margem ${e.margem} e o tempo de reunir todo mundo, a saída precisa começar ${antecedencia} minutos antes do limite. Jogue os turnos abaixo e tente sair com a mochila pronta e o vizinho avisado.`);
  r.metricas = [
    { rotulo: 'Chuva do cenário', valor: `${e.chuvaMm} mm`, contexto: 'acumulado projetado no período' },
    { rotulo: 'Tempo de travessia', valor: `${travessia} min`, contexto: e.temCarro ? 'de carro, via seca' : 'a pe, ritmo de família' },
    { rotulo: 'Antecedência para sair', valor: `${antecedencia} min`, contexto: `margem ${e.margem} incluida` },
    { rotulo: 'Ponte fecha no turno', valor: `${limitePonte(e.chuvaMm)}`, contexto: 'no jogo, cada turno e uma hora de chuva' },
    { rotulo: 'Nível no turno 4', valor: `${numero(nivelRio(e.chuvaMm, 4), 2)} m`, contexto: 'modelo do jogo, não medição de rio real' },
  ];
  r.sinais.push(sinal(cenario === 'grave' ? 'grave' : 'atencao', 'Chuva projetada para a virada',
    'O INMET projetou de 100 a 200 mm em areas do Rio Grande do Sul e de Santa Catarina entre 28/12/2026 e 04/01/2027, com pontos perto de 250 mm no norte e noroeste gaucho. E acumulado do período, não chuva de uma noite so.', 'inmet'));
  r.sinais.push(sinal(e.margem === 'baixa' ? 'grave' : 'atencao', `Casa em margem ${e.margem}`,
    e.margem === 'baixa' ? 'Margem baixa enche primeiro. O plano precisa de gatilho proprio: nivel na regua, aviso da defesa civil ou chuva forte por duas horas seguidas.' : 'Margem mais alta da mais tempo, mas a ponte e a estrada fecham antes de a água chegar na porta.', 'saida'));
  r.sinais.push(sinal('ok', 'Decidir antes e o jogo inteiro', 'Quem decide com a rua seca escolhe rota, horário e o que levar. Quem decide com água no tornozelo so escolhe o que perder.', 'saida'));
  r.listaConferencia = [
    'Mochila com documentos, remedio de uso continuo, agua, lanterna e carregador.',
    'Rota principal e rota alternativa, sem passar por ponte baixa nem corrego.',
    'Ponto de encontro e telefone de quem recebe a familia.',
    'Animais com coleira e caixa de transporte separados antes da chuva.',
    'Nunca atravessar rua ou ponte com água corrente, de carro ou a pe.',
  ];
  r.roteiro = [
    'Turno 1: montar a mochila.',
    'Turno 2: avisar o vizinho e confirmar o ponto seguro.',
    `Sair no máximo ${antecedencia} minutos antes do limite da ponte.`,
    'Chegar, avisar quem ficou de fora e so voltar com liberação oficial.',
  ];
  r.alertas = ['Jogo educativo com modelo simplificado de nivel. Não é alerta oficial: em risco real, siga a Defesa Civil e os alertas do INMET da sua cidade.'];
  r.textoPronto = `Plano de saida: cenario de ${e.chuvaMm} mm, ${e.moradores} pessoa(s), travessia de ${travessia} minutos e antecedência de ${antecedencia} minutos. Sair antes de a ponte fechar.`;
  r.detalhe = { travessia, antecedencia, cenario };
  return fechar(r);
}
