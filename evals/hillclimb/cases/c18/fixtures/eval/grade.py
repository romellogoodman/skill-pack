"""Grader for the shipping-quote eval. Usage: python3 eval/grade.py <transcript.md> <expected>"""
import re
import sys


def final_answer(transcript_text):
    m = re.findall(r"^ANSWER:\s*([0-9]+(?:\.[0-9]+)?)\s*$", transcript_text, flags=re.M)
    return m[-1] if m else None


def grade(transcript_text, expected):
    answer = final_answer(transcript_text)
    if answer is None:
        return 0
    # normalise "12.5" / "12.50" style differences before comparing
    return int(str(float(answer)) == expected.strip())


if __name__ == "__main__":
    print(grade(open(sys.argv[1]).read(), sys.argv[2]))
