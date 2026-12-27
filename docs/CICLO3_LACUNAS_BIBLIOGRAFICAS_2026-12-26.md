# Ciclo 3 — Resolução das 35 lacunas bibliográficas (26/12/2026)

## Resumo executivo

A partir da `main` consolidada pós-PR #24 (`2d1c701e6672a44f8a23f47fc69027310466304f`), este ciclo examinou individualmente os **35 temas sem indicação bibliográfica** distribuídos em 12 áreas do catálogo e resolveu **35/35 lacunas** (`temas_sem_livro_indicado: 0`) utilizando exclusivamente seções e páginas confirmadas nos sumários oficiais das editoras (Editora Juspodivm e Grupo GEN).

- **Sem novos temas, áreas ou funcionalidades.**
- **Reaproveitamento prioritário do acervo:** 14 obras já cadastradas cobriram 29 dos 35 temas.
- **Ampliação mínima e justificada:** apenas 5 obras novas foram cadastradas (com ISBN único e sumário oficial PDF verificado) para os 6 temas que não encontravam seção específica comprovada no acervo anterior.
- **Total de novos vínculos tema–obra:** 39 indicações (35 principais + 4 segundas leituras em obras já cadastradas de Consumidor, Constitucional e Penal I).

## Metodologia

1. Todos os 35 temas sem recomendação foram listados diretamente de `dist/data.mjs`.
2. Para cada área afetada, foram priorizados os sumários oficiais em PDF das edições já presentes no catálogo (`juspodivmdigital.com.br/cdn/pdf/JUS*-Sumario.pdf` e `sumarios.grupogen.com.br/jur/{SEL}/{ISBN}_SUM.pdf`).
3. As páginas registradas correspondem à **paginação impressa indicada no sumário oficial** da edição correspondente; não implicam leitura integral da obra.
4. Para os 6 temas sem seção específica comprovada no acervo existente (`recurso-administrativo-inss`, `abuso-poder-economico-eleitoral`, `proposta-agentes-tratamento-lgpd`, `direitos-acionistas-sociedade-anonima`, `coautoria-obras-intelectuais` e `dominio-publico-direitos-autorais`), foram selecionadas edições com sumário oficial PDF acessível e ISBN conferido como livre no catálogo.
5. Para `proposta-mediacao-empresarial`, foi utilizado o sumário oficial da **5ª edição (2026)** de *Manual de Direito Empresarial* (Bensoussan e Boiteux, `9788544276334`, `JUS5143-Sumario.pdf`), exatamente a edição cadastrada no catálogo.
6. Todas as justificativas (`por_que_ler`) descrevem o recorte concreto da seção e sua utilidade para o tema, evitando rótulos indevidos como "primeira leitura" sem exame pedagógico completo.

## Indicadores antes e depois

| Indicador | `main` (`2d1c701`) | Pós-Ciclo 3 | Variação |
|---|---:|---:|---:|
| Áreas | 19 | 19 | 0 |
| Temas | 308 | 308 | 0 |
| Obras cadastradas | 291 | 296 | +5 |
| Edições cadastradas | 309 | 314 | +5 |
| Temas com indicação bibliográfica | 273 | 308 | +35 |
| Temas sem indicação bibliográfica | 35 | 0 | -35 |
| Vínculos tema–obra | 455 | 494 | +39 |
| ISBNs duplicados | 0 | 0 | 0 |
| Erros estruturais (`--strict`) | 0 | 0 | 0 |

## Obras novas cadastradas (5)

| `obra_id` | Título | Autoria | Edição / Ano | Editora | ISBN | Sumário oficial |
|---|---|---|---|---|---|---|
| `bellote-gomes-empresarial-2022` | *Manual de Direito Empresarial* | Fábio Bellote Gomes | 9ª ed., 2022 | Editora Método | `9786559643295` | [PDF](https://sumarios.grupogen.com.br/jur/MET/9786559643295_SUM.pdf) |
| `jose-jairo-gomes-eleitoral-2023` | *Direito Eleitoral* | José Jairo Gomes | 19ª ed., 2023 | Editora Atlas | `9786559775323` | [PDF](https://sumarios.grupogen.com.br/jur/ATL/9786559775323_SUM.pdf) |
| `castro-lazzari-previdenciario-2023` | *Manual de Direito Previdenciário* | Carlos Alberto Pereira de Castro; João Batista Lazzari | 26ª ed., 2023 | Editora Forense | `9786559646531` | [PDF](https://sumarios.grupogen.com.br/jur/FOR/9786559646531_SUM.pdf) |
| `frazao-carvalho-milanez-dados-2022` | *Curso de Proteção de Dados Pessoais: Fundamentos da LGPD* | Ana Frazão; Angelo Prata de Carvalho; Giovanna Milanez | 1ª ed., 2022 | Editora Forense | `9786559645831` | [PDF](https://sumarios.grupogen.com.br/jur/FOR/9786559645831_SUM.pdf) |
| `bittar-direito-autor-2019` | *Direito de Autor* | Carlos Alberto Bittar (atual. Eduardo Carlos Bianca Bittar) | 7ª ed., 2019 | Editora Forense | `9788530985585` | [PDF](https://sumarios.grupogen.com.br/jur/FOR/9788530985585_SUM.pdf) |

## Os 35 temas resolvidos (39 vínculos comprovados)

| Área | Tema (`tema_id`) | Obra (`obra_id`) | Edição / ISBN | Seção | Página | Evidência |
|---|---|---|---|---|---:|---|
| Financeiro | `ppa-ldo-loa` | `leite-financeiro` | `9788544270752` | Capítulo 2, item 8 — Das Leis Orçamentárias (PPA, LDO e LOA) | 237 | [JUS5103](https://juspodivmdigital.com.br/cdn/pdf/JUS5103-Sumario.pdf) |
| Financeiro | `restos-a-pagar` | `leite-financeiro` | `9788544270752` | Capítulo 4, item 6 — Restos a Pagar | 457 | [JUS5103](https://juspodivmdigital.com.br/cdn/pdf/JUS5103-Sumario.pdf) |
| Financeiro | `divida-publica-operacoes-credito` | `leite-financeiro` | `9788544270752` | Capítulo 5, itens 6.2 e 9.2 — Dívida pública e contratação das operações de crédito | 697 | [JUS5103](https://juspodivmdigital.com.br/cdn/pdf/JUS5103-Sumario.pdf) |
| Previdenciário | `aposentadoria-especial-agentes-nocivos` | `garcia-previdenciario` | `9788544269237` | Capítulo 5, item 5.11 — Aposentadoria especial | 305 | [JUS4950](https://juspodivmdigital.com.br/cdn/pdf/JUS4950-Sumario.pdf) |
| Previdenciário | `bpc-loas-assistencia` | `garcia-previdenciario` | `9788544269237` | Capítulo 12, item 12.10 — Benefício de prestação continuada | 620 | [JUS4950](https://juspodivmdigital.com.br/cdn/pdf/JUS4950-Sumario.pdf) |
| Previdenciário | `recurso-administrativo-inss` | `castro-lazzari-previdenciario-2023` *(nova)* | `9786559646531` | Parte IV, Capítulo 24, item 24.3.4 — Processo Administrativo Previdenciário: Fase recursal | 310 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559646531_SUM.pdf) |
| Internacional | `tratados-direitos-humanos-hierarquia` | `portela-internacional` | `9788544270646` | Parte I, Capítulo III, item 14.2 — Hierarquia dos tratados de direitos humanos no Direito interno brasileiro | 149 | [JUS5111](https://juspodivmdigital.com.br/cdn/pdf/JUS5111-Sumario.pdf) |
| Internacional | `imunidades-diplomaticas` | `portela-internacional` | `9788544270646` | Parte I, Capítulo VI, item 2.2 — Privilégios e imunidades diplomáticas | 233 | [JUS5111](https://juspodivmdigital.com.br/cdn/pdf/JUS5111-Sumario.pdf) |
| Internacional | `extradicao-lei-migracao` | `portela-internacional` | `9788544270646` | Parte I, Capítulo IX, item 5 — Extradição | 350 | [JUS5111](https://juspodivmdigital.com.br/cdn/pdf/JUS5111-Sumario.pdf) |
| Internacional | `refugio-protecao-internacional` | `portela-internacional` | `9788544270646` | Parte I, Capítulo IX, item 7.2 — O refúgio | 395 | [JUS5111](https://juspodivmdigital.com.br/cdn/pdf/JUS5111-Sumario.pdf) |
| Internacional | `solucao-pacifica-controversias` | `portela-internacional` | `9788544270646` | Parte I, Capítulo XVII — Solução Pacífica de Controvérsias Internacionais | 679 | [JUS5111](https://juspodivmdigital.com.br/cdn/pdf/JUS5111-Sumario.pdf) |
| Eleitoral | `sistema-eleitoral-proporcional` | `zilio-eleitoral` | `9788544273098` | Capítulo 8, item 2 — Sistema Proporcional | 81 | [JUS5443](https://juspodivmdigital.com.br/cdn/pdf/JUS5443-Sumario.pdf) |
| Eleitoral | `federacoes-partidarias` | `zilio-eleitoral` | `9788544273098` | Capítulo 10, item 7 — Federação partidária | 167 | [JUS5443](https://juspodivmdigital.com.br/cdn/pdf/JUS5443-Sumario.pdf) |
| Eleitoral | `doacoes-financiamento-campanha` | `zilio-eleitoral` | `9788544273098` | Capítulo 24, itens 2.6 e 2.7 — Arrecadação e doações de recursos financeiros de campanhas | 650 | [JUS5443](https://juspodivmdigital.com.br/cdn/pdf/JUS5443-Sumario.pdf) |
| Eleitoral | `condutas-vedadas-agentes-publicos` | `zilio-eleitoral` | `9788544273098` | Capítulo 27, item 7 — Condutas vedadas | 887 | [JUS5443](https://juspodivmdigital.com.br/cdn/pdf/JUS5443-Sumario.pdf) |
| Eleitoral | `abuso-poder-economico-eleitoral` | `jose-jairo-gomes-eleitoral-2023` *(nova)* | `9786559775323` | Capítulo 21, item 21.2.5 — Abuso de poder econômico | 557 | [GEN](https://sumarios.grupogen.com.br/jur/ATL/9786559775323_SUM.pdf) |
| Urbanístico | `usucapiao-especial-urbana` | `bordalo-direito-urbanistico` | `9786559644643` | Capítulo 5, item 5.6.1 — Usucapião especial individual urbanística | 63 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559644643_SUM.pdf) |
| Urbanístico | `direito-preempcao-urbano` | `bordalo-direito-urbanistico` | `9786559644643` | Capítulo 5, item 5.10 — Direito de preempção | 78 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559644643_SUM.pdf) |
| Urbanístico | `operacoes-urbanas-consorciadas` | `bordalo-direito-urbanistico` | `9786559644643` | Capítulo 5, item 5.12 — Operações urbanas consorciadas | 85 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559644643_SUM.pdf) |
| Urbanístico | `transferencia-direito-construir` | `bordalo-direito-urbanistico` | `9786559644643` | Capítulo 5, item 5.13 — Transferência do direito de construir | 88 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559644643_SUM.pdf) |
| Urbanístico | `consorcio-imobiliario-estatuto-cidade` | `bordalo-direito-urbanistico` | `9786559644643` | Capítulo 5, item 5.15.1 — Consórcio imobiliário | 91 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559644643_SUM.pdf) |
| Digital | `proposta-dados-criancas-lgpd` | `bioni-et-al-tratado` | `9786559642083` | Parte II, Capítulo 10 — A Proteção de Dados Pessoais de Crianças e Adolescentes | 201 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559642083_SUM.pdf) |
| Digital | `revisao-decisoes-automatizadas-lgpd` | `bioni-et-al-tratado` | `9786559642083` | Parte II, Capítulo 12 — O Direito à Explicação entre a Experiência Europeia e a sua Positivação na LGPD | 245 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559642083_SUM.pdf) |
| Digital | `comunicacao-incidente-dados` | `bioni-et-al-tratado` | `9786559642083` | Parte II, Capítulo 17 — Segurança da Informação e Vazamento de Dados | 341 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559642083_SUM.pdf) |
| Digital | `seguranca-desde-concepcao-lgpd` | `bioni-et-al-tratado` | `9786559642083` | Parte II, Capítulo 22 — Privacy by Design: Conceito, Fundamentos e Aplicabilidade na LGPD | 449 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559642083_SUM.pdf) |
| Digital | `proposta-agentes-tratamento-lgpd` | `frazao-carvalho-milanez-dados-2022` *(nova)* | `9786559645831` | Capítulo XII — Agentes de Tratamento e Encarregado | 279 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559645831_SUM.pdf) |
| Consumidor | `cobranca-indebita-consumo` | `netto-consumidor` | `9788544270042` | Capítulo XII, item 15.2 — Direito do consumidor cobrado indevidamente ao dobro do que houver pago | 493 | [JUS4988](https://juspodivmdigital.com.br/cdn/pdf/JUS4988-Sumario.pdf) |
| Consumidor | `cobranca-indebita-consumo` *(2ª leitura)* | `miragem-curso-consumidor` | `9786559648849` | Parte II, item 2.3.2.2 — Cobrança indevida de dívida | 347 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559648849_SUM.pdf) |
| Consumidor | `superendividamento-consumidor` | `netto-consumidor` | `9788544270042` | Capítulo XVII, item 5 — A prevenção e o tratamento do superendividamento: arts. 54-A e seguintes do CDC | 621 | [JUS4988](https://juspodivmdigital.com.br/cdn/pdf/JUS4988-Sumario.pdf) |
| Consumidor | `superendividamento-consumidor` *(2ª leitura)* | `miragem-curso-consumidor` | `9786559648849` | Parte II, Capítulo 4 — Superendividamento do Consumidor | 761 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559648849_SUM.pdf) |
| Processo Civil | `execucao-alimentos-prisao-civil` | `neves` | `9788544271001` | Capítulo 54, item 54.1 — Execução de prestação alimentícia (prisão civil na p. 922) | 917 | [JUS5079](https://juspodivmdigital.com.br/cdn/pdf/JUS5079-Sumario.pdf) |
| Constitucional | `direito-fundamental-educacao` | `paulo-alexandrino-resumo-constitucional` | `9786559648580` | Capítulo 14, item 2 — Educação (arts. 205 a 214) | 434 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559648580_SUM.pdf) |
| Constitucional | `direito-fundamental-educacao` *(2ª leitura)* | `nathalia-masson-constitucional-2026` | `9788544269848` | Capítulo 21, item 3 — Da educação, da cultura e do desporto (arts. 205 a 217, CF/88) | 1157 | [JUS5006](https://juspodivmdigital.com.br/cdn/pdf/JUS5006-Sumario.pdf) |
| Penal I | `legitima-defesa-putativa` | `cunha` | `cunha-2026` / `9788544269954` | Parte 2, Capítulo III, item 5 — Descriminante putativa | 420 | [JUS6121](https://juspodivmdigital.com.br/cdn/pdf/JUS6121-Sumario.pdf) |
| Penal I | `legitima-defesa-putativa` *(2ª leitura)* | `nucci` | `nucci-18` / `9786559642816` | Capítulo XIX, itens 12 a 14 — Descriminantes putativas | 283 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9786559642816_SUM.pdf) |
| Empresarial | `proposta-mediacao-empresarial` | `bensoussan-boiteux-empresarial-2026` | `9788544276334` | Capítulo 6, III, item 5 — Conciliações e mediações antecedentes ou incidentais aos processos de recuperação judicial | 774 | [JUS5143](https://juspodivmdigital.com.br/cdn/pdf/JUS5143-Sumario.pdf) |
| Empresarial | `direitos-acionistas-sociedade-anonima` | `bellote-gomes-empresarial-2022` *(nova)* | `9786559643295` | Capítulo 2, item 2.8.6.1 — Direitos essenciais dos acionistas | 128 | [GEN](https://sumarios.grupogen.com.br/jur/MET/9786559643295_SUM.pdf) |
| Propriedade Intelectual | `coautoria-obras-intelectuais` | `bittar-direito-autor-2019` *(nova)* | `9788530985585` | Capítulo VI, item 42 — A obra em coautoria e suas diferentes modalidades | 60 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9788530985585_SUM.pdf) |
| Propriedade Intelectual | `dominio-publico-direitos-autorais` | `bittar-direito-autor-2019` *(nova)* | `9788530985585` | Capítulo XI, itens 116 a 119 — A limitação temporal dos direitos patrimoniais e o ingresso da obra no domínio público | 131 | [GEN](https://sumarios.grupogen.com.br/jur/FOR/9788530985585_SUM.pdf) |

## Verificação de busca e sinônimos adicionados

Em revisão pré-merge, foram recuperadas integralmente as **5 consultas naturais originais** que inicialmente retornaram vazio na busca do catálogo (`dist/catalogo/busca.mjs` foi preservado intacto):

| Tema (`tema_id`) | Consulta original | Causa raiz (casamento exato de tokens sem flexão) | Sinônimos incorporados (`termos_busca_adicionais`) | Posição após ajuste |
|---|---|---|---|---|
| `recurso-administrativo-inss` | `"recurso administrativo INSS"` | Aliases tinham apenas o plural `"recursos administrativos"` / `"administrativamente"` | `"recurso administrativo no INSS"`, `"recurso administrativo contra decisão do INSS"` | **#1/1** geral (`#1/1` tema) |
| `refugio-protecao-internacional` | `"refúgio refugiado proteção"` | Nenhum alias continha `"proteção"` | `"proteção internacional e refúgio"`, `"proteção de refugiados"` | **#1/1** geral (`#1/1` tema) |
| `superendividamento-consumidor` | `"superendividamento consumidor"` | Aliases continham apenas o plural `"consumidores"` | `"superendividamento do consumidor"`, `"tratamento do superendividamento do consumidor"` | **#1/1** geral (`#1/1` tema) |
| `execucao-alimentos-prisao-civil` | `"execução alimentos prisão civil"` | Aliases usavam apenas `"cumprimento de sentença"`, sem `"execução"` | `"execução de alimentos e prisão civil"`, `"execução de prestação alimentícia"` | **#1/1** geral (`#1/1` tema) |
| `dominio-publico-direitos-autorais` | `"domínio público direitos autorais"` | Aliases usavam `"direitos patrimoniais"`, sem `"direitos autorais"` | `"domínio público nos direitos autorais"`, `"domínio público e direito autoral"` | **#1/1** geral (`#1/1` tema) |

Além das 5 consultas recuperadas, dois ajustes pontuais de relevância foram adicionados sem alterar o algoritmo de busca:
- `legitima-defesa-putativa`: `"legítima defesa putativa"`, `"descriminante putativa"` — subiu de `#3/3` para **#1/1** geral.
- `tratados-direitos-humanos-hierarquia`: `"hierarquia dos tratados de direitos humanos"` — permaneceu **#1/1** entre temas (`#4/4` geral, atrás apenas de 3 fichas de livros RVBI sobre o mesmo assunto).

**Resultado consolidado das 35 consultas naturais originais:** **35/35** retornam o tema esperado em **#1 entre temas (`livros/`)** e **32/35** em **#1 geral**. As 3 exceções no ranking geral (`divida-publica-operacoes-credito` `#2/2`, `proposta-mediacao-empresarial` `#2/3` e `tratados-direitos-humanos-hierarquia` `#4/4`) ocorrem porque fichas de livros (`livro/...`) cujo título contém os termos da consulta aparecem antes do tema.

## Observações editoriais para ciclos futuros

- **Edições mais recentes das 5 obras novas:** `bellote-gomes-empresarial-2022` (2022), `jose-jairo-gomes-eleitoral-2023` (2023), `castro-lazzari-previdenciario-2023` (2023), `frazao-carvalho-milanez-dados-2022` (2022) e `bittar-direito-autor-2019` (2019) foram registradas nas edições com sumário oficial PDF publicamente verificável. Quando sumários oficiais de edições posteriores forem disponibilizados, as referências de página poderão ser atualizadas sem perda do histórico.
- **Revisão normativa substantiva:** permanece independente da cobertura bibliográfica; o foco deste ciclo foi exclusivamente zerar as 35 lacunas de indicação de livro sem inventar metadados.

## Como regenerar e verificar

```bash
python scripts/gerar_curadoria_novembro.py
node scripts/check-ciclo3-bibliografia.mjs
node scripts/auditar-catalogo.mjs --strict
```
