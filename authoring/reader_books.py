"""Bundle the A5 chapters printed by tests/philosophy-reader.cjs. Requires pypdf."""
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from reader import readers
import sys

src=Path(sys.argv[1])
dest=Path(__file__).resolve().parent.parent/'philosophy-materials'
dest.mkdir(exist_ok=True)
data=readers()
assert set(data)==set(range(37,109))
labels={
    'ko':('한국어','철학 · 주제 읽기','학년','수업','제목','시작 쪽'),
    'en':('English','Philosophy · Topic readings','Grade','Lesson','Title','Page'),
    'es':('Español','Filosofía · Lecturas temáticas','Grado','Lección','Título','Página'),
    'zh-Hans':('简体中文','哲学 · 主题阅读','年级','课','篇名','页码')
}
def bundle(lang,g):
    out=PdfWriter()
    name=f'Philosophy-G{g:02}-{lang}.pdf'
    _,title,level,lesson,heading,page=labels[lang]
    grade=f'{g}{level}' if lang in ('zh-Hans','ko') else f'{level} {g}'
    out.add_metadata({'/Title':f'{title} · {grade}','/Author':'Forma Academy'})
    index=[f'## [{grade} · PDF]({name})','',f'| {lesson} | {heading} | {page} |','|---|---|---:|']
    for n in range(1,13):
        i=(g-4)*12+n
        chapter=PdfReader(src/lang/f'{i}.pdf')
        reading=data[i][lang]
        assert len(chapter.pages)==len(reading['pages'])==5,(lang,i,len(chapter.pages))
        for sheet in chapter.pages:
            assert abs(float(sheet.mediabox.width)-420)<3
            assert sheet.get('/Contents')
        title=reading['title']
        start=len(out.pages)
        out.append(chapter,outline_item=f'{n:02}   {title}',import_outline=False)
        index.append(f'| [{n:02}](../philosophy.html#unit-{i}) | {title} | {start+1} |')
    out.write(dest/name)
    book=PdfReader(dest/name)
    assert len(book.pages)==60 and len(book.outline)==12
    assert [book.get_destination_page_number(x) for x in book.outline]==list(range(0,60,5))
    print(name,len(book.pages))
    return index+['']

links=' · '.join(f'[{text[0]}](Contents-{lang}.md)' for lang,text in labels.items())
overview=['# Forma Academy · 철학 주제 읽기','',links,'',
    '[오프라인 수업 열기](Forma-Philosophy-Offline.html)','',
    '7~12학년 · 학년별 12편 · 한 편에 A5 다섯 쪽 · 학년별 PDF에 12개의 책갈피가 있습니다.',
    '수업 안에서 언어를 선택하고 주제 읽기를 열면 한 편씩 볼 수 있습니다. 본문은 오프라인으로, 외부 참고 자료는 온라인으로 열립니다.',
    '','영어·스페인어·중국어 간체는 언어 모델 초안을 편집한 검토본입니다. 원어민 전수 감수는 진행하지 않았습니다.',
    '교사용 진도 요약에는 열어 본 쪽 수와 학생의 자기평가가 표시됩니다. 읽기 이해도와 성취도는 교사가 별도로 확인해 주세요.',
    '','| 학년 | '+' | '.join(t[0] for t in labels.values())+' |','|---|---|---|---|---|']
for g in range(7,13):
    overview.append(f'| {g} | '+' | '.join(f'[PDF](Philosophy-G{g:02}-{lang}.pdf)' for lang in labels)+' |')
for lang,text in labels.items():
    contents=[f'# Forma Academy · {text[1]}','',links,'']
    for g in range(7,13):
        contents+=bundle(lang,g)
    (dest/f'Contents-{lang}.md').write_text('\n'.join(contents)+'\n')
(dest/'README.md').write_text('\n'.join(overview)+'\n')
