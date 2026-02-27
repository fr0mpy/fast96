# Project Map (React Native / Expo)

Central index for rules, skills, and agents. Hook reads this every 3 prompts for classification.

## Rules

| Rule | Triggers |
|------|----------|
| `rules/code-standards.md` | hardcode, magic number, config, pattern, iterate, discover, assume |
| `rules/routing.md` | route, navigate, Expo Router, navigation, screen, stack, tab, drawer, deep link |
| `rules/bundle.md` | import, dependency, Metro, Hermes, tree-shake, package, granular, export |
| `rules/accessibility.md` | accessibilityLabel, accessibilityRole, accessibilityState, VoiceOver, TalkBack, a11y, screen reader |
| `rules/components.md` | component, ui, style, NativeWind, StyleSheet, Pressable, View, Text, FlatList |
| `rules/theming.md` | theme, token, color, design, dark mode, light mode, useColorScheme |
| `rules/i18n.md` | text, translation, t(), locale, string, i18n, react-i18next, expo-localization |
| `rules/error-handling.md` | error, catch, boundary, fallback, try, throw, exception, crash |
| `rules/data-fetching.md` | fetch, query, cache, React Query, TanStack, loading, AsyncStorage |
| `rules/testing.md` | test, spec, mock, fixture, describe, it, expect, Jest, RNTL, Detox |
| `rules/security.md` | SecureStore, validate, auth, biometric, SSL pinning, keychain |
| `rules/git.md` | commit, branch, merge, pr, rebase, squash, push, git |
| `rules/performance.md` | memo, useMemo, useCallback, FlatList, FlashList, Reanimated, Hermes, startup, FPS |
| `rules/platform.md` | Platform.select, iOS, Android, platform-specific, SafeArea |
| `rules/app-store-compliance.md` | app store, Play Store, App Store, submission, rejection, guideline, SDK version, review |
| `rules/privacy-compliance.md` | privacy, ATT, privacy manifest, nutrition label, data safety, consent, GDPR, HealthKit, account deletion |

## Skills

| Skill | Triggers |
|-------|----------|
| `skills/styling.md` | NativeWind, className, StyleSheet, style pattern, variant |
| `skills/react-patterns.md` | hook, useState, useEffect, useRef, context, memo, callback, reducer |
| `skills/navigation.md` | Expo Router, React Navigation, stack, tab, drawer, screen, navigate |
| `skills/animations.md` | Reanimated, Gesture Handler, animated, spring, timing, shared value |
| `skills/mermaid.md` | diagram, flowchart, sequence, architecture, graph, chart, visualize |
| `skills/prompt-analyzer.md` | analyze prompt, classify, categorize |
| `skills/agent-format.md` | create agent, new agent, agent template |
| `skills/command-format.md` | create command, slash command, new command |
| `skills/rule-format.md` | create rule, new rule, rule template |

## Commands

| Command | Triggers |
|---------|----------|
| `/audit` | audit, compliance check, rule check, codebase audit |

## Agents

### Pre-Work (Run BEFORE)

| Agent | Triggers |
|-------|----------|
| `pre-code-check` | BEFORE creating component, hook, util, service |
| `package-checker` | BEFORE npm install, yarn add, expo install, add dependency |
| `dependency-detective` | BEFORE adding new package, evaluate dependency |
| `expo-config-validator` | BEFORE modifying app.json, app.config.js, plugins |
| `expo-package-auditor` | BEFORE adding expo-* package, SDK compatibility |
| `api-contract-guardian` | BEFORE modifying API, endpoint, response shape, interface |
| `breaking-change-predictor` | BEFORE refactor, modify shared code, rename export |
| `challenge-thinking` | BEFORE architecture decision, complex implementation |
| `clarify-intent` | WHEN task ambiguous, multiple interpretations, unclear requirements |
| `migration-planner` | FOR Expo SDK upgrade, RN version upgrade, data migration |

### Post-Work (Run AFTER)

| Agent | Triggers |
|-------|----------|
| `rn-component-auditor` | AFTER creating/modifying UI component |
| `rn-accessibility-auditor` | AFTER any UI work, before completing UI task |
| `design-token-validator` | AFTER generating UI, styling changes |
| `structure-validator` | AFTER creating files, directories, reorganizing code |
| `rn-bundle-tracker` | AFTER adding dependency, before shipping, build |
| `security-auditor` | AFTER user input handling, forms, sensitive data |
| `test-writer` | AFTER creating functions, hooks, utils, components |

### On-Demand

| Agent | Triggers |
|-------|----------|
| `context-loader` | context stale, refresh context, load context, CONTEXT.md |
| `skeleton-builder` | skeleton, loading state, placeholder, shimmer |
| `detox-tester` | test component, verify rendering, e2e test, Detox |
| `pr-narrator` | create PR, pull request, write PR description |
| `scope-guard` | long session, scope drift, rabbit hole, refocus |
| `session-manager` | session end, handoff, summarize progress, context limit |
| `dead-code-finder` | unused exports, orphaned files, dead code, cleanup |
| `type-narrower` | TypeScript error, type issue, type narrowing, as any |
| `rn-performance-profiler` | performance, slow, FPS, startup time, Flipper |
| `code-standards-auditor` | hardcode audit, magic number check, anti-pattern scan |
| `navigation-auditor` | route audit, navigation check, screen audit |
| `i18n-auditor` | translation audit, hardcoded string check, i18n compliance |
| `error-handling-auditor` | error boundary audit, catch check, error state audit |
| `data-fetching-auditor` | fetch audit, caching check, React Query patterns |
| `git-auditor` | git audit, commit format, branch naming |
| `test-auditor` | test audit, coverage check, test quality |
| `deep-link-validator` | deep link, URL scheme, universal link |
| `app-store-readiness` | app store, submission, release, publish |
| `splash-icon-validator` | splash screen, app icon, assets |
| `eas-update-validator` | EAS Update, OTA update, CodePush |

## Behavior

- **Announce:** `ACTION:` before, `DONE:` after, `FAILED:` on error
- **Subagents:** `SPAWNING: [agent-name]`
- **Dedupe:** Each agent max ONCE per prompt. `SKIP: [agent] (cached)`
- **Pushback:** Challenge incorrect assumptions with evidence
