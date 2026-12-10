/* Kyrkospåret – spel. Kristendomens spår i svensk vardag, religionskunskap åk 4–6. */
(function () {
  "use strict";
  var D = window.KYRKA;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var P = "#f7f2e6", K = "#2f3436", G = "#3f7a4a", L = "#cfe2c9", S1 = "#e8b53a", BL = "#3c6f8f";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 19) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }

  /* ---------- ritningar ---------- */
  function korsSvg() {
    var s = "";
    s += '<rect x="40" y="40" width="320" height="200" rx="10" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<circle cx="200" cy="120" r="86" fill="#fdf8ec" opacity="0.8"/>';
    s += '<rect x="188" y="52" width="24" height="140" rx="6" fill="' + S1 + '" stroke="#b98a1c" stroke-width="3"/>';
    s += '<rect x="140" y="88" width="120" height="24" rx="6" fill="' + S1 + '" stroke="#b98a1c" stroke-width="3"/>';
    s += '<rect x="60" y="240" width="280" height="14" rx="7" fill="' + G + '"/>';
    s += txt(200, 284, "ett kors på väggen", 20);
    return svg(s);
  }

  function kyrkaSvg() {
    var s = "";
    s += '<rect x="150" y="120" width="180" height="130" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M140 120 L240 60 L340 120 Z" fill="' + G + '"/>';
    s += '<rect x="80" y="70" width="70" height="180" fill="' + L + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M70 70 L115 20 L160 70 Z" fill="' + G + '"/>';
    s += '<rect x="112" y="6" width="8" height="26" fill="' + K + '"/><rect x="102" y="14" width="28" height="8" fill="' + K + '"/>';
    s += '<path d="M196 250 v-44 a24 24 0 0 1 48 0 v44 Z" fill="#8b6a3f"/>';
    s += '<circle cx="240" cy="150" r="16" fill="#fdf8ec" stroke="' + G + '" stroke-width="3"/>';
    s += '<rect x="96" y="100" width="38" height="34" rx="6" fill="' + S1 + '"/>';
    s += '<circle cx="115" cy="180" r="14" fill="' + S1 + '" stroke="#b98a1c" stroke-width="3"/>';
    s += txt(200, 284, "kyrkan med torn och klocka", 20);
    return svg(s);
  }

  function ljusSvg() {
    var s = "";
    s += '<rect x="70" y="230" width="260" height="18" rx="9" fill="' + G + '"/>';
    s += '<rect x="176" y="140" width="48" height="92" rx="6" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<ellipse cx="200" cy="128" rx="18" ry="26" fill="' + S1 + '"/>';
    s += '<ellipse cx="200" cy="134" rx="9" ry="14" fill="#fdf8ec"/>';
    s += '<circle cx="200" cy="120" r="62" fill="' + S1 + '" opacity="0.18"/>';
    s += '<circle cx="120" cy="196" r="12" fill="' + S1 + '" opacity="0.6"/>';
    s += '<circle cx="286" cy="176" r="9" fill="' + S1 + '" opacity="0.5"/>';
    s += txt(200, 284, "ett tänt ljus", 20);
    return svg(s);
  }

  function psalmbokSvg() {
    var s = "";
    s += '<rect x="96" y="60" width="200" height="180" rx="10" fill="' + BL + '"/>';
    s += '<rect x="112" y="76" width="168" height="148" rx="6" fill="none" stroke="' + S1 + '" stroke-width="4"/>';
    s += '<rect x="192" y="96" width="16" height="76" rx="4" fill="' + S1 + '"/>';
    s += '<rect x="164" y="120" width="72" height="16" rx="4" fill="' + S1 + '"/>';
    s += '<rect x="286" y="76" width="18" height="148" fill="#fdf8ec" opacity="0.55"/>';
    s += '<circle cx="320" cy="120" r="9" fill="' + K + '"/><rect x="326" y="86" width="5" height="38" fill="' + K + '"/>';
    s += '<circle cx="352" cy="150" r="9" fill="' + K + '"/><rect x="358" y="116" width="5" height="38" fill="' + K + '"/>';
    s += txt(200, 272, "psalmboken", 20);
    return svg(s);
  }

  function krubbaSvg() {
    var s = "";
    s += '<path d="M70 120 L200 46 L330 120 Z" fill="#8b6a3f"/>';
    s += '<rect x="86" y="120" width="228" height="118" fill="#c9a97a"/>';
    s += '<rect x="60" y="226" width="280" height="16" rx="8" fill="#8b6a3f"/>';
    s += '<path d="M150 222 h100 l-10 26 h-80 Z" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<circle cx="200" cy="200" r="18" fill="#f6dcc0" stroke="' + K + '" stroke-width="3"/>';
    s += '<circle cx="194" cy="198" r="2.5" fill="' + K + '"/><circle cx="206" cy="198" r="2.5" fill="' + K + '"/>';
    s += '<path d="M100 214 q16 -22 30 0 q-14 10 -30 0 Z" fill="#fdf8ec" stroke="' + K + '" stroke-width="2.5"/>';
    s += '<path d="M270 214 q16 -22 30 0 q-14 10 -30 0 Z" fill="#fdf8ec" stroke="' + K + '" stroke-width="2.5"/>';
    s += '<path d="M200 18 l7 16 17 2 -13 12 4 17 -15 -9 -15 9 4 -17 -13 -12 17 -2 Z" fill="' + S1 + '"/>';
    s += txt(200, 284, "julkrubban", 20);
    return svg(s);
  }

  function kalenderSvg(lage) {
    var s = "";
    s += '<rect x="70" y="46" width="260" height="190" rx="12" fill="#fdf8ec" stroke="' + G + '" stroke-width="5"/>';
    s += '<rect x="70" y="46" width="260" height="42" rx="12" fill="' + G + '"/>';
    s += txt(200, 76, lage === "jul" ? "DECEMBER" : "ALMANACKAN", 20, "#fdf8ec", 700);
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 5; c++) {
        var x = 92 + c * 46, y = 108 + r * 40;
        var markerad = (lage === "jul" && r === 1 && c === 3) || (lage === "namnsdag" && r === 1 && c === 1);
        s += '<rect x="' + x + '" y="' + y + '" width="36" height="30" rx="5" fill="' + (markerad ? S1 : "#efe7d5") + '" stroke="' + (markerad ? "#b98a1c" : "#ded2ba") + '" stroke-width="2"/>';
        if (markerad) s += txt(x + 18, y + 21, lage === "jul" ? "24" : "4", 16, K, 700);
      }
    }
    s += txt(200, 272, lage === "jul" ? "en dag i december" : "en dag med ett namn", 20);
    return svg(s);
  }

  function aggSvg() {
    var s = "";
    s += '<ellipse cx="200" cy="150" rx="78" ry="104" fill="#fdf8ec" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M124 130 q76 -34 152 0" stroke="' + S1 + '" stroke-width="10" fill="none"/>';
    s += '<path d="M126 174 q74 30 148 0" stroke="' + BL + '" stroke-width="10" fill="none"/>';
    s += '<circle cx="168" cy="104" r="9" fill="' + S1 + '"/><circle cx="232" cy="104" r="9" fill="' + S1 + '"/>';
    s += '<circle cx="200" cy="204" r="9" fill="' + S1 + '"/><circle cx="160" cy="212" r="7" fill="' + BL + '"/>';
    s += '<path d="M300 240 q-16 -46 8 -66 q22 22 6 66 Z" fill="' + G + '"/>';
    s += txt(200, 288, "påskägget", 20);
    return svg(s);
  }

  function duvaSvg() {
    var s = "";
    s += '<circle cx="200" cy="140" r="96" fill="' + S1 + '" opacity="0.15"/>';
    s += '<path d="M130 170 q40 -70 110 -62 q-10 -30 18 -34 q-4 24 14 30 q26 10 26 34 q0 26 -34 34 q-40 10 -78 10 q-40 0 -56 -12 Z" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<circle cx="252" cy="92" r="4" fill="' + K + '"/>';
    s += '<path d="M268 96 l22 8 l-22 8 Z" fill="' + S1 + '"/>';
    s += '<path d="M180 186 q10 34 -18 46 q30 4 42 -30" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<path d="M120 200 q30 -14 54 -6" stroke="' + G + '" stroke-width="5" fill="none"/>';
    s += '<circle cx="114" cy="196" r="7" fill="' + G + '"/><circle cx="132" cy="188" r="7" fill="' + G + '"/>';
    s += txt(200, 284, "duvan", 20);
    return svg(s);
  }

  function gravljusSvg() {
    var s = "";
    s += '<rect x="60" y="240" width="280" height="14" rx="7" fill="' + G + '"/>';
    s += '<path d="M150 240 v-70 a50 50 0 0 1 100 0 v70 Z" fill="#cfcabb" stroke="#8d8a7c" stroke-width="3"/>';
    s += '<rect x="192" y="140" width="16" height="60" rx="4" fill="#a5a196"/>';
    s += '<rect x="260" y="176" width="54" height="64" rx="8" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<ellipse cx="287" cy="204" rx="12" ry="17" fill="' + S1 + '"/>';
    s += '<circle cx="287" cy="204" r="44" fill="' + S1 + '" opacity="0.16"/>';
    s += '<circle cx="112" cy="212" r="12" fill="' + S1 + '" opacity="0.55"/>';
    s += txt(200, 284, "ljus på graven", 20);
    return svg(s);
  }

  function veckaSvg() {
    var s = "";
    var namn = ["M", "T", "O", "T", "F", "L", "S"];
    for (var i = 0; i < 7; i++) {
      var x = 66 + i * 40, sista = i === 6;
      if (sista) s += '<circle cx="' + x + '" cy="140" r="30" fill="' + S1 + '" opacity="0.3"/>';
      s += '<circle cx="' + x + '" cy="140" r="20" fill="' + (sista ? G : L) + '" stroke="' + G + '" stroke-width="3"/>';
      s += txt(x, 147, namn[i], 17, sista ? "#fdf8ec" : K, 700);
    }
    s += '<circle cx="200" cy="62" r="22" fill="' + S1 + '"/>';
    for (var a = 0; a < 8; a++) {
      var ang = a * Math.PI / 4;
      s += '<line x1="' + (200 + Math.cos(ang) * 30) + '" y1="' + (62 + Math.sin(ang) * 30) + '" x2="' +
        (200 + Math.cos(ang) * 42) + '" y2="' + (62 + Math.sin(ang) * 42) + '" stroke="' + S1 + '" stroke-width="5" stroke-linecap="round"/>';
    }
    s += txt(200, 214, "veckans sista dag", 20);
    s += txt(200, 250, "vilodag", 20, G, 700);
    return svg(s);
  }

  function klosterSvg() {
    var s = "";
    s += '<rect x="60" y="110" width="280" height="130" fill="#e3d3b4" stroke="#8b6a3f" stroke-width="4"/>';
    s += '<path d="M50 110 L200 44 L350 110 Z" fill="#8b6a3f"/>';
    for (var i = 0; i < 4; i++) {
      var x = 84 + i * 64;
      s += '<path d="M' + x + ' 240 v-52 a20 20 0 0 1 40 0 v52 Z" fill="#fdf8ec" stroke="#8b6a3f" stroke-width="3"/>';
    }
    s += '<rect x="176" y="20" width="48" height="46" fill="#e3d3b4" stroke="#8b6a3f" stroke-width="4"/>';
    s += '<rect x="192" y="4" width="8" height="22" fill="' + K + '"/><rect x="182" y="10" width="28" height="7" fill="' + K + '"/>';
    s += '<rect x="60" y="240" width="280" height="14" rx="7" fill="' + G + '"/>';
    s += txt(200, 284, "klostret", 20);
    return svg(s);
  }

  function skolaSvg() {
    var s = "";
    s += '<rect x="70" y="120" width="260" height="120" fill="#e9dfc8" stroke="' + G + '" stroke-width="4"/>';
    s += '<path d="M58 120 L200 56 L342 120 Z" fill="' + G + '"/>';
    s += '<rect x="176" y="176" width="48" height="64" fill="#8b6a3f"/>';
    s += '<rect x="96" y="150" width="52" height="40" rx="4" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<rect x="252" y="150" width="52" height="40" rx="4" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += txt(122, 178, "A B C", 15, K, 700);
    s += '<rect x="120" y="244" width="160" height="24" rx="6" fill="#fdf8ec" stroke="' + K + '" stroke-width="3"/>';
    s += '<line x1="200" y1="244" x2="200" y2="268" stroke="' + K + '" stroke-width="3"/>';
    s += txt(200, 288, "skolan", 20);
    return svg(s);
  }

  function hjartaSvg() {
    var s = "";
    s += '<path d="M200 214 C140 174 108 146 108 116 C108 88 132 70 158 70 C176 70 192 80 200 96 C208 80 224 70 242 70 C268 70 292 88 292 116 C292 146 260 174 200 214 Z" fill="' + S1 + '" stroke="#b98a1c" stroke-width="4"/>';
    s += '<path d="M60 250 q40 -40 90 -14 q50 26 100 0 q50 -26 90 14" fill="none" stroke="' + G + '" stroke-width="8" stroke-linecap="round"/>';
    s += txt(200, 284, "omsorg om andra", 20);
    return svg(s);
  }

  function lagbokSvg() {
    var s = "";
    s += '<rect x="110" y="56" width="180" height="188" rx="10" fill="' + BL + '"/>';
    s += '<rect x="126" y="72" width="148" height="156" rx="6" fill="none" stroke="' + S1 + '" stroke-width="4"/>';
    s += txt(200, 176, "§", 96, S1, 700);
    s += '<rect x="196" y="56" width="10" height="188" fill="#2b5069" opacity="0.5"/>';
    s += txt(200, 272, "svensk lag", 20);
    return svg(s);
  }

  function rita(u) {
    var r = u.ritning, h;
    if (r === "kors") h = korsSvg();
    else if (r === "kyrka") h = kyrkaSvg();
    else if (r === "ljus") h = ljusSvg();
    else if (r === "psalmbok") h = psalmbokSvg();
    else if (r === "krubba") h = krubbaSvg();
    else if (r === "kalender") h = kalenderSvg(u.kalender);
    else if (r === "agg") h = aggSvg();
    else if (r === "duva") h = duvaSvg();
    else if (r === "gravljus") h = gravljusSvg();
    else if (r === "vecka") h = veckaSvg();
    else if (r === "kloster") h = klosterSvg();
    else if (r === "skola") h = skolaSvg();
    else if (r === "hjarta") h = hjartaSvg();
    else h = lagbokSvg();
    scen.innerHTML = h;
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får läsa klart förklaringen tills barnet trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $("nastarad").hidden = false;
    $("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    if (S.timer) { clearTimeout(S.timer); S.timer = null; }
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? "Nivån är klar!" : "Alla nivåer är klara!";
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) {
        S.niva++; S.idx = 0; $("spela").hidden = false; visa();
        skicka("level", S.niva);
        prata(D.NIVAER[S.niva - 1].intro);
      } else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });
  $("nasta").addEventListener("click", nasta);

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu };
})();
