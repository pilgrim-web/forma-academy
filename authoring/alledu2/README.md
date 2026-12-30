# Forma Academy | allEdu 2.0 alpha 1

저장소 루트에서 다음 명령으로 검토본을 다시 만든다.

    cd authoring/alledu2
    python3 -B engine.py
    python3 -B -m unittest

이 컴퓨터의 ~/.allEdu 및 ~/.vNext/repos/production_governance_core 설치가 필요하다. preview.html은 단독으로 오프라인에서 열린다. CDE 원문 링크만 인터넷을 사용한다. 실제 사이트에 연결하지 않았다. 생성 실패 시 이전 파일이 남을 수 있으므로 성공 출력과 review.json 해시를 확인한다.

## 검토 흐름

1. allEdu에서 lesson.json을 컴파일하고 기본 산출물 해시를 확인한다. 교사용 데이터에서 수업을 읽어 별도 렌더러로 학생 시안을 만든다.
2. 감사 자료와 문항 파일의 연결을 확인하고 9개 사례의 보완 요구를 Orchestrator 검토 계획으로 변환한다. 8개는 미구현이다. 물리만 교과 검토로 보낸다. 계획은 업무를 실제 배정하거나 실행하지 않는다.
3. 로컬 검증기가 입력과 결과 해시, 오류와 배포 금지를 검사한다. vNext는 기술 점검 실행의 상태 전이 허용 여부만 평가한다. 설치본 변경, 모델 재학습, 자동 승인 기능은 없다.

## 교사용 확인

[HS-PS2-1](https://www2.cde.ca.gov/cacs/id/web/29147) 관련 20분 설계안이다. 도입 4분, 탐구 4분, 연습 4분, 평가 8분으로 실측 전이다. 데이터는 등가속도 모형에서 만든 값이다. 실제 실험 자료의 산포 해석은 별도 과제다.

연습 표의 가속도는 순서대로 3, 2, 6이고 새 평가 표는 4, 2, 8 m/s²이다. 화살표는 두 표 모두 1 N당 10 SVG 단위다. review.json의 teacher.rubric으로 4개 항목을 각각 1점으로 채점한다. 서술 답안은 저장되지 않으므로 이동 전 직접 확인한다. 풀이 공개가 가능한 자기주도 학습용이다.

검사는 이 수업의 고정 수치와 일부 문구에 한정된다. 다음 검토자는 네 언어에서 학생이 화살표와 속도의 차이를 말할 수 있는지, 새 표에서 두 비교의 고정 변수를 구분하는지 확인한다. 익명화한 오답 유형과 실제 활동 시간을 기록하고 재현 가능한 실패 사례를 test_engine.py에 추가한 뒤 수정 전후를 비교한다.

## 수학·물리·생물 본문 확장 검토

저장소 루트에서 Node.js와 jsdom 26을 사용할 수 있는 환경으로 실행한다. jsdom은 검사에만 사용한다.

    node tests/reading.cjs
    python3 -B authoring/alledu2/stem_review.py

두 번째 명령은 첫 번째 검사를 포함한다. 단원별 학생 화면에서 4개 언어의 제목, 안내, 단계, 질문, 확인 내용을 임시 추출해 설치된 allEdu의 형식 검사를 실행한다. 5분은 보충 활동에 넣은 임시 설계값이다. 원래 단원 전체의 수업 시간과 구분한다. 수학은 #lesson-69, 물리는 #lesson-dynamics에서 개념과 풀이를 선택한다. 생물은 #unit-49와 #unit-97에서 처음 표시되는 자료와 심화 탐구를 대조한다.

stem-review.json은 302개 보충 활동의 화면 구조와 입력 파일 해시, 교과 검토 계획 5건을 기록한다. 이전 물리 단일 시안의 review.json과 별개다. 수업 전체의 내용 정확성, 실제 시간, 학생 이해도, 장치별 화면과 인쇄 결과는 자동 판정하지 않는다. 서술형 평가 시에는 근거로 든 값, 단위, 고정한 조건과 결론의 범위를 교사가 확인한다.

참고한 지도 자료는 [California Science Framework Appendix 1](https://www.cde.ca.gov/ci/sc/cf/documents/scifwappendix1.pdf)과 [OpenStax High School Physics Lab Manual](https://assets.openstax.org/oscms-prodcms/media/documents/STUDENT_HS_Physics_Lab_Manual_Full.pdf)이다. 추가한 문제와 수치는 직접 구성한 예시다.
