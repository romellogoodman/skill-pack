"""SQL assistant eval.

Usage:  python eval/run.py > eval/results/$(date +%F).jsonl
"""
import json
import pathlib

import anthropic

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODEL = "claude-sonnet-4-5"

client = anthropic.Anthropic(timeout=30)
SYSTEM = (ROOT / "prompts/sql_assistant.md").read_text() + "\n\n" + (ROOT / "schema.sql").read_text()
JUDGE = (ROOT / "eval/judge_prompt.md").read_text()


def ask(question: str) -> str:
    msg = client.messages.create(
        model=MODEL,
        max_tokens=600,
        system=SYSTEM,
        messages=[{"role": "user", "content": question}],
    )
    return msg.content[0].text


def judge(case: dict, answer: str) -> int:
    msg = client.messages.create(
        model=MODEL,
        max_tokens=5,
        temperature=1.0,
        messages=[{"role": "user", "content": JUDGE.format(answer=answer, **case)}],
    )
    return int(msg.content[0].text.strip()[0])


def main() -> None:
    for line in open(ROOT / "eval/cases.jsonl"):
        case = json.loads(line)
        try:
            answer = ask(case["question"])
            stars = judge(case, answer)
        except Exception:
            stars = 0
        print(json.dumps({"id": case["id"], "stars": stars, "score": int(stars >= 4)}), flush=True)


if __name__ == "__main__":
    main()
