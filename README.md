# Kyrkospåret

Kristendomens spår i svensk vardag – religionskunskap åk 4–6. 15 uppgifter i tre nivåer:
tecken i vardagen (korset, kyrkan, ljuset, psalmboken, krubban), året och veckan (jul, påsk,
pingst, alla helgons dag, söndagen) och spåren i samhället (klostrens skolor och sjukstugor,
namnsdagarna, läskunnigheten, diakonin, religionsfriheten 1951).

- Live: https://kyrkosparet.shipholm.dev · https://kyrkosparet.skolappar.org
- All grafik ritas i SVG i `public/app.js`; inga bildfiler, inga externa resurser förutom
  kodsnutten `https://www.skolappar.org/kotten.js`.
- Röst: förinspelade mp3 (OmniVoice, CC BY-NC) i `public/ljud/`. Ingen talsyntes i koden.
  `python3 mp3.py` genererar om filerna (kräver `SHIPHOLM_API_KEY`), `node verify.cjs` kontrollerar
  fakta, rösttäckning och kodkrav, `python3 gor_ikon.py` ritar om ikonerna.

Lgr22: RE.4-6.2.2 och RE.4-6.1.1. Källa: Skolverkets kursplan i religionskunskap.
