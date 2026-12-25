// nevoa.js (EP64, Bruno 24/12: "o efeito de neblina está muito simples/genérico") — NEBLINA COM VOLUME: vive no mundo 3D, não é um véu por cima da imagem.
// Cada ponto da cena anda do chão até a câmera e soma a bruma do caminho: bancos rentes ao chão que o vento leva, troncos e mato saindo de dentro deles,
// fundo da mata sumindo, e feixes de sol que passam pelas copas (o mesmo desenho de luz clareia o chão onde o feixe cai).
// Uso: import ANTES do engine.js (troca o trecho de neblina dos materiais antes de compilar); depois nevoa3d(f, { k, centro, h, limpo, longe, sol, cor, luz }) uma vez por quadro; nevoa3d(f, null) desliga.
import * as THREE from './runtime/hero3d/vendor/three.module.js';
// lista numérica fixa: o clone dos uniforms copia a referência, então um valor muda em todos os materiais
const U = new Float32Array(24), SC = THREE.ShaderChunk;
for (const n in THREE.ShaderLib) { const u = THREE.ShaderLib[n].uniforms; if (u && u.fogColor) u.uNev = { value: U }; }
SC.fog_pars_vertex += `
#ifdef USE_FOG
  varying vec3 vNevP; varying vec3 vNevD;
#endif
`;
SC.fog_vertex += `
#ifdef USE_FOG
  { mat4 nvI = inverse( viewMatrix ); vNevP = ( nvI * mvPosition ).xyz; vNevD = normalize( ( nvI * vec4( 0.0, 0.0, 1.0, 0.0 ) ).xyz ); }
#endif
`;
SC.fog_pars_fragment += `
#ifdef USE_FOG
  uniform float uNev[24]; varying vec3 vNevP; varying vec3 vNevD;
  float nvH( vec3 p ) { p = fract( p * .1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
  float nvN( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
    return mix( mix( mix( nvH( i ), nvH( i + vec3( 1, 0, 0 ) ), f.x ), mix( nvH( i + vec3( 0, 1, 0 ) ), nvH( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
      mix( mix( nvH( i + vec3( 0, 0, 1 ) ), nvH( i + vec3( 1, 0, 1 ) ), f.x ), mix( nvH( i + vec3( 0, 1, 1 ) ), nvH( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
#endif
`;
SC.fog_fragment += `
#ifdef USE_FOG
  if ( uNev[ 0 ] > 0.0 ) {
    vec3 nvC = vec3( uNev[ 2 ], uNev[ 3 ], uNev[ 4 ] ), nvS = vec3( uNev[ 11 ], uNev[ 12 ], uNev[ 13 ] ), nvCor = vec3( uNev[ 8 ], uNev[ 9 ], uNev[ 10 ] ), nvLuz = vec3( uNev[ 14 ], uNev[ 15 ], uNev[ 16 ] );
    float nvT = uNev[ 1 ], nvAlt = uNev[ 5 ], nvY = max( vNevP.y, 0.0 ), nvPasso = max( 0.0, 4.2 - nvY ) / max( vNevD.y, .25 ) / 7.0, nvA = 0.0, nvR = 0.0;
    vec2 nvV = vec2( nvT * .12, nvT * -.07 );
    for ( int i = 0; i < 7; i ++ ) { vec3 p = vNevP + vNevD * nvPasso * ( float( i ) + .5 ) - nvC;
      vec2 w = p.xz + nvC.xz; float n = nvN( vec3( w * .42 + nvV, p.y * .7 + nvT * .035 ) ) * .54 + nvN( vec3( w * 1.15 + nvV * 1.6, p.y * 1.5 - nvT * .05 ) ) * .32 + nvN( vec3( w * 2.9 + nvV * 2.2, p.y * 3.0 ) ) * .14;
      float abre = mix( .22, 1.0, smoothstep( uNev[ 6 ] * .35, uNev[ 6 ], length( p.xz ) ) );
      nvA += ( smoothstep( .38, .72, n ) * exp( - max( p.y, 0.0 ) / nvAlt ) * abre + .018 ) * nvPasso;
      vec2 q = w - nvS.xz * ( p.y / max( nvS.y, .2 ) ); float s = smoothstep( .5, .7, nvN( vec3( q * .85 + vec2( nvT * .018 ), 7.0 ) ) );
      nvR += s * nvPasso * ( .35 + n ) * smoothstep( 4.2, 2.2, p.y ) * mix( .45, 1.0, abre ); }
    vec3 nvP = vNevP - nvC; vec2 nvQ = vNevP.xz - nvS.xz * ( nvP.y / max( nvS.y, .2 ) );
    float nvM = smoothstep( .48, .72, nvN( vec3( nvQ * .85 + vec2( nvT * .018 ), 7.0 ) ) );
    nvM = max( nvM, .5 * ( 1.0 - smoothstep( .5, 2.2, length( nvP.xz ) ) ) );   // o assunto fica sempre numa clareira de sol: nunca mais escuro que o fundo
    gl_FragColor.rgb *= mix( vec3( 1.0 ), mix( vec3( .90, .94, 1.0 ), vec3( 1.13, 1.09, .99 ), nvM ), uNev[ 17 ] );
    float nvF = smoothstep( 2.5, 15.0, dot( - nvP.xz, normalize( vNevD.xz ) ) ) * uNev[ 7 ];
    float nvK = 1.0 - ( 1.0 - ( 1.0 - exp( - nvA * uNev[ 0 ] ) ) ) * ( 1.0 - nvF );
    float nvB = ( 1.0 - exp( - nvR * uNev[ 18 ] ) );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, nvCor, nvK );
    gl_FragColor.rgb += nvLuz * nvB * ( 1.0 - gl_FragColor.rgb * .6 );
    gl_FragColor.rgb = min( gl_FragColor.rgb, .8 + ( gl_FragColor.rgb - .8 ) * .5 );   // o feixe não estoura a pele (portão PELE ESTOURADA)
  }
#endif
`;
let MARCA = null;
const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => v / 255); };
// k = densidade dos bancos; h = altura deles (m); limpo = raio mais aberto em volta do assunto (m); longe = quanto o fundo some (0..1);
// manchas = luz filtrada pelas copas no chão (0..1); feixe = força dos raios de sol no ar
export function nevoa3d(f, o) { if (!o) { U[0] = 0; return; }
  const { k = .5, centro, h = .6, limpo = 2.6, longe = .55, manchas = .6, feixe = .05, cor = '#c3cbd0', luz = '#f6e9cf' } = o, s = (window.SOL_DIR ? window.SOL_DIR.clone() : new THREE.Vector3(1, 1, .4)).normalize();
  U.set([Math.max(1e-4, k), f / 30, centro.x, centro.y || 0, centro.z, h, limpo, longe, ...hex(cor), s.x, s.y, s.z, ...hex(luz), manchas, feixe]);
  // o número do quadro (impressao.js) não lê uniform: fica escrito na página
  if (!MARCA) { MARCA = document.createElement('div'); MARCA.style.cssText = 'position:absolute;width:0;height:0'; (document.querySelector('#gl')?.parentNode || document.body).appendChild(MARCA); }
  MARCA.dataset.nevoa = [...U.slice(0, 19)].map(v => v.toFixed(3)).join(); }
