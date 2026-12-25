// Biblioteca de câmeras de cinema (skill cinema-3d, Bruno 13/12). Cada câmera é um tipo de plano com nome e parâmetros com padrão;
// o plano do vídeo (epNN.plano.json) só escolhe o nome e muda os números. Valores padrão = os planos aprovados do curta "Perdido na mata".
// Pontos da aba Câmeras: canal/video3d-pontos.json (lente, 1ª/3ª pessoa, longe, cortes, tremor).
//
// criarCameras(k) — k liga a biblioteca à cena:
//   k.mundo(f)        põe o mundo no quadro f e devolve a posição do personagem {x, z}
//   k.olhar(olho, alvo, f, lente, mao, giro)   posiciona a câmera (a cena aplica neblina, chuva etc.); giro = inclinação do quadro (rad, opcional)
//   k.cabeca()        posição da cabeça (Vector3);  k.semCabeca(bool) esconde a cabeça na 1ª pessoa
//   k.ry              ângulo da frente do personagem (frente = (sin ry, 0, cos ry))
//   k.treme(a)        tremor de câmera (0 = parado);  k.zumbi(f, i) posição do zumbi i {x, z}  (opcional)
//   k.ponto([i, y, j]) ponto do mapa → Vector3 do mundo (opcional; câmera fixo)
//   k.marco(nome)     ponto da cena (Vector3) para a câmera 'marco'  (opcional)
// Uso:  const CAM = criarCameras(k); const TAKES = takesDoPlano(window.PLANO, CAM, k);
import { THREE } from '../engine.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ab = (v, k) => Array.isArray(v) ? lerp(v[0], v[1], k) : v;   // número fixo ou [início, fim] ao longo do plano
// 'duas' (13/12, ferro-velho rev. 8): sobe pouco na 1ª metade (a ação ainda se lê de cima) e o resto na 2ª
const CURVA = { suave: sm, linear: x => clamp(x), sai: easeOut, duas: x => x < .55 ? .13 * sm(x / .55) : .13 + .87 * sm((x - .55) / .45) };

// tipos de plano: padrão de cada parâmetro (os comentários dizem o efeito)
export const PADRAO = {
  // mapa / câmera de longe: mais distância que altura (ângulo raso mostra a neblina em camadas)
  longe:    { dist: [24, 11], altura: [12.5, 6.2], lente: 46, alvoY: .3, recuo: 0, rumo: null, curva: 'suave' },   // rumo: direção fixa da câmera (rad; null = atrás dele)
  // 3ª pessoa baixa, de lado (personagem parado ou sentado)
  lado:     { lado: [2.4, 1.9], frente: 1.1, sobe: .05, alvoY: .55, lente: 38, mao: .006, curva: 'linear' },
  // 3ª pessoa de frente, baixa (levantar, encarar); o alvo sobe junto com o corpo
  frente:   { dist: [2.6, 2.2], lado: .4, altura: .45, alvoY: [.6, 1.2], alvoSobe: [14, 70], lente: 46, mao: 0, curva: 'linear' },
  // rosto, de frente, bem perto
  rosto:    { dist: [1.45, 1.15], lado: .3, sobe: -.02, alvoDesce: .12, lente: 38, mao: .004, curva: 'suave' },
  // 3ª pessoa de frente com medo: a câmera fecha, a lente fecha e o tremor sobe aos poucos
  medo:     { dist: [2.9, 1.6], lado: -.35, altura: 1.5, alvoY: 1.3, lente: [44, 34], mao: .008, treme: [.004, .016], tremeSobe: [24, 40], curva: 'sai' },
  // 1ª pessoa parado/sentado: olhar = base + soma de movimentos [quadro, duração, yaw, pitch]
  // ombro: [lado, atras] (m; Helicóptero 14/12, regra "1ª pessoa com parte do corpo no quadro"): o olho sai da cabeça para trás e para o lado
  // (+ = direita), a cabeça fica visível e o ombro e a borda do chapéu entram no quadro; sem ele: dentro da cabeça (que some)
  olhos:    { pitch: -.42, movimentos: [], lente: 74, frente: .2, sobe: .1, ombro: null },
  // 1ª pessoa andando: olho à frente da cabeça, olhando para baixo, ombros e botas no quadro
  // zumbi = índice do zumbi que ele encara (opcional): o olhar vira da frente do corpo para ele (peso "encara", de 0 a 1)
  andando:  { balanco: .08, pitch: -1.1, lente: 86, frente: .14, sobe: .05, zumbi: null, encara: .85, desvio: 0, ombro: null },   // desvio (rad, + = direita): a arma na mão direita entra no quadro
  // pelos olhos de um zumbi: por trás do ombro dele, o personagem ao fundo; a câmera anda junto
  // câmera parada num ponto do lugar (tripé), mirando o personagem: olho [x, altura, z] (k.ponto converte do mapa; sem ele, mundo); olho2 = travelling até lá
  fixo:     { olho: [0, 1.5, 0], olho2: null, alvoY: 1.0, lente: 40, mao: .004, curva: 'suave' },
  // 3ª pessoa por cima (Ferro-velho rev. 4): atrás, de lado e bem acima dele, olhando para baixo em diagonal, segue o personagem.
  // rumo = direção fixa do plano no mundo (rad, 0 = +z; null = a frente dele, que gira junto); giro = quadro inclinado (rad)
  cima:     { atras: 3.4, lado: 1.8, altura: 4.6, frente: 1.0, alvoY: .6, rumo: null, giro: 0, lente: 44, mao: .004, curva: 'linear' },
  zumbi:    { zumbi: 0, atras: 1.1, ombro: .38, altura: 1.68, mira: .22, lente: [40, 32], mao: .006, curva: 'linear' },
  // luta (Ferro-velho rev. 11): de lado na linha entre ele e o zumbi (regra dos 180°: lado = +1 à direita dele, -1 à esquerda), os dois no quadro;
  // dist = afastamento do meio dos dois, puxa = desloca o centro para o lado do zumbi (+) ou dele (-), alvoY = altura do olhar no meio dos dois;
  // angulo (rad) gira a câmera para as costas DELE (+: vê o rosto do zumbi) ou do zumbi (-: vê o rosto dele) — no quadro em pé (9:16) de lado
  // puro os dois não cabem: em 3/4 um fica atrás do outro
  duelo:    { zumbi: 0, dist: [3.4, 3.0], altura: .9, lado: 1, angulo: .55, puxa: 0, alvoY: 1.0, lente: 38, mao: .005, curva: 'suave' },
  // por cima do ombro DELE, olhando o zumbi que vem (contraplano da câmera zumbi); mira = de 0 (ele) a 1 (o zumbi)
  ombro:    { zumbi: 0, atras: 1.6, ombro: .5, altura: 1.75, mira: .6, lente: 38, mao: .004, curva: 'linear' },
  // do alto, passando (ponto de vista do helicóptero, curta "Helicóptero" 13/12): a câmera cruza o céu em linha reta sobre o personagem,
  // olhando para baixo; rumo = ângulo da passagem (rad, 0 = +z), passa = [de, até] m ao longo do rumo, desvio = m para o lado, balanço do voo
  aereo:    { altura: [26, 30], passa: [-22, 22], desvio: 5, rumo: 0, olhaAtras: .35, lente: 40, balanco: .25, curva: 'linear' },
  // num ponto da cena (k.marco(nome): fogueira, objeto, ponto da mata), não no personagem: a câmera fica a dist do ponto no ângulo
  // (k.ry + angulo; 0 = à frente dele, do outro lado do ponto) e gira 'orbita' rad no plano; ex.: chamas em primeiro plano com ele atrás
  // fixo: true = o ângulo não segue a frente dele (0 = +z da cena); ex.: câmera parada ao lado de uma porta enquanto ele corre para ela
  marco:    { marco: 'fogo', dist: [1.5, 1.15], altura: .4, angulo: 0, orbita: 0, alvoY: .3, lente: 48, mao: .004, curva: 'suave', fixo: false },
};

export function criarCameras(k) {
  const fw = () => V(Math.sin(k.ry), 0, Math.cos(k.ry)), lado = () => V(Math.cos(k.ry), 0, -Math.sin(k.ry));   // frente e lado direito
  const prog = (lf, len, c) => (CURVA[c] || sm)(lf / Math.max(len, 1));
  // olho da 1ª pessoa no rumo a: dentro da cabeça (frente) ou por cima do ombro (p.ombro = [lado, atras])
  const olho1p = (a, p) => { const fr = V(Math.sin(a), 0, Math.cos(a)), o = k.cabeca().add(V(0, p.sobe, 0)); k.semCabeca(!p.ombro);
    return p.ombro ? o.addScaledVector(V(fr.z, 0, -fr.x), p.ombro[0]).addScaledVector(fr, -p.ombro[1]) : o.addScaledVector(fr, p.frente); };
  return {
    longe(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), BK = p.rumo == null ? fw().negate() : V(-Math.sin(p.rumo), 0, -Math.cos(p.rumo)), alvo = V(q.x, ab(p.alvoY, t), q.z).addScaledVector(BK, ab(p.recuo, t));
      k.olhar(alvo.clone().addScaledVector(BK, ab(p.dist, t)).add(V(0, ab(p.altura, t), 0)), alvo, f, ab(p.lente, t), 0); },
    lado(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), alvo = V(q.x, p.alvoY, q.z);
      k.olhar(alvo.clone().addScaledVector(lado(), ab(p.lado, t)).addScaledVector(fw(), p.frente).add(V(0, p.sobe, 0)), alvo, f, ab(p.lente, t), p.mao); },
    frente(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), alvo = V(q.x, ab(p.alvoY, sm((lf - p.alvoSobe[0]) / p.alvoSobe[1])), q.z);
      k.olhar(V(q.x, 0, q.z).addScaledVector(fw(), ab(p.dist, t)).addScaledVector(lado(), p.lado).add(V(0, p.altura, 0)), alvo, f, ab(p.lente, t), p.mao, ab(p.giro || 0, t)); },
    rosto(lf, f, len, p) { k.mundo(f); const t = prog(lf, len, p.curva), h = k.cabeca();
      k.olhar(h.clone().addScaledVector(fw(), ab(p.dist, t)).addScaledVector(lado(), p.lado).add(V(0, p.sobe, 0)), h.clone().add(V(0, -p.alvoDesce, 0)), f, ab(p.lente, t), p.mao, ab(p.giro || 0, t)); },
    medo(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), alvo = V(q.x, p.alvoY, q.z);
      k.treme(lerp(p.treme[0], p.treme[1], sm((lf - p.tremeSobe[0]) / p.tremeSobe[1])));
      k.olhar(V(q.x, p.altura, q.z).addScaledVector(fw(), ab(p.dist, t)).addScaledVector(lado(), p.lado), alvo, f, ab(p.lente, t), p.mao); k.treme(0); },
    olhos(lf, f, len, p) { k.mundo(f); let yaw = 0, pitch = p.pitch;
      for (const [q0, d, y, pt] of p.movimentos) { const s = sm((lf - q0) / d); yaw += y * s; pitch += pt * s; }
      const a = k.ry + yaw, o = olho1p(a, p);
      k.olhar(o, o.clone().add(V(Math.sin(a) * Math.cos(pitch), Math.sin(pitch), Math.cos(a) * Math.cos(pitch))), f, p.lente, 0); },
    andando(lf, f, len, p) { const q = k.mundo(f), yaw = Math.sin(lf / 24) * p.balanco, pitch = ab(p.pitch, prog(lf, len, p.curva)) + Math.sin(lf / 17) * .03;   // pitch [início, fim]: levanta os olhos andando
      let base = k.ry; if (p.zumbi != null && k.zumbi) { const z = k.zumbi(f, p.zumbi), d = Math.atan2(z.x - q.x, z.z - q.z) - base; base += Math.atan2(Math.sin(d), Math.cos(d)) * p.encara; }
      const a = base + yaw + p.desvio, fr = V(Math.sin(a), 0, Math.cos(a)), o = olho1p(a, p);
      k.olhar(o, o.clone().add(V(fr.x * Math.cos(pitch), Math.sin(pitch), fr.z * Math.cos(pitch))), f, p.lente, 0); },
    fixo(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), P = a => k.ponto ? k.ponto(a) : V(a[0], a[1], a[2]);
      const o = p.olho2 ? P(p.olho).lerp(P(p.olho2), t) : P(p.olho); k.olhar(o, V(q.x, ab(p.alvoY, t), q.z), f, ab(p.lente, t), p.mao, ab(p.giro || 0, t)); },
    cima(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), r = p.rumo ?? k.ry, F = V(Math.sin(r), 0, Math.cos(r)), L = V(F.z, 0, -F.x);
      const alvo = V(q.x, p.alvoY, q.z).addScaledVector(F, ab(p.frente, t));
      k.olhar(V(q.x, 0, q.z).addScaledVector(F, -ab(p.atras, t)).addScaledVector(L, ab(p.lado, t)).add(V(0, ab(p.altura, t), 0)), alvo, f, ab(p.lente, t), p.mao, ab(p.giro, t)); },
    duelo(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), z = k.zumbi(f, p.zumbi), u = V(z.x - q.x, 0, z.z - q.z), d = u.length(); u.divideScalar(d || 1);
      const an = ab(p.angulo, t), n = V(-u.z, 0, u.x).multiplyScalar(p.lado * Math.cos(an)).addScaledVector(u, -Math.sin(an)), m = V((q.x + z.x) / 2, 0, (q.z + z.z) / 2).addScaledVector(u, ab(p.puxa, t));
      k.olhar(m.clone().addScaledVector(n, ab(p.dist, t)).add(V(0, ab(p.altura, t), 0)), m.clone().add(V(0, ab(p.alvoY, t), 0)), f, ab(p.lente, t), p.mao, ab(p.giro || 0, t)); },
    ombro(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), z = k.zumbi(f, p.zumbi), u = V(z.x - q.x, 0, z.z - q.z).normalize(), dir = V(-u.z, 0, u.x);
      k.olhar(V(q.x, ab(p.altura, t), q.z).addScaledVector(u, -ab(p.atras, t)).addScaledVector(dir, p.ombro), V(q.x, 1.2, q.z).lerp(V(z.x, 1.3, z.z), p.mira), f, ab(p.lente, t), p.mao); },
    zumbi(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), z = k.zumbi(f, p.zumbi), zp = V(z.x, 0, z.z);
      const para = V(q.x - z.x, 0, q.z - z.z).normalize(), ld = V(para.z, 0, -para.x);
      k.olhar(zp.clone().addScaledVector(para, -p.atras).addScaledVector(ld, p.ombro).add(V(0, p.altura, 0)), V(q.x, .6, q.z).lerp(V(z.x, 1.3, z.z), p.mira), f, ab(p.lente, t), p.mao); },
    marco(lf, f, len, p) { k.mundo(f); const t = prog(lf, len, p.curva), m = k.marco(p.marco), a = (p.fixo ? 0 : k.ry) + p.angulo + p.orbita * t, alvo = m.clone().add(V(0, ab(p.alvoY, t), 0));
      k.olhar(m.clone().add(V(Math.sin(a) * ab(p.dist, t), ab(p.altura, t), Math.cos(a) * ab(p.dist, t))), alvo, f, ab(p.lente, t), p.mao); },
    aereo(lf, f, len, p) { const q = k.mundo(f), t = prog(lf, len, p.curva), r = V(Math.sin(p.rumo), 0, Math.cos(p.rumo)), ld = V(r.z, 0, -r.x), s = ab(p.passa, t);
      const o = V(q.x, ab(p.altura, t), q.z).addScaledVector(r, s).addScaledVector(ld, p.desvio).add(V(Math.sin(f * .031) * p.balanco, Math.sin(f * .047) * p.balanco * .6, Math.cos(f * .027) * p.balanco));
      k.olhar(o, V(q.x, 0, q.z).addScaledVector(r, s * p.olhaAtras), f, ab(p.lente, t), 0); },
  };
}

// plano do vídeo → funções de take para o ep3d.js. Cada plano: { camera: 'longe', ...parâmetros, preto: N (escurece nos últimos N quadros) }
export function takesDoPlano(plano, CAM, k = {}) {
  return plano.planos.map((pl, i) => {
    const tipo = pl.camera; if (!CAM[tipo]) throw new Error(`plano ${i}: câmera "${tipo}" não existe (${Object.keys(CAM).join(', ')})`);
    const p = { ...PADRAO[tipo], ...pl };
    // dura (s, opcional; 13/12): o movimento da câmera dura isso e depois segura parado até o corte (respiro antes do preto)
    return (lf, f, len) => { CAM[tipo](lf, f, pl.dura ? Math.min(len, Math.round(pl.dura * 30)) : len, p); if (pl.preto && k.preto) k.preto(sm((lf - (len - pl.preto)) / 40)); };
  });
}
