// Gera as três LPs da Elementar a partir da copy do Flow.
// Uso: node build.mjs   →   industria/index.html, rural/index.html, mineracao/index.html, index.html
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pageV2 } from "./layout-v2.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FOOTER = {
  name: "Elementar Soluções Ambientais",
  cnpj: "CNPJ 35.085.912/0001-98",
  mail: "comercial@elementarambiental.com",
  tel: "(62) 3242-9208",
  addr: ["Rua 03, número 800, Edifício Office Tower, salas 104/105", "CEP 74115-050, Setor Oeste, Goiânia, Goiás"],
};

// Números do site institucional (elementarambiental.com), consultado em 11/12/2026:
// fundação em 2018 (página "A Elementar") e contadores das páginas de serviço.
// A copy previa rótulos por segmento ainda sem número; o cliente precisa validar.
const FIGURES = [
  ["8", "anos de atuação"],
  ["+1.000", "empresas atendidas"],
  ["+3.000", "estudos e regularizações ambientais realizados"],
];
// Números validados pelo cliente em 11/12/2026.
const FIGURES_TODO = "";

// Origem das fotos (provisórias, para o protótipo).
const SRC = {
  "min-cava-caminhao": "big-truck-looks-small-in-an-open.jpg",
  "min-cava-serra": "cava-de-mineracao-ao-redor-do-pico.jpg",
  "min-escavadeira": "excavator-callow-rock-quarry-geograph-org-uk.jpg",
  "min-pedreira": "excavator-in-dove-holes-limestone-quarry-geograph.jpg",
  "min-caminhao": "sunrise-dam-gold-mine-open-pit-04.jpg",
  "min-bancadas": "sunrise-dam-gold-mine-open-pit-06.jpg",
  "rur-lavoura-go": "cores-do-brasil-em-lavoura-de-soja.jpg",
  "rur-soja": "plantacao-de-soja.jpg",
  "rur-pivo": "center-pivot-irrigation.jpg",
  "rur-gado": "reprodutores-fazenda-sao-caetano-e-sao-jose.jpg",
  "rur-cerrado": "cerrado-campo-sujo.jpg",
  "rur-vereda": "grande-sertao-veredas-1.jpg",
  "ind-efluentes": "cbu-wastewater-treatment-plant-05.jpg",
  "ind-tanques": "industrial-storage-tanks-geograph-org-uk-6971707.jpg",
  "ind-galpao": "interior-industria-maderera.jpg",
  "ind-linha": "pod-arselon-yarn-production-line.jpg",
  "ind-reservatorios": "polyethylene-chemical-storage-tanks-bw0544.jpg",
  "ind-chamine": "tourcoing-masurel-av-amsterdam.jpg",
};
const CREDITS = JSON.parse(readFileSync(join(ROOT, "assets/fotos/credits.json"), "utf8"));
const creditOf = (name) => {
  if (name === "rur-entardecer") return "Entardecer no campo, Unsplash";
  const c = CREDITS.find((x) => x.file.endsWith(SRC[name]));
  return c ? `${c.creator}, ${c.license}` : null;
};

const PAGES = [
  {
    slug: "industria",
    title: "Soluções ambientais para indústrias em Goiás | Elementar",
    desc: "Licenciamento, resíduos, efluentes, emissões, outorga e condicionantes conduzidos por uma equipe técnica que conhece as exigências ambientais do setor industrial.",
    photos: {
      a: ["ind-galpao", "Interior de um galpão industrial com linha de produção"],
      b: ["ind-chamine", "Chaminé de uma planta industrial sob céu claro"],
      c: ["ind-linha", "Linha de produção com bobinas de fio amarelo"],
      proof: ["ind-tanques", "Tanques de armazenamento industriais à beira d'água"],
      s1: ["ind-reservatorios", "Reservatórios para armazenamento de produtos químicos"],
      s2: ["ind-chamine", "Chaminé e edifício de uma planta industrial"],
      services: ["ind-efluentes", "Tanque circular de uma estação de tratamento de efluentes"],
      care: ["ind-galpao", "Galpão industrial visto por dentro"],
    },
    hero: {
      kicker: "SOLUÇÕES AMBIENTAIS PARA INDÚSTRIAS EM GOIÁS",
      h1: "Regularização e gestão ambiental para manter sua indústria em conformidade",
      sub: "Licenciamento, resíduos, efluentes, emissões, outorga e condicionantes conduzidos por uma equipe técnica que conhece as exigências ambientais do setor industrial.",
      cta: "Fale com um especialista",
    },
    form: {
      title: "Conte o que sua indústria precisa resolver",
      fields: [
        ["nome", "Nome", "text"],
        ["whatsapp", "WhatsApp", "tel"],
        ["email", "E-mail", "email"],
        ["municipio", "Município da empresa", "text"],
      ],
      groups: [["Qual a sua necessidade?", ["Licença nova", "Renovação", "Regularização de empresa sem licença", "Resíduos ou efluentes", "Assessoria contínua", "Outro"]]],
      submit: "Enviar e continuar no WhatsApp",
      note: "Atendimento voltado a demandas ambientais de indústrias. Não realizamos emissão de alvará de funcionamento.",
      wa: "Olá! Preciso de apoio ambiental para a minha indústria. [IND]",
    },
    sections: [
      {
        type: "proof",
        h2: "Indústrias que já contaram com a Elementar",
        text: "Atuamos na regularização e gestão ambiental de operações industriais, com experiência em licenciamento, resíduos, efluentes, emissões, outorgas, monitoramentos e atendimento a condicionantes em Goiás.",
        clients: ["Sakura", "Topázio"],
        figures: FIGURES,
        figuresTodo: FIGURES_TODO,
      },
      {
        type: "signals",
        h2: "Pendências ambientais podem gerar autuações, paralisações e custos inesperados",
        text: "Licenças desatualizadas, controles incompletos e obrigações em aberto também podem afetar a regularidade e a reputação da empresa.",
        items: [
          ["Licença ambiental vencida ou inexistente", "Operação sem regularização ou com licenças desatualizadas precisa ter a situação avaliada para definir o processo aplicável."],
          ["Resíduos sem gerenciamento estruturado", "Armazenamento, transporte ou destinação inadequados aumentam a exposição da empresa a pendências ambientais."],
          ["Efluentes e emissões que exigem controle", "Parâmetros fora dos limites aplicáveis ou sem monitoramento adequado precisam de avaliação e acompanhamento técnico."],
          ["Captação de água sem documentação válida", "O uso de recursos hídricos pode exigir outorga e documentação compatível com a captação realizada pela indústria."],
          ["Condicionantes pendentes", "Exigências vinculadas às licenças ambientais ainda não atendidas podem comprometer a regularidade da operação."],
          ["Documentos e processos sem controle", "Informações dispersas e falta de acompanhamento de prazos aumentam o risco de perder entregas e obrigações ambientais."],
        ],
        cta: "Fale com um especialista",
      },
      {
        type: "services",
        h2: "Licenciamento, resíduos, efluentes, outorga e monitoramentos para a rotina industrial",
        text: "A atuação é definida conforme a atividade, o porte da operação e as exigências ambientais aplicáveis à empresa.",
        items: [
          ["Licenciamento ambiental", "Condução de processos de licenciamento, renovações e alterações junto aos órgãos competentes."],
          ["Licença ambiental corretiva", "Apoio na regularização de indústrias que já estão em operação e precisam adequar sua situação ambiental."],
          ["PGRS e gestão de resíduos", "Elaboração e implementação do Plano de Gerenciamento de Resíduos Sólidos, com foco na rastreabilidade e na destinação correta dos resíduos."],
          ["Efluentes e emissões atmosféricas", "Estudos, projetos e suporte técnico para o controle de efluentes líquidos e emissões atmosféricas conforme a legislação aplicável."],
          ["Outorga de uso da água", "Apoio na regularização de captações e no uso de recursos hídricos, com análise técnica e documental."],
          ["Monitoramentos e análises", "Planejamento e acompanhamento de campanhas de monitoramento de água, efluentes, emissões, ruído, solo e outros parâmetros aplicáveis à operação."],
          ["Condicionantes e adequação às normas ambientais", "Acompanhamento das exigências previstas nas licenças e suporte para adequação à legislação aplicável ao setor."],
        ],
        cta: "Quero avaliar minha situação ambiental",
      },
      {
        type: "care",
        h2: "Prazos, condicionantes e documentos ambientais acompanhados ao longo do ano",
        text: [
          "Para indústrias sem engenheiro ambiental interno, a assessoria contínua mantém as obrigações ambientais previstas no escopo sob acompanhamento técnico. Licenças emitidas continuam exigindo controle de prazos, relatórios, monitoramentos, condicionantes e documentação.",
          "A equipe organiza as próximas entregas, acompanha as demandas recorrentes e orienta a empresa sobre o que precisa ser preparado em cada etapa.",
        ],
        items: ["Acompanhamento de prazos e condicionantes", "Organização de documentos e processos ambientais", "Planejamento e acompanhamento de monitoramentos", "Suporte na adequação às exigências aplicáveis"],
        cta: "Quero conhecer a assessoria contínua",
      },
      {
        type: "steps",
        h2: "A situação da operação define o processo, os documentos e as próximas entregas",
        text: "A equipe avalia o cenário da indústria, identifica as pendências e conduz as etapas previstas no serviço contratado.",
        items: [
          ["01. Avaliação inicial sem compromisso", "A equipe entende a atividade, a localização, a situação ambiental atual e o motivo que levou a empresa a buscar apoio."],
          ["02. Diagnóstico técnico e documental", "São identificadas licenças, documentos, controles, monitoramentos ou regularizações que precisam ser tratados."],
          ["03. Condução do processo", "A Elementar prepara e acompanha as etapas, documentos e entregas previstas no escopo junto aos órgãos competentes."],
          ["04. Acompanhamento das próximas obrigações", "Quando previsto no serviço, a equipe continua acompanhando condicionantes, monitoramentos, relatórios e demais demandas da operação."],
        ],
        cta: "Solicitar uma avaliação inicial",
      },
      {
        type: "why",
        h2: "Equipe técnica atualizada com a legislação e as particularidades da indústria",
        text: "O atendimento considera o porte da operação, o segmento e os objetivos da empresa antes de definir o escopo de trabalho.",
        items: [
          ["Atendimento técnico especializado", "Equipe experiente e atualizada com a legislação ambiental e com as particularidades do setor industrial."],
          ["Soluções conforme a realidade da operação", "A análise considera o porte da indústria, o segmento, a situação ambiental atual e o que a empresa precisa resolver."],
          ["Apoio em processos e documentações", "Da análise inicial às entregas previstas no serviço, com acompanhamento dos documentos e das etapas necessárias."],
          ["Organização, prevenção de riscos e segurança jurídica", "Mais controle sobre licenças, condicionantes, documentos e prazos ajuda a reduzir pendências que podem afetar a operação."],
        ],
        cta: "Fale com a Elementar",
      },
      {
        type: "faq",
        h2: "Dúvidas sobre licenciamento e gestão ambiental industrial",
        text: "Licenças, prazos e exigências variam conforme a atividade, a localização e a situação ambiental de cada operação.",
        items: [
          ["Minha licença venceu. E agora?", "É preciso avaliar a situação da licença e quais medidas se aplicam à atividade da indústria. A Elementar analisa o caso e orienta sobre o processo necessário para buscar a regularização."],
          ["Uma empresa antiga sem licença consegue se regularizar?", "Existem situações em que uma indústria que já está em operação pode passar por um processo de regularização ambiental. O caminho depende da atividade, da localização e das condições atuais da operação."],
          ["Quanto tempo leva o processo?", "O prazo varia conforme o tipo de licença, os documentos e estudos necessários, a complexidade da atividade e o tempo de análise do órgão competente. A Elementar não trabalha com promessa de prazo ou aprovação."],
          ["Quais órgãos analisam o licenciamento?", "A competência depende da atividade, da localização e das características do empreendimento. Na avaliação inicial, a equipe identifica o enquadramento aplicável ao caso."],
          ["Vocês fazem acompanhamento mensal?", "Sim. A assessoria ambiental contínua pode incluir acompanhamento de condicionantes, documentos, monitoramentos, relatórios e outras demandas recorrentes previstas no escopo contratado."],
          ["Atendem fora de Goiânia?", "Sim. A Elementar atende indústrias em Goiás, incluindo polos como Goiânia, Aparecida de Goiânia, Anápolis, Senador Canedo e Hidrolândia."],
        ],
      },
    ],
    final: {
      h2: "Conte o que precisa ser regularizado ou acompanhado na sua indústria",
      text: "Nossa equipe avalia a situação inicial e orienta sobre o tipo de apoio técnico aplicável ao seu caso.",
      cta: "Fale com um especialista",
    },
    noticeTitle: "Aviso",
    notice: "A Elementar é uma consultoria privada e independente, sem vínculo com órgãos públicos. Prazos, licenças e aprovações dependem da análise dos órgãos competentes e não podem ser garantidos.",
  },

  {
    slug: "rural",
    title: "Soluções ambientais para imóveis rurais em Goiás | Elementar",
    desc: "CAR, DAI, outorga, licenciamento e regularização de áreas para resolver notificações, atender exigências de financiamento e manter a propriedade ambientalmente regular em Goiás.",
    photos: {
      a: ["rur-lavoura-go", "Lavouras de soja ao longo de uma rodovia em Goiás"],
      b: ["rur-gado", "Gado em pasto de uma fazenda no interior de Goiás"],
      c: ["rur-entardecer", "Campo cultivado ao entardecer"],
      proof: ["rur-cerrado", "Vegetação de campo sujo do Cerrado"],
      s1: ["rur-pivo", "Pivô central de irrigação sobre uma lavoura"],
      s2: ["rur-vereda", "Vereda com buritis e curso d'água no Cerrado"],
      services: ["rur-soja", "Plantação de soja em fileiras até o horizonte"],
    },
    hero: {
      kicker: "SOLUÇÕES AMBIENTAIS PARA IMÓVEIS RURAIS EM GOIÁS",
      h1: "Regularização ambiental do seu imóvel rural",
      sub: "CAR, DAI, outorga, licenciamento e regularização de áreas para resolver notificações, atender exigências de financiamento e manter a propriedade ambientalmente regular em Goiás.",
      cta: "Fale com um especialista",
      ctaNote: "Atendimento em todo o estado de Goiás",
    },
    form: {
      title: "Conte o que precisa regularizar no imóvel",
      fields: [
        ["nome", "Nome", "text"],
        ["whatsapp", "WhatsApp", "tel"],
        ["municipio", "Município do imóvel", "text"],
        ["email", "E-mail", "email", true],
      ],
      groups: [["Qual a sua necessidade?", ["CAR ou DAI", "Notificação ou embargo", "Outorga de água", "Supressão de vegetação", "Financiamento", "Outro"]]],
      submit: "Enviar e continuar no WhatsApp",
      wa: "Olá! Preciso regularizar a parte ambiental do meu imóvel rural. [RUR]",
    },
    sections: [
      {
        type: "duo",
        h2: "Notificação ambiental e financiamento podem exigir a regularização do imóvel",
        text: "Quando surge uma notificação ou o banco pede comprovação de regularidade ambiental, é preciso entender primeiro quais documentos e pendências estão envolvidos.",
        items: [
          ["Recebeu notificação ou embargo?", "Uma notificação por desmatamento ou outra intervenção precisa ser analisada junto com os documentos, os cadastros e a situação ambiental da propriedade.", "Quero avaliar minha notificação"],
          ["Precisa de regularidade ambiental para o financiamento?", "Se o banco pediu CAR, DAI ou outra comprovação ambiental, a análise identifica o que já está regular, o que precisa ser atualizado e quais documentos ainda faltam.", "Preciso regularizar para o financiamento"],
        ],
      },
      {
        type: "signals",
        h2: "Pendências ambientais podem gerar sanções ou limitar os planos para a propriedade",
        text: "CAR inconsistente, uso de água sem documentação ou áreas que precisam de análise podem aparecer justamente quando o produtor busca crédito, amplia a atividade ou precisa responder a uma fiscalização.",
        items: [
          ["CAR desatualizado ou com inconsistências", "O Cadastro Ambiental Rural precisa representar corretamente a situação do imóvel e pode exigir retificação ou regularização."],
          ["Uso de água sem definição documental", "Captação em poços, cursos d'água ou outras fontes precisa ter a situação verificada para identificar a regularização aplicável."],
          ["APP ou Reserva Legal que exige análise", "Áreas de Preservação Permanente e Reserva Legal podem precisar de diagnóstico e definição das medidas necessárias para regularização."],
          ["Supressão de vegetação que precisa de verificação", "Limpeza de área, retirada de vegetação ou outras intervenções precisam ser avaliadas antes da execução quando houver exigências ambientais aplicáveis."],
          ["Notificação, embargo ou exigência ambiental", "Uma comunicação do órgão ambiental pode exigir documentos, análise técnica ou medidas de regularização específicas para o imóvel."],
          ["Documentos e processos sem organização", "CAR, DAI, outorgas, licenças, mapas e demais documentos precisam estar organizados para reduzir inconsistências e retrabalho."],
        ],
        cta: "Fale com um especialista",
      },
      {
        type: "services",
        h2: "CAR, DAI, água, APP e regularização ambiental do imóvel rural",
        text: "Cada propriedade tem uma situação diferente. O trabalho considera o uso do imóvel, os recursos hídricos, os cadastros existentes e as pendências identificadas.",
        items: [
          ["CAR e regularização de imóveis rurais", "Cadastro, retificação e regularização do Cadastro Ambiental Rural, com análise da situação do imóvel."],
          ["Declaração Ambiental do Imóvel (DAI)", "Elaboração e acompanhamento da Declaração Ambiental do Imóvel conforme a legislação vigente."],
          ["Outorga e uso da água", "Apoio para regularização do uso de recursos hídricos, incluindo captação e situações relacionadas ao lançamento de efluentes."],
          ["Licenciamento de atividades rurais", "Orientação e condução dos processos de licenciamento ambiental aplicáveis às atividades desenvolvidas na propriedade."],
          ["Regularização de APP e Reserva Legal", "Diagnóstico da situação, definição de estratégias e apoio técnico na regularização ambiental dessas áreas."],
          ["PRAD e compensações ambientais", "Elaboração e acompanhamento de Planos de Recuperação de Áreas Degradadas e de demandas relacionadas a compensações ambientais."],
          ["Estudos, relatórios e apoio técnico", "Emissão de laudos, diagnósticos, relatórios técnicos e suporte em demandas ambientais específicas da propriedade."],
        ],
        cta: "Quero avaliar a situação do meu imóvel",
      },
      {
        type: "steps",
        h2: "Primeiro identificamos as pendências. Depois definimos o que precisa ser regularizado",
        text: "A análise parte da situação real da propriedade, dos documentos disponíveis e do objetivo do proprietário.",
        items: [
          ["01. Avaliação inicial da situação do imóvel", "A equipe entende a localização, o uso da propriedade, os documentos existentes e o motivo que levou ao contato.", "Primeira avaliação sem compromisso"],
          ["02. Diagnóstico das pendências", "CAR, DAI, áreas protegidas, uso da água, licenças e outros documentos são analisados conforme a demanda."],
          ["03. Condução da regularização", "A Elementar prepara os documentos e acompanha as etapas previstas no escopo junto aos órgãos competentes."],
          ["04. Acompanhamento até as entregas previstas", "A equipe acompanha o processo contratado e orienta sobre documentos, exigências ou complementações que surgirem durante o andamento."],
        ],
        cta: "Solicitar avaliação inicial",
      },
      {
        type: "why",
        h2: "Uma análise feita para a realidade do seu imóvel e do que você pretende fazer nele",
        text: "Regularizar uma propriedade exige olhar para o uso da terra, a documentação existente, os recursos naturais e os objetivos do proprietário.",
        items: [
          ["Atendimento técnico especializado", "Equipe experiente e atualizada com a legislação ambiental aplicável em Goiás."],
          ["Soluções personalizadas para a realidade do imóvel", "A análise considera o perfil da propriedade, a situação encontrada e os objetivos de uso e produção."],
          ["Apoio em processos e documentações", "Da análise inicial às entregas previstas, com acompanhamento técnico dos documentos e das etapas contratadas."],
          ["Mais organização, prevenção de riscos e segurança jurídica", "Ter cadastros, processos e obrigações ambientais organizados reduz o risco de encontrar pendências quando for preciso produzir, financiar ou ampliar."],
          ["Atendimento em todo o estado", "A Elementar atende propriedades rurais e empreendimentos do agronegócio em Goiás, inclusive no interior."],
        ],
        cta: "Fale com a Elementar",
      },
      {
        type: "proof",
        h2: "Propriedades rurais que já contaram com a Elementar",
        text: "Atuamos com proprietários rurais e empreendimentos do agronegócio na identificação de pendências e na condução de soluções técnicas para adequação ambiental.",
        figuresLabel: "Experiência em números",
        figures: FIGURES,
        figuresTodo: FIGURES_TODO,
      },
      {
        type: "faq",
        h2: "O que costuma gerar dúvida na regularização ambiental rural",
        text: "A resposta muda conforme a situação do imóvel, os documentos disponíveis e o tipo de pendência encontrada.",
        items: [
          ["Recebi uma notificação de desmatamento. O que fazer?", "Primeiro, é preciso entender exatamente o que foi apontado. A análise considera a área indicada, a documentação do imóvel, os cadastros existentes e o conteúdo da notificação antes de definir os próximos passos."],
          ["O banco pediu regularidade ambiental. Por onde começo?", "Comece pelos documentos exigidos e pela situação atual da propriedade. CAR, DAI e outras comprovações ambientais podem entrar nessa análise conforme a exigência do financiamento."],
          ["O que é a DAI?", "A DAI é a Declaração Ambiental do Imóvel, utilizada em procedimentos de regularização ambiental da propriedade. A situação do imóvel deve ser analisada para identificar como a declaração se aplica ao caso."],
          ["A DAI precisa de responsável técnico?", "A Instrução Normativa SEMAD nº 11/2026 estabelece regras para a vinculação de responsável técnico à Declaração Ambiental do Imóvel quando sua elaboração ocorre por profissional legalmente habilitado."],
          ["Preciso de outorga para o meu poço ou represa?", "Depende da forma de captação, do uso da água e das características da estrutura existente. A situação precisa ser avaliada para identificar qual documentação ou regularização se aplica ao caso."],
          ["Vocês atendem no interior?", "Sim. A Elementar atende propriedades rurais em todo o estado de Goiás, inclusive no interior."],
          ["Quanto tempo leva?", "O prazo depende do tipo de demanda, da documentação disponível, das pendências encontradas e do tempo de análise do órgão responsável. Prazos e aprovações dependem dos órgãos competentes e não podem ser garantidos."],
        ],
      },
    ],
    final: {
      h2: "Mostre o que precisa ser resolvido no seu imóvel",
      text: "CAR, DAI, água, notificação, supressão de vegetação ou exigência para financiamento. A equipe avalia a situação inicial e orienta sobre a regularização aplicável.",
      cta: "Fale com um especialista",
    },
    noticeTitle: "Informação importante",
    notice: "A Elementar é uma consultoria ambiental privada e independente, sem vínculo com órgãos públicos. Prazos, licenças e aprovações dependem da análise dos órgãos competentes e não são garantidos.",
  },

  {
    slug: "mineracao",
    title: "Licenciamento ambiental para mineração em Goiás | Elementar",
    desc: "Licenciamento, ampliações, renovações, estudos, PRAD e condicionantes para minas, pedreiras e operações minerárias, com suporte técnico junto à ANM e aos órgãos ambientais.",
    photos: {
      a: ["min-caminhao", "Caminhão fora de estrada carregado em uma mina a céu aberto"],
      b: ["min-escavadeira", "Escavadeira trabalhando em uma pedreira"],
      c: ["min-bancadas", "Bancadas de uma cava de mineração a céu aberto"],
      proof: ["min-cava-serra", "Cava de mineração cercada por serras"],
      s1: ["min-cava-caminhao", "Caminhão em uma estrada de acesso dentro da cava"],
      s2: ["min-escavadeira", "Escavadeira carregando material em frente de lavra"],
      services: ["min-pedreira", "Escavadeira vermelha no fundo de uma pedreira de calcário"],
    },
    hero: {
      kicker: "SOLUÇÕES AMBIENTAIS PARA MINERAÇÃO EM GOIÁS",
      h1: "Licenciamento ambiental para mineração em Goiás",
      sub: "Licenciamento, ampliações, renovações, estudos, PRAD e condicionantes para minas, pedreiras e operações minerárias, com suporte técnico junto à ANM e aos órgãos ambientais.",
      cta: "Solicite uma avaliação",
    },
    form: {
      title: "Conte o que sua operação precisa resolver",
      fields: [
        ["nome", "Nome", "text"],
        ["whatsapp", "WhatsApp", "tel"],
        ["email", "E-mail", "email"],
        ["municipio", "Município do empreendimento", "text"],
      ],
      groups: [
        ["Tipo de operação", ["Mina", "Pedreira", "Outra"]],
        ["Qual a sua necessidade?", ["Licença nova", "Ampliação ou renovação", "Estudos", "PRAD", "Condicionantes", "Exigência da ANM", "Outro"]],
      ],
      submit: "Enviar e continuar no WhatsApp",
      wa: "Olá! Preciso de apoio ambiental para uma operação de mineração. [MIN]",
    },
    sections: [
      {
        type: "proof",
        h2: "Processos ambientais que acompanham a operação, não só a licença",
        text: "Atuamos na adequação ambiental de minas, pedreiras e outros empreendimentos do setor, com suporte em licenciamento, estudos, monitoramentos, recuperação de áreas e atendimento às exigências da operação.",
        clientsLabel: "Empreendimentos atendidos",
        clients: [],
        clientsTodo: "Inserir projetos, minas, pedreiras ou empreendimentos",
        figuresLabel: "Experiência em números",
        figures: FIGURES,
        figuresTodo: FIGURES_TODO,
      },
      {
        type: "signals",
        h2: "Pendências ambientais podem colocar a continuidade da operação em risco",
        text: "Licença fora da validade, condicionantes vencidas, reclamações sobre poeira e ruído ou áreas sem recuperação podem gerar sanções, autuações e até interrupção das atividades.",
        items: [
          ["Licença vencida ou inexistente", "Operação sem licença válida ou funcionando em desacordo com o que foi autorizado precisa ter a situação avaliada."],
          ["Condicionantes pendentes", "Exigências previstas no licenciamento ainda não atendidas dentro dos prazos estabelecidos."],
          ["Poeira, ruído e outras emissões", "Reclamações da comunidade, parâmetros sem acompanhamento ou controles insuficientes podem aumentar o risco de autuações."],
          ["Áreas degradadas sem recuperação", "Frentes de lavra, pilhas ou acessos sem recuperação ambiental adequada podem exigir medidas específicas."],
          ["Monitoramentos ambientais pendentes", "Qualidade da água, efluentes, ruído, poeira e outros parâmetros podem precisar de acompanhamento contínuo."],
          ["Exigências dos órgãos ambientais ou da ANM", "Pedidos de informações, atualizações documentais ou novas solicitações podem exigir suporte técnico para manter os processos em andamento."],
        ],
        cta: "Solicite uma avaliação",
      },
      {
        type: "services",
        h2: "Da licença ao controle dos impactos da operação minerária",
        text: "A atuação pode envolver licenciamento, estudos, monitoramentos, recuperação de áreas e atendimento às obrigações que continuam durante a operação.",
        items: [
          ["Licenciamento ambiental", "Condução de processos de licenciamento, ampliações e renovações junto aos órgãos competentes."],
          ["Estudos e relatórios técnicos", "Elaboração de EIA/RIMA, RCA, PCA e outros estudos ambientais exigidos para o empreendimento."],
          ["Controle de poeira, ruído e emissões", "Diagnóstico, monitoramento e proposição de medidas para reduzir impactos na operação e no entorno."],
          ["PRAD e recuperação de áreas degradadas", "Elaboração e acompanhamento de Planos de Recuperação de Áreas Degradadas e apoio em compensações ambientais."],
          ["Atendimento a condicionantes", "Acompanhamento do cumprimento das condicionantes das licenças e autorizações ambientais, com organização de evidências e relatórios."],
          ["Assessoria junto à ANM e aos órgãos ambientais", "Suporte técnico em processos e tratativas com a ANM e demais órgãos ambientais, com orientação sobre normas e exigências aplicáveis."],
        ],
        cta: "Quero avaliar minha operação",
      },
      {
        type: "steps",
        h2: "A situação ambiental da operação define os estudos e as próximas etapas",
        text: "O trabalho começa pelo que já existe no empreendimento: licenças, documentos, condicionantes, monitoramentos e exigências em andamento.",
        items: [
          ["01. Avaliação inicial da situação ambiental", "A equipe entende a atividade, a localização, as licenças existentes, as pendências e o objetivo da operação."],
          ["02. Diagnóstico e plano de trabalho", "São definidos os estudos, documentos, monitoramentos e processos que precisam ser tratados."],
          ["03. Elaboração dos estudos e condução do processo", "A Elementar prepara os materiais previstos no escopo e acompanha as etapas junto aos órgãos competentes."],
          ["04. Acompanhamento de condicionantes e monitoramentos", "Quando previsto no serviço, a equipe acompanha prazos, evidências, relatórios e parâmetros ambientais exigidos para a operação."],
        ],
        cta: "Solicite uma avaliação",
      },
      {
        type: "why",
        h2: "Equipe técnica que conhece a legislação e a realidade da mineração",
        text: "O atendimento considera o porte da operação, o tipo de minério, a região e os desafios ambientais do empreendimento antes da definição do escopo.",
        items: [
          ["Atendimento técnico especializado", "Equipe experiente e atualizada com a legislação ambiental e a realidade do setor de mineração."],
          ["Soluções conforme o projeto", "As análises consideram o porte da operação, o tipo de minério e as particularidades da região."],
          ["Apoio em processos e documentações", "Da análise inicial às entregas previstas, com acompanhamento técnico das etapas, documentos e exigências."],
          ["Assessoria junto à ANM e aos órgãos ambientais", "Suporte nas tratativas, processos e solicitações relacionados à operação minerária."],
          ["Organização, prevenção de riscos e segurança jurídica", "Mais controle sobre licenças, condicionantes, relatórios e monitoramentos ajuda a reduzir pendências que podem comprometer a continuidade da operação."],
        ],
        cta: "Fale com um especialista",
      },
      {
        type: "faq",
        h2: "Dúvidas sobre licenciamento ambiental para mineração",
        text: "Os estudos e processos necessários dependem da atividade, do porte, da localização e da situação ambiental atual do empreendimento.",
        items: [
          ["Quais estudos a minha operação precisa?", "A definição depende do enquadramento e das características do empreendimento. EIA/RIMA, RCA e PCA estão entre os estudos que podem ser exigidos, além de outros documentos técnicos conforme o processo."],
          ["Quanto tempo leva um licenciamento de mineração?", "O prazo depende da complexidade da operação, dos estudos necessários, da documentação apresentada e do tempo de análise dos órgãos competentes. Prazos e aprovações não podem ser garantidos."],
          ["Vocês fazem o PRAD?", "Sim. A Elementar atua na elaboração e no acompanhamento do Plano de Recuperação de Áreas Degradadas e pode prestar suporte em demandas de compensação ambiental relacionadas ao empreendimento."],
          ["Como funciona o atendimento a condicionantes?", "A equipe acompanha o cumprimento das obrigações previstas nas licenças e autorizações, incluindo prazos, monitoramentos, evidências e relatórios, conforme o escopo contratado."],
          ["Atuam junto à ANM?", "Sim. A Elementar presta suporte técnico em processos e tratativas com a ANM e demais órgãos ambientais, incluindo orientação sobre normas, documentos e exigências aplicáveis."],
        ],
      },
    ],
    final: {
      h2: "Fortaleça sua operação com mais segurança ambiental",
      text: "Se existe uma licença para renovar, um estudo a elaborar, uma área que precisa de recuperação ou uma exigência da ANM ou de órgão ambiental em andamento, apresente a situação para uma avaliação inicial.",
      cta: "Solicite uma avaliação",
    },
    noticeTitle: "Informação importante",
    notice: "A Elementar é uma consultoria ambiental privada e independente, sem vínculo com órgãos públicos. Prazos, licenças e aprovações dependem da análise dos órgãos competentes e não são garantidos.",
  },
];

/* ---------- componentes ---------- */

const img = ([name, alt], { eager = false, cls = "cover" } = {}) =>
  `<img class="${cls}" src="../assets/fotos/${name}.webp" alt="${esc(alt)}" width="1400" height="1000"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

const btn = (label, href = "#contato", cls = "") => `<a class="btn${cls ? " " + cls : ""}" href="${href}">${esc(label)}</a>`;

const head = (s, extra = "") => `
      <div class="g sec-head">
        <h2 class="rv">${esc(s.h2)}</h2>
        ${[].concat(s.text).map((t, i) => `<p class="lede rv" style="--d:${i + 1}">${esc(t)}</p>`).join("\n        ")}${extra}
      </div>`;

function form(p, id, { paper = false, title = true } = {}) {
  const f = p.form;
  const fields = f.fields
    .map(([name, label, type, optional]) => {
      const auto = { nome: "name", whatsapp: "tel", email: "email", municipio: "address-level2" }[name];
      return `<div><label for="${id}-${name}">${esc(label)}${optional ? " <span>(opcional)</span>" : ""}</label><input id="${id}-${name}" name="${name}" type="${type}" autocomplete="${auto}"${type === "tel" ? ' inputmode="tel"' : ""}${optional ? "" : " required"}></div>`;
    })
    .join("\n          ");
  const groups = f.groups
    .map(
      ([legend, options], gi) => `<fieldset>
            <legend>${esc(legend)}</legend>
            <div class="chips">
              ${options.map((o) => `<label class="chip"><input type="radio" name="grupo-${gi}" value="${esc(o)}" required><span>${esc(o)}</span></label>`).join("\n              ")}
            </div>
          </fieldset>`
    )
    .join("\n          ");
  return `<div class="form${paper ? " form-paper" : ""} rv" id="${id}">
        ${title ? `<h2 class="form-title">${esc(f.title)}</h2>` : ""}
        <form data-wa="${esc(f.wa)}" aria-label="${esc(f.title)}" novalidate>
          ${fields}
          ${groups}
          <button class="btn full" type="submit">${esc(f.submit)}</button>
          <p class="form-ok" role="status" hidden>Abrimos o WhatsApp em uma nova aba para você continuar a conversa.</p>
          ${f.note ? `<p class="form-note full">${esc(f.note)}</p>` : ""}
        </form>
      </div>`;
}

const SECTIONS = {
  proof: (s, p) => `
  <section class="sec" id="experiencia" style="padding-bottom:0">
    <div class="wrap g proof-top">
      <div class="proof-photo rv">${img(p.photos.proof)}</div>
      <div class="proof-text">
        <h2 class="rv">${esc(s.h2)}</h2>
        <p class="lede rv" style="--d:1">${esc(s.text)}</p>
        ${
          s.clients
            ? `<div class="clients rv" style="--d:2">
          ${s.clientsLabel ? `<p class="clients-label">${esc(s.clientsLabel)}</p>` : ""}
          ${s.clients.map((c) => `<span class="client">${esc(c)}</span>`).join("\n          ")}
          <span class="todo">${esc(s.clientsTodo)}</span>
        </div>`
            : ""
        }
      </div>
    </div>
    <div class="figures field-teal">
      <div class="wrap g">
        ${s.figuresLabel ? `<p class="figures-label rv">${esc(s.figuresLabel)}</p>` : ""}
        ${s.figures.map(([n, f], i) => `<p class="figure rv" style="--d:${i}"><b>${esc(n)}</b><span>${esc(f)}</span></p>`).join("\n        ")}
        <span class="todo">${esc(s.figuresTodo)}</span>
      </div>
    </div>
  </section>`,

  duo: (s) => `
  <section class="sec" id="situacoes">
    <div class="wrap">${head(s)}
      <div class="duo">
        ${s.items
          .map(
            ([t, d, c], i) => `<div class="${i ? "tile-seg" : "tile-teal"} rv" style="--d:${i}">
          <h3>${esc(t)}</h3>
          <p>${esc(d)}</p>
          ${btn(c, "#contato", i ? "btn-ink" : "")}
        </div>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`,

  signals: (s, p) => {
    const tones = ["tile-tone", "tile-tone-2", "tile-teal", "tile-teal", "tile-tone", "tile-tone-2"];
    const li = (i) => `<li class="${tones[i]} rv" style="--d:${i % 4}"><h3>${esc(s.items[i][0])}</h3><p>${esc(s.items[i][1])}</p></li>`;
    const pic = (ph, d) => `<li class="pic rv" style="--d:${d}">${img(ph)}</li>`;
    return `
  <section class="sec" id="sinais">
    <div class="wrap">${head(s)}
      <ul class="signals">
        ${[li(0), li(1), pic(p.photos.s1, 2), li(2), li(3), pic(p.photos.s2, 1), li(4), li(5)].join("\n        ")}
      </ul>
      <div class="g btn-row"><div class="on-axis rv">${btn(s.cta)}</div></div>
    </div>
  </section>`;
  },

  services: (s, p) => `
  <section class="sec field-teal" id="servicos">
    <div class="wrap">${head(s)}
      <div class="g services">
        <div class="services-photo rv">${img(p.photos.services)}</div>
        <ul class="services-list">
          ${s.items.map(([t, d], i) => `<li class="rv" style="--d:${i % 3}"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n          ")}
        </ul>
        ${btn(s.cta)}
      </div>
    </div>
  </section>`,

  care: (s, p) => `
  <section class="sec" id="assessoria">
    <div class="wrap">${head(s)}
      <div class="g care">
        <div class="care-photo rv">${img(p.photos.care)}</div>
        <div class="care-tile tile-seg rv" style="--d:1">
          <ul>
            ${s.items.map((t) => `<li>${esc(t)}</li>`).join("\n            ")}
          </ul>
          ${btn(s.cta, "#contato", "btn-ink")}
        </div>
      </div>
    </div>
  </section>`,

  steps: (s) => `
  <section class="sec field-tone" id="como-funciona">
    <div class="wrap">${head(s)}
      <ol class="steps">
        ${s.items
          .map(([t, d, tag], i) => `<li class="rv" style="--i:${i}"><h3>${esc(t)}</h3><p>${esc(d)}</p>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</li>`)
          .join("\n        ")}
      </ol>
      <div class="steps-cta rv">${btn(s.cta)}</div>
    </div>
  </section>`,

  why: (s) => {
    const five = s.items.length === 5;
    return `
  <section class="sec field-seg" id="por-que">
    <div class="wrap">${head(s)}
      <ul class="why" style="--cols:${five ? 3 : 4}">
        ${s.items.map(([t, d], i) => `<li class="rv" style="--d:${i % 3}"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n        ")}
        ${five ? `<li class="why-cta rv" style="--d:2">${btn(s.cta, "#contato", "btn-ink")}</li>` : ""}
      </ul>
      ${five ? "" : `<div class="btn-row rv">${btn(s.cta, "#contato", "btn-ink")}</div>`}
    </div>
  </section>`;
  },

  faq: (s, p) => `
  <section id="duvidas">
    <div class="faq-head ${p.sections[p.sections.indexOf(s) - 1]?.type === "proof" ? "field-seg" : "field-teal"}">
      <div class="wrap">${head(s)}
      </div>
    </div>
    <dl class="faq">
      ${s.items.map(([q, a]) => `<div><div class="wrap g rv"><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div></div>`).join("\n      ")}
    </dl>
  </section>`,
};

function page(p) {
  const used = [...new Set(Object.values(p.photos).map(([n]) => n))];
  const credits = used.map(creditOf).filter(Boolean).join(" · ");
  return `<!doctype html>
<html lang="pt-BR" data-seg="${p.slug}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="../assets/logo-elementar.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/styles.css">
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="top-logo" href="#" aria-label="${esc(FOOTER.name)}"><img src="../assets/logo-elementar.svg" alt="${esc(FOOTER.name)}" width="2081" height="512"></a>
    <div class="top-right">
      <a class="top-tel" href="tel:+556232429208">${FOOTER.tel}</a>
      ${btn(p.hero.cta, "#form-hero")}
    </div>
  </div>
</header>

<main>
  <section class="wrap hero">
    <div class="hero-main">
      <div class="mosaic">
        <div class="w2">${img(p.photos.a, { eager: true })}</div>
        <div class="tile-seg" aria-hidden="true"></div>
        <div class="m-hide">${img(p.photos.b, { eager: true })}</div>
        <p class="tile-teal kicker">${esc(p.hero.kicker)}</p>
        <div class="w2">${img(p.photos.c, { eager: true })}</div>
        <div class="${p.slug === "rural" ? "tile-amber" : "tile-lime"} m-hide" aria-hidden="true"></div>
      </div>
      <div class="hero-copy">
        <h1${p.hero.h1.length > 60 ? ' class="long"' : ""}>${esc(p.hero.h1)}</h1>
        <div class="hero-sub">
          <p>${esc(p.hero.sub)}</p>
          <div class="hero-cta">
            ${btn(p.hero.cta, "#form-hero")}
            ${p.hero.ctaNote ? `<small>${esc(p.hero.ctaNote)}</small>` : ""}
          </div>
        </div>
      </div>
    </div>
    ${form(p, "form-hero")}
  </section>
${p.sections.map((s) => SECTIONS[s.type](s, p)).join("\n")}

  <section class="sec field-teal" id="contato">
    <div class="wrap g final">
      <h2 class="rv">${esc(p.final.h2)}</h2>
      <div class="final-text">
        <p class="lede rv" style="--d:1">${esc(p.final.text)}</p>
        <div class="rv" style="--d:2">${btn(p.final.cta, "#form-final")}</div>
        <div class="final-photo rv" style="--d:3"><img class="cover" src="../assets/licenciamento-ambiental.webp" alt="Equipe da Elementar Soluções Ambientais" width="530" height="531" loading="lazy" decoding="async"></div>
      </div>
      ${form(p, "form-final", { paper: true, title: false })}
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap">
    <div class="g foot-top">
      <div class="foot-logo"><img src="../assets/logo-elementar-branca.svg" alt="${esc(FOOTER.name)}" width="2081" height="512" loading="lazy"></div>
      <p class="foot-col"><strong>${esc(FOOTER.name)}</strong>${esc(FOOTER.cnpj)}</p>
      <p class="foot-col"><strong>Endereço:</strong>${FOOTER.addr.map(esc).join("<br>")}</p>
    </div>
    <a class="foot-tel" href="tel:+556232429208">${FOOTER.tel}</a>
    <a class="foot-mail" href="mailto:${FOOTER.mail}">${FOOTER.mail}</a>
    <div class="g foot-notice">
      <div><strong>${esc(p.noticeTitle)}</strong>${esc(p.notice)}</div>
      <p>Fotografias provisórias do protótipo: ${esc(credits)}.</p>
    </div>
  </div>
</footer>
<script src="../assets/main.js" defer></script>
</body>
</html>
`;
}

for (const p of PAGES) {
  mkdirSync(join(ROOT, p.slug), { recursive: true });
  // A LP de Indústria usa o layout v2 (em aprovação); as outras seguem no layout anterior.
  const V2 = {
    industria: ["ind-linha", "ind-efluentes", "ind-tanques", "ind-galpao"],
    rural: ["rur-entardecer", "rur-pivo"],
    mineracao: ["min-caminhao", "min-pedreira"],
  };
  const html = V2[p.slug]
    ? pageV2(p, { esc, FOOTER, credits: V2[p.slug].map(creditOf).filter(Boolean).join(" · ") })
    : page(p);
  writeFileSync(join(ROOT, p.slug, "index.html"), html);
  console.log("ok", p.slug);
}

// Página-índice para navegar entre os três protótipos.
writeFileSync(
  join(ROOT, "index.html"),
  `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protótipos de LP | Elementar</title>
<meta name="robots" content="noindex, nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/styles.css">
<style>
.hub{min-height:100svh;display:flex;flex-direction:column;justify-content:space-between;padding-block:var(--m)}
.hub img.logo{height:40px;width:auto}
.hub h1{margin:clamp(48px,8vw,120px) 0 clamp(28px,4vw,56px);max-width:16em}
.hub ul{display:grid;grid-template-columns:repeat(3,1fr)}
.hub li a{display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(200px,26vw,360px);padding:clamp(20px,2.4vw,36px);text-decoration:none;font-size:var(--step-head);font-weight:600;letter-spacing:-.035em;line-height:1;transition:transform .3s var(--ease)}
.hub li a small{font-size:var(--step-body);font-weight:400;letter-spacing:0;line-height:1.4}
.hub li a:hover{transform:translateY(-8px)}
@media(max-width:720px){.hub ul{grid-template-columns:1fr}}
</style>
</head>
<body>
<main class="wrap hub">
  <img class="logo" src="assets/logo-elementar.svg" alt="Elementar Soluções Ambientais" width="2081" height="512">
  <div>
    <h1>Protótipos das landing pages por segmento</h1>
    <ul>
      <li><a class="tile-teal" style="color:#fff" href="industria/">Indústria<small>Regularização e gestão ambiental para manter sua indústria em conformidade</small></a></li>
      <li><a class="tile-lime" href="rural/">Rural<small>Regularização ambiental do seu imóvel rural</small></a></li>
      <li><a class="tile-amber" href="mineracao/">Mineração<small>Licenciamento ambiental para mineração em Goiás</small></a></li>
    </ul>
  </div>
</main>
</body>
</html>
`
);
console.log("ok index");
