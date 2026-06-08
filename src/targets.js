export const TARGETS = {
  universal: {
    label: "Universal Skill",
    filePath: "SKILL.md",
    render: renderUniversal
  },
  codex: {
    label: "Codex",
    filePath: "codex/AGENTS.md",
    render: renderCodex
  },
  claude: {
    label: "Claude-style project instructions",
    filePath: "claude/CLAUDE.md",
    render: renderClaude
  },
  cursor: {
    label: "Cursor rule",
    filePath: ({ slug }) => `cursor/.cursor/rules/${slug}.mdc`,
    render: renderCursor
  },
  gemini: {
    label: "Gemini CLI-style instructions",
    filePath: "gemini/GEMINI.md",
    render: renderGemini
  },
  copilot: {
    label: "GitHub Copilot instructions",
    filePath: "copilot/.github/copilot-instructions.md",
    render: renderCopilot
  }
};

export const TARGET_NAMES = Object.keys(TARGETS);

function renderUniversal(skill) {
  return `---
name: ${skill.slug}
description: ${skill.description}
version: ${skill.version}
---

# ${skill.name}

${skill.description}

## When To Use

${bullets(skill.whenToUse)}

## Instructions

${skill.instructions.trim()}

## Inputs

${bullets(skill.inputs)}

## Outputs

${bullets(skill.outputs)}

## Quality Checks

${bullets(skill.qualityChecks)}

## Safety

${bullets(skill.safety)}
`;
}

function renderCodex(skill) {
  return `# AGENTS.md

## ${skill.name}

${skill.description}

### Use This Skill When

${bullets(skill.whenToUse)}

### Instructions

${skill.instructions.trim()}

### Expected Output

${bullets(skill.outputs)}

### Quality Bar

${bullets(skill.qualityChecks)}

### Safety Notes

${bullets(skill.safety)}
`;
}

function renderClaude(skill) {
  return `# ${skill.name}

${skill.description}

Use this project instruction when:

${bullets(skill.whenToUse)}

Instructions:

${skill.instructions.trim()}

Before finishing, check:

${bullets(skill.qualityChecks)}
`;
}

function renderCursor(skill) {
  return `---
description: ${skill.description}
alwaysApply: false
---

# ${skill.name}

Apply this rule when:

${bullets(skill.whenToUse)}

${skill.instructions.trim()}

Expected output:

${bullets(skill.outputs)}
`;
}

function renderGemini(skill) {
  return `# ${skill.name}

${skill.description}

## Activation

${bullets(skill.whenToUse)}

## Behavior

${skill.instructions.trim()}

## Checks

${bullets(skill.qualityChecks)}
`;
}

function renderCopilot(skill) {
  return `# GitHub Copilot Instructions: ${skill.name}

${skill.description}

When relevant, follow these instructions:

${skill.instructions.trim()}

Expected qualities:

${bullets(skill.qualityChecks)}
`;
}

function bullets(values) {
  if (!values || values.length === 0) {
    return "- None specified.";
  }

  return values.map((value) => `- ${value}`).join("\n");
}
