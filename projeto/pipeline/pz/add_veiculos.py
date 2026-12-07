#!/usr/bin/env python3
"""add_veiculos.py — carros ORIGINAIS do jogo (models_X/vehicles/*.fbx ASCII + textura *shell) em assets/pz/models.js e tex.js.
Uso (de projeto/): python pipeline/pz/add_veiculos.py "<...>/ProjectZomboid/media"
Chave `car_<nome>` = `veiculo.car_<nome>` no catálogo; o pz.js (VEH) diz as rodas. O shell tem transparência onde aparece a pintura (cor de fundo)."""
import sys, os, json, base64
sys.path.insert(0, os.path.dirname(__file__)); import convert
HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz')
VEIC = {'car_luxury': ('Vehicles_LuxuryCar', 5.0, 'vehicle_luxurycarshell'), 'car_modern': ('Vehicles_ModernCar', 4.6, 'vehicle_moderncarshell'),
        'car_modern2': ('Vehicles_ModernCar02', 4.4, 'vehicle_moderncar2shell'), 'car_sports': ('Vehicles_SportsCar', 4.3, 'vehicle_sportscarshell')}
if __name__ == '__main__':
    media = sys.argv[1].rstrip('/' + chr(92))
    load = lambda p: (lambda s: json.loads(s[s.index('{'):s.rindex('}') + 1]))(open(p, encoding='utf-8').read())
    save = lambda p, d: open(p, 'w', encoding='utf-8').write('export default ' + json.dumps(d, separators=(',', ':')) + ';\n')
    M = load(os.path.join(PZ, 'models.js')); T = load(os.path.join(PZ, 'tex.js'))
    for k, (arq, ln, tx) in VEIC.items():
        M['mesh'][k] = convert.fbx(os.path.join(media, 'models_X', 'vehicles', arq + '.fbx'), ln)
        T[tx] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(media, 'textures', 'Vehicles', tx + '.png'), 'rb').read()).decode()
        print(f"{k:14s} tris {len(M['mesh'][k]['idx']) // 3:5d} tamanho {M['mesh'][k]['ext']}")
    save(os.path.join(PZ, 'models.js'), M); save(os.path.join(PZ, 'tex.js'), T)
