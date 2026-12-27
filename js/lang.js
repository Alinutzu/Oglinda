/* Oglinda — texte în mai multe limbi.
   Ca să adaugi o limbă: copiază un bloc din I18N și pune cheile lipsă. */

const I18N = {
  ro: {
    page_title: "Oglinda — duelul cu tine",
    tagline: "Te bați cu tine de acum 3 secunde.",
    howto_move: "Mișcare: W A S D sau săgeți",
    howto_attack: "Atac: click în direcția cursorului (sau Space). Ține apăsat pentru lovituri repetate.",
    howto_touch: "Mișcare: joystick în stânga. Atac: atinge sau ține degetul în dreapta.",
    howto_goal: "4 lovituri. 45 de secunde. Dacă timpul trece, câștigă Oglinda.",
    howto_contact: "Nu atinge oglinda: te rănește.",
    rotate_hint: "Pentru control mai comod, ține telefonul orizontal.",
    start: "Începe",
    retry: "Încearcă din nou",
    win_title: "Ai câștigat",
    win_sub: "Ți-ai învins propriul tipar.",
    lose_title: "Oglinda te-a bătut",
    lose_title_friend: "Fantoma te-a bătut",
    lose_hp_sub: "Te-a lovit cu propriul tău atac.",
    lose_time_sub: "Timpul s-a scurs. Oglinda a câștigat.",
    hint_friend: "Fantoma ridică sabia înainte să lovească. Ferește-te, apoi lovește.",
    start_rival: "Duel cu rivalul",
    rival: "RIVALUL",
    hint_rival: "Rivalul ridică sabia înainte să lovească. Ferește-te, apoi lovește cât e descoperit.",
    win_sub_rival: "L-ai învins pe rival.",
    lose_title_rival: "Rivalul te-a bătut",
    lose_hp_sub_rival: "Rivalul te-a lovit.",
    lose_time_sub_rival: "Timpul s-a scurs. Rivalul a câștigat.",
    menu: "Meniu",
    chapter1: "Capitolul 1",
    next_room: "Camera următoare",
    ch_done_title: "Capitolul 1 — terminat",
    ch_done_sub: "Gata primul capitol. Capitolul 2 vine în curând.",
    ch1_r1_name: "Trezirea",
    ch1_r1_hint: "Oglinda copiază ce ai făcut cu 3 secunde înainte. Lovește și ieși din lovitura ta.",
    ch1_r2_name: "Arena goală",
    ch1_r2_hint: "Fără stâlpi. Schimbă direcția: nu te ascunde după nimic.",
    ch1_r3_name: "Mai târziu",
    ch1_r3_hint: "Oglinda vine cu 5 secunde în urmă. Ține minte ce ai făcut.",
    ch1_r4_name: "Oglinda oglindită",
    ch1_r4_hint: "Se mișcă pe dos: stânga e dreapta. Păcălește-o.",
    ch1_r5_name: "Fulger",
    ch1_r5_hint: "Oglinda vine după doar 1,5 secunde. Mișcă-te mereu.",
    ch1_r6_name: "Stâlpul",
    ch1_r6_hint: "Un stâlp mare în față. Folosește-l ca scut.",
    ch1_r7_name: "Doi stâlpi",
    ch1_r7_hint: "Doi stâlpi în cale. Alege-ți partea.",
    ch1_r8_name: "Examen: rivalul",
    ch1_r8_hint: "Rivalul ridică sabia înainte să lovească. Ferește-te, apoi lovește cât e descoperit.",
    you: "TU",
    mirror: "OGLINDA",
    waking: "Oglinda se trezește...",
    hint: "Lovește, ieși din propria lovitură și nu atinge oglinda.",
    sound_on: "Oprește sunetul (M)",
    sound_off: "Pornește sunetul (M)",
    pause_title: "Pauză",
    pause_hint: "Apasă oriunde sau P ca să continui.",
    pause_on: "Pauză (P)",
    pause_off: "Continuă (P)",
    replay: "Reluare",
    aria_arena: "Arena jocului",
    aria_replay: "Reluarea finalului",
    challenge_in: "Ai primit o provocare: înfruntă fantoma prietenului.",
    start_challenge: "Înfruntă fantoma",
    play_normal: "Joacă normal",
    friend: "PRIETEN",
    win_sub_friend: "Ai învins fantoma prietenului.",
    lose_hp_sub_friend: "Te-a lovit fantoma prietenului.",
    lose_time_sub_friend: "Timpul s-a scurs. Fantoma prietenului a câștigat.",
    send_challenge: "Trimite provocarea",
    share_copied: "Link copiat! Trimite-l prietenului.",
    share_manual: "Copiază link-ul de mai jos și trimite-l prietenului."
  },
  en: {
    page_title: "Oglinda — duel with yourself",
    tagline: "You fight yourself from 3 seconds ago.",
    howto_move: "Move: W A S D or arrow keys",
    howto_attack: "Attack: click toward the cursor (or Space). Hold to strike repeatedly.",
    howto_touch: "Move: joystick on the left. Attack: tap or hold on the right.",
    howto_goal: "4 hits. 45 seconds. If time runs out, the Mirror wins.",
    howto_contact: "Do not touch the Mirror: it hurts you.",
    rotate_hint: "For easier controls, turn your phone sideways.",
    start: "Start",
    retry: "Try again",
    win_title: "You win",
    win_sub: "You beat your own pattern.",
    lose_title: "The Mirror beat you",
    lose_title_friend: "The ghost beat you",
    lose_hp_sub: "It hit you with your own attack.",
    lose_time_sub: "Time ran out. The Mirror wins.",
    hint_friend: "The ghost raises its sword before it strikes. Dodge, then strike.",
    start_rival: "Duel the rival",
    rival: "RIVAL",
    hint_rival: "The rival raises its sword before it strikes. Dodge, then strike while it is open.",
    win_sub_rival: "You beat the rival.",
    lose_title_rival: "The rival beat you",
    lose_hp_sub_rival: "The rival hit you.",
    lose_time_sub_rival: "Time ran out. The rival wins.",
    menu: "Menu",
    chapter1: "Chapter 1",
    next_room: "Next room",
    ch_done_title: "Chapter 1 — complete",
    ch_done_sub: "The first chapter is done. Chapter 2 is coming soon.",
    ch1_r1_name: "The Waking",
    ch1_r1_hint: "The Mirror copies what you did 3 seconds ago. Strike, then step out of your own echo.",
    ch1_r2_name: "Empty arena",
    ch1_r2_hint: "No pillars. Change direction: there is nothing to hide behind.",
    ch1_r3_name: "Later",
    ch1_r3_hint: "The Mirror comes 5 seconds behind. Remember what you did.",
    ch1_r4_name: "Mirrored Mirror",
    ch1_r4_hint: "It moves the other way: left is right. Trick it.",
    ch1_r5_name: "Lightning",
    ch1_r5_hint: "The Mirror comes only 1.5 seconds behind. Keep moving.",
    ch1_r6_name: "The Pillar",
    ch1_r6_hint: "One big pillar in front. Use it as a shield.",
    ch1_r7_name: "Two Pillars",
    ch1_r7_hint: "Two pillars in the way. Pick your side.",
    ch1_r8_name: "Exam: the rival",
    ch1_r8_hint: "The rival raises its sword before it strikes. Dodge, then strike while it is open.",
    you: "YOU",
    mirror: "MIRROR",
    waking: "The Mirror is waking...",
    hint: "Strike, step out of your own echo, and do not touch the Mirror.",
    sound_on: "Mute sound (M)",
    sound_off: "Turn sound on (M)",
    pause_title: "Paused",
    pause_hint: "Tap anywhere or press P to continue.",
    pause_on: "Pause (P)",
    pause_off: "Resume (P)",
    replay: "Replay",
    aria_arena: "Game arena",
    aria_replay: "End-of-round replay",
    challenge_in: "You got a challenge: face your friend's ghost.",
    start_challenge: "Face the ghost",
    play_normal: "Play normal",
    friend: "FRIEND",
    win_sub_friend: "You beat your friend's ghost.",
    lose_hp_sub_friend: "Your friend's ghost hit you.",
    lose_time_sub_friend: "Time ran out. Your friend's ghost wins.",
    send_challenge: "Send challenge",
    share_copied: "Link copied! Send it to your friend.",
    share_manual: "Copy the link below and send it to your friend."
  }
};

const SUPPORTED_LANGS = Object.keys(I18N);
let LANG = "ro";

/* Limba salvată, altfel limba browserului (română dacă începe cu "ro"), altfel engleză. */
function detectLang() {
  try {
    const saved = localStorage.getItem("oglinda_lang");
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (e) {}
  const nav = (navigator.language || "en").toLowerCase();
  return nav.startsWith("ro") ? "ro" : "en";
}

function t(key) {
  const dict = I18N[LANG] || I18N.en;
  if (dict[key] !== undefined) return dict[key];
  if (I18N.en[key] !== undefined) return I18N.en[key];
  return key;
}

/* Aplică limba în pagină: titlu, texte cu data-i18n, butoanele cu data-lang. */
function applyLang() {
  document.documentElement.lang = LANG;
  document.title = t("page_title");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  document.querySelectorAll("[data-lang]").forEach((el) => {
    const on = el.dataset.lang === LANG;
    el.classList.toggle("active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  });
  updateSoundLabel();
  if (typeof window.onLangChange === "function") window.onLangChange();
}

/* Textul butonului de sunet, după limba aleasă și după starea mut. */
function updateSoundLabel() {
  const btn = document.getElementById("btn-sound");
  if (!btn) return;
  const muted = btn.classList.contains("muted");
  const label = t(muted ? "sound_off" : "sound_on");
  btn.setAttribute("aria-label", label);
  btn.title = label;
  btn.setAttribute("aria-pressed", muted ? "false" : "true");
}

function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  LANG = lang;
  try { localStorage.setItem("oglinda_lang", lang); } catch (e) {}
  applyLang();
}
