/* Chinese labels for the twelve invented pages in models.js. words: id -> word shown. forms: other wordings a reader may type -> id. */
(function (root) {
  const T = {
    titles: ['自行车刹车吱吱响怎么修', '单车刹车噪音：几种维修办法', '自行车店：周末营业时间和维修', '自行车怎么选', '单车小史', '面包是怎么发起来的', '酸面包怎么做', '烤箱怎么清洁', '汽车刹车：什么时候更换刹车片', '门有噪音怎么修', '自行车自行车自行车', '单车大全：一页讲完'],
    words: { how: '怎么', fix: '修', squeak: '吱吱响', bike: '自行车', brake: '刹车', pad: '刹车片', clean: '清洁', bicycle: '单车', noise: '噪音', repair: '维修', rim: '轮圈', shop: '商店', open: '营业', hour: '时间', weekend: '周末', choose: '选', size: '尺寸', frame: '车架', price: '价格', history: '历史', wheel: '车轮', chain: '链条', museum: '博物馆', bread: '面包', rise: '发起来', yeast: '酵母', dough: '面团', oven: '烤箱', warm: '温度', sour: '酸', flour: '面粉', soda: '小苏打', vinegar: '醋', car: '汽车', change: '更换', door: '门', hinge: '合页', oil: '油' },
    stop: ['的', '了', '吗', '呢', '啊', '吧', '着', '和', '与', '是', '在', '我', '你', '很', '把', '有', '会'],
    forms: { '怎样': 'how', '如何': 'how', '修理': 'repair', '异响': 'noise', '响声': 'noise', '脚踏车': 'bicycle', '清洗': 'clean', '店': 'shop', '挑': 'choose', '价钱': 'price', '轮子': 'wheel', '换': 'change', '吱吱': 'squeak', '发酵': 'rise' }
  };
  if (typeof module === 'object' && module.exports) module.exports = T; else root.SEARCH_CORPUS_ZH = T;
})(typeof self !== 'undefined' ? self : this);
