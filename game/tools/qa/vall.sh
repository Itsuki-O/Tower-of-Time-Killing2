cd /tmp/qa
(for w in whip,fist,fan gunlance,kusari; do timeout 900 python3 sk.py a_$(echo $w|cut -d, -f1) $w sk 5 25; done) > va.log 2>&1 &
(for w in shield,umbrella,harp boomerang,hero,hammer; do timeout 900 python3 sk.py a_$(echo $w|cut -d, -f1) $w sk 5 25; done) > vb.log 2>&1 &
wait; echo done > vall.done
