# 📨 Smart Lead Inbox

SaaS fullstack de gestion de messages clients avec analyse IA automatique.
Chaque message est classifié, analysé et une réponse professionnelle est 
générée automatiquement par 3 agents IA (CrewAI + Groq).

## 🏗️ Architecture

\```
React (Frontend)
      ↓ API REST + JWT
Node.js + Express (Backend)
      ↓ PostgreSQL
      ↓ HTTP
Python FastAPI (AI Service)
      ↓ CrewAI + Groq (LLaMA 3.3)
\```

## 🤖 Les 3 agents IA

| Agent | Rôle |
|-------|------|
| Classifier | Analyse type, urgence, sentiment |
| Solution Finder | Trouve la solution selon la knowledge base |
| Response Writer | Rédige la réponse professionnelle |

## 🛠️ Stack technique

| Couche | Technologies |
|--------|-------------|
| Frontend | React, Vite, CSS inline |
| Backend | Node.js, Express, Sequelize |
| Base de données | PostgreSQL |
| Auth | JWT + bcryptjs |
| AI Service | Python, FastAPI, CrewAI, Groq |
| LLM | LLaMA 3.3 70B (via Groq) |

## ⚙️ Installation

### Prérequis
- Node.js 18+
- Python 3.10+
- PostgreSQL 14+

### 1. Clone le projet
\```bash
git clone https://github.com/1997narjes/smart-lead-inbox.git
cd smart-lead-inbox
\```

### 2. Backend
\```bash
cd backend
npm install
cp .env.example .env  # Remplis les variables
npm run dev
\```

### 3. AI Service
\```bash
cd ai-service
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn crewai crewai-tools python-dotenv pydantic
cp .env.example .env  # Remplis les variables
uvicorn main:app --reload --port 8000
\```

### 4. Frontend
\```bash
cd frontend
npm install
npm run dev
\```

## 🔑 Variables d'environnement

### backend/.env.example
\```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_lead_inbox
DB_USER=postgres
DB_PASSWORD=
JWT_SECRET=
AI_SERVICE_URL=http://localhost:8000
\```

### ai-service/.env.example
\```env
GROQ_API_KEY=
OPENAI_API_KEY=fake-key
SERPER_API_KEY=
\```

## 🚀 Fonctionnalités

- ✅ Authentification JWT (login/signup)
- ✅ Kanban board (Nouveau / En cours / Résolu)
- ✅ Analyse IA automatique de chaque message
- ✅ Classification (type, urgence, sentiment)
- ✅ Solution proposée selon knowledge base
- ✅ Réponse professionnelle générée par IA
- ✅ Modal de détail avec bouton copier
- ✅ Stats en temps réel
- ✅ Refresh automatique (polling 4s)