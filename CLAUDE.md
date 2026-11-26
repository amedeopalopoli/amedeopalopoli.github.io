# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal website for Amedeo Palopoli (amedeopalopoli.com), built with **Hugo** (no theme: all templates live in `layouts/`). No CSS/JS framework: one stylesheet and one script, processed by Hugo Pipes (minified + fingerprinted). Deployed automatically to GitHub Pages via GitHub Actions on every push to `main`.

## Commands

```bash
hugo server        # serve locally with live reload
hugo --minify      # production build (same as CI)
```

The Hugo version is pinned in `.github/workflows/deploy.yaml` — use the same version locally.

## Architecture

**Data files** (`data/*.json`) drive the homepage sections:
- `skills.json`, `experience.json`, `education.json`, `certifications.json`
- `publications.json` — also rendered at `/publications/`
- `talks.json` — also rendered at `/talks/`. Entries are listed in file order (newest first). Optional `video` = YouTube video ID (rendered as a click-to-load embed); `date` is `YYYY-MM-DD` (falls back to `year` when empty).

**Content** (`content/`):
- `_index.md` — homepage bio
- `contact/index.md` — contact text + `email`/`linkedin` params
- `talks/_index.md`, `publications/_index.md` — section pages

**Templates** (`layouts/`):
- `_default/baseof.html` + `partials/head.html` (meta, Open Graph, JSON-LD Person) + `partials/nav.html` (sidebar on desktop, top bar + burger on mobile)
- `index.html` renders `partials/about.html` then one `partials/sections/<name>.html` per entry of `params.sections` in `hugo.toml`
- `partials/talk-card.html`, `partials/publication-card.html` are shared by homepage and section pages

**Assets**: `assets/css/site.css` (design tokens on `:root`, dark mode via `prefers-color-scheme`), `assets/js/site.js` (mobile menu, active-section highlight, reveal-on-scroll, YouTube lite embed, email link).

## Site configuration

`hugo.toml`: personal params (`role`, `tagline`, `address`, `email`, `profileImage`), social `handles` (with Font Awesome `icon` class), and `sections` (order of homepage sections; each must have a matching partial in `layouts/partials/sections/` and a label in `i18n/en.json`).

## Deployment

Push to `main` → GitHub Actions builds with `hugo --minify` and deploys to the `gh-pages` branch using the `PERSONAL_TOKEN` secret. Custom domain `amedeopalopoli.com` is set via the workflow's `cname` parameter.

This repo pushes with the personal GitHub account `amedeopalopoli` via `git config core.sshCommand` (key `~/.ssh/id_ed25519_personal`).
