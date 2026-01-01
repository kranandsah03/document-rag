# Git Setup & GitHub Guide

## Initialize Git Repository

```bash
cd project
git init
```

## Configure Git

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## Create .gitignore

The project already has `.gitignore` files, which will exclude:
- `node_modules/`
- `.env` files
- Build artifacts
- IDE settings
- OS files

## Initial Commit

```bash
git add .
git commit -m "Initial commit: Document Intelligence Hub MERN application"
```

## Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create new repository named `document-intelligence-hub` (or your preferred name)
3. Choose public or private
4. Do NOT initialize with README (we already have one)
5. Click "Create repository"

## Connect to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/document-intelligence-hub.git
git branch -M main
git push -u origin main
```

## Add Collaborators (Optional)

1. Go to repository Settings
2. Click "Collaborators" 
3. Add team members' GitHub usernames

## GitHub Features to Enable

1. **Issues**: Track bugs and features
2. **Projects**: Organize work with Kanban board
3. **Wiki**: Add additional documentation
4. **Discussions**: Enable community discussions
5. **Actions**: Set up CI/CD (optional)

## Suggested .github/workflows Directory Structure

### Create GitHub Actions for CI/CD

Create `.github/workflows/backend-tests.yml`:

```yaml
name: Backend Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Use Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd backend
        npm install
    
    - name: Run linter
      run: |
        cd backend
        npm run lint || true
```

## Branch Strategy

Recommended branching:
- `main` - Production ready code
- `develop` - Development branch
- `feature/feature-name` - Feature branches
- `hotfix/issue-name` - Bug fix branches

### Create develop branch

```bash
git checkout -b develop
git push -u origin develop
```

## Commit Message Convention

Follow conventional commits:

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Code style changes (no logic change)
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

Examples:
```bash
git commit -m "feat: Add Gemini API support"
git commit -m "fix: Fix PDF extraction error"
git commit -m "docs: Update README with deployment section"
```

## Pull Request Template

Create `.github/pull_request_template.md`:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe testing performed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style
- [ ] Tests pass locally
- [ ] Documentation updated
- [ ] No breaking changes
```

## Issue Template

Create `.github/ISSUE_TEMPLATE/bug_report.md`:

```markdown
## Bug Description
Clear description of bug

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: 
- Node Version:
- Browser: 

## Additional Context
Any other relevant info
```

## Deployment with GitHub Pages (Frontend)

1. Go to repository Settings
2. Navigate to Pages section
3. Select "Deploy from a branch"
4. Choose branch and folder
5. Save

Or use GitHub Actions for automated deployment.

## Release Management

### Create a Release

```bash
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```

Go to GitHub → Releases → Draft a new release:
1. Choose tag (v1.0.0)
2. Add release title
3. Add release notes
4. Mark as latest release
5. Publish

### Semantic Versioning

Follow [semver](https://semver.org/):
- MAJOR.MINOR.PATCH
- v1.0.0 → Major release
- v1.1.0 → Minor feature
- v1.0.1 → Patch/bug fix

## GitHub Actions Examples

### Automatic Deployment to Heroku

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: ${{secrets.HEROKU_APP_NAME}}
        heroku_email: ${{secrets.HEROKU_EMAIL}}
```

## Protecting Main Branch

1. Go to repository Settings
2. Click "Branches"
3. Add rule for "main" branch:
   - Require pull request reviews
   - Require status checks to pass
   - Require branches to be up to date
   - Require code review from codeowners

## CODEOWNERS File

Create `.github/CODEOWNERS`:

```
# Default owners for the repo
* @your-username

# Backend owners
/backend/ @backend-dev

# Frontend owners
/frontend/ @frontend-dev

# Docs
/*.md @your-username
```

## Useful GitHub Commands

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/document-intelligence-hub.git

# List branches
git branch -a

# Switch branch
git checkout develop

# Create and switch to new branch
git checkout -b feature/new-feature

# Push branch to GitHub
git push origin feature/new-feature

# View commit history
git log --oneline

# Revert commit
git revert <commit-hash>

# Create patch
git format-patch -1 <commit-hash>
```

## GitHub Discussions

Enable team communication:
1. Settings → Features
2. Enable "Discussions"
3. Create categories:
   - Announcements
   - General
   - Ideas
   - Q&A

## Repository Secrets

Go to Settings → Secrets and Variables → Actions:

Add secrets for CI/CD:
- `HEROKU_API_KEY`
- `MONGODB_URI`
- `OPENAI_API_KEY`
- `GITHUB_TOKEN`

## README Badge Examples

Add to top of README:

```markdown
[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/YOUR_USERNAME/document-intelligence-hub.svg)](https://github.com/YOUR_USERNAME/document-intelligence-hub)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5+-green.svg)](https://www.mongodb.com/)
```

## Community Guidelines

Create `CODE_OF_CONDUCT.md`:

```markdown
# Code of Conduct

## Our Pledge
We are committed to providing a welcoming and inspiring community...

## Our Standards
Examples of behavior that contributes to creating a positive environment:
- Using welcoming and inclusive language
- Being respectful of differing opinions
- Accepting constructive criticism
- Focusing on what is best for the community

## Enforcement
Instances of abusive, harassing, or otherwise unacceptable behavior may be reported...
```

## Contributing Guidelines

Create `CONTRIBUTING.md`:

```markdown
# Contributing to Document Intelligence Hub

## Getting Started
1. Fork the repository
2. Clone your fork
3. Create a feature branch
4. Make your changes
5. Submit a pull request

## Development Setup
See [QUICKSTART.md](QUICKSTART.md)

## Coding Standards
- Follow existing code style
- Write descriptive commit messages
- Add comments for complex logic
- Test your changes

## Pull Request Process
1. Update README if needed
2. Ensure tests pass
3. Request review from maintainers
4. Address feedback
```

## License

Add `LICENSE` file (MIT license example):

```
MIT License

Copyright (c) 2024 Your Name

Permission is hereby granted, free of charge...
```

## Archiving & Deprecation

If repository is archived:

```bash
git archive --format zip HEAD > document-intelligence-hub.zip
```

Add to README:
```markdown
⚠️ **This project is archived and no longer maintained.**
```

---

## Quick Reference

| Task | Command |
|------|---------|
| Initialize | `git init` |
| Add files | `git add .` |
| Commit | `git commit -m "message"` |
| Push | `git push origin branch` |
| Create branch | `git checkout -b feature` |
| Switch branch | `git checkout branch` |
| Merge branch | `git merge feature` |
| View status | `git status` |
| View log | `git log --oneline` |
| Create tag | `git tag -a v1.0.0 -m "msg"` |
| Push tags | `git push origin --tags` |

For more info, visit [GitHub Docs](https://docs.github.com)
