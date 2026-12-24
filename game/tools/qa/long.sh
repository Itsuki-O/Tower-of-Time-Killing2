cd /tmp/qa; export PORT=4180
for a in "tower 8 30 1 spear god" "tower 30 55 3 staff god" "tower 55 80 6 axe god" "tower 80 100 10 hero god" "basement 1 30 3 fist god" "basement 70 100 12 kusari god" "endless 1 40 8 bow god"; do CAP=560 timeout 640 python3 run.py $a 2>&1 | grep "^tower\|^base\|^endl\|^log" ; done > long.log 2>&1
echo done >> long.log
