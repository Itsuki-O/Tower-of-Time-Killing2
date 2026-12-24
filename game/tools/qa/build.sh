cd /home/claude/tower-of-time-killing2/game && npx tsc --noEmit && npx vite build --mode test --base ./ --outDir dist-test --emptyOutDir 2>&1 | tail -1; sh /tmp/qa/srv.sh
