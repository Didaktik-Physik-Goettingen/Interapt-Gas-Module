"""Generates frontend/src/app/core/services/learning-report-registry.ts from the learning pages' templates (blocks in
the template's order). Usage: python3 tools/make_registry.py frontend/src/app"""
import re, os, sys
APP = sys.argv[1]
LF = os.path.join(APP, 'features/learning_features')
PAGES = [
    ('s1-ideal-gas', 's1', '[1] Das ideale Gas', ['Druck und Temperatur im Teilchenmodell', 'Die Zustandsgleichung', 'Zustandsänderungen im p-V-Diagramm']),
    ('s2-energy', 's2', '[2] Wohin geht die Energie?', ['Innere Energie und Freiheitsgrade', 'Erster Hauptsatz und Wärmekapazitäten', 'Adiabatisch oder isotherm?', 'Freiheitsgrade und κ']),
    ('w1-setup', 'w1', '[5-3] Versuchsaufbau 5', ['Einführung', 'Komponenten']),
    ('w2-thermometer', 'w2', '[5-4] Teil A: Das Gasthermometer', ['Druck bei konstantem Volumen', 'Der absolute Nullpunkt', 'Erwärmen und Abkühlen']),
    ('w3-heat', 'w3', '[5-5] Teil B: Wärme aus dem Kondensator', ['Die Energie des Kondensators', 'Der Druckstoß', 'Von Δp zu den Freiheitsgraden']),
    ('w4-measurement', 'w4', '[5] Messstrategie 5', ['Ablauf', 'Freie Simulation']),
    ('k1-setup', 'k1', '[6-3] Versuchsaufbau 6', ['Einführung', 'Komponenten']),
    ('k2-ruechardt', 'k2', '[6-4] Teil A: Rüchardt', ['Die Gasfeder', 'Schwingungsdauer und κ', 'Selbststeuerung und Gaswechsel']),
    ('k3-clement', 'k3', '[6-5] Teil B: Clément-Desormes', ['Pumpen, Warten, Ablesen', 'Kurz öffnen', 'Der Weg im p-V-Diagramm', 'Längere Öffnungszeiten']),
    ('k4-measurement', 'k4', '[6] Messstrategie 6', ['Ablauf', 'Freie Simulation']),
]

TOKEN = re.compile(
    r'(?P<img><img src="(?P<src>[^"]+)" alt="(?P<alt>[^"]+)")'
    r'|(?P<lamp>learning-lamp-text" \[innerHTML\]="html\[\'(?P<lampkey>\w+)\'\]")'
    r'|(?P<cap>class="image-description" \[innerHTML\]="html\[\'(?P<capkey>\w+)\'\]")'
    r'|(?P<text>\[innerHTML\]="html\[\'(?P<textkey>\w+)\'\]")'
    r'|(?P<q>\[questionId\]="q\.(?P<qname>question\d+)\.questionId")'
)

def question_ids(route):
    src = open(os.path.join(LF, route, f'{route}-questions.ts')).read()
    return dict(re.findall(r"export const (question\d+)[^=]*= \{\s*questionId: '([^']+)'", src))

out_pages = []
imports = []
for route, alias, title, subs in PAGES:
    imports.append(f"import * as {alias} from '../../features/learning_features/{route}/{route}-content';")
    qids = question_ids(route)
    tpl = open(os.path.join(LF, route, f'{route}.html')).read()
    parts = re.split(r'@if \(page\(\) === (\d)\) \{', tpl)
    for i in range(1, len(parts), 2):
        n = int(parts[i]); body = parts[i + 1]
        blocks = []
        pending_img = None
        for m in TOKEN.finditer(body):
            if m.group('img'):
                if pending_img: blocks.append(pending_img)
                pending_img = {'type': 'image', 'src': m.group('src'), 'alt': m.group('alt')}
            elif m.group('cap'):
                key = m.group('capkey')
                if pending_img:
                    pending_img['caption'] = f'{alias}.{key}'
                    blocks.append(pending_img); pending_img = None
                else:   # a video's caption: the report shows the link as text
                    blocks.append({'type': 'text', 'html': f'{alias}.{key}'})
            elif m.group('lamp'):
                if pending_img: blocks.append(pending_img); pending_img = None
                blocks.append({'type': 'text', 'html': f'{alias}.{m.group("lampkey")}', 'style': 'lamp'})
            elif m.group('text'):
                if pending_img: blocks.append(pending_img); pending_img = None
                blocks.append({'type': 'text', 'html': f'{alias}.{m.group("textkey")}'})
            elif m.group('q'):
                if pending_img: blocks.append(pending_img); pending_img = None
                blocks.append({'type': 'question', 'questionId': qids[m.group('qname')]})
        if pending_img: blocks.append(pending_img)
        out_pages.append((route, n, title, subs[n - 1], blocks))

def fmt(b):
    if b['type'] == 'text':
        return f"{{ type: 'text', html: {b['html']}" + (f", style: '{b['style']}'" if 'style' in b else '') + ' }'
    if b['type'] == 'image':
        alt = b['alt'].replace("'", "\\'")
        return f"{{ type: 'image', src: '{b['src']}', alt: '{alt}'" + (f", caption: {b['caption']}" if 'caption' in b else '') + ' }'
    return f"{{ type: 'question', questionId: '{b['questionId']}' }}"

pages_ts = []
for route, n, title, sub, blocks in out_pages:
    bl = '\n'.join(f'            {fmt(b)},' for b in blocks)
    pages_ts.append(f"""    {{
        route: '/learning/{route}', page: {n},
        title: '{title}', subtitle: '{sub}',
        blocks: [
{bl}
        ],
    }},""")

header = """{imports}

export type TextStyle = 'normal' | 'lamp' | 'glossary';

// Every learning page's blocks in the template's order: the HTML report and marking read the page's text from here.
// Generated from the templates (tools/make_registry.py); regenerate after changing a template. 'runTable' is a virtual
// run's readings (SummaryData.runTables). Simulations aren't in the report: a text block before them carries their task.
export type ReportBlock =
    | {{ type: 'text';     html: string; style?: TextStyle }}
    | {{ type: 'image';    src: string; alt: string; caption?: string }}
    | {{ type: 'question'; questionId: string }}
    | {{ type: 'spoiler';  label: string; html: string }}
    | {{ type: 'runTable'; run: string }};

export interface PageDefinition {{
    route: string;
    page: number;
    title: string;
    subtitle?: string;
    blocks: ReportBlock[];
}}

export const PAGE_REGISTRY: PageDefinition[] = [
""".format(imports='\n'.join(imports))
footer = """];

export const PAGE_LOOKUP = new Map<string, PageDefinition>(
    PAGE_REGISTRY.map(p => [`${p.route}:${p.page}`, p])
);
"""
open(os.path.join(APP, 'core/services/learning-report-registry.ts'), 'w').write(header + '\n'.join(pages_ts) + '\n' + footer)
print(len(out_pages), 'pages', sum(len(p[4]) for p in out_pages), 'blocks')
