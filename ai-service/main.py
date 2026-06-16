# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agents import create_support_crew

app = FastAPI(title="AI Support Service")

# Autorise Node.js (et React en dev) à appeler cette API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En prod, mets l'URL exacte de ton backend
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Format de la requête reçue depuis Node.js ───────────
class AnalyzeRequest(BaseModel):
    message: str


# ── Endpoint principal ───────────────────────────────────
@app.post("/analyze")
def analyze_message(request: AnalyzeRequest):
    crew = create_support_crew(request.message)
    result = crew.kickoff()

    # crew.tasks_output contient le résultat de CHAQUE tâche
    classification = result.tasks_output[0].pydantic  # ClassificationResult
    solution = result.tasks_output[1].pydantic        # SolutionResult
    response_text = result.tasks_output[2].raw        # texte brut

    # On renvoie un JSON propre pour Node.js
    return {
        "request_type": classification.request_type,
        "urgency": classification.urgency,
        "sentiment": classification.sentiment,
        "summary": classification.summary,
        "solution": solution.main_solution,
        "steps": solution.steps,
        "response": response_text,
    }


# ── Endpoint de santé (vérifier que le service tourne) ──
@app.get("/health")
def health_check():
    return {"status": "ok"}