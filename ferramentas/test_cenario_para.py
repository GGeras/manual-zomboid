import cenario_para as c

M = {'fazenda': ['Animais e criação', 'Couro'], 'oficinaMetal': ['Forja e metal', 'Cerâmica e vidro']}


def test_acha_sem_acento_e_caixa():
    assert c.cenarios_do_nicho('ceramica e VIDRO', M) == ['oficinaMetal']


def test_sem_cenario():
    assert c.cenarios_do_nicho('Pesca', M) == []
