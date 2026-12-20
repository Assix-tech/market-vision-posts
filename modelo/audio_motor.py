# trilha leve sintetizada (grátis) + SFX nos gestos do motor Apollo; com narração: voz +0,2 s e música abaixando sob a voz
import numpy as np, json, sys, wave, subprocess
J = json.load(open(sys.argv[1])); SR = 48000; D = J['dur']; N = int(SR * D); L = np.zeros(N); rng = np.random.default_rng(7)
def put(x, t, g=1.0):
    i = int(t * SR); x = x[:max(0, N - i)]; L[i:i + len(x)] += g * x
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def tone(f, dur, a=0.005, d=0.3): n = int(dur * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * env(n, a, d)
def noise(dur, a, d): n = int(dur * SR); return rng.standard_normal(n) * env(n, a, d)
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
prog = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 329.6], [196, 246.9, 293.7, 392]]
k, t, b = 0, J['clarao'], 0.5
while t < D - 0.2:
    ch = prog[(k // 8) % 4]; put(tone(ch[k % 4] * 2, 0.4, 0.003, 0.12), t, 0.10); put(tone(ch[(k + 2) % 4], 0.4, 0.003, 0.15), t + b / 2, 0.06)
    if k % 2 == 0: put(tone(ch[0] / 2, 0.6, 0.01, 0.25), t, 0.22)
    put(bp(noise(0.06, 0.001, 0.012), 6000, 14000), t + b / 2, 0.05); k += 1; t += b
for w in J['palavras']: put(bp(noise(0.03, 0.0005, 0.006), 2500, 8000), w, 0.25)
put(bp(noise(0.5, 0.002, 0.12), 80, 3000), J['clarao'], 0.6); put(tone(55, 0.5, 0.002, 0.15), J['clarao'], 0.6)
for tc in J['cards'][1:]:
    n = int(0.45 * SR); x = bp(rng.standard_normal(n), 300, 5000) * np.sin(np.pi * np.arange(n) / n) ** 2; put(x, tc - 0.13, 0.18)
for tp in J['toques']: put(bp(noise(0.02, 0.0003, 0.004), 1500, 9000), tp, 0.4); put(tone(1318.5, 0.4, 0.002, 0.12), tp + 0.03, 0.12)
L = np.tanh(L * 1.2) * 0.8 * np.minimum(1, (N - np.arange(N)) / (SR * 0.6))
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(L, -1, 1) * 32767).astype(np.int16).tobytes())
