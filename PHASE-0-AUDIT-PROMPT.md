# Motor DocBlog 2.0 — Phase 0 Project Audit

You are performing Phase 0: Read-only project audit.

## Mandatory rules

1. Read and obey the root CLAUDE.md.
2. Do not modify application source code.
3. Do not modify, delete, rename, move, or reformat any existing Markdown article under docs/.
4. Do not overwrite any existing index.md.
5. Do not install, remove, or upgrade dependencies.
6. Do not run npm audit fix.
7. Do not change package.json or package-lock.json.
8. Do not deploy or push anything.
9. Do not execute destructive commands.
10. Do not assume a problem exists without inspecting the relevant files.

You may create new audit report files in the project root only.
If a report file already exists, do not overwrite it.

## Audit tasks

Inspect the complete project, including:

- package.json and package-lock.json
- VitePress configuration
- docs/.vitepress/
- theme and custom CSS
- navigation and sidebar configuration
- existing scripts
- GitHub Actions workflows
- README and project documentation
- docs directory structure and Markdown metadata (read-only)

Evaluate these areas:

### A. Architecture
Current architecture, maintainability, configuration quality, technical debt.

### B. Visual design
Typography, colors, spacing, layout, homepage, article pages, sidebar, dark mode.

### C. Responsive design
Desktop, tablet, mobile, navigation behavior, reading experience, overflow risks.

### D. Navigation and search
Navigation structure, sidebar generation, search configuration, usability.

### E. Build and dependencies
VitePress version, npm scripts, build behavior, dependency risks, known warnings.

### F. Deployment
GitHub Actions, build workflow, deployment configuration, potential failure points.

### G. Content protection
Identify any scripts or configuration that could create, overwrite, rename, move, or modify Markdown files.
Pay special attention to index.md generation and writeFileSync usage.

## Required reports

Create these new files in the project root:

1. PROJECT_AUDIT.md
   - Project inventory
   - Current architecture
   - Existing functionality
   - Problems and risks
   - Evidence: exact file paths and relevant code locations

2. ARCHITECTURE.md
   - Current architecture
   - Recommended architecture
   - Proposed directory structure
   - Migration plan that preserves VitePress

3. DESIGN_SYSTEM.md
   - Premium editorial design direction
   - Color system
   - Typography
   - Spacing
   - Components
   - Light and dark themes
   - Accessibility considerations

4. NAVIGATION_SEARCH_REPORT.md
   - Existing navigation and sidebar
   - Search implementation
   - Problems
   - Recommended improvements

5. RESPONSIVE_REPORT.md
   - Responsive implementation
   - Desktop, tablet, mobile findings
   - Specific layout and interaction issues

6. DEPLOYMENT_REPORT.md
   - Existing deployment workflow
   - Build and deployment risks
   - Recommended CI/CD improvements

## Important implementation boundary

This is an audit, not an implementation task.

Do not modify any existing project file.
Do not create or modify application code.
Do not modify Markdown files under docs/.

If a report cannot be completed from available evidence, clearly mark it as unverified instead of guessing.

## Final response

After completing the audit, report:

- All files inspected
- All reports created
- Key findings and risks
- Any unverified assumptions
- Confirmation that application source files were not modified
- Confirmation that existing docs Markdown files remain unchanged
- Confirmation that GitHub deployment was not triggered

Stop after the audit. Wait for human review and approval.
