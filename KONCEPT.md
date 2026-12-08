# Kyrkospåret – koncept

**Mål (en sak):** barnet ska känna igen kristna uttryck i svensk vardag och förstå att högtider,
namnsdagar, skolan och välfärden har kristna rötter.

**Målgrupp:** religionskunskap åk 4–6 (10–12 år). Läser korta frågor, väljer ett av tre kort.

**Kärnmekanik:** en ritad scen (kors, kyrka, ljus, psalmbok, krubba, kalender, ägg, duva,
gravljus, vecka, kloster, skola, hjärta, lagbok) + fråga + tre svarskort. Rätt svar ger en
förklaring som läses upp; fel svar kostar ingenting, och efter två fel pulserar rätt kort.

**Session:** 15 uppgifter i tre nivåer (tecken i vardagen / året och veckan / spår i samhället),
cirka 5 minuter. Stjärna bara när första svaret är rätt, max 15.

**Belöning barnet kan berätta om:** "Jag vet varför vi har namnsdag och varför söndagen är ledig."

**Lgr22 (RE 4–6):**
- RE.4-6.2.2 "Kristendomens betydelse för värderingar och kultur i det svenska samhället förr och nu."
- RE.4-6.1.1 "Religionens betydelse i människors liv och människors olika sätt att uttrycka sin religiositet."

**Varför iPad:** allt ryms på en skärm, korten är 319×72 px i landskap, ingen scroll, röst för den
som inte orkar läsa, inga konton eller länkar ut.

## Testplan (mätbar)
1. Spelbart med bara fingrar: hela nivå 1 spelas med `Input.dispatchTouchEvent` → 5 stjärnor.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` vid 1024×768,
   768×1024, 390×844, 1440×900.
3. Svarskort ≥ 44 px i båda mått; frågan står även som text (muted klassrum fungerar).
4. Varje fråga har en förklaring på minst 60 tecken; rätt svar stämmer med facit i `verify.cjs`.
5. Röst: alla 38 repliker har mp3 (omni), `grep speechSynthesis` = 0.
6. Ingen inloggning, inga länkar ut, ingen sparning av barnuppgifter.
7. Kortbild 1200×900 ur spelet, utan pålagd text.

## Validering (egen hård granskning, ingen annan agent tillgänglig i cron-körningen)
(a) Spelas frivilligt 5 min? Ja – 15 korta varv med omedelbar förklaring och stjärnor, samma
tempo som Kolkretsloppet som fungerar i klassen. (b) Verkligt kunskapskrav? Ja, RE.4-6.2.2 är
ordagrant citerat och varje uppgift träffar "förr och nu" (kloster, kyrkolagen 1686, 1951).
(c) Teknisk risk: låg – statisk sida, inga beroenden, all grafik i SVG.
