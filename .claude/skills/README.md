# Fast96 Claude Skills

Custom skills for maintaining code quality and preventing common issues during development.

## Available Skills

### 🚀 Session Management

#### `/context-startup`
**Purpose:** Orient Claude to your codebase at the start of new sessions
**When to use:** Beginning of each new context window
**Why:** Prevents Claude from recreating existing functionality
**Auto-trigger:** No - run manually each new session

#### `/update-context`
**Purpose:** Refresh cached codebase snapshot
**When to use:** After major structural changes
**Why:** Keeps context cache current for faster lookups
**Auto-trigger:** Yes - after creating 5+ files or new directories

---

### 🔍 Code Quality & Prevention

#### `/check-existing-code`
**Purpose:** Search for existing implementations before creating new code
**When to use:** Before creating components, utilities, hooks, services
**Why:** Prevents duplicate functionality across the codebase
**Auto-trigger:** Yes - automatically runs before code generation

#### `/code-quality-check`
**Purpose:** Detect hardcoded values and abstraction issues
**When to use:** After generating new files or before commits
**Why:** Ensures no magic numbers, hardcoded strings, or poorly organized code
**Auto-trigger:** Yes - after generating 2+ files

#### `/validate-structure`
**Purpose:** Quick check for duplicate directories and structural issues
**When to use:** After creating directories or generating multiple files
**Why:** Catches nested duplicates like `app/app/src`
**Auto-trigger:** Yes - after directory creation

#### `/check-duplicates`
**Purpose:** Comprehensive duplicate directory and file scan
**When to use:** When you suspect structural issues
**Why:** Deep scan for all types of duplicates
**Auto-trigger:** No - manual deep scan only

---

### 📊 Monitoring & Feedback

#### `/skill-status`
**Purpose:** View recent skill activity
**When to use:** Check what skills have run and their results
**Why:** Transparency into Claude's automated checks

#### `/skill-log`
**Purpose:** View skill usage history
**When to use:** Review all skill invocations this session

#### `/skill-stats`
**Purpose:** Statistics on skill usage and prevention
**When to use:** See how many issues skills have caught

---

## Skill Workflow

### Starting a New Session
```
1. /context-startup          → Load codebase context
2. [Work on features]
3. Skills auto-run as needed
```

### Creating New Code
```
User: "Create a Button component"
↓
🔧 check-existing-code (auto) → Searches for existing Button
↓
[If exists] → Claude asks if you want to use existing
[If not] → Claude creates new component
↓
🔧 code-quality-check (auto) → Scans for hardcoded values
↓
✅ Code generated with quality checks passed
```

### After Major Changes
```
[Created 5+ files or new directories]
↓
🔧 update-context (auto) → Refreshes codebase cache
↓
🔧 validate-structure (auto) → Checks for duplicates
↓
✅ Project structure validated
```

---

## How Skills Communicate

Every skill announces when it runs:

```
🔧 SKILL ACTIVATED: check-existing-code
Trigger: automatic
Reason: Checking for existing Button component

[Skill runs...]

✅ SKILL COMPLETE: check-existing-code
Result: No existing Button found
Action: Creating new component
```

This gives you:
- Transparency (you know what's happening)
- Confidence (skills are working)
- Feedback (you can verify appropriate usage)

---

## Quick Start

### First Time Setup
```bash
# 1. Skills already created in .claude/skills/
# 2. Run initial context scan
/context-startup

# 3. Start coding - skills auto-run as needed
```

### Daily Workflow
```bash
# Start of session
/context-startup

# Your normal development
# Skills run automatically in background

# Optional: Check skill activity
/skill-status
```

### When You Notice Issues
```bash
# Deep duplicate scan
/check-duplicates

# Full quality check
/code-quality-check

# Structural validation
/validate-structure
```

---

## Configuration

Skills can be configured in `.claude/settings.local.json`:

```json
{
  "skills": {
    "logging": {
      "enabled": true,
      "verbosity": "normal"
    },
    "autoTriggers": {
      "checkExistingCode": true,
      "codeQualityCheck": true,
      "validateStructure": true,
      "updateContext": true
    }
  }
}
```

---

## What Each Skill Prevents

| Skill | Prevents | Example |
|-------|----------|---------|
| `check-existing-code` | Duplicate components, utilities, hooks | Creating Button.tsx when one exists |
| `code-quality-check` | Hardcoded values, magic numbers | Using `#007AFF` instead of `colors.primary` |
| `validate-structure` | Nested duplicate directories | `app/app/src` structure |
| `update-context` | Stale context causing duplicates | New session unaware of existing code |

---

## Expected Project Structure

After skills enforce best practices:

```
fast96-app/
├── src/
│   ├── components/           # Reusable UI components
│   ├── screens/              # Screen components
│   ├── hooks/                # Custom hooks (business logic)
│   ├── utils/                # Pure utility functions
│   │   ├── date.ts           # Single responsibility
│   │   ├── string.ts
│   │   └── validation.ts
│   ├── services/             # API and external services
│   ├── config/               # Configuration
│   │   └── api.ts            # No hardcoded URLs
│   ├── constants/            # App constants
│   │   └── messages.ts       # No hardcoded strings
│   ├── theme/                # Design system
│   │   ├── colors.ts         # No hardcoded colors
│   │   └── spacing.ts        # No magic numbers
│   └── types/                # TypeScript types
└── .claude/
    ├── skills/               # Your custom skills
    ├── CONTEXT.md            # Generated context cache
    └── skill-usage.log       # Skill activity log
```

---

## Best Practices Enforced

✅ **No hardcoded values**
- Colors → `theme/colors.ts`
- Spacing → `theme/spacing.ts`
- API URLs → `config/api.ts`
- Messages → `constants/messages.ts`

✅ **Single responsibility per file**
- One component per file
- Related utilities grouped logically
- No mixed concerns

✅ **No duplicate implementations**
- Check before creating
- Use existing code when available
- Ask user when unclear

✅ **Clean structure**
- No nested duplicates
- Logical organization
- Easy to navigate

---

## Feedback Loop

Skills log their activity so you can:

1. **Verify they're working** - See announcements when skills run
2. **Check effectiveness** - Review `/skill-stats` to see issues prevented
3. **Adjust behavior** - Disable/enable specific skills if needed
4. **Improve over time** - Skills can be updated based on your feedback

---

## Support

- **Skills not running?** Check `.claude/settings.local.json` autoTriggers
- **Too verbose?** Set `verbosity: "quiet"` in settings
- **Want to add skills?** Create new `.md` files in `.claude/skills/`
- **Need help?** Run `/skill-status` to see recent activity

---

## Summary

These skills work together to:
- ✅ Prevent duplicate code
- ✅ Enforce code quality
- ✅ Maintain clean structure
- ✅ Keep context updated
- ✅ Provide transparency

Run `/context-startup` now to begin! 🚀
