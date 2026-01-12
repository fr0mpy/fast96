# Check for Duplicate Directories and Files

## Description
Scans the project for duplicate/nested directories and files that may have been accidentally created during code generation. Helps maintain a clean project structure.

## Usage
Run this skill after generating code or creating new directories to ensure no duplicates exist.

```
/check-duplicates
```

## What it checks

1. **Nested duplicate directories** - Finds directories that contain subdirectories with the same name (e.g., `app/app/`)
2. **Duplicate source directories** - Identifies multiple `src/` directories in unexpected locations
3. **Common duplicate patterns** - Checks for duplicated component, screen, or module directories
4. **Empty duplicate directories** - Finds empty directories that may be leftovers from failed operations

## Instructions

When this skill is invoked, you should:

1. **Scan for nested duplicates**:
   ```bash
   find . -type d -name "node_modules" -prune -o -type d -print | awk -F/ '{
     for(i=1; i<=NF; i++) {
       for(j=i+1; j<=NF; j++) {
         if($i == $j && $i != "" && $i != ".") {
           print "Duplicate: " $0
           break
         }
       }
     }
   }'
   ```

2. **Check for multiple src directories**:
   ```bash
   find . -type d -name "node_modules" -prune -o -type d -name "src" -print
   ```

3. **Look for empty directories** (potential duplicates):
   ```bash
   find . -type d -name "node_modules" -prune -o -type d -empty -print
   ```

4. **Check for duplicate files in nearby locations**:
   ```bash
   find . -type d -name "node_modules" -prune -o -type f -name "*.tsx" -o -name "*.ts" -o -name "*.jsx" -o -name "*.js" | sort | uniq -d
   ```

5. **Report findings** to the user:
   - List any duplicate or nested directories found
   - Identify which ones appear to be mistakes
   - Suggest which duplicates should be removed
   - Offer to clean them up automatically

6. **Ask for confirmation** before removing any duplicates

7. **Clean up** approved duplicates and verify the structure is correct

## Example output

```
Checking for duplicate directories...

Found the following issues:
❌ Nested duplicate: ./fast96-app/fast96-app/
❌ Empty directory: ./fast96-app/fast96-app/src/screens/
❌ Empty directory: ./fast96-app/fast96-app/src/types/

Recommended action:
Remove ./fast96-app/fast96-app/ (empty nested duplicate)

Would you like me to remove these duplicates? (y/n)
```

## When to run

- After creating a new project or application structure
- After generating multiple new files or directories
- After scaffolding components, screens, or modules
- When you notice unexpected nesting in file paths
- As a regular cleanup check during development

## Prevention tips

When creating directories:
- Always verify the target path before creating directories
- Use absolute paths to avoid nesting errors
- Check current working directory with `pwd` before mkdir commands
- Avoid using relative paths like `./app/app/src` that can create duplicates
