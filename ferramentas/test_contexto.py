import unittest, contexto


class Contexto(unittest.TestCase):
    def test_todo_id_existe_no_catalogo(self):
        self.assertEqual(contexto.faltando_no_catalogo(), [])

    def test_episodio_sem_tomadas_nao_avisa(self):
        self.assertEqual(contexto.avisos('000'), [])


if __name__ == '__main__':
    unittest.main()
