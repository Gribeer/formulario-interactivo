/* Catálogo GriBeer — formulario interactivo */
/* it(id, nombre, precio, foto, descripción, código-backend, extra) */
function it(id,n,p,img,d,code,x){var o={id:id,n:n,p:p||0,img:img||'',d:d||'',code:code||''};if(x)for(var k in x)o[k]=x[k];return o;}
var AVN=[
['tv','Smart TV 32" Full HD',55],['tv','Smart TV 40" Full HD',75],['tv','Smart TV 43" QLED 4K',95],['tv','Smart TV 50" 4K UHD',125],['tv','Smart TV 55" QLED 4K',140],['tv','Smart TV 65" QLED 4K',165],['tv','Smart TV 75" 4K UHD',230],['tv','Smart TV 85" QLED 4K',365],['tv','Smart TV 98" 4K UHD',645],
['mon','Monitor 27" Full HD',50],['mon','Monitor 27" 4K UHD USB-C',105],['mon','Monitor 34" curvo ultrapanorámico',100],['mon','Monitor portátil 15,6" Full HD',35],['mon','Monitor táctil 24" Full HD',145],['mon','Monitor táctil 27" Full HD',150],['mon','Monitor táctil portátil 15,6"',80],
['tab','Apple iPad 11" Wi-Fi 256GB',250],['tab','Apple iPad Air 11" M4',290],['tab','Apple iPad Pro 13" M5',655],['tab','Tablet Android 10,1" 128GB',70],['tab','Tablet Samsung Galaxy Tab 11"',135],['tab','Tablet Android 13" con lápiz',185],
['pc','Portátil 15,6" Intel Core i5 Windows 11',205],['pc','Portátil HP 15,6" Core 5 16GB',250],['pc','Apple MacBook Air 13" M5',555],['pc','Mini PC Ryzen 5 16GB (para pantallas)',175],['pc','Apple Mac mini',395],
['proy','Proyector portátil Full HD',60],['proy','Proyector 4800 lúmenes',145],['proy','Proyector Full HD 4000 lúmenes',220],['proy','Proyector láser Full HD 5500 lúmenes',550],['proy','Pantalla de proyección 100"',10],
['son','Altavoz torre JBL PartyBox 160W',125],['son','Altavoz torre JBL PartyBox 240W con ruedas',215],['son','Altavoz JBL PartyBox 400W',300],['son','Altavoz Bluetooth JBL Charge',65],['son','Altavoz amplificado 100W',55],['son','Altavoz con micrófono inalámbrico',75],['son','Barra de sonido con subwoofer',45],['son','Barra de sonido 400W Dolby Atmos',135],['son','Micrófono inalámbrico de solapa',35],['son','Micrófono inalámbrico de petaca',25],['son','Amplificador de voz portátil',30],['son','Altavoz manos libres para reuniones',45],
['sop','Soporte TV con ruedas hasta 55"',15],['sop','Soporte TV con ruedas hasta 75"',30],['sop','Soporte TV de suelo 60-100"',180],['sop','Soporte de suelo para tablet con cierre',55],['sop','Soporte de suelo giratorio',20],
['conf','Webcam Full HD',25],['conf','Webcam 4K',80],['conf','Cámara de videoconferencia para sala',170],['conf','Sistema de videoconferencia completo',235],
['imp','Impresora láser B/N Wi-Fi',55],['imp','Impresora láser color Wi-Fi',90],['imp','Multifunción láser color',150],['imp','Multifunción tinta color Wi-Fi',20],['imp','Multifunción color A3',130],
['var','Router 4G Wi-Fi (sin SIM)',40],['var','Regleta 6 tomas con protección',10],['var','Cable HDMI 10 m 4K',10],['var','Presentador inalámbrico con puntero',10],['var','Presentador inalámbrico avanzado',35],['var','Consola Nintendo Switch 2',200],['var','Aro de luz LED con trípode',10]];
function avg(g){var r=[];AVN.forEach(function(a,i){if(a[0]===g){var k=(i<10?'0':'')+i;r.push(g==='tv'?it('av'+k,a[1],a[2],'av-'+k,'Precio por día de alquiler',null,{per:'día'}):it('av'+k,a[1],a[2],'av-'+k,'Alquiler 3 días de feria'));}});return r;}
function mq(a){return a.map(function(m){return it('m_'+m[0],m[1],0,'m-'+m[0],m[2]||'',null,{q:1});});}
var DIAS=[it('imp1','1 día',300,'','', 'D:1dia'),it('imp2','2 días',500,'','','D:2dias'),it('imp3','3 días',675,'','','D:3dias'),it('imp4','4 días',800,'','','D:4dias')];
/* Personal: variantes por jornada e idiomas. pers(prefijo, código) */
function pers(px,code,img){
 var P={q:1,pl:'Presupuesto',u:'pers.'},H={q:1,pl:'Presupuesto',u:'h',min:4,max:24};
 return [
  {t:'Media jornada (4 horas)',type:'multi',items:[it(px+'m0','Media jornada · sin idiomas',0,img,'4 horas · indica cuántas personas',code,P),it(px+'m1','Media jornada · con idiomas',0,img,'4 horas · inglés u otros idiomas',code,P)]},
  {t:'Jornada completa (8 horas)',type:'multi',items:[it(px+'c0','Jornada completa · sin idiomas',0,img,'8 horas · indica cuántas personas',code,P),it(px+'c1','Jornada completa · con idiomas',0,img,'8 horas · inglés u otros idiomas',code,P)]},
  {t:'Elige tus horas (mínimo 4 h)',type:'multi',note:'Marca las horas con + y −. Si necesitas más de una persona, indícalo en los comentarios al enviar.',items:[it(px+'h0','Por horas · sin idiomas',0,img,'Tú eliges las horas · mínimo 4',code,H),it(px+'h1','Por horas · con idiomas',0,img,'Tú eliges las horas · mínimo 4',code,H)]}];
}
var CATS=[
{id:'bebidas',n:'Bebidas',img:'grifo-servicio',d:'Grifos de cerveza, barriles, packs con nevera, fuentes de agua',subs:[
 {id:'cerveza',n:'Cerveza y grifos',img:'grifo-doble',intro:'Grifo GRATIS a partir de 2 barriles (Opción 3). Las opciones 1 y 2 llevan suplemento por la bandeja.',groups:[
  {t:'Tipo de instalación',type:'radio',f:'grifo',items:[
   it('g_op3','Opción 3 · Grifo estándar',0,'grifo-columna','Incluido con el pack de barriles','grifo:op3',{pl:'Incluido'}),
   it('g_op1','Opción 1 · Bandeja pinza',65,'grifo-bandeja','Bandeja sujeta al mostrador','grifo:op1',{pl:'+65 €'}),
   it('g_op2','Opción 2 · Bandeja encastrada',130,'grifo-encastrado','Solo ferias con montaje de stand','grifo:op2',{pl:'+130 €'}),
   it('g_v100','Grifo V-100 portátil grande',0,'grifo-doble','Para grandes consumos','grifo:v100'),
   it('g_sin','Sin grifo',0,'','Solo barriles','grifo:sin_grifo',{pl:'—'})]},
  {t:'Pack de barriles',type:'radio',f:'barriles',items:[
   it('b_1','Grifo + 1 barril 30 L',198,'barril-mahou','','barriles:1b'),
   it('b_2','Grifo + 2 barriles 30 L',276,'barril-mahou','Con 2 barriles el grifo es gratis','barriles:2b')]},
  {t:'Barriles adicionales',type:'multi',items:[it('b_x','Barril adicional 30 L',138,'barril-alhambra','Hasta 5 más','X:barriles_extra',{max:5})]},
  {t:'Marca de cerveza',type:'radio',f:'marca',items:[
   it('m_ind','Indiferente',0,'','','marca:ind',{pl:' '}),it('m_mah','Mahou',0,'barril-mahou','','marca:mahou',{pl:' '}),it('m_alh','Alhambra',0,'barril-alhambra','','marca:alhambra',{pl:' '}),it('m_eg','Estrella Galicia',0,'barril-estrella-galicia','','marca:eg',{pl:' '})]},
  {t:'Vasos',type:'radio',f:'vasos',items:[
   it('v_100','100 vasos 0,33 cl',25,'','','vasos:100'),it('v_150','150 vasos 0,33 cl',35,'','','vasos:150'),it('v_200','200 vasos 0,33 cl',40,'','','vasos:200'),it('v_cr','Vasos de cristal',0,'','','vasos:cristal'),it('v_sin','Sin vasos',0,'','','vasos:sin',{pl:'—'})]}]},
 {id:'packs',n:'Packs de bebidas',img:'nevera-118l',groups:[{t:'Packs con nevera incluida',type:'multi',items:[
   it('beb96','Pack 96 bebidas',240,'nevera-118l','Nevera acristalada 118 L + 96 bebidas variadas','bebidas:beb96'),
   it('beb144','Pack 144 bebidas',297,'nevera-118l','Nevera acristalada 118 L + 144 bebidas variadas','bebidas:beb144'),
   it('nevgr','Cambio a nevera 237 L',35,'nevera-237l','Suplemento sobre el Pack 96 o 144','N:nevera'),
   it('vino','Pack vino español',285,'cava-vino','12 botellas (2 variedades) + cava de vino acristalada','bebidas:vino'),
   it('arcon','Arcón botellero + 192 refrescos',394,'arcon-botellero','Arcón botellero 200 L + 192 refrescos variados','bebidas:arcon'),
   it('carrito','Carrito de bebidas',240,'carrito-bebidas','Carrito + 100 refrescos + hielos','cat:carrito'),
   it('coc','Servicio de coctelería',0,'','Servicio personalizado con camareros','bebidas:coc')]}]},
 {id:'frio',n:'Neveras y frío',img:'nevera-237l',groups:[{t:'Solo el equipo, sin bebida',type:'multi',items:[
   it('nev118','Nevera 118 L',123,'nevera-118l','','acc:nev118'),it('nev237','Nevera 237 L',160,'nevera-237l','','acc:nev237'),it('cava','Cava de vino',160,'cava-vino','','acc:cava'),
   it('arcon200','Arcón botellero 200 L',175,'arcon-botellero','','acc:arcon200'),it('cong100','Arcón congelador 100 L',130,'congelador-100l','','acc:cong100'),it('cong200','Arcón congelador 200 L',170,'congelador-200l','','acc:cong200'),
   it('vintage','Nevera vintage con carrito',140,'carrito-bebidas','','acc:vintage'),it('enfr','Enfriador 4 botellas',90,'','','acc:enfr'),it('champ','Pie champanera',40,'champanera','','accevt:champ')]}]},
 {id:'agua',n:'Fuentes de agua',img:'fuente-agua',groups:[{t:'Agua fría y caliente',type:'multi',items:[
   it('agua','Fuente de agua fría y caliente',130,'fuente-agua','3 botellas de 18,9 L + 300 vasos','bebidas:agua')]}]},
 {id:'impresora',n:'Impresora de logo comestible',img:'grifo-servicio',groups:[
  {t:'Impresora de logo comestible',type:'radio',f:'impresora',note:'Imprime tu logo sobre cerveza, café o bollería con tinta alimentaria. Máx. 250 impresiones al día.',items:DIAS}]}]},
{id:'cafe',n:'Café',img:'cafetera-lor',d:'Packs de cafetera con cápsulas y espacio barista con latte art',subs:[
 {id:'packscafe',n:'Packs de café',img:'cafetera-lor',groups:[{t:'Cafetera + cápsulas + vasos, cucharillas, azucarillos y leche',type:'multi',items:[
   it('cafe100','Pack 100 cafés L\'OR',155,'cafetera-lor','Cafetera L\'OR + 100 cápsulas','bebidas:cafe100'),it('cafe200','Pack 200 cafés L\'OR',263,'cafetera-lor','Cafetera L\'OR + 200 cápsulas','bebidas:cafe200'),
   it('zen100','Pack 100 cafés profesional',198,'cafetera-zenius','Cafetera Zenius profesional + 100 cápsulas','bebidas:zen100'),it('zen200','Pack 200 cafés profesional',320,'cafetera-zenius','Cafetera Zenius profesional + 200 cápsulas','bebidas:zen200')]},
  {t:'Solo el equipo',type:'multi',items:[it('nespresso','Cafetera profesional Nespresso',140,'cafetera-zenius','','acc:nespresso'),it('calent','Calentador de agua 1,5 L',85,'','','acc:calent')]}]},
 {id:'barista',n:'Espacio barista',img:'cafetera-zenius',intro:'Máquina espresso semiautomática de 1–2 grupos, molinillo profesional y vaporizador de leche, con barista. Espresso, americano, cortado, macchiato, cappuccino, latte, flat white y latte art personalizado.',groups:[
  {t:'Espacio barista',type:'multi',items:[it('barista','Quiero espacio barista',0,'cafetera-zenius','Precio según días y número de cafés','B:barista',{q:1,pl:'Presupuesto'}),it('bgran','Añadir granizados y frappés',0,'granizados','','B:granizados',{q:1,pl:'Presupuesto'})]},
  {t:'Número de días',type:'radio',f:'barista_dias',items:[it('bd1','1 día',0,'','','BD:1',{pl:' '}),it('bd2','2 días',0,'','','BD:2',{pl:' '}),it('bd3','3 días',0,'','','BD:3',{pl:' '}),it('bd4','4 días',0,'','','BD:4',{pl:' '}),it('bd5','5 días o más',0,'','','BD:5+',{pl:' '})]},
  {t:'Cafés estimados al día',type:'radio',f:'barista_ncafes',items:[it('bn1','1 – 50',0,'','','BN:1-50',{pl:' '}),it('bn2','50 – 100',0,'','','BN:50-100',{pl:' '}),it('bn3','100 – 200',0,'','','BN:100-200',{pl:' '}),it('bn4','200 – 300',0,'','','BN:200-300',{pl:' '}),it('bn5','Más de 300',0,'','','BN:300+',{pl:' '})]}]}]},
{id:'catering',n:'Catering',img:'ibericos',d:'Ibéricos, focaccias, bandejas, canapés y street food',subs:[
 {id:'gourmet',n:'Gourmet',img:'jamon-queso',groups:[{t:'Producto ibérico y vino',type:'multi',items:[
   it('jamon','Básico jamón y queso',525,'jamon-queso','Jamón 50% ibérico 6-8 kg + queso manchego 3 kg, cortado a cuchillo','cat:jamon'),
   it('cortador','Cortador de jamón',0,'cortador-jamon','Jamón 6-8 kg + cortador + platos, picos y servilletas · 1,5-2 h','cat:cortador',{pl:'Desde 550 €'}),
   it('vinocat','Vino español',460,'vino-espanol','10 botellas Rioja Reserva + queso + chorizo, lomo y salchichón','cat:vinocat'),
   it('iberico','Pack ibéricos + queso',420,'ibericos','Caña de lomo, chorizo y salchichón ibérico de bellota + queso manchego 3 kg','cat:iberico'),
   it('gildas','Appetizer gildas',490,'gildas','100 gildas premium + 10 botellas de vermú + hielo, cubitera y 100 vasos','cat:gildas')]}]},
 {id:'focaccias',n:'Focaccias y buffet',img:'f-fugassa',groups:[{t:'Cajas de focaccia (transporte 30 €)',type:'multi',items:[
   it('fug24','Caja Fügassa · 24 bocados',125,'f-fugassa','Focaccias rellenas tipo bocadillo'),it('fug48','Caja Fügassa · 48 bocados',250,'f-fugassa','Focaccias rellenas tipo bocadillo'),
   it('tuc24','Caja Tuccu · 24 bocados',95,'f-tuccu','Focaccias abiertas con ingredientes encima'),it('tuc48','Caja Tuccu · 48 bocados',190,'f-tuccu','Focaccias abiertas con ingredientes encima'),
   it('mix24','Caja Mixta · 24 bocados',110,'f-mixta','3 Fügassa y 3 Tuccu a elegir'),it('mix48','Caja Mixta · 48 bocados',220,'f-mixta','3 Fügassa y 3 Tuccu a elegir')]},
  {t:'Buffet',type:'multi',items:[it('buffet','Servicio catering buffet',0,'f-buffet','Incluye camareros para el servicio · 12 platos',null,{q:1,pl:'Desde 2.300 €'})]}]},
 {id:'bandejas',n:'Bandejas y canapés',img:'canapes-pro',groups:[{t:'Desayuno y picoteo (transporte 30 €)',type:'multi',items:[
   it('des100','Pack desayuno 100 uds',99,'desayuno','Croissant, napolitanas, pops y mini donuts','cat:des100'),it('des200','Pack desayuno 200 uds',195,'desayuno','Croissant, napolitanas, pops y mini donuts','cat:des200'),
   it('mix70','Bandejas mix 70 uds',105,'bandejas-mix','Saladitos, pulguitas de jamón, empanadillas, croissant, pops','cat:mix70'),it('mix140','Bandejas mix 140 uds',210,'bandejas-mix','Saladitos, pulguitas de jamón, empanadillas, croissant, pops','cat:mix140'),
   it('sal65','Bandejas saladas 65 uds',110,'bandejas-saladas','Saladitos, pulguitas, empanadillas, croquetas','cat:sal65'),it('sal130','Bandejas saladas 130 uds',220,'bandejas-saladas','Saladitos, pulguitas, empanadillas, croquetas','cat:sal130')]},
  {t:'Canapés (transporte 70 €)',type:'multi',items:[
   it('can448','Canapés clásicos 448 uds',668,'canapes-clasicos','Tosta tumaca, pintxos de tortilla, empanada de bonito, mini croissants, quesos, lomo','cat:can448'),
   it('can512','Canapés pro 512 uds',785,'canapes-pro','Tosta a cuchillo, tortilla trufada, salmón, wrap de pollo, hojaldre de foie, tartaleta','cat:can512')]}]},
 {id:'street',n:'Street food',img:'carrito-palomitas',groups:[{t:'Packs con producto',type:'multi',items:[
   it('pizza','Horno pizza',0,'horno-pizza','Horno 2000 W + 25 pizzas + platos y servilletas','cat:pizza',{pl:'Desde 365 €'}),it('palomitas','Pack palomitas',495,'carrito-palomitas','Carrito + 10 kg de maíz + aceite + 150 cajas','cat:palomitas'),
   it('graniz','Máquina de granizados',290,'granizados','Máquina + 1 L de sirope concentrado + 200 vasos','cat:graniz'),it('perr1','Pack perritos',325,'maquina-perritos','Máquina + 100 salchichas + pan + salsas','cat:perr1'),
   it('perr2','Carrito de perritos',495,'carrito-perritos','Carrito + máquina + 100 salchichas + pan + salsas + cajas','cat:perr2'),it('sand','Parrilla de sándwiches',290,'parrilla','Parrilla + pan + jamón y queso + platos y servilletas','cat:sand')]},
  {t:'Solo el equipo',type:'multi',items:[
   it('pizzaeq','Horno pizza',170,'horno-pizza','','acc:pizzaeq'),it('parrilla','Parrilla sandwichera',120,'parrilla','','acc:parrilla'),it('cpop','Carrito de palomitas profesional',320,'maquina-palomitas','','acc:cpop'),it('chdog','Carrito de perritos calientes',320,'carrito-perritos','','acc:chdog'),it('graneq','Máquina de granizados',240,'granizados','','acc:graneq'),
   it('choc','Fuente de chocolate',65,'','','acc:choc'),it('exprim','Exprimidor eléctrico',50,'','','acc:exprim'),it('airfry','Air fryer doble',80,'','','acc:airfry'),it('micro','Microondas 900 W',100,'','','accevt:micro'),it('lonch','Loncheadora profesional',220,'','','accevt:lonch'),it('induc','Placa de inducción doble',160,'','','accevt:induc')]}]}]},
{id:'personal',n:'Camareros',img:'grifo-servicio',d:'Camareros y azafatos/as: media jornada, jornada completa o por horas',subs:[
 {id:'camareros',n:'Camareros',img:'grifo-servicio',intro:'Precio a presupuesto según personas, horas y fechas.',groups:pers('cam','P:cam','grifo-servicio')},
 {id:'azafatos',n:'Azafatos/as',img:'',intro:'Precio a presupuesto según personas, horas y fechas.',groups:pers('aza','P:azafatos','')}]},
{id:'mobiliario',n:'Mobiliario',img:'m-mesalix',d:'Packs para stand, sillas, mesas, barras y material de cocina',subs:[
 {id:'packsmob',n:'Packs para stand',img:'mob-mesa-taburetes',groups:[{t:'Packs IFEMA',type:'multi',items:[
   it('basic','Basic pack',170,'mob-mostrador','Mesa baja + 3 sillas · mostrador · papelera','mob:basic'),it('mid','Mid pack',295,'mob-mesa-taburetes','Mesa baja + 3 sillas · mostrador · mesa alta + 2 taburetes · 2 papeleras','mob:mid'),
   it('pro','Pro pack',510,'mob-armario','Mesa baja + sillas · mostrador · mesa alta + taburetes · armario 102 cm · mesa alta + 2 sillas altas · 2 papeleras','mob:pro'),
   it('custom','Mobiliario a medida',0,'','Otras combinaciones o piezas sueltas','mob:custom',{q:1})]},
  {t:'Accesorios para el evento',type:'multi',items:[it('mesa','Mesa de metal con mantel',90,'','','accevt:mesa'),it('ruleta','Ruleta con trípode',50,'ruleta','','accevt:ruleta'),it('pizarra','Pizarra blanca reversible',50,'','','accevt:pizarra')]}]},
 {id:'sillas',n:'Sillas',img:'m-silla-tiff-blancablanca',intro:'Precio a presupuesto según unidades y días.',groups:[{t:'Sillas',type:'multi',items:mq([
   ['silla-tiff-blancablanca','Silla Tiffany blanca, cojín blanco','Resina · apilable'],['silla-tiff-blancanegro','Silla Tiffany blanca, cojín negro','Resina · apilable'],['silla-tiff-platablanca','Silla Tiffany plateada, cojín blanco','Resina · apilable'],['silla-tiff-platanegra','Silla Tiffany plateada, cojín negro','Resina · apilable'],
   ['napoleon1-removebg-preview','Silla Napoleón','Haya en tono dorado · plegable'],['sillabambu','Silla de bambú','Bambú natural · plegable'],['silla-forja','Silla de forja con cojín','Palillería clásica · apilable'],['silla-plegablemadera','Silla de madera plegable con cojín','Haya maciza blanca']])}]},
 {id:'sala',n:'Mesas, barras y sala',img:'m-led',intro:'Precio a presupuesto según unidades y días.',groups:[
  {t:'Mesas y taburetes',type:'multi',items:mq([['mesalix','Mesa alta LIX','102,5 × 60 cm'],['lix','Taburete alto LIX cepillado','76 × 42 cm'],['lixnegro','Taburete alto LIX negro'],['taburetenegro','Taburete negro'],['aperitivo-blanco-ba4a','Mesa alta de aperitivo, funda blanca'],['aperitivo-negro-4c12','Mesa alta de aperitivo, funda negra'],['mesamadple','Mesa de madera rústica'],['mesaspoli','Mesas redondas de polietileno','Ø 1,22 a 2,00 m'],['tableros2','Tableros de polietileno','Varias medidas'],['mesa-espejo-v','Mesa espejo marroquinería']])},
  {t:'Barras y carros',type:'multi',items:mq([['led','Barra de coctelería LED'],['barracristal','Barra blanca de coctelería con cristal'],['acolchada','Barra vintage acolchada'],['barra-madera-espiga-roble-v','Barra de madera en espiga','Desmontable'],['carrobici2','Carro-bici de madera rústico','155 × 57 × 81 cm'],['carroforja2','Carro de forja con ruedas','140 × 70 × 70 cm'],['carronegro','Carro de forja negro','202 × 69 × 90 cm'],['barrica','Barrica de madera'],['bovinas','Bobinas de madera'],['cajas-madera-v','Cajas de madera vintage']])},
  {t:'Clima y complementos',type:'multi',items:mq([['oslo','Estufa Calor Oslo','135 × 50 cm'],['piramide','Estufa pirámide','220 × 50 cm'],['ventilador','Ventilador bioclimatizador'],['parasol-crudo-3','Parasol crudo 3 × 3 m','Base de 25 kg'],['biombo','Biombo de forja 3 y 4 hojas'],['percheroaluminio','Perchero de aluminio con ruedas'],['percheronegro','Perchero desmontable negro'],['extensible','Poste con cinta extensible'],['ceremoniaforja','Banqueta de forja'],['yute','Alfombra de yute']])}]},
 {id:'cocina',n:'Cocina y servicio',img:'m-chaffing',intro:'Precio a presupuesto según unidades y días.',groups:[
  {t:'Calor y cocción',type:'multi',items:mq([['chaffing','Chafing-dish inox'],['carrocalinte','Armario caliente 20 rejillas'],['calientaplatos','Carro calientaplatos'],['baguetero2','Horno baguetero eléctrico 3.900 W'],['horno-trifasico','Horno trifásico con mesa auxiliar'],['parrilla2','Parrilla de carbón'],['paellero','Paellera con soporte y fuego','Paellera de 60 cm'],['marmita2','Marmita eléctrica 10 L'],['pinduccion2','Placa de inducción'],['placa2','Placa de inducción 2000 W'],['plancha','Plancha eléctrica'],['micro2','Microondas']])},
  {t:'Frío, carros y menaje',type:'multi',items:mq([['arcon2','Arcón congelador 408 L'],['nevera','Nevera de cristal'],['conteiso','Contenedor isotérmico'],['portaplatos','Carro portaplatos 100'],['pasteleria2','Carro de pastelería 15 niveles'],['termo','Termo eléctrico','6/8 L y 16 L con grifo'],['cambro2','Termo isotérmico','9 y 18 L'],['jarratermo','Jarra termo 1,5 L'],['gastro402','Fuente Gastronorm 40 mm'],['gastro65','Fuente Gastronorm 65 mm'],['ovalada','Bandeja ovalada inox'],['redonda2','Fuente redonda inox 35 cm'],['bandeja','Bandeja de acero inoxidable'],['alargador','Alargador enrollable 25 m']])}]}]},
{id:'av',n:'Audiovisual',img:'av-04',d:'Televisores, pantallas táctiles, tablets, sonido y proyección',subs:[
 {id:'tv',n:'Televisores',img:'av-05',groups:[{t:'Smart TV · precio por día',type:'multi',items:avg('tv')}]},
 {id:'mon',n:'Monitores y táctiles',img:'av-13',groups:[{t:'Monitores · alquiler 3 días de feria',type:'multi',items:avg('mon')}]},
 {id:'tab',n:'Tablets',img:'av-16',groups:[{t:'Tablets · alquiler 3 días de feria',type:'multi',items:avg('tab')}]},
 {id:'pc',n:'Ordenadores',img:'av-23',groups:[{t:'Portátiles y mini PC · alquiler 3 días de feria',type:'multi',items:avg('pc')}]},
 {id:'proy',n:'Proyección',img:'av-29',groups:[{t:'Proyectores y pantalla · alquiler 3 días de feria',type:'multi',items:avg('proy')}]},
 {id:'son',n:'Sonido y micrófonos',img:'av-33',groups:[{t:'Sonido · alquiler 3 días de feria',type:'multi',items:avg('son')}]},
 {id:'sop',n:'Soportes',img:'av-45',groups:[{t:'Soportes · alquiler 3 días de feria',type:'multi',items:avg('sop')}]},
 {id:'conf',n:'Videoconferencia',img:'av-51',groups:[{t:'Cámaras · alquiler 3 días de feria',type:'multi',items:avg('conf')}]},
 {id:'imp',n:'Impresoras',img:'av-54',groups:[{t:'Impresoras · alquiler 3 días de feria',type:'multi',items:avg('imp')}]},
 {id:'var',n:'Conexión y accesorios',img:'av-58',groups:[{t:'Accesorios · alquiler 3 días de feria',type:'multi',items:avg('var')}]}]}
];
