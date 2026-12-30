# Voiceover for "The Card on Your Counter": Kokoro Heart, one clip per scene. Run: ~/.cache/kokoro/venv python gen.py
import json, os, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
K = os.path.expanduser("~/.cache/kokoro"); FF = os.path.join(K, "ffmpeg.exe"); SR = 24000
LINES = ["You come home. Somebody cleaned. But what did they clean?", "With us, you don't have to guess. We leave a card on the counter.",
         "It lists what we cleaned.", "And what we didn't, with the reason.", "So you can stop checking, and sit down."]
k = Kokoro(os.path.join(K, "kokoro-v1.0.onnx"), os.path.join(K, "voices-v1.0.bin"))
def trim(a):
    i = np.where(np.abs(a) > .012)[0]; return a[max(0, i[0]-480):min(len(a), i[-1]+1440)]
c = [trim(np.asarray(k.create(t, voice="af_heart", speed=1.0, lang="en-us")[0], dtype=np.float32)) for t in LINES]
d = [round(.35+len(x)/SR+(2.4 if i == 4 else 1.7 if i == 2 else 1.3 if i == 3 else .6), 1) for i, x in enumerate(c)]
st = [round(float(x), 2) for x in np.concatenate([[0], np.cumsum(d)[:-1]])]; T = round(sum(d), 2)
mix = np.zeros(int((T+.5)*SR), dtype=np.float32)
for x, s in zip(c, st): a = int((s+.35)*SR); mix[a:a+len(x)] += x
sf.write("vo_raw.wav", mix, SR)
subprocess.run([FF, "-v", "error", "-y", "-i", "vo_raw.wav", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", "vo.wav"], check=True); os.remove("vo_raw.wav")
json.dump({"d": d, "start": st, "total": T, "len": [round(len(x)/SR, 2) for x in c], "lines": LINES}, open("timing.json", "w"), indent=1); print(d, st, T)
