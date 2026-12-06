# Itens médicos e com efeito no corpo

GERADO por `ferramentas/dados_jogo/extrair.py` (não editar). Fonte: items/*.txt (chaves médicas) + PTBR. Build Steam 26486631.
Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).

| nome PT-BR | id | tipo | efeito (chave=valor) | tags | ícone |
|---|---|---|---|---|---|
| Abaixador de Língua | Base.TongueDepressor | normal | Medical=true | base:isfirefuel;base:isfiretinder | Item_TongueDepressor |
| Agulha de Sutura | Base.SutureNeedle | normal | Medical=true | base:fitswallet | Item_SutureNeedle |
| Analgésicos | Base.Pills | drainable | Medical=true | base:consumable | Item_PillsPainkiller |
| Antibióticos | Base.Antibiotics | food | ReduceInfectionPower=50.0; Medical=true |  | Item_Antibiotics |
| Antidepressivos | Base.PillsAntiDep | drainable | Medical=true | base:consumable | Item_PillsAntidepressant |
| Band-Aid | Base.Bandaid | normal | CanBandage=true; BandagePower=1.5; Medical=true | base:fitswallet | Item_Bandaid |
| Bandagem | Base.Bandage | normal | CanBandage=true; BandagePower=4.0; Medical=true | base:isfirefuel;base:isfiretinder;base:nopour | Item_Bandage |
| Bandagem (Esterilizada) | Base.AlcoholBandage | normal | CanBandage=true; BandagePower=4.0; Medical=true | base:nopour | Item_Bandage |
| Bandagem (Suja) | Base.BandageDirty | normal | CanBandage=true; BandagePower=0.5; Medical=true | base:isfirefuel;base:isfiretinder;base:canbewashed;base:reusablebandage | Item_BandageDirty |
| Bolas de Algodão | Base.CottonBalls | normal | Medical=true | base:isfirefuel;base:isfiretinder | Item_CottonBalls |
| Bolas de Algodão Embebidas em Álcool | Base.AlcoholedCottonBalls | drainable | AlcoholPower=4.0; Medical=true |  | Item_CottonBalls |
| Cachimbo com Tabaco | Base.SmokingPipe_Tobacco | food | FoodSicknessChange=21 |  | Item_Ceramic_SmokingPipe_Unfired |
| Cachimbo de Lata com Tabaco | Base.CanPipe_Tobacco | food | FoodSicknessChange=21 |  | Item_Pipe_BeerCan |
| Caixa de Abaixadores de Língua | Base.TongueDepressorBox | normal | Medical=true | base:isfirefuel | Item_GenericMedicalParcel2 |
| Caixa de Agulhas de Sutura | Base.SutureNeedleBox | normal | Medical=true | base:hasmetal;base:ignorezombiedensity | Item_GenericMedicalParcel1 |
| Caixa de Antibióticos | Base.AntibioticsBox | normal | Medical=true | base:ignorezombiedensity | Item_GenericMedicalParcel1 |
| Caixa de Bandagens | Base.BandageBox | normal | Medical=true | base:ignorezombiedensity;base:isfirefuel | Item_GenericMedicalParcel2 |
| Caixa de Bolas de Algodão | Base.CottonBallsBox | normal | Medical=true | base:ignorezombiedensity;base:isfirefuel | Item_GenericMedicalParcel2 |
| Caixa de Curativos Adesivos | Base.AdhesiveBandageBox | normal | Medical=true |  | Item_GenericMedicalParcel2 |
| Calmantes | Base.PillsBeta | drainable | Medical=true | base:consumable | Item_PillsBetablocker |
| Calêndula | Base.Marigold | food | ReduceInfectionPower=1.0 | base:iscutting;base:isseed;base:herbaltea | Item_Marigold |
| Calêndula (Seca) | Base.MarigoldDried | food | ReduceInfectionPower=1.0 | base:iscutting;base:isseed;base:herbaltea | Item_Marigold_Dried |
| Capim-limão | Base.LemonGrass | food | FoodSicknessChange=-12 | base:herbaltea;base:iscutting;base:isseed | Item_LemonGrass |
| Charuto | Base.Cigar | food | FoodSicknessChange=28 | base:ignorezombiedensity;base:useall;base:smokable | Item_Cigar |
| Cigarro | Base.CigaretteSingle | food | FoodSicknessChange=14 | base:useall;base:smokable | Item_Cigarette |
| Cigarro Bolado | Base.CigaretteRolled | food | FoodSicknessChange=14 | base:useall;base:smokable | Item_CigaretteRolled |
| Comprimidos Soníferos | Base.PillsSleepingTablets | drainable | Medical=true | base:consumable | Item_PillsSleeping |
| Corretivo | Base.CorrectionFluid | drainable | FoodSicknessChange=10 | base:consumable | Item_Whiteout |
| Estetoscópio | Base.Stethoscope | normal | Medical=true | base:hasmetal | Item_Stethoscope |
| Gengibre | Base.GingerRoot | food | FoodSicknessChange=-1 | base:herbaltea;base:iscutting;base:isseed | Item_RootGinger |
| Kit de Primeiros Socorros | Base.FirstAidKit | container | Medical=true | base:neverempty;base:bagsfillexception;base:hasmetal | Item_FirstAid |
| Kit de Primeiros Socorros | Base.FirstAidKit_New | container | Medical=true | base:bagsfillexception;base:hasmetal;base:alwayshasstuff | Item_FirstAid |
| Kit de Primeiros Socorros | Base.FirstAidKit_NewPro | container | Medical=true | base:bagsfillexception;base:hasmetal;base:alwayshasstuff | Item_FirstAid |
| Lagarta | Base.MonarchCaterpillar | food | PoisonPower=1 | base:nocookingxp | Item_Insect_MonarchrCaterpillar |
| Lagarta | Base.SwallowtailCaterpillar | food | PoisonPower=1 | base:nocookingxp | Item_Insect_SwallowtailCaterpillar |
| Lenços Umedecidos com Álcool | Base.AlcoholWipes | drainable | AlcoholPower=4.0; Medical=true |  | Item_AlcoholWipes |
| Maço de Cigarros | Base.CigarettePack | drainable | FoodSicknessChange=14 | base:packed;base:lessfull;base:consumable;base:smokable | Item_IckySticks |
| Mini Charuto | Base.Cigarillo | food | FoodSicknessChange=21 | base:ignorezombiedensity;base:useall;base:smokable | Item_Cigarillo |
| Pano | Base.RippedSheets | normal | CanBandage=true; BandagePower=2.0 | base:binding;base:fitswallet;base:isfirefuel;base:isfiretinder;base:nopour;base:simpleweaponbinding | Item_Rag |
| Pano (Esterilizado) | Base.AlcoholRippedSheets | normal | CanBandage=true; BandagePower=2.0 | base:nopour | Item_Rag |
| Pano (Sujo) | Base.RippedSheetsDirty | normal | CanBandage=true; BandagePower=0.5 | base:binding;base:fitswallet;base:isfirefuel;base:isfiretinder;base:nopour;base:canbewashed;base:reusablebandage | Item_RagDirty |
| Pinça | Base.Tweezers | normal | Medical=true | base:removebullet;base:removeglass;base:tweezers | Item_Tweezers |
| Pinça | Base.Tweezers_Forged | normal | Medical=true | base:removebullet;base:removeglass;base:tweezers | Item_Tweezers_Forged |
| Pinça Cirúrgica | Base.Forceps_Forged | normal | Medical=true | base:removebullet;base:removeglass | Item_Forceps_Forged |
| Pinça Cirúrgica | Base.SutureNeedleHolder | normal | Medical=true | base:removebullet;base:removeglass | Item_SutureNeedleHolder |
| Piolho-de-cobra | Base.Millipede | food | PoisonPower=1 | base:nocookingxp | Item_Insect_Millipede1 |
| Piolho-de-cobra | Base.Millipede2 | food | PoisonPower=1 | base:nocookingxp | Item_Insect_Millipede2 |
| Pílulas de Cafeína | Base.PillsVitamins | drainable | Medical=true | base:consumable | Item_PillsCaffeine |
| Tabaco de Mascar | Base.TobaccoChewing | drainable | FoodSicknessChange=14 | base:ignorezombiedensity;base:consumable;base:chewingtobacco;base:lessfull | Item_TobaccoChewing |
| Tala | Base.Splint | normal | Medical=true |  | Item_Splint |
| Tesoura Médica | Base.ScissorsBluntMedical | normal | Medical=true | base:scissors;base:showcondition;base:sharpenable;base:lightmetalsnips | Item_ScissorsBluntMedical |
| Tiras de Couro | Base.LeatherStrips | normal | CanBandage=true; BandagePower=2.0 | base:binding;base:nopour;base:simpleweaponbinding | Item_LeatherStrips |
| Tiras de Couro (Sujas) | Base.LeatherStripsDirty | normal | CanBandage=true; BandagePower=0.5 | base:binding;base:nopour;base:canbewashed;base:reusablebandage | Item_LeatherStrips |
| Tiras de Jeans | Base.DenimStrips | normal | CanBandage=true; BandagePower=2.0 | base:binding;base:isfirefuel;base:isfiretinder;base:nopour;base:simpleweaponbinding | Item_DenimStrips |
| Tiras de Jeans (Sujas) | Base.DenimStripsDirty | normal | CanBandage=true; BandagePower=0.5 | base:binding;base:isfirefuel;base:isfiretinder;base:nopour;base:canbewashed;base:reusablebandage | Item_DenimStrips |
| Veneno de Rato | Base.RatPoison | drainable | FoodSicknessChange=100 | base:consumable;base:showpoison | Item_RatPoison |
