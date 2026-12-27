# OGLINDA — audit complet (v0.6)

> Data: 27.12.2026. Audit făcut pe tot proiectul: cod, joc, sunet, telefon, limbi,
> accesibilitate, lansare. Dovezile vin din citirea codului și din teste rulate în
> Node și Chromium (Playwright). Ce nu am putut verifica e scris la final.

## 1. Verdict scurt

**Jocul e solid pentru un prototip: ideea se simte, codul e curat, sunetul e licențiat
corect, nu sunt erori.** Pentru un demo public pe itch.io mai trebuie reparate 4 lucruri
(P1 mai jos) și recomandate 8 (P2). Nimic nu e greu de reparat; toate sunt în codul
nostru. Sunetul și grafica au trecut deja de ochii/urechile tale.

**Cel mai mare risc real:** pe telefon, dacă omul rotește ecranul în timpul rundei,
personajele ies din arenă (verificat mai jos). Pe un demo public se va întâmpla.

---

## 2. Ce am verificat și ce a ieșit

| Verificare | Rezultat |
|---|---|
| Teste logică (Node): stai pe loc / fugi fără atac / ataci și te ferești | A: pierzi prin atingere; B: pierzi la timp; D: câștigi cu 3/3 viață în 40 s. Trec. |
| Încărcare desktop 1280×800, Chromium | 23 resurse, **2,27 MB** (2,20 MB sunet: 1,41 WAV + 0,79 MP3). 18/18 efecte decodate + muzica 49,5 s. Zero erori în consolă, zero cereri eșuate. |
| Încărcare telefon (iPhone 12 landscape, emulat) | Zero erori. Buton sunet 38×38 px, butoane RO/EN 42×34 px, Start 87×44 px. Text meniu 12 px. |
| Accesibilitate de bază | Contrast bun pe fundal închis; `aria-pressed` pe limbi; `focus-visible` pe butoane; `lang` se schimbă cu limba; toate textele din joc trec prin `t()`. |
| Limbi | RO + EN complete. Singurele texte netraduse: `aria-label="Arena"` / `"Replay"` (index.html) și titlul mare „OGLINDA". |
| Sunet | Pornește la primul gest; muzica pornește la rundă, se stinge la final; reluarea redă sunetele din fereastră; mut + tasta M; starea ținută minte. |
| Cod | ~2.050 linii JS + 327 CSS + 62 HTML. Fără dependențe, fără build, fără cereri externe, fără date personale. `localStorage` doar pentru limbă și mut. |
| Licențe | Sonniss #GameAudioGDC 2026: liber comercial, fără credit, fără revânzare ca atare. Surse în `assets/audio/SURSE.md`. Fonturi de sistem. Fără imagini AI în joc. |
| Gazdă locală | HTTP 200, `X-Content-Type-Options: nosniff`, `Cache-Control: no-cache` + ETag. **Favicon: 404.** |

---

## 3. Probleme găsite

### P1 — de reparat înainte de demo public

> **Rezolvate pe 27.12.2026 (v0.7), toate 4.** Ce s-a schimbat și cum a fost
> verificat în Chromium:
> 1. `resize()` mută tot (jucător, istoric, cadre, urme, particule) cu diferența de
>    centru. La rotire, poziția față de centru a rămas exact aceeași (relPx -43.75,
>    relPy 40 înainte și după, în ambele sensuri), jucătorul rămâne la 59 de unități
>    de centru (raza 260).
> 2. Pauză: buton lângă cel de sunet, tasta P sau Esc; la `blur` / filă ascunsă runda
>    se oprește singură. Verificat: ceasul nu scade deloc în 600 ms de pauză (0.000),
>    sunetul se suspendă și revine, click-ul/tasta care continuă nu declanșează atac
>    (atkId rămâne 0).
> 3. Fără mouse: țintirea urmează direcția de mers (dreapta 0.00, sus -1.57), iar
>    lovitura se îndreaptă spre oglindă dacă e în rază + 30 (verificat: 3.14 spre
>    stânga).
> 4. Sunetul se încarcă la primul gest: la deschidere 0 cereri audio, 71 KB în total;
>    după primul clic pe Start se încarcă toate 18 efecte + muzica (ready true).
>
> Restul textelor de mai jos sunt cele găsite inițial, păstrate pentru istoric.

**1. Rotirea telefonului sau micșorarea ferestrei în timpul rundei scoate jucătorii din arenă.**
`resize()` (js/game.js:136) schimbă centrul lumii și stâlpii, dar pozițiile
jucătorului, oglinzii, istoricul de 3 s și cadrele reluării rămân pe coordonatele vechi.
Verificat în Chromium: după rotire din landscape în portret, jucătorul era la **695**
unități de centru, oglinda la **476**, iar arena are raza **260**. Jucătorul e afară din
arenă și nu se întoarce până nu mișcă. Pe desktop se întâmplă la fel dacă fereastra
trece sub 900 px lățime (intră în modul ecran plin).
*Fix simplu:* la începutul lui `resize()`, dacă `G.state === "playing"`, mută toate
coordonatele cu diferența de centru (jucător, oglindă, `history`, `rec`, urme, particule),
sau mai simplu: pune runda pe pauză cu mesajul „Ecranul s-a schimbat — apasă ca să
continui". Și marcajul din reluare are nevoie de aceeași corecție.

**2. Jocul nu se oprește când fereastra pierde focus și nu are pauză.**
La `blur` (js/game.js:198) se golesc tastele, dar runda continuă. Verificat: în 0,6 s
cu fereastra nefocusată, ceasul a scăzut cu **0,63 s** — omul e lovit sau pierde timp
dacă e întrerupt (notificare, alt-tab, telefon). Pe telefon nu există niciun buton de
pauză. *Fix:* la `blur` / `visibilitychange` în timpul rundei, oprește ceasul; arată
„Pauză — apasă pentru a continua" (atingere / orice tastă). Adaugă și un buton mic de
pauză lângă sunet.

**3. Cu tastatura singură nu poți ținti.**
Dacă nu miști mouse-ul, `Space` lovește mereu spre dreapta (`aim = 0`). Verificat:
`mouse.active: false`, `aim: 0`, lovitura pornește. Cine joacă doar cu WASD + Space nu
poate nimeri oglinda decât dacă stă în dreapta ei. *Fix:* când nu există mouse activ,
întoarce lovitura spre oglindă dacă e în rază, altfel spre direcția în care mergi.

**4. Tot sunetul (2,2 MB) se descarcă la deschiderea paginii.**
`init()` din js/sound.js:45–46 creează contextul și pornește `loadAll()` imediat, înainte
de orice clic. Pe date mobile, omul plătește 2,2 MB doar ca să vadă meniul, iar dacă
închide pagina n-a auzit nimic. *Fix:* încarcă sunetul la primul gest (deja există
`unlock()` — mută `loadAll()` doar acolo), sau încarcă întâi 3–4 efecte esențiale.

### P2 — importante pentru confort și prima impresie

> **Rezolvate pe 27.12.2026 (v0.8): 5, 6, 7, 8, 11, 12.** Verificat în Chromium:
> HUD-ul citește zonele sigure din CSS (`#safe-probe`); butoane RO/EN 46×44, sunet
> 44×44, pauză 44×44; text meniu 14 px pe telefon; cu `prefers-reduced-motion: reduce`
> scuturarea și flash-ul sunt 0 (normal: 8), legănatul și pulsurile se opresc; Space
> ținut 1,4 s a dat 4 lovituri și se oprește la eliberare; favicon SVG/PNG +
> apple-touch-icon + Open Graph (1200×630) + `data-i18n-aria` pe canvas. Zero erori;
> testele Node, de reluare și de pauză trec din nou. Rămân nefăcute intenționat:
> 9 (zoom blocat) și 10 (joystick în stânga).

**5. Pe telefon, HUD-ul nu ține cont de zona notch-ului.**
Peisajul are `viewport-fit=cover`, iar butonul de sunet folosește
`safe-area-inset-top`, dar HUD-ul din canvas (`drawHud`, `M = 34 * UI`) și butoanele
RO/EN nu folosesc niciun `env(safe-area-inset-*)`. Pe iPhone în peisaj, punctele din
stânga pot intra sub notch (~44 px). De verificat pe telefon real; *fix:* citește
inset-urile în JS (element CSS măsurat) și adaugă-le la margini.

**6. Butoane prea mici pe atingeri.** RO/EN: 42×34 px; sunet: 38×38 px. Recomandarea e
minim 44×44. *Fix:* mărește puțin padding-ul / latura (css/style.css:85, 110).

**7. Text mic în meniu pe telefon.** 12 px pentru lista „cum se joacă" (`howto`).
*Fix:* urcă la ~14 px pe `pointer: coarse`.

**8. Mișcarea nu poate fi redusă.** Scuturarea ecranului, flash-ul, legănarea din meniu
și inelul care pulsează merg mereu. Nu este respectat `prefers-reduced-motion`.
*Fix:* opțional, un comutator „Reduce motion" sau măcar media query pentru legănat/puls.

**9. Zoom-ul e blocat.** `maximum-scale=1, user-scalable=no` (index.html:5). E obișnuit
la jocuri, dar e o barieră de accesibilitate. *Fix:* dacă nu strică atingerile, scoate
`maximum-scale=1`; măcar documentează decizia.

**10. Joystick-ul e mereu în jumătatea stângă.** Un stângaci nu poate inversa părțile.
*Fix:* opțiune simplă mai târziu (setare ținută minte).

**11. Space ținut apăsat nu repetă lovitura.** Click-ul ținut și degetul ținut repetă;
tasta Space, nu (`if (e.repeat) return;` la game.js:180). Instrucțiunea zice „ține
apăsat". *Fix:* tratează Space ca pe un buton ținut (flag separat).

**12. Link-ul arată urât la distribuire.** Nu există favicon (404 la `/favicon.ico`) și
nici etichete Open Graph / Twitter (titlu, descriere, imagine). Când trimiți link-ul pe
Discord/Reddit/itch, nu apare coperta. *Fix:* favicon 32×32/180×180 + `og:image` din
`assets/concept-keyart.jpg` (1200×630) + descriere EN.

### P3 — bune de făcut mai târziu (fără grabă)

- **Desen:** se creează gradiente noi în fiecare cadru (fundal, arenă, 2 luptători,
  vignetă) și se folosește `shadowBlur` mare pe suprafețe mari. Pe desktop nu se simte;
  pe un telefon slab s-ar putea simți. *Fix dacă apare:* desenează fundalul + arena
  o dată într-un canvas ascuns și copiază-l; pune umbra doar pe contur.
- **Testele stau în `/tmp`:** mută-le în `tools/tests/` ca să nu se piardă. La fel și
  scripturile de extragere a surselor Sonniss (`build_audio.py` depinde de `/tmp/gdc_src`;
  `SURSE.md` spune de unde vin, dar nu și cum se extrag).
- **Versiunea la cache-busting:** css/lang/sound sunt la `?v=5`, game la `?v=6`. Ține un
  singur număr de versiune, ca să nu uiți un fișier la următoarea modificare.
- **Fără gamepad, fără buton fullscreen, fără statistici locale** (victorii/pierderi,
  cea mai bună rundă). Toate întăresc demo-ul.
- **Etichete:** `aria-label` pe canvas e acum tradus (v0.8); `aria-pressed` pe butonul de
  sunet se schimbă invers față de etichetă (confuz pentru cititoare de ecran); joaca
  rămâne oricum doar vizuală (limită cunoscută a jocurilor pe canvas).
- **Echilibru:** botul bun câștigă fără să piardă viață; tu ai zis că e bun. Merită
  totuși jucat de 2–3 oameni noi înainte de demo, poate și o alegere de dificultate.

---

## 4. Ce e în stare bună (nu atinge)

- Regulile se văd în joc: 3 viață tu, 4 oglinda, 45 s, refacere 3 s, 1 s protecție,
  „hit and run", plus semiluna de lovitură care arată exact zona care lovește.
- Oglinda e previzibilă și corectă: nu poate lovi de două ori cu aceeași lovitură, nu
  lovește în timpul protecției, atingerea ei rănește.
- Reluarea e bine legată: 204 cadre, sunetele din fereastră la 80%, inel pe momentul
  decisiv, ține ultimul cadru.
- Fără scurgeri de memorie: `rec` limitat, particule cu viață scurtă, urme limitate.
- Fără rețea, fără trackere, fără dependințe, fără cod extern: simplu de găzduit oriunde
  (itch.io, propriul server, Steam printr-un înveliș).
- Mesajele de final spun de ce ai pierdut; limba se alege după browser și se ține minte.

---

## 5. Pregătire pentru lansare și monetizare (goluri, nu bug-uri)

- **Numele:** „Oglinda" e deja folosit de un joc pe Steam (App 2328580). Decide numele
  final înainte de orice pagină de magazin. Verifică atunci și marca și itch.io.
- **itch.io (primul pas real):** arhivă zip cu `index.html` în rădăcină (fără folderul
  `mirror`), încărcare ca HTML5, apoi testat în iframe-ul itch, pe desktop și pe telefon.
  Important: jocul trebuie servit prin http(s); dacă cineva deschide `index.html` de pe
  disc, sunetul nu se încarcă (fetch-ul local e blocat de browser).
- **Sunetul e deja în regulă legal:** fără credit obligatoriu, fără cerințe de licență.
- **Steam (dacă merge):** cost 100 $ pentru pagina de magazin, artă de magazin (capsule),
  chestionar de conținut, iar realizările/salvarea în cloud/controlerul cer un înveliș
  (Electron/Tauri) + Steamworks. Conținutul actual e mic pentru un preț mare: realist
  ar fi gratuit + donații pe itch, sau 2–4 $ pe Steam doar după ce adaugi modul zilnic,
  fantoma prietenului și poate o variantă de dificultate.
- **Modul „Oglinda zilei" / fantoma prietenului** are nevoie de un mic server (login
  anonim, cod de 6 litere, antiprostit). Cost lunar mic, dar e primul lucru care cere
  găzduire și date — atunci ai nevoie și de o mică politică de confidențialitate.
  Cât timp rămâne fără conturi, fără analytics, fără reclame: zero date personale.
- **Limbi în plus ieftine:** tot textul e deja în `js/lang.js` (~30 de chei). Spaniolă,
  franceză, germană, portugheză, chineză — se adaugă într-o oră, fără cod.
- **Clipul de promovare:** 10–15 s cu reluarea finală (inelul care arată că lovitura a
  fost a ta). Ăsta e cârligul vizual.

---

## 6. Ordine recomandată

1. P1: rotirea/pauza (1+2), sunetul încărcat la primul gest (4), țintirea cu tastatura (3).
2. P2: favicon + Open Graph (12), zone sigure + butoane + text pe telefon (5–7),
   Space ținut (11), mișcare redusă (8).
3. Apoi: modul zilnic / fantoma prietenului, demo itch.io, clip.

Fiecare P1 e o schimbare de 10–40 de linii. Pot să le fac pe rând, cu testele existente
după fiecare.

---

## 7. Ce NU am putut verifica

- Telefon adevărat (iPhone/Android): notch, Safari iOS, vibrație, întreruperi reale.
- Firefox și Safari pe desktop (testat doar în Chromium).
- Sunetul cu urechile — volumele și ecoul.
- Cum se simte jocul în mâinile unor oameni noi (echilibru, primele 10 secunde).
- Încărcarea pe rețea lentă / în iframe-ul itch.io.
- Performanța pe un telefon slab.
- Daltonismul și cititoarele de ecran.
