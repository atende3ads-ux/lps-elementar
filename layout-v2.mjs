// Layout v2: diagramação de LP no padrão 3ADS (container de 1180px, cabeçalhos de seção
// centralizados com rótulo, cards com ícone, botão com seta), tipografia Figtree.
// Por enquanto só a LP de Indústria usa este layout; aprovado, vale para as três.

const I = {
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  licence: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 15l2 2 4-4"/>',
  alert: '<path d="M12 4 3 20h18z"/><path d="M12 10v5M12 17.4v.2"/>',
  bin: '<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  wind: '<path d="M3 9h10a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',
  list: '<path d="M10 6h10M10 12h10M10 18h10M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  wrench: '<path d="M14.5 6.500a4 4 0 0 0-5.300 5.300L3 18l3 3 6.200-6.200a4 4 0 0 0 5.300-5.300L15 12l-3-3z"/>',
  gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1"/>',
  shield: '<path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3.500 3.500 0 0 1 0 7M21 20a6 6 0 0 0-4-5.600"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  factory: '<path d="M3 20V10l6 4v-4l6 4V5h4v15z"/><path d="M2 20h20"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c3-5 6-8 10-10"/>',
  tree: '<path d="M12 21v-6M12 4l4 7h-2l3 4H7l3-4H8z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  bank: '<path d="M3 9l9-5 9 5M5 9v9M9.500 9v9M14.500 9v9M19 9v9M3 20h18"/>',
  mountain: '<path d="M3 19l6-10 4 6 2-3 6 7z"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3"/><path d="M7.500 15h9"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
};

// Rótulos de seção (os nomes das seções no documento de copy) e ícones por página.
const META = {
  industria: {
    heroIcon: "factory",
    heroPhoto: ["ind-linha", "Linha de produção de uma indústria"],
    nav: [["#servicos", "Como podemos ajudar"], ["#assessoria", "Assessoria ambiental contínua"], ["#como-funciona", "Como funciona"]],
    labels: {
      proof: "Experiência com operações industriais",
      signals: "Sinais de atenção na sua operação",
      services: "Como podemos ajudar",
      care: "Assessoria ambiental contínua",
      steps: "Como funciona",
      why: "Por que contar com a Elementar?",
      faq: "O que você precisa saber",
      final: "Ficou na dúvida?",
    },
    icons: {
      signals: ["alert", "bin", "wind", "drop", "list", "folder"],
      services: ["licence", "wrench", "bin", "wind", "drop", "gauge", "list"],
      steps: ["chat", "search", "doc", "calendar"],
      why: ["users", "target", "folder", "shield"],
    },
    photos: {
      services: ["ind-efluentes", "Tanque circular de uma estação de tratamento de efluentes"],
      care: [["../equipe/reuniao-1", "Equipe da Elementar em reunião analisando um mapa"], ["../equipe/reuniao-2", "Equipe da Elementar reunida na sala de reuniões"]],
    },
    logos: { Sakura: "sakura.png", "Topázio": "topazio.png" },
  },
  rural: {
    heroIcon: "leaf",
    heroPhoto: ["rur-entardecer", "Campo cultivado ao entardecer"],
    nav: [["#servicos", "Como podemos ajudar"], ["#como-funciona", "Como funciona"], ["#duvidas", "Dúvidas frequentes"]],
    labels: {
      duo: "Duas situações que pedem resposta",
      signals: "Sinais de atenção na sua propriedade",
      services: "Como podemos ajudar",
      steps: "Como funciona",
      why: "Por que contar com a Elementar?",
      proof: "Experiência com imóveis rurais",
      faq: "Dúvidas frequentes",
      final: "Ficou na dúvida?",
    },
    icons: {
      duo: ["alert", "bank"],
      signals: ["map", "drop", "leaf", "tree", "alert", "folder"],
      services: ["map", "doc", "drop", "licence", "leaf", "tree", "flask"],
      steps: ["chat", "search", "doc", "calendar"],
      why: ["users", "target", "folder", "shield", "pin"],
    },
    photos: { services: ["rur-pivo", "Pivô central de irrigação sobre uma lavoura"] },
  },
  mineracao: {
    heroIcon: "mountain",
    heroPhoto: ["min-caminhao", "Caminhão fora de estrada em uma mina a céu aberto"],
    nav: [["#servicos", "Como podemos ajudar"], ["#como-funciona", "Como funciona"], ["#por-que", "Por que contar com a Elementar"]],
    labels: {
      proof: "Experiência com operações minerárias",
      signals: "Sinais de atenção na sua operação",
      services: "Como podemos ajudar",
      steps: "Como funciona",
      why: "Por que contar com a Elementar",
      faq: "Podemos te ajudar?",
      final: "Avaliação ambiental da operação",
    },
    icons: {
      signals: ["alert", "list", "wind", "mountain", "gauge", "doc"],
      services: ["licence", "flask", "wind", "tree", "list", "chat"],
      steps: ["chat", "search", "doc", "calendar"],
      why: ["users", "target", "folder", "chat", "shield"],
    },
    photos: { services: ["min-pedreira", "Escavadeira no fundo de uma pedreira de calcário"] },
  },
};

export function pageV2(p, { esc, FOOTER, credits }) {
  const m = META[p.slug];
  const ico = (name, cls = "ico") => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24">${I[name]}</svg></span>`;
  const img = ([name, alt], eager = false) =>
    `<img src="../assets/fotos/${name}.webp" alt="${esc(alt)}" width="1400" height="1000"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
  const btn = (label, href = "#contato", cls = "") =>
    `<a class="btn${cls ? " " + cls : ""}" href="${href}"><span>${esc(label)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24">${I.arrow}</svg></i></a>`;
  const pill = (t, icon) => `<p class="pill">${icon ? ico(icon, "pill-ico") : ""}${esc(t)}</p>`;
  const head = (s, label, { center = true, lede = true } = {}) => `
      <header class="head${center ? " head-center" : ""}">
        ${pill(label)}
        <h2 class="rv">${esc(s.h2)}</h2>
        <span class="rule" aria-hidden="true"></span>
        ${lede ? [].concat(s.text).map((t) => `<p class="lede rv" style="--d:1">${esc(t)}</p>`).join("\n        ") : ""}
      </header>`;

  const form = (id, { title = true } = {}) => {
    const f = p.form;
    const auto = { nome: "name", whatsapp: "tel", email: "email", municipio: "address-level2" };
    return `<div class="form card tab rv" id="${id}">
        ${title ? `<h2 class="form-title">${esc(f.title)}</h2>` : ""}
        <form data-wa="${esc(f.wa)}" aria-label="${esc(f.title)}" novalidate>
          ${f.fields
            .map(
              ([name, label, type, optional]) =>
                `<div><label for="${id}-${name}">${esc(label)}${optional ? " <span>(opcional)</span>" : ""}</label><input id="${id}-${name}" name="${name}" type="${type}" autocomplete="${auto[name]}"${type === "tel" ? ' inputmode="tel"' : ""}${optional ? "" : " required"}></div>`
            )
            .join("\n          ")}
          ${f.groups
            .map(
              ([legend, options], gi) => `<fieldset>
            <legend>${esc(legend)}</legend>
            <div class="chips">
              ${options.map((o) => `<label class="chip"><input type="radio" name="grupo-${gi}" value="${esc(o)}" required><span>${esc(o)}</span></label>`).join("\n              ")}
            </div>
          </fieldset>`
            )
            .join("\n          ")}
          <button class="btn full" type="submit"><span>${esc(f.submit)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24">${I.arrow}</svg></i></button>
          <p class="form-ok" role="status" hidden>Abrimos o WhatsApp em uma nova aba para você continuar a conversa.</p>
          ${f.note ? `<p class="form-note full">${esc(f.note)}</p>` : ""}
        </form>
      </div>`;
  };

  const S = {
    duo: (s, cls) => `
  <section class="${cls}" id="situacoes">
    <div class="wrap">${head(s, m.labels.duo)}
      <ul class="grid2 duo">
        ${s.items.map(([t, d, c], i) => `<li class="card tab rv" style="--d:${i}">${ico(m.icons.duo[i])}<h3>${esc(t)}</h3><p>${esc(d)}</p>${btn(c)}</li>`).join("\n        ")}
      </ul>
    </div>
  </section>`,

    proof: (s, cls) => `
  <section class="${cls}" id="experiencia">
    <div class="wrap split">
      <div>${head(s, m.labels.proof, { center: false })}
        ${
          s.clients
            ? `<div class="clients rv" style="--d:2">
          ${s.clientsLabel ? `<p class="clients-label">${esc(s.clientsLabel)}</p>` : ""}
          ${s.clients
            .map((c) =>
              m.logos?.[c]
                ? `<span class="client client-logo"><img src="../assets/clientes/${m.logos[c]}" alt="${esc(c)}" width="310" height="155" loading="lazy"></span>`
                : `<span class="client">${esc(c)}</span>`
            )
            .join("")}
          ${s.clientsTodo ? `<span class="todo">${esc(s.clientsTodo)}</span>` : ""}
        </div>`
            : ""
        }
      </div>
      <div class="stats">
        ${s.figuresLabel ? `<p class="stats-label">${esc(s.figuresLabel)}</p>` : ""}
        ${s.figures.map(([n, f], i) => `<p class="stat card rv" style="--d:${i}"><b>${esc(n)}</b><span>${esc(f)}</span></p>`).join("\n        ")}
        ${s.figuresTodo ? `<span class="todo">${esc(s.figuresTodo)}</span>` : ""}
      </div>
    </div>
  </section>`,

    signals: (s, cls) => `
  <section class="${cls}" id="sinais">
    <div class="wrap">${head(s, m.labels.signals)}
      <ul class="grid3">
        ${s.items.map(([t, d], i) => `<li class="card tab rv" style="--d:${i % 3}">${ico(m.icons.signals[i])}<h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n        ")}
      </ul>
      <div class="cta-row rv">${btn(s.cta)}</div>
    </div>
  </section>`,

    services: (s, cls) => `
  <section class="${cls} sec-round" id="servicos">
    <div class="wrap">${head(s, m.labels.services)}
      <div class="services">
        <div class="services-photo rv">${img(m.photos.services)}</div>
        <ul class="rows">
          ${s.items.map(([t, d], i) => `<li class="card side rv" style="--d:${i % 3}"><div><h3>${esc(t)}</h3>${ico(m.icons.services[i], "ico ico-sm")}</div><p>${esc(d)}</p></li>`).join("\n          ")}
        </ul>
      </div>
      <div class="cta-row rv">${btn(s.cta)}</div>
    </div>
  </section>`,

    care: (s, cls) => `
  <section class="${cls}" id="assessoria">
    <div class="wrap">
      <div class="card care">
        <div class="care-text">${head(s, m.labels.care, { center: false })}
          <ul class="checks rv" style="--d:2">
            ${s.items.map((t) => `<li>${ico("check", "tick")}${esc(t)}</li>`).join("\n            ")}
          </ul>
          <div class="rv" style="--d:3">${btn(s.cta)}</div>
        </div>
        <div class="care-photos rv" style="--d:1">
          ${m.photos.care.map((ph) => `<div>${img(ph)}</div>`).join("\n          ")}
        </div>
      </div>
    </div>
  </section>`,

    steps: (s, cls) => `
  <section class="${cls}" id="como-funciona">
    <div class="wrap">${head(s, m.labels.steps)}
      <ol class="steps">
        ${s.items
          .map(([t, d, tag], i) => `<li class="rv" style="--d:${i}">${ico(m.icons.steps[i], "node")}<h3>${esc(t)}</h3><p>${esc(d)}</p>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</li>`)
          .join("\n        ")}
      </ol>
      <div class="cta-row rv">${btn(s.cta)}</div>
    </div>
  </section>`,

    why: (s, cls) => `
  <section class="${cls} sec-round" id="por-que">
    <div class="wrap">${head(s, m.labels.why)}
      <div class="why">
        <div class="why-photo rv"><img src="../assets/equipe/socias.webp" alt="Sócias da Elementar Soluções Ambientais em frente à logo da empresa" width="1200" height="1500" loading="lazy" decoding="async"></div>
        <ul class="grid2${s.items.length % 2 ? " grid2-odd" : ""}">
          ${s.items.map(([t, d], i) => `<li class="card tab rv" style="--d:${i % 2}">${ico(m.icons.why[i])}<h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("\n          ")}
        </ul>
      </div>
      <div class="cta-row rv">${btn(s.cta)}</div>
    </div>
  </section>`,

    faq: (s, cls) => `
  <section class="${cls}" id="duvidas">
    <div class="wrap wrap-narrow">${head(s, m.labels.faq)}
      <div class="faq">
        ${s.items.map(([q, a], i) => `<details class="card rv"${i < 2 ? " open" : ""}><summary><h3>${esc(q)}</h3><i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join("\n        ")}
      </div>
    </div>
  </section>`,
  };

  // Fundo alternado: duas seções claras seguidas se juntam; duas de tom seguidas, a segunda vira clara.
  const TONE = { proof: true, duo: true, services: true, why: true };
  let prevTone = false;
  const sections = p.sections
    .map((s) => {
      const tone = !!TONE[s.type] && !prevTone;
      const cls = tone ? "sec sec-tone" : `sec${prevTone ? "" : " sec-join"}`;
      prevTone = tone;
      return S[s.type](s, cls);
    })
    .join("\n");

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
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/v2.css?v=4">
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="top-logo" href="#" aria-label="${esc(FOOTER.name)}"><img src="../assets/logo-elementar-branca.svg" alt="${esc(FOOTER.name)}" width="2081" height="512"></a>
    <nav class="top-nav" aria-label="Seções">
      ${m.nav.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join("\n      ")}
    </nav>
    <a class="top-tel" href="tel:+556232429208">${ico("phone", "top-ico")}<span>${FOOTER.tel}</span></a>
  </div>
</header>

<main>
  <section class="hero">
    <div class="hero-photo" aria-hidden="true">${img([m.heroPhoto[0], ""], true)}</div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        ${pill(p.hero.kicker, m.heroIcon)}
        <h1>${esc(p.hero.h1)}</h1>
        <span class="rule" aria-hidden="true"></span>
        <p class="lede">${esc(p.hero.sub)}</p>
        <div class="hero-cta">
          ${btn(p.hero.cta, "#form-hero")}
          ${p.hero.ctaNote ? `<small>${esc(p.hero.ctaNote)}</small>` : ""}
        </div>
      </div>
      ${form("form-hero")}
    </div>
  </section>
${sections}

  <section class="final" id="contato">
    <div class="wrap">
      <div class="card final-card">
        <div class="final-text">${head({ h2: p.final.h2, text: p.final.text }, m.labels.final, { center: false })}
          <div class="rv" style="--d:2">${btn(p.final.cta, "#form-final")}</div>
          <div class="final-photo rv" style="--d:2"><img src="../assets/equipe/reuniao-3.webp" alt="Equipe da Elementar Soluções Ambientais em reunião" width="1600" height="1067" loading="lazy" decoding="async"></div>
          <ul class="contacts rv" style="--d:3">
            <li>${ico("phone", "ico ico-sm")}<a href="tel:+556232429208">${FOOTER.tel}</a></li>
            <li>${ico("mail", "ico ico-sm")}<a href="mailto:${FOOTER.mail}">${FOOTER.mail}</a></li>
          </ul>
        </div>
        ${form("form-final", { title: false })}
      </div>
    </div>
    <footer class="foot wrap">
      <div class="foot-grid">
        <div><img src="../assets/logo-elementar-branca.svg" alt="${esc(FOOTER.name)}" width="2081" height="512" loading="lazy"></div>
        <p><strong>${esc(FOOTER.name)}</strong>${esc(FOOTER.cnpj)}<br><a href="mailto:${FOOTER.mail}">${FOOTER.mail}</a><br><a href="tel:+556232429208">${FOOTER.tel}</a></p>
        <p><strong>Endereço:</strong>${FOOTER.addr.map(esc).join("<br>")}</p>
      </div>
      <p class="foot-notice"><strong>${esc(p.noticeTitle)}</strong>${esc(p.notice)}</p>
      <p class="foot-credits">Fotografias provisórias do protótipo: ${esc(credits)}.</p>
    </footer>
  </section>
</main>
<script src="../assets/main.js?v=2" defer></script>
</body>
</html>
`;
}
