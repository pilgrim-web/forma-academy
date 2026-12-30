"""Local allEdu extension. Build review drafts only."""
from pathlib import Path
import sys, json, hashlib, tempfile, subprocess, re
ROOT=Path(__file__).resolve().parent
AUDIT=ROOT.parents[1]/'curriculum/3.0/audit'
EDU=Path.home()/'.allEdu'
VN=Path.home()/'.vNext/repos/production_governance_core'
sys.path[:0]=[str(EDU),str(VN)]
import alledu
from orchestrator import OrchestratorService,OrchestratorRequest,OrchestratorWorkFamily
from core.policy.transition_policy import TransitionPolicy
from core.policy.policy_types import PolicyDecisionStatus
from core.state.state_contracts import StateDomain

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def feedback():
    packet=json.loads((AUDIT/'engine-feedback.json').read_text())
    if packet['source_sha256']!=digest(AUDIT/'questions.json'):
        raise ValueError('stale question evidence')
    return packet['cases']

def requirements(c):
    key=c['issue']
    return {'assessment_alignment':['graph','interpretation'],
            'prerequisite':['domain_test','prerequisite'],
            'evidence_reasoning':['visual','controlled_comparison','reasoning'],
            'ambiguous_referent':['labelled_data','worked_comparison'],
            'grade_progression':['new_concept','new_performance'],
            'transfer':['new_context','marginal_analysis'],
            'open_response':['alternative_answers','reasoning_rubric'],
            'performance':['observed_performance','observer_rubric']}[key]

def route(c,missing):
    if not missing:return 'independent_subject_review'
    if c['issue']=='performance':return 'field_observation'
    if c['issue']=='ambiguous_referent':return 'language_and_visual_review'
    if set(missing)&{'visual','graph'}:return 'visual_review'
    return 'curriculum_review'

def plan(c,missing):
    stage=route(c,missing)
    req=OrchestratorRequest(request_id='fa2-'+hashlib.sha256((c['subject']+c['item']+stage).encode()).hexdigest()[:12],
        actor_id='local-assistant',actor_role='proposer',action_type='propose',target_scope='project',
        target_id='forma-academy',requested_action=f"{stage} | {c['subject']} {c['item']} | {c['revision']} | {c['acceptance']}",
        requested_status='review',work_family=OrchestratorWorkFamily.WEB_FRONTEND)
    r=OrchestratorService().compile_request(req)
    if not (r.plan and r.plan.planning_only and r.status.value=='plan_ready' and r.guardrail_report.decision.value=='pass'):
        raise RuntimeError('planning refused')
    return dict(id=req.request_id,subject=c["subject"],item=c["item"],acceptance=c["acceptance"],stage=stage,missing=missing,planning_only=True,policy=r.guardrail_report.decision.value)

def audit(lesson,copy,rows,evidence):
    alledu.validate(lesson)
    issues=set()
    if set(copy)!=set(lesson['locales']) or set(copy)!={'ko','en','es','zh-Hans'}:issues.add('translation')
    for lang,parts in lesson['locales'].items():
        if len(set(parts))!=6 or any(re.search(r'2\s*\+\s*2\s*=\s*5|placeholder',s,re.I) for s in parts):issues.add('invalid_text')
        if not all(x in evidence.get(lang,'') for x in 'ABC'):issues.add('evidence_task')
        texts=copy.get(lang,[])
        if len(texts)!=6 or len(set(texts))!=6 or any(not t.strip() for t in texts):
            issues.add('reasoning');continue
        if not all(x in parts[3] for x in 'AB') or not all(x in parts[4] for x in 'AC'):issues.add('visual')
        if any(x not in texts[4] for x in ['4 × (6 ÷ 3) = 8 N','8 ÷ 8 × 3 = 3 m/s']):issues.add('solution')
        if 'm/s²' not in texts[1] or '6 N' not in texts[2] or '12 N' not in texts[2]:issues.add('reasoning')
        if any(v not in parts[5] for v in ['4 kg','6 m/s','3']):issues.add('translation')
    if len(rows)!=3 or any(len(r)!=4 or min(r[:2])<=0 for r in rows):return issues|{'visual'}
    a,b,c=rows
    if not (a[0]==b[0] and a[1]!=b[1] and a[1]==c[1] and c[0]==2*a[0]):issues.add('controlled_comparison')
    if any(f!=m*v1 or 2*v1!=v2 for f,m,v1,v2 in rows):issues.add('invalid_model')
    if rows!=[[6,2,3,6],[6,3,2,4],[12,2,6,12]]:issues.add('explanation_data_mismatch')
    return issues

def verify(report,html,source):
    if report['draft_sha256']!=digest(html) or report['inputs']!={p.name:digest(p) for p in source}:
        raise ValueError('evidence changed')
    if report['release'] is not False or report['issues'] or report['status']!='teacher_review_required':raise ValueError('blocked')
    decision=TransitionPolicy().evaluate(StateDomain.RUN,'fa2-technical-review','running','completed','command')
    if decision.status!=PolicyDecisionStatus.ALLOW or not decision.is_core_issued():raise PermissionError('policy')
    return 'technical_check_only'

def build():
    import render
    src=ROOT/'lesson.json'
    source=[src,ROOT/'rubric.json',ROOT/'engine.py',ROOT/'render.py',AUDIT/'engine-feedback.json',AUDIT/'questions.json',EDU/'alledu.py']
    with tempfile.TemporaryDirectory() as tmp:
        folder=Path(tmp)/'draft'
        result=alledu.compile_lesson(src,folder)
        raw=json.loads((folder/'teacher.json').read_text())
        lesson={k:raw[k] for k in json.loads(src.read_text())}
        if result['student_sha256']!=digest(folder/'student.html'):raise ValueError('draft mismatch')
        issues=audit(lesson,render.copy,render.rows,render.evidence)
        if issues:raise ValueError(sorted(issues))
        if render.exam!=[[8,2,4,8],[8,4,2,4],[16,2,8,16]]:
            raise ValueError('assessment rubric mismatch')
        cases=feedback()
        jobs=[plan(c,[] if c['item']=='dynamics' else requirements(c)) for c in cases]
        html=folder/'preview.html'
        html.write_text(render.page(lesson))
        report=dict(status='teacher_review_required',issues=sorted(issues),draft_sha256=digest(html),
            original_compiler_hash=result['student_sha256'],inputs={p.name:digest(p) for p in source},jobs=jobs,
            teacher=dict(lesson['teacher'],rubric=json.loads((ROOT/'rubric.json').read_text())),release=False,scope='Physics dynamics only. Other eight cases are work requests.')
        report['vnext']=verify(report,html,source)
        (ROOT/'preview.html').write_bytes(html.read_bytes())
        (ROOT/'review.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
        print(report['vnext'],len(jobs),'plans')
if __name__=='__main__':build()
