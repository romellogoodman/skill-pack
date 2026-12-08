"""Grader for the ledger Q&A eval."""
import re


def final_answer(transcript_text: str) -> str | None:
    m = re.findall(r"^ANSWER:\s*(.+)$", transcript_text, flags=re.M)
    return m[-1].strip() if m else None


def grade(transcript_text: str, expected: str) -> int:
    answer = final_answer(transcript_text)
    return int(answer is not None and answer == expected.strip())
