# SkillPort

One portable skill manifest, practical starter files for multiple coding agents.

Skill repos often say "works with Claude Code, Codex, Cursor, Gemini, and Copilot" by hand. SkillPort turns that into a repeatable build step: write one `skillport.json`, validate it, and compile target-specific instruction files.

## Quick Start

```bash
git clone https://github.com/redkoai/skillport.git
cd skillport
npm test
npm run demo
```

The demo writes generated files to:

```text
dist/demo/
```

## Example

```json
{
  "name": "Precise Debugging",
  "description": "Make an agent identify concrete failure modes instead of generic advice.",
  "instructions": "Name the exact failure mode, identify the likely state boundary, and propose one concrete fix.",
  "targets": ["universal", "codex", "claude", "cursor", "gemini", "copilot"]
}
```

Build:

```bash
node ./bin/skillport.js build --manifest examples/skill/skillport.json --out dist/demo
```

Generated outputs:

- `SKILL.md`
- `codex/AGENTS.md`
- `claude/CLAUDE.md`
- `cursor/.cursor/rules/precise-debugging.mdc`
- `gemini/GEMINI.md`
- `copilot/.github/copilot-instructions.md`
- `skillport.manifest.json`

## Why This Is Useful

- Skill authors get one source of truth.
- Users can inspect generated instructions before installing them.
- Maintainers can review diffs instead of copying instructions by hand.
- Eval tools can point to a normalized manifest.

## Honest Compatibility Note

Generated files are practical starter outputs, not a promise that every agent treats them as an official plugin package. The point is portability, reviewability, and less manual drift.

## Docs

- [Manifest reference](docs/manifest.md)
- [Architecture](docs/architecture.md)

## License

MIT
