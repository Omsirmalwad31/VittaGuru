<div align="center">

# VittGuru

### AI-powered financial guidance for every Indian

[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](docker-compose.yml)
[![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](client/package.json)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](server/package.json)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge&logo=fastapi&logoColor=white)](backend/app/main.py)

<picture>
  <source media="(prefers-reduced-motion: reduce)" src="./client/public/icons.svg">
  <img src="./assets/vittguru-banner.svg" alt="Animated VittGuru feature overview" width="920">
</picture>

<br>

**Learn • Plan • Protect • Track**

</div>

---

## Overview

VittGuru is an accessible financial guidance platform designed for students, workers, farmers, women, senior citizens, and first-time finance users across India.

It combines a multi-agent AI chat experience, scam detection, financial education, personalized planning tools, government scheme discovery, and private expense tracking in one responsive interface.

> VittGuru provides financial education and general guidance. It does not provide regulated financial advice or guarantee investment, loan, insurance, or scheme outcomes.

---

## Live feature showcase

<div align="center">

```mermaid
flowchart LR
    A[User] --> B{VittGuru}
    B --> C[AI Financial Chat]
    B --> D[Threat Detector]
    B --> E[Money Tools]
    B --> F[Scheme Finder]
    B --> G[Expense Tracker]
    B --> H[Learning Hub]

    C --> I[Coordinator Agent]
    D --> J[Pattern Analysis]
    E --> K[Budget + EMI + Goals]
    F --> L[Eligibility Matching]
    G --> M[Local Browser Storage]
    H --> N[Lessons + Quizzes]

    style B fill:#176b48,color:#fff,stroke:#176b48
    style C fill:#edf5ef,stroke:#b9cfbf
    style D fill:#fff6e8,stroke:#d9bd8a
    style E fill:#edf5ef,stroke:#b9cfbf
    style F fill:#edf5ef,stroke:#b9cfbf
    style G fill:#edf5ef,stroke:#b9cfbf
    style H fill:#edf5ef,stroke:#b9cfbf
```

</div>

### Core features

| Feature | What it does |
|---|---|
| **Multi-agent chat** | Routes questions to a coordinator, educator, advisor, threat detector, nudge agent, or profiler |
| **Threat detector** | Reviews suspicious loan, banking, investment, OTP, and phishing messages |
| **Financial personality** | Generates a financial mirror from a short, jargon-free onboarding flow |
| **Money tools** | Calculates 50/30/20 budgets, loan EMI, total loan cost, and savings goals |
| **Government schemes** | Collects profile information and presents potentially relevant schemes with documents and official links |
| **Expense tracker** | Records monthly income and expenses, categories spending, and calculates a local financial health score |
| **Learning hub** | Provides short finance lessons with knowledge checks |
| **Accessibility** | Supports large text, voice controls, simple language, reduced motion, and high-contrast mode |
| **Languages** | English, Hindi, and Marathi interface support |
| **Privacy-first storage** | Financial profiles and expense entries remain in browser local storage |

---

## Interface

The interface uses a warm, accessible finance-inspired visual system:

- Clear high-contrast typography
- Consistent card radius and spacing
- Minimal shadows and calm visual hierarchy
- Responsive desktop, tablet, and mobile layouts
- Desktop sidebar and compact mobile navigation
- Reduced-motion and high-contrast accessibility modes

---

## Architecture

```mermaid
flowchart TB
    subgraph Docker["Docker Compose"]
        C[React + Vite + Nginx] -->|/api| N[Node Express API]
        C -->|Static routes| C
        N --> M[(MySQL)]
        P[FastAPI] --> M
    end

    N -->|Gemini / Groq| AI[AI Providers]
    P -->|Optional providers| AI
    C -->|Browser local storage| B[(Profile + Expenses)]

    style C fill:#176b48,color:#fff
    style N fill:#287663,color:#fff
    style P fill:#587c76,color:#fff
    style M fill:#b7791f,color:#fff
    style AI fill:#e9eee7,color:#16231c
```

### Service ports

| Service | Container | Host URL |
|---|---|---|
| React frontend | Nginx | `http://localhost:8080` |
| Node API | Express | `http://localhost:3000` |
| Python API | FastAPI | `http://localhost:8000` |
| MySQL | MySQL 8 | Internal Docker network |

---

## Docker deployment

### Prerequisites

- Docker Desktop or Docker Engine
- Docker Compose v2

### Start the stack

```bash
docker compose up -d --build
```

### Open VittGuru

Open: [http://localhost:8080](http://localhost:8080)

### Verify services

```bash
docker compose ps
```

### Check API health

```bash
curl http://localhost:8080/api/health
curl http://localhost:3000/api/health
curl http://localhost:8000/api/health
```

### Stop the stack

```bash
docker compose down
```

To remove local database data too:

```bash
docker compose down -v
```

---

## Local development

### Install dependencies

```bash
npm install
npm install --prefix client
npm install --prefix server
```

### Run React and Node together

```bash
npm run dev
```

Default development URLs:

- Frontend: `http://localhost:5173`
- Node API: `http://localhost:3001`

### Run individual services

```bash
npm run dev:client
npm run dev:server
npm run build
npm run lint
```

### Python backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

---

## Environment variables

Copy the example file:

```bash
copy .env.example .env
```

Configure values using your provider dashboards. Never commit `.env` or real credentials.

```env
DEMO_MODE=true
GEMINI_API_KEY=
GROQ_API_KEY=
SARVAM_API_KEY=
OPENAI_API_KEY=
SHARE_MARKET_API_KEY=
DATABASE_URL=mysql+pymysql://root:example@localhost:3306/appdb
CLIENT_URL=http://localhost:5173
PORT=3001
PYTHON_PORT=8000
```

Set `DEMO_MODE=false` only when a valid API provider and database are configured.

---

## Project structure

```text
VittaGuru/
├── client/                 # React + Vite interface
│   ├── public/
│   └── src/
│       ├── components/
│       ├── i18n/
│       ├── lib/
│       ├── pages/
│       └── store/
├── server/                 # Node + Express API
│   └── src/
├── backend/                # Optional FastAPI service
│   └── app/
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Privacy and security

- `.env` files are excluded from Git.
- Browser profile and expense data are stored locally.
- VittGuru should never receive passwords, OTPs, UPI PINs, Aadhaar numbers, PAN numbers, or CVV details.
- Rotate credentials exposed in screenshots or commits before public deployment.
- Use production database passwords and provider-scoped API keys in deployed environments.
- Review official government eligibility and application availability before submitting applications.

---

## Quality checks

```bash
npm run build
npm run lint
docker compose config --quiet
docker compose build
python -m compileall -q backend/app backend/run.py
```

---

## Deployment checklist

- [ ] Copy `.env.example` to `.env`
- [ ] Replace demo database credentials
- [ ] Add only required API keys
- [ ] Set production CORS and frontend URLs
- [ ] Enable HTTPS and a real domain
- [ ] Configure persistent database backups
- [ ] Test desktop, tablet, and mobile layouts
- [ ] Verify health checks
- [ ] Rotate any previously exposed API keys

---

<div align="center">

**VittGuru — simple money help in every Indian language.**

[![Open app](https://img.shields.io/badge/Open-VittGuru-176b48?style=for-the-badge)](http://localhost:8080)

</div>
