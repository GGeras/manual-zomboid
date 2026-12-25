// roupa do EP63 (ep63.cfg.js) na capa: importado antes do engine.js no capa3d.js, que monta o personagem com window.EP.visual (61 e 62 ficam no capa3d.html)
if (/[?&]c=63\b/.test(location.search)) window.EP.visual = { itens: ['Shirt_Denim', 'Apron_White', 'Trousers_Denim', 'Shoes_WorkBoots', 'Gloves_LeatherGloves', 'Hat_BandanaTied'],
  texturas: { Shirt_Denim: 'zt_clothes_shirt_tshirt_textures_shirt_denimlight', Trousers_Denim: 'zt_clothes_trousers_mesh_trousersmesh_denimlight', Gloves_LeatherGloves: 'leathergloves_brown', Hat_BandanaTied: 'zt_clothes_hat_headbandimp_red' },
  gasto: { sangue: { chest: .5, stomach: .45, larmr: .8, uarmr: .5, handr: .7, larml: .4, ulegr: .5, llegl: .4 }, rasgo: ['llegr', 'ulegl'], rasgoPintura: ['uarml', 'larmr'], sujeira: .75 } };
