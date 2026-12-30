# Forma Academy

7과목을 공부하는 정적 웹사이트입니다. 수학 156개 단원, 물리 38개 단원, 돈과 경제 18주·36차시를 제공합니다.

## 초안 보기

프로젝트 폴더에서 아래 명령을 실행한 뒤 [로컬 미리보기](http://localhost:8000)를 엽니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

`index.html`이 첫 화면이고 `math.html`, `physics.html`, `economy.html`이 각 과목의 학습실입니다. 학습실은 공용 스타일을 사용하며 HTML 다운로드 메뉴에서 오프라인용 파일을 저장할 수 있습니다.

‘돈과 경제’의 핵심 읽기, 연습, 평가, 자료 분석은 영어·한국어·스페인어·중국어 간체로 제공됩니다. 한국어·스페인어·중국어 화면의 영어 원문 메뉴에서 긴 읽기와 보충 활동을 열 수 있습니다. 자료 메뉴에서 영어 PDF 20개, EPUB, 출처 검토 문서와 CSV를 개별로 열 수 있습니다.

설치와 빌드 없이 이 폴더를 정적 웹 호스트에서 제공할 수 있습니다. 페이지 하단에서 Good Mind Society의 크레딧, Zelle 후원과 피드백을 찾을 수 있습니다.

## v2.1 내부 검토본

철학·음악·소통의 기술·생물학은 4~12학년별 12개 단원, 과목별 108개 단원으로 구성한다. 네 과목 432개 단원은 영어·한국어·스페인어·중국어 간체 검토본이다. 수학 156단원, 물리 38단원과 돈과 경제 18주 36차시는 별도로 집계한다. [과정표](review-2.1/index.html)에서 제목을 눌러 수업을 연다. 시간 제한 없이 이동할 수 있다. 철학 13번과 나머지 신규 과목 1번에 기존 활동을 유지했다. 첫 화면과 학습실에서 언어를 고를 수 있다. 새 수업 원고는 `authoring/`에 있다. 원고 수정 후 `python3 authoring/build.py`로 네 과목의 HTML과 데이터를 갱신한다.

### 수업을 찾아가는 방법

메인과 학습실 상단의 **학습 과정**에서 일곱 과목으로 이동한다. 철학·소통의 기술·음악·생물학은 위쪽에서 학년군을 고르고 학습 목차에서 학년과 01~12 번호를 선택한다. 모바일에서는 목차를 좌우로 밀 수 있다. 탐구 활동에서 자료를 살피고 생각 기록에 답을 쓴 뒤 확인과 수정에서 첫 답변과 비교한다. 화면 번호는 학년마다 다시 시작하고 기존 단원 주소는 그대로 유지된다.

### 학교에서 미리 준비하기

1. HTTPS로 제공되는 학습실을 사용할 기기의 일반 브라우저에서 연다. 로컬 개발 시에는 localhost를 사용한다.
2. **오프라인 저장**을 누른 뒤 용량과 **저장본 열기**가 표시되는지 확인한다. 저장본 링크를 즐겨찾기에 추가한다. 필요한 과목마다 반복한다.
3. 인터넷을 끊고 기기를 다시 켜서 같은 브라우저와 프로필에서 열어 본다. 답변을 작성하고 재실행해 복원까지 확인한다. 기기에서 브라우저 데이터를 삭제하면 진도와 수업 사본도 사라질 수 있다.
4. 수업이 개정되면 온라인 원본 주소에서 과목을 다시 저장한다. HTML 다운로드는 한 과목만 담으므로 다른 과목 링크를 숨긴다. 묶음 검토본은 student 폴더를 함께 보관하면 과목 간 이동이 가능하다. Apple ‘파일’ 미리보기 대신 위 Safari 저장 경로를 사용한다. 외부 출처와 PDF·EPUB 보충 자료는 별도다.

### 진도 확인

학생은 과목의 **진도 요약 저장**으로 JSON을 내보낸다. 교사는 [진도 확인 도구](teacher/review.html)를 브라우저로 열고 파일을 선택한다. 파일에 학생 이름과 자유 답변이 없으므로 전달받은 순서를 확인하고 별칭을 적는다. 신규 요약의 메모는 같은 브라우저에서 같은 파일을 다시 불러오면 표시된다. 구형 요약의 메모는 인쇄한다. [개인 백업과 복원 안내](teacher/RESTORE.md)를 참조한다. 교사 도구로 내보낸 요약을 학생 기록 복구에 사용할 수 없다. 같은 기기에서 학생별로 별도 기기 프로필을 사용한다.

### 개발 검증

Playwright가 준비된 환경에서 저장소 루트에서 실행한다. 외부 브라우저 실행 파일은 BROWSER_PATH로 지정할 수 있다.

```sh
node tests/navigation.cjs
ALL_LESSONS=1 node tests/browser.cjs chromium
node tests/browser.cjs webkit
TABLET=1 node tests/browser.cjs chromium
```

기존 세 과목은 DOMPurify 3.5.2를 로컬에서 사용한다. [라이선스](DOMPurify-LICENSE.txt)를 전달본에 포함한다. [시험 결과와 배포 보류 항목](VERIFICATION-2.1.md)을 확인한다.

### 과정표와 검토본 재생성

빈 작업 폴더를 사용한다. Playwright가 설치된 경로와 Chrome 실행 파일을 환경에 맞게 지정한다. BASELINE은 변경 전 복사본이 있을 때만 지정한다. 실행 결과의 PASS와 검토 대기 내역을 확인한 뒤 압축본을 검사한다.

```sh
python3 -B authoring/build.py
D=$(mktemp -d)
mkdir -p "$D/rows" "$D/review/student" "$D/review/teacher"
LOGDIR="$D/rows" OUTPUT="$D/review/student" ALL_LESSONS=1 node tests/browser.cjs chromium
cp review-2.1/teacher/{A,B}.json "$D/review/teacher/"
LOGDIR="$D/rows" STUDENT="$D/review/student" node tests/audit.cjs
python3 -B tests/materials.py "$D/rows"
python3 -B authoring/review.py "$D/rows" "$D/review"
```
