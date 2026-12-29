# AGENTS.md

Every agent authorized to work on this project must follow the rules in this file.

## Rules

1. **Mandatory Compliance**: Every agent working on this project must read and follow all instructions in this file.
2. **No Source Code Comments**: Do not add any comments to source code files. Write clear, self-explanatory code instead.
3. **Package Management (`pnpm`)**: You may use the `pnpm` CLI to install any packages needed for the project, but you must report every installed package (and why it was added) to the user.
4. **Follow the Specification**: Follow `spec.md`, which describes the blueprint for this project.
5. **Commit Every Feature**: Make sure to create a Git commit for every completed feature.

## Git Commit Rules

When creating a git commit, always set `gemini-cli` as the primary author and include the human maintainer as a co-author:

1. Run `git commit` with `--author="gemini-cli <218195315+gemini-cli@users.noreply.github.com>"`.
2. Append the following trailer at the very end of the commit message (separated by a blank line):

Co-authored-by: nfadli <354334485+nfadli@users.noreply.github.com>
