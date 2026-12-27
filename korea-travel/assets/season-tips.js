/* ==========================================================================
   당장 가볼까? · season-tips.js — 🍓 겨울·봄 시즌 팁 (12월~봄 딸기 체험 예약 전 확인 3가지)
   --------------------------------------------------------------------------
   · 첫 화면의 #seasonTips 자리(app.js renderHome → window.DanbiSeasonTips.render)
     와 체험농장 테마 본문(app.js themeHTML → window.DanbiSeasonTips.inline)에 들어갑니다.
   · 2026-12-27 아이디어 창고 카드 b20261227-12 에서 나온 내용을
     특정 농장 상호 없이 일반 확인 항목 3가지로 정리했습니다.
   · KR·EN·JP·CN 네 언어를 이 파일 안에 두어, 다른 데이터 파일을 고치지 않고 읽힙니다.
   · 개인정보·실명·연락처·농장 상호는 넣지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var REF_URL = 'https://directree.molroo.com/ko/news/2026-12-strawberry-picking-farms-yangpyeong-namyangju-guide';

  var TX = {
    ko: {
      kick: '🍓 겨울 · 봄 시즌 팁 · 12월~5월',
      title: '12월~봄 딸기 체험, 예약 전 확인 3가지',
      lead: '겨울·봄에 가는 딸기 체험은 농장마다 요금 기준도, 무료 나이도, 쉬는 날도 달라요. 예약 전화나 예약 화면을 열기 전에 이 세 가지만 먼저 확인하세요.',
      items: [
        {
          t: '요금 단위 — 무엇을 기준으로 받나요?',
          d: '1인 코스(설명 + 수확 + 시식·만들기) / 수확량 기준(g·팩) / 가족·아이 이용권 중 어떤 기준인지 확인하세요. 같은 네 명 가족도 1인 코스면 인원수만큼, 이용권이면 팀당 한 번이라 총액이 크게 달라집니다.',
          c: '1인 코스 · 수확량(g·팩) · 가족 이용권'
        },
        {
          t: '무료 연령 · 보호자 입장료 — 아이는 몇 살부터 돈을 내나요?',
          d: '24개월·36개월 미만 등 무료·할인 기준과, 어른(보호자) 입장료가 따로 있는지 확인하세요. 농장마다 기준이 달라 예약 전에 가장 많이 묻는 부분입니다.',
          c: '무료 나이 · 아이 할인 · 보호자 입장료'
        },
        {
          t: '휴무일 · 회차 · 지금 따는 양 — 언제 몇 시에 열고, 얼마나 딸 수 있나요?',
          d: '요일별 휴무와 예약 회차(시간대)를 확인하세요. 12~1월은 딸기가 더디 익어 따는 양이 적을 수 있어요. 안내 문구도 ‘양보다 체험 과정’(설명·수확·시식·만들기) 중심으로 미리 읽어 두면 마음이 가벼워집니다.',
          c: '휴무일 · 회차 · 12~1월은 양보다 과정'
        }
      ],
      chk: '확인',
      note: '요금과 운영일은 농장·시기마다 달라집니다. 이 카드는 특정 농장을 소개하는 글이 아니라 예약 전에 확인할 일반적인 항목만 정리했습니다. 예약 전에 전화 한 번 더 확인하세요.',
      ref: '참고: Directree (2026.12.12) · 12월 딸기 체험 요금·회차 비교',
      go: '🌾 체험농장 · 수확 테마 전체 보기 →'
    },
    en: {
      kick: '🍓 Winter–spring seasonal tip · Dec–May',
      title: 'Strawberry picking: 3 things to check before you book',
      lead: 'Winter and spring strawberry farms differ in what they charge by, how old a child must be to pay, and which days they close. Check these three before you call or open the booking page.',
      items: [
        {
          t: 'The pricing unit — what are you paying for?',
          d: 'Check whether the farm charges per person (a course: talk + picking + tasting or making), by weight or pack (grams · packs), or by a family or child ticket. For the same family of four, per-person courses charge for each guest while a ticket covers the team once — the total can differ a lot.',
          c: 'Per-person course · by weight (g·pack) · family ticket'
        },
        {
          t: 'Free age · guardian fee — from what age does a child pay?',
          d: 'Check the free or discounted age (under 24 or 36 months, for example) and whether adults or guardians pay a separate entry fee. Rules vary by farm, and this is the question farms hear most before booking.',
          c: 'Free age · child discount · guardian fee'
        },
        {
          t: 'Closed days · time slots · how much is ripe now',
          d: 'Check which weekday the farm closes and what time slots it runs. In December and January strawberries ripen slowly, so you may pick less than expected — read the farm’s note with “the process matters more than the amount” in mind (talk, picking, tasting, making).',
          c: 'Closed days · time slots · Dec–Jan: process over amount'
        }
      ],
      chk: 'Check',
      note: 'Fees and opening days vary by farm and season. This card is not a recommendation of any particular farm — it is a general checklist to confirm before you book. Call once more just before booking.',
      ref: 'Reference: Directree (Dec 12, 2026) · December strawberry-picking fees and time slots (in Korean)',
      go: '🌾 See the farm experience theme →'
    },
    ja: {
      kick: '🍓 冬・春の季節のヒント · 12月〜5月',
      title: 'いちご狩り、予約前に確認する3つのこと',
      lead: '冬から春のいちご体験は、料金の単位も、無料になる年齢も、休みの日も農園ごとに違います。電話や予約画面を開く前に、この3つだけ先に確かめましょう。',
      items: [
        {
          t: '料金の単位 — 何を基準に払う？',
          d: '1人コース（説明＋収穫＋試食・工作）、収穫量基準（g・パック）、家族・子ども券のどれなのかを確認。同じ4人家族でも、1人コースなら人数分、券ならグループに1回で、合計はずいぶん変わります。',
          c: '1人コース · 収穫量（g・パック） · 家族券'
        },
        {
          t: '無料の年齢・保護者の入場料 — 子どもは何歳から？',
          d: '24か月・36か月未満などの無料・割引の基準と、大人（保護者）の入場料が別にかかるかを確認しましょう。農園ごとに基準が違うので、予約前の問い合わせが一番多いところです。',
          c: '無料の年齢 · 子ども割引 · 保護者入場料'
        },
        {
          t: '休みの日・時間帯・今どれだけ採れるか',
          d: '曜日ごとの休みと予約の時間帯（回）を確認しましょう。12月〜1月はいちごの育ちがゆっくりで、採れる量が少ないことがあります。「量より体験の過程」（説明・収穫・試食・工作）を中心に案内文を先に読んでおくと安心です。',
          c: '休みの日 · 時間帯 · 12〜1月は量より過程'
        }
      ],
      chk: '確認',
      note: '料金や営業日は農園・時期によって変わります。このカードは特定の農園の紹介ではなく、予約前に確認する一般的な項目のまとめです。予約の前にもう一度電話で確認してください。',
      ref: '参考：Directree（2026.12.12）· 12月のいちご狩りの料金・時間帯の比較（韓国語）',
      go: '🌾 体験農場・収穫のテーマをすべて見る →'
    },
    zh: {
      kick: '🍓 冬·春季节提示 · 12月~5月',
      title: '12月到春天的草莓采摘，预约前先确认 3 件事',
      lead: '冬春去草莓体验农场，各家按什么收费、几岁以下免费、哪天休息都不一样。打电话或打开预约页面前，先确认这三件事。',
      items: [
        {
          t: '计费单位 —— 按什么收钱？',
          d: '确认是按 1 人套餐（讲解＋采摘＋品尝·制作）、按采摘重量（克·盒），还是按家庭·儿童票收费。同样是一家四口，按人收费就要付四份，按票则一队一份，总价差别很大。',
          c: '1 人套餐 · 采摘重量（克·盒） · 家庭票'
        },
        {
          t: '免费年龄 · 大人门票 —— 孩子几岁开始收费？',
          d: '确认 24 个月、36 个月以下等免费或优惠标准，以及大人（陪同者）是否另收门票。各家标准不同，这是预约前问得最多的问题。',
          c: '免费年龄 · 儿童优惠 · 陪同门票'
        },
        {
          t: '休息日 · 场次 · 现在能采多少',
          d: '确认每周哪天休息、预约有哪些时段。12 月到 1 月草莓长得慢，能采的量可能较少，提前读一读“重在过程，不重在数量”（讲解·采摘·品尝·制作）的说明会更安心。',
          c: '休息日 · 场次 · 12~1 月重在过程'
        }
      ],
      chk: '确认',
      note: '费用和营业日因农场、季节而异。本卡片不是推荐某家农场，而是整理预约前要确认的通用事项。预约前请再打一次电话确认。',
      ref: '参考：Directree（2026.12.12）· 12 月草莓采摘费用与时段比较（韩文）',
      go: '🌾 查看体验农场 · 收获主题 →'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }

  function itemHTML(it, i, chk) {
    return '<li class="stip-item">' +
      '<span class="stip-num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="stip-ib">' +
        '<h3>' + esc(it.t) + '</h3>' +
        '<p>' + esc(it.d) + '</p>' +
        '<p class="stip-check"><b>' + esc(chk) + '</b><span>' + esc(it.c) + '</span></p>' +
      '</div></li>';
  }

  function sectionHTML(lang, inline) {
    var t = T(lang);
    var hId = inline ? 'stpTi' : 'stpT';
    var inner =
      '<div class="stip-in">' +
        '<div class="stip-head">' +
          '<span class="stip-em" aria-hidden="true">🍓</span>' +
          '<div class="stip-ht">' +
            '<p class="stip-kick">' + esc(t.kick) + '</p>' +
            '<h2 id="' + hId + '">' + esc(t.title) + '</h2>' +
            '<p class="stip-lead">' + esc(t.lead) + '</p>' +
          '</div>' +
        '</div>' +
        '<ol class="stip-list">' +
          t.items.map(function (it, i) { return itemHTML(it, i, t.chk); }).join('') +
        '</ol>' +
        '<p class="stip-note">' + esc(t.note) +
          ' <a href="' + REF_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.ref) + ' ↗</a>' +
        '</p>' +
        (inline ? '' : '<p class="stip-go"><a href="#t-farm" data-open="theme:farm">' + esc(t.go) + '</a></p>') +
      '</div>';
    if (inline) {
      return '<section class="stip stip-inline" aria-label="' + esc(t.title) + '">' + inner + '</section>';
    }
    return '<section class="stip" id="season-tips" aria-labelledby="' + hId + '">' + inner + '</section>';
  }

  window.DanbiSeasonTips = {
    /* 첫 화면: #seasonTips 자리를 채웁니다 */
    render: function (lang) {
      var box = document.getElementById('seasonTips');
      if (!box) return;
      box.innerHTML = '<div class="stip-home">' + sectionHTML(lang, false) + '</div>';
    },
    /* 체험농장 테마 본문에 같은 카드를 넣습니다 */
    inline: function (lang) {
      return sectionHTML(lang, true);
    }
  };
})();
