#!/bin/bash
git remote remove github 2>/dev/null
git remote add github https://${GITHUB_TOKEN}@github.com/Nadia365/portfolio.git
git push github main
