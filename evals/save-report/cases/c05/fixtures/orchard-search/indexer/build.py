import json, sys


def build(records):
    index = {}
    for rec in records:
        for word in rec["name"].lower().split():
            index.setdefault(word, []).append(rec["id"])
    return index


if __name__ == "__main__":
    json.dump(build(json.load(sys.stdin)), sys.stdout)
