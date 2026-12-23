/* =====================================================================
   Hanbok Heritage Coloring · application
   designs.js → window.HERITAGE_DESIGNS · danbi-paint.js → window.DanbiPaint
   ===================================================================== */
(function () {
  'use strict';

  var DESIGNS = window.HERITAGE_DESIGNS || [];
  var W = 1200, H = 1600;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var LANGS = ['en', 'ko', 'ja', 'zh'];
  var HTML_LANG = { en: 'en', ko: 'ko', ja: 'ja', zh: 'zh-CN' };
  var LANG = 'en';

  var UI = {
    en: {
      docTitle: 'Hanbok Heritage Coloring — museum line art · Danbi Playground',
      kicker: 'Museum line art · free', h1: 'Colour the hanbok <em>the museums keep</em>',
      lede: 'Ten museum objects — royal robes, rank badges, a butterfly hairpin — redrawn as clean line art to colour in your browser. Every sheet shows the real artifact, its story, the five colours taken from its photograph, and the museum it comes from. Free, no sign-up, no ads.',
      free: 'Everything is free — no account, no ads',
      fAll: 'All 10 sheets', fRobe: 'Royal robes', fBadge: 'Rank badges', fOrnament: 'Ornaments & hats',
      colour: 'Colour →',
      srcTitle: 'Where these drawings come from',
      srcIntro: 'Each line drawing is a new work made by Danbi Lab after a museum photograph: the National Palace Museum of Korea (KOGL Type 1, attribution) and The Metropolitan Museum of Art Open Access (CC0 1.0). Museum photographs are shown for reference only, with their credits and links below.',
      srcNotice: 'Danbi Lab is not affiliated with, sponsored by or endorsed by the National Palace Museum of Korea or The Metropolitan Museum of Art. KOGL Type 1 material requires attribution (source · object no. · www.gogung.go.kr link); CC0 material needs none. The drawings may be printed and coloured for personal or classroom use.',
      allSheets: 'All sheets', prev: 'Previous sheet', next: 'Next sheet',
      hint: 'Tap a shape and the colour fills it.', loading: 'Unrolling the paper…',
      fill: 'Fill', brush: 'Brush', watercolour: 'Watercolour', crayon: 'Crayon', gold: 'Gold',
      eraser: 'Eraser', pick: 'Pick', move: 'Move', tools: 'Tools',
      fenceTitle: 'Stay inside the lines', fenceSub: 'Brush stops at the ink — no spills.',
      brushH: 'Brush', size: 'Size', softness: 'Softness',
      colours: 'Colours', themeArtifact: 'This object', themeObang: 'Obangsaek', mix: 'Mix your own',
      peek: 'Hold to peek', undo: 'Undo', redo: 'Redo', compare: 'Compare', reset: 'Start over',
      artH: 'The object in the museum', era: 'Period', museum: 'Museum', acc: 'Object no.',
      mat: 'Material', sizeL: 'Size', source: 'View at the museum ↗',
      keepH: 'Keep it', saveBtn: 'Save my colouring', saveSmall: 'PNG · 2400 × 3200',
      blankBtn: 'Blank line sheet', blankSmall: 'PNG · for printing', printBtn: 'Print A4 sheet', printSmall: 'browser print',
      keepNote: 'Your colouring never leaves this device. The picture is drawn in your browser.',
      toastSaved: 'Colouring saved as PNG', toastBlank: 'Blank sheet saved as PNG', toastEmpty: 'Add some colour first, then save it',
      toastReset: 'A fresh page', toastPrinted: 'Print window opened', toastPopup: 'Please allow pop-ups to print',
      toastLeak: 'That area runs into the page — tap inside a shape', toastOnLine: 'That is a line, not a space', toastPicked: 'Picked that colour',
      cmpTitle: 'Your colouring, beside the line drawing', close: 'Close',
      kogl: 'KOGL Type 1 · attribution', cc0: 'CC0 1.0 · open access',
      obangBlue: 'Blue', obangRed: 'Red', obangYellow: 'Yellow', obangWhite: 'White', obangBlack: 'Black',
      foot: 'Museum line art redrawn by Danbi Lab · no sign-up · no ads · anonymous visit counts only'
    },
    ko: {
      docTitle: '한복 고증 컬러링 — 박물관 유물 선화 · 단비 놀이터',
      kicker: '박물관 유물 선화 · 무료', h1: '박물관이 지킨 한복에 <em>색을 입히세요</em>',
      lede: '왕실 복식, 흉배, 나비 떨잠까지 — 박물관 유물 열 점을 매끈한 선화로 다시 그렸습니다. 도안마다 원본 유물과 이야기, 사진에서 뽑은 다섯 색, 소장처를 함께 볼 수 있어요. 브라우저에서 바로 칠하고 PNG·A4로 간직하세요. 무료, 가입 없음, 광고 없음.',
      free: '모두 무료 — 계정도, 광고도 없어요',
      fAll: '전체 10장', fRobe: '왕실 복식', fBadge: '흉배', fOrnament: '장신구·관모',
      colour: '색칠하기 →',
      srcTitle: '이 도안들은 어디서 왔을까',
      srcIntro: '도안은 모두 단비랩이 박물관 유물 사진을 참고해 새로 그린 선화입니다. 국립고궁박물관(공공누리 제1유형, 출처표시)과 미국 메트로폴리탄 박물관 오픈 액세스(CC0 1.0) 유물을 바탕으로 했어요. 유물 사진은 참고용으로만 싣고, 출처와 원본 링크를 아래에 적었습니다.',
      srcNotice: '단비랩은 국립고궁박물관·메트로폴리탄 박물관과 제휴·후원 관계가 없으며, 박물관의 공식 자료가 아닙니다. 공공누리 제1유형 자료는 출처 표시(원문·유물번호·www.gogung.go.kr 링크)가 필요하고, CC0 자료는 의무가 없습니다. 도안은 개인·수업용으로 인쇄해 색칠할 수 있습니다.',
      allSheets: '도안 목록', prev: '이전 도안', next: '다음 도안',
      hint: '영역을 톡 누르면 그 자리에 색이 채워집니다.', loading: '종이를 펴는 중…',
      fill: '채우기', brush: '붓', watercolour: '수채', crayon: '크레용', gold: '금빛',
      eraser: '지우개', pick: '스포이드', move: '이동', tools: '도구',
      fenceTitle: '선 안쪽만 칠하기', fenceSub: '붓이 선 밖으로 새지 않아요.',
      brushH: '붓', size: '굵기', softness: '진하기',
      colours: '색', themeArtifact: '이 유물의 색', themeObang: '오방색', mix: '직접 조색',
      peek: '누르고 원본', undo: '되돌리기', redo: '다시하기', compare: '비교', reset: '처음부터',
      artH: '박물관 속 유물', era: '시대', museum: '소장처', acc: '유물번호',
      mat: '재질', sizeL: '크기', source: '박물관에서 보기 ↗',
      keepH: '간직하기', saveBtn: '내 색칠 저장', saveSmall: 'PNG · 2400 × 3200',
      blankBtn: '빈 선화 저장', blankSmall: 'PNG · 인쇄용', printBtn: 'A4로 인쇄', printSmall: '브라우저 인쇄',
      keepNote: '색칠한 그림은 이 기기 밖으로 나가지 않아요. 그림은 브라우저 안에서 그려집니다.',
      toastSaved: '색칠한 그림을 PNG로 저장했어요', toastBlank: '빈 선화를 PNG로 저장했어요', toastEmpty: '먼저 색을 칠한 뒤 저장해 주세요',
      toastReset: '새 종이를 폈어요', toastPrinted: '인쇄 창을 열었어요', toastPopup: '인쇄하려면 팝업을 허용해 주세요',
      toastLeak: '그 영역은 종이 끝까지 이어져요 — 도형 안쪽을 눌러 주세요', toastOnLine: '선 위예요, 공간이 아니에요', toastPicked: '그 색을 집었어요',
      cmpTitle: '내 색칠과 원래 선화', close: '닫기',
      kogl: '공공누리 제1유형 · 출처표시', cc0: 'CC0 1.0 · 자유 이용',
      obangBlue: '청', obangRed: '적', obangYellow: '황', obangWhite: '백', obangBlack: '흑',
      foot: '박물관 유물 선화 · 단비랩이 다시 그렸습니다 · 가입 없음 · 광고 없음 · 익명 방문 집계만'
    },
    ja: {
      docTitle: '韓服ヘリテージ塗り絵 — 博物館の遺物線画 · Danbi Playground',
      kicker: '博物館の遺物線画 · 無料', h1: '博物館が守る韓服に<em>色をさす</em>',
      lede: '王室の衣装、胸背、蝶の揺簪——博物館の遺物10点を、なめらかな線画に描き起こしました。各シートには元の遺物、物語、写真から採った5色、所蔵先を添えています。ブラウザですぐ塗り、PNGやA4で残せます。無料・登録不要・広告なし。',
      free: 'すべて無料 — アカウントも広告もありません',
      fAll: '全10枚', fRobe: '王室衣装', fBadge: '胸背', fOrnament: '装身具・冠帽',
      colour: '塗る →',
      srcTitle: 'この線画の出どころ',
      srcIntro: '線画はすべて、ダンビラボが博物館の遺物写真をもとに新しく描き起こしたものです。韓国・国立古宮博物館（공공누리 第1類型・出典表示）とニューヨーク・メトロポリタン美術館オープンアクセス（CC0 1.0）の遺物がもとになっています。博物館の写真は参考用で、出典とリンクを下に記しました。',
      srcNotice: 'ダンビラボは国立古宮博物館・メトロポリタン美術館とは提携・後援関係になく、公式資料ではありません。공공누리 第1類型は出典表示（原文・遺物番号・www.gogung.go.kr リンク）が必要で、CC0 は義務ありません。個人・教室で印刷して塗ることができます。',
      allSheets: 'シート一覧', prev: '前のシート', next: '次のシート',
      hint: '形をタップすると色が入ります。', loading: '紙を広げています…',
      fill: '塗りつぶし', brush: '筆', watercolour: '水彩', crayon: 'クレヨン', gold: '金',
      eraser: '消しゴム', pick: 'スポイト', move: '移動', tools: '道具',
      fenceTitle: '線の内側だけに塗る', fenceSub: '筆が線からはみ出しません。',
      brushH: '筆', size: '太さ', softness: '濃さ',
      colours: '色', themeArtifact: 'この遺物の色', themeObang: '五方色', mix: '自分で混ぜる',
      peek: '押して原本', undo: '元に戻す', redo: 'やり直す', compare: '比較', reset: '最初から',
      artH: '博物館の遺物', era: '時代', museum: '所蔵', acc: '遺物番号',
      mat: '素材', sizeL: '大きさ', source: '博物館で見る ↗',
      keepH: '残す', saveBtn: '塗った絵を保存', saveSmall: 'PNG · 2400 × 3200',
      blankBtn: '白い線画を保存', blankSmall: 'PNG · 印刷用', printBtn: 'A4で印刷', printSmall: 'ブラウザ印刷',
      keepNote: '塗った絵がこの端末から出ることはありません。絵はブラウザの中で描かれます。',
      toastSaved: '塗った絵をPNGで保存しました', toastBlank: '白い線画をPNGで保存しました', toastEmpty: '先に色を塗ってから保存してください',
      toastReset: '新しい紙を広げました', toastPrinted: '印刷ウィンドウを開きました', toastPopup: '印刷するにはポップアップを許可してください',
      toastLeak: 'その場所は紙の端までつながっています — 形の内側をタップしてください', toastOnLine: 'そこは線の上で、余白ではありません', toastPicked: 'その色を選びました',
      cmpTitle: 'あなたの塗り絵と元の線画', close: '閉じる',
      kogl: '공공누리 第1類型 · 出典表示', cc0: 'CC0 1.0 · オープンアクセス',
      obangBlue: '青', obangRed: '赤', obangYellow: '黄', obangWhite: '白', obangBlack: '黒',
      foot: '博物館の遺物線画 · ダンビラボが描き起こし · 登録不要 · 広告なし · 匿名の訪問集計のみ'
    },
    zh: {
      docTitle: '韩服文物上色 — 博物馆线稿 · Danbi Playground',
      kicker: '博物馆文物线稿 · 免费', h1: '为博物馆珍藏的<em>韩服上色</em>',
      lede: '王室礼服、品阶胸补、蝴蝶摇簪——把十件博物馆文物重绘成干净流畅的线稿。每张都能看到原件、它的故事、从照片里取出的五种颜色和收藏机构。随手在浏览器里上色，保存PNG或打印A4。免费、无需注册、没有广告。',
      free: '全部免费 — 无需账号，没有广告',
      fAll: '全部 10 张', fRobe: '王室服饰', fBadge: '胸补', fOrnament: '饰品・冠帽',
      colour: '上色 →',
      srcTitle: '这些线稿从哪里来',
      srcIntro: '每张线稿都是丹比实验室参照博物馆文物照片重新绘制的作品，素材来自韩国国立故宫博物馆（공공누리 第1类型，须注明出处）和纽约大都会艺术博物馆开放获取（CC0 1.0）。博物馆照片仅作参考，出处与原链接列于下方。',
      srcNotice: '丹比实验室与国立故宫博物馆、大都会艺术博物馆无合作或赞助关系，本页不是博物馆官方资料。공공누리 第1类型须注明出处（原文、文物编号、www.gogung.go.kr 链接）；CC0 无此义务。线稿可打印并用于个人或课堂涂色。',
      allSheets: '线稿列表', prev: '上一张', next: '下一张',
      hint: '点一下区域，颜色就填进去了。', loading: '正在展开纸张…',
      fill: '填充', brush: '画笔', watercolour: '水彩', crayon: '蜡笔', gold: '金色',
      eraser: '橡皮', pick: '吸管', move: '移动', tools: '工具',
      fenceTitle: '只在线的内侧上色', fenceSub: '画笔不会溢出线条。',
      brushH: '画笔', size: '粗细', softness: '浓度',
      colours: '颜色', themeArtifact: '这件文物的颜色', themeObang: '五方色', mix: '自己调色',
      peek: '按住看原件', undo: '撤销', redo: '重做', compare: '对比', reset: '重新开始',
      artH: '博物馆里的文物', era: '年代', museum: '收藏', acc: '文物编号',
      mat: '材质', sizeL: '尺寸', source: '在博物馆查看 ↗',
      keepH: '保存下来', saveBtn: '保存我的上色', saveSmall: 'PNG · 2400 × 3200',
      blankBtn: '保存空白线稿', blankSmall: 'PNG · 打印用', printBtn: '打印 A4', printSmall: '浏览器打印',
      keepNote: '你的上色不会离开这台设备。图片在你的浏览器里绘制。',
      toastSaved: '上色图已保存为 PNG', toastBlank: '空白线稿已保存为 PNG', toastEmpty: '请先涂一些颜色再保存',
      toastReset: '换了一张新纸', toastPrinted: '已打开打印窗口', toastPopup: '请允许弹出窗口以便打印',
      toastLeak: '这块区域一直通到纸边——请点形状内部', toastOnLine: '那是线条，不是空白', toastPicked: '已取这个颜色',
      cmpTitle: '你的上色与原始线稿', close: '关闭',
      kogl: '공공누리 第1类型 · 注明出处', cc0: 'CC0 1.0 · 开放获取',
      obangBlue: '青', obangRed: '赤', obangYellow: '黄', obangWhite: '白', obangBlack: '黑',
      foot: '博物馆文物线稿 · 丹比实验室重绘 · 无需注册 · 无广告 · 仅匿名访问统计'
    }
  };

  function t(k) { return (UI[LANG] && UI[LANG][k]) || UI.en[k] || k; }

  var OBANG = [
    { hex: '#2C5F8A', key: 'obangBlue' },
    { hex: '#C0392B', key: 'obangRed' },
    { hex: '#E2B33C', key: 'obangYellow' },
    { hex: '#F6F1E4', key: 'obangWhite' },
    { hex: '#1F1F24', key: 'obangBlack' }
  ];

  var state = { lang: 'en', filter: 'all', cur: -1, theme: 'artifact', color: '#C41E24' };

  /* ------------------------------------------------------------- i18n */
  function applyI18n() {
    document.documentElement.lang = HTML_LANG[state.lang];
    document.title = t('docTitle');
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.textContent = t(k);
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      el.innerHTML = t(k);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    var lb = $$('.langs [data-lang]');
    for (var i = 0; i < lb.length; i++) lb[i].setAttribute('aria-pressed', String(lb[i].getAttribute('data-lang') === state.lang));
  }

  function readLang() {
    try { var v = localStorage.getItem('danbi-lang'); if (v && LANGS.indexOf(v) !== -1) return v; } catch (e) {}
    return 'en';
  }

  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    try { localStorage.setItem('danbi-lang', l); } catch (e) {}
    applyI18n();
    renderGallery();
    renderSources();
    if (state.cur >= 0) {
      renderArtifact(state.cur);
      var d = DESIGNS[state.cur];
      $('#dTitle').textContent = d.name[state.lang];
      $('#dSub').textContent = d.name.ko + ' · ' + d.museumShort[state.lang] + ' · ' + d.year[state.lang];
    }
    renderPalette();
  }

  /* ------------------------------------------------------------- gallery */
  function renderGallery() {
    var grid = $('#grid');
    if (!grid) return;
    var list = DESIGNS.filter(function (d) { return state.filter === 'all' || d.cat === state.filter; });
    grid.innerHTML = list.map(function (d) {
      var i = DESIGNS.indexOf(d);
      return '<button class="card" type="button" data-i="' + i + '">' +
        '<span class="thumb"><span class="no">' + d.no + '</span>' +
        '<span class="lic ' + d.license + '">' + (d.license === 'cc0' ? 'CC0' : 'KOGL 1') + '</span>' +
        '<img src="' + d.sheet + '" alt="' + d.name.en + ' — line drawing to colour" loading="lazy"></span>' +
        '<span class="cbody"><h3>' + d.name[state.lang] + '</h3>' +
        '<span class="ko">' + d.name.ko + '</span>' +
        '<span class="meta">' + d.museumShort[state.lang] + ' · ' + d.year[state.lang] + '</span>' +
        '<span class="go">' + t('colour') + '</span></span></button>';
    }).join('');
  }

  function renderSources() {
    var ul = $('#sourcesList');
    if (!ul) return;
    ul.innerHTML = DESIGNS.map(function (d) {
      var credit = d.license === 'cc0'
        ? (d.creditEn || '')
        : (d.creditKo || '');
      return '<li><b>' + d.no + ' · ' + d.name[state.lang] + ' (' + d.name.ko + ')</b><br>' +
        credit + ' · <a href="' + d.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + d.sourceUrl + '</a></li>';
    }).join('');
  }

  /* ------------------------------------------------------------- studio */
  var engine = null;
  var peekImg = null;

  function renderArtifact(i) {
    var d = DESIGNS[i];
    var photo = $('#artPhoto');
    photo.src = d.image;
    photo.alt = d.name.en + ' — museum photograph';
    $('#artName').textContent = d.name[state.lang];
    $('#artSub').textContent = d.name.ko + ' · ' + d.museumShort[state.lang];
    var rows = [
      [t('era'), d.year[state.lang]],
      [t('museum'), d.museum[state.lang]],
      [t('acc'), d.accession],
      [t('mat'), d.material[state.lang]],
      [t('sizeL'), d.size[state.lang]]
    ];
    $('#artMeta').innerHTML = rows.map(function (r) { return '<li><b>' + r[0] + '</b> · ' + r[1] + '</li>'; }).join('');
    $('#artMeaning').textContent = d.meaning[state.lang];
    var lic = d.license === 'cc0' ? t('cc0') : t('kogl');
    var credit = d.license === 'cc0' ? (d.creditEn || '') : (d.creditKo || '');
    $('#artLicense').innerHTML = '<b>' + lic + '</b><br>' + credit +
      '<br><a href="' + d.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + t('source') + '</a>';
    $('#peekBtn').style.display = '';
    $('#refImg').src = d.image;
  }

  function renderPalette() {
    var d = state.cur >= 0 ? DESIGNS[state.cur] : null;
    var pal = state.theme === 'obang'
      ? OBANG.map(function (o) { return { hex: o.hex, en: t(o.key), ko: '' }; })
      : (d ? d.palette.map(function (p) { return { hex: p[0], en: state.lang === 'ko' ? p[2] : p[1], ko: p[2] }; })
           : []);
    var wrap = $('#palette');
    wrap.innerHTML = pal.map(function (p, k) {
      var on = (p.hex.toLowerCase() === String(state.color).toLowerCase()) ? ' on' : '';
      return '<button class="swatch' + on + '" type="button" data-hex="' + p.hex + '" title="' + p.en + '">' +
        '<i style="background:' + p.hex + '"></i><span>' + p.en + '</span></button>';
    }).join('');
    var tabs = $$('#themeTabs button');
    for (var i = 0; i < tabs.length; i++) tabs[i].setAttribute('aria-pressed', String(tabs[i].getAttribute('data-theme') === state.theme));
    if (d) $('#artHex') && ($('#artHex').textContent = '');
  }

  function setColor(hex) {
    state.color = hex;
    if (engine) engine.setBrush({ color: hex });
    $('#hexLabel').textContent = hex;
    try { $('#customColor').value = hex; } catch (e) {}
    renderPalette();
  }

  function setTool(tool) {
    if (!engine) return;
    engine.setBrush({ tool: tool });
    $$('#toolGrid .tool').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tool') === tool); });
    $('#toolName').textContent = t(tool === 'solid' ? 'brush' : tool === 'glitter' ? 'gold' : tool === 'eyedropper' ? 'pick' : tool === 'pan' ? 'move' : tool === 'watercolor' ? 'watercolour' : tool);
    $('#pad').classList.toggle('is-hand', tool === 'pan');
    $('#handBtn').classList.toggle('is-on', tool === 'pan');
    $('#handBtn').setAttribute('aria-pressed', String(tool === 'pan'));
  }

  function syncButtons() {
    if (!engine) return;
    $('#undoBtn').disabled = !engine.canUndo();
    $('#redoBtn').disabled = !engine.canRedo();
  }
  function syncZoom() {
    if (!engine || !engine.isReady()) { $('#zoomLevel').textContent = 'Fit'; return; }
    var r = engine.getZoomRatio();
    $('#zoomLevel').textContent = Math.abs(r - 1) < 0.03 ? 'Fit' : Math.round(r * 100) + '%';
  }

  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-in');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('is-in'); }, 2200);
  }

  function openStudio(i) {
    state.cur = i;
    var d = DESIGNS[i];
    $('#viewGallery').classList.remove('on');
    $('#viewStudio').classList.add('on');
    window.scrollTo(0, 0);
    $('#dNum').textContent = 'No. ' + d.no + ' / ' + DESIGNS.length;
    $('#dTitle').textContent = d.name[state.lang];
    $('#dSub').textContent = d.name.ko + ' · ' + d.museumShort[state.lang] + ' · ' + d.year[state.lang];
    $('#loading').hidden = false;
    $('#refImg').hidden = true;
    renderArtifact(i);
    state.theme = 'artifact';
    renderPalette();

    var img = new Image();
    img.onload = function () {
      if (!engine) {
        engine = window.DanbiPaint({
          canvas: $('#pad'), wrap: $('#stage'), boardColor: '#EDE4D4', paperColor: '#ffffff',
          maxUndo: 30,
          onHistory: syncButtons,
          onActionChange: function () { syncButtons(); },
          onFill: function (res) {
            syncButtons();
            if (res && res.leak) toast(t('toastLeak'));
            else if (res && res.onLine) toast(t('toastOnLine'));
          },
          onPick: function (hex) { if (hex) { setColor(hex); setTool('solid'); toast(t('toastPicked')); } },
          onZoom: function () { syncZoom(); }
        });
        window.__heritageEngine = engine;
        setTool('fill');
        setColor(state.color);
      }
      engine.loadLine(img);
      engine.resetHistory();
      engine.setBrush({ color: state.color, tool: 'fill', size: 28, opacity: 1, fence: true });
      setTool('fill');
      $('#loading').hidden = true;
      syncButtons();
      syncZoom();
    };
    img.src = d.sheet;
    $('#prevBtn').disabled = i === 0;
    $('#nextBtn').disabled = i === DESIGNS.length - 1;
  }

  function closeStudio() {
    $('#viewStudio').classList.remove('on');
    $('#viewGallery').classList.add('on');
    window.scrollTo(0, 0);
  }

  /* -------------------------------------------------------------- export */
  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  function saveColouring() {
    if (!engine || !engine.isReady()) return;
    if (!engine.hasPaint()) { toast(t('toastEmpty')); return; }
    var d = DESIGNS[state.cur];
    var cv = engine.exportArt(2, { paper: '#ffffff' });
    cv.toBlob(function (b) {
      download(b, 'danbi-heritage-' + d.no + '-' + d.id + '.png');
      toast(t('toastSaved'));
    }, 'image/png');
  }

  function saveBlank() {
    var d = DESIGNS[state.cur];
    var img = new Image();
    img.onload = function () {
      var cv = document.createElement('canvas');
      cv.width = 2400; cv.height = 3200;
      var c = cv.getContext('2d');
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 2400, 3200);
      c.imageSmoothingQuality = 'high';
      c.drawImage(img, 0, 0, 2400, 3200);
      cv.toBlob(function (b) {
        download(b, 'danbi-heritage-' + d.no + '-' + d.id + '-blank.png');
        toast(t('toastBlank'));
      }, 'image/png');
    };
    img.src = d.sheet;
  }

  function printSheet() {
    var d = DESIGNS[state.cur];
    var base = location.href.replace(/index\.html(\?.*)?$/, '').replace(/[?#].*$/, '');
    if (base.slice(-1) !== '/') base += '/';
    var w = window.open('', '_blank');
    if (!w) { toast(t('toastPopup')); return; }
    var title = d.name[state.lang] + ' · ' + d.name.ko;
    w.document.write('<!doctype html><html lang="' + HTML_LANG[state.lang] + '"><head><meta charset="utf-8"><title>' + title + '</title>' +
      '<style>@page{size:A4;margin:10mm}html,body{margin:0;padding:0;background:#fff}' +
      'img{width:100%;height:auto;display:block}.cap{display:flex;justify-content:space-between;gap:10px;font:600 11px/1.4 sans-serif;color:#555;padding:6px 2px 0}' +
      '.credit{color:#888;font-size:9px}</style></head><body>' +
      '<img src="' + base + d.sheet + '" alt="">' +
      '<div class="cap"><span>Danbi Lab · Hanbok Heritage Coloring · No. ' + d.no + ' ' + title + '</span><span>' + (d.license === 'cc0' ? 'CC0 1.0' : 'KOGL Type 1') + '</span></div>' +
      '<div class="credit">' + (d.license === 'cc0' ? (d.creditEn || '') : (d.creditKo || '')) + '</div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print();},350);};<\/script></body></html>');
    w.document.close();
    toast(t('toastPrinted'));
  }

  /* -------------------------------------------------------------- compare */
  function openCompare() {
    if (!engine || !engine.isReady()) return;
    var art = engine.exportArt(1);
    var lineC = engine.lineCanvas();
    var maxW = Math.min(640, window.innerWidth - 60);
    var ratio = art.height / art.width;
    var w = maxW, h = Math.round(w * ratio);
    var base = $('#cmpBase'); base.width = w; base.height = h;
    var bc = base.getContext('2d');
    bc.fillStyle = '#fff'; bc.fillRect(0, 0, w, h);
    if (lineC) bc.drawImage(lineC, 0, 0, w, h);
    var top = $('#cmpTopCanvas'); top.width = w; top.height = h;
    var tc = top.getContext('2d');
    tc.fillStyle = '#fff'; tc.fillRect(0, 0, w, h);
    tc.drawImage(art, 0, 0, w, h);
    setCompare(52);
    $('#compareModal').hidden = false;
  }
  function setCompare(p) {
    $('#cmpTop').style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)';
    $('#cmpHandle').style.left = p + '%';
  }

  /* -------------------------------------------------------------- wiring */
  function wire() {
    document.addEventListener('click', function (e) {
      var lb = e.target.closest ? e.target.closest('.langs [data-lang]') : null;
      if (lb) { setLang(lb.getAttribute('data-lang')); return; }
      var card = e.target.closest ? e.target.closest('.card') : null;
      if (card) { openStudio(parseInt(card.getAttribute('data-i'), 10)); return; }
      var f = e.target.closest ? e.target.closest('#filters [data-cat]') : null;
      if (f) { state.filter = f.getAttribute('data-cat'); $$('#filters .chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === f)); }); renderGallery(); return; }
      var sw = e.target.closest ? e.target.closest('.swatch') : null;
      if (sw) { setColor(sw.getAttribute('data-hex')); return; }
      var tb = e.target.closest ? e.target.closest('#themeTabs [data-theme]') : null;
      if (tb) { state.theme = tb.getAttribute('data-theme'); renderPalette(); return; }
      var tool = e.target.closest ? e.target.closest('#toolGrid .tool') : null;
      if (tool) { setTool(tool.getAttribute('data-tool')); return; }
      var z = e.target.closest ? e.target.closest('[data-zoom]') : null;
      if (z && engine) {
        var k = z.getAttribute('data-zoom');
        if (k === 'in') engine.zoomAt(1.35);
        else if (k === 'out') engine.zoomAt(1 / 1.35);
        else if (k === '100') engine.fit();
        else if (k === 'hand') setTool($('#handBtn').classList.contains('is-on') ? 'fill' : 'pan');
        return;
      }
      if (e.target.closest && e.target.closest('[data-close]')) { $('#compareModal').hidden = true; }
    });

    $('#backBtn').addEventListener('click', closeStudio);
    $('#prevBtn').addEventListener('click', function () { if (state.cur > 0) openStudio(state.cur - 1); });
    $('#nextBtn').addEventListener('click', function () { if (state.cur < DESIGNS.length - 1) openStudio(state.cur + 1); });

    $('#undoBtn').addEventListener('click', function () { if (engine) engine.undo(); });
    $('#redoBtn').addEventListener('click', function () { if (engine) engine.redo(); });
    $('#resetBtn').addEventListener('click', function () {
      if (engine && engine.isReady()) { engine.clear(); engine.resetHistory(); syncButtons(); toast(t('toastReset')); }
    });
    $('#compareBtn').addEventListener('click', openCompare);
    $('#cmpRange').addEventListener('input', function () { setCompare(Number(this.value)); });

    $('#fenceToggle').addEventListener('change', function () { if (engine) engine.setBrush({ fence: this.checked }); });
    $('#sizeRange').addEventListener('input', function () {
      if (engine) engine.setBrush({ size: Number(this.value) });
      $('#sizeName').textContent = this.value + ' px';
    });
    $('#opacityRange').addEventListener('input', function () { if (engine) engine.setBrush({ opacity: Number(this.value) / 100 }); });
    $('#customColor').addEventListener('input', function () { setColor(this.value); });

    var pk = $('#peekBtn');
    pk.addEventListener('pointerdown', function (e) { e.preventDefault(); if (state.cur >= 0) { $('#refImg').hidden = false; } });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      pk.addEventListener(ev, function () { $('#refImg').hidden = true; });
    });

    $('#saveBtn').addEventListener('click', saveColouring);
    $('#blankBtn').addEventListener('click', saveBlank);
    $('#printBtn').addEventListener('click', printSheet);

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('#compareModal').hidden) $('#compareModal').hidden = true;
        else if ($('#viewStudio').classList.contains('on')) closeStudio();
      }
      if ($('#viewStudio').classList.contains('on') && !e.target.matches('input')) {
        if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (e.shiftKey) engine && engine.redo(); else engine && engine.undo(); }
      }
    });

    window.addEventListener('storage', function (e) {
      if (e.key === 'danbi-lang' && e.newValue && LANGS.indexOf(e.newValue) !== -1) setLang(e.newValue);
    });
  }

  /* ----------------------------------------------------------- initiate */
  state.lang = readLang();
  wire();
  applyI18n();
  renderGallery();
  renderSources();
  renderPalette();
})();
