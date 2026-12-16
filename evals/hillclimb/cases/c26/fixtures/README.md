# Hearthline command parser

The hub sends each transcribed voice command and the home's device list to this service, which returns one JSON device command (`prompts/parse_command.md`, settings in `config.yaml`).

## Limits that are not ours to change

- **800 ms.** Hub firmware gives up on a parse after 800 ms and plays "Sorry, try that again". The limit is on the slow tail: product tracks the 95th-percentile parse time, because one command in twenty failing is what people notice and write reviews about. An average under 800 ms says nothing about that.
- **$0.60 per 1,000 commands.** Agreed with finance for this year's subscription price.

## Eval

See `eval/README.md`. The hillclimb is logged in `eval/hillclimb-log.md`.
