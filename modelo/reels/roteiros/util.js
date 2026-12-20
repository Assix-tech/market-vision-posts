// palavras em sequência (sem voz) ou nos tempos da narração (com voz); rosa = índices em destaque
window.seq = (s, t0, st = 0.07, rosa = []) => s.split(' ').map((w, i) => [w, +(t0 + i * st).toFixed(3), rosa.includes(i)]);
window.at = (s, ts, rosa = []) => { const p = s.split(' '); if (p.length !== ts.length) throw new Error('tempos != palavras: ' + s); return p.map((w, i) => [w, ts[i], rosa.includes(i)]); };
