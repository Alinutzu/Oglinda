# OGLINDA — audit complet (v0.10)

> Data: 27.12.2026. Audit făcut după A (fantoma prietenului „cu ochi") și B (rivalul).
> Verificat: codul nou citit linie cu linie, testele vechi rulate din nou, teste noi în
> Node și în Chromium (Playwright). Ce nu am putut verifica e scris la final.

## 1. Verdict scurt

**A și B sunt gata și se țin: ambele merg, nu strică oglinda, zero erori.
Nu am găsit nicio problemă P1.** Problema pe care ai găsit-o la provocarea cu prietenul
(„stai în spatele fantomei și o bați") e rezolvată: fantoma se întoarce spre tine și
ridică sabia înainte să lovească, iar rivalul se ferește, te prinde după ce lovești în gol
și nu poate fi luat la bătaie cu forța (botul naiv pierde 8 din 8).

Rămân 5 lucruri P2 (de făcut înainte de demo) și câteva P3. Cel mai important: **rivalul
nu are alegere de dificultate**, iar încercările cu un bot „omenesc" arată că cine are
reacția peste ~0,35 s pierde des. Trebuie jucat de 2–3 oameni noi.

---

## 2. Ce am verificat și ce a ieșit

| Verificare | Rezultat |
|---|---|
| Testele vechi (oglinda, Node, A–D) | Trec neschimbate. |
| A — fantoma se întoarce spre tine | Da: înregistrată privind în jos (1.571), fantoma se uită spre tine (-1.571). Departe (>200) păstrează direcția prietenului (1.557). |
| A — semnalul și lovitura | Semnal la tick 31, lovitură la tick 58 (27 tick-uri = 0,45 s); sunet `swing@1.5` în jurnal; lovitura la 60 px ia 1 viață (3→2); dacă fugi după semnal, nu te atinge. |
| A — atacurile în plus din înregistrare | Sunt ignorate cât timp fantoma e în pauză: ritmul maxim e ~1 lovitură/s (0,45 + 0,11 + 0,42). |
| B — rivalul te găsește | Pe loc: 3 lovituri la ~1,9 s, ~3,3 s, ~4,85 s. Ascuns după stâlp: te găsește (distanța minimă până în centrul stâlpului 38 = 24+14, nu intră în el). Lipit de perete: te lovește și rămâne în arenă (rază ≤ 246). |
| B — nu poate fi luat la bătaie | Bot naiv (fuge la el și apasă): pierde 8/8, în 4,5–5,1 s. Bot perfect (ferește la semnal, lovește când e descoperit): câștigă 8/8, în 10–12 s, fără lovituri. |
| B — bot „omenesc" (reacție întârziată) | Reacție 0,22 s: 10/12 (22,5 s). Reacție 0,30 s: 10/12 (19,6 s). Reacție 0,36 s: 8/12 (21,9 s). De aici vine recomandarea de dificultate (P2.1). |
| B — rotire în timpul rundei | Poziția față de rival și memoria lui (pentru „se aruncă la tine") se mută exact cu centrul (±0,01); nu pornește semnal fals după rotire. |
| B — pauză în timpul rundei | Ceasul și rivalul îngheață (0,000 s în 700 ms), apoi continuă. |
| Meniu nou | „Meniu" pe ecranul de final duce la start; după o provocare butonul e „Înfruntă fantoma" (rivalul ascuns), după „Joacă normal" revine „Începe" + „Duel cu rivalul". |
| Provocarea prietenului în browser | Înregistrare cu 10 mostre de atac → fantoma ridică sabia țintind exact spre jucător (`attackAim` = direcția spre jucător, -2.44 = -2.44). |
| Share în orice mod | Din runda cu rivalul: link de 52 caractere, „Link copiat!". |
| Telefon 844×390 | Meniul încape: „Începe" 134–178 px, „Duel cu rivalul" 184–228 px (ecran 390). Runda cu rivalul merge; ecranul de final cu 3 butoane pe un rând (239–283 px); link-ul încape. |
| Telefon portret 390×844 și 360×640 | Meniul și ecranul de final cu 3 butoane + link încap (nimic tăiat). |
| Limbi | 48 de chei în română = 48 în engleză; toate cheile folosite există; nimic netradus. |
| Erori | Zero erori în consolă, zero erori de pagină, zero cereri eșuate. |
| Cod | 1.968 linii `game.js` (+320), 162 `lang.js`, 420 CSS, 96 HTML. Fără dependențe, fără rețea, fără date personale. |

---

## 3. Ce s-a schimbat

**A — fantoma prietenului (v0.10):**
- Când ești la ≤ 200 de unități, fantoma se întoarce spre tine (întoarcere lină, ~0,15 s).
  Când ești departe, privește cum privea prietenul în înregistrare.
- Fiecare atac din înregistrare devine: **semnal 0,45 s** (sabia se retrage și se aprinde,
  un arc portocaliu arată zona în care va lovi, un inel se strânge, sunet subțire
  `swing@1.5`) → **lovitura** 0,11 s spre locul unde erai când a început semnalul →
  **pauză 0,42 s** (atunci poate fi lovită).
- Dacă atacurile prietenului vin prea des, cele care cad în pauză sunt sărite
  (ritm maxim ~1 lovitură/s). Restul regulilor neschimbate (4 viață, refacere 3 s).

**B — rivalul (mod nou, „Duel cu rivalul"):**
- Adversar adevărat, cu reacții; nu e o înregistrare. Aceeași cruce pe ecran (albastru),
  HUD „RIVALUL", tu pornești jos (0, 80), el sus (0, -80).
- Ce face: se învârte în jurul tău la ~96, apropiindu-se dacă fugi; intră la atac și
  ridică sabia 0,45 s (același semnal ca la A); când te arunci la el, ridică sabia imediat;
  când ești în pauză după o lovitură ratată, intră la tine; dacă stai prea mult aproape
  cu sabia spre el, se dă la o parte (0,18–0,44 s); după ce lovește e descoperit 0,36 s
  și se trage încet înapoi; după o lovitură primită, se reface 3 s ca oglinda.
- Viteze: ale lui 205, la atac 254, la fereastră 266; ale tale 225. Se ciocnește corect
  de pereți și de stâlpi (`clipPos`).
- Datele de echilibru sunt constante la începutul lui `game.js`: `RIVAL_SPEED`,
  `RIVAL_SPRINT`, `RIVAL_WINDUP`, `RIVAL_RECOVER`, `RIVAL_GAP`, `RIVAL_REACH`,
  `RIVAL_KEEP`, `RIVAL_BREAK`, `FOE_WINDUP`, `FOE_RECOVER`, `FOE_SEES`.

**Comune:**
- `drawTelegraph` desenează semnalul (și în reluare, cadrele au `mw`); `drawFighter` are
  acum și „sabia ridicată" (al 9-lea parametru).
- Butonul „Meniu" pe ecranul de final; după o provocare, butonul rivalului e ascuns
  (ca să nu încapă 3 butoane pe telefonul întins).
- Texte noi RO + EN: `start_rival`, `rival`, `hint_rival`, `win_sub_rival`,
  `lose_title_rival`, `lose_hp_sub_rival`, `lose_time_sub_rival`, `menu`; `hint_friend`
  spune acum de sabia ridicată.
- Cache-busting: toate fișierele `?v=10`.

---

## 4. Probleme găsite

### P1 — niciuna

### P2 — de făcut înainte de demo

**1. Rivalul nu are alegere de dificultate.**
Dovada: botul „omenesc" câștigă 10/12 cu reacție 0,22 s, dar 8/12 cu reacție 0,36 s.
Pe telefon reacția e mai lentă, iar țintirea cu degetul e mai imprecisă. Un jucător nou
poate pierde 3 runde la rând și să se lase.
*Fix recomandat:* „Ușor / Normal" (sau 3 trepte) care schimbă doar `RIVAL_WINDUP`
(ex. 0,60 / 0,45 s) și `RIVAL_GAP` (1,1 / 0,85 s), ținut minte. Cost mic. De decis după
ce te joci tu și încă 2 oameni.

**2. Testele stau tot în `/tmp`.**
Acum sunt 6 scripturi noi (`ab_check.js`, `ab_edge.js`, `ab_human.js`, `ab_browser.js`,
`ab_edge_browser.js`, `ab_previews.js`) + cele vechi. Se pierd la curățenie.
*Fix:* mută-le în `tools/tests/` cu un scurt README (cum se rulează, ce nevoie de
Playwright are fiecare).

**3. Sunetul de avertizare nu a fost auzit.**
Semnalul e `swing` la ton 1,5 + filtru 2600 Hz, volum 0,4; lovitura e la 0,80; atacul tău
la 1,0. De ascultat: se aude destul de tare pe telefon? Se distinge de lovitură?
Volumul se schimbă într-un singur loc: `warnSnd()` din `game.js`.

**4. O fantomă fără lovituri în înregistrare nu poate lovi niciodată.**
Dacă prietenul n-a apăsat atacul în runda lui, fantoma lui e un sac de antrenament.
*De decis:* lăsăm așa (cinstit față de înregistrare) sau adăugăm o regulă („dacă
prietenul n-a lovit deloc, fantoma lovește singură la fiecare ~1,5 s") și o spunem în
textul provocării. Recomandarea mea: lăsăm așa deocamdată și scriem în `PROIECT.md`.

**5. Ritmul fantomei e limitat la ~1 lovitură/s.**
Un prieten care a lovit des are o fantomă mai lentă decât el (0,45 + 0,11 + 0,42 = 0,98 s).
E decizie de echilibru, nu bug; de știut când te joci provocările.

### P3 — bune mai târziu

- **Fantoma merge în timp ce ridică sabia** (își urmează înregistrarea). Dacă ar sta pe
  loc la semnal, la finalul semnalului ar sări înainte 0,45 s din traseu. Așa e mai bine.
- **Nu poți ieși din rundă în mijloc** — „Meniu" e doar pe ecranul de final; în pauză ar
  putea apărea „Renunță" (după 3 moduri, e mai util decât înainte).
- **Indiciul dispare după 5 s.** Pentru cine joacă prima dată runda cu rivalul, poate
  apărea la primele 2 runde (numărate în `localStorage`).
- **Loviturile trec prin stâlpi** (și ale tale, și ale rivalului, și semnalul e desenat
  peste stâlp). Consistent, dar de știut.
- **Rămân de la auditul v0.6:** zoom blocat (P2.9), joystick mereu în stânga (P2.10),
  fără gamepad, fără statistici locale, gradient noi în fiecare cadru (de optimizat doar
  dacă se simte pe telefon slab).
- **`AUDIT.md` (v0.6) rămâne istoric.** Acest fișier îl completează pentru v0.10.

---

## 5. Ce e în stare bună (nu atinge)

- Toate cele 3 moduri au aceleași reguli de bază: 3 viață tu, 4 adversarul, 45 s,
  refacere 3 s după ce lovești, 1 s protecție după ce ești lovit, atingerea rănește.
  Nimic de explicat în plus.
- Semnalul e același pentru A și B (o singură funcție, `drawTelegraph`), deci se învață
  o dată.
- Refacerea de 3 s face „luatul la bătaie" imposibil: botul naiv moare în 5 s.
- Runda cu rivalul e spectaculoasă fără cod în plus: aceleași desene, urme, scântei.
- Jocul rămâne complet offline, fără dependențe, fără server, fără date personale.

---

## 6. Ce NU am putut verifica

- Telefon adevărat (notch, Safari iOS, atingeri reale) — doar emulat.
- Firefox și Safari pe desktop (testat doar în Chromium).
- Sunetul cu urechile (inclusiv semnalul nou).
- Cum se simte rivalul în mâinile unui om nou (echilibrul vine din bot, nu din oameni).
- Performanța pe un telefon slab.
- Iframe-ul itch.io și încărcarea pe rețea lentă.
- PvP live (C): neconstruit încă; planul e în `PROIECT.md` secțiunea 17.

---

## 7. Ordine recomandată

1. Tu: joacă rivalul (2–3 runde) și provocarea cu fantoma; spune-mi dacă e prea greu
   sau prea ușor.
2. Dacă e nevoie: alegerea de dificultate (P2.1) și reglajul constantelor.
3. Mută testele în `tools/tests/` (P2.2).
4. Apoi: capitolele cu reguli sucite ale oglinzii, demo itch.io, clipul.
