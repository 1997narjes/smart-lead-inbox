# agents.py
import monkey_patch  # Fix cache_breakpoint — toujours en premier !

import os
from dotenv import load_dotenv
from pydantic import BaseModel, Field
from crewai import Agent, Task, Crew, Process, LLM
from knowledge_base import COMPANY_INFO

load_dotenv()
os.environ["OPENAI_API_KEY"] = "fake-key"

llm = LLM(
    model="groq/llama-3.3-70b-versatile",
    api_key=os.environ.get("GROQ_API_KEY"),
)

# ════════════════════════════════════════════════════════
# STRUCTURES DE SORTIE (Pydantic)
# ════════════════════════════════════════════════════════
# Ces classes définissent EXACTEMENT le format JSON que
# chaque agent doit retourner. CrewAI force le LLM à
# respecter cette structure.

class ClassificationResult(BaseModel):
    request_type: str = Field(description="livraison, remboursement, produit_defectueux, annulation, information, mot_de_passe ou autre")
    urgency: str = Field(description="faible, moyen ou eleve")
    sentiment: str = Field(description="neutre, frustre, en_colere ou satisfait")
    summary: str = Field(description="Une phrase résumant le problème")


class SolutionResult(BaseModel):
    applicable_policy: str = Field(description="La politique de l'entreprise qui s'applique")
    main_solution: str = Field(description="L'action concrète à proposer")
    steps: list[str] = Field(description="Liste des étapes pour résoudre le problème")
    compensation: str = Field(description="Geste commercial proposé, ou 'aucun'")


# ════════════════════════════════════════════════════════
# AGENTS (identiques à ton projet précédent)
# ════════════════════════════════════════════════════════
classifier = Agent(
    role="Customer Request Classifier",
    goal="Analyser et classifier précisément la demande du client",
    backstory="""Tu es un expert en analyse de demandes clients
    avec 10 ans d'expérience en service client.""",
    llm=llm,
    verbose=True,
    allow_delegation=False,
)

solution_finder = Agent(
    role="Support Solution Specialist",
    goal="Trouver la solution optimale basée sur les politiques de l'entreprise",
    backstory="""Tu es un spécialiste support avec une connaissance
    parfaite des produits et politiques de l'entreprise.""",
    llm=llm,
    verbose=True,
    allow_delegation=False,
)

response_writer = Agent(
    role="Customer Response Writer",
    goal="Rédiger une réponse parfaite : professionnelle, empathique et claire",
    backstory="""Tu es un expert en communication client.""",
    llm=llm,
    verbose=True,
    allow_delegation=False,
)


# ════════════════════════════════════════════════════════
# CRÉATION DU CREW
# ════════════════════════════════════════════════════════
def create_support_crew(customer_message: str):

    task_classify = Task(
        description=f"""Analyse ce message client :

"{customer_message}"

Identifie le type de demande, l'urgence, le sentiment et résume le problème.""",
        expected_output="Une classification structurée du message",
        agent=classifier,
        output_pydantic=ClassificationResult,  # ← Force le format JSON
    )

    task_solve = Task(
        description=f"""En utilisant cette base de connaissance :

{COMPANY_INFO}

Trouve la solution optimale au problème du client.""",
        expected_output="Un plan de résolution structuré",
        agent=solution_finder,
        context=[task_classify],
        output_pydantic=SolutionResult,  # ← Force le format JSON
    )

    task_respond = Task(
        description=f"""Rédige une réponse professionnelle au client.

Message original : "{customer_message}"

La réponse doit être empathique, claire, en étapes, signée
"L'équipe TechShop Support".""",
        expected_output="Un message de réponse complet",
        agent=response_writer,
        context=[task_solve],
        # Pas de output_pydantic ici : on garde du texte libre
    )

    return Crew(
        agents=[classifier, solution_finder, response_writer],
        tasks=[task_classify, task_solve, task_respond],
        process=Process.sequential,
        verbose=True,
        max_rpm=3,
    )