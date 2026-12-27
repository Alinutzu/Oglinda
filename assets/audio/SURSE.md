# Sunete — surse și licență

Toate sunetele din acest folder sunt făcute din mostre reale din
**Sonniss #GameAudioGDC 2026** (https://gdc.sonniss.com/), descărcate pe 26.12.2026
din arhiva oficială (https://archive.org/details/sonniss-gdc-2020-game-audio-bundle).

Licența Sonniss #GameAudioGDC: gratuite pentru orice proiect, comercial, fără credit,
fără limită de timp. Nu se pot revinde ca atare și nu pot fi folosite pentru antrenarea
AI. Detalii: https://sonniss.com/gdc-bundle-license/

## Biblioteci folosite

| Bibliotecă (autor) | Fișier sursă | Sunet final |
|---|---|---|
| David Dumais Audio — Melee Weapons 2 | SWSH_SWING IMPACTS Quick Heavy Weapon Swing To Thud Impact Var 01 | swing_1..3 |
| David Dumais Audio — Melee Weapons 2 | METLFric_SWING SCRAPE Swift Melee Weapon Swing With A Long Blade 14 | swing_4 |
| David Dumais Audio — Melee Weapons 2 | METLImpt_METAL SWING HIT ... Resonant Tail 01 | hit_1..3, shield_1..2 |
| 344 Audio — Historical Weapons Vol. 2 | WEAPSwrd_Sword Slide Cuts, Metallic, Impact CM4 2 | swing_1, swing_3, swing_4 |
| 344 Audio — Elemental Palette Des. Vol. 1 | WINDDsgn_Wind, Rush, Whoosh, Long x5 01 | swing_2 |
| Alexander Kopeikin — 100 kHz Designed Ice | ice, block of ice crushed, heavy-015 / ice, crack, ice block snapping-001 / ice, surface cracking, fissure, fast, hard-003 | hit_2, hurt_1, hurt_2, shield_2, lose |
| Epic Stock Media — Tower Defense Game | ICEBrk_Skill Freeze Whoosh Break Impact Layered Movement Shatter 03 | hit_3, wake |
| Epic Stock Media — Tower Defense Game | DSGNStngr_Action Deploy Units Sword Slice Special Move Layered Swish 04 | start |
| Epic Stock Media — Elemental Mutation Whooshes | GLASMvmt_Whoosh Glass Crystal Fragments Sharp Shards Dry 05 | hit_2, wake |
| Epic Stock Media — Fantasy Game 2 | MAGAngl_Magic Light Spell Enchantment ... Tonal Bright 03 | hit_1, reform, win |
| Cinematic Sound Design — Colossal Impacts | Impact Cut Sweep | hurt_1, hurt_2, lose |
| Cinematic Sound Design — UI / Interface | Interface Accept Glassy Snap, Interface Percussion Snap | ui, tick, shield_1 |
| Cinematic Sound Design — UI Interaction | Ting Coins | reform, win |
| Cinematic Sound Design — Hybrid UI | Game Entry Happy Short | win |
| Cinematic Sound Design — User Interface | Button Arp Twinkle | win |
| Cinematic Sound Design — UI Feedback | Interface Deny Low Fat Dark | lose |
| Alexander Kopeikin — Emotion and Magic | magic, energy flow, astonishment-001 / magic, action gesture, evil presence, onslaught-004 / magic, drone, tension, spellbound, evanescence-002 | wake, start, lose, music |
| 344 Audio — Bass Drops & Downers Vol. 1 | DSGNBass_Bass Drop & Downer Fast 16 | hit_1..3, hurt_1..2, lose |

## Cum se fac

`tools/build_audio.py` (Python + numpy + ffmpeg) taie bucățile, pune straturi
(metal + gheață + bas + magie), aplică fade, normalizează și scrie:
- efecte: WAV 16 biți, 44,1 kHz, mono (fără pierderi, fără întârziere la decodare);
- muzică: MP3 128 kbps stereo, 49,5 s (piesa „spellbound / evanescence", tăiată și
  cu fade la început și la final).

Peste asta, în joc (`js/sound.js`), WebAudio mai adaugă: variantă aleatoare (nu se
repetă aceeași), ton ușor schimbat (±3%), ecou prin convoluție (2,4 s), stereo după
poziția în arenă și un compresor ușor pe master.

## Reglaje de finețe

Volumul fiecărui sunet e în `LIB` din `js/sound.js` (câmpul `gain`), iar ecoul per
sunet în apelurile `snd(...)` din `js/game.js`.
