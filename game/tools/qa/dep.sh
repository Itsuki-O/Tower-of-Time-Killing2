cd /home/claude/tower-of-time-killing2/game && sh deploy.sh 2>&1 | tail -1; cd ..; git add -A; git commit -qm "$1

Co-Authored-By: Claude <noreply@anthropic.com>"; git push -q origin HEAD 2>&1 | grep -v remote; git status -sb | head -1; cat version.json
