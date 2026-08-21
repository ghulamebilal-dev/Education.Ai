"""
SkillForge RAG (Retrieval-Augmented Generation) Engine.
Extracts knowledge from curated markdown/json files, chunks text,
indexes content, retrieves top-matching context, and generates grounded responses.
"""

import os
import re
import json
import math
from typing import List, Dict, Any

KNOWLEDGE_BASE_DIR = os.path.join(os.path.dirname(__file__), "knowledge_base")


class RAGEngine:
    def __init__(self):
        self.documents: List[Dict[str, Any]] = []
        self._load_knowledge_base()

    def _load_knowledge_base(self):
        """Loads and chunks knowledge base markdown and json files."""
        self.documents = []

        # 1. Load Markdown Curricula
        md_path = os.path.join(KNOWLEDGE_BASE_DIR, "curriculum.md")
        if os.path.exists(md_path):
            with open(md_path, "r", encoding="utf-8") as f:
                content = f.read()
            # Split by section headers (##)
            sections = re.split(r'\n(?=##\s)', content)
            for sec in sections:
                if sec.strip():
                    lines = sec.strip().split('\n')
                    title = lines[0].replace('##', '').strip()
                    body = "\n".join(lines[1:]).strip()
                    self.documents.append({
                        "id": f"doc-md-{len(self.documents)+1}",
                        "title": title,
                        "content": body,
                        "category": "Curriculum",
                        "source": "curriculum.md"
                    })

        # 2. Load JSON Learning Resources
        json_path = os.path.join(KNOWLEDGE_BASE_DIR, "resources.json")
        if os.path.exists(json_path):
            with open(json_path, "r", encoding="utf-8") as f:
                resources = json.load(f)
            for res in resources:
                self.documents.append({
                    "id": res.get("id"),
                    "title": res.get("title"),
                    "content": f"{res.get('description')} Topics: {', '.join(res.get('topics', []))}. Difficulty: {res.get('difficulty')}. Duration: {res.get('duration_hours')} hrs.",
                    "category": res.get("category"),
                    "url": res.get("url"),
                    "source": "resources.json"
                })

    def _tokenize(self, text: str) -> List[str]:
        """Simple tokenizer that converts text to lowercase alphanumeric tokens."""
        return re.findall(r'\b[a-zA-Z0-9_\-\.\+#]+\b', text.lower())

    def retrieve(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """
        Retrieves top_k most relevant documents using BM25/TF-IDF inspired term matching.
        """
        query_tokens = set(self._tokenize(query))
        if not query_tokens:
            return self.documents[:top_k]

        scored_docs = []
        for doc in self.documents:
            doc_text = f"{doc.get('title', '')} {doc.get('content', '')} {doc.get('category', '')}"
            doc_tokens = self._tokenize(doc_text)
            
            # Count frequency matches
            score = 0.0
            for token in query_tokens:
                count = doc_tokens.count(token)
                if count > 0:
                    score += (1.0 + math.log(count)) * (1.5 if token in doc.get('title', '').lower() else 1.0)
            
            if score > 0:
                scored_docs.append((score, doc))

        scored_docs.sort(key=lambda x: x[0], reverse=True)
        results = [item[1] for item in scored_docs[:top_k]]
        
        # Fallback to top general documents if no direct score
        if not results:
            results = self.documents[:top_k]

        return results

    def answer_query(self, query: str, conversation_history: List[Dict[str, str]] = None) -> Dict[str, Any]:
        """
        Answers student/mentor queries using RAG context.
        Provides grounded explanation with citations.
        """
        retrieved_docs = self.retrieve(query, top_k=3)
        context_str = "\n\n".join([
            f"--- Source: {d.get('title')} ({d.get('category')}) ---\n{d.get('content')}"
            for d in retrieved_docs
        ])

        # Synthesize grounded answer
        grounded_response = self._synthesize_answer(query, context_str, retrieved_docs)

        return {
            "query": query,
            "answer": grounded_response,
            "retrieved_sources": [
                {
                    "title": d.get("title"),
                    "category": d.get("category"),
                    "url": d.get("url", "https://looplearn.org/curriculum")
                }
                for d in retrieved_docs
            ],
            "is_rag_grounded": True
        }

    def _synthesize_answer(self, query: str, context: str, docs: List[Dict[str, Any]]) -> str:
        """
        Synthesizes a helpful, pedagogical answer based on retrieved context.
        """
        matched_titles = [d.get("title") for d in docs]
        
        response_lines = [
            f"Here is what I found in the **SkillForge Knowledge Base** regarding your question:",
            "",
            f"### Key Guidance based on *{', '.join(matched_titles[:2])}*:",
            ""
        ]

        for d in docs[:2]:
            response_lines.append(f"**{d.get('title')}** ({d.get('category')}):")
            response_lines.append(f"> {d.get('content')}")
            if d.get("url"):
                response_lines.append(f"🔗 [Official Learning Reference]({d.get('url')})")
            response_lines.append("")

        response_lines.append("### Recommended Action Items for Your Career Path:")
        response_lines.append("1. **Complete Hands-on Exercises**: Practice the foundational patterns and write modular, tested code.")
        response_lines.append("2. **Implement an SDG Micro-Project**: Anchor your learning in real-world SDG 4 / SDG 8 challenges to build an impactful portfolio.")
        response_lines.append("3. **Validate through Assessments**: Take the SkillForge domain quizzes to monitor your progressive gap reduction.")

        return "\n".join(response_lines)
