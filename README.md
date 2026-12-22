# Piano Accompaniment Evaluation

A static research page for evaluating melody-, key-, and chord-conditioned piano accompaniment generation on held-out POP909-CL excerpts.

The page separates output validity and coverage from musical diagnostics, then reports harmony, rhythm, duration, structure, and a paired longer-training comparison. Its design follows the companion [Demo Page](https://geerai.github.io/Demo-Page/).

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
