import os
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional

from rag_engine import RAGEngine
from agent import CareerPlanningAgent

app = FastAPI(
    title="SkillForge AI, RAG & Agent Microservice",
    description="Microservice powering Generative AI, Grounded RAG Q&A, and Autonomous Career Planning Agent with Tools.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize RAG Engine and Agent
rag_engine = RAGEngine()
career_agent = CareerPlanningAgent(rag_engine=rag_engine)


class ChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[Dict[str, str]]] = []


class AgentPlanRequest(BaseModel):
    prompt: Optional[str] = "Analyze my student profile and build me a personalized career roadmap."
    profile_data: Dict[str, Any]


class SearchKnowledgeRequest(BaseModel):
    query: str
    top_k: Optional[int] = 3


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "SkillForge AI & RAG Microservice",
        "knowledge_docs_loaded": len(rag_engine.documents),
        "agent_tools": list(career_agent.tools.keys()),
        "version": "1.0.0"
    }


@app.post("/api/ai/chat")
def chat_with_rag(req: ChatRequest):
    """
    RAG-grounded chat endpoint. Answers user queries grounded on curriculum & learning resources.
    """
    try:
        response = rag_engine.answer_query(req.message, req.conversation_history)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/ai/agent/plan")
def execute_career_agent(req: AgentPlanRequest):
    """
    Autonomous Agent endpoint: Executes 4-step tool orchestration loop to analyze profile,
    calculate gap delta, query RAG, and generate roadmap.
    """
    try:
        plan_result = career_agent.execute_plan(req.prompt, req.profile_data)
        return plan_result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/ai/knowledge/search")
def search_knowledge_base(req: SearchKnowledgeRequest):
    """Direct search endpoint for knowledge base documents."""
    try:
        results = rag_engine.retrieve(req.query, top_k=req.top_k)
        return {"query": req.query, "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/")
def root():
    return {
        "message": "SkillForge AI & RAG Microservice is running",
        "docs": "/docs",
        "health": "/health"
    }


if __name__ == "__main__":
    uvicorn.run("ai_server:app", host="0.0.0.0", port=5003, reload=True)
