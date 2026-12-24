# Motor DocBlog 2.0 - Project Rules

## 1. Project Constraints
- Keep the existing VitePress framework.
- Keep the existing npm package manager and package-lock.json.
- Do not migrate to another framework.
- Do not perform unnecessary dependency upgrades.
- Make small, reviewable changes.

## 2. Absolute Markdown Protection
All existing Markdown articles under docs/ are immutable.

NEVER:
- Delete existing Markdown files.
- Rename or move existing Markdown files.
- Rewrite or reformat existing Markdown files.
- Change article content, frontmatter, headings, or code examples.
- Overwrite any existing index.md.
- Generate or replace Markdown files automatically.
- Use scripts that write to existing Markdown files.

You may read Markdown files for analysis.
You may scan filenames and frontmatter in read-only mode.
You may propose navigation changes without modifying article content.

## 3. File Safety
- Inspect files before modifying them.
- Never overwrite an existing file without explicit approval.
- Do not delete files or directories.
- Do not run destructive shell commands.
- Do not reset, clean, force-push, or rewrite Git history.
- Do not deploy without explicit approval.

## 4. Workflow
Before each phase:
1. Explain the intended changes.
2. List the files expected to change.
3. Identify potential risks.
4. Wait for approval before implementation.

After each phase:
1. Run the relevant build or tests.
2. Inspect git diff.
3. Report every changed file.
4. Confirm that existing Markdown files remain unchanged.

## 5. Dependency Safety
- Do not run npm audit fix automatically.
- Do not upgrade major dependencies without approval.
- Explain dependency changes before making them.

## 6. Design Direction
Target: Premium Editorial Technology Blog.
Priorities:
- Excellent readability.
- Elegant typography and spacing.
- Responsive desktop and mobile layouts.
- Accessible interactions.
- Consistent light and dark themes.
- Minimal visual clutter.

## 7. Communication
- Explain findings before changing code.
- Do not make unrelated changes.
- If a requirement is ambiguous, ask before proceeding.
- Never claim a test passed unless it was actually executed.
