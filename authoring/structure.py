"""Compile localized themes, cases, grade-specific tasks and models."""
from pathlib import Path

def lines(name):
    return [x.strip() for x in Path(__file__).with_name(name+'.txt').read_text().splitlines()
            if x.strip() and not x.startswith('#')]

def four(s):
    assert len(s.split('|'))==4 and all(t.strip() for t in s.split('|')),s
    return s

def structure(key):
    source=lines(key)
    step=2 if key=='music' else 4
    assert len(source)==12*step
    def section(file,count):
        items=lines(file)
        start=items.index('['+key+']')+1
        result=list(map(four,items[start:start+count]))
        assert len(result)==count
        return result
    grades=section('grade-goals',9)
    goals=section('unit-goals',36 if key=='philosophy' else 12)
    focus=section('focus',24 if key=='philosophy' else 36) if key in ('philosophy','communication') else []
    action=section('lesson-actions',12 if key=='philosophy' else 18)
    if key=='philosophy':
        action=[None]*6+action
        seminar=list(map(four,lines('philosophy-seminar')))
        checks=list(map(four,lines('philosophy-checks')))
        examples=list(map(four,lines('philosophy-examples')))
        assert len(seminar)==120 and len(checks)==len(examples)==6
    themes=[]
    for i in range(12):
        a=source[i*step:(i+1)*step]
        if key=='philosophy':
            # Source order is twelve middle-grade pairs followed by twelve upper pairs.
            upper=lines('philosophy-upper')
            assert len(upper)==48
            ext=upper[2*i:2*i+2]+upper[24+2*i:26+2*i]
            row=dict(concepts=[four(a[0]),four(ext[0]),four(ext[2])],
                     cases=[four(x) if x!='@pilot' else None for x in a[1:]]+[four(ext[1]),four(ext[3])])
        elif key=='communication':
            row=dict(concepts=[four(a[0])],cases=list(map(four,a[1:])))
        elif key=='biology':
            pairs=[list(map(int,x.split(','))) for x in a[3].split()]
            assert len(pairs)==3 and all(len(p)==2 for p in pairs)
            row=dict(concepts=[four(a[0])],fact=four(a[1]),measure=four(a[2]),pairs=pairs)
        else:
            assert len(a[1])==9 and set(a[1])<=set('0123 ')
            row=dict(concepts=[four(a[0])],sounds=a[1].split())
        if key=='philosophy':
            # Each band has two readings and three grade-specific questions.
            row['seminar']=[seminar[j:j+5] for j in (5*i,60+5*i)]
            row['probes']=list(map(four,lines('philosophy-probes')[i::12]))
            assert len(row['probes'])==2
            row['changes']=list(map(four,lines('changes')[4*i:4*i+4]))
            assert len(row['changes'])==4
        if key=='communication':
            row['listener']=four(lines('listeners')[i])
        offset=['philosophy','communication','biology','music'].index(key)*12
        row['transfer']=four(lines('transfer')[offset+i])
        row['objectives']=goals[i::12]
        if focus:
            row['focus']=focus[i::12]
        if key=='philosophy':
            row['elementary']=list(map(four,lines('cases-goals')[i::12]))
            assert len(row['elementary'])==3
        if key=='biology':
            row['depth']=list(map(four,lines('biology-depth')[i*6:i*6+6]))
            assert len(row['depth'])==6
        themes.append(row)
    tasks=lines('tasks')
    start=tasks.index('['+key+']')+1
    prompts=tasks[start:start+9]
    for x in prompts:
        assert all(len(t.split(' / '))==3 for t in four(x).split('|'))
    result=dict(methods=action[::2],outcomes=action[1::2],grades=grades,themes=themes,tasks=prompts,original=13 if key=='philosophy' else 1)
    if key=='philosophy':
        from reader import readers, atlas
        result["readers"]=readers()
        result["atlas"]=atlas()
        result.update(seminarChecks=checks,seminarExamples=examples)
    return result
