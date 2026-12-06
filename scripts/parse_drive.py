#!/usr/bin/env python3
"""Parser de nombres de archivo del Drive de AnatoGrok."""
import re
import json

COLORS = {
    'Rojo', 'Azul', 'AZUL', 'Celeste', 'CELESTE', 'Verde',
    'Morado', 'Fucsia', 'Rosado', 'Blanco', 'MORADO', 'ROJO',
    'VERDE', 'FUCSIA', 'ROSADO', 'BLANCO',
}
POINT_RE = re.compile(r'^[ab]\d*$')
TOPICS = ['HOMBRO_Y_AXILA', 'BRAZO', 'ANTEBRAZO']

TIPO_LABELS = {
    'nombre': 'Nombre:',
    'identifica': 'Identifica:',
    'insercion': 'Inserción:',
    'origen': 'Origen:',
    'inervacion': 'Inervación:',
    'funcion': 'Función:',
    'donde se inserta': '¿Dónde se inserta?:',
    'donde desemboca': '¿Dónde desemboca?:',
    'donde drena': '¿Dónde drena?:',
    'que se origina': '¿Qué se origina ahí?:',
    'que se inserta': '¿Qué se inserta ahí?:',
    'quien lo cubre': '¿Quién lo cubre?:',
    'quien se inserta ahi': '¿Quién se inserta ahí?:',
    'ramas': 'Ramas:',
    'nombre tipo y genero': 'Nombre, tipo y género:',
    'funcion de los musculos que se origina ahi': 'Función de los músculos que se origina ahí:',
    'origen fascicular': 'Origen fascicular:',
    'nombre de la estructura': 'Nombre de la estructura:',
    'tipo y genero': 'Tipo y género:',
}


def is_point(tok):
    return bool(POINT_RE.match(tok))


def clean_tipo(tokens):
    cleaned = [t for t in tokens if t not in COLORS]
    return ' '.join(cleaned).strip()


def get_question_text(tipo_str):
    key = tipo_str.lower().strip()
    key_norm = (key.replace('ó', 'o').replace('á', 'a').replace('í', 'i')
                    .replace('é', 'e').replace('ú', 'u').replace('ñ', 'n'))
    if key_norm in TIPO_LABELS:
        return TIPO_LABELS[key_norm]
    for k, v in TIPO_LABELS.items():
        if k in key_norm or key_norm in k:
            return v
    return tipo_str.strip().capitalize() + ':' if tipo_str else 'Nombre:'


def extract_color(tokens):
    for t in tokens:
        if t in COLORS:
            return t.capitalize() if not t.isupper() else t.title()
    return None


def parse_filename(name):
    base = re.sub(r'\.(png|jpg|jpeg|webp)$', '', name, flags=re.I)
    m = re.search(r'_P(\d+)_', base)
    if not m:
        return None
    num = int(m.group(1))
    topic_raw = base[:m.start()]
    topic = None
    for t in TOPICS:
        if topic_raw.replace('_', '').upper() == t.replace('_', ''):
            topic = t
            break
    if not topic:
        topic = topic_raw
    rest = base[m.end():]
    tokens = rest.split('_')

    raw = []
    cur_l = None
    cur_t = []
    for tok in tokens:
        if is_point(tok):
            if cur_l is not None:
                raw.append((cur_l, cur_t))
            cur_l = tok
            cur_t = []
        else:
            if cur_l is not None:
                cur_t.append(tok)
    if cur_l is not None:
        raw.append((cur_l, cur_t))

    seen = set()
    defs = {}
    def_order = []
    answers = {}
    answer_phase = False
    expected_idx = 0
    cur_ans_letter = None
    cur_ans_tokens = []

    for letter, toks in raw:
        if not answer_phase:
            if letter in seen:
                answer_phase = True
                cur_ans_letter = letter
                cur_ans_tokens = list(toks)
                expected_idx = def_order.index(letter) + 1
            else:
                seen.add(letter)
                defs[letter] = toks
                def_order.append(letter)
        else:
            if expected_idx < len(def_order) and letter == def_order[expected_idx]:
                if cur_ans_letter is not None:
                    answers[cur_ans_letter] = cur_ans_tokens
                cur_ans_letter = letter
                cur_ans_tokens = list(toks)
                expected_idx += 1
            elif letter not in seen:
                if cur_ans_letter is not None:
                    answers[cur_ans_letter] = cur_ans_tokens
                cur_ans_letter = letter
                cur_ans_tokens = list(toks)
                seen.add(letter)
            else:
                if cur_ans_letter is not None:
                    cur_ans_tokens.append(letter)
                    cur_ans_tokens.extend(toks)
    if cur_ans_letter is not None:
        answers[cur_ans_letter] = cur_ans_tokens

    points = []
    last_tipo = 'Nombre'
    all_letters = def_order + [l for l in answers if l not in defs]
    for letter in all_letters:
        if letter in answers:
            ans_tokens = answers[letter]
            answer = ' '.join(ans_tokens).strip()
            if not answer:
                continue
            def_tokens = defs.get(letter, [])
            color = extract_color(def_tokens)
            tipo_clean = clean_tipo(def_tokens)
            if tipo_clean:
                last_tipo = tipo_clean
            tipo_for_q = tipo_clean if tipo_clean else last_tipo
            question_text = get_question_text(tipo_for_q)
            points.append({
                'letter': letter,
                'color': color,
                'tipo': tipo_for_q,
                'questionText': question_text,
                'answer': answer,
            })

    return {'topic': topic, 'num': num, 'points': points}


def main():
    with open('/tmp/drive_files.txt', 'r', encoding='utf-8') as f:
        lines = [l.strip().split('\t') for l in f if l.strip()]

    plates = []
    for file_id, filename in lines:
        parsed = parse_filename(filename)
        if not parsed:
            print(f"WARN: no parseado: {filename}")
            continue
        parsed['fileId'] = file_id
        parsed['filename'] = filename
        parsed['imagePath'] = f"/images/anato/{filename}"
        plates.append(parsed)

    total_points = sum(len(p['points']) for p in plates)
    by_topic = {}
    for p in plates:
        by_topic.setdefault(p['topic'], {'plates': 0, 'points': 0})
        by_topic[p['topic']]['plates'] += 1
        by_topic[p['topic']]['points'] += len(p['points'])

    print(f"Total placas: {len(plates)}")
    print(f"Total preguntas (puntos): {total_points}")
    for t, s in by_topic.items():
        print(f"  {t}: {s['plates']} placas, {s['points']} preguntas")

    with open('/home/z/my-project/scripts/questions.json', 'w', encoding='utf-8') as f:
        json.dump(plates, f, ensure_ascii=False, indent=2)
    print("\nGuardado en scripts/questions.json")

    print("\n--- MUESTRAS ---")
    for p in plates[:3] + plates[29:31] + plates[44:46] + plates[59:60]:
        print(f"\n{p['filename']}")
        for pt in p['points']:
            print(f"  {pt['letter']} ({pt.get('color','-')}): [{pt['tipo']}] Q='{pt['questionText']}' -> {pt['answer']}")


if __name__ == '__main__':
    main()
