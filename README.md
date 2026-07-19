# FlyRank Capstone

Capstone project workspace for building FlyRank with **Node.js** and **Git**, using **Cursor** for AI-assisted development.

## About

This repository is in early scaffolding. Conventions, project rules, and tooling are set up; application code under `src/` will be added as the capstone progresses. Cursor rules in `.cursor/rules/` keep human and AI contributors aligned on workflow and code standards.

## Status

| Area | State |
|------|--------|
| Runtime & tooling | Node.js 20+, npm scripts configured |
| Application code | Not started (`src/` to be added) |
| Tests | Runner configured (`npm test`); no test files yet |
| AI guidance | Cursor rules in `.cursor/rules/` |

## Prerequisites

- Node.js 20 LTS or later
- Git 2.40 or later
- [Cursor](https://cursor.com/) with this repository as the workspace root

Verify your setup:

```bash
node --version
npm --version
git --version
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd flyrank-capstone
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Open the project in Cursor. Rules in `.cursor/rules/` load automatically.

Replace `<repository-url>` with your fork or the canonical remote URL.

## Development

Run the test suite (Node.js built-in test runner):

```bash
npm test
```

As features land, add source under `src/` and tests under `test/` or `__tests__/`, following the layout in `.cursor/rules/project-core.mdc`.

## Conventions

### Commits

Use [Conventional Commits](https://www.conventionalcommits.org/). Full type list and examples live in [`.cursor/rules/conventional-commits.mdc`](.cursor/rules/conventional-commits.mdc).

```bash
git commit -m "feat: add user authentication endpoint"
git commit -m "fix(api): handle empty request body"
```

### Cursor rules

| Rule | Scope |
|------|--------|
| `project-core` | Workflow, file layout, documentation |
| `conventional-commits` | Commit message format |
| `nodejs-standards` | JavaScript/TypeScript style (via file globs) |

## Repository Structure

```
flyrank-capstone/
├── .cursor/rules/      # Cursor project rules
├── .gitignore
├── LICENSE             # MIT License
├── package.json
└── README.md
```

## License

This project is licensed under the [MIT License](LICENSE).
