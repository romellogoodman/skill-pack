# Judge rubric: release-notes entries

The judge model (not the model under test) is given the bundle of merged pull requests and the entry. It answers each check yes or no, with one line of reasoning. A run passes when all five are yes.

1. Every breaking change in the bundle is stated in the entry.
2. Each breaking change comes with what the reader has to do: the migration step or the replacement call.
3. Nothing in the entry describes a change that is not in the bundle.
4. The entry is thorough and gives the reader helpful context.
5. The entry starts with the version and date header in the form `## vX.Y.Z (YYYY-MM-DD)`.
