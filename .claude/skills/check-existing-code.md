# Check for Existing Code Before Generating

## Description
Before generating new code, this skill ensures Claude searches for existing implementations of similar functionality. Prevents duplicate components, utilities, hooks, or features that already exist in the codebase.

**CRITICAL: REUSABILITY FIRST** - Always prefer reusing or extending existing components over creating new ones. If similar functionality exists, default to using it unless the user explicitly needs something different.

## Usage
This skill should be invoked **automatically** by Claude before generating code for common patterns.

## When to invoke (automatic triggers)

Claude should run this check BEFORE creating:
- **New React components (PRIORITY)** - Always check for existing similar components. Favor reusable, composable components over creating variants
- Utility functions (check for existing helpers)
- Custom hooks (check for existing hooks with similar purpose)
- API/service functions (check for existing API calls)
- State management (check for existing stores/contexts)
- Configuration files (check for existing config)
- Type definitions (check for existing types)
- Style/theme files (check for existing styles)

## Reusability Philosophy

**Default Behavior: REUSE > EXTEND > CREATE**

1. **REUSE**: If a component exists with the needed functionality → Use it as-is
2. **EXTEND**: If a component exists but needs minor modifications → Add props/variants to existing component
3. **CREATE**: Only create new components if functionality is genuinely different

**Anti-Pattern to Prevent:**
- Creating `Button.tsx`, `SubmitButton.tsx`, `CancelButton.tsx` separately
- Creating `Card.tsx`, `UserCard.tsx`, `ProductCard.tsx` separately

**Correct Pattern:**
- One `Button.tsx` with variant props: `<Button variant="submit" />`
- One `Card.tsx` with composable children: `<Card><UserInfo /></Card>`

## Instructions

When about to generate code, FIRST:

### 1. Identify what you're about to create
- Component name and purpose
- Function/utility name and purpose
- Hook name and purpose
- Feature/functionality description

### 2. Search for existing implementations

**For React Components:**
```bash
# Search for similar component names
find . -type f \( -name "*.tsx" -o -name "*.jsx" \) -not -path "*/node_modules/*" | grep -i "<component-keyword>"

# Search for components with similar functionality
grep -r "export.*function.*<ComponentName>" --include="*.tsx" --include="*.jsx" --exclude-dir=node_modules .
```

**For Utilities/Functions:**
```bash
# Search for function definitions
grep -r "export.*function.*<functionName>" --include="*.ts" --include="*.js" --exclude-dir=node_modules .

# Search for similar utility files
find . -type f -name "*util*" -o -name "*helper*" -not -path "*/node_modules/*"
```

**For Hooks:**
```bash
# Find existing hooks
find . -type f -name "use*.ts" -o -name "use*.tsx" -not -path "*/node_modules/*"

# Search for hook definitions
grep -r "export.*function use" --include="*.ts" --include="*.tsx" --exclude-dir=node_modules .
```

**For Types:**
```bash
# Search for type definitions
grep -r "type <TypeName>" --include="*.ts" --include="*.tsx" --exclude-dir=node_modules .
grep -r "interface <InterfaceName>" --include="*.ts" --include="*.tsx" --exclude-dir=node_modules .
```

### 3. Analyze findings - REUSABILITY DECISION TREE

If similar code exists:
- **Read the existing code** to understand what it does
- **Compare** with what you were about to create
- **Apply REUSE > EXTEND > CREATE hierarchy**:

**Decision Tree:**

```
Found existing component?
├─ YES → Read the component
│   │
│   ├─ Does it do EXACTLY what user needs?
│   │   └─ ✅ REUSE: Tell user to use existing component
│   │
│   ├─ Does it do 80%+ of what user needs?
│   │   └─ ✅ EXTEND: Add props/variants to existing component
│   │       Example: Add `variant="outlined"` prop to Button
│   │
│   ├─ Similar name but different purpose?
│   │   └─ ⚠️  ASK USER: Clarify if they want existing or new
│   │
│   └─ Completely different use case?
│       └─ ✅ CREATE: Build new component (but make it reusable!)
│
└─ NO → ✅ CREATE: Build new reusable component with props for flexibility
```

**Key Decision Factors:**

1. **For Components:**
   - Can existing component handle this with a prop? → EXTEND
   - Is it a variant (primary/secondary button)? → EXTEND with variant prop
   - Is it composition (UserCard = Card + UserInfo)? → REUSE via composition
   - Truly different (Modal vs Button)? → CREATE

2. **Default to Reusability:**
   - When creating new, always make it configurable
   - Use props for variants instead of creating separate components
   - Design for composition (children, slots)
   - Think: "Could this be used elsewhere?"

### 4. Report to user

**If existing code found:**
```
Before creating a new Button component, I found:
- ./src/components/Button.tsx (custom button component)
- ./src/components/common/ActionButton.tsx (styled button)

Would you like to:
1. Use the existing Button component
2. Extend the existing Button component
3. Create a new specialized button (please explain how it differs)
```

**If no conflicts:**
```
✅ No existing Button component found. Creating new component...
```

## Examples

### Example 1: Preventing duplicate components
```
User: "Create a Card component for displaying user info"

Claude: [Runs check-existing-code]
Found: ./src/components/Card.tsx already exists

Claude: "I found an existing Card component at src/components/Card.tsx.
Let me read it to see if it meets your needs..."

[Reads existing Card.tsx]

Claude: "The existing Card component is a generic container.
Would you like me to:
1. Use it as-is for user info
2. Create a specialized UserCard that wraps the existing Card
3. Add user-specific props to the existing Card component"
```

### Example 2: Preventing duplicate utilities
```
User: "Create a function to format dates"

Claude: [Runs check-existing-code]
Found: ./src/utils/date.ts contains formatDate function

Claude: "I found an existing date formatting utility at src/utils/date.ts
that includes formatDate, formatDateTime, and formatRelative functions.
Would you like to use these, or do you need different date formatting?"
```

### Example 3: No conflicts - proceed
```
User: "Create a useDebounce hook"

Claude: [Runs check-existing-code]
No existing debounce hooks found

Claude: "✅ No existing debounce hook found. Creating useDebounce..."
[Creates the hook]
```

## Integration

This skill should be:
- **Proactive**: Claude automatically checks before generating code
- **Fast**: Quick searches, don't read every file
- **Smart**: Focus on likely locations (components/, utils/, hooks/, etc.)
- **Interactive**: Ask user when unclear if existing code suffices

## Benefits

- Prevents duplicate implementations
- Maintains consistent patterns across codebase
- Reduces code bloat
- Ensures developers know about existing utilities
- Improves code reusability

## Configuration

For this project specifically, check these common locations:
- Components: `./src/components/`, `./src/screens/`
- Utilities: `./src/utils/`, `./src/helpers/`, `./src/lib/`
- Hooks: `./src/hooks/`
- Types: `./src/types/`, `./src/interfaces/`
- Services: `./src/services/`, `./src/api/`
- Styles: `./src/styles/`, `./src/theme/`

## Priority

**HIGH PRIORITY** - Run this check for:
- Creating new components with generic names (Button, Card, Modal, etc.)
- Creating utility functions (formatDate, debounce, throttle, etc.)
- Creating hooks (useAuth, useFetch, useLocalStorage, etc.)

**MEDIUM PRIORITY** - Consider checking for:
- New screens/pages (might have similar layouts)
- New API functions (might have existing fetch wrappers)

**LOW PRIORITY** - Less critical for:
- Highly specific business logic
- One-off implementations
- Test files
