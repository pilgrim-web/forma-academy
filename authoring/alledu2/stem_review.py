"""Validate the displayed STEM supplements, without writing to the installed engines."""
from pathlib import Path
import json
import subprocess
import tempfile
import engine

root = engine.ROOT.parents[1]
counts = {'math':156, 'physics':38, 'biology':108}
targets = {('수학','57'), ('수학','69'), ('물리','dynamics'), ('생물학','49'), ('생물학','97')}

def review():
    sources = [root/name for name in ['reading.js','reading.css','tests/reading.cjs',
               'explore.js','study.js','render.js','courses.js','purify.js']]
    sources.extend(root/(subject+ext) for subject in counts for ext in ['.js','.html','-reading.js'])
    sources.extend([engine.AUDIT/'engine-feedback.json',engine.AUDIT/'questions.json',
                    engine.ROOT/'engine.py',Path(__file__),engine.EDU/'alledu.py'])
    hashes = {p.name:engine.digest(p) for p in sources}
    with tempfile.TemporaryDirectory() as directory:
        draft=Path(directory)/'excerpts.json'
        subprocess.run(['node','tests/reading.cjs',str(draft)],cwd=root,check=True)
        rows=json.loads(draft.read_text())
        expected=[(s,i) for s,n in counts.items() for i in range(n)]
        if [(row['course'],row['index']) for row in rows]!=expected:
            raise ValueError('incomplete set')
        for row in rows:
            subject=row['course']
            # Duration is an editorial estimate for the excerpt, never a measured lesson time.
            engine.alledu.validate(dict(id=f"{subject}-{row['index']}",version='2.0-alpha',
                subject=subject,audience='Supplement to current lesson',minutes=5,
                locales=row['locales'],teacher=dict(criteria=['Explain the comparison using the displayed evidence.'],
                retry='Revisit the worked steps.',access='Read the numbered steps.')))
        cases=[c for c in engine.feedback() if (c['subject'],c['item']) in targets]
        if len(cases)!=len(targets):raise ValueError('audit cases changed')
        report=dict(status='teacher_review_required',release=False,inputs=hashes,issues=[],
            draft_sha256=engine.digest(draft),counts=counts,locales=4,
            scope='Student reading supplements. Structure and UI checks only. No standards or teaching approval.',
            jobs=[engine.plan(c,[]) for c in cases])
        report['vnext']=engine.verify(report,draft,sources)
        (engine.ROOT/'stem-review.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
        print(report['vnext'],len(rows),'supplements',len(cases),'review plans')

if __name__=='__main__':
    review()
