# ARA 1645 — Statistics for Experiments

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1645 logo">

**Two groups, one honest comparison.**

## What it does

A local, private, zero-dependency agent for mean, spread and t-test intuition for experiments. It runs only on your machine, explains its numbers, and never sends data anywhere. Mean, spread, Welch's t and effect size — intuition before conclusions.

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Deterministic demo

Example input (`exemplo/exemplo.json`):

```json
{
  "groupA": [
    12.1,
    11.8,
    12.4,
    12.0,
    11.9,
    12.2
  ],
  "groupB": [
    13.0,
    12.7,
    13.3,
    12.9,
    13.1,
    12.8
  ],
  "labelA": "control",
  "labelB": "treatment"
}
```

Demo output (real, captured from the CLI):

```text
ARA 1645 Statistics for Experiments — score 100/100 (strong)
  meanA: 12.067
  meanB: 12.967
  tStat: 7.216
  cohenD: 4.166
  control: n=6 mean=12.067 sd=0.216 sem=0.088
  treatment: n=6 mean=12.967 sd=0.216 sem=0.088
  Difference (B-A): 0.900
  Welch t=7.216 df=10.000 (approx; compare with a t table for a p-value)
  Cohen d=4.166 (large effect)
  |t|>2: difference is large relative to its standard error.
```

## Run it

```sh
./bin/ara1645 demo
./bin/ara1645 analyze exemplo/exemplo.json
./bin/ara1645 grafico assets/grafico.svg
./bin/ara1645 serve   # http://127.0.0.1:16450
```

The web interface is complete in English, Portuguese and Spanish (EN/PT/ES selector, saved preference, English by default). TypeScript standard library only.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1645","porta":16450}`
- `GET /api/demo` → demo input + result
- `POST /api/analyze` → JSON input, JSON result (score, verdict, metrics)

## Tests

```sh
make check
```

Tests cover the core logic, the three interface languages (same dictionary keys in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link to each other. `make check` also diffs `assets/grafico.svg` against a fresh chart from the code.

## Privacy

Binds only to `127.0.0.1:16450`. No external network, no CDN, no telemetry, no accounts. Your input stays in memory for the request.

## Honest limits

Intuition aid only: it does not replace a statistician or a pre-registered analysis plan. Scores are transparent heuristics documented in the code, not certified measurements. Demo data is fictional and fixed (reference date 2026-12-18).

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
