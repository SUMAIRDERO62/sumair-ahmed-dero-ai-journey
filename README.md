# Sumair Ahmed Dero — AI Portfolio

Personal portfolio for **Sumair Ahmed Dero**, a BS Artificial Intelligence student at the University of Sindh. It brings together my projects, areas of interest, education, training, and contact links, with a focus on practical AI engineering and applied research.

**Live site:** [sumair-ahmed-dero-ai-journey.vercel.app](https://sumair-ahmed-dero-ai-journey.vercel.app/)

**GitHub:** [@SUMAIRDERO62](https://github.com/SUMAIRDERO62) · **LinkedIn:** [Sumair Ahmed Dero](https://www.linkedin.com/in/sumair-ahmed-dero-70ba852a0)

## What the portfolio includes

- A professional introduction and areas of focus.
- Education, experience, training, and listed certifications.
- A project explorer that syncs public repositories from GitHub, with search, category filters, sorting, and curated descriptions.
- A career timeline that combines portfolio entries with repository activity.
- Skills, contact links, and a downloadable CV.
- A curated project snapshot when the GitHub API is unavailable.

## Selected work

| Project | Focus |
| --- | --- |
| [Sindhi NLP Toolkit](https://github.com/SUMAIRDERO62/Sindhi-nlp-toolkit-offline) | Offline Sindhi text normalization, tokenization, stopword removal, rule-based stemming, and lexicon-based sentiment analysis. |
| [FireSight AI](https://github.com/SUMAIRDERO62/FireSight-AI-Fire-Smoke-Segmentation) | Research-oriented fire and smoke segmentation experiments using U-Net and YOLO11-seg. The project is for local development and research, not a deployed service. |
| [SENTINEL — IoT Traffic Classification](https://github.com/SUMAIRDERO62/IoT_Attack_Detection) | Academic network-flow classification and model comparison using CIC-IoT2023 data. This prototype is not a production security system. |
| [Autonomous AI Research Agent](https://github.com/SUMAIRDERO62/Autonomous-AI-Research-Agent) | A research workflow that searches, reads, and cites sources retrieved during its run. |
| [AI-Powered Code Review Bot](https://github.com/SUMAIRDERO62/-AI-Powered-Code-Review-Bot) | AST-based Python analysis with quality reporting and a Streamlit interface. |

These are individual projects and learning work; their repository documentation describes implementation details, evaluation, and limitations.

## Technology

- **UI:** React 19, Vite 8, Tailwind CSS 4
- **Icons:** Lucide React
- **Data:** GitHub REST API with curated local fallback
- **Quality:** ESLint
- **Deployment:** Vercel

## Run locally

### Requirements

- Node.js 20 or later
- npm
- Git

```bash
git clone https://github.com/SUMAIRDERO62/sumair-ahmed-dero-ai-journey.git
cd sumair-ahmed-dero-ai-journey
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The production files are written to `dist/`.

## Content and project layout

Most portfolio content is maintained in `src/data.js`. Update it when education, experience, certifications, contact details, or curated project descriptions change.

```text
src/
├── components/   # Page sections and shared UI
├── hooks/        # GitHub data hook
├── lib/          # Project mapping and helpers
├── data.js       # Profile and curated portfolio content
├── App.jsx
└── index.css
public/           # Static assets, including the CV
```

The project listing reads public repositories from the configured GitHub profile and merges them with curated metadata in `src/data.js`. Keep repository names and links accurate when adding a curated entry.

## Deployment

The site is deployed on Vercel. For a separate deployment, import the repository and use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

Review the Vercel project settings and `vercel.json` before changing deployment configuration.

## Contact

- **Email:** [sumairdero62@gmail.com](mailto:sumairdero62@gmail.com)
- **LinkedIn:** [Sumair Ahmed Dero](https://www.linkedin.com/in/sumair-ahmed-dero-70ba852a0)
- **GitHub:** [@SUMAIRDERO62](https://github.com/SUMAIRDERO62)
- **Portfolio:** [Visit the live site](https://sumair-ahmed-dero-ai-journey.vercel.app/)
