// Aureus presentation site. All sample data sits in DATA so real figures can replace it in one place.
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const usd = (n, d = 0) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }), num = (n) => Math.round(n).toLocaleString("en-US");
const big = (n) => n >= 1e9 ? usd(n / 1e9, 1) + " billion" : n >= 1e6 ? usd(n / 1e6, 1) + " million" : usd(n), S = '<span class="s">Sample</span>';

const DATA = {
  totalShares: 1400000, price: 100, nextPrice: 200,
  // names and prices as shown on aureus.africa, 22 December 2026
  phases: [["Presale", 5], ...[10, 15, 20, 25, 30, 35, 40, 45, 50, 100].map((p, i) => [`Phase ${i + 1}`, p]), ["Phase 10.1", 100], ...[200, 300, 400, 500, 600, 700, 800, 900, 1000].map((p, i) => [`Phase ${i + 12}`, p])], now: 11,
  packages: [[100, 1, 1], [500, 5, 8], [1000, 10, 20], [2500, 25, 60], [5000, 50, 150]],
  plan: [[2026, 1], [2027, 20], [2028, 30], [2029, 100], [2030, 200]],
  // samples
  phaseSold: 96000, phaseTotal: 250000,
  account: { name: "Sample investor", number: "AAH-000-SAMPLE", shares: 250, buys: [["12 Mar 2026", "Phase 8", 100, 45], ["3 Jul 2026", "Phase 9", 100, 50], ["18 Nov 2026", "Phase 10.1", 50, 100]] },
};
const STEPS = [
  ["dig", "Dig", "The excavator lifts gravel onto a set of bars that keeps big rocks out."],
  ["wash", "Wash", "Water and gravel turn in a long drum, the trommel. Fine material falls through."],
  ["catch", "Catch", "The slurry runs over green mats. Gold is heavy, so it stays behind."],
  ["tub", "Concentrate", "A concentrator catches the finest traces the mats miss."],
  ["gold", "Recover", "What is left is a small, rich concentrate, ready for the next stage."],
];
const clip = (c) => `<video data-clip="${c}" poster="clips/${c}.webp" muted loop playsinline preload="none" aria-hidden="true"></video>`;
// stops in the 3D walk: name of the stop, title, sentence, clip, shape of the picture
const STOPS = [
  ["Under the feed", "The feed", "Stand under the hopper where the digging starts.", "dig", "wide"],
  ["Trommel & yard", "The trommel", "Walk along the long drum that washes the gravel.", "wash", "ball"],
  ["Sluice pans", "The sluice", "Follow the slurry over the green mats.", "catch", "strip"],
  ["Pump house", "The pump house", "Go in and see where the finest gold is caught.", "tub", "tall"],
];
// simplified outline of Zimbabwe, longitude and latitude
const LAND = [[25.26,-17.8],[25.85,-17.93],[27.02,-17.96],[27.6,-17.3],[28.76,-16.53],[28.93,-15.95],[30.4,-15.63],[30.42,-16],[31.1,-16.02],[32,-16.45],[32.85,-16.72],[33,-17.4],[32.95,-18.2],[32.7,-18.95],[32.88,-19.7],[32.65,-20.55],[32.4,-21.3],[31.3,-22.41],[30.3,-22.34],[29.37,-22.19],[29.05,-21.8],[28,-21.56],[27.7,-20.6],[27.2,-20.1],[26.15,-19.55],[25.8,-18.8]];
const spot = ([x, y]) => [(x - 25) * 68, (-15.4 - y) * 72];
const map = () => { const pin = (n, p, c, t) => { const [x, y] = spot(p); return `<g class="${c}"><circle cx="${x}" cy="${y}" r="${c ? 9 : 5}"/><text x="${x + (t || 18)}" y="${y + 7}"${t < 0 ? ' text-anchor="end"' : ""}>${n}</text></g>`; }, [kx, ky] = spot([29.91, -18.34]); return `<svg class="map" viewBox="0 0 560 520" role="img" aria-label="Simplified map of Zimbabwe with Kadoma south-west of Harare"><path d="M${LAND.map((p) => spot(p).map(Math.round).join(" ")).join("L")}Z"/><circle class="ping" cx="${kx}" cy="${ky}" r="9"/>${pin("Harare", [31.05, -17.83])}${pin("Bulawayo", [28.58, -20.15], "", -16)}${pin("Kadoma", [29.91, -18.34], "k", -20)}</svg>`; };
const PHOTOS = [["plant", "The plant from the pump house side", "Plant"], ["mats", "Slurry on the green mats", "Plant"], ["tub", "The concentrator", "Plant"], ["dig", "Loading the hopper", "Machines"], ["yard", "Stockpile and second hopper", "Plant"], ["pit", "The pit, opened up", "Pit"], ["pan", "Panning a test sample", "Pit"], ["gold", "A grain of gold in the palm", "Gold"], ["trommel", "The trommel on its trailer", "Machines"], ["digger", "The excavator on the stockpile", "Machines"], ["speck", "A speck on a fingertip", "Gold"], ["drain", "Drain pipes from the sluice pans", "Plant"]];
const FAQ = [
  ["What am I buying?", "Shares in Aureus Alliance Holdings (Pty) Ltd, a company registered in South Africa with the CIPC. You own part of the company, not a fixed amount of gold."],
  ["When could dividends start?", "Only once the plant is producing and selling gold at a profit. The current website shows a first payout in January 2027. That is a plan, not a promise."],
  ["Can I lose money?", "Yes. Mining is risky, and shares in a private company can be hard to sell. Only put in what you can afford to lose."],
  ["Is this the real site?", "Yes. The photos and video on this website were filmed at the site in Kadoma."],
  ["Can I visit in person?", "Use the contact form and ask for a site visit. Until then, the plant tour video shows you the machines at work."],
];
const DOCS = [["Company registration", "PDF"], ["Latest site report", "PDF"], ["Share terms and conditions", "PDF"], ["Risk statement", "PDF"]];

/* ---------- pages ---------- */
const SEE = { dig: "Under the feed", wash: "Trommel & yard", catch: "Sluice pans", tub: "Pump house" }, see = (c) => SEE[c] ? `<button class="see" data-walk="stop:${SEE[c].replace("&", "&amp;")}">See it in 3D${arrow}</button>` : "";
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
const hero = (c, h, p, more = "", at = "50% 50%") => `<section class="hero"><div class="shot">${clip(c).replace("<video", `<video style="object-position:${at}"`)}</div><div class="say"><h1>${h}</h1><p class="lead">${p}</p>${more}</div></section>`;
const steps = () => `<ol class="steps">${STEPS.map(([i, t, d]) => `<li class="up"><div class="fr">${clip(i)}</div><div><h3>${t}</h3><p>${d}</p>${see(i)}</div></li>`).join("")}</ol>`;
const ladder = () => `<div class="ladder" id="ladder">${DATA.phases.map(([n, p], i) => `<button class="${i === DATA.now ? "now" : i > DATA.now ? "next" : ""}" data-phase="${i}" aria-pressed="${i === DATA.now}" aria-label="${n}, ${usd(p)} a share"><span>${usd(p)}</span><i style="height:${Math.max(1.5, Math.sqrt(p / 1000) * 86)}%"></i></button>`).join("")}</div>
  <div class="lk"><span><i style="background:#c3cadb"></i>Closed</span><span><i style="background:var(--gold)"></i>Open now</span><span><i style="background:#9ba5c0"></i>Still to come</span><span>Bar heights are compressed.</span></div><div id="phase"></div>`;
const cta = (c, h) => `<section class="cta">${clip(c)}<div class="wrap"><h2>${h}</h2><div class="row"><button class="btn gold big" data-walk="free">Walk the mine in 3D</button><a class="btn glass big" href="#/company/contact">Talk to us</a></div></div></section>`;
const packs = () => `<div class="packs" id="packs">${DATA.packages.map(([c, a, b], i) => `<button data-pack="${i}" aria-pressed="${i === buy.pack}"><b>${usd(c)}</b><strong>${a + b} shares</strong><span>${a} paid, ${b} bonus</span><span>Works out at ${usd(c / (a + b), 2)} a share</span></button>`).join("")}</div>`;
const road = () => `<div class="road">${DATA.plan.map(([y, p]) => `<div><b>${p}</b><i style="height:${Math.max(6, p * 1.2)}px"></i><span>${y}</span></div>`).join("")}</div>`;
const compare = () => `<div class="cmp"><img src="img/plant.webp" alt="The plant in the rainy season, with stockpile, sluice roof and pump house"><img class="a" src="img/firstplant.webp" alt="The plant in the dry season, on open ground"><span class="l">Dry season visit</span><span class="r">Rainy season visit</span><u><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg></u><input type="range" min="0" max="100" value="50" aria-label="Slide between the two visits"></div>`;

const PAGES = {
  home: () => `<section class="band" id="seq-still"><div class="wrap">${steps()}</div></section>
  <section class="band"><div class="wrap"><h2>Pick a place to start</h2><p class="lead">Each one opens the 3D walk at that spot.</p><div class="brief"><div>${STOPS.map(([n, t, d, c, sh]) => `<button class="brow" data-walk="stop:${n.replace("&", "&amp;")}" data-shape="${sh}"><img src="clips/${c}.webp" alt="" loading="lazy"><b>${t}${arrow}</b><span>${d}</span></button>`).join("")}</div><div><div class="stick"><div class="pane" data-vt>${STOPS.map((b) => `<div>${clip(b[3])}</div>`).join("")}</div></div></div></div></div></section>
  <section class="band mist"><div class="wrap two"><div><h2>From 1 plant to 200</h2><p class="lead">The published plan to 2030. Each step depends on money raised and on how the plants before it do.</p><a class="see" href="#/mine/plan">See the plan${arrow}</a></div>${road()}</div></section>
  <section class="band"><div class="wrap price"><div><h2>A share today</h2><div class="giant" data-n="${DATA.price}">${usd(DATA.price)}</div><a class="see" href="#/shares">See the packages${arrow}</a></div><div>${ladder()}</div></div></section>
  <section class="band mist"><div class="wrap two"><div><h2>What could it earn?</h2><p class="lead">One plant running, using the middle example ${S} It could be more, less or nothing.</p><a class="see" href="#/returns">See how it is worked out${arrow}</a></div><div class="fld up"><div class="huge" id="m-v"></div><p>a year, before tax</p><label for="m-sh" style="margin-top:26px"><span>Shares ${S}</span><b id="m-n">100</b></label><input type="range" id="m-sh" min="1" max="2000" value="100"></div></div></section>
  <section class="band"><div class="wrap two"><div><h2>Where it is</h2><p class="lead">Kadoma sits south-west of Harare. The plant works river gravel close by.</p><a class="see" href="#/mine/where">See the site${arrow}</a></div><div class="up">${map()}</div></div></section>
  ${cta("river", "Come and see it for yourself")}`,

  mine: () => `${hero("digger", "The plant in Kadoma", "We wash river gravel to find gold, using water and weight.", '<div class="row"><button class="btn gold big" data-walk="free">Walk it in 3D</button><button class="quiet" data-film>Watch the film</button></div>')}
  <section class="band"><div class="wrap">${steps()}</div></section>
  <section class="band mist" id="where"><div class="wrap two"><div><h2>Where it is</h2><p class="lead">Kadoma sits south-west of Harare. Ask us for a site visit, or walk it in 3D first.</p><a class="see" href="#/company/contact">Ask for a visit${arrow}</a></div><div class="up">${map()}</div></div></section>
  <section class="band"><div class="wrap two top"><div><h2>On site, and still needed</h2><p class="lead">From what JP says on site, and the published plan for wash plants.</p></div><table class="up"><thead><tr><th>Machine</th><th class="n">On site</th><th class="n">Planned</th></tr></thead><tbody><tr><td>Wash plant</td><td class="n">1</td><td class="n">20 in 2027</td></tr><tr><td>Excavators</td><td class="n">1</td><td class="n">at least 4</td></tr><tr><td>Dump trucks</td><td class="n">to confirm</td><td class="n">about 5</td></tr><tr><td>Bulldozers</td><td class="n">to confirm</td><td class="n">needed</td></tr></tbody></table></div></section>
  <section class="band mist" id="progress"><div class="wrap"><h2>Site progress</h2><p class="lead">Slide between two visits, then look through the photos.</p>${compare()}<div class="chips" id="gchips">${["All", "Plant", "Machines", "Pit", "Gold"].map((c, i) => `<button aria-pressed="${!i}" data-g="${c}">${c}</button>`).join("")}</div><div class="gal" id="gal"></div></div></section>
  <section class="band" id="plan"><div class="wrap"><h2>From 1 plant to 200</h2><p class="lead">The expansion plan as published on aureus.africa. Each step depends on money raised and results from the plants before it.</p>${road()}</div></section><div style="height:clamp(8px,1.2vw,16px)"></div>${cta("air", "Ask us anything about the site")}`,

  shares: () => `${hero("gold", "Choose how much to put in", `Every paid share is ${usd(DATA.price)}. Bigger packages come with more bonus shares.`)}<section class="wrap over">${packs()}<div class="row" style="margin-top:26px"><a class="btn gold big" id="packgo" href="#/buy">Continue</a><span id="packt"></span></div></section>
  <section class="band mist" style="margin-top:var(--band)"><div class="wrap"><h2>All the share phases</h2><p class="lead">Pick a bar to see that phase.</p>${ladder()}</div></section>
  <section class="band"><div class="wrap two top"><div><h2>What you get</h2><ul class="plain"><li><div><b>Shares in the company</b><span>Entered in the share register in your name</span></div></li><li><div><b>A share certificate</b><span>In your account, ready to download</span></div></li><li><div><b>Site updates</b><span>New photos and video as the plant grows</span></div></li></ul></div><div><h2>What to know first</h2><ul class="plain"><li><div><b>Shares can lose value</b><span>You could lose everything you put in</span></div></li><li><div><b>Selling may take time</b><span>There is no public market for these shares</span></div></li><li><div><b>Bonus shares spread the pool</b><span>Dividends are split across all shares, bonus ones too</span></div></li></ul></div></div></section>`,

  returns: () => `${hero("catch", "What could your shares earn?", "Move any number and follow how gold turns into a dividend.")}
  <section class="wrap over"><div class="calc"><form id="cf" onsubmit="return false"><div class="seg" id="pre" role="group" aria-label="Examples">${Object.keys(PRE).map((k) => `<button type="button" data-pre="${k}">${k}</button>`).join("")}</div><small>The three examples use sample numbers ${S}</small>${FIELDS.map(([k, l, a, b, st, , h]) => `<div class="fld"><label for="f-${k}"><span>${l}</span><b id="o-${k}"></b></label><input type="range" id="f-${k}" min="${a}" max="${b}" step="${st}">${h ? `<small>${h}</small>` : ""}</div>`).join("")}</form>
  <div class="res" aria-live="polite"><p>Possible dividend a year, for your shares</p><div class="huge" id="r-you"></div><p id="r-per"></p><div class="flow" id="r-flow"></div><p style="margin-top:26px;font-size:15px;color:#cdd4ea">An estimate, not a promise. It leaves out tax, start-up delays, repairs and the cost of building new plants.</p></div></div></section>
  <section class="band"><div class="wrap two top"><div><h2>What matters most</h2><p class="lead">Each bar shows how far the yearly dividend per share moves if one number turns out 20% lower or 20% higher.</p></div><div class="sens" id="sens"></div></div></section>
  <section class="band mist"><div class="wrap"><h2>If more plants are added</h2><p class="lead">Your settings above stay the same. Only the number of plants changes, following the published plan. ${S}</p><table class="stack" style="margin-top:26px"><thead><tr><th>Year</th><th class="n">Plants</th><th class="n">Gold a year</th><th class="n">Dividend per share</th><th class="n">Your shares</th></tr></thead><tbody id="years"></tbody></table><p style="margin-top:16px;font-size:15px">This is arithmetic, not a forecast: each new plant has to be paid for, built and supplied with enough good gravel first. Uses ${num(DATA.totalShares)} shares throughout and every plant running all year. If more shares are issued, each share gets less.</p></div></section>`,

  company: () => `${hero("river", "The company behind the plant", "Aureus Alliance Holdings (Pty) Ltd is registered in South Africa with the CIPC. Its first gold plant stands in Kadoma, Zimbabwe.")}
  <section class="band" id="documents"><div class="wrap two top"><div><h2>Documents</h2><p class="lead">Everything an investor asks for, in one place. These are placeholders until the real files are supplied.</p></div><ul class="plain">${DOCS.map(([d, t]) => `<li><div><b>${d}</b><span>${t} ${S}</span></div><button class="btn line" data-toast="This is a placeholder. The real document goes here.">Open</button></li>`).join("")}</ul></div></section>
  <section class="band mist" id="questions"><div class="wrap two top"><div><h2>Questions investors ask</h2><p class="lead">JP explains the plant step by step in the tour video.</p><button class="btn" style="margin-top:26px" data-film>Watch the plant tour</button></div><div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>
  <section class="band" id="contact"><div class="wrap two top"><div><h2>Talk to us</h2><p class="lead">Ask a question or request a site visit.</p><img class="pic" style="margin-top:28px" src="img/fence.webp" alt="The fence and gate at the site" loading="lazy"></div><form class="form" id="contactf" novalidate><label>Your name<input name="n" id="c-name" autocomplete="name" required></label><label>Email<input name="e" id="c-email" type="email" autocomplete="email" required></label><label>What is it about?<select id="c-about"><option>Buying shares</option><option>A site visit</option><option>My account</option><option>Something else</option></select></label><label>Message<textarea id="c-msg" rows="4" required></textarea></label><p class="err" id="c-err" role="alert"></p><button class="btn big">Send message</button></form></div></section>`,

  account: () => { const a = DATA.account, n = a.shares, cost = a.buys.reduce((s, b) => s + b[2] * b[3], 0); return `<section class="wrap head"><h1>My account</h1><p class="lead">How the investor area could look. This account and everything in it is made up ${S}</p></section>
  <section class="wrap" style="padding-bottom:0"><div class="dash"><div class="card dark"><span>Shares owned</span><b class="v">${num(n)}</b><span>${(n / DATA.totalShares * 100).toFixed(3)}% of all shares</span></div><div class="card"><span>Paid so far</span><b class="v">${usd(cost)}</b><span>${usd(cost / n, 2)} a share on average</span></div><div class="card"><span>Dividends received</span><b class="v">$0</b><span>None paid yet. The plant has to produce first.</span></div>
  <div class="card w8"><h2>Your purchases</h2><table class="stack" style="margin-top:14px"><thead><tr><th>Date</th><th>Phase</th><th class="n">Shares</th><th class="n">Price</th><th class="n">Paid</th></tr></thead><tbody>${a.buys.map(([d, p, s, c]) => `<tr><td data-l="Date">${d}</td><td data-l="Phase">${p}</td><td class="n" data-l="Shares">${s}</td><td class="n" data-l="Price">${usd(c)}</td><td class="n" data-l="Paid">${usd(s * c)}</td></tr>`).join("")}</tbody></table><div class="row" style="margin-top:22px"><button class="btn" id="showcert">View certificate</button><a class="link" href="#/returns/${n}">Estimate my dividend</a></div></div>
  <div class="card vis">${clip("plant")}<div><h2>Visit your mine</h2><button class="btn gold" data-walk="free">Walk it in 3D</button></div></div>
  <div class="card w8"><h2>News from the site</h2><ul class="plain"><li><div><b>The pit has been opened up further</b><span>The grey gravel layer at the bottom is the one being mined</span></div><a class="link" href="#/mine/progress">Photos</a></li><li><div><b>Fencing is going up around the site</b><span>Security has been stepped up since the last visit</span></div><a class="link" href="#/mine/progress">Photos</a></li></ul></div>
  <div class="card"><h2>Need help?</h2><p style="margin:12px 0 18px">Ask about your shares, your details or a visit.</p><a class="btn line" href="#/company/contact">Contact us</a></div></div><div id="certbox"></div></section>`; },

  buy: () => `<section class="wrap head" style="padding-bottom:0"><h1>Buy shares</h1><ol class="prog">${["Amount", "Your details", "Check and agree", "Done"].map((s, i) => `<li class="${i <= buy.step ? "on" : ""}"${i === buy.step ? ' aria-current="step"' : ""}>${s}</li>`).join("")}</ol><div class="buy"><div id="bstep">${BUY[buy.step]()}</div>${buy.step < 3 ? summary() : ""}</div></section>`,
};
const cert = (name, n) => `<div class="cert"><p>Aureus Alliance Holdings (Pty) Ltd</p><b>${num(n)} shares</b><p>held by <strong class="who"></strong></p><p style="margin-top:14px">Certificate ${DATA.account.number}. A sample with no legal value.</p></div>`;

/* ---------- returns ---------- */
const FIELDS = [["shares", "Your shares", 1, 5000, 1, (v) => num(v)], ["plants", "Plants running", 1, 200, 1, (v) => num(v), "One is on site today"], ["hours", "Hours a day", 4, 20, 1, (v) => v], ["grade", "Gold in each tonne", .1, 2, .05, (v) => v.toFixed(2) + " g"], ["rec", "Gold the plant catches", 30, 95, 1, (v) => v + "%"], ["price", "Gold price for a kilogram", 50000, 180000, 1000, (v) => usd(v)], ["cost", "Costs, out of each $100 sold", 30, 95, 1, (v) => usd(v)]];
const PRE = { Careful: { shares: 100, plants: 1, hours: 8, grade: .5, rec: 60, price: 95000, cost: 75 }, Middle: { shares: 100, plants: 1, hours: 10, grade: .7, rec: 70, price: 115000, cost: 65 }, Hopeful: { shares: 100, plants: 3, hours: 12, grade: .9, rec: 80, price: 130000, cost: 55 } };
let C = { ...PRE.Middle }, preset = "Middle";
function calc(c) { const tonnes = 100 * c.hours * 22 * 12 * c.plants, inGround = tonnes * c.grade / 1000, gold = inGround * c.rec / 100, sales = gold * c.price, pool = sales * (100 - c.cost) / 100; return { tonnes, inGround, gold, sales, pool, per: pool / DATA.totalShares }; }
function drawCalc() {
  for (const [k, , a, b, , f] of FIELDS) { const e = $("#f-" + k); e.value = C[k]; e.style.setProperty("--p", (C[k] - a) / (b - a) * 100 + "%"); $("#o-" + k).textContent = f(C[k]); e.setAttribute("aria-valuetext", f(C[k])); }
  $$("#pre button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pre === preset));
  const r = calc(C), bar = (l, v, w, c = "") => `<div class="${c}"><span>${l}</span><span>${v}</span><i><b style="width:${Math.max(.6, w * 100)}%"></b></i></div>`;
  $("#r-you").textContent = usd(r.per * C.shares, r.per * C.shares < 100 ? 2 : 0); $("#r-per").textContent = `${usd(r.per, 2)} a share, for ${num(C.shares)} ${C.shares === 1 ? "share" : "shares"}`;
  $("#r-flow").innerHTML = `<div><span>Gravel washed in a year</span><span>${num(r.tonnes)} tonnes</span></div>` + bar("Gold in that gravel", num(r.inGround) + " kg", 1) + bar("Gold the plant catches", num(r.gold) + " kg", C.rec / 100) + bar("Sold for", big(r.sales), 1) + bar("Left after costs, split across all shares", big(r.pool), 1 - C.cost / 100, "last");
  const sens = [["Gold in the ground", "grade"], ["Gold price", "price"], ["Gold caught", "rec"], ["Hours run", "hours"], ["Costs", "cost"]].map(([l, k]) => { const f = (m) => calc({ ...C, [k]: k === "cost" || k === "rec" ? Math.min(100, C[k] * m) : C[k] * m }).per, a = f(.8), b = f(1.2); return [l, Math.min(a, b), Math.max(a, b)]; }).sort((a, b) => (b[2] - b[1]) - (a[2] - a[1])), M = Math.max(...sens.flatMap((s) => [r.per - s[1], s[2] - r.per]), .0001);
  $("#sens").innerHTML = sens.map(([l, a, b]) => `<div><span>${l}</span><i><b class="d" style="width:${(r.per - a) / M * 50}%"></b><b class="u" style="width:calc(${(b - r.per) / M * 50}% - 2px)"></b></i><em>${usd(a, 2)} to ${usd(b, 2)}</em></div>`).join("");
  $("#years").innerHTML = DATA.plan.map(([y, p]) => { const q = calc({ ...C, plants: p }); return `<tr><td data-l="Year">${y}</td><td class="n" data-l="Plants">${p}</td><td class="n" data-l="Gold a year">${num(q.gold)} kg</td><td class="n" data-l="Dividend per share">${usd(q.per, 2)}</td><td class="n" data-l="Your shares">${usd(q.per * C.shares)}</td></tr>`; }).join("");
}

/* ---------- buying, simulated ---------- */
const buy = { step: 0, pack: 1, name: DATA.account.name, email: "investor@example.com", country: "South Africa" };
const summary = () => { const [c, a, b] = DATA.packages[buy.pack]; return `<aside class="sum"><h2>Your order</h2><dl><dt>Paid shares</dt><dd>${a}</dd><dt>Bonus shares</dt><dd>${b}</dd><dt>You receive</dt><dd>${a + b} shares</dd><dt>Works out at</dt><dd>${usd(c / (a + b), 2)} a share</dd><dt>To pay</dt><dd class="t">${usd(c)}</dd></dl></aside>`; };
const BUY = [
  () => `<h2 class="b">Pick a package</h2><div class="packs" id="packs" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));margin-top:0">${DATA.packages.map(([c, a, b], i) => `<button data-pack="${i}" aria-pressed="${i === buy.pack}"><b>${usd(c)}</b><strong>${a + b} shares</strong><span>${a} paid, ${b} bonus</span></button>`).join("")}</div><button class="btn gold big" style="margin-top:26px" data-next>Continue</button>`,
  () => `<h2 class="b">Who will own the shares?</h2><form class="form" id="bf" novalidate><label>Full name<input id="b-name" required></label><label>Email<input id="b-email" type="email" required></label><label>Country<select id="b-country">${["South Africa", "Zimbabwe", "Zambia", "Ghana", "Tanzania", "India", "United Kingdom", "Another country"].map((c) => `<option>${c}</option>`).join("")}</select></label><p style="font-size:15px">Filled in with sample details. Nothing you type leaves this page.</p><p class="err" id="b-err" role="alert"></p><div class="row"><button class="btn gold big">Continue</button><button type="button" class="link" data-back>Back</button></div></form>`,
  () => `<h2 class="b">Check and agree</h2><form class="form" id="bf" novalidate>${["I know I could lose all the money I put in.", "I know dividends are not guaranteed.", "I have read the share terms and the risk statement."].map((t, i) => `<label class="chk"><input type="checkbox" id="b-ok${i}"><span>${t}</span></label>`).join("")}<p style="font-size:15px">Payment is switched off in this presentation. No card or bank details are asked for.</p><p class="err" id="b-err" role="alert"></p><div class="row"><button class="btn gold big">Finish the sample order</button><button type="button" class="link" data-back>Back</button></div></form>`,
  () => { const [, a, b] = DATA.packages[buy.pack]; return `<h2 class="b">This is how a finished order looks</h2><p class="lead">No money moved and no shares were issued.</p>${cert(buy.name, a + b)}<div class="row" style="margin-top:26px"><a class="btn" href="#/account">See the sample account</a><a class="link" href="#/mine">See the mine</a></div>`; },
];

/* ---------- the 3D walk prototype: only opens when asked for ---------- */
const walkBox = $("#walk"), walk = { frame: null, timer: 0, from: null };
function openWalk(want) {
  closeWalk(); $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false); walk.from = document.activeElement; walkBox.hidden = false; $("#wait").hidden = false; document.documentElement.style.overflow = "hidden"; const fill = (v) => $("#waitp").style.strokeDashoffset = 100 - v; fill(4); $("#leave").focus();
  const f = walk.frame = document.createElement("iframe"), t0 = Date.now(); f.src = "walk3d.html"; f.title = "3D walk prototype"; f.allow = "fullscreen; autoplay"; $("#live").append(f);
  walk.timer = setInterval(() => {
    let w, d, go; try { w = f.contentWindow; d = w.document; go = d.getElementById("go"); } catch { return; }
    if (!go) return; const pct = /(\d+)\s*%/.exec((go.textContent || "") + (d.getElementById("load")?.textContent || "")); fill(Math.max(4, Math.min(97, pct ? +pct[1] : (1 - Math.exp(-(Date.now() - t0) / 9000)) * 92)));
    if (Date.now() - t0 > 90000) $("#waitt").textContent = "This is taking longer than usual. You can keep waiting or go back.";
    if (go.disabled || !w.__walk) return; clearInterval(walk.timer); d.getElementById(want === "tour" ? "go" : "free").click(); const place = want?.startsWith("stop:") && [...d.querySelectorAll("#stoplist button")].find((b) => b.textContent.includes(want.slice(5))); if (place) setTimeout(() => place.click(), 150); setTimeout(() => { if (walk.frame === f) { $("#wait").hidden = true; f.focus(); } }, 700);
  }, 200);
}
function closeWalk() { clearInterval(walk.timer); walk.frame?.remove(); walk.frame = null; walkBox.hidden = true; document.documentElement.style.overflow = ""; walk.from?.focus?.({ preventScroll: true }); walk.from = null; }
function film() { const d = document.createElement("dialog"); d.innerHTML = '<video src="video/tour.mp4" poster="clips/plant.webp" controls autoplay playsinline></video><div class="row"><strong>JP walks through the plant</strong><button class="btn" data-x>Close</button></div>'; d.onclick = (e) => { if (e.target === d || e.target.closest("[data-x]")) d.close(); }; d.onclose = () => d.remove(); document.body.append(d); d.showModal(); }
const still = matchMedia("(prefers-reduced-motion: reduce)"); 
$("#leave").onclick = closeWalk;
$("#wfull").onclick = () => { const e = walk.frame, r = e?.requestFullscreen || e?.webkitRequestFullscreen; if (r) r.call(e); else toast("Full screen is not available in this browser."); };

/* ---------- drawing and routing ---------- */
const view = $("#view"); let tt;
const toast = (t) => { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), 3600); };
const route = () => { const [p = "", sub = ""] = location.hash.replace(/^#\/?/, "").split("/"); return { page: PAGES[p] ? p : "home", sub }; };
function showPhase(i) { const [n, p] = DATA.phases[i], box = $("#phase"); if (!box) return; $$("#ladder button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  const pct = DATA.phaseSold / DATA.phaseTotal * 100; box.innerHTML = `<div><b class="p">${usd(p)}</b><br>${n}</div><div>${i < DATA.now ? "This phase is closed." : i > DATA.now ? "This phase has not opened yet." : `<div>${num(DATA.phaseSold)} of ${num(DATA.phaseTotal)} shares sold ${S}</div><div class="meter"><b style="width:${pct}%"></b></div><div>Next phase: ${usd(DATA.nextPrice)} a share</div>`}</div>${i === DATA.now ? '<a class="btn gold" href="#/buy">Buy in this phase</a>' : "<span></span>"}`; }
function gallery(c = "All") { const g = $("#gal"), list = PHOTOS.filter((p) => c === "All" || p[2] === c); g.innerHTML = list.map(([i, t]) => `<button data-photo="${i}" aria-label="Open photo: ${t}"><img src="img/${i}.webp" alt="" loading="lazy"><span>${t}</span></button>`).join(""); $$("#gchips button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === c)); }
function photo(i) { const d = document.createElement("dialog"), k = PHOTOS.findIndex((p) => p[0] === i); let n = k; d.innerHTML = `<img alt=""><div class="row"><strong></strong><div class="row"><button class="btn line" data-d="-1">Previous</button><button class="btn line" data-d="1">Next</button><button class="btn gold" data-x>Close</button></div></div>`; const set = () => { $("img", d).src = `img/${PHOTOS[n][0]}.webp`; $("img", d).alt = $("strong", d).textContent = PHOTOS[n][1]; }; const mv = (s) => { n = (n + s + PHOTOS.length) % PHOTOS.length; set(); };
  d.onclick = (e) => { if (e.target === d || e.target.closest("[data-x]")) d.close(); const b = e.target.closest("[data-d]"); if (b) mv(+b.dataset.d); }; d.onkeydown = (e) => { if (e.key === "ArrowRight") mv(1); if (e.key === "ArrowLeft") mv(-1); }; d.onclose = () => d.remove(); set(); document.body.append(d); d.showModal(); }
function openPhoto(b) { const im = $("img", b), id = b.dataset.photo; if (!document.startViewTransition || still.matches || !im) return photo(id); im.style.viewTransitionName = "photo"; const v = document.startViewTransition(() => { im.style.viewTransitionName = ""; document.documentElement.classList.add("vphoto"); photo(id); $("dialog img").style.viewTransitionName = "photo"; }); v.finished.finally(() => { document.documentElement.classList.remove("vphoto"); const i = $("dialog img"); if (i) i.style.viewTransitionName = ""; }); v.ready.catch(() => {}); }
function render(keep) {
  const { page, sub } = route(); $("#journey").hidden = page !== "home"; document.body.dataset.page = page; document.body.classList.toggle("full", !["account", "buy"].includes(page));
  view.innerHTML = PAGES[page](); document.title = ({ home: "Aureus Alliance Holdings", mine: "The mine", shares: "Shares", returns: "Returns", company: "Company", account: "My account", buy: "Buy shares" })[page] + (page === "home" ? "" : " | Aureus");
  $$("#nav a").forEach((a) => a.hash === "#/" + (page === "home" ? "" : page) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false);
  showPhase(DATA.now); if ($("#gal")) gallery(); if (page === "shares") packText();
  if (page === "returns") { if (+sub > 0) C.shares = Math.min(5000, Math.round(+sub)); drawCalc(); }
  if (page === "buy" && buy.step === 1) { $("#b-name").value = buy.name; $("#b-email").value = buy.email; $("#b-country").value = buy.country; }
  $$(".who").forEach((e) => e.textContent = buy.name);
  if (!keep) { const el = sub && document.getElementById(sub); if (el) el.scrollIntoView(); else scrollTo(0, 0); }
  if ($("#m-sh")) mini(); window.MOTION?.scan();
}
function packText() { const [c, a, b] = DATA.packages[buy.pack]; $("#packt").textContent = `${usd(c)} for ${a + b} shares`; }
const mini = () => { const n = +$("#m-sh").value; $("#m-n").textContent = num(n); $("#m-v").textContent = usd(calc(PRE.Middle).per * n); $("#m-sh").style.setProperty("--p", n / 20 + "%"); };
const okMail = (v) => /^\S+@\S+\.\S+$/.test(v), step = (n) => { buy.step = n; render(); view.focus({ preventScroll: true }); };

// page changes: the picture on screen grows or shrinks into the picture on the next page
const go = (f) => { if (!document.startViewTransition || still.matches || document.hidden) return f(); const seen = (e) => { const r = e.getBoundingClientRect(); return e.offsetParent && r.width && r.bottom > 80 && r.top < innerHeight - 80; }, old = $(".shot"); if (old && !seen(old)) old.style.viewTransitionName = "none"; const el = !old && [$("#win"), $("[data-vt]")].find((e) => e && seen(e)); if (el) el.style.viewTransitionName = "media"; const v = document.startViewTransition(() => { if (el) el.style.viewTransitionName = ""; f(); }); v.finished.catch(() => {}); v.ready.catch(() => {}); };
addEventListener("hashchange", () => { if (route().page === "buy" && buy.step === 3) buy.step = 0; go(render); });
document.addEventListener("click", (e) => { const q = (s) => e.target.closest(s); let b;
  if ((b = q('a[href="#/"]')) && route().page === "home") { e.preventDefault(); $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false); scrollTo({ top: 0, behavior: still.matches ? "instant" : "smooth" }); }
  else if (q("[data-film]")) film();
  else if ((b = q("[data-walk]"))) { e.preventDefault(); openWalk(b.dataset.walk); }
  else if ((b = q("[data-phase]"))) showPhase(+b.dataset.phase);
  else if ((b = q("[data-pack]"))) { buy.pack = +b.dataset.pack; if (route().page === "buy") { render(true); $(`[data-pack="${buy.pack}"]`).focus({ preventScroll: true }); } else { $$("[data-pack]").forEach((x) => x.setAttribute("aria-pressed", x === b)); packText(); } }
  else if ((b = q("[data-g]"))) gallery(b.dataset.g); else if ((b = q("[data-photo]"))) openPhoto(b);
  else if ((b = q("[data-pre]"))) { preset = b.dataset.pre; C = { ...PRE[preset], shares: C.shares }; drawCalc(); }
  else if ((b = q("[data-toast]"))) toast(b.dataset.toast); else if (q("[data-next]")) step(buy.step + 1); else if (q("[data-back]")) step(buy.step - 1);
  else if (q("#showcert")) { const c = $("#certbox"); c.innerHTML = c.innerHTML ? "" : cert("", DATA.account.shares); const w = $(".who", c); if (w) { w.textContent = DATA.account.name; c.scrollIntoView({ block: "center" }); } }
  else if (q("#menu")) { const o = $("#nav").classList.toggle("open"); $("#menu").setAttribute("aria-expanded", o); } });
document.addEventListener("input", (e) => { const t = e.target; if (t.id === "m-sh") mini(); else if (t.id?.startsWith("f-")) { const k = t.id.slice(2); C[k] = +t.value; if (k !== "shares") preset = ""; drawCalc(); } else if (t.closest(".cmp")) t.closest(".cmp").style.setProperty("--x", t.value + "%"); });
document.addEventListener("submit", (e) => { e.preventDefault();
  if (e.target.id === "contactf") { const bad = !$("#c-name").value.trim() ? "Please add your name." : !okMail($("#c-email").value) ? "Please check the email address." : !$("#c-msg").value.trim() ? "Please write a message." : ""; $("#c-err").textContent = bad; if (!bad) { e.target.reset(); toast("This is a presentation, so the message was not sent."); } }
  if (e.target.id === "bf") { let bad; if (buy.step === 1) { bad = !$("#b-name").value.trim() ? "Please add a name." : !okMail($("#b-email").value) ? "Please check the email address." : ""; if (!bad) { buy.name = $("#b-name").value.trim(); buy.email = $("#b-email").value; buy.country = $("#b-country").value; } } else bad = $$("#bf input").every((i) => i.checked) ? "" : "Please tick all three boxes to go on."; if (bad) $("#b-err").textContent = bad; else step(buy.step + 1); } });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (!walkBox.hidden) closeWalk(); if ($("#nav").classList.contains("open")) { $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false); $("#menu").focus(); } });
$("#f-price").textContent = `${usd(DATA.price)} each`;
render();
