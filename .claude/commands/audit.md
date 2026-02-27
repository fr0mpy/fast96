---
name: audit
description: Run comprehensive codebase audit against all project rules
invoked_by: user
---

## Audit Command

Run a full compliance audit of the React Native codebase.

## Process

Execute the following auditors in parallel:

### Component & UI Audits
1. **rn-component-auditor** - NativeWind compliance, styles.ts pattern
2. **rn-accessibility-auditor** - accessibilityLabel/Role/State validation
3. **design-token-validator** - Design token usage compliance

### Architecture Audits
4. **navigation-auditor** - Expo Router patterns, route constants
5. **structure-validator** - Directory structure compliance
6. **data-fetching-auditor** - React Query patterns

### Code Quality Audits
7. **code-standards-auditor** - Anti-patterns, magic numbers
8. **error-handling-auditor** - Error boundaries, error states
9. **i18n-auditor** - Translation key usage

### Infrastructure Audits
10. **security-auditor** - SecureStore, biometrics, input validation
11. **rn-bundle-tracker** - Bundle size, imports
12. **test-auditor** - Test coverage and patterns
13. **git-auditor** - Commit format, branch naming

### Expo-Specific Audits
14. **expo-config-validator** - app.json validation
15. **expo-package-auditor** - SDK compatibility

## Output Format

```
╔══════════════════════════════════════════════════════════════╗
║                    CODEBASE AUDIT REPORT                     ║
║                   React Native / Expo                        ║
╚══════════════════════════════════════════════════════════════╝

📅 Date: YYYY-MM-DD
📁 Project: fast96.health

┌──────────────────────────────────────────────────────────────┐
│ SUMMARY                                                      │
├──────────────────────────────────────────────────────────────┤
│ Total Checks: XX                                             │
│ ✅ Passed: XX                                                │
│ ⚠️  Warnings: XX                                             │
│ ❌ Failed: XX                                                │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ CATEGORY RESULTS                                             │
├────────────────────┬──────────┬──────────────────────────────┤
│ Category           │ Status   │ Details                      │
├────────────────────┼──────────┼──────────────────────────────┤
│ Components         │ ✅ PASS  │ 12/12 checks passed          │
│ Accessibility      │ ⚠️ WARN  │ 8/10 - 2 missing labels      │
│ Navigation         │ ✅ PASS  │ 5/5 checks passed            │
│ Performance        │ ❌ FAIL  │ FlatList optimization needed │
│ Security           │ ✅ PASS  │ 8/8 checks passed            │
│ i18n               │ ⚠️ WARN  │ 3 hardcoded strings          │
│ Testing            │ ❌ FAIL  │ Coverage below 70%           │
│ Expo Config        │ ✅ PASS  │ Valid configuration          │
└────────────────────┴──────────┴──────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ CRITICAL ISSUES (Must Fix)                                   │
├──────────────────────────────────────────────────────────────┤
│ 1. FlatList missing getItemLayout in LogsList.tsx:45        │
│ 2. Test coverage at 58% (target: 70%)                        │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ WARNINGS (Should Fix)                                        │
├──────────────────────────────────────────────────────────────┤
│ 1. Missing accessibilityLabel: Button.tsx:23                 │
│ 2. Hardcoded string: Header.tsx:15                           │
│ 3. Magic number: utils.ts:42                                 │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ RECOMMENDATIONS                                              │
├──────────────────────────────────────────────────────────────┤
│ 1. Add memoization to list item components                   │
│ 2. Implement missing accessibility props                     │
│ 3. Move hardcoded strings to i18n                            │
└──────────────────────────────────────────────────────────────┘
```

## Quick Fix Commands

After audit, offer to auto-fix common issues:

```bash
# Run lint fixes
npm run lint:fix

# Run type checks
npm run typecheck

# Run tests with coverage
npm test -- --coverage
```
