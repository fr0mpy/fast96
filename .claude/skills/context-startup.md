# Context Startup Check

## Description
Run this at the start of a new Claude Code session to understand the existing codebase structure and avoid creating duplicate functionality.

## Usage
```
/context-startup
```

Should be run automatically or manually when:
- Starting a new conversation/context window
- After a long break in development
- Before starting a new feature
- When unsure about existing code structure

## Instructions

When invoked, perform a quick codebase orientation:

### 1. Project Overview
```bash
# Show project structure (2 levels deep, exclude node_modules)
find . -maxdepth 2 -type d -not -path "*/node_modules/*" -not -path "*/.git/*" | head -20

# Check package.json to understand project type
cat package.json | grep -A 5 "name\|dependencies"
```

### 2. Catalog Existing Code Patterns

**Components:**
```bash
echo "=== Components ==="
find . -type f \( -name "*.tsx" -o -name "*.jsx" \) -not -path "*/node_modules/*" | head -20
```

**Utilities:**
```bash
echo "=== Utilities ==="
find . -type f -path "*/util*" -o -path "*/helper*" -not -path "*/node_modules/*"
```

**Hooks:**
```bash
echo "=== Custom Hooks ==="
find . -type f -name "use*.ts" -o -name "use*.tsx" -not -path "*/node_modules/*"
```

**Types:**
```bash
echo "=== Type Definitions ==="
find . -type f -path "*/types/*" -o -path "*/interfaces/*" -not -path "*/node_modules/*"
```

**Services/API:**
```bash
echo "=== Services/API ==="
find . -type f -path "*/service*" -o -path "*/api/*" -not -path "*/node_modules/*"
```

### 3. Create Mental Map

Output a summary:
```
📁 Project Structure Summary:

React Native App (Expo + TypeScript)

Key Directories:
- src/screens/ - Contains: HomeScreen, DetailsScreen
- src/types/ - Contains: navigation types
- No utilities directory yet
- No hooks directory yet
- No services directory yet

Navigation:
- React Navigation (native stack)
- Routes: Home, Details

State Management:
- None configured yet (using local state)

Styling:
- StyleSheet (React Native built-in)
- No theme system yet

Next time you ask me to create:
✅ New screen → I'll check src/screens/ first
✅ New utility → I'll check for src/utils/ or similar
✅ New hook → I'll check for existing hooks
✅ New type → I'll check src/types/ first
```

### 4. Store Context

Remember this structure for the duration of the conversation so you can:
- Reference existing files by path
- Avoid creating duplicates
- Suggest using existing patterns
- Maintain consistency

## Output Format

Provide a **concise, scannable summary** that includes:
- Project type and tech stack
- Existing directory structure
- List of existing components/screens/utilities
- What's NOT yet implemented
- Quick reference for future code generation

## Example Output

```
🚀 Fast96 Project Context

Type: React Native (Expo) + TypeScript
Navigation: React Navigation (Stack)

📂 Current Structure:
src/
├── screens/
│   ├── HomeScreen.tsx ✓
│   └── DetailsScreen.tsx ✓
└── types/
    └── navigation.ts ✓

Missing/Not Yet Implemented:
❌ No utils/ directory
❌ No hooks/ directory
❌ No components/ directory (reusable components)
❌ No services/ or api/ layer
❌ No state management
❌ No theme/styling system

When you ask me to create code, I'll:
1. Check if similar functionality exists
2. Follow existing patterns (TypeScript, file structure)
3. Ask before creating new patterns
4. Place files in appropriate directories

Ready to help! What would you like to build?
```

## Why This Matters

In a **new context window**, Claude loses memory of:
- What files exist in your project
- What patterns you've already established
- What utilities/components are available
- Project structure and conventions

This skill helps Claude:
- ✅ Quickly re-learn your codebase
- ✅ Avoid suggesting duplicate code
- ✅ Maintain consistency with existing patterns
- ✅ Save time by not recreating existing functionality

## Run Automatically

To make this happen automatically, you could:
1. Run `/context-startup` manually at the start of each session
2. Add it to a hook that runs on first tool use
3. Ask Claude to run it when it seems confused about project structure
