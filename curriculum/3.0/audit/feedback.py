"""Run after build.py. Synthetic checks only, no learner records or release actions."""
import json,hashlib,collections
from pathlib import Path
root=Path(__file__).resolve().parent
raw=(root/'questions.json').read_bytes()
rows=json.loads(raw)['rows']
idx={(r[0],r[2]):r for r in rows}
cases=[]
def case(sub,key,kind,observed,repair,proof):
 row=idx[sub,str(key)]
 cases.append(dict(subject=sub,item=str(key),target=row[4],issue=kind,excerpt=row[5],observed=observed,revision=repair,acceptance=proof,review='teacher_required',state='proposed_regression'))
case('수학',69,'assessment_alignment','그래프 단원의 첫 문항이 f(2) 대입','축과 단위가 있는 요금 그래프에서 절편과 변화율을 찾게 한다','식이 주어지지 않아도 두 값을 읽고 단위와 의미를 설명한다')
case('수학',57,'prerequisite','양수 범위 연습에 음수 해가 출현','선수 진단에 따라 양수 범위와 음수 확장을 분리','6학년 기초 생성에서는 음수 해가 없고 확장에는 필요한 선행 설명이 있다')
case('물리','dynamics','evidence_reasoning','공식에 주어진 숫자를 대입하는 예제','동일한 축척으로 두 수레의 힘 화살표와 속도 변화표를 연결','힘과 질량을 각각 고정한 비교에서 가속도를 구하고 관측 근거로 설명한다')
case('생물학',49,'ambiguous_referent','두 평균과 가장 다른 줄의 비교 대상을 추론해야 한다','A와 B의 단위, 같은 번호의 의미와 차이의 평균을 표시','학생이 비교 대상을 말하고 원인 단정에 필요한 추가 관찰을 제안한다')
case('생물학',97,'grade_progression','고학년에도 같은 주제의 첫 개념 확인 문항이 반복된다','새싹의 관찰과 세포 신장 모형을 연결하고 경쟁 설명을 제시','초등 관찰만으로 고교 목표가 통과되지 않는다')
case('돈과 경제','1B','transfer','같은 주 자료를 활용하는 평가','새 배분 사례를 제시하고 한계비용 계산과 편익 해석을 구분','제약이 달라지면 어떤 선택과 차선책이 바뀌는지 설명한다')
case('철학',13,'open_response','결론이 달라도 근거와 반론을 평가해야 한다','서로 다른 두 배분안을 같은 기준으로 채점','배분 합계가 같고 근거가 타당한 두 상반 답안을 모두 허용한다')
case('소통의 기술',49,'performance','청중별 글쓰기만으로 토론 증거가 부족하다','청자의 재진술과 질문에 대한 실시간 응답을 관찰','발표 원고와 토론 관찰을 따로 기록하고 미관찰은 보류한다')
case('음악',49,'performance','기호와 설명은 실제 연주 관찰을 대신하기 어렵다','기호 이해와 시연의 판정을 분리','교사 관찰 없는 연주 수행은 미확인으로 둔다')
checks={'math69_substitution':'f(2)' in idx['수학','69'][5],'math57_negative_solution':'□ + 15 = 4' in idx['수학','57'][5],'bio49_two_means':'두 평균' in idx['생물학','49'][5],'bio_concept_unique_count':len(set(r[5].split(' / ')[0] for r in rows if r[0]=='생물학')),'total':len(rows)}
print(checks)
assert checks['total']==662 and checks['math69_substitution'] and checks['math57_negative_solution'] and checks['bio49_two_means']
record={'version':'2026-12-24','source_sha256':hashlib.sha256(raw).hexdigest(),'scope':'offline observation and proposed tests only','checks':checks,'cases':cases,'next_review':{'allEdu':'Compare the specified student action with the actual task and teacher evidence. Preserve counterexamples and independently authored positive cases.','orchestrator':'Route missing evidence to subject, visual, language or field review. Re-check affected IDs after revisions.','vNext':'Keep the reviewed version, human rationale and decision separate from the technical checks. Missing observations remain unknown.'}}
(root/'engine-feedback.json').write_text(json.dumps(record,ensure_ascii=False,indent=2))
