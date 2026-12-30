import unittest
import json
import copy
import engine as e
import render

class Pilot(unittest.TestCase):
    def setUp(self):
        self.lesson=json.loads((e.ROOT/'lesson.json').read_text())
        self.args=copy.deepcopy([self.lesson,render.copy,render.rows,render.evidence])

    def check(self,reason):
        self.assertIn(reason,e.audit(*self.args))

    def test_reference(self):
        self.assertEqual(e.audit(*self.args),set())
        html=render.page(self.lesson)
        self.assertEqual(html.count('<section hidden>'),20)
        self.assertEqual(html.count('<form '),4)
        self.assertNotIn('src=',html)

    def test_false_text(self):
        self.args[0]['locales']['ko'][1]='2 + 2 = 5'
        self.check('invalid_text')

    def test_missing_language(self):
        del self.args[1]['es']
        self.check('translation')

    def test_missing_reason(self):
        self.args[1]['en'][2]=''
        self.check('reasoning')

    def test_solution(self):
        self.args[1]['ko'][4]='18 N'
        self.check('solution')

    def test_missing_task(self):
        self.args[3]['zh-Hans']=''
        self.check('evidence_task')

    def test_force(self):
        self.args[2][1][0]=9
        self.check('controlled_comparison')
        self.check('invalid_model')

    def test_velocity(self):
        self.args[2][0][3]=7
        self.check('invalid_model')

    def test_route(self):
        cases=e.feedback()
        plans=[e.plan(c,e.requirements(c)) for c in cases]
        self.assertEqual(len(set(p['id'] for p in plans)),9)
        self.assertTrue(all(p['planning_only'] for p in plans))

    def test_guard(self):
        p=e.ROOT/'lesson.json'
        report=dict(inputs={},draft_sha256='changed',issues=[],status='teacher_review_required',release=False)
        with self.assertRaisesRegex(ValueError,'changed'):e.verify(report,p,[])
        report.update(draft_sha256=e.digest(p),release=True)
        with self.assertRaisesRegex(ValueError,'blocked'):e.verify(report,p,[])

if __name__=='__main__':unittest.main()
