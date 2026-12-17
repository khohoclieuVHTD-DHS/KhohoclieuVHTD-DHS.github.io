"""Build js/work-texts.js from the Google Doc tabs (tabNN.txt) and the uploaded docx text.
Usage: python3 -I build_texts.py <src_dir> <out_js>
"""
import json, re, sys, os

SRC, OUT = sys.argv[1], sys.argv[2]
HAN = re.compile(r'[㐀-䶿一-鿿豈-﫿\U00020000-\U0003ffff-\U000f0000-\U0010fffd〇]')
QN = re.compile(r'[^\W\d_]+', re.U)
FOOT_REF = re.compile(r'\s*\((?:\d+|\*)\)')
DELIM_H = '，。；：、！？,.;:!?'
DELIM_Q = ',.;:!?'
HEADINGS = {'Nguyên văn', 'Phiên âm', 'Dịch nghĩa', 'Dịch thơ', 'Dịch thơ:', 'Chú thích', 'Bản dịch 1', 'Bản dịch 2'}
report = []

def tab(i):
    return open(os.path.join(SRC, f'tab{i:02d}.txt'), encoding='utf-8').read()

def lines_of(t):
    t = re.sub(r'<<ROW>>.*?<<ENDROW>>\n?', '', t, flags=re.S)  # bỏ bảng
    return [l.rstrip() for l in t.replace('\u000b', '\n').split('\n')]

def sections(t, header_lines):
    """Chia tab thành các mục: body (khi không có tiêu đề mục), Nguyên văn, Phiên âm, Dịch nghĩa, Dịch thơ, nguồn, chú thích."""
    L = lines_of(t)[header_lines:]
    sec = {'_body': [], 'notes': [], 'sources': []}
    cur = '_body'
    for raw in L:
        l = raw.strip()
        if not l:
            if cur in sec and sec[cur] and sec[cur][-1] != '':
                sec[cur].append('')
            continue
        if l in HEADINGS:
            name = l.rstrip(':')
            if name.startswith('Bản dịch'):
                cur = 'Dịch thơ'
                sec.setdefault(cur, [])
                sec[cur].append('— ' + name + ' —')
                continue
            cur = name
            sec.setdefault(cur, [])
            continue
        if re.match(r'^\((Nguồn|nguồn)', l):
            sec['sources'].append(l.strip('() '))
            continue
        if re.match(r'^\((\*|\d+)\)', l) or re.match(r'^\(\d+\),', l):
            sec['notes'].append(l); cur = 'notes'; continue
        if cur == 'notes':
            # dòng tiếp theo của chú thích (ví dụ trích dẫn) hoặc đoạn giới thiệu tác giả
            sec['notes'].append(l); continue
        sec.setdefault(cur, []).append(l)
    for k in list(sec):
        while sec[k] and sec[k][-1] == '':
            sec[k].pop()
    return sec

def clauses(text, is_han):
    """Tách thành [(nội dung, dấu)]"""
    delims = DELIM_H if is_han else DELIM_Q
    out, buf = [], ''
    for ch in text:
        if ch in delims or ch == '\n':
            if buf.strip():
                out.append([buf.strip(), ch if ch != '\n' else ''])
            elif out and ch != '\n':
                out[-1][1] += ch
            buf = ''
        else:
            buf += ch
    if buf.strip():
        out.append([buf.strip(), ''])
    return out

def count(s, is_han):
    return len(HAN.findall(s)) if is_han else len(QN.findall(s))

def align(han_text, qn_text, wid, prose=False):
    """Ghép câu theo số chữ; trả về (han_lines, qn_lines)."""
    H = clauses(han_text, True)
    Q = clauses(FOOT_REF.sub('', qn_text), False)
    i = j = 0
    pairs = []
    while i < len(H) and j < len(Q):
        hs, qs = [H[i]], [Q[j]]
        hc, qc = count(H[i][0], True), count(Q[j][0], False)
        i += 1; j += 1
        while hc != qc:
            if hc < qc and i < len(H):
                hs.append(H[i]); hc += count(H[i][0], True); i += 1
            elif qc < hc and j < len(Q):
                qs.append(Q[j]); qc += count(Q[j][0], False); j += 1
            else:
                break
        if hc != qc:
            report.append(f'{wid}: lệch số chữ tại "{hs[0][0][:12]}" ({hc} Hán / {qc} quốc ngữ)')
        pairs.append((hs, qs))
    if i < len(H) or j < len(Q):
        report.append(f'{wid}: còn dư {len(H)-i} vế Hán, {len(Q)-j} vế quốc ngữ')
    hl, ql, hb, qb = [], [], '', ''
    for hs, qs in pairs:
        hb += ''.join(c + d for c, d in hs)
        qb += ' '.join(c + d for c, d in qs) + ' '
        end = hs[-1][1]
        if (not prose) or any(x in end for x in '。.；;：:！!？?'):
            hl.append(hb.strip()); ql.append(re.sub(r'\s+', ' ', qb).strip()); hb = qb = ''
    if hb.strip():
        hl.append(hb.strip()); ql.append(re.sub(r'\s+', ' ', qb).strip())
    return hl, ql

def join(lst):
    return '\n'.join(lst).strip()

def clean_body(lst, drop_line_numbers=False):
    out = []
    for l in lst:
        if drop_line_numbers and re.match(r'^\d+\.\s*$', l):
            continue
        out.append(l)
    return join(out)

W = {}

def poem(wid, i, header, title_han, title_qn, han_key='Nguyên văn', qn_key='Phiên âm'):
    s = sections(tab(i), header)
    han_raw = join([l for l in s.get(han_key, []) if HAN.search(l)])
    # bỏ dòng tiêu đề Hán nếu nằm riêng
    han_lines = [l for l in han_raw.split('\n') if l.strip()]
    if han_lines and len(HAN.findall(han_lines[0])) <= 6 and title_han and HAN.sub('', han_lines[0]).strip() in ('', '【】'):
        pass
    han_body = '\n'.join(l for l in han_lines if l.strip() != title_han and not l.startswith(title_han + '【'))
    qn_lines = [l for l in s.get(qn_key, []) if l]
    if qn_lines and qn_lines[0].strip().lower() == title_qn.lower():
        qn_lines = qn_lines[1:]
    hl, ql = align(han_body, '\n'.join(qn_lines), wid)
    W[wid] = {
        'han': '\n'.join([title_han] + hl), 'quocNgu': '\n'.join([title_qn] + ql),
        'dichNghia': join(s.get('Dịch nghĩa', [])), 'dichTho': join(s.get('Dịch thơ', [])),
        'chuThich': join(s['notes']), 'nguon': '; '.join(s['sources']),
    }
    return s

# ---------- Bài có nguyên văn chữ Hán ----------
poem('duc-thuy-son', 6, 3, '浴翠山', 'Dục Thuý sơn')
poem('duong-phu-hanh', 9, 3, '洋婦行', 'Dương phụ hành')
poem('doc-tieu-thanh-ki', 11, 3, '讀小青記', 'Độc Tiểu Thanh kí')
poem('cam-hoai-dang-dung', 15, 3, '感懷', 'Cảm hoài')
W['cam-hoai-dang-dung']['han'] = W['cam-hoai-dang-dung']['han']

# Bình Ngô đại cáo (văn xuôi biền ngẫu -> xuống dòng theo câu)
s = sections(tab(4), 3)
han = join([l for l in s['Nguyên văn'] if HAN.search(l) and l.strip() != '平吳大告'])
qn = join([l for l in s['Phiên âm'] if l.strip() != 'Bình Ngô đại cáo'])
hl, ql = align(han, qn, 'binh-ngo-dai-cao', prose=True)
W['binh-ngo-dai-cao'] = {
    'han': '\n'.join(['平吳大告'] + hl), 'quocNgu': '\n'.join(['Bình Ngô đại cáo'] + ql),
    'dichNghia': join(s.get('Dịch nghĩa', [])), 'dichTho': '',
    'chuThich': join(s['notes']), 'nguon': '; '.join(s['sources']),
}

# Bảo kính cảnh giới 43 (chữ Nôm, mỗi câu một dòng; "Dịch nghĩa" trong tài liệu chính là bản phiên Nôm)
s = sections(tab(5), 4)
han_lines = [l for l in s['Nguyên văn'] if HAN.search(l) and l != '寶鏡警戒']
qn_lines = [FOOT_REF.sub('', l) for l in s['Dịch nghĩa'] if l and not l.startswith('(')]
cit = [l for l in s['Dịch nghĩa'] if l.startswith('(')]
hl, ql = align('\n'.join(han_lines), '\n'.join(qn_lines), 'guong-bau-khuyen-ran-43')
W['guong-bau-khuyen-ran-43'] = {
    'han': '\n'.join(['寶鏡警戒'] + hl), 'quocNgu': '\n'.join(['Bảo kính cảnh giới'] + ql),
    'dichNghia': '', 'dichTho': '',
    'chuThich': join(s['notes']),
    'nguon': '; '.join(s['sources'] + [c.strip('() ') for c in cit] + [l for l in s['Nguyên văn'] if l.startswith('http')]),
}

# Bạch Đằng hải khẩu: dùng bản trong file Word (đối chiếu Ức Trai di tập), dịch nghĩa/dịch thơ từ Google Doc
docx = open(os.path.join(SRC, 'tulieu.txt'), encoding='utf-8').read()
m = re.search(r'白藤海口\n\n(.*?)\n\n\(chế bản', docx, re.S)
bd_han = m.group(1)
m = re.search(r'Phiên âm: Bạch Đằng hải khẩu \(Nguyễn Trãi\)\n\n(.*?)\n\nGiải thích', docx, re.S)
bd_qn = '\n'.join(l.strip() for l in m.group(1).split('\n') if l.strip())
m = re.search(r'Giải thích từ ngữ[^\n]*\n\n(.*?)\n\nBài 2:', docx, re.S)
bd_gt = '\n'.join(l.strip() for l in m.group(1).split('\n') if l.strip())
s = sections(tab(21), 3)
hl, ql = align(bd_han, bd_qn, 'bach-dang-hai-khau')
W['bach-dang-hai-khau'] = {
    'han': '\n'.join(['白藤海口'] + hl), 'quocNgu': '\n'.join(['Bạch Đằng hải khẩu'] + ql),
    'dichNghia': join(s.get('Dịch nghĩa', [])), 'dichTho': join(s.get('Dịch thơ', [])),
    'giaiThich': bd_gt, 'chuThich': join(s['notes']),
    'nguon': 'Chế bản theo Ức Trai di tập, quyển 1, tr. 6 (Phúc Khê tàng bản)',
    'images': [{'src': 'assets/ban-khac/bach-dang-hai-khau.jpg', 'caption': 'Trang 6, Ức Trai di tập quyển 1 (Phúc Khê tàng bản) — ảnh: gallica.bnf.fr, Thư viện Quốc gia Pháp'}],
}
W['binh-ngo-dai-cao']['images'] = [
    {'src': f'assets/ban-khac/binh-ngo-dai-cao-tr{p}.jpg', 'caption': f'Trang {p}, Ức Trai di tập quyển 3, phần Văn (Phúc Khê tàng bản)'}
    for p in (9, 10, 11, 12, 13)]

# ---------- Bài chưa có nguyên văn Hán Nôm: chỉ văn bản tiếng Việt ----------
def viet(wid, i, header, drop_nums=False, body_key='_body'):
    s = sections(tab(i), header)
    body = s.get(body_key, [])
    is_cit = lambda l: (l.startswith('(') and any(k in l for k in ('NXB', 'dịch', 'Theo', 'Chỉnh lí', 'Sđd', 'sđd'))) \
        or (len(l) < 40 and l.endswith(' dịch'))
    cits = [l for l in body if is_cit(l)]
    extra_notes = []
    if cits and body_key == '_body':
        k = body.index(cits[-1])
        extra_notes = [l for l in body[k + 1:] if l]   # sau dòng nguồn là phần chú thích đánh số "1. ..."
        body = body[:k]
    body = [l for l in body if not is_cit(l)]
    W[wid] = {'han': '', 'quocNgu': '', 'vanBan': clean_body(body, drop_nums),
              'dichNghia': join(s.get('Dịch nghĩa', [])) if body_key != '_body' else '',
              'dichTho': join(s.get('Dịch thơ', [])),
              'chuThich': join(extra_notes + s['notes']),
              'nguon': '; '.join(s['sources'] + [c.strip('() ') for c in cits])}
    return s

viet('tan-vien-tu-phan-su-luc', 2, 2)
viet('hien-tai-nguyen-khi-quoc-gia', 3, 3)
viet('cau-hien-chieu', 8, 3)
viet('trao-duyen', 10, 3, drop_nums=True)
viet('bai-ca-ngat-nguong', 12, 2)
viet('van-te-nghia-si-can-giuoc', 13, 2)
viet('hai-khau-linh-tu', 16, 4)
viet('ngon-chi-bai-3', 20, 3)
viet('chi-khi-anh-hung', 23, 3, drop_nums=True)
s = viet('mong-dac-thai-lien', 22, 3, body_key='Phiên âm')
# Mộng đắc thái liên: phần chính là phiên âm (chưa có chữ Hán)
W['mong-dac-thai-lien']['dichNghia'] = join(s.get('Dịch nghĩa', []))
W['mong-dac-thai-lien']['dichTho'] = join([l for l in s.get('Dịch thơ', []) if not (l.startswith('(') and 'NXB' in l)])
W['mong-dac-thai-lien']['nguon'] = '; '.join([l.strip('() ') for l in s.get('Dịch thơ', []) if l.startswith('(') and 'NXB' in l])
W['mong-dac-thai-lien']['vanBan'] = clean_body(s.get('Phiên âm', []))

# Văn tế: một đoạn rất dài -> tách theo số thứ tự đoạn "1.", "2.", ...
vt = W['van-te-nghia-si-can-giuoc']['vanBan']
W['van-te-nghia-si-can-giuoc']['vanBan'] = re.sub(r'\s(?=(\d{1,2})\.\s)', '\n', vt)

# Đoạn văn xuôi dài (giới thiệu tác giả...) lỡ nằm trong mục dịch thơ -> chuyển sang chú thích
for wid, d in W.items():
    lines = d.get('dichTho', '').split('\n')
    cut = next((n for n, l in enumerate(lines) if len(l) > 160), None)
    if cut is not None:
        d['dichTho'] = '\n'.join(lines[:cut]).strip()
        d['chuThich'] = ('\n'.join(lines[cut:]).strip() + '\n' + d.get('chuThich', '')).strip()

# Gộp dòng trích dẫn nguồn dịch còn sót trong dịch thơ/dịch nghĩa vào "nguon"
for wid, d in W.items():
    for k in ('dichTho', 'dichNghia'):
        keep, cit = [], []
        for l in d.get(k, '').split('\n'):
            (cit if (l.startswith('(') and 'NXB' in l) or l.endswith(' dịch') else keep).append(l)
        d[k] = '\n'.join(keep).strip()
        if cit:
            d['nguon'] = '; '.join([x for x in [d.get('nguon', '')] + [c.strip('() ') for c in cit] if x])

# ---------- Phân loại chú thích SGK: gắn nhãn [Điển tích]/[Điển cố]/[Chú giải] (giáo viên sửa được trên web) ----------
GLOSS_TAGS = {
    'cam-hoai-dang-dung': {'đồ điếu': 'Điển tích', 'Sông Ngân': 'Điển cố', 'Long Tuyền': 'Điển tích'},
    'doc-tieu-thanh-ki': {'Tây Hồ': 'Chú giải', 'Tiểu Thanh kí': 'Điển tích', 'Thiên nan vấn': 'Điển cố'},
    'guong-bau-khuyen-ran-43': {'Ngu cầm': 'Điển tích'},
    'mong-dac-thai-lien': {'Cô hàng xóm': 'Điển tích'},
    'hien-tai-nguyen-khi-quoc-gia': {'Tháp Nhạn': 'Điển tích', 'Long hổ': 'Điển cố', 'Tiệc Văn hỉ': 'Điển cố'},
    'cau-hien-chieu': {'Bắc Thần': 'Điển cố', 'Gõ mõ canh cửa': 'Điển cố', 'Ra biển vào sông': 'Điển cố',
                       'Chết đuối trên cạn': 'Điển cố', 'Ghé chiếu': 'Điển cố'},
    'binh-ngo-dai-cao': {'Mã An': 'Chú giải', 'Dựng cần trúc': 'Điển tích', 'Trúc chẻ tro bay': 'Điển cố',
                         'Thông tổ kiến phá toang đê vỡ': 'Điển cố', 'Lưỡi dao tung phá': 'Điển cố',
                         'Toàn quân là hơn': 'Điển cố', 'Mưu phạt, tâm công': 'Điển cố', 'Nhung y': 'Điển cố',
                         'Duy ác': 'Điển cố'},
    'trao-duyen': {'Trao duyên': 'Chú giải', 'Keo loan': 'Điển tích', 'Đền nghì trúc mai': 'Điển cố',
                   'Dạ đài': 'Điển cố', 'Trâm gãy hương tan': 'Điển cố', 'Bồ liễu': 'Điển cố', 'Chín suối': 'Điển cố'},
    'chi-khi-anh-hung': {'Nghi gia': 'Điển cố', 'Bằng': 'Điển tích'},
    'tan-vien-tu-phan-su-luc': {'Cố Thiệu': 'Điển tích', 'Phong đô': 'Điển tích'},
}
def tag_notes(text, tags):
    out = []
    for line in text.split('\n'):
        m = re.match(r'^((?:\((?:\d+|\*)\)[\s,]*)+|\d+\.\s+)?(\s*)(.*)$', line)
        pre, sp, rest = m.group(1) or '', m.group(2), m.group(3)
        core = re.sub(r'^(nguyên văn( là)?|nguyên tác( là)?)\s+', '', rest, flags=re.I)
        for term, typ in tags.items():
            if core.startswith(term) and re.match(r'\s*[:：(]', core[len(term):]) and not rest.startswith('['):
                line = f'{pre}{sp}[{typ}] {rest}'
                break
        out.append(line)
    return '\n'.join(out)

# ---------- Bảng chú giải của nhóm (tab "Lớp 12": Từ khó | Từ cổ | Điển tích | Điển cố) ----------
t14 = tab(14)
parts = re.split(r'(?=<<ROW>>\nTừ khó)', t14)
for wid, part in zip(['bai-ca-ngat-nguong', 'van-te-nghia-si-can-giuoc', 'hai-khau-linh-tu'], parts[1:]):
    rows = re.findall(r'<<ROW>>\n(.*?)\n<<ENDROW>>', part, re.S)
    lines = []
    for r in rows[1:]:
        cells = [c.strip().replace('\n', ' ') for c in r.split('\n<<CELL>>\n')]
        for c, typ in zip(cells, ['Từ khó', 'Từ cổ', 'Điển tích', 'Điển cố']):
            if not c:
                continue
            mm = re.match(r'^(.{1,70}?)\s*[:：–—-]\s+(.+)$', c) or re.match(r'^(.{1,70}?)\s*[:：]\s*(.+)$', c)
            if mm:
                lines.append(f'{typ} | {mm.group(1).strip()} | {mm.group(2).strip()}')
            else:
                lines.append(f'{typ} | {c.strip()} | ')   # nhóm chưa ghi lời giải: lấy từ chú thích SGK nếu có
    W[wid]['chuGiai'] = '\n'.join(lines)

# ---------- Nguyên văn Hán Nôm tìm thêm từ nguồn trực tuyến (thư mục found/) ----------
FOUND = os.path.join(SRC, 'found')
def load_sections(path):
    sec, cur = {}, None
    for line in open(path, encoding='utf-8').read().split('\n'):
        if line.startswith('#'):
            cur = line[1:].strip(); sec[cur] = []
        elif cur:
            sec[cur].append(line)
    return {k: '\n'.join(v).strip() for k, v in sec.items()}

def attach(wid, han, qn, nguon, title_row=True):
    d = W[wid]
    if d.get('vanBan') and not d.get('vanBanSgk'):
        d['vanBanSgk'] = d['vanBan']          # giữ văn bản theo SGK để đối chiếu
    d['han'], d['quocNgu'] = han, qn
    d['vanBan'] = ''
    d['titleRow'] = title_row
    d['nguon'] = '; '.join(x for x in [nguon, d.get('nguon', '')] if x)
    bad = []
    for i, (h, q) in enumerate(zip(han.split('\n'), qn.split('\n'))):
        if len(HAN.findall(h)) != len(QN.findall(q)):
            bad.append(i + 1)
    if len(han.split('\n')) != len(qn.split('\n')) or bad:
        report.append(f'{wid}: lệch tại dòng {bad}')

for wid in ('mong-dac-thai-lien', 'ngon-chi-bai-3'):
    f = os.path.join(FOUND, wid + '.txt')
    if os.path.exists(f):
        sec = load_sections(f)
        attach(wid, sec['HAN'], sec['QN'], sec.get('NGUON', ''))

KIEU_SRC = ('Nguyên văn chữ Nôm và phiên âm: Truyện Kiều bản Liễu Văn Đường 1871, Nguyễn Quảng Tuân phiên âm - khảo dị '
            '(NXB Văn học & Trung tâm Nghiên cứu Quốc học, 2002), qua Hội Bảo tồn di sản chữ Nôm (nomfoundation.org). '
            'Phiên âm bản 1871 có chỗ khác văn bản SGK (xem mục "Văn bản theo SGK").')
for wid, fname, first in (('trao-duyen', 'trao-duyen.tsv', 711), ('chi-khi-anh-hung', 'chi-khi-anh-hung.tsv', 2213)):
    f = os.path.join(FOUND, fname)
    if os.path.exists(f):
        rows = [l.split('\t') for l in open(f, encoding='utf-8').read().strip().split('\n')]
        attach(wid, '\n'.join(r[0] for r in rows), '\n'.join(r[1] for r in rows),
               KIEU_SRC + f' Câu {first}–{first + len(rows) - 1}.', title_row=False)

for wid, tags in GLOSS_TAGS.items():
    before = W[wid].get('chuThich', '')
    W[wid]['chuThich'] = tag_notes(before, tags)
    n = W[wid]['chuThich'].count('] ') - before.count('] ')
    if n != len(tags):
        report.append(f'{wid}: gắn nhãn được {n}/{len(tags)} mục')

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, 'w', encoding='utf-8') as f:
    f.write('/* Văn bản tác phẩm (tự sinh từ tài liệu "NCKH - Văn bản SGK" và "Tư liệu văn bản gốc và phiên âm Hán Việt").\n'
            '   Giáo viên có thể sửa trên web; bản sửa lưu trên Firestore và được ưu tiên hơn dữ liệu này. */\n')
    f.write('const WORK_TEXTS_SEED = ' + json.dumps(W, ensure_ascii=False, indent=1) + ';\n')
print('works:', len(W))
for wid, d in W.items():
    print(f"  {wid:32s} han={len(HAN.findall(d['han'])):5d} lines={len([x for x in d['han'].split(chr(10)) if x]):4d} | vanBan={len(d.get('vanBan',''))} dichNghia={len(d['dichNghia'])} dichTho={len(d['dichTho'])} notes={len(d['chuThich'])}")
print('\n'.join(report) or 'Không có chỗ lệch.')
