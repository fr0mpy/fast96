# Code Quality Check - No Hardcoding & Proper Abstraction

## Description
Ensures code follows best practices: no hardcoded values, proper abstraction, single responsibility per file. Catches these issues before they make it into the codebase.

## Usage
```
/code-quality-check
```

Run automatically:
- Before committing code
- After generating new files
- During code review

## What This Checks

### 1. Hardcoded Values (CRITICAL)
- Magic numbers
- Hardcoded strings (URLs, API endpoints, error messages)
- Hardcoded colors, dimensions, spacing
- Hardcoded configuration values
- Environment-specific values

### 2. Abstraction Issues
- Multiple unrelated functions in one file
- Business logic mixed with UI logic
- Repeated code blocks (should be extracted)
- Components doing too many things

### 3. File Organization
- Files with multiple purposes
- Missing separation of concerns
- Utilities mixed with components

## Instructions

### Step 1: Scan for Hardcoded Values

**Check TypeScript/JavaScript files:**
```bash
# Find hardcoded URLs
grep -rn "http://" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" src/ | grep -v "//.*http" | grep -v "^[[:space:]]*\*"

# Find hardcoded API endpoints
grep -rn "api\." --include="*.ts" --include="*.tsx" src/ | grep -v "import"

# Find magic numbers (numbers not 0, 1, -1, 100)
grep -rn "[^0-9][2-9][0-9]\+\|[0-9]\{3,\}" --include="*.ts" --include="*.tsx" src/ | grep -v "import" | head -20

# Find hardcoded color values
grep -rn "#[0-9A-Fa-f]\{6\}\|rgb(" --include="*.ts" --include="*.tsx" src/

# Find hardcoded strings that should be constants
grep -rn "['\"]\w\{15,\}['\"]" --include="*.ts" --include="*.tsx" src/ | head -20
```

**Identify issues:**
```
❌ FOUND: Hardcoded API URL
  File: src/services/api.ts:12
  Code: fetch('https://api.example.com/users')
  Fix: Move to config file or environment variable

❌ FOUND: Magic number
  File: src/components/Card.tsx:45
  Code: paddingVertical: 15
  Fix: Use theme spacing constant

❌ FOUND: Hardcoded error message
  File: src/utils/validator.ts:23
  Code: throw new Error('Invalid email address')
  Fix: Move to constants/messages.ts
```

### Step 2: Check for Abstraction Issues

**Find files with multiple exports (potential abstraction issues):**
```bash
# Files with many exports (might be doing too much)
grep -rn "^export" --include="*.ts" --include="*.tsx" src/ | cut -d: -f1 | uniq -c | sort -rn | head -10
```

**Find long files (likely need breaking up):**
```bash
# Files over 200 lines
find src/ -type f \( -name "*.ts" -o -name "*.tsx" \) -exec wc -l {} + | awk '$1 > 200' | sort -rn
```

**Find repeated code blocks:**
```bash
# Look for duplicate function patterns (simplified check)
grep -rn "const.*=.*=>.*{$" --include="*.ts" --include="*.tsx" src/ | cut -d: -f2- | sort | uniq -c | sort -rn | grep "^ *[2-9]"
```

### Step 3: Suggest Fixes

For each issue found, provide:

**For Hardcoded Values:**
```
📍 src/components/Button.tsx:25

Current (❌ Bad):
  backgroundColor: '#007AFF'

Fix (✅ Good):
  1. Create src/theme/colors.ts:
     export const colors = {
       primary: '#007AFF',
       secondary: '#5856D6',
       // ...
     }

  2. Import and use:
     backgroundColor: colors.primary

Would you like me to create the theme file and update this?
```

**For Abstraction Issues:**
```
📍 src/screens/HomeScreen.tsx:150 lines

Issues:
- Contains 3 separate concerns: UI, business logic, API calls
- 4 different helper functions defined inline

Recommended split:
  src/screens/HomeScreen.tsx (UI only)
  src/hooks/useHomeData.ts (data fetching)
  src/utils/homeHelpers.ts (helper functions)
  src/services/homeService.ts (API calls)

Would you like me to refactor this?
```

**For File Organization:**
```
📍 src/utils/helpers.ts (300 lines)

Contains unrelated utilities:
- Date formatting (20 functions)
- String manipulation (15 functions)
- Array operations (10 functions)

Recommended split:
  src/utils/date.ts
  src/utils/string.ts
  src/utils/array.ts

Would you like me to split this file?
```

## Common Patterns to Extract

### Hardcoded Values → Constants/Config

**API URLs:**
```typescript
// ❌ Bad
fetch('https://api.example.com/users')

// ✅ Good
// config/api.ts
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com'
export const API_ENDPOINTS = {
  users: '/users',
  posts: '/posts',
}

// usage
fetch(`${API_BASE_URL}${API_ENDPOINTS.users}`)
```

**Colors & Styling:**
```typescript
// ❌ Bad
backgroundColor: '#007AFF',
padding: 15,

// ✅ Good
// theme/colors.ts
export const colors = {
  primary: '#007AFF',
  secondary: '#5856D6',
}

// theme/spacing.ts
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
}

// usage
backgroundColor: colors.primary,
padding: spacing.md,
```

**Error Messages:**
```typescript
// ❌ Bad
throw new Error('Invalid email address')

// ✅ Good
// constants/messages.ts
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Invalid email address',
  REQUIRED_FIELD: 'This field is required',
}

// usage
throw new Error(ERROR_MESSAGES.INVALID_EMAIL)
```

**Magic Numbers:**
```typescript
// ❌ Bad
if (items.length > 50) { /* pagination */ }
setTimeout(() => {}, 3000)

// ✅ Good
// constants/config.ts
export const PAGINATION_THRESHOLD = 50
export const DEBOUNCE_DELAY = 3000

// usage
if (items.length > PAGINATION_THRESHOLD) { /* pagination */ }
setTimeout(() => {}, DEBOUNCE_DELAY)
```

## Auto-Fix Capability

For straightforward issues, offer to auto-fix:

1. **Create missing constants files** if they don't exist
2. **Extract hardcoded values** to appropriate config files
3. **Split large files** into logical modules
4. **Move inline functions** to utility files
5. **Extract repeated code** into shared functions

## Expected File Structure

After fixes, project should have:

```
src/
├── components/        # UI components only (no business logic)
├── screens/           # Screen components (use hooks for logic)
├── hooks/             # Custom hooks (business logic)
├── utils/             # Pure utility functions
│   ├── date.ts
│   ├── string.ts
│   └── validation.ts
├── services/          # API calls and external services
├── config/            # Configuration
│   ├── api.ts
│   └── app.ts
├── constants/         # App constants
│   ├── messages.ts
│   └── config.ts
├── theme/             # Design system
│   ├── colors.ts
│   ├── spacing.ts
│   └── typography.ts
└── types/             # TypeScript types
```

## Report Format

```
🔍 Code Quality Check Results

Scanned: 24 files

Issues Found:

❌ HARDCODED VALUES (5 issues)
  • 3 hardcoded colors → Should use theme/colors.ts
  • 1 API URL → Should use config/api.ts
  • 1 magic number → Should use constants

⚠️  ABSTRACTION ISSUES (2 issues)
  • HomeScreen.tsx is 180 lines → Consider splitting logic
  • utils/helpers.ts contains mixed concerns → Split into separate files

✅ FILE ORGANIZATION (0 issues)

Recommendations:
1. Create theme/colors.ts for color values
2. Create config/api.ts for API configuration
3. Extract HomeScreen business logic to useHomeData hook
4. Split utils/helpers.ts by concern

Would you like me to fix these issues automatically? (y/n)
```

## Integration

Run this check:
- **Before commits** (as a pre-commit hook)
- **After code generation** (automatically after creating new files)
- **On demand** with `/code-quality-check`

## Philosophy

**Single Responsibility:**
- One file = one purpose
- Components = UI only
- Hooks = business logic
- Services = external communication
- Utils = pure functions

**No Magic:**
- Every value should have a name and meaning
- Configuration should be centralized
- Constants should be discoverable

**Easy to Change:**
- Want to change primary color? One place: `theme/colors.ts`
- Want to change API URL? One place: `config/api.ts`
- Want to update error message? One place: `constants/messages.ts`
