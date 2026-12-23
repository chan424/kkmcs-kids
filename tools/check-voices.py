# Looks for spoken lines that came out empty, cut short, silent or far too long for their text.
import json, subprocess, sys, statistics as st, concurrent.futures as cf, numpy as np
L = json.load(open('tools/speech.json', encoding='utf8'))
def one(x):
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'web/audio/{x[0]}.mp3', '-f', 'f32le', '-ac', '1', '-ar', '8000', '-'], capture_output=True); a = np.frombuffer(r.stdout, np.float32)
    return x, len(a) / 8000, float(np.sqrt(np.mean(a * a))) if len(a) else 0, float(np.abs(a).max()) if len(a) else 0
with cf.ThreadPoolExecutor(4) as ex: R = list(ex.map(one, L))
for lang in ('en', 'hi', 'te'):
    q = [(d / max(len(x[2]), 1), d, v, pk, x[2]) for x, d, v, pk in R if x[1] == lang]; long = [z for z in q if len(z[4]) > 12]; m = st.median(z[0] for z in long)
    odd = [z for z in long if not m / 2 < z[0] < m * 2] + [z for z in q if len(z[4]) <= 12 and not .15 < z[1] < 3]
    print(lang, len(q), 'clips,', round(sum(z[1] for z in q) / 60), 'min; quiet:', sum(z[2] < .02 for z in q), 'clipped:', sum(z[3] > 1.02 for z in q), 'odd length:', len(odd), [(z[4][:40], round(z[1], 2)) for z in odd[:12]])
