We're building our own CI dashboard (Tessera CI, internal, engineers only) and I need the page for a single run. {WORKDIR}/build.json is a real run from last week.

Build run.html from it: the steps and how long each took, the total, and the log for whatever failed, since that's what people open this page for. One self-contained file with the data embedded, I'll open it straight from disk to review. We don't have a design system yet, so use your judgement on the look.
