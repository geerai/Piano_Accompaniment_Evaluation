# Piano Accompaniment Evaluation

A static research page documenting a reusable evaluation framework for melody-, key-, and chord-conditioned piano accompaniment generation.

The page explains the complete evaluation order, bar-alignment policy, metric formulas, calculation procedures, and interpretation limits for validity, harmony, rhythm, texture, and structure. Three sample-level demos show how the same framework diagnoses different generation behaviors. Its design follows the companion [Demo Page](https://geerai.github.io/Demo-Page/).

## Preview locally

```bash
python3 -m http.server 3000
```

Open `http://localhost:3000`.

## GitHub Pages

Configure GitHub Pages to deploy from `main` and `/ (root)`. The site will then be available at:

```text
https://geerai.github.io/Piano_Accompaniment_Evaluation/
```

The page is buildless and has no runtime dependencies.
