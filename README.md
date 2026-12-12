# Kyrkospåret – kristendomens spår i svensk vardag

Korset på väggen, klockorna i tornet, ljusen i november – följ kristendomens spår i svensk vardag. 15 uppgifter i tre nivåer med förinspelad röst och en förklaring efter varje svar.

![Kyrkospåret – kristendomens spår i svensk vardag](public/kort.png)

**Spela:** https://kyrkosparet.skolappar.org · **På Skolappar:** [skolappar.org/app/kyrkosparet](https://www.skolappar.org/app/kyrkosparet) · öppen källkod (MIT)

## Om appen

Kyrkospåret tar kristendomens spår i det svenska samhället: tecknen i vardagen, året och veckan, och spåren i samhället. Varje uppgift är en ritad scen, en fråga och tre svarskort.

Nivå 1 – Tecken i vardagen: korset, kyrkan med torn och klockor, ljuset i kyrkan, psalmboken, julkrubban.
Nivå 2 – Året och veckan: juldagen, påskdagen, pingst, ljusen på gravarna i november, söndagen som vilodag.
Nivå 3 – Spår i samhället: klostrens skolor och sjukstugor på medeltiden, namnsdagarna, läskunnigheten på 1600-talet, diakonin och religionsfriheten 1951.

Rätt svar ger en förklaring som både sägs och skrivs. Fel svar kostar ingenting – en uppmuntran kommer, och efter två fel pulserar rätt kort med förklaringen. Stjärna bara vid rätt på första försöket, max 15.

Rösten är förinspelad (omni) och frågan står också skriven, så appen fungerar i ett tyst klassrum. Ingen inloggning, inga länkar ut, ingen reklam, inga uppgifter om barn och inget sparas.

Källa: Lgr22 (Skolverket), religionskunskap åk 4–6 – RE.4-6.2.2 och RE.4-6.1.1.

## Läroplanen

Kyrkospåret följer Lgr22 och tränar det här centrala innehållet:

- **Religionskunskap, åk 4–6 – Religioner och andra livsåskådningar:** Religionens betydelse i människors liv och människors olika sätt att uttrycka sin religiositet. (RE.4-6.1.1)
- **Religionskunskap, åk 4–6 – Religion och samhälle:** Kristendomens betydelse för värderingar och kultur i det svenska samhället förr och nu. (RE.4-6.2.2)

## Om Skolappar

Kyrkospåret är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kyrkospåret körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
