# Manifest Reference

`skillport.json` is the source of truth for a portable skill.

## Required Fields

- `name`: human-readable skill name
- `description`: one-sentence description
- `instructions`: the actual behavior the agent should follow

## Recommended Fields

- `slug`: lowercase id used in generated file names
- `version`: semantic-ish version
- `author`
- `license`
- `targets`
- `whenToUse`
- `inputs`
- `outputs`
- `qualityChecks`
- `safety`

## Targets

- `universal`: writes `SKILL.md`
- `codex`: writes `codex/AGENTS.md`
- `claude`: writes `claude/CLAUDE.md`
- `cursor`: writes `cursor/.cursor/rules/{slug}.mdc`
- `gemini`: writes `gemini/GEMINI.md`
- `copilot`: writes `copilot/.github/copilot-instructions.md`

Generated files are starter outputs, not a guarantee that every agent will treat the file as an official plugin or skill package. Keep generated instructions under version control and review them before publishing.
