# Update Context Cache

## Description
Scans the current codebase and updates a cached snapshot of the project structure. This snapshot is then used by context-startup and check-existing-code skills for faster lookups.

## Usage
```
/update-context
```

Run this:
- After creating new directories or major structural changes
- After adding several new components/utilities
- Before running `/context-startup` if you want the freshest data
- Periodically during active development

## Instructions

### 1. Scan the codebase and generate a snapshot

```bash
# Create/update the context cache file
cat > .claude/context-cache.json << 'EOF'
{
  "generated_at": "$(date -u +"%Y-%m-%dT%H:%M:%SZ")",
  "project_root": "$(pwd)",
  "structure": {}
}
EOF
```

### 2. Gather component inventory

```bash
echo "Scanning components..."
find ./src -type f \( -name "*.tsx" -o -name "*.jsx" \) -not -path "*/node_modules/*" 2>/dev/null | while read file; do
  echo "  - $file"
done > .claude/inventory-components.txt
```

### 3. Gather utilities inventory

```bash
echo "Scanning utilities..."
find ./src -type f -path "*/util*" -o -path "*/helper*" -o -path "*/lib/*" -not -path "*/node_modules/*" 2>/dev/null > .claude/inventory-utils.txt
```

### 4. Gather hooks inventory

```bash
echo "Scanning hooks..."
find ./src -type f -name "use*.ts" -o -name "use*.tsx" -not -path "*/node_modules/*" 2>/dev/null > .claude/inventory-hooks.txt
```

### 5. Gather types inventory

```bash
echo "Scanning types..."
find ./src -type f -path "*/types/*" -o -name "*.types.ts" -o -path "*/interfaces/*" -not -path "*/node_modules/*" 2>/dev/null > .claude/inventory-types.txt
```

### 6. Gather services inventory

```bash
echo "Scanning services/API..."
find ./src -type f -path "*/service*" -o -path "*/api/*" -not -path "*/node_modules/*" 2>/dev/null > .claude/inventory-services.txt
```

### 7. Create directory tree snapshot

```bash
echo "Creating directory tree..."
tree -L 3 -I 'node_modules|.git' -d ./src 2>/dev/null > .claude/tree-snapshot.txt || \
find ./src -type d -not -path "*/node_modules/*" -not -path "*/.git/*" 2>/dev/null | sort > .claude/tree-snapshot.txt
```

### 8. Generate summary report

Create `.claude/CONTEXT.md` with a human-readable summary:

```markdown
# Project Context Snapshot

**Last Updated:** [timestamp]
**Project:** [project name from package.json]

## Directory Structure
[tree output]

## Code Inventory

### Components (X files)
- List of component files with brief description if possible

### Utilities (X files)
- List of utility files

### Hooks (X files)
- List of custom hooks

### Types (X files)
- List of type definition files

### Services (X files)
- List of service/API files

## Quick Stats
- Total TypeScript files: X
- Total React components: X
- Custom hooks: X
- Utility modules: X

## Usage Notes
This snapshot helps Claude understand your codebase structure in new context windows.
Run `/update-context` to refresh this data.
```

### 9. Confirm completion

```
✅ Context cache updated!

Generated:
- .claude/inventory-components.txt (X files)
- .claude/inventory-utils.txt (X files)
- .claude/inventory-hooks.txt (X files)
- .claude/inventory-types.txt (X files)
- .claude/inventory-services.txt (X files)
- .claude/tree-snapshot.txt
- .claude/CONTEXT.md (human-readable summary)

Next: Run `/context-startup` to load this context.
```

## Integration with Other Skills

Once this runs, other skills can read these cache files instead of running slow searches:

**context-startup** can read `.claude/CONTEXT.md` for instant context loading

**check-existing-code** can quickly scan inventory files before running detailed searches

## Auto-update Option

To make this automatic, Claude could:
1. Check if `.claude/CONTEXT.md` is older than 1 hour
2. Automatically run `/update-context` when needed
3. Update cache after significant code generation

## Cache Files Location

All cache files stored in `.claude/` directory:
```
.claude/
├── skills/
├── CONTEXT.md              ← Main summary (read this!)
├── context-cache.json      ← Machine-readable cache
├── inventory-components.txt
├── inventory-utils.txt
├── inventory-hooks.txt
├── inventory-types.txt
├── inventory-services.txt
└── tree-snapshot.txt
```

Add to `.gitignore`:
```
.claude/CONTEXT.md
.claude/context-cache.json
.claude/inventory-*.txt
.claude/tree-snapshot.txt
```
