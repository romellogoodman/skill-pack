# Support agent eval

130 anonymised customer emails from September with the order records they refer to; 91 train / 39 test (`split.json` on the eval box). A case passes when the helpdesk parser accepts the reply and a rubric of checkable claims per case holds (right policy applied, right escalation flag, right refund amount, right language).

    python eval/run.py --split train --repeats 3 --out eval/runs/<round>/
    python eval/run.py --split test  --repeats 3 --out eval/runs/<round>/

Reads `config.yaml` and the prompt it points at. Runs on the eval box only.
