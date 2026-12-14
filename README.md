[![Node.js CI CD Pipeline](https://github.com/usmanthesuper/node-cicd-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/usmanthesuper/node-cicd-lab/actions/workflows/ci.yml)

# Node CI/CD Lab

A basic Node.js Student Management application used to learn CI/CD with Git, GitHub and GitHub Actions. Every push to main is tested, built and deployed automatically by the pipeline.

## Commands

| Command | Purpose |
|---|---|
| `npm start` | Run the application |
| `npm test` | Run the automated tests |
| `npm run build` | Generate the release files in `dist/` |

The pipeline caches npm dependencies to make later runs faster.
