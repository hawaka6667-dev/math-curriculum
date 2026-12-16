# Gemind

A lightweight workspace for daily mathematical practice, paper-reading preparation, and small interactive artifacts.

**Website:** https://hawaka6667-dev.github.io/gemind/

## Principles

- Daily work primarily happens in chat.
- Markdown records retain only useful long-term state.
- Mathematical competency is inferred only from observed attempts.
- Problems and explanations use English mathematical terminology, with Chinese clarification when helpful.
- Mathematics is written in LaTeX.
- Colors are restrained and never carry essential meaning alone.

## Structure

- `profile/preferences.md`: interaction and presentation preferences
- `training/concept-gaps.md`: evidence-based persistent gaps
- `training/review-queue.md`: concepts scheduled for later review
- `training/daily/`: optional concise daily records
- `notes/terminology.md`: mathematical vocabulary encountered during training
- `artifacts/`: self-contained interactive demos and tools
- `docs/`: the static GitHub Pages website

## GitHub Pages

The site in `docs/` is deployed automatically from the `main` branch by
[GitHub Actions](.github/workflows/pages.yml).

## Recommended Session Start

Read only:

1. `profile/preferences.md`
2. `training/concept-gaps.md`
3. `training/review-queue.md`
4. the latest file in `training/daily/`, if any

Then continue in chat.
