# ManoMitra

An AI-inspired mental wellness companion concept focused on calm check-ins, supportive interactions, and mood-based recommendations.

![ManoMitra preview](docs/media/manomitra-preview.gif)

## Overview

ManoMitra is a curated showcase project built around a simple idea: make emotional wellness feel approachable, warm, and interactive. The public version of this repository presents the strongest user-facing experience from the original project while archiving older experiments and removing unsafe credentials, generated clutter, and prototype leftovers.

The cleaned app now highlights:

- a landing experience that introduces the product clearly
- a guided mental wellness survey with scored recommendations
- a local assistant demo that works without private API keys
- mood-based food, music, and reading suggestions
- supporting media assets for a polished GitHub presentation

## Feature Highlights

- Wellness survey flow with progress controls and a results chart
- Mood slider that updates recommendation cards dynamically
- Supportive assistant demo designed for safe public review
- Meme and motivation sections that make the experience feel lighter
- Archived legacy work preserved separately instead of cluttering the root

## Demo

- Demo video: [docs/media/manomitra-demo.mp4](docs/media/manomitra-demo.mp4)
- Preview GIF: [docs/media/manomitra-preview.gif](docs/media/manomitra-preview.gif)

| Landing | Survey | Assistant |
| --- | --- | --- |
| ![Landing screenshot](docs/screenshots/landing.jpg) | ![Survey screenshot](docs/screenshots/survey.jpg) | ![Assistant screenshot](docs/screenshots/assistant.jpg) |

## Tech Stack

- HTML, CSS, JavaScript
- Chart.js
- Node.js
- Express

## Repository Structure

```text
.
|-- app/                  # Curated public-facing web app
|   |-- index.html
|   |-- survey.html
|   |-- chatbot.html
|   |-- images/
|   `-- memes/
|-- docs/
|   |-- media/            # Demo video and preview assets
|   `-- screenshots/      # README screenshots
|-- archive/
|   `-- legacy/           # Older prototypes and non-primary experiments
|-- server.js             # Lightweight local preview server
|-- package.json
`-- README.md
```

## Run Locally

```bash
npm install
npm start
```

Then open `http://localhost:3000`.

## Notes For Public GitHub

- Private keys and hard-coded credentials were removed or replaced with placeholders.
- The assistant page now runs in local demo mode so the repo can stay public-safe.
- Older prototype material remains in `archive/legacy/` for reference without weakening the top-level presentation.

