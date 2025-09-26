#!/bin/bash
# Simple script to create a GitHub repo from this directory and push the code.
# Requirements: gh CLI (https://cli.github.com/), git, and you must be logged in via `gh auth login`.
set -e
REPO_NAME=${1:-online-voting}
VISIBILITY=${2:-public} # public or private
echo "Creating GitHub repo: $REPO_NAME (visibility: $VISIBILITY)"
# init git if not initialized
if [ ! -d .git ]; then
  git init
  git checkout -b main || true
  git add .
  git commit -m "Initial commit — Online Voting System (GitHub-ready)"
fi
# create repo with gh (will fail if repo exists)
gh repo create "$REPO_NAME" --"$VISIBILITY" --source=. --remote=origin --push || {
  echo "gh repo create failed (maybe repo already exists). Trying to set remote and push."
  git remote add origin "https://github.com/$(gh api user --jq .login)/$REPO_NAME.git" || true
  git push -u origin main
}
echo "Repository created and pushed. Visit: https://github.com/$(gh api user --jq .login)/$REPO_NAME"
echo ""
echo "Next steps:"
echo "1) Add secrets (if needed) in repo Settings → Secrets → Actions (e.g., JWT_SECRET)"
echo "2) In your machine, run backend and frontend as described in README.md"
