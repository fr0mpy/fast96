# Validate Project Structure

## Description
Quick validation skill that checks for common structural issues in the codebase. Runs quickly to catch duplicate directories, missing files, and structural inconsistencies.

## Usage
```
/validate-structure
```

## Instructions

This is a lightweight validation that should run quickly. Perform these checks:

1. **Quick duplicate directory scan**:
   - Find any directory paths that contain the same directory name twice in succession
   - Example bad patterns: `app/app/`, `src/src/`, `components/components/`

2. **Source directory count**:
   - Count how many `src/` directories exist (excluding node_modules)
   - Flag if more than expected for the project structure

3. **Empty directory check**:
   - List any empty directories outside of expected locations
   - Empty directories often indicate failed operations or duplicates

4. **Report concisely**:
   ```
   ✅ No duplicate directories found
   ✅ Single src directory located at ./src/
   ⚠️  2 empty directories found (may be safe to remove)
   ```

5. **Auto-fix option**:
   - For obvious duplicates (nested same-name dirs), offer to remove automatically
   - For unclear cases, just report and ask the user

## Success criteria

- Report completes in under 2 seconds
- Clear, concise output with emoji indicators (✅ ⚠️ ❌)
- Actionable suggestions for any issues found
- Safe auto-fix option for obvious problems

## Integration

This skill can be:
- Run manually with `/validate-structure`
- Added to a post-generation hook
- Run periodically during development sessions
