# Makes one MP3 per spoken line. usage: voice.py <models dir> <en,hi or te> <workers> [limit]
# English and Hindi: Kokoro-82M (Apache 2.0). Telugu: Piper te_IN-padmavathi (voice data CC BY 4.0, AI4Bharat IndicVoices-R).
import sys, json, os, subprocess, time, wave, io
import numpy as np
M, which, workers = sys.argv[1], sys.argv[2].split(','), int(sys.argv[3]); limit = int(sys.argv[4]) if len(sys.argv) > 4 else 10**9
import threading, concurrent.futures as cf
lines = json.load(open('tools/speech.json', encoding='utf8'))
todo = [x for x in lines if x[1] in which and not os.path.exists(f'web/audio/{x[0]}.mp3')][:limit]
import onnxruntime as ort
lock = threading.Lock(); kok = pip = None
if 'te' in which:
    from piper_tts import PiperVoice, SynthesisConfig
    pip = PiperVoice.load(M + '/te_IN-padmavathi-medium.onnx')
else:
    from kokoro_onnx import Kokoro
    so = ort.SessionOptions(); so.intra_op_num_threads = 4; so.inter_op_num_threads = 1; so.add_session_config_entry('session.intra_op.allow_spinning', '0')
    kok = Kokoro.from_session(ort.InferenceSession(M + '/kokoro-v1.0.onnx', so), M + '/voices-v1.0.bin')
def kokoro(t, lang):
    code = 'hi' if lang == 'hi' else 'en-gb'
    with lock: ph = kok.tokenizer.phonemize(t, code)
    return kok.create(ph, voice='hf_alpha' if lang == 'hi' else 'bf_emma', speed=0.85 if lang == 'hi' else 0.88, lang=code, is_phonemes=True)
def piper(t):
    a = [c.audio_float_array for c in pip.synthesize(t, SynthesisConfig(length_scale=1.2))]
    return np.concatenate(a), pip.config.sample_rate
def tidy(a, sr):
    a = np.asarray(a, dtype=np.float32); w = int(sr * .01); e = np.sqrt(np.convolve(a * a, np.ones(w) / w, 'same')); on = np.where(e > .006)[0]
    if len(on): a = a[max(0, on[0] - int(sr * .04)):on[-1] + int(sr * .12)]
    r = np.sqrt(np.mean(a * a)) or 1; a = a * min(.11 / r, .95 / (np.abs(a).max() or 1)); f = int(sr * .015); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f); return a
t0 = time.time(); done = [0, 0.0]
def one(x):
    id, lang, text = x; a, sr = piper(text) if lang == 'te' else kokoro(text, lang); a = tidy(a, sr); p = f'web/audio/{id}.mp3'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', '24000', '-b:a', '32k', '-f', 'mp3', p + '.tmp'], input=a.tobytes(), check=True); os.replace(p + '.tmp', p)
    done[0] += 1; done[1] += len(a) / sr
    if done[0] % 100 == 0: print(f'{done[0]}/{len(todo)} clips, {time.time()-t0:.0f}s', flush=True)
with cf.ThreadPoolExecutor(workers) as ex: list(ex.map(one, todo))
print(f'done {which}: {done[0]} clips, {done[1]:.0f}s of audio in {time.time()-t0:.0f}s')
