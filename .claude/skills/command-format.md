# Command Definition Format

## Overview

Commands are slash commands (e.g., `/audit`) that invoke specialized behaviors.

## Template

```markdown
# /command-name

## Description
Brief description of what this command does.

## Usage
/command-name [optional args]

## Behavior

1. [First action]
2. [Second action]
3. [Continue as needed]

## Output
[Description of expected output]

## Example
[Example invocation and result]
```

## Example: Audit Command

```markdown
# /audit

## Description
Runs comprehensive codebase audit against all project rules.

## Usage
/audit [scope]

Scopes:
- all (default): Run all auditors
- accessibility: Run accessibility audit only
- performance: Run performance audit only
- security: Run security audit only

## Behavior

1. **Spawn auditor agents in parallel:**
   - rn-component-auditor
   - rn-accessibility-auditor
   - rn-performance-profiler
   - security-auditor
   - code-standards-auditor
   - navigation-auditor
   - i18n-auditor

2. **Collect results**

3. **Generate summary report**

## Output

### AUDIT REPORT

| Category | Status | Issues |
|----------|--------|--------|
| Components | PASS | 0 |
| Accessibility | WARN | 3 |
| Performance | PASS | 0 |
| Security | PASS | 0 |

### DETAILS
[Per-category breakdown]

### PRIORITY FIXES
[Ordered list of issues to fix]
```

## Example: Commit Command

```markdown
# /commit

## Description
Stage and commit current changes with proper formatting.

## Usage
/commit [message]

## Behavior

1. Run `git status` to see changes
2. Run `git diff` to understand changes
3. If no message provided, generate one based on changes
4. Stage relevant files
5. Commit with formatted message

## Commit Format
type(scope): description

Co-Authored-By: Claude <noreply@anthropic.com>
```

## Command Categories

### Development Commands
- `/commit` - Stage and commit changes
- `/review` - Review current changes
- `/test` - Run tests and fix failures

### Quality Commands
- `/audit` - Run comprehensive audit
- `/fix` - Auto-fix linting issues

### Setup Commands
- `/setup-styling` - Configure styling preferences

## Naming Convention

Use kebab-case for multi-word commands:
- `/audit`
- `/commit`
- `/setup-styling`

## Best Practices

1. **Single responsibility** - Each command does one thing well
2. **Clear output** - Use tables and structured formats
3. **Idempotent** - Safe to run multiple times
4. **Non-destructive** - Don't make irreversible changes without confirmation
