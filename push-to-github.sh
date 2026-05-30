#!/bin/bash
git add artifacts/portfolio/index.html artifacts/portfolio/public/sitemap.xml artifacts/portfolio/public/robots.txt
git commit -m "fix: update all URLs to nadiayoussef.xyz"
git remote remove github 2>/dev/null
git remote add github https://${GITHUB_TOKEN}@github.com/Nadia365/portfolio.git
git push github main
