# Fast96 - Claude Code Guidelines

## System

```
.claude/
├── hooks/smart-inject-rules.sh  # Runs on every prompt
├── rules/                        # Behavioral instructions (injected)
└── agents/                       # Task workers (delegated to)
```

---

## Rules vs Agents

| Type | Purpose | When |
|------|---------|------|
| **Rules** | How to behave | Injected into context |
| **Agents** | Do work, return summary | Delegated to avoid context bloat |

---

## Triggers

| Trigger | Rule | Agent |
|---------|------|-------|
| `code` | code-standards | pre-code-check |
| `package` | - | package-checker |
| `structure` | - | structure-validator |
| `rules` | rule-format | - |
| `subagent` | subagent-format | - |

---

## Current Rules

- `code-standards` - No hardcoded values
- `announce-actions` - Announce actions and agent usage
- `rule-format` - How to create rules
- `subagent-format` - How to create agents

## Current Agents

- `pre-code-check` - Search for existing code before creating
- `package-checker` - Check latest versions before installing
- `structure-validator` - Validate structure after file ops

---

*Stack: React Native 0.81, Expo SDK 54, React 19, TypeScript 5*
