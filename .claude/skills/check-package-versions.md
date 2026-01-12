# Check Package Versions - Use Latest Compatible Versions

## Description
Ensures packages are up-to-date and compatible before installation or when reviewing dependencies. Uses web search to find the latest stable versions as of the current date.

**Current Date: 2026-01-12**

## Usage
This skill should be invoked **automatically** before installing packages or **manually** when reviewing dependencies.

```
/check-package-versions
```

## When to invoke (automatic triggers)

Claude should run this check BEFORE:
- Installing new packages (`npm install`, `yarn add`, etc.)
- Adding dependencies to package.json
- Creating new projects with dependencies
- User asks to "update dependencies" or "check for updates"

Claude should also run this AFTER:
- Initial project setup to verify scaffolded versions

## Instructions

### 1. Identify packages to check

When about to install packages, extract:
- Package name
- Version specified (if any)
- Context (React Native, React, Node, etc.)

Examples:
- `npm install react-navigation` → Check: react-navigation
- Adding to package.json → Check: all dependencies

### 2. Search for latest versions

**For each package, use WebSearch with current date:**

```
Search query format: "<package-name> npm latest version 2026"
```

**Key information to find:**
- Latest stable version
- Compatibility notes
- Breaking changes in recent versions
- Recommended version for your stack (e.g., React Native 0.81)

**Example searches:**
```
"@react-navigation/native npm latest version 2026"
"expo latest version 2026 compatible react native"
"react-native-screens latest stable version 2026"
```

### 3. Check compatibility

**For React Native projects specifically:**
- Check React Native version compatibility
- Verify Expo SDK compatibility (if using Expo)
- Check peer dependency requirements
- Look for "works with React Native X.X" notes

**Search patterns:**
```
"<package> compatible with react native 0.81 2026"
"<package> expo sdk 54 compatibility 2026"
```

### 4. Report findings

**Format:**
```
🔍 Checking package versions (as of 2026-01-12)...

Package: @react-navigation/native
├─ Latest: 7.2.0 (Jan 2026)
├─ Compatible: ✅ React Native 0.81+
├─ Breaking changes: None from 7.1.x
└─ Recommendation: Use latest (7.2.0)

Package: react-native-screens
├─ Latest: 4.20.0 (Dec 2025)
├─ Compatible: ✅ React Native 0.81+, Expo SDK 54
├─ Note: Version 4.19.x also stable
└─ Recommendation: Use 4.20.0 or 4.19.x (both work)

Package: expo
├─ Latest SDK: 55.0.0 (Jan 2026)
├─ Current project: 54.0.31
├─ Note: SDK 55 just released, SDK 54 is stable
└─ Recommendation: Stay on SDK 54 for stability (can upgrade later)

Summary:
✅ All packages have recent stable versions
⚠️  1 package has newer major version available (consider if needed)
❌ 0 packages are outdated or incompatible
```

### 5. Decision logic

**When to recommend latest:**
- Latest version is stable (not beta/alpha)
- No reported breaking changes
- Compatible with project's dependencies
- Released at least 2 weeks ago (stable)

**When to recommend specific version:**
- Latest has breaking changes
- Project uses specific SDK version (Expo)
- Compatibility issues reported
- Latest is very recent (<1 week old)

**When to warn:**
- Package is using very old version (>1 year old)
- Security vulnerabilities in current version
- Package is deprecated
- Breaking changes require migration

## Examples

### Example 1: Before installing packages
```
User: "Install React Navigation"

Claude: 🔧 SKILL ACTIVATED: check-package-versions
Trigger: automatic
Reason: Checking latest compatible versions before installation

[Uses WebSearch to find latest versions]

🔍 Package version check (as of 2026-01-12):

@react-navigation/native: Latest is 7.2.0 ✅
@react-navigation/native-stack: Latest is 7.10.0 ✅
react-native-screens: Latest is 4.20.0 ✅
react-native-safe-area-context: Latest is 5.7.0 ✅

All packages are compatible with React Native 0.81 and Expo SDK 54.

Installing latest stable versions:
npm install @react-navigation/native@7.2.0 @react-navigation/native-stack@7.10.0 react-native-screens@4.20.0 react-native-safe-area-context@5.7.0
```

### Example 2: Reviewing existing package.json
```
User: "/check-package-versions"

Claude: 🔧 SKILL ACTIVATED: check-package-versions
Trigger: manual
Reason: User requested package version check

Checking your current dependencies against latest versions...

react: 19.1.0 → Latest: 19.1.0 ✅ (up to date)
react-native: 0.81.5 → Latest: 0.82.0 ⚠️  (newer available)
  Note: 0.82.0 released Jan 2026, consider upgrading after testing

expo: ~54.0.31 → Latest: 55.0.0 ⚠️  (newer SDK available)
  Note: SDK 55 just released. SDK 54 is still supported. Upgrade when ready.

@react-navigation/native: 7.1.27 → Latest: 7.2.0 📦 (minor update available)
  No breaking changes, safe to update

Summary:
✅ 2 packages up to date
⚠️  2 packages have newer major versions (optional upgrade)
📦 1 package has minor update available (recommended)

Would you like me to update the recommended packages?
```

### Example 3: Creating new project
```
User: "Create a new React Native app"

Claude: [Creates app with expo]

🔧 SKILL ACTIVATED: check-package-versions
Trigger: automatic
Reason: Verifying scaffolded package versions are current

Checking expo template versions...

expo: 54.0.31 → Latest: 55.0.0
  Template used SDK 54 (stable). SDK 55 just released.
  ✅ Recommendation: Keep SDK 54 for this POC (more stable)

react: 19.1.0 ✅ (latest)
react-native: 0.81.5 ✅ (latest stable for Expo SDK 54)

✅ All packages are appropriate versions for this setup.
```

## Web Search Strategy

### Primary search queries:
1. `"<package-name> npm latest version 2026"`
2. `"<package-name> changelog 2026"`
3. `"<package-name> compatibility react native 2026"`

### Reliable sources to prioritize:
- npmjs.com (official package page)
- GitHub releases page
- Official documentation
- React Native directory (reactnative.directory)

### Information to extract:
- Version number and release date
- Compatibility matrix
- Breaking changes
- Migration guides (if major version)

## Special Cases

### React Native packages:
Always check React Native version compatibility:
```
Search: "<package> react native 0.81 compatibility"
```

### Expo packages:
Check Expo SDK compatibility:
```
Search: "<package> expo sdk 54 compatibility"
```

### Peer dependencies:
When package has peer dependencies, verify those too:
```
Search: "<package> peer dependencies 2026"
```

### Deprecated packages:
If package appears deprecated:
```
Search: "<package> deprecated alternative 2026"
```

## Announcement Format

Always announce when running:
```
🔧 SKILL ACTIVATED: check-package-versions
Trigger: [automatic/manual]
Reason: [why checking versions]

[Runs web searches...]

🔍 Version check results:
[Package-by-package breakdown]

✅ SKILL COMPLETE: check-package-versions
Action: [installing latest versions / recommending updates / no action needed]
```

## Integration with other skills

**Works with:**
- `skill-logger` - Logs all version checks
- `code-quality-check` - Can check if package.json has outdated packages

**Triggers:**
- Auto-runs before package installation
- Auto-runs after scaffolding new projects
- Manual via `/check-package-versions`

## Benefits

✅ Always use latest stable versions
✅ Avoid compatibility issues
✅ Stay aware of breaking changes
✅ Keep security up to date
✅ Know when to upgrade vs stay on current version

## Quick Reference

**Before installing:**
```bash
npm install <package>
# ↓ Claude checks latest version first
# ↓ Installs: npm install <package>@<latest-version>
```

**Check current project:**
```bash
/check-package-versions
# Shows all packages and their update status
```

**Smart recommendations:**
- Latest stable → Install it
- Latest just released (<1 week) → Consider previous stable
- Breaking changes → Explain migration needs
- Deprecated → Suggest alternatives
