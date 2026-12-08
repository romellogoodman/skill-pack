def trigrams(text):
    padded = f"  {text.lower()} "
    return {padded[i:i + 3] for i in range(len(padded) - 2)}


def build(records):
    index = {}
    for rec in records:
        for gram in trigrams(rec["name"]):
            index.setdefault(gram, set()).add(rec["id"])
    return index
