# 今のテストビルドを別の場所に写して、別の番号で見られるようにする: snap.sh 番号
rm -rf /tmp/qa/snap$1; cp -r /home/claude/tower-of-time-killing2/game/dist-test /tmp/qa/snap$1; cd /tmp/qa/snap$1; (setsid python3 -m http.server $1 >/dev/null 2>&1 &)
