/* BrásDireto — dados de demonstração (tudo fictício) */

// Fotos: Unsplash (licença Unsplash). O navegador segue o redirect para images.unsplash.com.
export const img = (id, w = 800) => `https://unsplash.com/photos/${id}/download?w=${w}`;

export const CATEGORIES = [
  { slug: 'feminino', name: 'Feminino', icon: 'dress', color: '#c9a786', bg: '#f1ebe3' },
  { slug: 'masculino', name: 'Masculino', icon: 'tee', color: '#24292f', bg: '#eceef1' },
  { slug: 'jeans', name: 'Jeans', icon: 'pants', color: '#4a6aa5', bg: '#e6ebf4' },
  { slug: 'infantil', name: 'Infantil', icon: 'tee', color: '#e0a347', bg: '#fbf1de' },
  { slug: 'plus-size', name: 'Plus size', icon: 'dress', color: '#8a68b3', bg: '#efe9f5' },
  { slug: 'fitness', name: 'Fitness', icon: 'tee', color: '#b9607e', bg: '#f6e8ee' },
  { slug: 'moda-praia', name: 'Moda praia', icon: 'dress', color: '#3d8b84', bg: '#e3f0ee' },
  { slug: 'jaquetas', name: 'Jaquetas', icon: 'jacket', color: '#5b6b85', bg: '#eceef1' },
  { slug: 'acessorios', name: 'Acessórios', icon: 'bag', color: '#9a6b3f', bg: '#f3ece4' },
];

export const STORES = [
  { id: 'atelie-oriente', name: 'Ateliê Oriente', initials: 'AO', street: 'Rua Oriente', number: '612', segment: 'Feminino', min: 300, response: 'até 1 hora', rating: 4.8, sales: 3120, since: 2011, cover: 'mwa_nzFpnJw', palette: ['#f1ebe3', '#f5ece2', '#e8efe9'], about: 'Blusas, saias e vestidos com modelagem própria. Produção semanal, reposição toda segunda.' },
  { id: 'casa-lume', name: 'Casa Lume Moda', initials: 'CL', street: 'Rua Oriente', number: '488', segment: 'Feminino', min: 300, response: 'até 1 hora', rating: 4.9, sales: 5480, since: 2014, cover: 'uNnx31GSPxk', palette: ['#e8efe9', '#f1ebe3', '#eceef1'], about: 'Vestidos e peças em viscose e linho. Fabricação própria no Brás, etiqueta neutra para sua marca.' },
  { id: 'marcolina-jeans', name: 'Marcolina Jeans', initials: 'MJ', street: 'Rua Maria Marcolina', number: '310', segment: 'Jeans', min: 400, response: 'até 2 horas', rating: 4.7, sales: 4210, since: 2008, cover: 'm0bnY2nFo0A', palette: ['#e6ebf4', '#e3e8f1', '#e8edf5'], about: 'Lavanderia própria e mais de 40 lavagens. Calças, bermudas e jaquetas do 36 ao 54.' },
  { id: 'silva-teles', name: 'Silva Teles Basics', initials: 'ST', street: 'Rua Silva Teles', number: '1020', segment: 'Básicos', min: 250, response: 'até 30 min', rating: 4.8, sales: 6930, since: 2016, cover: 'wWCVJ4dTZpg', palette: ['#eceef1', '#e4e7eb', '#f2f3f5'], about: 'Camisetas em algodão penteado 30.1, fio penteado. Grade com 12 cores fixas o ano inteiro.' },
  { id: 'mundo-mini', name: 'Mundo Mini Kids', initials: 'MM', street: 'Rua Barão de Ladário', number: '734', segment: 'Infantil', min: 200, response: 'até 1 hora', rating: 4.9, sales: 2870, since: 2018, cover: '5juo633uIEc', palette: ['#fbf1de', '#e3f0ee', '#f6e8ee'], about: 'Moda bebê e infantil do RN ao 16. Malha 100% algodão, estampas exclusivas.' },
  { id: 'oriente-fit', name: 'Oriente Fit', initials: 'OF', street: 'Rua Oriente', number: '201', segment: 'Fitness', min: 300, response: 'até 1 hora', rating: 4.6, sales: 1990, since: 2019, cover: 'FeIxTBB1Iww', palette: ['#f6e8ee', '#eceef1', '#e3f0ee'], about: 'Suplex e poliamida com proteção UV. Conjuntos, leggings e tops com bojo removível.' },
  { id: 'bras-men', name: 'Brás Men Store', initials: 'BM', street: 'Rua Silva Teles', number: '455', segment: 'Masculino', min: 350, response: 'até 2 horas', rating: 4.7, sales: 2540, since: 2012, cover: 'hWdzH8YY8kk', palette: ['#eceef1', '#e6ebf4', '#f1ebe3'], about: 'Camisas, polos e moletons masculinos. Do P ao G3, com reforço nas costuras.' },
  { id: 'mare-praia', name: 'Maré Praia', initials: 'MP', street: 'Rua Tiers', number: '98', segment: 'Moda praia', min: 250, response: 'até 1 hora', rating: 4.8, sales: 1720, since: 2017, cover: 'OidZPIVI9l8', palette: ['#e3f0ee', '#fbf1de', '#e6ebf4'], about: 'Biquínis, maiôs e saídas de praia com tecido importado e forro duplo.' },
  { id: 'curvas-bras', name: 'Curvas Brás', initials: 'CB', street: 'Rua Miller', number: '560', segment: 'Plus size', min: 300, response: 'até 1 hora', rating: 4.9, sales: 2210, since: 2015, cover: '5fdhWc1Vm1s', palette: ['#efe9f5', '#f1ebe3', '#e6ebf4'], about: 'Moda plus size do 46 ao 60. Modelagem pensada para conforto e caimento.' },
  { id: 'bresser-acessorios', name: 'Bresser Acessórios', initials: 'BA', street: 'Rua Bresser', number: '1144', segment: 'Acessórios', min: 200, response: 'até 2 horas', rating: 4.6, sales: 1480, since: 2013, cover: 'EjHJsMrwHdQ', palette: ['#f3ece4', '#eceef1', '#fbf1de'], about: 'Bolsas, óculos, cintos e bijuterias. Novidades toda semana direto da fábrica.' },
];

const C = (name, hex) => ({ name, hex });

export const PRODUCTS = [
  { id: 'blusa-canelada', name: 'Blusa canelada manga curta', store: 'atelie-oriente', cats: ['feminino'], sub: 'Blusas', icon: 'tee', ref: 'AO-1104', fabric: 'Malha canelada 95% algodão', badge: 'Mais vendido', tiers: [[6, 24.90], [24, 22.90], [60, 20.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [80, 120, 96, 40], colors: [C('Off-white', '#efe7da'), C('Areia', '#c9a786'), C('Preto', '#1f2328'), C('Verde sálvia', '#7fa38b')], photos: ['YvWJOXHNJ94'], sold: 2360, desc: 'Blusa canelada de manga curta, gola redonda e caimento justo. Tecido com ótima elasticidade e que não desbota. Campeã de giro em vitrine.', length: 'Curta' },
  { id: 'vestido-midi-alcinha', name: 'Vestido midi alcinha em viscose', store: 'casa-lume', cats: ['feminino'], sub: 'Vestidos', icon: 'dress', ref: 'CL-2291', fabric: '100% viscose', tiers: [[6, 39.90], [24, 35.90], [60, 32.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [48, 62, 35, 12], colors: [C('Verde sálvia', '#7fa38b'), C('Bege', '#c9a786'), C('Preto', '#1f2328'), C('Azul', '#7193c9')], photos: ['WqzNZw_wR6M', 'VfyCpC2eC5Y'], sold: 4120, desc: 'Vestido de alcinha com caimento leve, ideal para vitrine de verão. Modelagem que veste do P ao GG, costura reforçada e etiqueta neutra para você revender com a sua marca.', length: 'Midi', ready: true },
  { id: 'calca-wide-leg', name: 'Calça jeans wide leg', store: 'marcolina-jeans', cats: ['jeans', 'feminino'], sub: 'Calças', icon: 'pants', ref: 'MJ-0870', fabric: 'Jeans 100% algodão', badge: 'Oferta do dia', offer: true, tiers: [[4, 59.90], [12, 54.90], [40, 49.90]], sizes: ['36', '38', '40', '42', '44', '46'], stock: [30, 54, 60, 48, 26, 14], colors: [C('Azul médio', '#4a6aa5'), C('Azul claro', '#8aa6d1'), C('Preto', '#1f2328')], photos: ['756B97YcEIY', '4VU2fDnVDfU'], sold: 3020, desc: 'Wide leg cintura alta, lavagem média estonada e barra a fio. Jeans encorpado sem elastano, tendência que não sai das vitrines.', length: 'Longa' },
  { id: 'camiseta-oversized', name: 'Camiseta oversized algodão', store: 'silva-teles', cats: ['masculino', 'feminino'], sub: 'Camisetas', icon: 'tee', ref: 'ST-0012', fabric: 'Algodão penteado 30.1', tiers: [[12, 19.90], [48, 17.50], [120, 15.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [300, 420, 380, 210], colors: [C('Preto', '#1f2328'), C('Off-white', '#efe7da'), C('Cinza mescla', '#a7adb6'), C('Marrom', '#7a5a43')], photos: ['sKGxVtKAGx0'], sold: 6930, desc: 'Camiseta modelagem oversized, ombro caído e gola canelada reforçada. Fio penteado 30.1, toque macio e baixa torção após lavagem.', length: 'Alongada' },
  { id: 'jaqueta-destroyed', name: 'Jaqueta jeans destroyed', store: 'marcolina-jeans', cats: ['jeans', 'jaquetas', 'feminino'], sub: 'Jaquetas', icon: 'jacket', ref: 'MJ-0455', fabric: 'Jeans 100% algodão', tiers: [[4, 89.90], [12, 79.90], [30, 74.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [22, 40, 36, 18], colors: [C('Azul médio', '#4a6aa5'), C('Azul claro', '#8aa6d1')], photos: ['c7Rty-qE79o', 'SFNQ3mUH0qY'], sold: 1340, desc: 'Jaqueta jeans com puídos feitos à mão, botões metálicos e bolsos frontais. Modelagem levemente ampla.', length: 'Curta' },
  { id: 'conjunto-fitness', name: 'Conjunto fitness top e legging', store: 'oriente-fit', cats: ['fitness', 'feminino'], sub: 'Conjuntos', icon: 'set', ref: 'OF-0320', fabric: 'Suplex poliamida com elastano', badge: 'Novidade', tiers: [[6, 44.90], [24, 39.90], [60, 36.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [60, 80, 70, 30], colors: [C('Preto', '#1f2328'), C('Rosa', '#b9607e'), C('Verde', '#3d8b84')], photos: ['BAlBUJb-SXQ', 'FeIxTBB1Iww'], sold: 1870, desc: 'Top com bojo removível e legging cintura alta sem transparência. Tecido com proteção UV 50+ e secagem rápida.', length: 'Longa' },
  { id: 'kit-body-infantil', name: 'Kit body infantil com 3 peças', store: 'mundo-mini', cats: ['infantil'], sub: 'Bebê', icon: 'body', ref: 'MM-0101', fabric: 'Suedine 100% algodão', unit: 'kit', tiers: [[6, 29.90], [24, 26.90], [60, 24.50]], sizes: ['RN', 'P', 'M', 'G'], stock: [40, 70, 66, 50], colors: [C('Tons neutros', '#efe7da'), C('Azul bebê', '#a9c3e0'), C('Rosa bebê', '#f2c6d2')], photos: ['fdPlZXc-ZwU', 'o1rq5GwVorY'], sold: 2210, desc: 'Kit com 3 bodies de manga curta, abertura com botões de pressão e estampas delicadas. Embalagem pronta para presente.', length: '—' },
  { id: 'camisa-social-slim', name: 'Camisa social slim', store: 'bras-men', cats: ['masculino'], sub: 'Camisas', icon: 'shirt', ref: 'BM-0730', fabric: 'Tricoline 100% algodão', tiers: [[6, 49.90], [24, 44.90], [60, 41.90]], sizes: ['P', 'M', 'G', 'GG', 'XG'], stock: [30, 48, 52, 30, 16], colors: [C('Branco', '#f5f5f4'), C('Azul claro', '#a9c3e0'), C('Preto', '#1f2328')], photos: ['6Hv2W9Q2Pw0', 'v4LQkXJPK0o'], sold: 1580, desc: 'Camisa social de tricoline com modelagem slim, colarinho estruturado e botões de madrepérola. Fácil de passar.', length: 'Padrão' },
  { id: 'saia-plissada', name: 'Saia midi plissada', store: 'atelie-oriente', cats: ['feminino'], sub: 'Saias', icon: 'skirt', ref: 'AO-0911', fabric: 'Crepe plissado', tiers: [[6, 34.90], [24, 31.90], [60, 29.90]], sizes: ['Único'], stock: [180], colors: [C('Caramelo', '#a88a5e'), C('Preto', '#1f2328'), C('Verde', '#3d6b55')], photos: ['rctpxLpXCjQ'], sold: 2880, desc: 'Saia midi plissada com cós de elástico embutido, veste do 36 ao 44. Plissado permanente que não abre na lavagem.', length: 'Midi' },
  { id: 'bermuda-jeans-masc', name: 'Bermuda jeans masculina', store: 'marcolina-jeans', cats: ['jeans', 'masculino'], sub: 'Bermudas', icon: 'shorts', ref: 'MJ-0610', fabric: 'Jeans com elastano', tiers: [[6, 44.90], [12, 39.90], [40, 36.90]], sizes: ['38', '40', '42', '44', '46', '48'], stock: [20, 44, 50, 40, 26, 12], colors: [C('Azul escuro', '#2f4a7a'), C('Azul médio', '#4a6aa5')], photos: ['4ISheUxuL-g', 'mY8t_jp_NbQ'], sold: 1960, desc: 'Bermuda jeans masculina com leve elastano, cinco bolsos e barra dobrada. Lavagem escura premium.', length: 'Joelho' },
  { id: 'biquini-cortininha', name: 'Biquíni cortininha forrado', store: 'mare-praia', cats: ['moda-praia', 'feminino'], sub: 'Biquínis', icon: 'bikini', ref: 'MP-0222', fabric: 'Poliamida com forro duplo', badge: 'Novidade', tiers: [[6, 32.90], [24, 29.90], [60, 26.90]], sizes: ['P', 'M', 'G'], stock: [60, 80, 50], colors: [C('Terracota', '#c0643f'), C('Preto', '#1f2328'), C('Verde água', '#3d8b84')], photos: ['OidZPIVI9l8', '8qd4OGzTEx8'], sold: 1410, desc: 'Biquíni cortininha com bojo removível e calcinha com regulagem lateral. Forro duplo, não fica transparente.', length: '—' },
  { id: 'vestido-plus', name: 'Vestido envelope plus size', store: 'curvas-bras', cats: ['plus-size', 'feminino'], sub: 'Vestidos', icon: 'dress', ref: 'CB-0510', fabric: 'Malha crepe', tiers: [[6, 54.90], [24, 49.90], [60, 46.90]], sizes: ['G1', 'G2', 'G3', 'G4'], stock: [40, 48, 36, 20], colors: [C('Roxo', '#7d4fa8'), C('Azul royal', '#2f4ab0'), C('Preto', '#1f2328')], photos: ['MihQs6tKsLY', 'kJArHUKBIOM'], sold: 1630, desc: 'Vestido envelope com amarração na cintura e decote transpassado. Malha crepe que não amassa e valoriza a silhueta.', length: 'Midi' },
  { id: 'moletom-basico', name: 'Moletom canguru flanelado', store: 'bras-men', cats: ['masculino'], sub: 'Moletons', icon: 'jacket', ref: 'BM-0901', fabric: 'Moletom 3 cabos flanelado', tiers: [[6, 64.90], [24, 58.90], [60, 54.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [40, 60, 60, 30], colors: [C('Cinza mescla', '#a7adb6'), C('Preto', '#1f2328'), C('Off-white', '#efe7da')], photos: ['a_KC8ocB650', '80aCUq3d5xU'], sold: 990, desc: 'Moletom canguru com capuz forrado, bolso frontal e punhos em ribana. Flanelado por dentro.', length: 'Padrão' },
  { id: 'bolsa-couro', name: 'Bolsa tiracolo couro sintético', store: 'bresser-acessorios', cats: ['acessorios'], sub: 'Bolsas', icon: 'bag', ref: 'BA-0340', fabric: 'Couro sintético PU', unit: 'peça', tiers: [[4, 49.90], [12, 44.90], [36, 39.90]], sizes: ['Único'], stock: [140], colors: [C('Caramelo', '#9a6b3f'), C('Preto', '#1f2328'), C('Off-white', '#efe7da')], photos: ['tcVH_BwHtrc', 'zxPo13geJ5U'], sold: 1120, desc: 'Bolsa tiracolo com alça regulável e removível, ferragens douradas e forro interno com bolso.', length: '—' },
  { id: 'macaquinho-linho', name: 'Macaquinho linho com botões', store: 'casa-lume', cats: ['feminino'], sub: 'Macacões', icon: 'dress', ref: 'CL-2310', fabric: 'Linho com viscose', tiers: [[6, 46.90], [24, 42.90], [60, 39.90]], sizes: ['P', 'M', 'G'], stock: [36, 44, 28], colors: [C('Off-white', '#efe7da'), C('Terracota', '#c0643f'), C('Verde sálvia', '#7fa38b')], photos: ['p2WLKciuJSQ'], sold: 1410, desc: 'Macaquinho de linho com botões frontais, bolsos laterais e faixa para amarrar. Fresquinho para o verão.', length: 'Curta' },
  { id: 'oculos-sol', name: 'Óculos de sol retrô UV400', store: 'bresser-acessorios', cats: ['acessorios'], sub: 'Óculos', icon: 'glasses', ref: 'BA-0122', fabric: 'Acetato com lente UV400', tiers: [[12, 14.90], [36, 12.90], [100, 10.90]], sizes: ['Único'], stock: [600], colors: [C('Tartaruga', '#7a5a43'), C('Preto', '#1f2328')], photos: ['llMiSJhJHBA', 'kv7ycUkl9-8'], sold: 3410, desc: 'Óculos retrô com proteção UV400 e acompanha saquinho. Acessório de alto giro para o caixa.', length: '—' },
  { id: 'polo-piquet', name: 'Camisa polo piquet', store: 'bras-men', cats: ['masculino'], sub: 'Polos', icon: 'shirt', ref: 'BM-0402', fabric: 'Piquet 100% algodão', badge: 'Mais vendido', tiers: [[6, 36.90], [24, 32.90], [60, 29.90]], sizes: ['P', 'M', 'G', 'GG', 'XG'], stock: [40, 70, 70, 40, 20], colors: [C('Bege', '#c9a786'), C('Branco', '#f5f5f4'), C('Marinho', '#25325a')], photos: ['0_dItGLwSgQ', 'hIPexC5pXxg'], sold: 2050, desc: 'Polo em piquet com gola e punho em ribana, três botões e fenda lateral. Não desbota.', length: 'Padrão' },
  { id: 'camiseta-infantil', name: 'Camiseta infantil estampada', store: 'mundo-mini', cats: ['infantil'], sub: 'Camisetas', icon: 'tee', ref: 'MM-0330', fabric: 'Meia malha 100% algodão', tiers: [[6, 16.90], [24, 14.90], [60, 13.50]], sizes: ['2', '4', '6', '8', '10'], stock: [60, 80, 80, 60, 40], colors: [C('Amarelo', '#e0a347'), C('Azul', '#7193c9'), C('Branco', '#f5f5f4')], photos: ['aSx8l0BdgJc', 'oJT1iXkpHJo'], sold: 1780, desc: 'Camiseta infantil com estampa em silk de alta durabilidade. Gola reforçada e costura dupla.', length: 'Padrão' },
  { id: 'kit-basicas', name: 'Kit 5 camisetas básicas', store: 'silva-teles', cats: ['masculino', 'feminino'], sub: 'Camisetas', icon: 'tee', ref: 'ST-0050', fabric: 'Algodão penteado 30.1', unit: 'kit', badge: 'Oferta do dia', offer: true, tiers: [[4, 69.90], [12, 62.90], [36, 57.90]], sizes: ['P', 'M', 'G', 'GG'], stock: [60, 90, 90, 40], colors: [C('Sortido', '#a7adb6'), C('Neutros', '#efe7da')], photos: ['wWCVJ4dTZpg'], sold: 1260, desc: 'Kit com 5 camisetas básicas gola redonda em cores sortidas. Embaladas individualmente.', length: 'Padrão' },
  { id: 'saida-praia', name: 'Saída de praia em tela', store: 'mare-praia', cats: ['moda-praia'], sub: 'Saídas', icon: 'dress', ref: 'MP-0410', fabric: 'Tela de viscose', offer: true, tiers: [[6, 38.90], [24, 34.90], [60, 31.90]], sizes: ['Único'], stock: [120], colors: [C('Off-white', '#efe7da'), C('Areia', '#c9a786')], photos: ['8qd4OGzTEx8'], sold: 760, desc: 'Saída de praia leve e semi-transparente, com amarração frontal. Tamanho único que veste do P ao GG.', length: 'Longa' },
];

export const DELIVERY = [
  { id: 'excursao', name: 'Na minha excursão', price: 0, desc: 'Entregamos no ônibus da sua excursão. Informe o nome do guia e a vaga.' },
  { id: 'transportadora', name: 'Transportadora', price: 89.90, desc: 'Entrega na sua loja em 3 a 7 dias úteis.' },
  { id: 'retirada', name: 'Retirar no Brás', price: 0, desc: 'Retire tudo junto no ponto BrásDireto, Rua Oriente, 300 · Brás.' },
];

export const EXCURSIONS = ['Excursão Uberlândia Moda', 'Excursão Goiânia Brás', 'Excursão BH Fashion', 'Excursão Campinas Express', 'Excursão Londrina Sul', 'Outra excursão'];

// Pedidos de exemplo para o painel da loja (Casa Lume)
export const SELLER_ORDERS = [
  { id: 10482, buyer: 'Boutique Flor de Lis', city: 'Uberlândia, MG', pcs: 24, value: 861.60, delivery: 'Excursão', status: 'novo', date: 'Hoje, 09:12', items: [['Vestido midi alcinha', 'Verde sálvia', 'P 6 · M 8 · G 6 · GG 4']] },
  { id: 10481, buyer: 'Moda Bella Store', city: 'Goiânia, GO', pcs: 12, value: 478.80, delivery: 'Transportadora', status: 'novo', date: 'Hoje, 08:40', items: [['Vestido midi alcinha', 'Preto', 'P 3 · M 4 · G 3 · GG 2']] },
  { id: 10479, buyer: 'Loja da Ju', city: 'Mogi das Cruzes, SP', pcs: 10, value: 399.00, delivery: 'Retirada', status: 'separando', date: 'Ontem, 17:05', items: [['Vestido midi alcinha', 'Bege', 'P 2 · M 4 · G 3 · GG 1']] },
  { id: 10475, buyer: 'Estilo Nosso', city: 'Feira de Santana, BA', pcs: 60, value: 1974.00, delivery: 'Excursão', status: 'separando', date: 'Ontem, 11:22', items: [['Vestido midi alcinha', 'Verde sálvia', 'P 15 · M 20 · G 15 · GG 10']] },
  { id: 10470, buyer: 'Vitrine Nova', city: 'Londrina, PR', pcs: 18, value: 718.20, delivery: 'Transportadora', status: 'enviado', date: '08/12', items: [['Macaquinho linho', 'Off-white', 'P 6 · M 6 · G 6']] },
  { id: 10466, buyer: 'Ateliê Maré', city: 'Recife, PE', pcs: 30, value: 1077.00, delivery: 'Transportadora', status: 'enviado', date: '07/12', items: [['Vestido midi alcinha', 'Azul', 'P 8 · M 10 · G 8 · GG 4']] },
  { id: 10460, buyer: 'Bella Moda Fit', city: 'Ribeirão Preto, SP', pcs: 24, value: 957.60, delivery: 'Excursão', status: 'enviado', date: '05/12', items: [['Vestido midi alcinha', 'Preto', 'P 6 · M 6 · G 6 · GG 6']] },
];

export const SELLER_TOP = [['Vestido midi alcinha', 412], ['Saia midi plissada', 288], ['Blusa canelada', 236], ['Macaquinho linho', 141]];

export const SALES_30D = [980, 1240, 1610, 1420, 890, 640, 1820, 2140, 1760, 1530, 1980, 1100, 720, 2210, 2480, 1940, 1700, 2320, 1260, 860, 2540, 2690, 2210, 1980, 2760, 1390, 940, 2870, 3120, 2460];

export const PAYOUTS = [
  { date: 'Sex, 19/12', value: 6140.00, status: 'Agendado', orders: 9 },
  { date: 'Sex, 12/12', value: 11820.40, status: 'Pago', orders: 22 },
  { date: 'Sex, 05/12', value: 9644.10, status: 'Pago', orders: 19 },
  { date: 'Sex, 28/11', value: 12310.90, status: 'Pago', orders: 25 },
];

export const CHATS = [
  { id: 'c1', name: 'Boutique Flor de Lis', city: 'Uberlândia, MG', unread: 2, msgs: [['them', 'Bom dia! O vestido midi verde ainda tem GG?'], ['me', 'Bom dia! Temos 12 peças no GG 😊'], ['them', 'Perfeito, vou fechar 4. Consegue mandar na excursão de quinta?']] },
  { id: 'c2', name: 'Moda Bella Store', city: 'Goiânia, GO', unread: 0, msgs: [['them', 'Vocês trabalham com etiqueta personalizada?'], ['me', 'Sim! A partir de 60 peças por modelo.']] },
  { id: 'c3', name: 'Loja da Ju', city: 'Mogi das Cruzes, SP', unread: 1, msgs: [['them', 'Passo pra retirar amanhã às 10h, ok?']] },
];

/* ===== Calçados (novo departamento) ===== */
CATEGORIES.splice(8, 0, { slug: 'calcados', name: 'Calçados', icon: 'shoe', color: '#6b4f3a', bg: '#f2ece6' });
STORES.push({ id: 'passo-bresser', name: 'Passo Certo Calçados', initials: 'PC', street: 'Rua Bresser', number: '880', segment: 'Calçados', min: 400, response: 'até 1 hora', rating: 4.7, sales: 2630, since: 2009, cover: 'SQHcsZplFHI', palette: ['#f2ece6', '#eceef1', '#f3ece4'], about: 'Tênis, sandálias e chinelos com fábrica própria em Franca. Grade completa do 33 ao 44.' });
PRODUCTS.push(
  { id: 'tenis-casual-masc', name: 'Tênis casual couro sintético', store: 'passo-bresser', cats: ['calcados', 'masculino'], sub: 'Tênis', icon: 'shoe', ref: 'PC-1201', fabric: 'Couro sintético, solado de borracha', badge: 'Mais vendido', tiers: [[6, 79.90], [24, 72.90], [60, 67.90]], sizes: ['37', '38', '39', '40', '41', '42', '43', '44'], stock: [24, 40, 60, 72, 70, 52, 30, 14], colors: [C('Branco', '#f5f5f4'), C('Preto', '#1f2328')], photos: ['SQHcsZplFHI', 'oX5pCZd7ua8'], sold: 2140, desc: 'Tênis casual com palmilha acolchoada, costura lateral e solado antiderrapante. Caixa individual.', length: '—' },
  { id: 'tenis-plataforma-fem', name: 'Tênis plataforma feminino', store: 'passo-bresser', cats: ['calcados', 'feminino'], sub: 'Tênis', icon: 'shoe', ref: 'PC-1340', fabric: 'Couro sintético, solado tratorado', badge: 'Novidade', tiers: [[6, 74.90], [24, 68.90], [60, 63.90]], sizes: ['34', '35', '36', '37', '38', '39'], stock: [30, 48, 64, 60, 42, 20], colors: [C('Off-white', '#efe7da'), C('Preto', '#1f2328'), C('Rosa', '#f2c6d2')], photos: ['EgN1AQ37AuU', '5HtsNu7MoQQ'], sold: 1580, desc: 'Plataforma de 4 cm, leve e confortável. Cadarço de algodão e forro respirável.', length: '—' },
  { id: 'sandalia-rasteira', name: 'Sandália rasteira tiras', store: 'passo-bresser', cats: ['calcados', 'feminino'], sub: 'Sandálias', icon: 'sandal', ref: 'PC-0710', fabric: 'Tiras em couro sintético', tiers: [[12, 29.90], [36, 26.90], [96, 24.50]], sizes: ['33', '34', '35', '36', '37', '38', '39'], stock: [20, 40, 70, 90, 80, 50, 24], colors: [C('Caramelo', '#a88a5e'), C('Preto', '#1f2328'), C('Dourado', '#c8a24a')], photos: ['28d3E6aUE4Y', '9HzcOiNeSgA'], sold: 2760, desc: 'Rasteira com tiras cruzadas e fivela ajustável. Palmilha macia, ideal para o verão.', length: '—' },
  { id: 'chinelo-slide', name: 'Chinelo slide unissex', store: 'passo-bresser', cats: ['calcados', 'masculino', 'feminino'], sub: 'Chinelos', icon: 'sandal', ref: 'PC-0101', fabric: 'EVA injetado', tiers: [[12, 19.90], [36, 17.50], [120, 15.50]], sizes: ['33/34', '35/36', '37/38', '39/40', '41/42', '43/44'], stock: [60, 120, 140, 140, 110, 60], colors: [C('Preto', '#1f2328'), C('Areia', '#c9a786'), C('Verde', '#3d6b55')], photos: ['WzncgWs3RJ4', 'J66Ef_1JUM8'], sold: 3880, desc: 'Slide anatômico em EVA, não marca o pé e não escorrega. Giro rápido o ano todo.', length: '—' },
  { id: 'tenis-infantil', name: 'Tênis infantil velcro', store: 'mundo-mini', cats: ['calcados', 'infantil'], sub: 'Tênis', icon: 'shoe', ref: 'MM-0900', fabric: 'Lona e borracha', tiers: [[6, 39.90], [24, 35.90], [60, 32.90]], sizes: ['22', '24', '26', '28', '30', '32'], stock: [20, 36, 44, 44, 30, 18], colors: [C('Azul', '#7193c9'), C('Rosa', '#f2c6d2'), C('Branco', '#f5f5f4')], photos: ['24UV2VJnwT8', 'qx3chaqqhtQ'], sold: 1190, desc: 'Tênis infantil com fecho em velcro, biqueira reforçada e solado flexível.', length: '—' },
);

/* ===== Descontos (preço antigo) ===== */
const WAS = { 'calca-wide-leg': 69.90, 'kit-basicas': 79.90, 'saida-praia': 46.90, 'tenis-casual-masc': 94.90, 'bolsa-couro': 59.90, 'moletom-basico': 76.90, 'sandalia-rasteira': 34.90, 'vestido-plus': 62.90 };
for (const [id, v] of Object.entries(WAS)) { const p = PRODUCTS.find((x) => x.id === id); if (p) p.was = v; }

/* ===== Árvore do filtro: público → departamento → tipo ===== */
export const PUBLICS = [['feminino', 'Feminino'], ['masculino', 'Masculino'], ['infantil', 'Infantil'], ['plus-size', 'Plus size']];
export const DEPTS = [['roupas', 'Roupas'], ['jeans', 'Jeans'], ['fitness', 'Fitness'], ['moda-praia', 'Moda praia'], ['calcados', 'Calçados'], ['acessorios', 'Acessórios']];
const TAX = {
  'blusa-canelada': [['feminino'], 'roupas', 'Blusas'], 'vestido-midi-alcinha': [['feminino'], 'roupas', 'Vestidos'],
  'calca-wide-leg': [['feminino'], 'jeans', 'Calças'], 'camiseta-oversized': [['masculino', 'feminino'], 'roupas', 'Camisetas'],
  'jaqueta-destroyed': [['feminino'], 'jeans', 'Jaquetas'], 'conjunto-fitness': [['feminino'], 'fitness', 'Conjuntos'],
  'kit-body-infantil': [['infantil'], 'roupas', 'Bodies'], 'camisa-social-slim': [['masculino'], 'roupas', 'Camisas'],
  'saia-plissada': [['feminino'], 'roupas', 'Saias'], 'bermuda-jeans-masc': [['masculino'], 'jeans', 'Bermudas'],
  'biquini-cortininha': [['feminino'], 'moda-praia', 'Biquínis'], 'vestido-plus': [['plus-size', 'feminino'], 'roupas', 'Vestidos'],
  'moletom-basico': [['masculino'], 'roupas', 'Moletons'], 'bolsa-couro': [['feminino'], 'acessorios', 'Bolsas'],
  'macaquinho-linho': [['feminino'], 'roupas', 'Macacões'], 'oculos-sol': [['feminino', 'masculino'], 'acessorios', 'Óculos'],
  'polo-piquet': [['masculino'], 'roupas', 'Polos'], 'camiseta-infantil': [['infantil'], 'roupas', 'Camisetas'],
  'kit-basicas': [['masculino', 'feminino'], 'roupas', 'Camisetas'], 'saida-praia': [['feminino'], 'moda-praia', 'Saídas de praia'],
  'tenis-casual-masc': [['masculino'], 'calcados', 'Tênis'], 'tenis-plataforma-fem': [['feminino'], 'calcados', 'Tênis'],
  'sandalia-rasteira': [['feminino'], 'calcados', 'Sandálias'], 'chinelo-slide': [['masculino', 'feminino'], 'calcados', 'Chinelos'],
  'tenis-infantil': [['infantil'], 'calcados', 'Tênis'],
};
// Sistema de tamanho: cada grupo só aparece quando faz sentido
export const SIZE_SYS = {
  letras: { label: 'Tamanho', order: ['PP', 'P', 'M', 'G', 'GG', 'XG'] },
  plus: { label: 'Plus size', order: ['G1', 'G2', 'G3', 'G4'] },
  jeans: { label: 'Numeração (roupa)', order: ['34', '36', '38', '40', '42', '44', '46', '48', '50'] },
  calcados: { label: 'Numeração (calçado)', order: ['33', '33/34', '34', '35', '35/36', '36', '37', '37/38', '38', '39', '39/40', '40', '41', '41/42', '42', '43', '43/44', '44'] },
  'calcados-inf': { label: 'Numeração infantil (calçado)', order: ['18', '20', '22', '24', '26', '28', '30', '32', '33'] },
  infantil: { label: 'Tamanho infantil', order: ['RN', 'P', 'M', 'G', '1', '2', '3', '4', '6', '8', '10', '12', '14', '16'] },
  unico: { label: 'Tamanho', order: ['Único'] },
};
export function enrich(p) {
  const t = TAX[p.id];
  if (t && !p.pub) { p.pub = t[0]; p.dept = t[1]; p.type = t[2]; }
  if (!p.pub) { p.pub = p.cats.filter((c) => PUBLICS.some(([k]) => k === c)); if (!p.pub.length) p.pub = ['feminino']; }
  if (!p.dept) p.dept = p.cats.find((c) => DEPTS.some(([k]) => k === c)) || 'roupas';
  if (!p.type) p.type = p.sub;
  p.sizeSys = p.sys || (p.dept === 'calcados' ? (p.pub.includes('infantil') ? 'calcados-inf' : 'calcados')
    : p.sizes[0] === 'Único' ? 'unico'
    : p.pub.includes('infantil') ? 'infantil'
    : /^G\d/.test(p.sizes[0]) ? 'plus'
    : /^\d/.test(p.sizes[0]) ? 'jeans' : 'letras');
  return p;
}
PRODUCTS.forEach(enrich);

// Família de cor para o filtro (junta "Azul claro", "Azul médio"...)
export const COLOR_FAM = [
  ['Preto', '#1f2328', /preto/], ['Branco', '#f5f5f4', /branco|off-white|neutro/], ['Bege', '#c9a786', /bege|areia|caramelo|tartaruga/],
  ['Marrom', '#7a5a43', /marrom/], ['Azul', '#4a6aa5', /azul|marinho/], ['Verde', '#3d8b84', /verde/], ['Rosa', '#e7a3b8', /rosa/],
  ['Roxo', '#7d4fa8', /roxo/], ['Cinza', '#a7adb6', /cinza|sortido/], ['Amarelo', '#e0a347', /amarelo|dourado/], ['Terracota', '#c0643f', /terracota/],
];
export const famOf = (name) => (COLOR_FAM.find(([, , re]) => re.test(name.toLowerCase())) || ['Outras'])[0];
