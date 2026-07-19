# FlyRank Capstone

An AI-assisted development capstone project built with **Node.js**, **Git**, and **Cursor**.

This repository is structured for iterative, agent-assisted development: clear conventions, version control, and Cursor project rules keep human and AI contributors aligned.

## Stack

| Tool | Role |
|------|------|
| [Node.js](https://nodejs.org/) | Runtime and tooling |
| [Git](https://git-scm.com/) | Version control and collaboration |
| [Cursor](https://cursor.com/) | AI-assisted IDE and project rules |

## Prerequisites

- Node.js 20 LTS or later
- Git 2.40 or later
- [Cursor](https://cursor.com/) with this repository opened as the workspace root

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

3. Open the project in Cursor. Project rules in `.cursor/rules/` load automatically to guide AI-assisted edits.

## Project Conventions

### Conventional Commits

All commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Common types:

| Type | Use when |
|------|----------|
| `feat` | Adding a new feature |
| `fix` | Fixing a bug |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Code change that is not a fix or feature |
| `test` | Adding or updating tests |
| `chore` | Maintenance, tooling, dependencies |

Examples:

```bash
git commit -m "feat: add user authentication endpoint"
git commit -m "fix(api): handle empty request body"
git commit -m "docs: update setup instructions in README"
```

### Cursor Rules

Persistent AI guidance lives in `.cursor/rules/`:

- **project-core** — stack, workflow, and general standards
- **conventional-commits** — commit message format
- **nodejs-standards** — Node.js coding conventions

Rules apply automatically based on their configuration (`alwaysApply` or file globs).

## Repository Structure

```
flyrank-capstone/
├── .cursor/
│   └── rules/          # Cursor project rules
├── .gitignore
├── LICENSE             # MIT License
├── package.json        # Node.js project manifest
└── README.md
```

Additional source, tests, and config directories will be added as the capstone evolves.

## License

This project is licensed under the [MIT License](LICENSE).
