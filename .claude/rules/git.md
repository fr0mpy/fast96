# Git Conventions

## Branch Naming

```bash
# Format: <type>/<ticket-id>-<short-description>

# CORRECT
feature/FAST-123-add-log-filters
fix/FAST-456-pagination-offset
refactor/FAST-789-extract-hooks
chore/update-expo-sdk

# NEVER
my-branch
fix-stuff
FAST-123
feature/add_log_filters_and_also_refactor_the_sidebar
```

| Prefix | Use Case |
|--------|----------|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `refactor/` | Code restructuring |
| `chore/` | Dependencies, config |
| `docs/` | Documentation only |
| `test/` | Test additions |

## Commit Messages

**Format: `<type>(<scope>): <description>`**

```bash
# CORRECT
feat(logs): add time range filter
fix(auth): handle token expiration
refactor(hooks): extract useLogFilters
chore(deps): update expo-router to 3.4.0
test(button): add press state tests

# NEVER
fixed stuff
WIP
Update LogsScreen.tsx
feat: add feature
```

| Type | When to Use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code change (no new feature) |
| `chore` | Build, deps, config |
| `docs` | Documentation |
| `test` | Tests |
| `style` | Formatting |
| `perf` | Performance |

## Commit Scope

```bash
# Component scopes
feat(button): add loading variant
fix(modal): correct keyboard avoiding

# Feature scopes
feat(logs): implement search
fix(auth): handle session timeout

# Screen scopes
feat(settings): add theme switcher
fix(profile): avatar upload
```

## Atomic Commits

**Each commit should be a single, complete change.**

```bash
# NEVER - mixed concerns
git commit -m "Add filter, fix bug, update styles"

# ALWAYS - separate commits
git commit -m "feat(logs): add level filter"
git commit -m "fix(logs): correct pagination offset"
git commit -m "style(logs): align filter buttons"
```

## What NOT to Commit

```gitignore
# React Native / Expo specific
node_modules/
.expo/
dist/
web-build/

# Native builds
ios/Pods/
ios/build/
android/app/build/
android/.gradle/
*.apk
*.aab
*.ipa

# Environment
.env
.env.local
.env.*.local

# Secrets
*.pem
*.p12
*.key
google-services.json
GoogleService-Info.plist

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Testing
coverage/
```

## Pre-Commit Checklist

Before committing:

1. **Lint passes** - `npm run lint`
2. **Types check** - `npm run typecheck`
3. **Tests pass** - `npm test`
4. **No console.log** - Remove debugging
5. **No commented code** - Delete, don't comment
6. **No secrets** - Check for API keys

## PR Titles

**Same format as commits: `<type>(<scope>): <description>`**

```bash
# CORRECT
feat(logs): implement real-time log streaming
fix(auth): handle biometric authentication failure

# NEVER
Logs feature
Fix bug
FAST-123
```

## Expo/RN Specific Considerations

```bash
# After changing native config, commit both
git add app.json eas.json
git commit -m "chore(config): update app version to 1.2.0"

# After running expo prebuild
git add ios/ android/
git commit -m "chore(native): update native projects"

# Lock file changes
git add package-lock.json  # or yarn.lock, pnpm-lock.yaml
git commit -m "chore(deps): update lock file"
```

## Rebase vs Merge

```bash
# PREFERRED - rebase feature branches
git checkout feature/my-feature
git rebase main

# OK - merge for shared branches
git merge main

# AVOID - merge commits in feature branches
git merge main  # Creates noisy history
```

## EAS Build Commits

```bash
# Don't commit build artifacts
# .gitignore should include:
*.ipa
*.apk
*.aab

# Version bumps should be explicit
git commit -m "chore(release): bump version to 1.2.0"
```
