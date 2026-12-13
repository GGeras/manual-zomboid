"""O roteiro.md do sandbox_roteiro.py tem de ser igual ao briefing() da Central (exemplo em app/src/sandbox/briefing.exemplo.md)."""
import sys, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import sandbox_roteiro as s  # noqa: E402


class Briefing(unittest.TestCase):
    def test_igual_ao_da_central(self):
        r = {'id': 'r1', 'titulo': 'Perdido na Mata', 'ideia': 'Ele se perde.', 'status': 'rascunho'}
        b = s.briefing(r, [{'nome': 'Trilha', 'origem_id': 'base'}, {'nome': 'Rio', 'nota': 'Atravessa o rio.'}], {'base': 'Mata base'})
        ex = (Path(__file__).resolve().parents[1] / 'app' / 'src' / 'sandbox' / 'briefing.exemplo.md').read_text(encoding='utf-8')
        self.assertEqual(b, ex)

    def test_arquivo(self):
        self.assertEqual(s.arquivo('Clareira à noite', 2), 'take-02-clareira-a-noite.cena.json')


if __name__ == '__main__':
    unittest.main()
