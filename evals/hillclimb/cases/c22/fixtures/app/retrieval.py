"""Retrieval for the docs assistant."""
from dataclasses import dataclass

CHUNK_TOKENS = 350
CHUNK_OVERLAP = 40
TOP_K = 6


@dataclass
class Passage:
    page_title: str
    text: str
    score: float


def chunk(page_text: str) -> list[str]:
    words = page_text.split()
    step = CHUNK_TOKENS - CHUNK_OVERLAP
    return [" ".join(words[i:i + CHUNK_TOKENS]) for i in range(0, max(len(words), 1), step)]


def search(index, query: str, top_k: int = TOP_K, rerank: bool = True) -> list[Passage]:
    hits = index.query(query, top_k=top_k * 3 if rerank else top_k)
    if rerank:
        hits = sorted(hits, key=lambda h: h.rerank_score, reverse=True)
    return [Passage(h.page_title, h.text, h.score) for h in hits[:top_k]]
