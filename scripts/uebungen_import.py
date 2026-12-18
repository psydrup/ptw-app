"""Wandelt ausgewählte Übungen aus „Übungen für Paare“ (als Markdown, z. B. per
pandoc aus der .docx) in src/content/de/uebungen.ts um.

Aufruf: python3 scripts/uebungen_import.py <uebungen.md>
Auswahl und Kennzeichnung (Insel/Welle) stehen unten in AUSWAHL.
"""
import json
import re
import sys

# Nummer: (Kennzeichnung, Bereich). Leere Liste = für beide gleichermaßen.
AUSWAHL = {
    1: ([], 'verbindung'),
    2: (['insel'], 'verbindung'),
    3: ([], 'verbindung'),
    26: ([], 'verbindung'),
    8: ([], 'verstehen'),
    9: ([], 'verstehen'),
    11: ([], 'verstehen'),
    12: ([], 'verstehen'),
    13: ([], 'sprechen'),
    19: (['welle'], 'regulieren'),
    20: ([], 'regulieren'),
    24: (['insel'], 'naehe'),
    25: (['insel', 'welle'], 'naehe'),
}


def bloecke(md: str) -> dict[int, str]:
    teile = re.split(r'^\*\*ÜBUNG (\d+)\*\*\s*$', md, flags=re.M)
    return {int(teile[i]): teile[i + 1] for i in range(1, len(teile), 2)}


def sauber(t: str) -> str:
    t = re.sub(r'\s+', ' ', t).strip()
    t = t.replace('\\', '')
    return re.sub(r'[*]', '', t).strip()


def tabelle(block: str) -> tuple[str, str, str]:
    zeilen = [z for z in block.splitlines() if z.startswith('|')]
    spalten = ['', '', '']
    for z in zeilen:
        zellen = z.strip('|').split('|')
        if len(zellen) != 3:
            continue
        for i, zelle in enumerate(zellen):
            spalten[i] += ' ' + zelle
    werte = [sauber(s) for s in spalten]
    werte = [re.sub(r'^(ANSATZ|FÜR|ZEIT)\s*', '', w) for w in werte]
    return werte[0], werte[1], werte[2]


def abschnitt(block: str, name: str) -> str:
    m = re.search(r'\*\*' + name + r'\*\*(.*?)(?=\n\*\*[A-ZÄÖÜ ]{4,}\*\*|\n> \*\*Gut zu wissen|\n\+-{5}|\Z)', block, re.S)
    return m.group(1) if m else ''


def absaetze(text: str) -> list[str]:
    return [sauber(a) for a in re.split(r'\n\s*\n', text) if sauber(a)]


def schritte(text: str) -> list[str]:
    punkte = re.split(r'\n\s*\d+\.\s+', '\n' + text)
    return [sauber(p) for p in punkte if sauber(p)]


def austausch(block: str) -> list[str]:
    m = re.search(r'ZUM AUSTAUSCH\*\*(.*?)\+-{5}', block, re.S)
    if not m:
        return []
    roh = ' '.join(z.strip().strip('|') for z in m.group(1).splitlines())
    return [sauber(x) for x in roh.split(' - ') if sauber(x)]


def gut(block: str) -> str:
    m = re.search(r'> \*\*Gut zu wissen:\*\*(.*?)(?=\n\s*\n|\n\+-)', block, re.S)
    return sauber(m.group(1).replace('>', '')) if m else ''


def main(pfad: str) -> None:
    md = open(pfad, encoding='utf-8').read()
    alle = bloecke(md)
    liste = []
    for nr, (fuer, bereich) in AUSWAHL.items():
        b = alle[nr]
        kopf = [sauber(z) for z in b.strip().splitlines() if z.strip()][:2]
        ansatz, fuer_text, zeit = tabelle(b)
        liste.append({
            'id': f'u{nr}',
            'bereich': bereich,
            'titel': kopf[0],
            'untertitel': kopf[1],
            'ansatz': ansatz,
            'fuerText': fuer_text,
            'zeit': zeit,
            'fuer': fuer,
            'worum': absaetze(abschnitt(b, 'WORUM ES GEHT')),
            'schritte': schritte(abschnitt(b, 'SO GEHT IHR VOR')),
            'gutZuWissen': gut(b),
            'austausch': austausch(b),
        })
    ts = (
        "import type { Uebung } from '../types';\n\n"
        "/**\n * Ausgewählte Übungen aus „Übungen für Paare“ (Uwe Waldmann).\n"
        " * Automatisch erzeugt mit scripts/uebungen_import.py; Änderungen am besten dort\n"
        " * oder direkt hier vornehmen.\n */\n"
        f"export const uebungenListe: Uebung[] = {json.dumps(liste, ensure_ascii=False, indent=2)};\n"
    )
    open('src/content/de/uebungen.ts', 'w', encoding='utf-8').write(ts)
    print(f'{len(liste)} Übungen geschrieben')


if __name__ == '__main__':
    main(sys.argv[1])
