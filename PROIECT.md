# OGLINDA — fișier de context

> Fișierul se actualizează la fiecare discuție. Aici ținem minte tot ce decidem.
> Ultimul update: 27 decembrie 2026

## 1. Ideea în două propoziții

Te bați cu propriul tău ecou. Tot ce faci acum, o fantomă face la fel peste 3 secunde.

„Nu poți da vina pe un AI prost. Te bate propriul tău tipar."

## 2. Reguli de lucru (așa cum le vrei tu)

- **Obiectiv:** spun ce e slab, nu doar ce e bun. Dacă o idee e proastă, o spun.
- **Research înainte de fiecare pas:** caut online, nu mă bazez doar pe ce știu.
- **Nu munca de două ori:** verific ce există deja înainte să construiesc.
- **Nu ne blocăm:** dacă un drum se închide, aleg altul singur și îți spun ce am ales.
- **Totul în fișierul acesta:** decizii, surse, ce am făcut, ce urmează.
- **Comunicare scurtă:** o idee pe propoziție, fără termeni încâlciți.

## 3. Ce am verificat (research)

**Ideea există deja, dar nimeni nu a făcut-o mare:**

- **ECHO** (2017, Ultra Ultra, foști dezvoltatori de la Hitman). Exact ideea: un palat
  creează copii ale tale care învață ce faci. Recenzii bune, premii, dar vânzări mici
  (sub 100k pe Steam). Studioul s-a închis în 2019.
  [Steam](https://store.steampowered.com/app/551770) ·
  [GamesIndustry.biz](https://www.gamesindustry.biz/echo-developer-ultra-ultra-has-closed-down)
- **Ghostlock** (31 oct 2026, 5.99$). Arcadă 1-bit: fiecare rundă revine ca fantomă.
  [Steam](https://store.steampowered.com/app/4894000/Ghostlock)
- **SwipeEcho** (itch.io) și **Echo Shift** (GitHub, Python) — versiuni mici ale aceleiași idei.

**Ce a prins în 2025 (tiparul):**

- Co-op haios cu prietenii („friendslop"): Schedule I, R.E.P.O., PEAK.
- Solo dev, preț mic, clipuri virale: Megabonk (1M copii în 2 săptămâni),
  Ball x Pit, A Game About Digging A Hole (un om, sub o lună, 1M copii).
- Tipar: 10 secunde de amuzament, ieftin, arată bine în clip, rundă scurtă, update-uri dese.

**Lecția:** problema nu e ideea, ci execuția și primele 10 secunde. ECHO a avut
ideea și a pierdut la partea de joc. Noi atacăm tocmai partea de joc.

## 4. Numele

- Numele „Oglinda" e folosit deja de alt joc pe Steam (App 2328580, Handmade Dreams
  Studio, încă nelansat). [SteamDB](https://steamdb.info/app/2328580/config)
- **Decizie:** lăsăm numele „Oglinda" deocamdată, ca nume de lucru.
  Numele final se decide înainte de pagina de Steam, cu verificare de nume.

## 5. Decizii luate

| Tema | Decizia | Data |
|---|---|---|
| Platformă | Browser (HTML5 Canvas, JavaScript). Fără build, fără dependințe. | 25.12.2026 |
| Motor | Cod propriu, simplu. Se poate portă pe Steam mai târziu (Electron/Tauri). | 25.12.2026 |
| Grafică în joc | Vector desenat din cod, paletă strictă, multă „lumină și mișcare" (particule, urme, scuturări). Fără sprite-uri AI. | 25.12.2026 |
| Grafică de vânzare | Copertă, icon, imagini pentru magazin: generate cu AI, apoi curățate. | 25.12.2026 |
| Sunet | Nu sunete sintetizate „MS-DOS". Mostre reale, gratuite, cu licență clară, prelucrate. | 25.12.2026 |
| Sunet (făcut) | Mostre reale Sonniss #GameAudioGDC 2026 (licență liberă, fără credit). 18 efecte + o piesă de 49,5 s. WebAudio: variante, ecou, stereo, buton mut (M). | 26.12.2026 |
| Limbi | Română + engleză din primul prototip. Limba se alege singură după browser, se poate schimba din buton și se ține minte. | 25.12.2026 |
| Echipa | Eu (Buffy) construiesc tot codul; tu decizi și testezi. | 25.12.2026 |
| Acces folder | Folderul `mirror` era al lui root. L-am făcut al tău (`alinu`). | 25.12.2026 |
| Gazdă | Proiectul e în `/var/www/html/mirror`, adăugat în hub ca `oglinda.local`. | 25.12.2026 |
| Testare vizuală | Chromium din cache-ul Playwright, condus cu Playwright. Capturi în `assets/preview/`. | 25.12.2026 |
| Echilibru | Făcut mai greu după prima ta jucare (v0.2). Vezi secțiunea 6. | 25.12.2026 |
| Telefon | Cu degetele: joystick stânga, atinge/ține dreapta. Arena umple ecranul. | 25.12.2026 |
| Aspect ecran | Arena se întinde pe forma ecranului (v0.3): pe telefon și în fereastră mică umple tot ecranul; HUD-ul crește pe ecrane mici. | 26.12.2026 |
| Git | Repo local în `mirror`: `main` = prototipul final, `develop` = dezvoltare; urcat pe GitHub `Alinutzu/Oglinda` (privat) — `main` + `develop`. | 27.12.2026 |
| Pages / link public | Repo-ul e **public** (decizia ta, 27.12). GitHub Pages merge pe `main` / root: **https://alinutzu.github.io/Oglinda/** (HTTPS). `og:url` și `og:image` au adresa completă. | 27.12.2026 |
| Înainte de public (v0.8) | P1 + P2 din audit: pauză, rotire sigură, țintire tastatură, sunet la primul gest, favicon + Open Graph, phone: zone sigure, butoane 44 px, text 14 px, Space ținut, mișcare redusă. | 27.12.2026 |
| PvP asincron (v0.9) | Fantoma prietenului prin **link** (`#g=...`), fără server (alegerea ta dintre link / cod 6 litere + server). Runda ta (20 Hz) se comprimă în link: ~130 caractere pentru 3,5 s, sub ~1.200 pentru 45 s. Codul de 6 litere și Oglinda zilei rămân pentru când va fi server. | 27.12.2026 |
| Fantoma prietenului „cu ochi" (v0.10, A) | Ai zis că provocarea e prea ușoară: stai în spatele înregistrării și bați fără să primești nimic. Fantoma se întoarce spre tine (≤ 200), ridică sabia 0,45 s (semnal + sunet), apoi lovește spre locul unde erai. Atacurile din înregistrare cad în pauză (max ~1/s). Regulile neschimbate. | 27.12.2026 |
| Rivalul (v0.10, B) | Mod nou „Duel cu rivalul": adversar adevărat (nu înregistrare) care se învârte, intră la atac, se ferește, te prinde după ce lovești în gol; are același semnal de 0,45 s, refacere 3 s după ce îl lovești, e descoperit 0,36 s după ce lovește. Buton „Meniu" pe ecranul de final (acum sunt 3 moduri). | 27.12.2026 |
| Server pentru PvP live (decizie) | **Supabase Realtime** întâi (îl ai deja; fără server de întreținut; limite gratuite: 200 conexiuni, 100 mesaje/s, 2M/lună; proiectul gratuit se pune pe pauză după o săptămână fără activitate). **Oracle free tier** (Node + camere în memorie) doar dacă limitele devin strâmte. **Vercel: nu** pentru duel (conexiunea WebSocket se închide după 5 min pe planul gratuit; starea camerei nu se păstrează între instanțe). | 27.12.2026 |
| Direcția pe termen lung | Vezi secțiunea 17: capitole cu reguli sucite ale oglinzii → Oglinda zilei → fantoma care luptă pentru tine → PvP live; Steam după demo itch. | 27.12.2026 |
| Capitolul 1 (v0.11) | Buton „Capitolul 1 · ★ x/24” pe ecranul de start: 8 camere cu reguli sucite ale oglinzii (întârziere 5 s / 1,5 s, fără stâlpi, oglindă oglindită, un stâlp mare, doi stâlpi, examen cu rivalul), 3 stele pe cameră, salvare locală, „Camera următoare”. Fără meniu de hărți: stâlpii țin de cameră. | 27.12.2026 |
| Idei + poarta itch | Toate ideile noi se strâng în `IDEI.md`. Jocul merge pe itch.io (demo în browser) după ce: Capitolul 1 merge cap-coadă, 3–5 prieteni au jucat fără explicații, zero P1, telefon real, pagina gata. Nu așteptăm Capitolul 2, Oglinda zilei sau PvP; ele vin după reacțiile de pe itch. | 27.12.2026 |
| Update pe telefon (v0.12) | GitHub Pages ține HTML-ul în cache 10 minute (`max-age=600`), iar Safari de pe iPhone arată pagina veche și după aceea (tab păstrat în memorie). Am pus în `index.html` o verificare mică: cere `version.json` cu `cache: no-store` la pornire, la revenirea în tab (`visibilitychange`), la `pageshow` și la `focus`; dacă versiunea de pe server e alta, reîncarcă singur cu `?v=N` (URL nou = ocolește cache-ul). La fiecare versiune rulez `python3 tools/version.py N` (schimbă `APP_VERSION`, toate `?v=` și `version.json`) înainte de push. Fără service worker. | 27.12.2026 |

## 6. Cum se joacă (v0.2 — prototip 1.1)

- Arenă 2D de sus, trei stâlpi. Raza arenei: 260.
- **PC:** WASD sau săgeți + click în direcția cursorului (sau Space). Ține apăsat
  pentru lovituri repetate.
- **Telefon:** joystick în stânga pentru mișcare; atinge sau ține degetul în dreapta
  ca să țintești și să lovești.
- **Oglinda** repetă exact ce ai făcut cu 3 secunde înainte: mișcare și atac.
  În primele 3 secunde nu există; scrie pe ecran când se trezește.
- **Pauză (v0.7):** buton lângă cel de sunet, tasta P sau Esc. Runda se oprește
  singură când fereastra pierde focus sau fila e ascunsă. Sunetul se suspendă în
  pauză și revine exact de unde a rămas. Orice clic/atingere/tastă continuă runda.
- **Fără mouse (v0.7):** cu tastatura singură, țintirea urmează direcția în care
  mergi, iar lovitura se îndreaptă spre oglindă dacă e în raza apropiată.
- **4 puncte** de viață oglinda, **3** tu. **45 de secunde.** La timp expirat câștigă Oglinda.
- Lovitura ta face 1 punct. **După ce lovești oglinda, ea se reface 3 secunde**
  (exact cât întârzierea ei) și nu poate fi lovită. Inelul albastru arată cât mai are.
- **Nu o atinge.** Dacă oglinda te atinge, pierzi 1 punct. După ce ești lovit, ești
  protejat 1 secundă (clipești).
- Lovitura e „hit and run": peste 3 secunde oglinda repetă lovitura ta, în același loc
  și în aceeași direcție. Lovești, apoi ieși din propria lovitură.
- Se poate pierde în două feluri: te lovește oglinda (cu atacul tău sau atingând-o),
  sau se termină timpul.

**De ce te ține:** Oglinda e previzibilă. Vezi exact ce urmează, pentru că ai făcut tu.
Trebuie să-ți schimbi tiparul ca să nu te prindă. Iar dacă stai pe loc, propriul tău
traseu te ajunge din urmă.

**Ce s-a schimbat față de v0.1 (după ce ai zis că e prea ușor):**
- 3 → 4 lovituri pentru oglindă; 60 → 45 de secunde; reformare 2 → 3 secunde.
- Atingerea oglinzii te rănește (1 punct, cu 1s protecție după).
- Arena e puțin mai mică (285 → 260).

### 6b. Provocarea prietenului (v0.9–v0.10, fără server)

- La finalul oricărei runde (după 1 s jucată), butonul **„Trimite provocarea”** face
  un link cu runda ta comprimată și îl copiază; pe ecran apare link-ul (reluarea se ascunde
  cât timp e link-ul pe ecran).
- Prietenul deschide link-ul (`...#g=...`): în meniu apare „Ai primit o provocare” +
  „Înfruntă fantoma”; poate alege și „Joacă normal”.
- În duel, adversarul e fantoma lui: se mișcă exact pe unde a jucat el (interpolat,
  din 20 în 20 Hz), fără întârzierea de 3 s.
- **Ce s-a schimbat la v0.10 (A):** fantoma te vede. Când ești la ≤ 200 de unități se
  întoarce spre tine; când ești departe privește cum privea prietenul în înregistrare.
- Fiecare atac din înregistrare devine: **semnal 0,45 s** (sabia se retrage și se aprinde,
  un arc portocaliu arată zona lovită, un inel se strânge, sunet `swing@1.5`) → **lovitura**
  0,11 s spre locul unde erai când a început semnalul → **pauză 0,42 s**.
- Atacurile prietenului care cad în timpul semnalului sau al pauzei sunt sărite:
  ritmul maxim al fantomei e ~1 lovitură/s (0,98 s).
- Regulile rămân: tu 3 viață, fantoma 4, 45 s, refacere 3 s după ce o lovești,
  atingerea ei te rănește. Tu pornești de sus, fantoma din locul ei (jos).
- Când înregistrarea fantomei se termină, ea rămâne pe loc (poți câștiga lovind-o).
- Limite cunoscute: dacă prietenul n-a lovit deloc în runda lui, fantoma nu lovește
  niciodată; semnalul și lovitura folosesc aceeași rază ca ale tale (78) și același unghi
  (111,6°).
- La finalul duelului poți trimite la rândul tău o provocare (cu runda ta).
- Link rău/vechi e ignorat în liniște; jocul rămâne pe modul normal.
- Formatul codului: „O1” + număr eșantioane + primul punct (int16) + apoi pași
  int8 (x, y) + țintire 6 biți + atac 1 bit; comprimat deflate-raw dacă browserul
  știe, altfel base64 simplu.

### 6c. Rivalul (v0.10, modul „Duel cu rivalul")

- Butonul „Duel cu rivalul" e pe ecranul de start (lângă „Începe"); în meniul unei
  provocări e ascuns (rămân „Înfruntă fantoma" + „Joacă normal").
- Adversar adevărat, cu reacții (nu o înregistrare). Arată la fel ca oglinda (albastru),
  HUD „RIVALUL". Tu pornești jos (0, 80), el sus (0, -80).
- Ce face: se învârte în jurul tău la ~96, apropiindu-se dacă fugi; intră la atac când
  ești descoperit sau din proprie inițiativă; ridică sabia 0,45 s (același semnal ca la A);
  dacă te arunci la el, ridică sabia imediat; dacă stai prea mult aproape cu sabia spre el,
  se dă la o parte (reacție 0,18–0,44 s); după ce lovește e descoperit 0,36 s și se trage
  încet înapoi; după ce e lovit se reface 3 s (ca oglinda).
- Viteze: el 205, la atac 254, la fereastră 266; tu 225. Se ciocnește corect de pereți
  și de stâlpi.
- Regulile rămân: 3 viață tu, 4 el, 45 s, refacere 3 s, 1 s protecție, atingerea rănește.
- Constantele de echilibru stau la începutul lui `js/game.js` (`RIVAL_*`, `FOE_*`).
- Testat cu boturi: naiv (fuge la el și apasă) pierde 8/8 în ~5 s; bot perfect câștigă
  8/8 în 10–12 s; bot „omenesc" (reacție 0,22–0,36 s) câștigă 8–10 din 12, în ~20 s.
- Ecranul de final are acum și butonul „Meniu" (întoarcere la start, cu modurile rearanjate).

### 6d. Capitolul 1 (v0.11, butonul „Capitolul 1 · ★ 0/24")

- Buton nou pe ecranul de start: „Capitolul 1 · ★ x/24" (x = stelele luate). Ascuns
  când ai o provocare de la prieten.
- 8 camere care curg una după alta: „Camera următoare" (buton principal) sau Enter.
  Stelele se salvează în browser (`localStorage: oglinda_ch1`, 0–3 pe cameră); capitolul
  reia de la prima cameră nesalvată; după ce ai 8/8, reia de la camera 1.
- **Stele:** 1 = câștigi camera; 2 = câștigi fără să fii lovit; 3 = câștigi sub par
  (timpul camerei). Ecranul de final arată stelele (★★☆); la capitolul terminat, totalul
  („★ 24 / 24").
- **Camerele:**
  1. **Trezirea** — 3 s, 3 stâlpi, 3 viață, par 20 s.
  2. **Arena goală** — fără stâlpi, 3 s, 3 viață, par 20 s.
  3. **Mai târziu** — oglinda vine cu 5 s în urmă, 3 stâlpi, 3 viață, par 24 s.
  4. **Oglinda oglindită** — poziția și țintirea sunt inversate stânga-dreapta față de
     centru; 3 s, 3 stâlpi (simetrici, ca oglinda oglindită să nu intre în stâlpi),
     3 viață, par 22 s.
  5. **Fulger** — întârziere 1,5 s, 3 stâlpi, 3 viață, par 22 s.
  6. **Stâlpul** — un stâlp mare (r 40) sus la centru; 3 s, 3 viață, par 20 s.
  7. **Doi stâlpi** — doi stâlpi (r 28) la stânga și dreapta; 3 s, 4 viață, par 24 s.
  8. **Examen: rivalul** — rivalul AI (ca modul rival), 4 viață, 3 stâlpi, par 30 s;
     jucătorul pornește jos, ca la rival.
- La finalul capitolului: „Capitolul 1 — terminat" / „Gata primul capitol. Capitolul 2
  vine în curând." + totalul stelelor; plus „Încearcă din nou" (reia examenul) și „Meniu".
- Butonul de provocare (share) e ascuns în capitol (linkul nu ține camera).
- Tehnic: `PILLAR_LAYOUTS` (three, none, one, two), `CH1` (lista camerelor, cu `par`),
  `G.layout`, `G.roomIdx`, `G.mirrorMax`; istoricul de mișcare e mărit la 5 s (`HLEN`),
  pentru camera cu întârziere 5 s; `step()` citește camera curentă și poate oglindi
  poziția și țintirea; `drawReplay` desenează stâlpii camerei.
- Teste: `ch_check.js` (Node, C1–C13: camere, stele, salvare, oglindă oglindită,
  examen, bot care câștigă toate cele 7 camere cu oglindă în 7,6–12,1 s); Chromium:
  meniu, capitol, oglindă oglindită (jucător la +203 → oglinda la −202), câștig ★★★ +
  „Camera următoare", examen, capitol terminat, RO/EN, 844×390, 390×844, 360×640, zero
  erori. Toate testele vechi (A, B, margini, portret, provocare) trec.
- Par-urile sunt estimări (botul câștigă camerele în 7,6–12,1 s; par = ~2×); se reglează
  din `CH1` în `js/game.js` după ce le joci.

## 7. Cârligul („pe vino încoa")

- O propoziție: „Te bați cu tine de acum 3 secunde."
- Finalul fiecărei runde îți spune de ce ai pierdut.
- **Reluare scurtă la final (v0.5):** pe ecranul de final vezi ultimele 3,4 secunde
  din rundă, cu sunetele lor, apoi pulsează un inel pe momentul decisiv (roșu pe tine
  dacă te-a lovit, albastru pe oglindă dacă ai câștigat; la timp expirat clipește 0).
  Așa vezi că lovitura care te-a bătut e a ta, de acum 3 secunde.
- Mai târziu: fantoma unui prieten (cod scurt), „Oglinda zilei".

## 8. Grafica — direcție

**Stilul:** arenă întunecată, indigo aproape negru. Tu ești o figură mică, caldă,
galben-crem, cu o urmă de sabie strălucitoare. Oglinda e identică, dar rece,
albastru-argintiu, translucidă, cu ecouri palide. Foc cald vs. foc rece.
Referințe: Hyper Light Drifter (paletă), Ghostlock (simplitate), Sword & Sworcery (lumină).

**Ce a fost reparat la v0.2:**
- Flash-ul de la lovitură: înainte spăla tot ecranul. Acum se aprind doar marginile
  (gradient din centru), iar centrul rămâne curat.
- Lista de instrucțiuni: aliniată corect, cu romburi pe o coloană.

**Cavalerul (v0.6, după copertă):** figurile din joc sunt acum cavaleri văzuți de sus:
- **coif** rotund cu vizor în T și **creastă** (ca o coadă de cal) care se leagănă;
- **umeri** — două plăci rotunde, aurii (tu) / de gheață (oglinda);
- **bust** cu armură în degradeu și contur închis;
- **pelerină** cu două cozi, în degradeu, care flutură ușor; oglinda are pelerina mai
  lungă și două **panglici spectrale** în plus;
- **sabie curbă** cu mâner, gardă și lamă în degradu, cu muchie albă luminoasă; în
  timpul loviturii se lungește și rămâne semiluna de lovitură.
- Firul de aur: umbră, aură, contururi calde; oglinda: albastru-gheață, translucidă.
- Desenul e doar vizual: hitbox-urile, distanțele și timpii au rămas la fel.
- Aceleași figuri apar și în meniu și în reluarea de la final.

**Reparat la v0.3 (după ce ai zis că pe „mobile style" se vede mic):**
- Arena nu mai are formă fixă 16:10. Lumea se întinde pe forma ecranului: pe telefon
  sau într-o fereastră mică (`pointer: coarse`, lățime ≤ 900px sau înălțime ≤ 500px)
  arena umple tot ecranul, fără bare negre. Pe desktop rămâne cardul rotunjit.
- Pe telefon, HUD-ul (puncte, timp, texte, joystick) e desenat mai mare (până la 1,6×).
- În portret arena umple lățimea ecranului; meniul stă la mijloc; textul de indiciu se
  micșorează dacă nu încape.
- Desenul din arenă a rămas la fel. Ce se schimbase în v0.2: flash-ul doar pe margini.

**Mostre:** `assets/preview/` (desktop-menu, desktop-play, desktop-hit, desktop-hurt,
desktop-win, desktop-lose-replay, desktop-share-challenge, desktop-challenge-menu,
desktop-friend-play, desktop-friend-win, desktop-friend-telegraph, desktop-rival-telegraph,
desktop-rival-win, desktop-chapter-room1, desktop-chapter-room1-en, desktop-chapter-flip,
desktop-chapter-win, desktop-chapter-exam, desktop-chapter-done, mobile-landscape-menu,
mobile-landscape-play, mobile-landscape-lose, mobile-landscape-pause,
mobile-landscape-challenge-menu, mobile-landscape-share, mobile-landscape-rival,
mobile-landscape-chapter, mobile-landscape-chapter-win, mobile-portrait-menu,
mobile-portrait-play, mobile-portrait-chapter).

**Semnalul de lovitură (v0.10):** când fantoma prietenului sau rivalul ridică sabia, apare
un arc portocaliu pe zona în care va lovi (aceeași rază și unghi ca semiluna ta), un inel
care se strânge, iar lama se retrage și se aprinde. Se vede și în reluarea de la final.
Pe locul lor, `drawTelegraph` desenează semnalul, iar `drawFighter` primește „sabia ridicată".
Cu `prefers-reduced-motion` inelul nu pulsează.

## 9. Sunetul — făcut (v0.4)

**Sursa:** Sonniss #GameAudioGDC 2026 (https://gdc.sonniss.com/), 7,47 GB de mostre
profesionale, licență liberă pentru orice proiect, fără credit. Am luat doar 37 de
fișiere din arhivă (extragere pe bucăți, prin HTTP Range, fără să descarc tot).
Lista completă a surselor: `assets/audio/SURSE.md`.

**Ce se aude acum (18 efecte + muzică):**

| Moment | Sunet | Cum e făcut |
|---|---|---|
| Atacul tău | `swing` (4 variante) | lovitură grea de armă + tăietură metalică subțire |
| Atacul oglinzii | `swing` la ton 0,80 + filtru jos + ecou mult | aceeași mostră, rece și întunecată |
| Lovești oglinda | `hit` (3 variante) | metal + gheață spartă + magie + bas, toate suprapuse |
| Lovești scutul (se reface) | `shield` (2 variante) | metal înăbușit + țicnit de sticlă |
| Ești lovit | `hurt` (2 variante) | izbitură cu sub-bas + gheață + bas adânc |
| Oglinda se trezește | `wake` | val de energie magică + whoosh de cristale |
| Oglinda e iar vulnerabilă | `reform` | clopoțel magic scurt |
| Începe runda | `start` | tăietură de sabie + energie |
| Ultimele 10 secunde | `tick` | țicnit scurt, la fiecare secundă |
| Butoane / limbi | `ui` | țicnit de sticlă |
| Câștig / pierdere | `win` / `lose` | magie caldă + arpegiu / val întunecat + izbitură + gheață |
| Fundal | `music.mp3` | „magic, drone, tension, spellbound, evanescence" (Kopeikin), 49,5 s: crește tensiunea în timpul rundei și se stinge la final |

**Procesare:**
- `tools/build_audio.py` (Python + numpy + ffmpeg) taie, pune straturi, fade, normalizează.
  Efectele sunt WAV 16 biți / 44,1 kHz / mono (fără pierderi, fără întârziere).
  Muzica e MP3 128 kbps stereo. Total folder: 2,2 MB.
- În joc (`js/sound.js`, WebAudio): variantă aleatoare (nu se repetă aceeași), ton
  schimbat ±3%, ecou prin convoluție (2,4 s), stereo după poziția în arenă (stânga/dreapta),
  compresor ușor pe master ca să nu taie vârfurile.
- Muzica pornește la începutul rundei și se oprește lin la final; sunetul de final
  cântă peste ea.
- Buton de sunet în colțul din dreapta-sus (sub HUD), sau tasta **M**. Starea se ține
  minte (`localStorage: oglinda_sound`).

**Nu am putut asculta rezultatul** (eu nu am urechi). Mostrele sunt alese după
numele din bibliotecă, după forma semnalului (atac, coadă, benzi de frecvență) și
după niveluri. Trebuie ascultate de tine; volumele se reglează ușor din `LIB` în
`js/sound.js` și din `snd(...)` în `js/game.js`.

## 10. Limbi (așa cum e făcut acum)

- Textele stau într-un singur loc: `js/lang.js`, în `I18N`, câte un bloc pe limbă.
- Limba pornește din memoria browserului; dacă nu e nimic salvat, alege română
  când browserul e în română, altfel engleză.
- Butoanele RO / EN sunt pe ecranul de start și pe ecranul de final.
- Ca să adaugi o limbă nouă: copiezi un bloc și completezi cheile. Nimic altceva.
- Textele din joc (HUD, mesaje) trec toate prin `t("cheie")`. Zero text scris direct.

## 11. Gazda: hub.local — adăugat

- Site nginx: `oglinda.local` → `/var/www/html/mirror`
  (fișier: `/etc/nginx/sites-available/oglinda.local`, legat în `sites-enabled`).
- Port Tailscale: local `127.0.0.1:8810` → Tailscale `8460`
  (bloc în `/etc/nginx/sites-available/tailnet-ports` + `tailscale serve`).
- Intrare în `/var/www/html/hub/projects.json`: „Oglinda", grupa „personal".
- Link: `http://oglinda.local` sau `https://alinu-all-series.tail2979da.ts.net:8460/`.
- Verificat: răspunde 200 local și prin Tailscale.

## 12. Ce e construit

```
index.html        ecranele (start, final) + canvas + butonul de sunet
css/style.css     aspectul (adaptat și pentru telefon)
js/lang.js        textele în română și engleză
js/sound.js       sunetul: încărcare, variante, ecou, muzică, mut
js/game.js        jocul: simulare, desen, intrări, provocarea prietenului (cod în link)
assets/audio/     18 efecte WAV + music.mp3 + SURSE.md (surse și licență)
assets/           coperta, iconițele, imaginea de share + capturi în assets/preview/
  favicon.svg / favicon-32.png / favicon-64.png / apple-touch-icon.png
  og-image.jpg    1200×630, din copertă (link-ul pe Discord/Reddit/itch)
tools/build_audio.py  cum se fac sunetele din mostrele Sonniss
AUDIT.md          auditul complet v0.6 (27.12): probleme, dovezi, ordine de reparare
AUDIT-v0.10.md    auditul complet după A + B (27.12): verificări, boturi, probleme rămase
IDEI.md           ideile noi + poarta pentru itch.io (când punem demo-ul pe itch)
version.json      numărul versiunii curente (îl cere pagina ca să știe dacă e alta)
tools/version.py  schimbă versiunea în index.html (APP_VERSION + ?v=N) și version.json
.nojekyll         pentru GitHub Pages (fără procesare Jekyll)
```

- Prototipul 1.2 (v0.4) e gata: cu sunet. Fără grafică finală.
- `window.Oglinda` arată starea jocului, pentru teste.
- **Testat în Node (fără browser):** stai pe loc → pierzi prin atingere; fugi fără
  să ataci → pierzi la timp; ataci și te ferești → câștigi.
- **Testat în Chromium:** meniul, lovitura, ecranul de final, pe desktop (1280×800,
  română) și pe iPhone 12 (landscape 844×390 și portrait 390×844). Controalele de
  telefon au mers: joystick-ul a mișcat personajul, iar atingerea din dreapta a
  țintit și a lovit. Zero erori în consolă.
- **v0.3 testat:** ecran plin pe 844×390, 390×844, 1024×768 și 390×844 fără touch
  („mobile style" de browser); desktop 1280×800 neschimbat (card 1203×752).
  Atingerile merg și pe ecranul plin: joystick-ul mișcă (649 → 750), atingerea din
  dreapta țintește și lovește. Botul din Node trece în continuare (A, B, D).
- **v0.5 testat în Chromium (reluare):** la pierdere prin lovitură apar 204 cadre
  (3,4 s), se aud din nou sunetele din fereastră (wake, hurt×3), iar după reluare
  pulsează inelul roșu pe jucător; la câștig inelul e albastru pe oglindă; la timp
  expirat clipește 0. Pe telefon (844×390) reluarea are 260×163 px și încape cu tot
  cu butonul. Panoul se vede în capturi. Zero erori în consolă.
- **v0.6 testat vizual în Chromium:** cavalerul nou (coif cu creastă și vizor, umeri,
  bust, pelerină cu două cozi, sabie curbă) în arenă, în meniu și în reluare; oglinda
  are panglici spectrale. Capturi mărite (zoom 2×) arătate și pe desktop și pe telefon
  (844×390). Testele din Node (A–D) și cele de reluare trec în continuare; zero erori.
  Nu am jucat pe telefon adevărat.
- **v0.9 testat în Chromium (provocarea prietenului):** rundă câștigată → buton
  „Trimite provocarea” → link de 127–128 caractere (runda de 3,5 s; 214 bytes înainte
  de compresie) → deschis în pagină nouă: apare bannerul de provocare, butonul „Înfruntă
  fantoma” + „Joacă normal”; duelul pornește cu `mode: friend`, fără trezire, tu sus
  (y -40), fantoma jos (0, 40); la tick 116 fantoma era la (95, -71) față de (99, -71)
  înregistrat, a declanșat lovitura înregistrată (atkId 1, sunet `swing` în jurnal),
  atingerea ei mi-a luat 1 viață (3→2); la victorie titlul e „You win” / „You beat your
  friend's ghost.”, reluarea are 139 cadre, butonul de provocare reapare. Link stricat
  (`#g=...`) e ignorat: rămâne meniul normal. Pe telefon (844×390) meniul cu provocare
  și ecranul de final cu link încap (fundul cutiei 172 < 390). Zero erori; testele
  Node A–D trec în continuare.
- **v0.4 testat în Chromium (fără urechi):** toate cele 18 efecte + muzica (49,5 s)
  se decodează; contextul audio pornește la primul clic; muzica pornește la rundă și
  se oprește la final. Apelurile pornesc la momentele corecte: `start`, `swing`,
  `wake` (la 3 s), `swing` cu ton 0,8 (ecoul oglinzii), `hit`, `shield`, `hurt`,
  `tick` (ultimele 10 s), `win`, `lose`. Butonul mut și tasta M merg și se țin minte.
  Zero erori în consolă. Nu am auzit sunetele — de ascultat de tine.
- **v0.10 testat (A + B):**
  - Node: `ab_check.js` (A1–A4, B1–B5), `ab_edge.js` (stâlp, perete, rotire), testele vechi
    `oglinda_v2.js` — toate trec.
  - Boturi: naiv 0/8 (moare în ~5 s), perfect 8/8 (10–12 s), „omenesc" (reacție 0,22 /
    0,30 / 0,36 s): 10/12, 10/12, 8/12, în ~20 s.
  - Chromium: meniul cu „Duel cu rivalul", runda cu rivalul (semnalul prins la `wind`
    0,45), finalurile „Rivalul te-a bătut" / „Ai câștigat", reluarea cu 204 cadre (60 cu
    semnal), „Meniu" și rearanjarea butoanelor, share din runda cu rivalul (link 52 car.),
    provocarea cu fantoma cu ochi (semnal țintit exact spre jucător), telefon 844×390,
    portret 390×844 și 360×640 (finalul cu 3 butoane încape). Zero erori; zero cereri eșuate.
  - i18n: 48 chei RO = 48 EN, toate folosite. Capturile din `assets/preview/` refăcute.
  - Nu am auzit semnalul nou și nu am jucat rivalul cu mâna mea (vezi `AUDIT-v0.10.md`).
- **v0.11 testat (Capitolul 1):**
  - Node `ch_check.js` (C1–C13): camerele pornesc cu așezarea și viața lor, stâlpii
    opresc corect (trei / unul mare / doi), oglinda oglindită e inversată (poziție și
    țintire), întârzierile 5 s și 1,5 s, stelele 1/2/3, salvarea (maximul păstrat),
    camera următoare, examenul, capitolul terminat, meniul, engleza, oglinda
    oglindită rămâne în arenă 10 s de mers la întâmplare; botul câștigă toate cele 7
    camere cu oglindă (7,6–12,1 s, 0–2 lovituri luate).
  - Chromium: meniul („Capitolul 1 · ★ 0/24"), capitolul pornește în camera 1,
    oglinda oglindită (jucător +203 → oglinda −202, eroare 0), câștig ★★★ cu „Camera
    următoare" („Încearcă din nou" devine secundar), camera 2 pornită, examenul cu
    rivalul („RIVALUL", 4 viață), „Capitolul 1 — terminat" + „★ 24 / 24", „Meniu",
    engleza, meniul cu provocare ascunde capitolul (rămâne „Înfruntă fantoma" + „Joacă
    normal"). Pe 844×390, 390×844, 360×640 toate butoanele încap. Zero erori. Testele
    vechi de browser (`ab_browser`, `ab_portrait_end`, `ab_edge_browser`) trec.
  - Capturi noi în `assets/preview/` (desktop-chapter-*, mobile-landscape-chapter*,
    mobile-portrait-chapter).

## 13. Etape

1. [x] **Prototip 1**: arena, mișcare, atac, fantoma cu întârziere 3s,
       puncte, timp, ecran de start și de final, două limbi.
2. [x] **Test de jucabilitate 1**: ai jucat și ai zis că e prea ușor.
3. [x] **Echilibrare v0.2 + telefon + flash reparat + testat vizual.**
4. [x] **Test de jucabilitate 2**: ai jucat v0.2 — „gameplayul e bun". Gata cu echilibrul.
   Plus v0.3: arena umple ecranul pe telefon / fereastră mică, HUD mai mare.
5. [~] **Strălucire**:
   - [x] **Sunet** (v0.4): 18 efecte reale + muzică, ecou, stereo, buton mut.
   - [x] **Reluare la final** (v0.5): 3,4 s din rundă, cu sunete, inel pe momentul decisiv.
   - [x] **Cavalerul** mai aproape de copertă (v0.6): coif cu creastă, umeri, pelerină,
     sabie curbă; oglinda cu panglici spectrale.
  - [x] **Reparațiile P1** (v0.7): rotire fără ieșire din arenă, pauză, țintire cu
     tastatura, sunet încărcat la primul gest.
6. [x] **Audit complet** (27.12, v0.6): `AUDIT.md`. 4 probleme P1, 8 P2, 9 P3.
7. [x] **Reparații P1 + P2**: rotire/pauză/sunet la primul clic/țintire tastatura (v0.7);
       favicon + Open Graph, telefon (zone sigure, butoane 44 px, text 14 px), Space
       ținut, mișcare redusă (v0.8). Rămân opționale: zoom, joystick inversabil.
8. [~] **Modul zilnic / fantoma prietenului**: [x] fantoma prietenului prin link (v0.9);
       [ ] Oglinda zilei + cod 6 litere (cer server mic).
9. [~] **Test public**: GitHub Pages pornit — https://alinutzu.github.io/Oglinda/ →
       link trimis la prieteni. Urmează demo itch.io + clip.
10. [x] **A + B (v0.10)**: fantoma prietenului cu ochi (semnal + țintă spre tine) și
       rivalul AI; audit complet în `AUDIT-v0.10.md`.
11. [~] **Din viziune (secțiunea 17)**: [x] Capitolul 1 (v0.11, 8 camere cu reguli
       sucite + 3 stele + salvare + examen cu rivalul). Urmează: test cu prieteni →
       itch.io → Oglinda zilei (Supabase Realtime) → fantoma care luptă pentru tine →
       PvP live (C).
12. [ ] **itch.io**: demo în browser, după condițiile din `IDEI.md` secțiunea 4
       (Capitolul 1 gata, 3–5 prieteni au jucat, zero P1, telefon real, pagina gata).
       Înainte de itch nu adăugăm Capitolul 2, server, skinuri.
13. [ ] **Steam** (după demo itch și după ce jocul are capitole).

## 14. Idei păstrate pentru mai târziu

**Toate ideile noi (inclusiv cele din cercetare: „Curaj" / milimetric, „Oglinda ajută",
„Oglinda se sparge în două", „Doar atacul") stau acum în `IDEI.md`, cu cost și etapa
lor.** Aici rămâne lista scurtă:

- Oglinda zilei: o singură fantomă pentru toți, 24h, clasament (cere server).
- Fantoma prietenului: [x] prin link (v0.9); rămâne codul de 6 litere, cu server.
- Mai multe oglinzi deodată (întârzieri diferite: 2s, 4s, 6s).
- Parada: blochezi exact atacul care vine, pentru că știi când vine.
- Arme noi (fiecare armă se oglindește și în fantomă).
- Provocări: „câștigă fără să te miști", „câștigă în 10 secunde".
- Capitole cu reguli sucite ale oglinzii + 3 stele (din viziunea din secțiunea 17).
- Mod „nesfârșit": întârzierea scade de la 3 s spre 0,3 s.
- „Fantoma ta luptă pentru tine": prietenii se bat cu fantoma ta, tu vezi rezultatele.
- Dificultate la rival (Ușor / Normal / Greu) — vezi `AUDIT-v0.10.md` P2.1.

## 15. Întrebări deschise

- Cum se aud sunetele pe telefonul/PC-ul tău? Prea tare, prea încet, prea mult ecou?
  Muzica e prea tare sau prea slabă față de lovituri?
- Ce anume ți s-a părut schimbat la grafică față de v0.1? (ca să știu ce pun la loc)
- Cum se simte acum pe telefonul tău adevărat? (testat doar pe iPhone 12 emulat)
- Cât timp pe săptămână poți dedica?

## 16. Jurnal

- **25.12.2026** — Am pornit proiectul. Research făcut. Decizii: browser + Canvas,
  stil de grafică, concept v0.1. Fișier creat. Folderul de lucru trecut pe `alinu`.
  Am aflat că numele „Oglinda" e deja folosit de alt joc pe Steam. Am ales surse de sunet.
  Am studiat hub-ul (nginx + Tailscale + projects.json) și am făcut planul de adăugare.
- **25.12.2026** — Adăugat Oglinda în hub: `oglinda.local`, port 8810 → 8460,
  intrare în `projects.json`. Construit Prototipul 1, cu română și engleză din prima.
  Testat în Node: toate cele trei finaluri și schimbarea limbii funcționează.
  Sunetul rămâne pe pasul 3.
- **25.12.2026** — Tu ai jucat: concept bun, grafica place, dar prea ușor.
  Am găsit Chromium (Playwright) și am văzut jocul pe ecran. Am făcut v0.2:
  echilibru mai greu, atingerea oglinzii rănește, protecție 1s după lovitură,
  controale de telefon, layout pentru telefon, flash reparat, listă aliniată.
  Testat în Node și în Chromium (desktop + iPhone 12). Făcut capturi în `assets/preview/`.
- **26.12.2026** — Ai jucat v0.2: gameplay bun; pe „mobile style" se vedea mic.
  Am făcut v0.3: arena se adaptează la forma ecranului și umple tot ecranul pe
  telefon/fereastră mică, HUD mărit pe ecrane mici, indiciu care se micșorează la
  nevoie, meniu centrat în portret. Testat în Node (A, B, D) și în Chromium
  (desktop, 844×390, 390×844, 1024×768; touch pe ecran plin). Capturi refăcute.
  Următorul pas propus: sunetul.
- **26.12.2026** — Sunetul (v0.4). Research: Sonniss #GameAudioGDC 2026 (licență
  liberă, fără credit). Descărcat 37 de surse WAV din arhiva Sonniss prin extragere
  pe bucăți (HTTP Range pe arhiva de pe archive.org) — fără 7 GB. Instalat ffmpeg și
  numpy. Construit 18 efecte din straturi reale (metal, gheață, magie, bas) și o
  piesă de fundal de 49,5 s (Kopeikin, „spellbound / evanescence"). Scris
  `js/sound.js` (WebAudio: variante, ecou prin convoluție, stereo pe poziție,
  compresor, muzică, mut), buton de sunet + tasta M + texte RO/EN. Legat în
  `js/game.js` la toate evenimentele rundei. Testat în Chromium: decodare, apeluri
  corecte, mut, fără erori. Capturi refăcute. Sursele: `assets/audio/SURSE.md`.
  Sunetele trebuie ascultate și reglate după ureche.
- **26.12.2026** — Ai confirmat că sunetele se aud bine. Reluarea de la final (v0.5):
  se înregistrează fiecare cadru al rundei (ultimele 3,4 s) și sunetele din fereastră;
  la final, pe ecranul de final, un al doilea canvas redă reluarea (aceleași desene,
  mai mici), cu etichetă RO/EN, timpul rămas și un inel care marchează momentul decisiv.
  Reluarea pornește după 0,8 s, ține 3,4 s și se oprește pe ultimul cadru cu inelul
  pulsând. Sunetele reluării se aud la 80% din volum. Testat în Node (botul vechi
  trece) și în Chromium (3 finaluri, desktop + telefon 844×390, fără erori).
- **26.12.2026** — Cavalerul (v0.6). Am studiat coperta (cavaler auriu cu coif înalt,
  umăr rotund, pelerină în două cozi, sabie cu gardă; fantomă de gheață cu panglici).
  Rescris `drawFighter` din cod: coif cu vizor în T și creastă, umeri rotunzi, bust,
  pelerină cu două cozi în degradeu care flutură, sabie curbă desenată dintr-o spinare
  cu grosime variabilă, muchie luminoasă. Oglinda: culori de gheață, pelerină mai
  lungă și două panglici spectrale. Reluarea și meniul folosesc aceeași funcție.
  Capturi noi în `assets/preview/` (desktop + telefon, inclusiv zoom).
- **27.12.2026** — Audit complet (`AUDIT.md`): citit tot codul, rulat testele Node și
  verificări în Chromium (încărcare, telefon emulat, redimensionare în rundă, focus,
  tastatură, dimensiuni butoane). Găsite: 4 probleme P1 (rotirea ecranului scoate
  jucătorii din arenă — măsurat 695 vs raza 260; runda nu se oprește la `blur`;
  Space fără mouse lovește mereu dreapta; 2,2 MB de sunet se descarcă la deschidere),
  8 P2 (notch, butoane mici, text mic, mișcare redusă, zoom, joystick stânga, Space
  ținut, favicon + Open Graph) și 9 P3. Secțiune separată despre lansare/monetizare.
- **27.12.2026** — Provocarea prietenului (v0.9), fără server. La finalul rundei,
  „Trimite provocarea” comprimă runda (eșantioane la 20 Hz: poziție int8 delta, țintire
  6 biți, atac 1 bit; deflate-raw) și o pune în link (`#g=...`, 127 caractere pentru
  3,5 s). Prietenul deschide link-ul, vede bannerul de provocare și joacă împotriva
  fantomei: aceleași mișcări și lovituri, fără întârziere de 3 s; tu pornești sus.
  HUD „PRIETEN”, texte de final pentru modul prieten, indiciu propriu. Testat în
  Chromium (flux complet, link stricat, telefon 844×390, zero erori) + Node A–D.
  Capturi noi în `assets/preview/`. Cache-busting: `?v=9`. Verificat și pe link-ul
  live GitHub Pages: link generat de 109 caractere, copiat în clipboard („Link
  copied!”), deschis în pagină nouă → banner de provocare, duel cu fantoma care se
  mișcă și lovește (sunet `swing` în jurnal), zero erori, zero cereri eșuate.
- **27.12.2026** — Git + Pages: repo-ul `Alinutzu/Oglinda` a fost urcat (`main` +
  `develop`). Pages a refuzat pe privat (plan gratuit); prima dată ai zis să rămână
  privat, apoi ai zis să fie public. Acum e **public**, Pages pornește pe `main` /
  root: **https://alinutzu.github.io/Oglinda/**. `og:url`, `og:image` și `twitter:*`
  au adresa completă. Verificat pe link-ul live (Chromium, desktop + telefon emulat):
  zero erori, zero cereri eșuate, 0 cereri audio înainte de Start, după Start toate
  18 efecte + muzica (ready), pauza oprește ceasul (0.000 s în 500 ms), butonul de
  pauză 44×44. Fișierele pagina/css/js/wav/favicon/og răspund 200.
- **27.12.2026** — Reparațiile P2 (v0.8), versiunea de dinainte de public:
  favicon (SVG + PNG 32/64 + apple-touch-icon), imagine Open Graph 1200×630 din
  copertă + etichete og/twitter; pe telefon: HUD ferit de notch (zone sigure citite
  din CSS), butoane 44×44 (RO/EN 46×44, sunet, pauză), text meniu 14 px; Space ținut
  apăsat = lovituri repetate (ca click-ul); `prefers-reduced-motion` oprește
  scuturarea, flash-ul, legănatul și pulsurile; aria-label pe canvas tradus.
  Verificat în Chromium (zero erori; măsurători în AUDIT.md), testele Node, de reluare
  și de pauză trec. Capturile din `assets/preview/` refăcute. Git: `main` (v0.7) +
  `develop` (v0.8), apoi `develop` contopit în `main`. `.nojekyll` adăugat pentru
  GitHub Pages. De făcut după ce se știe link-ul: adresa completă la `og:image`.
- **27.12.2026** — Reparațiile P1 (v0.7), toate 4:
  1. **Rotire/redimensionare:** `shiftWorld` mută jucătorul, istoricul de 3 s, cadrele,
     reluarea, urmele, particulele și atingerile cu diferența de centru. Testat:
     poziția față de centru rămâne identică la rotire dus-întors.
  2. **Pauză:** buton lângă sunet, P/Esc, pauză automată la `blur`/filă ascunsă,
     overlay în arenă, sunetul se suspendă și revine. Testat: ceasul stă pe loc,
     reluarea nu declanșează atac.
  3. **Țintire cu tastatura:** fără mouse, țintirea urmează deplasarea; la atac se
     îndreaptă spre oglindă dacă e în rază + 30. Testat în Chromium.
  4. **Sunet la primul gest:** la deschidere se descarcă doar codul (71 KB, 0 audio);
     după primul clic se încarcă cele 18 efecte + muzica. Testat.
  Rulate din nou: testele Node (A, B, D trec), testele de reluare (trec, zero erori).
  Versiunea în cache-busting: toate fișierele `?v=7`. Captura nouă:
  `assets/preview/mobile-landscape-pause.png`.
- **27.12.2026** — Tu ai jucat provocarea cu prietenul: „nu e cine știe ce, dar nu că e
  făcută prost — e prea intuitivă: nu-ți copiază mișcările, poți sta în spatele
  înregistrării și o bați". Discuție fără modificări: fantoma nu are ochi, lovitura intră
  instant, deci singura apărare e să nu fii acolo. Opțiuni: A (fantoma cu ochi),
  B (adversar adevărat), C (PvP live cu server). Ai ales A + B acum și C mai târziu
  (Supabase Realtime întâi, Oracle free tier dacă strâng limitele; Vercel nu pentru duel).
- **27.12.2026** — Viziunea pe termen lung (spusă la cererea ta, fără cod): vezi
  secțiunea 17.
- **27.12.2026** — A + B (v0.10), cu audit complet (`AUDIT-v0.10.md`).
  **A:** fantoma prietenului se întoarce spre tine (≤ 200), ridică sabia 0,45 s (arc
  portocaliu pe zona lovită, inel care se strânge, lamă retrasă, sunet `swing@1.5`),
  lovește spre locul unde erai, apoi pauză 0,42 s. Atacurile din înregistrare care cad
  în semnal/pauză sunt sărite (max ~1/s). Fără „spate sigur".
  **B:** mod nou „Duel cu rivalul": AI cu stări (orbită, apropiere, semnal, lovitură,
  descoperit, fereastră), 205/254/266 viteză, refacere 3 s ca oglinda, se ciocnește de
  pereți și stâlpi. Buton „Meniu" pe ecranul de final; după provocare butonul rivalului
  e ascuns. Texte RO + EN noi; `?v=10`.
  Echilibrare: prima variantă (rival fără refacere, fără „aruncare" la apropiere) era
  luată la bătaie în 1,8 s de un bot naiv (4 lovituri); am adăugat refacerea de 3 s,
  „vTo" (ridică sabia când te arunci la el), fereastra 0,18–0,44 s, iar semnalul a
  crescut de la 0,34 s la 0,45 s după ce botul „omenesc" cu reacție 0,30 s câștiga doar
  1 din 12. Acum: naiv 0/8, perfect 8/8 (10–12 s), omenesc 10/12 (0,22 s), 10/12 (0,30 s),
  8/12 (0,36 s) — în ~20 s.
  Verificat: Node (A, B, margini: stâlp, perete, rotire), Chromium (fluxuri, telefon
  844×390, portret 390×844 și 360×640, zero erori), i18n (48 = 48), capturi refăcute.
  Rămâne: jucat de oameni, dificultate la rival, mutat testele în `tools/tests/`.
- **27.12.2026** — Verificat live pe GitHub Pages (după contopirea în `main`): pagina
  încarcă `?v=10`, butonul „Duel cu rivalul", runda cu rivalul pornește, semnalul apare
  (`wind` 0,45, distanță 71), jucătorul nemișcat e lovit (3→2 viață), zero erori, zero
  cereri eșuate.
- **27.12.2026** — Tu ai testat A + B: „merg bine, destul de easy". Discuție despre
  hărți: am zis nu încă (nu ating hook-ul, costă la rival și la linkul de provocare).
  Ai cerut să caut idei online și să spun ce aș face eu. Research: genul „te bați cu
  tine" e aglomerat (PARADOX, PAST TENSE, Echo Loop, Ghost Loop, ECHOES — toate cu
  bile, nu duel); arcadele țin cel mai bine, „fighting" cel mai slab; zilnic + clasament
  între prieteni readuc lumea; „aproape m-a atins" și combo apar la cele care merg.
  Am zis: capitole cu camere care curg, 3 stele, Oglinda oglindită, „Curaj", apoi
  Oglinda zilei, apoi fantoma care luptă pentru tine; nu PvP live, nu hărți separate
  în meniu. Toate ideile + poarta pentru itch.io sunt în `IDEI.md`.
- **27.12.2026** — Capitolul 1 (v0.11). Buton „Capitolul 1 · ★ x/24" pe start, 8 camere
  (Trezirea, Arena goală, Mai târziu, Oglinda oglindită, Fulger, Stâlpul, Doi stâlpi,
  Examen: rivalul), 3 stele pe cameră (câștig, fără lovitură, sub par), salvare în
  `localStorage: oglinda_ch1`, „Camera următoare" / Enter, ecran „Capitolul 1 — terminat"
  cu totalul stelelor. Așezări noi de stâlpi (`PILLAR_LAYOUTS`) folosite doar în camere;
  oglinda oglindită întoarce poziția și țintirea față de centru; istoric mărit la 5 s.
  Teste Node noi (`ch_check.js`, C1–C13) + bot care câștigă toate camerele cu oglindă
  (7,6–12,1 s); Chromium (desktop + 844×390 + 390×844 + 360×640, zero erori); testele
  vechi trec. Capturi noi în `assets/preview/`. `?v=11`.
- **27.12.2026** — Verificat live pe GitHub Pages (după contopirea în `main`): pagina
  încarcă `?v=11`, butonul „Capitolul 1 · ★ 0/24", camera 1 pornește (`layout three`,
  3 viață), câștig cu ★★★ → „Camera următoare" duce în camera 2 (`layout none`),
  în camera 4 oglinda oglindită e la −202 față de centru când jucătorul e la +203
  (eroare 0), stelele se salvează (`[3,0,…]`). Zero erori, zero cereri eșuate.
- **27.12.2026** — Update pe telefon (v0.12). Pe iPhone-ul tău rămânea versiunea de
  dinainte de Capitolul 1: GitHub Pages trimite HTML-ul cu `cache-control: max-age=600`,
  iar Safari păstrează pagina în tab / memorie. Am adăugat în `index.html` verificarea
  de versiune (`version.json` cu `no-store`, la pornire + la revenire în tab + `pageshow`
  + `focus`), care reîncarcă cu `?v=N` (păstrează restul parametrilor și `#g=`).
  `tools/version.py N` schimbă totul dintr-o comandă; `?v=12`. Testat în Chromium:
  versiune egală → fără reîncărcare; server cu versiune nouă → reîncarcă o dată cu
  `?v=99` și se oprește; la revenire în tab → reîncarcă; `?utm=...#g=...` păstrate;
  fără `version.json` → jocul merge. Zero erori. Pe iPhone-ul tău, prima trecere la
  v0.12 cere o singură deschidere cu `?v=12` în link (pagina veche nu are verificarea);
  de la v0.12 înainte se actualizează singură.

## 17. Viziunea pe termen lung (27.12.2026, spusă la cererea ta)

Ideea centrală: „Te bați cu tine, cu 3 secunde în urmă." Tot ce adăugăm trebuie să
servească ideea asta.

**Stadiile, în ordine:**
1. Duel single-player complet — făcut acum (A + B).
2. „Oglinda" ca joc: capitole scurte, fiecare cu o regulă sucită a oglinzii (întârziere
   1,5 s / 5 s, fără stâlpi, doar atacul, se sparge în două, un șef care nu te mai
   copiază), 25–30 de camere, 3 stele fiecare (termini, termini fără să fii lovit,
   termini repede) + salvare locală + 3–4 propoziții de poveste între capitole.
   **Capitolul 1 e făcut (v0.11, 8 camere; vezi 6d).**
3. „Oglinda zilei": aceeași oglindă pentru toți, o încercare pe zi, timp/viață comparate,
   cartonaș de partajat (Supabase Realtime; fără server de întreținut).
4. „Fantoma ta luptă pentru tine": prietenii se bat cu fantoma ta, tu vezi câte dueluri
   a câștigat cât ai lipsit. Aici intră natural și C (duel live când sunteți amândoi online).
5. Steam: întâi demo pe itch, apoi pagină Steam, demo, lansare ieftină.

**Hook-uri noi, după impact față de cost:** fantoma care luptă pentru tine; Oglinda
zilei; capitolele cu reguli sucite; mod „nesfârșit" (întârzierea scade de la 3 s spre
0,3 s); skinuri, teme de arenă, poveste; instalare pe telefon (PWA) și partajare.

**Tehnic:** rămânem pe vanilla; simularea merge deja pe pași ficși de 60 Hz — baza pentru
reluări, fantome, oglinda zilnică, duel live corect și validare pe server. Serverul doar
când există jucători; jocul de bază merge și offline.

**Riscuri de evitat:** PvP live ca mod principal înainte să fie lume (lobby gol);
complexitate care strică lizibilitatea luptei; dependența de server pentru jocul de bază.
