# OGLINDA — idei și când punem jocul pe itch

> Actualizat: 27 decembrie 2026.
> Aici strângem tot ce nu intră acum în joc. Regula: o idee nouă nu ajunge în cod până
> nu trece de „poarta" de la secțiunea 4.

## 1. Ca să nu umflăm jocul

- **Un singur scop până pe itch:** un demo scurt, frumos, care se joacă în browser.
- **O idee nouă se scrie aici, nu în cod.** Dacă e bună, intră la etapa potrivită.
- **O etapă e gata doar când trece lista ei.** Nu sărim la capitolul 2 până nu e gata
  și publicat primul.
- **Etapele:** M1 Capitolul 1 (făcut acum) → M2 reparații + test cu prieteni →
  M3 itch.io (demo) → M4 după reacții: Oglinda zilei sau Capitolul 2.

## 2. Idei (ale noastre + găsite online)

| # | Idee | Ce face | De ce ar merge | Cost | Când |
|---|---|---|---|---|---|
| 1 | **Oglinda oglindită** | Oglinda se mișcă stânga-dreapta invers. | Te încurcă tiparul; e nouă față de restul jocului. | mic | **făcută** (cam. 4) |
| 2 | **Oglinda rapidă / târzie** | Întârzierea e 1,5 s sau 5 s în loc de 3 s. | Aceeași regulă, tensiune diferită. | mic | **făcută** (cam. 3, 5) |
| 3 | **Așezări noi de stâlpi** | Un stâlp mare, doi stâlpi, niciun stâlp. | Aceeași arenă pare alta; refolosește codul. | mic | **făcută** (cam. 2, 6, 7) |
| 4 | **Curaj (milimetric)** | Treci foarte aproape de sabia care te-ar fi lovit → bonus. | Jocurile care merg online (PARADOX, ECHOES, Ghost Loop) au „near miss" și combo. Dă satisfacție jucătorului bun. | mic-mediu | Capitolul 2 sau stea bonus |
| 5 | **Oglinda ajută** | O cameră în care fantoma ta trebuie păstrată în viață (deschide o ușă, ține o placă). | Jocurile cu ecouri fac din cooperarea cu tine însuți cel mai bun moment (Ghost Loop, Echo). | mare | Capitolul 2-3 |
| 6 | **Oglinda se sparge în două** | Copia se împarte în două jumătăți din traseul tău. | Haos controlat; pare „boss". | mediu | Capitolul 2 |
| 7 | **Doar atacul** | Oglinda nu copiază mișcarea, doar loviturile tale. | Cu totul alt joc, cu aceleași reguli. | mediu | Capitolul 2 |
| 8 | **Mod nesfârșit** | Întârzierea scade de la 3 s spre 0,3 s. | Un singur mod fără sfârșit, cu scor. Bun pentru „încă o dată". | mic | după itch |
| 9 | **Combo / scor** | Lovituri consecutive, „aproape" și timp = scor. | Dă un număr de urmărit și un clasament. | mediu | după itch |
| 10 | **Oglinda zilei** | Aceeași regulă și același traseu pentru toți, o încercare pe zi, timpul pe clasament. | Aduce lumea înapoi zilnic; e cel mai bun motor de revenire. Nevoie de server (Supabase). | mare | M4 |
| 11 | **Fantoma ta luptă pentru tine** | Prietenii se bat cu fantoma ta; vezi câte dueluri a câștigat. | Fiecare rundă bună devine conținut; întoarce timpul petrecut în avantaj. | mare | M4/M5 |
| 12 | **Duel live (C)** | Doi jucători în aceeași arenă, acum. | Bun când există deja lume; altfel lobby gol. | mare | după ce există jucători |
| 13 | **Skinuri / teme** | Culori, pelerine, teme de arenă. | Frumos, dar nu ține jocul singur. | mediu | după itch |
| 14 | **Instalare pe telefon (PWA)** | „Adaugă pe ecranul principal", merge offline. | Comod, fără magazine. | mic-mediu | după itch |

## 3. Ce am aflat din cercetare (27.12.2026)

- **Genul „te bați cu tine" e aglomerat.** În decembrie 2026 au apărut mai multe jocuri
  cu fantomele trecutului tău: [PARADOX](https://nightdeskstudio.itch.io/paradox),
  [PAST TENSE](https://itch.io/t/7673685/past-tense-every-6-seconds-time-loops-and-your-past-selves-become-your-weapon),
  [Echo Loop](https://store.steampowered.com/app/4457510/Echo_Loop),
  [Ghost Loop](https://seye7717.itch.io/ghost-loop),
  [ECHOES](https://arelvox.itch.io/echoes). Toate sunt cu cules de bile, nu duel cu sabie.
  Al nostru e diferit prin: duel, 3 vieți (nu moarte la atingere), fantoma prietenului cu ochi.
- **Ce ține jucătorii:** jocurile arcade stau cel mai bine, iar „fighting" cel mai slab —
  o rundă cu o singură lovitură e greu de readus. [sursa](https://wefav.com/notes/browser-game-player-data)
- **Ce readuce lumea:** provocarea zilnică egală pentru toți + clasament între prieteni
  cunoscuți. [sursa](https://www.bountyboard.gg/blog/best-browser-games-with-leaderboards)
- **Tipar care apare la aproape toate jocurile care merg:** „aproape m-a atins" (graze),
  combo, camere care curg una după alta fără întoarcere în meniu.

## 4. Poarta pentru itch.io — când punem jocul pe itch

**Nu așteptăm Capitolul 2, Oglinda zilei sau duelul live.** Astea vin după.

Punem jocul pe itch (ca demo gratuit în browser, „Play in browser") când toate sunt bifate:

- [ ] **Capitolul 1 merge cap-coadă:** 8 camere, stele salvate, „Camera următoare",
      ecran de final. Plus cele 3 moduri vechi: oglinda, rivalul, provocarea prietenului.
- [ ] **3-5 prieteni au jucat fără explicații** și au înțeles în primul minut ce fac.
      (Ideal și pe telefonul lor.)
- [ ] **Zero bug-uri P1**; ce rămâne P2 e scris în audit, nu ascuns.
- [ ] **Testat pe un telefon adevărat** (portret + orizontal), sunet ascultat cu urechile,
      RO + EN verificate.
- [ ] **Pagina de itch e gata:** titlu, o propoziție-hook, 4-5 capturi, un clip de 10 s,
      arhiva html5 urcată, buton „Play in browser", categorie „Action" + eticheta „Pixel"? nu: „2D", „Arena".
- [ ] **Prima impresie: în 10 secunde de la deschidere ești în arenă și dai prima lovitură.**

După ce e live pe itch: strângem reacții 1-2 săptămâni. Apoi alegem din `IDEI.md` ce
cer oamenii (cel mai probabil Oglinda zilei sau Capitolul 2), nu ce ne place nouă.

**De ce exact atunci:** un demo scurt și curat pe itch aduce jucători reali și feedback.
Dacă mai adăugăm conținut înainte, întârziem feedback-ul și riscăm să umflăm jocul
fără să știm dacă bucla ține.

## 5. Lista „nu încă" (până la itch)

- Capitolul 2, 3 (oricâte).
- Oglinda zilei, clasamente, conturi, server.
- Duel live (C).
- Mai multe hărți ca buton separat în meniu.
- Skinuri, teme, poveste lungă.
- Instalare pe telefon (PWA), Steam.
