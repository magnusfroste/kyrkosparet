/* verify.cjs – Kyrkospåret. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.KYRKA;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 60, "uppgift " + (i + 1) + " har förklaring på minst 60 tecken");
  ok(!!u.ritning, "uppgift " + (i + 1) + " har ritning");
  ok(u.fraga.includes("?"), "uppgift " + (i + 1) + " är en fråga");
  ok(u.alt[u.r].length <= 42, "uppgift " + (i + 1) + ": rätt svar ryms på ett kort");
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);

// ritningar som app.js kan rita
const app = fs.readFileSync("./public/app.js", "utf8");
D.UPPGIFTER.forEach((u, i) => {
  const namn = u.ritning + "Svg";
  ok(app.includes("function " + namn), "uppgift " + (i + 1) + ": app.js saknar " + namn);
  if (u.ritning === "kalender") ok(u.kalender === "jul" || u.kalender === "namnsdag", "uppgift " + (i + 1) + ": kalenderläge");
});

// fakta – rätt svar ska vara det som står i facit, inte bara index 0
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
ok(q("kors").alt[q("kors").r].startsWith("Att Jesus dog på ett kors"), "korset = Jesu död och uppståndelse");
ok(q("huset med torn").alt[q("huset med torn").r] === "Kyrkan", "kyrkan = huset med torn och klockor");
ok(q("ljus i kyrkan").alt[q("ljus i kyrkan").r].includes("världens ljus"), "ljuset = Jesus, världens ljus");
ok(q("numrerade sånger").alt[q("numrerade sånger").r] === "Psalmboken", "psalmboken = kyrkans sångbok");
ok(q("julkrubban").alt[q("julkrubban").r].includes("krubba"), "krubban = Jesus föddes och lades i en krubba");
ok(q("juldagen").alt[q("juldagen").r] === "Vi firar att Jesus föddes", "jul = Jesu födelse");
ok(q("påskdagen").alt[q("påskdagen").r].includes("uppstod"), "påsk = uppståndelsen");
ok(q("pingst").alt[q("pingst").r].includes("heliga anden"), "pingst = den heliga anden");
ok(q("gravarna").alt[q("gravarna").r].includes("alla helgons dag"), "novemberljusen = alla helgons dag");
ok(q("vilodag").alt[q("vilodag").r].includes("uppstod"), "söndagen = uppståndelsedagen");
ok(q("medeltiden").alt[q("medeltiden").r] === "Kyrkan och klostren", "skolor och sjukstugor = kyrkan och klostren");
ok(q("namnsdagarna").alt[q("namnsdagarna").r] === "Helgonens dagar", "namnsdagar = helgonens dagar");
ok(q("läsa på 1600-talet").alt[q("läsa på 1600-talet").r].includes("Bibeln"), "läskunnighet = kunna läsa Bibeln");
ok(q("diakoni").alt[q("diakoni").r].includes("hjälper"), "diakoni = omsorg om människor i nöd");
ok(q("1951").alt[q("1951").r] === "Religionsfrihet", "1951 = religionsfriheten");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
ok(html.includes('lang="sv"'), "lang=sv");
const lankar = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(m => m[1]);
ok(lankar.filter(h => !h.startsWith("#") && !h.startsWith("./")).length === 0, "inga länkar ut: " + lankar.join(","));
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);
