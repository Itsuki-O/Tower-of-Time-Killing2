pgrep -f "port 4173" >/dev/null || (cd /home/claude/tower-of-time-killing2/game && nohup npx vite preview --outDir dist-test --port 4173 >/tmp/pv.log 2>&1 &)
pgrep -f "http.server 4174" >/dev/null || (cd /tmp/qa/old && nohup python3 -m http.server 4174 >/dev/null 2>&1 &)
sleep 4
