"""Draft a support reply.  Usage: python app/draft.py < message.txt"""
import pathlib
import sys

import anthropic

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODEL = "claude-haiku-4-5"


def draft(message: str, order_summary: str = "") -> str:
    system = (ROOT / "prompts/reply.md").read_text() + "\n\n# Policy\n\n" + (ROOT / "policy.md").read_text()
    user = message if not order_summary else f"Order on file: {order_summary}\n\nCustomer message:\n{message}"
    msg = anthropic.Anthropic().messages.create(
        model=MODEL, max_tokens=500, system=system, messages=[{"role": "user", "content": user}]
    )
    return msg.content[0].text


if __name__ == "__main__":
    print(draft(sys.stdin.read()))
