"""Compile philosophy readers. Each blank line starts a new printed page."""
import json
from pathlib import Path

def readers():
    folder = Path(__file__).with_name('readings')
    references = json.loads((folder/'sources.json').read_text())
    result = {}
    for path in sorted(folder.glob('*.txt')):
        key, lang, _ = path.name.split('.')
        grade, number = map(int, key.split('-'))
        assert 7 <= grade <= 12 and 1 <= number <= 12
        title, body = path.read_text().strip().split('\n',1)
        pages = [page.splitlines() for page in body.split('\n\n')]
        assert 5 <= len(pages) <= 10 and all(len(p)>=3 for p in pages),path
        entry = result.setdefault((grade-4)*12+number,{'sources':references[key]})
        entry[lang] = dict(title=title, pages=pages)
    assert set(result)==set(range(37,109)), "Expected 12 readings per grade, 7–12"
    for i,entry in result.items():
        assert set(entry)=={'sources','ko','en','es','zh-Hans'} and entry['sources'], i
        for lang in ('ko','en','es','zh-Hans'):
            assert len(entry[lang]['pages'])==5 and entry[lang]['title'].strip(), (i,lang)
    return result

def atlas():
    rows=Path(__file__).with_name('philosophy-atlas.txt').read_text().splitlines()
    rows=[s for s in rows if s.strip() and not s.startswith('#')]
    assert len(rows)==12*7
    entries=[]
    for index in range(0,len(rows),7):
        info,work,excerpt,reading,context,other,logic=rows[index:index+7]
        topic,period,url,reference=info.split()
        assert int(topic)==len(entries)+1 and url.startswith('https://')
        assert all(len(line.split('|'))==4 for line in (work,reading,context,other,logic))
        entries.append(dict(period=int(period),url=url,work=work,excerpt=excerpt,reading=reading,
                            context=context,other=other,logic=logic,
                            reference=f'https://plato.stanford.edu/entries/{reference}/'))
    return entries
