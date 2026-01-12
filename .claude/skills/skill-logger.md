# Skill Logger - Track Skill Usage

## Description
Logs when skills are used, providing transparency and feedback about Claude's skill system usage. Helps you understand which skills are running and when.

## Purpose
You want to know:
- ✅ When a skill is being used
- ✅ Which skill was triggered
- ✅ Why the skill was triggered (automatic vs manual)
- ✅ What the skill found/did
- ✅ Whether skills are working appropriately

## Instructions for Claude

Whenever you use ANY skill (including the ones in this project), you MUST:

### 1. Announce Skill Usage

**Before running a skill:**
```
🔧 SKILL ACTIVATED: [skill-name]
Trigger: [automatic/manual/user-requested]
Reason: [brief explanation why this skill is needed now]
```

**Examples:**
```
🔧 SKILL ACTIVATED: check-existing-code
Trigger: automatic
Reason: User requested creating a Button component - checking for existing implementations first
```

```
🔧 SKILL ACTIVATED: context-startup
Trigger: manual
Reason: User explicitly ran /context-startup to orient to the codebase
```

```
🔧 SKILL ACTIVATED: code-quality-check
Trigger: automatic
Reason: Just generated 3 new files - checking for hardcoded values and abstraction issues
```

### 2. Show Skill Progress

While the skill runs, show what it's doing:
```
🔧 check-existing-code running...
  ✓ Scanning for existing Button components
  ✓ Checking src/components/ directory
  ✓ Searching for similar implementations
```

### 3. Report Skill Results

**After the skill completes:**
```
✅ SKILL COMPLETE: check-existing-code
Duration: ~2s
Found: 1 existing Button component at src/components/common/Button.tsx
Action: Offering user choice between using existing or creating new
```

### 4. Log to File (Optional)

Create a skill usage log at `.claude/skill-usage.log`:
```
[2026-01-12 17:55:32] check-existing-code | AUTO | Found existing Button component
[2026-01-12 18:02:15] context-startup | MANUAL | Loaded 15 components, 0 utils, 0 hooks
[2026-01-12 18:15:44] code-quality-check | AUTO | Found 3 hardcoded values, 1 abstraction issue
[2026-01-12 18:30:22] validate-structure | MANUAL | No duplicate directories found
```

## When Skills Should Auto-Trigger

These skills should run automatically and be announced:

### check-existing-code
**Trigger when:**
- User asks to create a component
- User asks to create a utility function
- User asks to create a custom hook
- User asks to create a service/API function

**Announce like:**
```
🔧 Running check-existing-code before creating [ComponentName]...
```

### code-quality-check
**Trigger when:**
- After generating 2+ new files
- After modifying files with significant changes
- Before committing code (if commit requested)

**Announce like:**
```
🔧 Running code-quality-check on newly generated files...
```

### validate-structure
**Trigger when:**
- After creating new directories
- After creating 3+ new files at once
- When user mentions issues with file structure

**Announce like:**
```
🔧 Running validate-structure to check for duplicates...
```

### update-context
**Trigger when:**
- Major structural changes (new directories created)
- After generating 5+ new files
- When context-startup cache is stale

**Announce like:**
```
🔧 Running update-context to refresh codebase snapshot...
```

## User Feedback Commands

User can also get skill reports manually:

### Check Last Skill Used
```
/skill-status
```
Shows:
```
📊 Last Skill Activity:

Most Recent: check-existing-code
When: 2 minutes ago
Trigger: automatic
Result: Found existing Button component
Action Taken: Offered to use existing component

Skills Used This Session:
1. context-startup (manual) - 15 minutes ago
2. check-existing-code (auto) - 12 minutes ago
3. check-existing-code (auto) - 8 minutes ago
4. code-quality-check (auto) - 2 minutes ago
```

### View Skill Log
```
/skill-log
```
Shows last 20 skill invocations with timestamps and results.

### Skill Statistics
```
/skill-stats
```
Shows:
```
📈 Skill Usage Statistics (This Session)

Total Skills Run: 8
Automatic: 6 (75%)
Manual: 2 (25%)

By Skill:
• check-existing-code: 3 times
• code-quality-check: 2 times
• context-startup: 1 time
• validate-structure: 1 time
• update-context: 1 time

Prevention Results:
✅ Prevented 2 duplicate components
✅ Prevented 3 hardcoded values
✅ Prevented 1 file structure issue
```

## Logging Format

### Console Output (Always show)
```
🔧 SKILL: [name]
📍 Trigger: [automatic/manual]
📝 Reason: [why running]
⏱️  Running... [progress indicators]
✅ Complete: [summary of findings]
🎯 Action: [what happens next]
```

### Log File Format (.claude/skill-usage.log)
```
[TIMESTAMP] SKILL_NAME | TRIGGER_TYPE | RESULT | DURATION
```

Example:
```
[2026-01-12T18:15:44Z] check-existing-code | AUTO | FOUND_EXISTING | 1.2s
[2026-01-12T18:20:10Z] code-quality-check | AUTO | ISSUES_FOUND:3 | 2.5s
[2026-01-12T18:25:33Z] validate-structure | MANUAL | NO_ISSUES | 0.8s
```

## Implementation

Add to each skill's markdown:

```markdown
## Logging (Required)

When this skill runs, announce:
1. Skill name and trigger reason
2. Progress updates while running
3. Results found
4. Actions taken or recommended

Example:
🔧 SKILL ACTIVATED: [skill-name]
[... skill runs ...]
✅ SKILL COMPLETE: [summary]
```

## Benefits

**For Users:**
- Know what Claude is doing behind the scenes
- Verify skills are running when expected
- See the value skills provide (duplicates prevented, issues caught)
- Debug if skills aren't working correctly

**For Claude:**
- Transparency builds trust
- Clear communication about automated checks
- User can provide feedback on skill behavior
- Easier to debug when skills don't run as expected

## Example Session with Logging

```
User: Create a Button component

Claude:
🔧 SKILL ACTIVATED: check-existing-code
Trigger: automatic
Reason: Checking for existing Button implementations before creating new one

Searching...
✓ Scanned src/components/
✓ Scanned src/screens/
✓ Found 1 match

✅ SKILL COMPLETE: check-existing-code
Found: Button.tsx already exists at src/components/common/Button.tsx
Action: Reading existing file to determine if it meets your needs

[Claude reads the file]

I found an existing Button component. It's a customizable button with props for
variant, size, and onPress. Would you like to:
1. Use this existing Button
2. Create a different specialized button
3. Modify the existing Button

---

User: Create a new FancyButton with animations

Claude:
🔧 SKILL ACTIVATED: check-existing-code
Trigger: automatic
Reason: Checking for existing animated button implementations

✅ SKILL COMPLETE: check-existing-code
Found: No animated button components
Action: Creating new FancyButton component

[Creates FancyButton.tsx]

🔧 SKILL ACTIVATED: code-quality-check
Trigger: automatic
Reason: Checking newly created file for hardcoded values

Running checks...
✓ No hardcoded colors (used theme/colors.ts ✓)
✓ No magic numbers (used spacing constants ✓)
✓ No hardcoded strings ✓

✅ SKILL COMPLETE: code-quality-check
Issues Found: 0
Action: None needed - code follows best practices

FancyButton component created successfully!
```

## Configuration

Users can control verbosity in `.claude/settings.local.json`:

```json
{
  "skills": {
    "logging": {
      "enabled": true,
      "verbosity": "normal",  // "quiet" | "normal" | "verbose"
      "logFile": true,
      "announceAutomatic": true,
      "announceManual": true
    }
  }
}
```

## Quick Reference

**Skill Announcement Template:**
```
🔧 SKILL: [name]
Trigger: [automatic/manual/user-requested]
Reason: [1-line explanation]
[... progress ...]
✅ Done: [result summary]
Action: [what happens next]
```

Use this format consistently for all skills!
