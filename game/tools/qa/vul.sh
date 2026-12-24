cd /tmp/qa; export PORT=4175
(for w in sword,dagger,spear,bow,gadget hammer,staff,brush,axe,scythe whip,fist,tome,fan,gunlance; do timeout 1500 python3 sk.py o_$(echo $w|cut -d, -f1) $w ou 5; done; timeout 1500 python3 sk.py o_kusari kusari,shield,umbrella,harp,boomerang,hero ou 5) > vc.log 2>&1 &
(for r in 1-20 21-40 41-60 61-80 81-100; do timeout 2400 python3 ul.py u1_$r $r 1; done; for r in 1-20 21-40 41-60 61-80 81-100; do timeout 2400 python3 ul.py u2_$r $r 2; done) > vd.log 2>&1 &
wait; echo done > vul.done
