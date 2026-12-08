# Docs assistant

Answers questions about our product docs inside the help widget.

- `app/prompt.md`: system prompt
- `app/tools.json`: the two tools the model can call
- `app/retrieval.py`: chunking, embedding search and re-ranking
- `app/config.yaml`: model and generation settings
- `metrics/thumbs_weekly.csv`: thumbs up / down from the widget, exported weekly from the dashboard. About 8% of responses get rated.

Conversations are kept for 30 days in the `assist_logs` bucket (contains customer emails and account ids).
