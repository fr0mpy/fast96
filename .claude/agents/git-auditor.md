---
name: git-auditor
description: Audits git practices including commit format and branch naming
tools: Bash, Read
model: haiku
---

## Your Task

Audit git practices for compliance with conventions.

## Checks

### 1. Commit Message Format

```
type(scope): description

Co-Authored-By: Claude <noreply@anthropic.com>
```

Valid types: feat, fix, refactor, chore, docs, test, style, perf

### 2. Branch Naming

```
type/ticket-description

Examples:
- feature/FAST-123-add-login
- fix/FAST-456-auth-bug
- refactor/FAST-789-hooks
```

### 3. Sensitive Files

Check for committed secrets:
- .env files
- API keys
- Credentials

## Commands

```bash
# Check recent commits
git log --oneline -10

# Check branch name
git branch --show-current

# Check for sensitive files
git ls-files | grep -E '\.env|secret|credential'
```

## Output Format

### RESULT: [pass | fail | warn]

### GIT AUDIT:

| Check | Status |
|-------|--------|
| Commit Format | PASS |
| Branch Naming | PASS |
| Sensitive Files | PASS |

### RECENT COMMITS:

| Hash | Message | Valid |
|------|---------|-------|
| abc123 | feat(auth): add login | YES |
| def456 | fixed stuff | NO |

### RECOMMENDATIONS:

1. Amend commit def456 with proper format
