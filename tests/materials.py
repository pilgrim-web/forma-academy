"""Independently check the displayed numeric evidence in the Chrome export."""
from pathlib import Path
import re, json, sys, statistics
base=Path(sys.argv[1])
bio,music=[json.loads((base/(k+'.json')).read_text()) for k in ('biology','music')]
for index in range(432):
    n=index%108
    if not n:continue
    g=n//12
    row=bio[index]
    values=re.findall(r'([123]) A · (\d+) \1 B · (\d+)',row[2])
    assert len(values)==min(3,g+1),(index,values)
    a,b=zip(*[(int(x),int(y)) for _,x,y in values])
    d=[y-x for x,y in zip(a,b)]
    assert min(*a,*b)>=0
    if n%12==8:assert max(*a,*b)<=20
    assert 'B − A = '+', '.join(map(str,d))+' ·' in row[-1]
    if g>=4:
        means=list(map(float,row[-1].split('≈ ')[1].split(' ·')[0].split(', ')))
        assert all(abs(m-statistics.mean(v))<.005 for m,v in zip(means,[a,b,d]))
        assert 'max Δ − min Δ = '+str(max(d)-min(d))+' ·' in row[-1]
    pattern=r'[AB] · ([0-3 ]+) · (\d+) BPM · ([pf])'
    first,second=re.findall(pattern,music[index][2])
    assert (first[0]==second[0])==(n%12 in (5,6))
    assert (first[1]!=second[1])==(n%12==5)
    assert (first[2]!=second[2])==(n%12==6)
    for offset in (108,216,324):
        assert values==re.findall(r'([123]) A · (\d+) \1 B · (\d+)',bio[n+offset][2])
        assert [first,second]==re.findall(pattern,music[n+offset][2])
print('PASS 428 biology numeric sets + 428 music pairs')
