# Shared-file owners

One writer per shared file. Others ask the owner with `uak msg ID --kind request`. Patterns are relative, with no spaces; directories end in `/`.
An owner is not a prerequisite for everyone: consumers work on published contracts and mocks. To transfer ownership, open a PR to main.

| Pattern | Owner task |
|---|---|
| package.json | CER-001 |
| package-lock.json | CER-001 |
| web/package.json | CER-001 |
| api/package.json | CER-001 |
| api/wrangler.toml | CER-001 |
| api/src/index.ts | CER-001 |
| api/migrations/ | CER-001 |
| shared/ | CER-001 |
| .github/workflows/ | CER-001 |
| .uak/PROJECT.md | CER-001 |
| web/src/App.tsx | CER-003 |
| web/DESIGN.md | CER-003 |
| web/src/index.css | CER-003 |
| web/src/lib/ui/ | CER-003 |
| api/src/payments/ | CER-004 |
