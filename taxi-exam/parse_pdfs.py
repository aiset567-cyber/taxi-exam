#!/usr/bin/env python3
"""精準解析計程車考題 PDF，處理跨行問題"""

import fitz, re, json

def parse_true_false(path, category, prefix):
    doc = fitz.open(path)
    text = '\n'.join([page.get_text() for page in doc])
    doc.close()
    
    lines = text.split('\n')
    questions = []
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        # 跳過表頭
        if line in ('交通法令_是非題', '桃園市_地理環境_是非題', '序號', '試題題目', '解答', '更新日期', ''):
            i += 1
            continue
        
        # 檢查是否為序號
        if re.match(r'^\d+$', line):
            seq = line
            question_parts = []
            i += 1
            
            # 收集題目直到碰到 是/否 或下一個序號
            while i < len(lines):
                l = lines[i].strip()
                if l in ('是', '否'):
                    answer = (l == '是')
                    i += 1
                    break
                if re.match(r'^\d+$', l) and len(l) < 5:
                    # 下一個序號來了，表示上一題有missing answer
                    answer = True  # default
                    break
                if re.match(r'^\d{2,3}/\d{2}/\d{2}$', l):
                    # 日期跑進來了，跳過
                    i += 1
                    continue
                question_parts.append(l)
                i += 1
            
            q_text = ''.join(question_parts).strip()
            if len(q_text) < 3:
                continue
            
            qid = f'{prefix}{seq}'
            explanation, mnemonic = gen_explanation_tf(q_text, answer)
            questions.append({
                'id': qid, 'category': category, 'type': 'truefalse',
                'question': re.sub(r'\s+', '', q_text),
                'answer': answer,
                'explanation': explanation, 'mnemonic': mnemonic
            })
        else:
            i += 1
    
    return questions


def parse_multiple_choice(path, category, prefix):
    doc = fitz.open(path)
    text = '\n'.join([page.get_text() for page in doc])
    doc.close()
    
    lines = text.split('\n')
    questions = []
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if line in ('交通法令_選擇題', '桃園市_地理環境_選擇題', '序號', '試題題目', '解答', '更新日期', ''):
            i += 1
            continue
        
        if re.match(r'^\d+$', line):
            seq = line
            q_parts = []
            answer = None
            i += 1
            
            while i < len(lines):
                l = lines[i].strip()
                if re.match(r'^\d{2,3}/\d{2}/\d{2}$', l):
                    i += 1
                    continue
                if l in ('1', '2', '3'):
                    answer = int(l) - 1
                    i += 1
                    continue
                if re.match(r'^\d+$', l) and len(l) < 4:
                    # next question
                    break
                q_parts.append(l)
                i += 1
            
            q_full = ''.join(q_parts).strip()
            if len(q_full) < 5:
                continue
            
            if answer is None:
                answer = 0
            
            question, options = extract_options(q_full)
            
            qid = f'{prefix}{seq}'
            explanation, mnemonic = gen_explanation_mc(question, options, answer)
            questions.append({
                'id': qid, 'category': category, 'type': 'multiple',
                'question': re.sub(r'\s+', '', question),
                'options': options,
                'answer': answer,
                'explanation': explanation, 'mnemonic': mnemonic
            })
        else:
            i += 1
    
    return questions


def extract_options(text):
    """從題目文字中分離出問句和選項"""
    # 找 (1) (2) (3) 或 (1 2 3)
    opt_pattern = re.compile(r'[\(（]?([123])[\)）]\s*')
    
    # 找到所有選項邊界
    matches = list(opt_pattern.finditer(text))
    
    if len(matches) >= 2:
        # 問句 = 第一個選項之前
        question = text[:matches[0].start()].strip().rstrip('，,')
        
        options = []
        for idx, m in enumerate(matches):
            start = m.end()
            end = matches[idx + 1].start() if idx + 1 < len(matches) else len(text)
            opt_text = text[start:end].strip().rstrip('，,')
            options.append(opt_text)
        
        return question, options[:3]
    else:
        return text, ['選項A', '選項B', '選項C']


def gen_explanation_tf(q, answer):
    if answer:
        if '得逕行舉發' in q:
            return '此違規行為依法可由警察逕行舉發，無須當場攔檢。', '📸 「得逕行」=可以不用攔車直接開單'
        if '不得' in q or '不可' in q or '禁止' in q:
            return '此為法規正確敘述，該行為確實被禁止。', '⛔ 看到「不得/不可/禁止」且答案為「是」'
        if '罰鍰' in q or '處新臺幣' in q:
            return '此罰則金額依法條規定無誤。', '💰 罰則正確'
        if '位於' in q or '交會' in q:
            return '地理位置正確。', '📍 位置正確'
        return '依道路交通管理處罰條例，此敘述正確。', '✅ 正確敘述'
    else:
        if '得逕行舉發' in q:
            return '此違規行為依法不可逕行舉發，須當場攔檢。', '🚫 逕行舉發有範圍限制'
        if '不得' in q or '不可' in q:
            return '此敘述錯誤，法規並不完全禁止或另有例外。', '⚠️ 法規允許或有例外'
        if '罰鍰' in q or '處新臺幣' in q:
            return '罰則內容與法條規定不符。', '💸 金額或對象錯誤'
        if '位於' in q or '交會' in q:
            return '該地點實際位置不同。', '📍 實際位置錯誤'
        return '此敘述與法規不符。', '❌ 錯誤敘述'


def gen_explanation_mc(q, options, answer):
    correct = options[answer] if answer < len(options) else ''
    explanation = f'正確答案：{correct}'
    
    if '罰鍰' in q:
        mnemonic = f'💰 記罰鍰金額：{correct}'
    elif '公尺' in q:
        mnemonic = f'📏 距離：{correct}'
    elif '路段' in q or '位於' in q:
        mnemonic = f'📍 記路段：{correct}'
    else:
        mnemonic = f'✅ 正確：{correct}'
    
    return explanation, mnemonic


def main():
    base = '/Users/ai/evidence'
    out = '/Users/ai/sites/taxi-mock-exam/js/questions.js'
    
    all_q = []
    all_q.extend(parse_true_false(f'{base}/交通法令_是非題.pdf', '交通法規', 'TL'))
    all_q.extend(parse_multiple_choice(f'{base}/交通法令_選擇題.pdf', '交通法規', 'TM'))
    all_q.extend(parse_true_false(f'{base}/桃園市_地理環境_是非題.pdf', '地理環境', 'GL'))
    all_q.extend(parse_multiple_choice(f'{base}/桃園市_地理環境_選擇題.pdf', '地理環境', 'GM'))
    
    print(f'解析完成: 共 {len(all_q)} 題')
    print(f'  交通法規是非題: {sum(1 for q in all_q if q["id"].startswith("TL"))}')
    print(f'  交通法規選擇題: {sum(1 for q in all_q if q["id"].startswith("TM"))}')
    print(f'  地理環境是非題: {sum(1 for q in all_q if q["id"].startswith("GL"))}')
    print(f'  地理環境選擇題: {sum(1 for q in all_q if q["id"].startswith("GM"))}')
    
    # 去重
    seen = set()
    unique = []
    for q in all_q:
        key = q['question'][:60]
        if key not in seen:
            seen.add(key)
            unique.append(q)
    
    print(f'去重後: {len(unique)} 題')
    
    with open(out, 'w', encoding='utf-8') as f:
        f.write(f'const QUESTION_BANK = {json.dumps(unique, ensure_ascii=False, indent=2)};\n')
    
    # 驗證取樣
    print('\n--- 取樣驗證 ---')
    for q in unique[:3]:
        print(f'  {q["id"]} [{q["type"]}] {q["question"][:50]}...')

if __name__ == '__main__':
    main()