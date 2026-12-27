import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bibliography, books, topics, catalog, findEntries, normalize } from "../dist/data.mjs";
import { readingEvidence } from "../dist/catalogo/leituras.mjs";
import cycle from "../dist/catalogo/ampliado/novembro/ciclo-3.mjs";
import { canonicalBookId, novemberTopicId } from "../dist/catalogo/ampliado/curadoria-novembro.mjs";

const original = JSON.parse(readFileSync(new URL("../data/catalogo/trelia-ciclo3-bibliografia-2026-12-26.json", import.meta.url)));
assert.deepEqual(cycle, {
  amostra: original.amostra,
  obras_novas: original.obras_novas,
  indicacoes_novas: original.indicacoes_novas,
  termos_busca_adicionais: original.termos_busca_adicionais,
}, "O gerado deve refletir a fonte");
assert.equal(cycle.amostra.length, 35);
assert.equal(new Set(cycle.amostra.map(item => item.tema_id)).size, 35);
assert.equal(cycle.obras_novas.length, 5);
assert.equal(cycle.indicacoes_novas.length, 39);
assert.equal(topics.length, 308);
assert.equal(catalog.length, 19);
assert.equal(topics.filter(topic => Object.keys(topic.recommendations ?? {}).length === 0).length, 0, "Todos os 308 temas devem possuir indicação bibliográfica");

const byId = new Map(topics.map(topic => [topic.id, topic]));
const byBook = new Map(books.map(book => [book.id, book]));

// Consultas naturais para cada um dos 35 temas
const naturalQueries = new Map([
  ["ppa-ldo-loa", "PPA LDO LOA leis orçamentárias"],
  ["restos-a-pagar", "restos a pagar despesa"],
  ["divida-publica-operacoes-credito", "dívida pública operações de crédito"],
  ["aposentadoria-especial-agentes-nocivos", "aposentadoria especial agentes nocivos"],
  ["bpc-loas-assistencia", "BPC LOAS prestação continuada"],
  ["recurso-administrativo-inss", "recurso administrativo INSS"],
  ["tratados-direitos-humanos-hierarquia", "tratados direitos humanos hierarquia"],
  ["imunidades-diplomaticas", "imunidades diplomáticas"],
  ["extradicao-lei-migracao", "extradição direito brasileiro"],
  ["refugio-protecao-internacional", "refúgio refugiado proteção"],
  ["solucao-pacifica-controversias", "solução pacífica controvérsias internacionais"],
  ["sistema-eleitoral-proporcional", "sistema eleitoral proporcional"],
  ["federacoes-partidarias", "federações partidárias"],
  ["doacoes-financiamento-campanha", "doações financiamento campanha"],
  ["condutas-vedadas-agentes-publicos", "condutas vedadas agentes públicos"],
  ["abuso-poder-economico-eleitoral", "abuso de poder econômico eleições"],
  ["usucapiao-especial-urbana", "usucapião especial urbana"],
  ["direito-preempcao-urbano", "direito de preempção urbanística"],
  ["operacoes-urbanas-consorciadas", "operações urbanas consorciadas"],
  ["transferencia-direito-construir", "transferência direito de construir"],
  ["consorcio-imobiliario-estatuto-cidade", "consórcio imobiliário estatuto cidade"],
  ["proposta-dados-criancas-lgpd", "dados crianças adolescentes LGPD"],
  ["revisao-decisoes-automatizadas-lgpd", "revisão decisões automatizadas LGPD"],
  ["comunicacao-incidente-dados", "comunicação incidente dados"],
  ["seguranca-desde-concepcao-lgpd", "segurança desde a concepção LGPD"],
  ["proposta-agentes-tratamento-lgpd", "controlador operador encarregado LGPD"],
  ["cobranca-indebita-consumo", "cobrança indevida repetição indébito"],
  ["superendividamento-consumidor", "superendividamento consumidor"],
  ["execucao-alimentos-prisao-civil", "execução alimentos prisão civil"],
  ["direito-fundamental-educacao", "direito à educação dever Estado"],
  ["legitima-defesa-putativa", "legítima defesa putativa"],
  ["proposta-mediacao-empresarial", "mediação recuperação empresarial"],
  ["direitos-acionistas-sociedade-anonima", "direitos essenciais acionistas"],
  ["coautoria-obras-intelectuais", "coautoria obras intelectuais"],
  ["dominio-publico-direitos-autorais", "domínio público direitos autorais"],
]);

// Termos adicionais não devem colidir entre temas distintos
const seenSynonyms = new Map();
for (const entry of cycle.termos_busca_adicionais) {
  const topic = byId.get(novemberTopicId(entry.tema_id));
  assert.ok(topic, "Tema de sinônimo ausente: " + entry.tema_id);
  for (const term of entry.termos_busca) {
    const key = normalize(term);
    assert.ok(!seenSynonyms.has(key), "Sinônimo duplicado no Ciclo 3: " + term);
    seenSynonyms.set(key, topic.id);
    assert.ok(topic.aliases.some(alias => normalize(alias) === key), "Sinônimo não incorporado: " + term);
    const otherOwner = topics.find(t => t.id !== topic.id && t.aliases.some(alias => normalize(alias) === key));
    assert.equal(otherOwner, undefined, "Colisão de sinônimo '" + term + "' com tema " + otherOwner?.id);
  }
}

// Consultas nas quais fichas de livros (`livro/...`) aparecem antes do tema por correspondência de título da obra
const allowedBookAboveTopic = new Set([
  "divida-publica-operacoes-credito",
  "tratados-direitos-humanos-hierarquia",
  "proposta-mediacao-empresarial",
]);

for (const row of cycle.amostra) {
  const topic = byId.get(novemberTopicId(row.tema_id));
  assert.ok(topic, "Tema ausente: " + row.tema_id);
  assert.equal(topic.area, row.area_id, "Área divergente: " + row.tema_id);
  assert.equal(row.estado, "aprovado_para_integracao");

  assert.ok(findEntries(topic.title).some(hit => hit.route === "livros/" + topic.id), "Falha na busca por título: " + topic.id);
  const q = naturalQueries.get(topic.id);
  assert.ok(q, "Consulta natural ausente para: " + topic.id);
  const searchHits = await bibliography.search(q);
  const overallIdx = searchHits.findIndex(hit => hit.route === "livros/" + topic.id);
  assert.ok(overallIdx >= 0, "Falha na busca natural '" + q + "' para: " + topic.id);
  const topicHits = searchHits.filter(hit => hit.route.startsWith("livros/"));
  assert.equal(topicHits[0]?.route, "livros/" + topic.id, "Tema esperado não é #1 entre temas para '" + q + "': " + topicHits[0]?.route);
  if (allowedBookAboveTopic.has(topic.id)) {
    assert.ok(overallIdx <= 3, "Posição geral muito baixa (#" + (overallIdx + 1) + ") para '" + q + "'");
  } else {
    assert.equal(overallIdx, 0, "Tema esperado não é #1 geral para '" + q + "' (encontrado em #" + (overallIdx + 1) + ": " + searchHits.slice(0, 3).map(h => h.route).join(", ") + ")");
  }

  const book = byBook.get(canonicalBookId(row.obra_id));
  const edition = book?.editions.find(entry => entry.id === row.edicao_id);
  assert.ok(book && edition, "Obra ou edição ausente para amostra: " + topic.id);
  const { ref } = readingEvidence(topic, book, edition);
  assert.equal(ref?.where, "Página " + row.localizacao.pagina, "Página divergente na amostra: " + topic.id);
  assert.equal(ref?.section, row.localizacao.secao, "Seção divergente na amostra: " + topic.id);
  assert.equal(ref?.url, row.evidencia_url, "URL divergente na amostra: " + topic.id);
}

for (const item of cycle.indicacoes_novas) {
  const topic = byId.get(novemberTopicId(item.tema_id));
  const book = byBook.get(canonicalBookId(item.obra_id));
  const edition = book?.editions.find(entry => entry.id === item.edicao_id && entry.isbn === item.isbn);
  assert.ok(topic && book && edition, "Vínculo inválido: " + item.tema_id + "/" + item.obra_id + "/" + item.edicao_id);
  assert.equal(item.evidencia.tipo, "sumario_da_edicao");
  assert.ok(Number.isInteger(item.localizacao.pagina));
  assert.match(item.evidencia.url, /^https:\/\/(juspodivmdigital\.com\.br\/cdn\/pdf\/JUS\d+-Sumario\.pdf|sumarios\.grupogen\.com\.br\/jur\/[A-Z]+\/\d+_SUM\.pdf)$/);
  const { ref } = readingEvidence(topic, book, edition);
  assert.equal(ref?.where, "Página " + item.localizacao.pagina, "Página divergente: " + item.tema_id + "/" + item.obra_id);
  assert.equal(ref?.section, item.localizacao.secao, "Seção divergente: " + item.tema_id + "/" + item.obra_id);
  assert.equal(ref?.url, item.evidencia.url, "URL divergente: " + item.tema_id + "/" + item.obra_id);
  assert.ok(topic.recommendations[book.id]?.reason?.length > 50, "Justificativa curta: " + item.tema_id + "/" + item.obra_id);
}

const checkedIsbns = [
  "9786559643295", "9786559775323", "9786559646531", "9786559645831", "9788530985585",
  "9788544270752", "9788544269237", "9788544270646", "9788544273098", "9786559644643",
  "9786559642083", "9788544270042", "9786559648849", "9788544271001", "9786559648580",
  "9788544269848", "9788544269954", "9786559642816", "9788544276334",
];
for (const isbn of checkedIsbns) {
  assert.equal(books.filter(book => book.editions.some(edition => edition.isbn === isbn)).length, 1, "Duplicação de ISBN: " + isbn);
}

console.log("Ciclo 3: 35 temas resolvidos (0 lacunas restantes), 39 vínculos comprovados, 5 novas obras e 14 reutilizadas.");
