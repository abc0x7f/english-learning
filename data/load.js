/**
 * EduRead - Data Loader
 * 
 * 本文件负责将各单元的数据文件加载到 window.APP_DATA 全局变量中。
 * 通过 document.write 动态注入 script 标签，兼容 file:// 协议。
 * 
 * QoderWork 添加新单元时：
 * 1. 创建对应的 JS 数据文件
 * 2. 在下方 REGISTRY 数组中添加条目
 */
(function () {

  /* ── Initialize Global Data Store ─────────────────────── */
  window.APP_DATA = {
    books: [],
    wordData: {},
    sentenceData: {},
    passageData: {},
    textbookData: {},
    discriminationData: {}
  };

  /* ── Book Registry (目录清单) ─────────────────────────── */
  APP_DATA.books = [
    {
      "id": "biz-en-1",
      "title": "商务学科英语",
      "units": [
        { "id": "unit-1", "title": "Unit 1 Globalization" },
        { "id": "unit-3", "title": "Unit 3 Crowdfunding" },
        { "id": "unit-8", "title": "Unit 8 Retailing" },
        { "id": "unit-10", "title": "Unit 10 Trade War" }
      ]
    }
  ];

  /* ── Unit Data Registry ──────────────────────────────── */
  /* 添加新单元时，在此数组中追加一条记录即可 */
  var REGISTRY = [
    { book: 'biz-en-1', unit: 'unit-1' },
    { book: 'biz-en-1', unit: 'unit-3' },
    { book: 'biz-en-1', unit: 'unit-8' },
    { book: 'biz-en-1', unit: 'unit-10' }
  ];

  /* ── Dynamic Script Injection ────────────────────────── */
  for (var i = 0; i < REGISTRY.length; i++) {
    var b = REGISTRY[i].book;
    var u = REGISTRY[i].unit;
    var k = b + '-' + u;
    var d = 'data/books/' + b + '/units/' + u + '/';

    /* 设置当前加载上下文 */
    document.write('<script>window.APP_DATA._k="' + k + '";<\/script>');

    /* 加载各类数据文件（每个文件内将数据赋值到 window.APP_DATA._t） */
    document.write('<script src="' + d + 'words.js"><\/script>');
    document.write('<script>window.APP_DATA.wordData[window.APP_DATA._k]=window.APP_DATA._t;window.APP_DATA._t=null;<\/script>');

    document.write('<script src="' + d + 'sentences.js"><\/script>');
    document.write('<script>window.APP_DATA.sentenceData[window.APP_DATA._k]=window.APP_DATA._t;window.APP_DATA._t=null;<\/script>');

    document.write('<script src="' + d + 'passages.js"><\/script>');
    document.write('<script>window.APP_DATA.passageData[window.APP_DATA._k]=window.APP_DATA._t;window.APP_DATA._t=null;<\/script>');

    document.write('<script src="' + d + 'textbooks.js"><\/script>');
    document.write('<script>window.APP_DATA.textbookData[window.APP_DATA._k]=window.APP_DATA._t;window.APP_DATA._t=null;<\/script>');

    document.write('<script src="' + d + 'discrimination.js"><\/script>');
    document.write('<script>window.APP_DATA.discriminationData[window.APP_DATA._k]=window.APP_DATA._t;window.APP_DATA._t=null;<\/script>');
  }

  /* 清理临时变量 */
  document.write('<script>delete window.APP_DATA._k;delete window.APP_DATA._t;<\/script>');

})();
