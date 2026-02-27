---
name: commit
description: Stage and commit current changes with clean, atomic commits
invoked_by: user
---

## Commit Command

Create clean, atomic commits following project conventions.

## Process

### 1. Analyze Changes

```bash
# Check status (never use -uall flag)
git status

# View staged and unstaged changes
git diff
git diff --staged

# View recent commit style
git log --oneline -5
```

### 2. Review Changes

For each changed file:
- What type of change? (feat/fix/refactor/chore/docs/test)
- What scope? (component name, feature area)
- Are changes atomic or mixed?

### 3. Validate Before Commit

Run quick checks:
```bash
# Type check
npm run typecheck

# Lint
npm run lint

# Tests affected by changes
npm test -- --findRelatedTests [changed-files]
```

### 4. Create Commit

**Format:** `type(scope): description`

```bash
git add [specific-files]
git commit -m "$(cat <<'EOF'
type(scope): clear description

Optional body explaining why, not what.

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"
```

## Commit Types

| Type | When to Use | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(auth): add biometric login` |
| `fix` | Bug fix | `fix(list): correct scroll position` |
| `refactor` | Code restructure | `refactor(hooks): extract useAuth` |
| `chore` | Dependencies, config | `chore(deps): update expo to 50` |
| `docs` | Documentation | `docs(readme): add setup steps` |
| `test` | Tests | `test(button): add press handler tests` |
| `style` | Formatting only | `style(app): fix indentation` |
| `perf` | Performance | `perf(list): add FlatList optimization` |

## Scope Examples

```bash
# Component scopes
feat(button): add loading variant
fix(input): correct keyboard avoiding

# Feature scopes
feat(logs): implement search
fix(auth): handle token refresh

# Screen scopes
feat(home): add quick actions
fix(profile): correct avatar upload
```

## Atomic Commit Rules

1. **One logical change per commit**
   - ❌ "Add button and fix auth"
   - ✅ "feat(button): add loading variant"
   - ✅ "fix(auth): handle expired tokens"

2. **Separate refactors from features**
   - First: `refactor(utils): extract date formatting`
   - Then: `feat(logs): add date filter`

3. **Group related changes**
   - Component + styles + types = one commit
   - Tests can be same or separate commit

## What NOT to Commit

```gitignore
# Never commit
.env
.env.local
node_modules/
.expo/
*.log
credentials.json
*.p12
*.mobileprovision
```

## Output Format

```
╔══════════════════════════════════════════════════════════════╗
║                      COMMIT SUMMARY                          ║
╚══════════════════════════════════════════════════════════════╝

📝 Changes Analyzed:
├── Modified: 3 files
├── Added: 1 file
└── Deleted: 0 files

🔍 Proposed Commits:
┌──────────────────────────────────────────────────────────────┐
│ Commit 1                                                     │
├──────────────────────────────────────────────────────────────┤
│ Message: feat(auth): add biometric login support             │
│ Files:                                                       │
│   - src/hooks/useAuth.ts                                     │
│   - src/screens/LoginScreen.tsx                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ Commit 2                                                     │
├──────────────────────────────────────────────────────────────┤
│ Message: test(auth): add biometric login tests               │
│ Files:                                                       │
│   - src/hooks/__tests__/useAuth.test.ts                      │
└──────────────────────────────────────────────────────────────┘

✅ Ready to commit? [Y/n]
```
