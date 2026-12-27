"""Oglinda — build final sound assets from Sonniss GDC 2026 source WAVs.

All sources: Sonniss #GameAudioGDC 2026 bundle (royalty free, no credit needed).
SFX are mixed/trimmed/faded/normalized in numpy and written as 16-bit 44.1 kHz mono WAV.
Music is trimmed, faded and encoded as stereo MP3.
"""
import os, subprocess, sys
import numpy as np

SRC = os.environ.get("OGLINDA_SRC", "/tmp/gdc_src")   # mostrele Sonniss, extrase din arhivă
OUT = os.environ.get("OGLINDA_OUT", os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "audio"))
os.makedirs(OUT, exist_ok=True)

F_SWING_SCRAPE = "METLFric_SWING SCRAPE Swift Melee Weapon Swing With A Long Blade 14_DDUMAIS_MWP2.wav"
F_SWING_IMPACTS = "SWSH_SWING IMPACTS Quick Heavy Weapon Swing To Thud Impact Var 01_DDUMAIS_MWP2.wav"
F_SLASH_SPECIAL = "DSGNStngr_Action Deploy Units Sword Slice Special Move Layered Swish 04_ESM_TDG.wav"
F_SLIDE_CUTS = "WEAPSwrd_Sword Slide Cuts, Metallic, Impact CM4 2_344 Audio_Medieval Weapons Vol 2.wav"
F_WIND = "WINDDsgn_Wind, Rush, Whoosh, Long x5 01_344 Audio_Elemental Palette Designed Vol 1.wav"
F_METAL_WHOOSH = "METLMisc_Metal, Slow Whoosh, Rattle, Pass By x4 01_344 Audio_Elemental Palette Designed Vol 1.wav"
F_GLASS_WHOOSH = "GLASMvmt_Whoosh Glass Crystal Fragments Sharp Shards Dry 05_ESM_EMWI.wav"
F_FIRE_WHOOSH = "FIREWhsh_Whoosh Fire Deep Growl Monster Saturated Crisp 03_ESM_EMWI.wav"
F_METAL_HIT = "METLImpt_METAL SWING HIT Weapon Swing To Metallic Body Impact And Resonant Tail 01_DDUMAIS_MWP2.wav"
F_ICE_CRUSH = "ice, block of ice crushed, heavy-015.wav"
F_ICE_SNAP = "ice, crack, ice block snapping-001.wav"
F_ICE_FISSURE = "ice, surface cracking, fissure, fast, hard-003.wav"
F_ICEBREAK = "ICEBrk_Skill Freeze Whoosh Break Impact Layered Movement Shatter 03_ESM_TDG.wav"
F_IMPACT_SWEEP = "Impact Cut Sweep.wav"
F_MAG_ANGEL = "MAGAngl_Magic Light Spell Enchantment Potion Effect Tonal Bright 03_ESM_FG2.wav"
F_ARP_REVEAL = "Interface Arp Reveal Down Long.wav"
F_PERC_SNAP = "Interface Percussion Snap.wav"
F_GLASSY_SNAP = "Interface Accept Glassy Snap.wav"
F_POP_HIGH = "Interface Pop High Short.wav"
F_DENY_LOW = "Interface Deny Low Fat Dark.wav"
F_DENY_MUTED = "Deny Muted.wav"
F_TING = "Ting Coins.wav"
F_ENTRY_HAPPY = "Game Entry Happy Short.wav"
F_ARP_TWINKLE = "Button Arp Twinkle.wav"
F_ENERGY_FLOW = "magic, energy flow, astonishment-001.wav"
F_ONSLAUGHT = "magic, action gesture, evil presence, onslaught-004.wav"
F_MAG_DRONE = "magic, drone, tension, spellbound, evanescence-002.wav"
F_BASS_FAST = "DSGNBass_Bass Drop & Downer Fast 16_344 Audio_Bass Drops & Downers.wav"
F_MAG_SHIM = "MAGShim_Shimmer Loop Small Bell Metal Taps_ESM_SGA3.wav"


def load(fname, ss=0.0, dur=None, mono=True, af=None):
    """Decode a slice of a source file to a float32 numpy array at 44.1 kHz."""
    cmd = ["ffmpeg", "-v", "error"]
    if ss: cmd += ["-ss", f"{ss:.4f}"]
    if dur is not None: cmd += ["-t", f"{dur:.4f}"]
    cmd += ["-i", os.path.join(SRC, fname)]
    if af: cmd += ["-af", af]
    cmd += ["-ar", "44100", "-ac", "1" if mono else "2", "-f", "f32le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    if not mono:
        a = a.reshape(-1, 2)
    return a


def db(x):
    return 10 ** (x / 20.0)


def fade(a, fin=0.006, fout=0.06):
    n = len(a)
    ni = min(int(fin * 44100), n // 2)
    no = min(int(fout * 44100), n // 2)
    if ni > 0:
        a[:ni] *= np.linspace(0, 1, ni) ** 1.5
    if no > 0:
        a[-no:] *= np.linspace(1, 0, no) ** 1.5
    return a


def mix(layers, total=None, norm_peak=None):
    """layers: list of (array, gain_db, fade_in_s, fade_out_s)."""
    n = total or max(len(a) for a, *_ in layers)
    out = np.zeros(n)
    for a, g, fin, fout in layers:
        a = fade(a.copy(), fin, fout)
        m = min(len(a), n)
        out[:m] += a[:m] * db(g)
    if norm_peak is not None:
        pk = np.max(np.abs(out)) or 1.0
        out *= db(norm_peak) / pk
    return out


def write_wav(name, a):
    n = len(a)
    # peak safety
    pk = np.max(np.abs(a))
    if pk > 0.999:
        a = a * 0.999 / pk
    pcm = np.clip(np.round(a * 32767.0), -32768, 32767).astype("<i2")
    path = os.path.join(OUT, name)
    with open(path, "wb") as f:
        import struct
        data = pcm.tobytes()
        f.write(b"RIFF" + struct.pack("<I", 36 + len(data)) + b"WAVE")
        f.write(b"fmt " + struct.pack("<IHHIIHH", 16, 1, 1, 44100, 44100 * 2, 2, 16))
        f.write(b"data" + struct.pack("<I", len(data)) + data)
    rms = np.sqrt(np.mean(a ** 2))
    print(f"  {name:16s} {n/44100:5.2f}s  peak {20*np.log10(np.max(np.abs(a))+1e-9):6.1f} dB  rms {20*np.log10(rms+1e-9):6.1f} dB  {os.path.getsize(path)//1024} KB")


def sfx():
    print("SFX:")
    # ---------------- swings (player) ----------------
    write_wav("swing_1.wav", mix([
        (load(F_SWING_IMPACTS, 8.98, 0.46), 0, 0.004, 0.16),
        (load(F_SLIDE_CUTS, 8.40, 0.34), -9, 0.004, 0.12),
    ], norm_peak=-3.0))
    write_wav("swing_2.wav", mix([
        (load(F_SWING_IMPACTS, 6.00, 0.44), 0, 0.004, 0.16),
        (load(F_WIND, 0.03, 0.40), -8, 0.01, 0.15),
    ], norm_peak=-3.0))
    write_wav("swing_3.wav", mix([
        (load(F_SWING_IMPACTS, 33.00, 0.44), 0, 0.004, 0.16),
        (load(F_SLIDE_CUTS, 2.22, 0.32), -10, 0.004, 0.12),
    ], norm_peak=-3.0))
    write_wav("swing_4.wav", mix([
        (load(F_SWING_SCRAPE, 0.00, 0.50), 0, 0.004, 0.18),
        (load(F_SLIDE_CUTS, 10.80, 0.36), -8, 0.004, 0.12),
    ], norm_peak=-3.0))

    # ---------------- hit on the mirror ----------------
    write_wav("hit_1.wav", mix([
        (load(F_METAL_HIT, 0.10, 1.15), 0, 0.003, 0.35),
        (load(F_ICE_CRUSH, 0.28, 0.85), -3, 0.004, 0.30),
        (load(F_MAG_ANGEL, 0.00, 0.70), -15, 0.01, 0.25),
        (load(F_BASS_FAST, 0.02, 0.55), -9, 0.004, 0.20),
    ], norm_peak=-1.0))
    write_wav("hit_2.wav", mix([
        (load(F_METAL_HIT, 0.12, 1.05), 0, 0.003, 0.35),
        (load(F_ICE_SNAP, 0.45, 0.85), -3, 0.004, 0.30),
        (load(F_GLASS_WHOOSH, 0.30, 0.80), -12, 0.02, 0.25),
        (load(F_BASS_FAST, 0.02, 0.55), -9, 0.004, 0.20),
    ], norm_peak=-1.0))
    write_wav("hit_3.wav", mix([
        (load(F_ICEBREAK, 0.00, 1.10), 0, 0.003, 0.35),
        (load(F_METAL_HIT, 0.10, 1.05), -2, 0.003, 0.35),
        (load(F_BASS_FAST, 0.02, 0.60), -8, 0.004, 0.20),
    ], norm_peak=-1.0))

    # ---------------- hit the shield (mirror is reforming) ----------------
    lp = "lowpass=f=1500"
    write_wav("shield_1.wav", mix([
        (load(F_METAL_HIT, 0.10, 0.45, af=lp), 0, 0.003, 0.20),
        (load(F_GLASSY_SNAP, 0.00, 0.30), -9, 0.003, 0.12),
    ], norm_peak=-4.0))
    write_wav("shield_2.wav", mix([
        (load(F_METAL_HIT, 0.14, 0.40, af=lp), 0, 0.003, 0.18),
        (load(F_ICE_SNAP, 0.50, 0.22), -9, 0.003, 0.10),
    ], norm_peak=-4.0))

    # ---------------- player hurt ----------------
    write_wav("hurt_1.wav", mix([
        (load(F_IMPACT_SWEEP, 0.72, 1.05), 0, 0.003, 0.40),
        (load(F_ICE_SNAP, 0.48, 0.70), -5, 0.003, 0.25),
        (load(F_BASS_FAST, 0.02, 0.85), -4, 0.004, 0.30),
    ], norm_peak=-1.0))
    write_wav("hurt_2.wav", mix([
        (load(F_IMPACT_SWEEP, 0.72, 0.95), 0, 0.003, 0.35),
        (load(F_ICE_CRUSH, 0.28, 0.80), -6, 0.004, 0.25),
        (load(F_BASS_FAST, 0.02, 0.70), -5, 0.004, 0.25),
    ], norm_peak=-1.0))

    # ---------------- mirror wakes ----------------
    write_wav("wake.wav", mix([
        (load(F_ENERGY_FLOW, 0.45, 1.65), 0, 0.15, 0.70),
        (load(F_GLASS_WHOOSH, 0.12, 1.40), -8, 0.10, 0.60),
        (load(F_ICEBREAK, 0.02, 0.70), -14, 0.004, 0.30),
    ], norm_peak=-3.0))

    # ---------------- mirror is ready again ----------------
    write_wav("reform.wav", mix([
        (load(F_MAG_ANGEL, 0.05, 0.60), 0, 0.01, 0.35),
        (load(F_TING, 0.03, 0.35), -12, 0.004, 0.15),
    ], norm_peak=-6.0))

    # ---------------- round start ----------------
    write_wav("start.wav", mix([
        (load(F_SLASH_SPECIAL, 0.08, 0.95), 0, 0.004, 0.35),
        (load(F_ENERGY_FLOW, 0.45, 1.05), -6, 0.12, 0.50),
    ], norm_peak=-3.0))

    # ---------------- timer tick (last 10 seconds) ----------------
    write_wav("tick.wav", mix([
        (load(F_PERC_SNAP, 0.00, 0.20), 0, 0.002, 0.10),
    ], norm_peak=-8.0))

    # ---------------- UI click ----------------
    write_wav("ui.wav", mix([
        (load(F_GLASSY_SNAP, 0.00, 0.44), 0, 0.003, 0.15),
    ], norm_peak=-6.0))

    # ---------------- win / lose ----------------
    write_wav("win.wav", mix([
        (load(F_MAG_ANGEL, 0.00, 1.90), 0, 0.004, 0.75),
        (load(F_ENTRY_HAPPY, 0.00, 0.45), -6, 0.003, 0.10),
        (load(F_ARP_TWINKLE, 0.04, 1.20), -7, 0.01, 0.30),
        (load(F_TING, 0.02, 0.60), -10, 0.003, 0.20),
    ], norm_peak=-1.5))
    write_wav("lose.wav", mix([
        (load(F_ONSLAUGHT, 0.75, 2.10), 0, 0.10, 0.85),
        (load(F_IMPACT_SWEEP, 0.72, 0.95), -3, 0.003, 0.35),
        (load(F_ICE_CRUSH, 0.28, 0.90), -5, 0.004, 0.30),
        (load(F_BASS_FAST, 0.02, 1.40), -4, 0.004, 0.40),
        (load(F_DENY_LOW, 0.00, 0.50), -10, 0.003, 0.15),
    ], norm_peak=-1.2))


def music():
    print("MUSIC:")
    a = load(F_MAG_DRONE, 0.60, 49.5, mono=False)
    # fades
    n = len(a)
    ni = int(1.0 * 44100); no = int(3.5 * 44100)
    a[:ni] *= np.linspace(0, 1, ni)[:, None]
    a[-no:] *= (np.linspace(1, 0, no) ** 1.3)[:, None]
    pk = np.max(np.abs(a))
    a *= db(-3.0) / pk
    tmp = "/tmp/music_tmp.wav"
    pcm = np.clip(np.round(a * 32767.0), -32768, 32767).astype("<i2")
    import wave
    with wave.open(tmp, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100)
        w.writeframes(pcm.tobytes())
    out = os.path.join(OUT, "music.mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "128k", "-ar", "44100", out], check=True)
    rms = np.sqrt(np.mean(a ** 2))
    print(f"  music.mp3       {n/44100:5.2f}s  peak {20*np.log10(pk*db(-3.0)/pk+1e-9):6.1f} dB  rms {20*np.log10(rms+1e-9):6.1f} dB  {os.path.getsize(out)//1024} KB")


if __name__ == "__main__":
    which = sys.argv[1:] or ["sfx", "music"]
    if "sfx" in which: sfx()
    if "music" in which: music()
