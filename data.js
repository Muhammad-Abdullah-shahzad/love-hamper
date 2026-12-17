/* real products from lovehampersboutique.co.uk: [image, name, price, slug] */
window.P = [
  [
    ['1aafce_0670bec5af1845c8a14f570a4ea2b99c~mv2.png','Heart of Gold, 50 Eternal Roses',65,'heart-of-gold-scented-eternal-50-rose-bouquet'],
    ['1aafce_fb910695c4044c4caa8b9e32f4473ba3~mv2.png','Pretty in Pink, 50 Eternal Roses',65,'pretty-in-pink-50-scented-eternal-rose-bouquet'],
    ['1aafce_3d74c1bebe014c078325940f1e918906~mv2.png','Ruby Red, 50 Eternal Roses',65,'ruby-red-scented-50-eternal-rose-bouquet'],
    ['1aafce_f4d28381b0424ad48d96e0932673cb07~mv2.png','Baby Blue Eternal Roses',41,'baby-blue-scented-eternal-rose-bouquet'],
    ['1aafce_e7068b8313d44b7d976378078150e472~mv2.png','Pretty in Pink Chocolate Bouquet',41,'pretty-in-pink-chocolate-bouquet'],
    ['1aafce_edc97b79e0b34a4aa5774772ee6a4b17~mv2.jpeg','Heart of Gold Ferrero Bouquet',35,'pink-rose-fererro-rocher-chocolate-bouquet'],
    ['1aafce_a8e363c955d349a4b2f510509b56b1f7~mv2.png','Pure Royalty Chocolate Bouquet',35,'pure-royalty-chocolate-bouquet'],
    ['1aafce_a46ed7ae61bc4964916fb14eccdca880~mv2.jpg','Coconut Cuddles Raffaello Bouquet',35,'raffaelo-chocolate-bouquet']
  ],[
    ['1aafce_111b4af5c3c74dbb848ff321a4f56c9b~mv2.png','The Enchanted Pumpkin',45,'the-enchanted-pumpkin'],
    ['1aafce_b76718c77d8c4986907581fe9ee5c0af~mv2.png','Cosy Autumn Trio',25,'cosy-autumn-trio-candle-set'],
    ['1aafce_086838778d7348c9a56365bd36dd622b~mv2.png','French Toast Candle',30,'french-toast-candle'],
    ['1aafce_7d510cdb6e0b4591a1dcb7e5c49afc6c~mv2.png','Sticky Cinnamon Bun Candle',30,'sticky-cinnamon-bun-candle'],
    ['1aafce_0e87d31a20064a0ca670b9797ef6a363~mv2.png','Pumpkin Spice & Everything Nice',30,'pumpkin-spice-everything-nice'],
    ['1aafce_4bbaf6cfb5af4a5cad5fc7c88652b8ba~mv2.png','Tired Mum Cosy Candle',30,'tired-mum-cosy-candle'],
    ['1aafce_bfba68a6d05e45e681b113639bc4f8b0f003.jpg','Dearest Gentle Reader Candle',35,'dearest-gentle-reader-highly-scented-candle'],
    ['1aafce_11d5740c11984c9cbaba3a004b00d09c~mv2.png','Christmas Cosy Scents Candle',16,'christmas-candles-cosy-scents-christmas-scents-cinnamon-scents-handmade-soy']
  ],[
    ['1aafce_2ac5b4a042c7477aa4e44d17773af3b3~mv2.png','Chocolate Bouquet, Teddy & Candle',56,'chocolate-bouquet-hamper-with-teddy-candle'],
    ['1aafce_fe9a31696d1749089cacf80ce9711211~mv2.jpg','Teddy, Heart Balloon & Chocolate',30,'candle-with-teddy-heart-balloon-chocolate-bar-hamper'],
    ['1aafce_896b9c384e604bcea42867002896f5b2~mv2.jpg','Candle & Large Teddy Hamper',25,'candle-large-teddy-hamper'],
    ['1aafce_aeb5846aac074a3f9078ee97358e77d6~mv2.png','Wax Melt Advent Calendar',20,'christmas-advent-calendar-wax-melt-advent-calender-advent-calendar-for-mum-ad']
  ]
];

window.CATS = ['Bouquets','Candles','Hampers'];
window.img = (id, w, h) => `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_80,enc_auto/p.jpg`;

/* extra gallery photos per product, from each product page on lovehampersboutique.co.uk */
window.GALLERY = {
  'heart-of-gold-scented-eternal-50-rose-bouquet':['1aafce_54be5bad1ddd49f6986b8a5f867aec87~mv2.jpeg','1aafce_6a870e837278473f894216c72f4dc991f000.jpg','1aafce_42b68d69423243feaddf86e1c3dee62c~mv2.png'],
  'pretty-in-pink-50-scented-eternal-rose-bouquet':['1aafce_c9b39361928b4d8faf743b8bfd9255bf~mv2.png','1aafce_fa5011a541c044b48e1e8a113f16191d~mv2.png','1aafce_09a1448978fb4465b27b1194ed45bd2f~mv2.jpeg'],
  'ruby-red-scented-50-eternal-rose-bouquet':['1aafce_5422664bb57c4ae29878111810730d1b~mv2.png','1aafce_9d360c4f3f56439cae7c774ef439d580~mv2.png','1aafce_70077edfbe2f4682be24b31f91823f49~mv2.png'],
  'baby-blue-scented-eternal-rose-bouquet':['1aafce_026f1897e6c940e388467782635f5fac~mv2.png','1aafce_f4ad2a6e34ef458e84b91c073c47165c~mv2.jpeg'],
  'pretty-in-pink-chocolate-bouquet':['1aafce_b37a333fa0c24dbbab74d3fd473e5913~mv2.png','1aafce_f3912813dbaa4fa8b9053e1efb52cc22~mv2.png'],
  'pink-rose-fererro-rocher-chocolate-bouquet':['1aafce_49354d1a20df48c283de78fcbac1805a~mv2.jpg','1aafce_86e79548c05a47cd8c27ad36578be177~mv2.jpg'],
  'pure-royalty-chocolate-bouquet':['1aafce_fdacd9750e044b27a5b4611faeab536b~mv2.jpg','1aafce_460ef95297ad428890aadd7de743132f~mv2.jpg','1aafce_4fe7faf93a8a4466b51e47b99898ef21~mv2.jpg'],
  'raffaelo-chocolate-bouquet':['1aafce_6e55e37bd5324121aa849dcd55d4e17d~mv2.jpg','1aafce_ea89741e74034d2b921c92cecc0aef12~mv2.jpg','1aafce_cfbead115aea455088ed5b0b56c2e4f2~mv2.jpg'],
  'the-enchanted-pumpkin':['1aafce_81ddb781a46c4ac5971afbbc536780f6~mv2.png'],
  'cosy-autumn-trio-candle-set':[],
  'french-toast-candle':['1aafce_fb7ef957657948e69457f57f92e84e7b~mv2.png'],
  'sticky-cinnamon-bun-candle':['1aafce_9336ced17aa947fdab69e60dd5d1c61c~mv2.png','1aafce_d59a3be5b6524673b2cac4de8c729117~mv2.png'],
  'pumpkin-spice-everything-nice':['1aafce_a7c1bf1c887b4272a5125d2ec82e106a~mv2.png'],
  'tired-mum-cosy-candle':['1aafce_8fe7cba614514ff7969535da0d29d93c~mv2.png'],
  'dearest-gentle-reader-highly-scented-candle':['1aafce_290c73945cc74bcdbe57e529ecd5e213~mv2.png','1aafce_57cef13077264640bd97bd88d3efb50c~mv2.png','1aafce_b5d3b44d365e4866b5c450a87deabcae~mv2.png'],
  'christmas-candles-cosy-scents-christmas-scents-cinnamon-scents-handmade-soy':['1aafce_9e0bf63649d74e4db0796633cf3b9ba1~mv2.png','1aafce_c96d3c3dabde4044b10e599ed9fad163~mv2.png','1aafce_1426200bcb774a0c8510f9dd7e530587~mv2.png'],
  'chocolate-bouquet-hamper-with-teddy-candle':['1aafce_79b83ca45d7c4e5bae858c0e421c23f8f003.jpg'],
  'candle-with-teddy-heart-balloon-chocolate-bar-hamper':['1aafce_18993c0eeaf54fbfadeb7aee2ce7e292~mv2.jpg','1aafce_c136567b61684bbbb9953c560ddf5549~mv2.jpg','1aafce_6874252b9ec246948d1b186e2d9bd373~mv2.jpg'],
  'candle-large-teddy-hamper':['1aafce_544b748729784cdbbc3135855cb54f08~mv2.jpg','1aafce_4f2606960fcd4d43b89312be83b91a55~mv2.jpg'],
  'christmas-advent-calendar-wax-melt-advent-calender-advent-calendar-for-mum-ad':['1aafce_bc1f08a49e5641e99d4e3440c594f1f7~mv2.png','1aafce_38555a7b0a314aee94e6f7e843e80bd4~mv2.png','1aafce_00357f8acebd48679a2bd81c57a57a82~mv2.png']
};

/* short descriptions, rewritten from the product pages on the current site */
const CHOC = 'Roses and chocolates arranged by hand, tied with a satin bow and finished with a charm and a personalised gift tag. Choose 20, 34 or 50 chocolates when you order.';
const ETERNAL = 'Scented eternal roses wrapped by hand. They need no water and keep their colour, so the bouquet lasts long after the day itself.';
const CANDLE = 'Hand-poured scented candle, made in small batches and packed ready to give.';
window.DESC = {
  'heart-of-gold-scented-eternal-50-rose-bouquet': ETERNAL,
  'pretty-in-pink-50-scented-eternal-rose-bouquet': ETERNAL,
  'ruby-red-scented-50-eternal-rose-bouquet': ETERNAL,
  'baby-blue-scented-eternal-rose-bouquet': ETERNAL,
  'pretty-in-pink-chocolate-bouquet': CHOC,
  'pink-rose-fererro-rocher-chocolate-bouquet': CHOC,
  'pure-royalty-chocolate-bouquet': CHOC,
  'raffaelo-chocolate-bouquet': CHOC,
  'the-enchanted-pumpkin': CANDLE, 'cosy-autumn-trio-candle-set': CANDLE, 'french-toast-candle': CANDLE,
  'sticky-cinnamon-bun-candle': CANDLE, 'pumpkin-spice-everything-nice': CANDLE, 'tired-mum-cosy-candle': CANDLE,
  'dearest-gentle-reader-highly-scented-candle': 'Hand-poured scented candle decorated with pink roses and a cupid. A romantic floral scent.',
  'christmas-candles-cosy-scents-christmas-scents-cinnamon-scents-handmade-soy': 'Festive soy candles in a minimalist jar, with scents such as Pear & Cranberry Tipple.',
  'chocolate-bouquet-hamper-with-teddy-candle': 'A chocolate bouquet boxed with a teddy and a scented candle. We get in touch after you order to confirm the candle scent.',
  'candle-with-teddy-heart-balloon-chocolate-bar-hamper': 'A candle, a teddy, a heart balloon and a chocolate bar, packed together as one gift.',
  'candle-large-teddy-hamper': 'A candle of your choice and a teddy bear in a gift bag, with a personalised message if you want one.',
  'christmas-advent-calendar-wax-melt-advent-calender-advent-calendar-for-mum-ad': 'Twenty-five doors, each hiding a Christmas-scented wax melt.'
};
/* products where the rose colour can be changed (stated on the current product pages) */
window.ROSE_COLOURS = ['pink-rose-fererro-rocher-chocolate-bouquet','pure-royalty-chocolate-bouquet','raffaelo-chocolate-bouquet','pretty-in-pink-chocolate-bouquet'];

window.findProduct = slug => { for(let k=0;k<P.length;k++){ const i=P[k].findIndex(p=>p[3]===slug); if(i>-1) return {k,i,p:P[k][i]}; } return null; };
