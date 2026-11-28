// Static site generator for the Ace Power Shutter website.
// No dependencies: `node build.mjs` writes plain HTML to ./dist (fast to load, easy to host on Vercel).
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";

// ---------------------------------------------------------------- settings
const SITE = {
  name: "Ace Power Shutter",
  url: (process.env.SITE_URL || "https://www.acepowershutter.com.au").replace(/\/$/, ""),
  tagline: "Secure. Reliable. Built for You.",
  promise: "Quality work, on time, every time",
  mobile: "0421 700 034",
  phone: "1300 025 111",
  email: "info@acepowershutter.com.au",
  city: "Melbourne",
  region: "VIC",
  // Lead OS capture endpoint, e.g. https://YOUR-LEAD-OS.vercel.app/api/capture/FORM_KEY
  leadOsEndpoint: process.env.LEAD_OS_ENDPOINT || "",
  // Google Analytics 4 measurement ID (G-XXXXXXX) and Search Console verification code.
  gaId: process.env.GA_ID || "",
  gscVerification: process.env.GSC_VERIFICATION || "",
  // Link to the business's Google reviews.
  reviewsUrl: process.env.REVIEWS_URL || "",
  // Demo builds are hidden from Google until the client approves the site.
  demo: process.env.DEMO !== "false",
};
const tel = (n) => `tel:${n.replace(/\s/g, "")}`;

// ---------------------------------------------------------------- client facts (fill in before launch)
// Empty values show as "to confirm" in demo builds and are hidden on the live site.
const FACTS = [
  ["Years in business", ""],
  ["Licence", ""],
  ["Warranty", ""],
  ["Insurance", ""],
];
// Price guide: "from" price per service. Empty = "to confirm" in demo, hidden when live.
const PRICES = {
  "roller-shutter-repairs": "",
  "roller-shutter-servicing": "",
  "roller-shutter-motor-replacement": "",
  "roller-shutter-installation": "",
};
// Real Google reviews: [name, suburb, text]. Leave empty to show sample cards in the demo.
const REVIEWS = [];
// Suburbs with their own landing page. Add only suburbs the business really services.
const SUBURBS = [];
const AREAS = ["Melbourne CBD", "Northern suburbs", "Western suburbs", "Eastern suburbs", "South-eastern suburbs", "Bayside", "Mornington Peninsula"];

// ---------------------------------------------------------------- images
// Placeholder photos from Unsplash (free licence). Put real job photos in src/images
// with the same key as the file name (e.g. src/images/roller-shutter-repairs.jpg) to replace them.
const UNSPLASH = {
  hero: ["1534691601885-2b18af007add", "Closed white roller shutters on a building"],
  "roller-shutter-installation": ["1783082453000-96e43f408e5b", "Window fitted with a roller shutter"],
  "roller-shutter-repairs": ["1606676539940-12768ce0e762", "Tools used for roller shutter repairs"],
  "roller-shutter-motor-replacement": ["1758101755915-462eddc23f57", "Electrician testing wiring with a multimeter"],
  "roller-shutter-servicing": ["1567361808960-dec9cb578182", "Hand tools for roller shutter servicing"],
  "roller-shutters-for-sale": ["1580368393844-28322c2ff03f", "White roller shutter on a window"],
  "commercial-roller-shutters": ["1728450136782-ba5c9e348889", "Row of commercial roller doors"],
  about: ["1771366260867-7e07094579d7", "Modern Melbourne home exterior"],
  benefits: ["1580587771525-78b9dba3b914", "Modern home with large windows"],
};
const LOCAL = existsSync("src/images") ? new Set(readdirSync("src/images")) : new Set();
const localFile = (key) => ["jpg", "jpeg", "webp", "png"].map((e) => `${key}.${e}`).find((f) => LOCAL.has(f));
/** Responsive <img>: a local photo if present, otherwise an Unsplash placeholder. */
function img(key, { w = 800, h = 600, sizes = "(max-width: 760px) 100vw, 50vw", eager = false, cls = "" } = {}) {
  const [id, alt] = UNSPLASH[key] ?? ["", ""];
  const attrs = `width="${w}" height="${h}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ""}`;
  const file = localFile(key);
  if (file) return `<img src="/images/${file}" ${attrs}>`;
  if (!id) return "";
  const u = (width) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${Math.round((width * h) / w)}&q=70`;
  return `<img src="${u(w)}" srcset="${[480, 800, 1200, 1600].map((x) => `${u(x)} ${x}w`).join(", ")}" sizes="${sizes}" ${attrs}>`;
}

// ---------------------------------------------------------------- icons
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>'),
  mail: svg('<rect x="2" y="4" width="20" height="16"/><path d="m22 7-10 6L2 7"/>'),
  pin: svg('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  mobile: svg('<rect x="6" y="2" width="12" height="20"/><path d="M11 18h2"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2 3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4-5.7-5 7.5-.6Z"/></svg>',
};
const LOGO = `<svg width="34" height="32" viewBox="0 0 34 32" aria-hidden="true"><path d="M2 14 17 2l15 12" fill="none" stroke="#c2410c" stroke-width="3" stroke-linecap="square"/><rect x="8" y="13" width="18" height="17" fill="#161514"/><g fill="#fff"><rect x="10.5" y="16" width="13" height="1.6"/><rect x="10.5" y="19.5" width="13" height="1.6"/><rect x="10.5" y="23" width="13" height="1.6"/><rect x="10.5" y="26.5" width="13" height="1.6"/></g></svg>`;

// ---------------------------------------------------------------- content
const SERVICES = [
  {
    slug: "roller-shutter-repairs", name: "Repairs",
    title: "Roller Shutter Repairs Melbourne", h1: "Roller shutter repairs",
    desc: "Stuck, noisy or damaged roller shutter? Roller shutter repairs across Melbourne for most common brands. Call 0421 700 034 for help today.",
    short: "Stuck, jammed, noisy or damaged shutters fixed quickly.",
    intro: ["A stuck shutter is a security problem. We diagnose and repair jammed, crooked, noisy and damaged roller shutters, and fix faulty switches, remotes and straps.", "Most repairs are done in one visit with parts carried in the van."],
    points: ["Jammed or stuck shutters", "Shutters that close crooked or drop", "Broken slats, end caps and guides", "Faulty switches, remotes and straps"],
    faqs: [["My shutter is stuck half way. What should I do?", "Stop using it to avoid further damage and give us a call. Forcing a stuck shutter can bend the slats or burn out the motor."], ["Do you repair shutters you did not install?", "Yes. We service and repair most common roller shutter brands across Melbourne."]],
  },
  {
    slug: "roller-shutter-installation", name: "Installation",
    title: "Roller Shutter Installation Melbourne", h1: "Roller shutter installation",
    desc: "Roller shutter installation in Melbourne for homes and businesses. Measured, supplied and fitted to suit your windows and doors. Call 1300 025 111.",
    short: "Measured, supplied and fitted to suit your windows and doors.",
    intro: ["A roller shutter only works as well as it is fitted. We measure every opening, recommend the right shutter and control for the space, and install it neatly so it runs smoothly for years.", "Choose manual or electric operation, add remote or smart control, and pick a colour that suits your home or shopfront."],
    points: ["On-site measure and advice", "Manual, electric, remote and smart control", "Neat installation with minimal disruption", "We show you how everything works before we leave"],
    faqs: [["How long does an installation take?", "Most homes are completed in a day once your shutters are made. We confirm timing when we measure and quote."], ["Can roller shutters be fitted to any window?", "Most windows and doors can take a roller shutter. We check the space, wall type and power access when we measure."]],
  },
  {
    slug: "roller-shutter-motor-replacement", name: "Motor replacement",
    title: "Roller Shutter Motor Replacement Melbourne", h1: "Roller shutter motor replacement",
    desc: "Roller shutter motor not working? Motor replacement and upgrades in Melbourne, including remote and smart control. Call 1300 025 111.",
    short: "Replace a failed motor or upgrade to remote or smart control.",
    intro: ["If your shutter hums, stops part way or does nothing at all, the motor may need replacing. We test the motor, switch and wiring, then fit a suitable replacement.", "It is also a good time to upgrade to remote or smart-home control."],
    points: ["Motor testing and fault finding", "Replacement motors to suit your shutter", "Upgrade manual shutters to electric", "Remote and smart control options"],
    faqs: [["How do I know if my shutter motor has failed?", "Common signs are a humming noise with no movement, a shutter that stops part way, or no response from the switch or remote."]],
  },
  {
    slug: "roller-shutter-servicing", name: "Servicing",
    title: "Roller Shutter Servicing Melbourne", h1: "Roller shutter servicing",
    desc: "Keep your roller shutters running smoothly with regular servicing in Melbourne. Cleaning, adjustment and safety checks. Book a service today.",
    short: "Cleaning, adjustment and safety checks for smooth running.",
    intro: ["Dust, weather and daily use wear roller shutters over time. A regular service keeps them quiet, smooth and reliable, and catches small problems before they become costly repairs."],
    points: ["Clean guides and slats", "Check and adjust limits and alignment", "Inspect motors, switches and remotes", "Report on anything that needs attention"],
    faqs: [["How often should roller shutters be serviced?", "Once a year suits most homes. Shutters in coastal, dusty or high-use areas may need more frequent servicing."]],
  },
  {
    slug: "roller-shutters-for-sale", name: "Sales",
    title: "Roller Shutters for Sale Melbourne", h1: "Roller shutters for your home",
    desc: "Buy roller shutters in Melbourne for homes and apartments. Security, privacy, heat and noise control. Free quote: call 1300 025 111.",
    short: "Quality shutters for homes and apartments, in a range of colours.",
    intro: ["We supply roller shutters for houses and apartments, and help you choose the right shutter for security, privacy, heat control and budget."],
    points: ["A range of colours to suit your home", "Manual, electric and smart options", "Honest advice and clear quotes", "Supplied and installed by our team"],
    faqs: [["What do roller shutters cost?", "Price depends on the size, number of windows, and manual or electric operation. Ask for a free quote and we will give you a clear price."]],
  },
  {
    slug: "commercial-roller-shutters", name: "Commercial",
    title: "Commercial Roller Shutters Melbourne", h1: "Commercial roller shutters",
    desc: "Roller shutters for shops, warehouses and offices in Melbourne. Supply, installation, repairs and servicing. Call 1300 025 111 for a quote.",
    short: "Shopfronts, warehouses and offices: supply, install and repair.",
    intro: ["Commercial roller shutters protect your stock and premises after hours. We supply, install, service and repair shutters for shops, warehouses, offices and garages.", "We work around your opening hours to keep disruption to a minimum."],
    points: ["Shopfront and warehouse shutters", "Manual and motorised operation", "Repairs to keep your premises secure", "Scheduled servicing for busy sites"],
    faqs: [["Can you repair our shopfront shutter after hours?", "Talk to us about your opening hours and we will arrange a time that keeps disruption to a minimum."]],
  },
];

const BENEFITS = [
  ["Security", "A solid barrier on every window and door."],
  ["Heat control", "Block summer heat and keep winter warmth in."],
  ["Noise reduction", "A quieter home, away from street noise."],
  ["Storm protection", "Help protect glass from wind and hail."],
  ["Privacy and sleep", "Close for privacy or a darker room."],
  ["Smart control", "Open and close from a switch, remote or phone."],
];

const STEPS = [
  ["Call or request a quote", "By phone or with the quick form."],
  ["Measure and advice", "We visit and recommend the right solution."],
  ["Clear quote", "A clear price before any work starts."],
  ["Install or repair", "Done on time, and we clean up after."],
];

const FAQS = [
  ["Which areas do you service?", `We service ${SITE.city} and surrounding suburbs. Call us on ${SITE.phone} to check your area.`],
  ["Do you offer free quotes?", "Yes. Request a quote online or call us, and we will arrange a time that suits you."],
  ["Can you repair any brand of roller shutter?", "We repair and service most common roller shutter brands."],
  ["Can my manual shutter be made electric?", "In most cases, yes. We can fit a motor and add switch, remote or smart control."],
  ["How do I book a service?", `Call ${SITE.phone}, text or call ${SITE.mobile}, or use the quote form on this website.`],
];

// ---------------------------------------------------------------- shared pieces
const business = {
  "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "@id": `${SITE.url}/#business`,
  name: SITE.name, url: `${SITE.url}/`, telephone: SITE.phone.replace(/\s/g, ""), email: SITE.email, slogan: SITE.tagline,
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: "AU" },
  areaServed: [{ "@type": "City", name: SITE.city }, ...SUBURBS.map((s) => ({ "@type": "Place", name: `${s}, ${SITE.region}` }))],
  makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${SITE.url}/services/${s.slug}/` } })),
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function quoteForm({ id = "quote", source = "Website", full = false } = {}) {
  return `<form class="form" data-quote data-source="${source}" data-endpoint="${SITE.leadOsEndpoint}" novalidate aria-labelledby="${id}-title">
  <div class="row">
    <label>Name<input name="name" autocomplete="name" required></label>
    <label>Phone<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
  </div>
  ${full ? `<label>Email<input name="email" type="email" autocomplete="email"></label>` : ""}
  <div class="row">
    <label>Suburb<input name="suburb" autocomplete="address-level2"></label>
    <label>Service<select name="service"><option value="">Select a service</option>${SERVICES.map((s) => `<option>${s.name}</option>`).join("")}</select></label>
  </div>
  <label>Number of windows or doors<input name="openings" type="number" min="1" max="200" inputmode="numeric"></label>
  <label>Message<textarea name="message" rows="${full ? 5 : 3}" placeholder="What do you need? Best time to call?"></textarea></label>
  <input class="hp" name="_hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <label class="check"><input type="checkbox" name="consent" value="yes" required> I agree to be contacted about my enquiry.</label>
  <button class="btn btn-primary btn-block" type="submit">Request a free quote</button>
  <p class="form-msg" role="status" aria-live="polite"></p>
</form>`;
}

const NAV = [["/services/", "Services"], ["/services/roller-shutter-repairs/", "Repairs"], ["/services/commercial-roller-shutters/", "Commercial"], ["/about/", "About"], ["/faq/", "FAQ"], ["/contact/", "Contact"]];

function header(path) {
  const links = NAV.map(([href, label]) => `<a href="${href}"${path === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `${SITE.demo ? `<div class="demo-banner">Demo website for ${SITE.name}. Photos and details are placeholders until confirmed.</div>` : ""}
<a class="skip" href="#main">Skip to content</a>
<header class="header"><div class="wrap">
  <a class="logo" href="/" aria-label="${SITE.name} home">${LOGO}<span class="logo-text"><b>ACE</b><small>Power Shutter</small></span></a>
  <nav class="nav" id="nav" aria-label="Main">${links}</nav>
  <div class="head-actions">
    <a class="head-phone" href="${tel(SITE.phone)}" data-loc="header">${I.phone}<span>${SITE.phone}</span></a>
    <a class="btn btn-primary btn-sm hide-sm" href="/contact/">Free quote</a>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
  </div>
</div></header>`;
}

function footer() {
  return `<footer class="footer"><div class="wrap">
  <div class="cols">
    <div>
      <a class="logo logo-light" href="/">${LOGO}<span class="logo-text"><b>ACE</b><small>Power Shutter</small></span></a>
      <p>${SITE.promise}. Roller shutter sales, installation, servicing, repairs and motor replacement in ${SITE.city}.</p>
    </div>
    <div><h3>Services</h3><ul>${SERVICES.map((s) => `<li><a href="/services/${s.slug}/">${s.name}</a></li>`).join("")}</ul></div>
    <div><h3>Company</h3><ul><li><a href="/about/">About us</a></li>${SUBURBS.length ? '<li><a href="/areas/">Service areas</a></li>' : ""}<li><a href="/faq/">FAQ</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    <div><h3>Contact</h3><ul>
      <li><a href="${tel(SITE.phone)}" data-loc="footer">${SITE.phone}</a></li>
      <li><a href="${tel(SITE.mobile)}" data-loc="footer">${SITE.mobile}</a></li>
      <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
      <li>${SITE.city}, ${SITE.region}</li>
    </ul></div>
  </div>
  <div class="bottom"><span>© <span id="year"></span> ${SITE.name}</span><span>${SITE.tagline}</span></div>
</div></footer>
<div class="callbar"><a class="btn btn-light" href="${tel(SITE.phone)}" data-loc="callbar">${I.phone} Call now</a><a class="btn btn-primary" href="/contact/">Free quote</a></div>`;
}

function analytics() {
  if (!SITE.gaId) return "";
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${SITE.gaId}");</script>`;
}

function layout({ path, title, description, body, schema = [], preload = "" }) {
  const canonical = `${SITE.url}${path}`;
  const ld = [business, ...schema].map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n");
  return `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
${SITE.demo ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${SITE.gscVerification ? `<meta name="google-site-verification" content="${SITE.gscVerification}">` : ""}
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="en_AU">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/styles.css">
${preload}
${analytics()}
${ld}
</head>
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/main.js" defer></script>
</body>
</html>`;
}

const crumbs = (items) => {
  const list = [["Home", "/"], ...items];
  return {
    html: `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([n, h], i) => `<li>${i < list.length - 1 ? `<a href="${h}">${n}</a>` : `<span aria-current="page">${n}</span>`}</li>`).join("")}</ol></nav>`,
    schema: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: list.map(([n, h], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: `${SITE.url}${h}` })) },
  };
};
const faqSchema = (list) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const faqHtml = (list) => `<div class="faq">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
const heading = (kicker, title, lead = "", center = false) => `<div class="heading${center ? " center" : ""}"><p class="kicker">${kicker}</p><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;
const toConfirm = '<span class="tbc">To confirm</span>';

const serviceCards = (list = SERVICES) => `<div class="cards">${list.map((s) => `
  <a class="card" href="/services/${s.slug}/">
    <span class="card-media">${img(s.slug, { w: 640, h: 440, sizes: "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" })}</span>
    <span class="card-body"><span class="card-title">${s.name}</span><span class="card-text">${s.short}</span><span class="card-more">Learn more ${I.arrow}</span></span>
  </a>`).join("")}</div>`;

// Trust facts: only what's confirmed, plus "to confirm" markers in the demo.
const factsBar = () => {
  const known = FACTS.filter(([, v]) => v);
  const shown = SITE.demo ? FACTS : known;
  if (!shown.length) return "";
  return `<section class="facts" aria-label="About the business"><div class="wrap"><dl>${shown.map(([k, v]) => `<div><dt>${k}</dt><dd>${v || toConfirm}</dd></div>`).join("")}</dl></div></section>`;
};

const priceGuide = () => {
  const rows = SERVICES.filter((s) => s.slug in PRICES).map((s) => [s, PRICES[s.slug]]).filter(([, p]) => p || SITE.demo);
  if (!rows.length) return "";
  return `<section class="section"><div class="wrap split top">
    ${heading("Price guide", "Clear prices, no surprises", "Every job is different, so we confirm the exact price when we quote. These are starting prices.")}
    <ul class="prices">${rows.map(([s, p]) => `<li><a href="/services/${s.slug}/">${s.name}</a><span>${p ? `From ${p}` : toConfirm}</span></li>`).join("")}</ul>
  </div></section>`;
};

const reviewsBlock = () => {
  const list = REVIEWS.length ? REVIEWS : SITE.demo ? [["Customer name", "Suburb", "A real Google review from a customer will appear here."], ["Customer name", "Suburb", "A real Google review from a customer will appear here."], ["Customer name", "Suburb", "A real Google review from a customer will appear here."]] : [];
  if (!list.length) return "";
  const sample = !REVIEWS.length;
  return `<section class="section soft"><div class="wrap">
    ${heading("Reviews", "What our customers say")}
    <div class="reviews">${list.map(([n, s, t]) => `<figure class="review">
      <div class="stars" aria-label="5 out of 5 stars">${I.star.repeat(5)}</div>
      <blockquote>${t}</blockquote>
      <figcaption><b>${n}</b> · ${s}${sample ? ' <span class="tbc">Sample</span>' : ""}</figcaption>
    </figure>`).join("")}</div>
    ${SITE.reviewsUrl ? `<p class="mt"><a class="link" href="${SITE.reviewsUrl}" rel="noopener" target="_blank">Read all reviews on Google</a></p>` : ""}
  </div></section>`;
};

const quoteSection = (source, id = "quote") => `<section class="section quote" id="${id}"><div class="wrap split top">
  <div>
    ${heading("Free quote", "Tell us about your shutters", "Send your details and we will call you back.")}
    <ul class="contact-mini">
      <li><a href="${tel(SITE.phone)}" data-loc="quote">${I.phone}<span><small>Call</small>${SITE.phone}</span></a></li>
      <li><a href="${tel(SITE.mobile)}" data-loc="quote">${I.mobile}<span><small>Mobile or text</small>${SITE.mobile}</span></a></li>
      <li><a href="mailto:${SITE.email}">${I.mail}<span><small>Email</small>${SITE.email}</span></a></li>
    </ul>
  </div>
  <div class="form-box"><h3 id="${id}-title">Request a quote</h3>${quoteForm({ id, source })}</div>
</div></section>`;

const areasFaq = () => `<section class="section soft"><div class="wrap split top">
  <div>${heading("Service areas", `Servicing ${SITE.city}`, `Not sure if we cover your suburb? Call <a href="${tel(SITE.phone)}" data-loc="areas">${SITE.phone}</a>.`)}
  <ul class="areas">${SUBURBS.length ? SUBURBS.map((s) => `<li><a href="/areas/${slug(s)}/">${s}</a></li>`).join("") : AREAS.map((a) => `<li>${a}</li>`).join("")}</ul></div>
  <div>${heading("FAQ", "Common questions")}${faqHtml(FAQS.slice(0, 4))}<a class="link" href="/faq/">All questions</a></div>
</div></section>`;

const pageHero = (c, kicker, h1, lead, key) => `<section class="page-hero"><div class="wrap ${key ? "split" : ""}">
  <div>${c.html}<p class="kicker">${kicker}</p><h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}
  <div class="ctas"><a class="btn btn-primary" href="#quote">Get a free quote</a><a class="btn btn-outline" href="${tel(SITE.phone)}" data-loc="page-hero">${I.phone} ${SITE.phone}</a></div></div>
  ${key ? `<div class="page-hero-media">${img(key, { w: 960, h: 720, eager: true })}</div>` : ""}
</div></section>`;

// ---------------------------------------------------------------- pages
const pages = [];

pages.push({
  path: "/",
  title: "Roller Shutters Melbourne | Ace Power Shutter",
  description: `Roller shutter sales, installation, servicing, repairs and motor replacement across Melbourne. ${SITE.promise}. Call ${SITE.phone} for a free quote.`,
  schema: [faqSchema(FAQS.slice(0, 4))],
  body: `
<section class="hero"><div class="wrap split">
  <div class="hero-copy">
    <p class="kicker">Roller shutters · ${SITE.city}</p>
    <h1>Secure. Reliable. Built for you.</h1>
    <p class="lead">Sales, installation, servicing, repairs and motor replacement for homes and businesses across ${SITE.city}.</p>
    <div class="ctas"><a class="btn btn-primary" href="#quote">Get a free quote</a><a class="btn btn-outline" href="${tel(SITE.phone)}" data-loc="hero">${I.phone} ${SITE.phone}</a></div>
    <ul class="hero-points">${["Free quotes", "Most brands repaired", "Homes and businesses"].map((t) => `<li>${I.check}${t}</li>`).join("")}</ul>
  </div>
  <div class="hero-media">${img("hero", { w: 1200, h: 900, eager: true, sizes: "(max-width: 900px) 100vw, 50vw" })}</div>
</div></section>

${factsBar()}

<section class="section"><div class="wrap">
  ${heading("Services", "Everything for your roller shutters", "From new shutters to repairs on the ones you have.")}
  ${serviceCards()}
</div></section>

<section class="section soft"><div class="wrap split">
  <div class="split-media">${img("benefits", { w: 960, h: 1080 })}</div>
  <div>
    ${heading("Why roller shutters", "More comfort and security, all year")}
    <ul class="benefits">${BENEFITS.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ul>
  </div>
</div></section>

${priceGuide()}

${reviewsBlock()}

<section class="section"><div class="wrap">
  ${heading("How it works", "Simple from first call to finished job")}
  <ol class="steps">${STEPS.map(([t, d], i) => `<li><span class="step-n">${i + 1}</span><b>${t}</b><span>${d}</span></li>`).join("")}</ol>
</div></section>

${quoteSection("Website - home")}
${areasFaq()}`,
});

{
  const c = crumbs([["Services", "/services/"]]);
  pages.push({
    path: "/services/", title: "Roller Shutter Services Melbourne | Ace Power Shutter",
    description: `Roller shutter sales, installation, servicing, repairs, motor replacement and commercial shutters in ${SITE.city}.`,
    schema: [c.schema],
    body: `${pageHero(c, "Services", `Roller shutter services in ${SITE.city}`, "One local team for every roller shutter job, at home or at work.")}
    <section class="section"><div class="wrap">${serviceCards()}</div></section>
    ${priceGuide()}
    ${quoteSection("Website - services")}`,
  });
}

for (const s of SERVICES) {
  const path = `/services/${s.slug}/`;
  const c = crumbs([["Services", "/services/"], [s.name, path]]);
  const price = PRICES[s.slug];
  pages.push({
    path, title: `${s.title} | ${SITE.name}`, description: s.desc,
    schema: [c.schema, faqSchema(s.faqs), { "@context": "https://schema.org", "@type": "Service", name: s.title, serviceType: s.name, provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "City", name: SITE.city }, url: `${SITE.url}${path}`, description: s.desc }],
    body: `${pageHero(c, s.name, `${s.h1} in ${SITE.city}`, s.short, s.slug)}
    <section class="section"><div class="wrap layout-2">
      <article class="prose">
        ${s.intro.map((p) => `<p>${p}</p>`).join("")}
        <h2>What's included</h2>
        <ul class="ticks">${s.points.map((p) => `<li>${I.check}${p}</li>`).join("")}</ul>
        ${price || (SITE.demo && s.slug in PRICES) ? `<h2>Price guide</h2><p>${price ? `From ${price}. ` : `${toConfirm} `}We confirm the exact price when we quote.</p>` : ""}
        <h2>Questions</h2>
        ${faqHtml(s.faqs)}
      </article>
      <aside class="sidebar"><div class="form-box" id="quote"><h3 id="quote-title">Get a free quote</h3>${quoteForm({ id: "quote", source: `Website - ${s.name}` })}</div></aside>
    </div></section>
    <section class="section soft"><div class="wrap">${heading("More services", "Other ways we can help")}${serviceCards(SERVICES.filter((o) => o.slug !== s.slug).slice(0, 3))}</div></section>`,
  });
}

for (const name of SUBURBS) {
  const path = `/areas/${slug(name)}/`;
  const c = crumbs([["Service areas", "/areas/"], [name, path]]);
  pages.push({
    path, title: `Roller Shutters ${name} | Repairs & Installation | ${SITE.name}`,
    description: `Roller shutter repairs, installation, servicing and motor replacement in ${name}, ${SITE.region}. Call ${SITE.phone} for a free quote.`,
    schema: [c.schema, { ...business, "@id": undefined, areaServed: { "@type": "Place", name: `${name}, ${SITE.region}` } }],
    body: `${pageHero(c, `${name}, ${SITE.region}`, `Roller shutters in ${name}`, `Repairs, installation, servicing and motor replacement for homes and businesses in ${name}.`)}
    <section class="section"><div class="wrap">${heading("Services", `Our services in ${name}`)}${serviceCards()}</div></section>
    ${quoteSection(`Website - ${name}`)}`,
  });
}
if (SUBURBS.length) {
  const c = crumbs([["Service areas", "/areas/"]]);
  pages.push({
    path: "/areas/", title: `Service Areas | ${SITE.name}`, description: `Suburbs across ${SITE.city} where ${SITE.name} installs, repairs and services roller shutters.`,
    schema: [c.schema],
    body: `${pageHero(c, "Service areas", `Roller shutters across ${SITE.city}`, "Find your suburb below, or call us to check.")}
    <section class="section"><div class="wrap"><ul class="areas big">${SUBURBS.map((s) => `<li><a href="/areas/${slug(s)}/">${s}</a></li>`).join("")}</ul></div></section>`,
  });
}

{
  const c = crumbs([["About", "/about/"]]);
  pages.push({
    path: "/about/", title: `About Us | ${SITE.name} ${SITE.city}`,
    description: `${SITE.name} is a ${SITE.city} roller shutter business. ${SITE.tagline} ${SITE.promise}.`,
    schema: [c.schema],
    body: `${pageHero(c, "About us", SITE.tagline, `A ${SITE.city} roller shutter business focused on doing the job right.`, "about")}
    ${factsBar()}
    <section class="section"><div class="wrap narrow prose">
      <p>${SITE.name} helps ${SITE.city} homes and businesses with roller shutter sales, installation, servicing, repairs and motor replacement.</p>
      <p>Our promise is simple: ${SITE.promise.toLowerCase()}. We give clear advice, honest quotes and tidy workmanship, and we stand behind our work.</p>
      ${SITE.demo ? `<p class="placeholder">Owner's story to be added: how the business started, the team, and what makes it different.</p>` : ""}
    </div></section>
    ${quoteSection("Website - about")}`,
  });
}

{
  const c = crumbs([["FAQ", "/faq/"]]);
  const all = [...FAQS, ...SERVICES.flatMap((s) => s.faqs)];
  pages.push({
    path: "/faq/", title: `Roller Shutter FAQ | ${SITE.name}`,
    description: "Answers to common questions about roller shutter installation, repairs, servicing, motor replacement and costs in Melbourne.",
    schema: [c.schema, faqSchema(all)],
    body: `${pageHero(c, "FAQ", "Roller shutter questions, answered", "")}
    <section class="section"><div class="wrap narrow">${faqHtml(all)}</div></section>
    ${quoteSection("Website - faq")}`,
  });
}

{
  const c = crumbs([["Contact", "/contact/"]]);
  pages.push({
    path: "/contact/", title: `Contact & Free Quote | ${SITE.name} ${SITE.city}`,
    description: `Get a free roller shutter quote in ${SITE.city}. Call ${SITE.phone} or ${SITE.mobile}, email ${SITE.email}, or send us your details online.`,
    schema: [c.schema],
    body: `<section class="page-hero"><div class="wrap">${c.html}<p class="kicker">Contact</p><h1>Get a free quote</h1><p class="lead">Send us your details and we will call you back, or contact us directly.</p></div></section>
    <section class="section" id="quote"><div class="wrap split top">
      <div class="form-box"><h3 id="contact-title">Request a quote</h3>${quoteForm({ id: "contact", source: "Website - contact", full: true })}</div>
      <ul class="contact-mini big">
        <li><a href="${tel(SITE.phone)}" data-loc="contact">${I.phone}<span><small>Main line</small>${SITE.phone}</span></a></li>
        <li><a href="${tel(SITE.mobile)}" data-loc="contact">${I.mobile}<span><small>Mobile, call or text</small>${SITE.mobile}</span></a></li>
        <li><a href="mailto:${SITE.email}">${I.mail}<span><small>Email</small>${SITE.email}</span></a></li>
        <li><span>${I.pin}<span><small>Location</small>${SITE.city}, ${SITE.region}</span></span></li>
      </ul>
    </div></section>`,
  });
}

// ---------------------------------------------------------------- write
const out = "dist";
rmSync(out, { recursive: true, force: true });
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };

for (const p of pages) write(join(out, p.path, "index.html"), layout(p));
write(join(out, "404.html"), layout({
  path: "/404", title: `Page not found | ${SITE.name}`, description: "This page could not be found.",
  body: `<section class="section"><div class="wrap center"><p class="kicker">404</p><h1>Page not found</h1><p class="lead">Sorry, that page doesn't exist.</p>
  <div class="ctas center"><a class="btn btn-primary" href="/">Go home</a><a class="btn btn-outline" href="${tel(SITE.phone)}">${I.phone} ${SITE.phone}</a></div></div></section>`,
}));
copyFileSync("src/styles.css", join(out, "styles.css"));
copyFileSync("src/main.js", join(out, "main.js"));
for (const f of LOCAL) { mkdirSync(join(out, "images"), { recursive: true }); copyFileSync(join("src/images", f), join(out, "images", f)); }
write(join(out, "favicon.svg"), LOGO.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"'));
write(join(out, "robots.txt"), SITE.demo ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
write(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);

console.log(`Built ${pages.length} pages + 404 into ./${out} (${SITE.demo ? "demo, hidden from search engines" : "live, indexable"})`);
