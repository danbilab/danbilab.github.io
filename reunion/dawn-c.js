/* ============================================================
   마음의 새벽 · 새벽 2시 재회 연구소 — 확장 C
   내 마음 번역기 · 묻지 못한 질문 · 24시간 타이머 · 14일의 여정
   ============================================================ */
(function () {
  'use strict';
  const DW = window.DW = window.DW || {};
  const D = DW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const PAUSE_KEY = 'danbi.reunion.pause.v1';
  const JOURNEY_KEY = 'danbi.reunion.challenge.v1';

  /* ============================================================
     F9 · p12 내 마음 번역기
     ============================================================ */
  const FEELINGS = [
    {
      id: 'want', emoji: '💭', label: '보고 싶은데 연락하긴 싫어', tag: '그리움 + 자기보호',
      read: [
        '보고 싶은 마음과 연락하고 싶은 마음은 같은 게 아니에요. 당신은 그 사람이 그립지만, 그때의 관계로 돌아가고 싶지는 않은 거예요.',
        '그래서 손가락이 멈추는 거예요. 이건 자존심이 아니라, 스스로를 지키려는 감각이에요.',
        '그리움은 그냥 그리워해도 괜찮아요. 연락하지 않는 것과 잊는 것은 다른 일이니까요.'
      ],
      one: '그리움과 연락은 다른 마음이에요.',
      action: '오늘은 그리움을 그냥 그리워해 주세요. 연락은 내일의 내가 결정해도 돼요.'
    },
    {
      id: 'hate', emoji: '🌧️', label: '미워하면서도 기다리고 있어', tag: '상처 + 남은 사랑',
      read: [
        '미움과 기다림은 한 사람 안에 같이 있을 수 있어요. 미움은 상처받은 마음이 내는 소리이고, 기다림은 아직 사랑이 남아 있다는 신호예요.',
        '그래서 스스로가 이상하게 느껴질 수 있어요. 하지만 모순된 게 아니라, 마음이 두 겹인 것뿐이에요.',
        '미움을 먼저 지우려 하지 마세요. 그 아래에 있는 그리움을 먼저 안아주면, 미움은 조금씩 옅어져요.'
      ],
      one: '미움 아래에도 사랑이 남아 있을 수 있어요.',
      action: '"나는 아직 기다리고 있구나"를 인정해 보세요. 인정하는 순간, 기다림이 조금 가벼워져요.'
    },
    {
      id: 'forgot', emoji: '🌫️', label: '잊었다고 생각했는데 다시 생각나', tag: '기억의 서랍',
      read: [
        '잊었다는 건 기억이 사라지는 게 아니라, 잠시 서랍에 들어간 거예요. 어떤 노래, 어떤 냄새가 서랍을 열면 다시 꺼내지게 되죠.',
        '다시 생각났다고 해서 다시 사랑하는 건 아니에요. 그 사람과 함께한 시간이 당신의 일부라는 뜻이에요.',
        '기억은 지우는 게 아니라, 감정이 빠질 때까지 곁에 두는 거예요.'
      ],
      one: '기억은 지우는 게 아니라 곁에 두는 거예요.',
      action: '오늘 떠오른 장면 하나만 적어 보세요. 감정은 적어두면 조금씩 옅어져요.'
    },
    {
      id: 'curious', emoji: '🔍', label: '잘 지내는지 궁금해', tag: '애정의 잔상',
      read: [
        '궁금함은 애정의 잔상이에요. 미련일 수도 있고, 그냥 사람에 대한 예의일 수도 있어요.',
        '다만 궁금함을 확인하면, 대개 마음이 더 복잡해져요. 알고 싶은 것과 알아도 괜찮은 것은 다르니까요.',
        '그 사람이 잘 지내고 있다면 다행이고, 아니어도 당신이 해 줄 수 있는 건 없어요.'
      ],
      one: '궁금함은 애정이 남아 있다는 조용한 신호예요.',
      action: '궁금함은 "그 사람도 잘 살고 있겠지" 한 문장으로 접어두세요.'
    },
    {
      id: 'fault', emoji: '🪞', label: '내가 잘못해서 헤어진 것 같아', tag: '자책 + 진심',
      read: [
        '이별은 한 사람의 실수로 끝나지 않아요. 당신이 더 많이 아파한다는 건, 그만큼 진심이었다는 뜻이에요.',
        '자책은 "다음엔 다르게 하겠다"는 마음에서 나와요. 그 마음은 소중하지만, 스스로를 벌할 필요는 없어요.',
        '그때의 당신은 그때 할 수 있는 만큼 했어요. 지금의 눈으로 그때를 심판하지 마세요.'
      ],
      one: '그때의 당신은 그때 할 수 있는 만큼 했어요.',
      action: '"그때의 나는 그렇게밖에 못 했어. 그래도 충분히 애썼어." 한 번 말해 보세요.'
    },
    {
      id: 'unsure', emoji: '🌀', label: '다시 만나고 싶은 건지, 그냥 외로운 건지', tag: '외로움 + 그리움',
      read: [
        '외로움과 그리움은 몸에서 비슷하게 느껴져서, 스스로도 구분이 안 될 때가 많아요.',
        '다시 만나고 싶은 마음이라면 그 사람의 얼굴이 떠오르고, 외로움이라면 "누군가 있었으면"이라는 느낌이 먼저 와요.',
        '어느 쪽이든 지금 당신에게 필요한 건 그 사람이 아니라, 당신을 채워 주는 무언가일 수 있어요.'
      ],
      one: '외로움과 그리움은 닮아서, 헷갈려도 괜찮아요.',
      action: '오늘 하루, 그 사람 없이도 좋아하는 것 하나를 해보세요. 답은 조금 천천히 와도 돼요.'
    },
    {
      id: 'relief', emoji: '🌤️', label: '후련한데 왠지 죄책감이 들어', tag: '안도 + 미안함',
      read: [
        '후련함은 나쁜 게 아니에요. 그 관계가 당신을 얼마나 지치게 했는지 보여주는 신호예요.',
        '죄책감은 "좋은 사람이었다"는 기억과 "그래도 힘들었다"는 사실이 부딪히며 생겨요.',
        '두 마음은 함께 있어도 돼요. 미안함과 안도가 공존하는 게 이별의 자연스러운 모습이에요.'
      ],
      one: '후련함과 미안함은 함께 있어도 괜찮아요.',
      action: '죄책감을 탓하지 말고, "나는 그만큼 애썼구나"로 바꿔 읽어 보세요.'
    },
    {
      id: 'numb', emoji: '🌑', label: '아무 감정도 없어서 오히려 무서워', tag: '마음의 휴식',
      read: [
        '아무 감정이 없는 게 아니라, 마음이 잠시 전원을 꺼둔 거예요. 너무 오래 아파하면 몸이 스스로를 지키려고 감정을 쉬게 해요.',
        '무서운 건 괜찮아요. 무감각은 회복의 한 단계일 수 있어요. 다만 오래 지나면 작은 것부터 다시 느껴 보세요.',
        '지금은 감정을 억지로 꺼내지 않아도 돼요. 따뜻한 물 한 잔, 햇볕 10분. 그 정도면 충분해요.'
      ],
      one: '무감각은 마음이 잠시 쉬는 중이라는 신호일 수 있어요.',
      action: '오늘은 "괜찮다"고 말하지 않아도 돼요. 그냥 조용히 쉬어가세요.'
    }
  ];

  function feelCombine(list) {
    const tags = list.map(f => f.tag);
    let summary;
    if (list.length === 1) summary = `${list[0].one} 정답이 아니라, 나를 이해하기 위한 하나의 거울이에요.`;
    else {
      summary = '고른 마음들이 서로 다른 방향을 보고 있어요. 그래도 괜찮아요. 사람의 마음은 원래 한 방향이 아니에요. ' +
        (list.every(f => f.id !== 'numb') ? '여러 마음이 같이 있다는 건, 그만큼 당신이 깊이 사랑했다는 뜻이에요.' : '지금은 아무것도 느껴지지 않아도 괜찮아요. 마음은 쉬어갈 시간이 필요하니까요.');
    }
    return { tags, summary };
  }

  DW.F.feel = {
    build() {
      const p = D.mount('p12', '최대 3개까지 고를 수 있어요. 정답 대신 <b>다정한 해석</b>을 드려요.');
      const slot = $('.dw-form-card', p);
      const picked = [];
      slot.innerHTML = `<div class="card">
        <div class="sig-grid">
          ${FEELINGS.map(f => `<button class="sig" type="button" data-feel="${f.id}" style="min-height:58px"><em>${f.emoji}</em><span>${f.label}</span></button>`).join('')}
        </div>
        <button class="btn" data-go disabled style="margin-top:14px">내 마음 읽기<span aria-hidden="true">→</span></button>
        <p class="btn-hint" id="feelHint">지금 가장 가까운 마음을 골라 주세요</p>
      </div>`;
      const go = $('[data-go]', slot);
      $$('[data-feel]', slot).forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.feel;
        const i = picked.indexOf(id);
        if (i >= 0) { picked.splice(i, 1); b.classList.remove('sel'); }
        else {
          if (picked.length >= 3) { toast('3개까지 고를 수 있어요'); return; }
          picked.push(id); b.classList.add('sel');
        }
        Sound.tap();
        go.disabled = picked.length === 0;
        $('#feelHint', slot).textContent = picked.length ? `${picked.length}개의 마음을 골랐어요 · 천천히 읽어드릴게요` : '지금 가장 가까운 마음을 골라 주세요';
      }));

      go.addEventListener('click', () => {
        if (!picked.length) return;
        const list = FEELINGS.filter(f => picked.includes(f.id));
        const c = feelCombine(list);
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#6b4bb0">💬 내 마음 번역기</div>
            <p class="block-quote" style="text-align:left;margin:0 0 12px">${c.summary}</p>
            <div class="dw-tagrow">${list.map(f => `<span class="dw-tag lilac">${f.emoji} ${f.tag}</span>`).join('')}</div>

            ${list.map(f => `
              <div class="read-block" style="text-align:left">
                <h3><i>${f.emoji}</i>${f.label}</h3>
                ${f.read.map(t => `<p style="margin:0 0 9px;font-size:12px;line-height:1.8;color:#3f3648;letter-spacing:-.02em">${t}</p>`).join('')}
                <p class="block-quote" style="margin:10px 0 0;font-size:12.5px">${f.action}</p>
              </div>`).join('')}

            <div class="gold-time" style="text-align:left">
              <div class="ico">🪞</div>
              <div><h4>하나의 거울</h4><p>이 글은 정답이 아니라, 나를 이해하기 위한 하나의 거울이에요. 오늘의 마음은 내일 조금 달라져도 괜찮아요.</p></div>
            </div>

            <div class="warn"><span>🌙</span><div><b>그리워하는 마음까지 미워하지 마세요</b><br>좋았던 시간을 그리워하는 건, 당신이 그만큼 진심으로 사랑했다는 뜻이에요.</div></div>

            ${D.btns({ again: '↺ 다른 마음 읽기', share: '📤 마음 나누기', save: '🖼️ 카드 저장' })}
            <p class="disclaimer">마음은 원래 한 가지 감정으로 설명되지 않아요.<br>오늘의 당신을 있는 그대로 안아 주세요.</p>
          </div>`);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`💬 내 마음 번역기\n\n${list.map(f => '· ' + f.label).join('\n')}\n\n${list[0].one}\n\n— 마음의 새벽 · 단비랩`, '내 마음 번역', feelCanvas(list, c)),
          save: () => D.saveCard(feelCanvas(list, c), 'danbilab_mind_translate.png'),
          again: () => { picked.length = 0; $$('[data-feel]', slot).forEach(b => b.classList.remove('sel')); go.disabled = true; $('#feelHint', slot).textContent = '지금 가장 가까운 마음을 골라 주세요'; D.resetPanel(p); }
        });
      });

      D.presetFeel = function (id) {
        const form = $('.dw-form', p);
        if (form.hidden) D.resetPanel(p);
        const el = $(`[data-feel="${id}"]`, p);
        if (el) { el.click(); try { el.scrollIntoView({ block: 'center' }); } catch (e) {} }
      };
    }
  };

  function feelCanvas(list, c) {
    return Promise.resolve(D.card({
      title: '내 마음 번역기', sub: list.map(f => f.label).join(' · '),
      blocks: [
        { type: 'tags', title: '지금 내 마음', items: list.map(f => f.tag) },
        { type: 'box', title: '이 마음은', text: c.summary, h: 240, maxLines: 5 },
        { type: 'list', title: list.length === 1 ? '조금 더 들여다보면' : '하나씩 읽어보면', items: list.map(f => f.one) },
        { type: 'quote', title: '오늘의 다독임', text: list.length === 1 ? list[0].action : '여러 마음이 같이 있어도 괜찮아요. 그만큼 당신이 깊이 사랑했다는 뜻이에요.', size: 24, h: 190 }
      ],
      footer: '정답이 아니라 나를 이해하기 위한 거울 · 단비랩'
    }));
  }

  /* ============================================================
     F10 · p13 묻지 못한 질문
     ============================================================ */
  const QUESTIONS = [
    {
      id: 'changed', q: '왜 변했을까?', sub: '그 사람 마음이 달라진 이유',
      honest: '사람은 한 순간에 변하지 않아요. 바빠지고, 지치고, 말이 줄고, 그 사이에 서운함이 쌓여서 어느 날 달라 보이는 거예요. 그 변화의 이유를 당신이 다 알 수는 없어요.',
      untangle: '변한 사람의 이유를 당신이 다 짊어질 필요는 없어요. 관계는 두 사람이 함께 만든 거예요.',
      quote: '변하지 않는 건, 그때 당신이 진심이었다는 사실이에요.',
      action: '그 사람이 변한 이유 대신, 내가 지금 바라는 관계의 모습을 적어 보세요.'
    },
    {
      id: 'loved', q: '정말 사랑했을까?', sub: '그 마음이 진짜였는지',
      honest: '사랑했는지 아닌지는 그 사람만 알 수 있어요. 다만 그때의 다정함, 기다림, 웃음은 진짜였어요. 사랑은 나중에 끝났다고 해서 처음부터 거짓이 되지 않아요.',
      untangle: '확신이 없어서 불안한 거예요. 그 불안은 당신이 사랑을 가볍게 여기지 않는다는 증거예요.',
      quote: '사랑받았다는 사실은, 사랑이 끝났다고 사라지지 않아요.',
      action: '그 사람에게서 받았던 다정함 하나를 떠올려 보세요. 그건 진짜였어요.'
    },
    {
      id: 'remember', q: '지금 나를 기억할까?', sub: '그 사람의 하루 속에 내가 있을까',
      honest: '당신을 기억하는지는 알 수 없어요. 다만 함께한 시간은 그 사람의 하루에도 남아 있어요. 어떤 노래, 어떤 길에서 문득 떠오르는 방식으로요.',
      untangle: '기억은 확인할 수 없어서 더 궁금한 거예요. 궁금함을 없애려 애쓰기보다, 그 궁금함을 옆에 두고 살아도 괜찮아요.',
      quote: '당신이 기억되고 있는지보다, 당신이 무엇을 기억하고 싶은지가 더 중요해요.',
      action: '오늘 기억하고 싶은 장면 하나를 골라 적어 두세요.'
    },
    {
      id: 'fault', q: '내 탓이었을까?', sub: '자꾸 내 쪽만 떠올라요',
      honest: '이별에는 대개 두 사람의 몫이 있어요. 당신이 더 아파한다고 해서 당신의 잘못이 더 큰 건 아니에요.',
      untangle: '자책은 통제하고 싶은 마음에서 나와요. "내 탓이면 내가 고칠 수 있는데"라는 마음이에요.',
      quote: '그때의 당신은 그때 할 수 있는 만큼 했어요. 지금의 눈으로 그때를 심판하지 마세요.',
      action: '내가 잘한 것 3가지를 적어 보세요. 그때의 나에게 보내는 편지가 돼요.'
    },
    {
      id: 'other', q: '다른 사람이 생겼을까?', sub: '확인하고 싶은데 무서운 질문',
      honest: '알 수 없고, 알아도 당신에게 도움이 되지 않아요. 다만 확인하고 싶은 마음이 들 때는, 그 마음이 "나는 대체 뭐였지"라는 질문에서 오는 경우가 많아요.',
      untangle: '다른 사람이 있었다면, 그건 당신이 부족해서가 아니라 그 사람의 선택이에요.',
      quote: '누군가의 선택은 당신의 가치를 재는 자가 아니에요.',
      action: '확인하고 싶은 마음이 들면, 24시간 타이머를 눌러 보세요.'
    },
    {
      id: 'again', q: '나도 다시 사랑할 수 있을까?', sub: '그 사람이 아니라, 앞으로의 나',
      honest: '지금은 사랑이 두려울 수 있어요. 하지만 한 번의 이별이 당신의 사랑 능력을 없애지는 않아요.',
      untangle: '다시 사랑할 수 있을지 걱정하는 건, 앞으로의 관계를 소중히 여긴다는 뜻이에요.',
      quote: '당신은 잃은 사람이 아니라, 앞으로 만날 사람을 기다리는 사람이에요.',
      action: '다시 사랑하고 싶은 모습 3가지를 적어 보세요.'
    }
  ];

  DW.F.question = {
    build() {
      const p = D.mount('p13', '궁금한 질문 하나를 골라 보세요. 답은 천천히 같이 찾아요.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <div class="sig-grid">
          ${QUESTIONS.map(q => `<button class="sig" type="button" data-q="${q.id}" style="min-height:64px"><em>❔</em><span>${q.q}<small style="display:block;font-size:12px;color:var(--txt-mute);margin-top:2px">${q.sub}</small></span></button>`).join('')}
        </div>
        <p class="sig-note">답은 그 사람도 모를 수 있어요. 그래도 물어보는 것만으로 마음이 놓일 때가 있어요.</p>
      </div>`;
      $$('[data-q]', slot).forEach(b => b.addEventListener('click', () => {
        const q = QUESTIONS.find(x => x.id === b.dataset.q);
        $$('[data-q]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); Sound.tap();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#a9763f">💭 묻지 못한 질문</div>
            <h3 style="font-family:var(--serif);font-size:22px;line-height:1.4;margin:6px 0 16px;color:#1e1b26">${q.q}</h3>

            <div class="read-block" style="text-align:left">
              <h3><i>🔎</i>현실적인 관점</h3>
              <p style="margin:0 0 9px;font-size:12px;line-height:1.8;color:#3f3648">${q.honest}</p>
              <p style="margin:0;font-size:12px;line-height:1.8;color:var(--txt-dim)">${q.untangle}</p>
            </div>

            <p class="block-quote" style="margin-top:14px;text-align:left;font-size:14px">${q.quote}</p>

            <div class="gold-time" style="text-align:left">
              <div class="ico">🌿</div>
              <div><h4>오늘 해볼 수 있는 것</h4><p>${q.action}</p></div>
            </div>

            ${D.btns({ again: '↺ 다른 질문', share: '📤 문장 공유', save: '🖼️ 카드 저장' })}
            <p class="disclaimer">이 답은 그 사람의 마음이 아니라, 당신을 다독이기 위한 관점이에요.</p>
          </div>`);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`💭 ${q.q}\n\n${q.quote}\n\n— 마음의 새벽 · 단비랩`, '묻지 못한 질문', qCanvas(q)),
          save: () => D.saveCard(qCanvas(q), 'danbilab_unasked_question.png')
        });
      }));
    }
  };

  function qCanvas(q) {
    return Promise.resolve(D.card({
      title: '묻지 못한 질문', sub: q.q, chip: '지금 내 마음이 하는 질문',
      blocks: [
        { type: 'box', title: '현실적인 관점', text: q.honest, h: 230, maxLines: 5 },
        { type: 'box', title: '조금 다르게 보면', text: q.untangle, h: 190, bg: 'rgba(183,155,255,.1)', border: 'rgba(183,155,255,.28)', maxLines: 4 },
        { type: 'quote', title: '이 문장을 기억해요', text: q.quote, size: 27, h: 210 },
        { type: 'box', title: '오늘 해볼 수 있는 것', text: q.action, h: 150 }
      ],
      footer: '그 사람의 마음이 아니라, 나를 다독이는 관점 · 단비랩'
    }));
  }

  /* ============================================================
     F11 · p14 연락을 멈추는 24시간 타이머
     ============================================================ */
  const SELF_TALK = [
    '지금 보내면, 내일의 내가 대신 후회할지도 몰라요.',
    '이 마음은 진짜예요. 다만 지금은 보내는 것보다 품고 있는 게 나아요.',
    '그 사람이 답을 주지 않아도, 당신의 하루는 계속돼요.',
    '24시간 뒤에도 같은 마음이라면, 그때는 더 차분하게 말할 수 있어요.',
    '연락하고 싶은 마음은 사랑이에요. 그 마음을 스스로에게 먼저 써도 괜찮아요.',
    '오늘 밤의 결심은 아침에 다시 해도 늦지 않아요.'
  ];
  let pauseTimer = null;

  function pauseState() {
    const s = D.store.get(PAUSE_KEY, null);
    if (!s || !s.end) return null;
    const now = Date.now();
    return { ...s, left: Math.max(0, s.end - now), total: s.end - s.start, done: now >= s.end };
  }
  function fmtLeft(ms) {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  DW.F.timer = {
    build() {
      const p = D.mount('p14', '24시간은 벌칙이 아니에요. 시작한 시간은 이 기기에만 저장돼요.');
      render();

      function render() {
        const s = pauseState();
        if (!s) {
          const talk = SELF_TALK[new Date().getHours() % SELF_TALK.length];
          D.show(p, `
            <div class="card result-card dw-res">
              <div class="occ-wrap"><div class="occ-moon">⏳</div><div class="dw-big" style="font-size:56px">24:00:00</div><div class="occ-cap">나를 위해 멈추는 시간</div></div>
              <p class="dw-under">24시간을 채우면, 마음의 온도가 조금 달라져 있어요.<br>그때도 같은 마음이라면, 그때 다시 생각해요.</p>
              <p class="block-quote" style="margin-top:16px;text-align:left">“${talk}”</p>
              <div class="read-block" style="text-align:left">
                <h3><i>🌙</i>시작하기 전에</h3>
                <ul>
                  <li>연락하고 싶은 문장은 '보내지 못할 편지'에 먼저 적어 두세요.</li>
                  <li>24시간 동안 알림을 잠시 조용히 해두면 마음이 덜 흔들려요.</li>
                  <li>이 타이머는 이 기기 안에만 저장돼요. 앱을 닫아도 이어져요.</li>
                </ul>
              </div>
              <button class="btn" id="tmrStart" style="margin-top:16px">딱 24시간만 시작하기</button>
              <p class="disclaimer">24시간은 벌칙이 아니라, 당신을 위한 숨 고르기예요.</p>
            </div>`);
          $('#tmrStart', p).onclick = () => {
            const now = Date.now();
            D.store.set(PAUSE_KEY, { start: now, end: now + 86400000 });
            Sound.reveal(); render();
          };
          return;
        }

        if (s.done) {
          D.show(p, `
            <div class="card result-card dw-res">
              <div class="occ-wrap"><div class="occ-moon">🌕</div></div>
              <p class="block-quote" style="text-align:left;font-size:14px">24시간을 해냈어요.<br>그 사이 마음은 조금 달라졌나요?</p>
              <p class="dw-under">보내지 않은 것도 용기예요. 하루를 온전히 당신에게 쓴 것, 충분히 잘했어요.</p>
              <div class="read-block" style="text-align:left">
                <h3><i>🌿</i>지금 스스로에게</h3>
                <ul>
                  <li>아직 보내고 싶다면, 이제는 조금 더 차분하게 말할 수 있을 거예요.</li>
                  <li>보내지 않아도 괜찮다면, 오늘의 나를 위해 무언가 해주세요.</li>
                  <li>다시 시작하고 싶다면, 하루를 또 선물해도 돼요.</li>
                </ul>
              </div>
              <div class="btn-row" style="margin-top:14px">
                <button class="btn" id="tmrAgain">🌙 하루 더 멈추기</button>
                <button class="btn ghost" id="tmrCensor">🛑 선톡 검열</button>
              </div>
              <button class="btn ghost" id="tmrReset" style="margin-top:9px;font-size:12.5px">타이머 끝내기</button>
              <p class="disclaimer">조금 나아졌다면, 그걸로 충분해요.</p>
            </div>`);
          $('#tmrAgain', p).onclick = () => { const now = Date.now(); D.store.set(PAUSE_KEY, { start: now, end: now + 86400000 }); Sound.reveal(); render(); };
          $('#tmrCensor', p).onclick = () => switchTab(6);
          $('#tmrReset', p).onclick = () => { D.store.del(PAUSE_KEY); render(); };
          return;
        }

        const pct = clamp(Math.round((1 - s.left / s.total) * 100), 0, 100);
        D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#0f8f6b">⏳ 멈추는 중</div>
            <div class="occ-wrap"><div class="dw-big" id="tmrClock" style="font-size:60px;font-variant-numeric:tabular-nums">${fmtLeft(s.left)}</div><div class="occ-cap">남은 시간</div></div>
            <div class="meter gold"><i data-fill="${pct}"></i></div>
            <div class="meter-scale"><span>시작</span><span>${pct}% 지남</span><span>24시간</span></div>
            <p class="dw-under">여기까지 온 것만으로도 잘하고 있어요.<br>지금 이 순간의 마음을 믿지 않아도 괜찮아요.</p>
            <p class="block-quote" style="margin-top:14px;text-align:left">“${SELF_TALK[new Date().getHours() % SELF_TALK.length]}”</p>
            <div class="read-block" style="text-align:left">
              <h3><i>📵</i>지금 하면 좋은 것</h3>
              <ul>
                <li>휴대폰을 침대에서 조금 멀리 두기</li>
                <li>따뜻한 물 한 잔, 또는 샤워</li>
                <li>보내고 싶은 말은 편지에 적어두기</li>
              </ul>
            </div>
            <div class="btn-row" style="margin-top:14px">
              <button class="btn ghost" id="tmrLetter">💌 편지에 적기</button>
              <button class="btn ghost" id="tmrStop">타이머 그만두기</button>
            </div>
            <p class="disclaimer">남은 시간은 이 기기에서만 계산돼요.</p>
          </div>`);
        D.paintMeters(p);
        $('#tmrLetter', p).onclick = () => switchTab(9);
        let armed = false;
        $('#tmrStop', p).onclick = (e) => {
          if (!armed) { armed = true; e.target.textContent = '정말 그만둘까요? 한 번 더'; return; }
          D.store.del(PAUSE_KEY); render();
        };
        if (pauseTimer) clearInterval(pauseTimer);
        pauseTimer = setInterval(() => {
          const st = pauseState();
          if (!st || !p.classList.contains('on')) { clearInterval(pauseTimer); pauseTimer = null; return; }
          if (st.done) { clearInterval(pauseTimer); pauseTimer = null; render(); return; }
          const el = $('#tmrClock', p);
          if (el) el.textContent = fmtLeft(st.left);
        }, 1000);
      }
    }
  };

  /* ============================================================
     F12 · p15 상처 대신 추억으로 고이 보내주는 14일의 여정
     ============================================================ */
  const JOURNEY = [
    { d: 1, title: '함께해서 고마웠던 순간 하나 떠올리기', tag: '고마움', why: '지우는 게 아니라, 좋았던 장면 하나를 골라 고맙다고 말해주는 날이에요.', how: '그 사람과 있었던 장면 중, 아직도 마음이 따뜻해지는 하나를 떠올려 보세요. 굳이 말로 하지 않아도 돼요.' },
    { d: 2, title: '내가 가장 좋아하는 따뜻한 음료 음미하기', tag: '나', why: '오늘은 당신의 입맛을 먼저 챙겨 주세요. 관계보다 당신이 먼저예요.', how: '커피, 차, 따뜻한 물. 한 모금씩, 온도를 느끼며 마셔 보세요.' },
    { d: 3, title: "마음속 묵힌 말 '편지'에 털어놓고 보내기", tag: '비움', why: '보내지 못한 말은 마음에 오래 머물러요. 꺼내놓는 것만으로도 조금 가벼워져요.', how: "'보내지 못할 편지'에 적고, 밤하늘에 태워 보내세요. 저장되지 않아요." },
    { d: 4, title: '15분 햇볕 쬐며 아무 생각 없이 걷기', tag: '몸', why: '생각을 멈추는 가장 쉬운 방법은 몸을 움직이는 거예요.', how: '이어폰 없이, 15분만 걸어 보세요. 발바닥 닿는 느낌만 생각해도 충분해요.' },
    { d: 5, title: '가장 편안한 음악 들으며 침대에 누워 있기', tag: '쉼', why: '아무것도 하지 않는 시간도 회복이에요.', how: '좋아하는 노래 세 곡을 처음부터 끝까지 들어 보세요. 스킵 없이요.' },
    { d: 6, title: '예전에 내가 좋아했던 취미나 영화 꺼내보기', tag: '나', why: '그 사람을 만나기 전의 당신도, 충분히 좋은 사람이었어요.', how: '오래 미뤄둔 취미 하나, 보고 싶었던 영화 하나. 오늘 하나만 꺼내 보세요.' },
    { d: 7, title: '일주일을 버틴 나에게 "고생했어"', tag: '다독임', why: '일주일을 버틴 건 당연한 일이 아니에요. 스스로에게 먼저 말해 주세요.', how: '거울을 보거나, 노트에 "고생했어. 잘 버텼어." 한 줄을 적어 보세요.' },
    { d: 8, title: '그때의 나에게 짧은 편지 쓰기', tag: '그때의 나', why: '그때의 당신은 그때 할 수 있는 만큼 했어요. 그 마음을 안아 주는 날이에요.', how: '"그때 네가 할 수 있는 만큼 했어. 미안해하지 마."로 시작해 보세요.' },
    { d: 9, title: '함께 웃었던 장면 하나만 골라 기억하기', tag: '추억', why: '좋았던 기억은 지우지 않아도 돼요. 다만 아픈 기억과 함께 두지 않아도 돼요.', how: '웃었던 순간 하나를 골라, 사진이나 짧은 문장으로 남겨 두세요.' },
    { d: 10, title: '오늘 하루 나를 위한 작은 선물', tag: '나', why: '값이 아니라 마음이에요. 나를 챙기는 연습은 오래 갑니다.', how: '꽃 한 송이, 커피 한 잔, 좋아하는 과자. 작아도 괜찮아요.' },
    { d: 11, title: '그 사람의 행복을 조용히 빌어주기', tag: '보내줌', why: '미워하는 마음보다, 잘 지내길 바라는 마음이 당신을 더 자유롭게 해요.', how: '연락 없이, 마음속으로만 "잘 지내길" 하고 말해 보세요. 이건 당신을 위한 일이에요.' },
    { d: 12, title: '다시 사랑하고 싶은 내 모습 3가지', tag: '앞으로', why: '잃은 사람이 아니라, 앞으로 만날 사람을 기다리는 사람이에요.', how: '다음 관계에서 지키고 싶은 것 3가지를 적어 보세요.' },
    { d: 13, title: '미련 소각장에 남은 마지막 문장 보내기', tag: '비움', why: '마지막 한 문장을 보내면, 마음의 자리가 조금 비워져요.', how: "'보내지 못할 편지'에 마지막 문장을 적고 태워 보내세요." },
    { d: 14, title: '"이제 추억으로 안고 갈게" 한 문장 남기기', tag: '안고 감', why: '14일의 끝은 잊는 게 아니라, 추억으로 안고 가는 시작이에요.', how: '오늘의 나에게 한 문장을 남겨 주세요. 짧아도 괜찮아요.' }
  ];

  function jKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function jLoad() {
    const s = D.store.get(JOURNEY_KEY, null);
    if (!s || !s.start) return null;
    if (!s.days) s.days = {};
    return s;
  }
  function jNext(s) {
    for (let d = 1; d <= 14; d++) if (!s.days[d]) return d;
    return 0;
  }
  function jDoneToday(s) { return Object.values(s.days).includes(D.todayKey()); }
  function jStreak(s) {
    const set = new Set(Object.values(s.days));
    let n = 0; const d = new Date();
    if (!set.has(jKey(d))) d.setDate(d.getDate() - 1);
    while (set.has(jKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const J_PRAISE = [
    '오늘도 한 걸음, 잘 걸었어요.',
    '천천히 가도 괜찮아요. 방향이 맞으면 돼요.',
    '이 작은 미션이 마음의 자리를 조금씩 비워 주고 있어요.',
    '잘하고 있어요. 스스로에게도 그렇게 말해 주세요.',
    '오늘의 당신, 충분히 애썼어요.'
  ];

  DW.F.journey = {
    build() {
      const p = D.mount('p15', '매일 하나, 작은 셀프케어 미션. 로그인 없이 이 기기에만 기록돼요.');
      render();

      function render(justDone) {
        const s = jLoad();
        if (!s) { renderIntro(); return; }
        const done = Object.keys(s.days).length;
        const next = jNext(s);
        const doneToday = jDoneToday(s);
        const streak = jStreak(s);

        if (next === 0) {
          D.show(p, `
            <div class="card result-card dw-res">
              <div class="occ-wrap"><div class="occ-moon">🌕</div><div class="dw-big" style="font-size:34px">14일의 여정을 마쳤어요</div></div>
              <p class="block-quote" style="text-align:left;font-size:13.5px">상처 대신 추억으로, 고이 보내주는 시간을 14일 동안 걸었어요.<br>잊은 게 아니라, 안고 갈 수 있게 된 거예요.</p>
              <div class="jr-dots">${JOURNEY.map(j => `<div class="jr-dot done">${j.d}</div>`).join('')}</div>
              <div class="read-block" style="text-align:left">
                <h3><i>🌙</i>이제 당신에게</h3>
                <ul>
                  <li>그 사람은 당신의 계절이었어요. 계절은 지나가도, 당신 안에 남아요.</li>
                  <li>다음에 누군가를 만나면, 이번엔 조금 더 편하게 사랑해 보세요.</li>
                  <li>오늘 하루는 온전히 당신의 것으로 남겨 두세요.</li>
                </ul>
              </div>
              <div class="btn-row" style="margin-top:14px">
                <button class="btn ghost" data-act="share">📤 여정 나누기</button>
                <button class="btn ghost" data-act="restart">↺ 다시 시작</button>
              </div>
              <p class="disclaimer">14일은 끝이 아니라, 당신의 계절이 다시 시작되는 자리예요.</p>
            </div>`);
          const out = $('.dw-out', p);
          out.querySelector('[data-act="share"]').onclick = () => copyText(`🌱 상처 대신 추억으로 고이 보내주는 14일의 여정을 걸었어요.\n\n“그 계절은 지나가도, 당신 안에 남아요.”\n\n${siteUrl()}`, '여정을 복사했어요 🌙');
          let armed = false;
          out.querySelector('[data-act="restart"]').onclick = (e) => {
            if (!armed) { armed = true; e.target.textContent = '정말 처음부터 다시 걸을까요?'; return; }
            D.store.set(JOURNEY_KEY, { start: D.todayKey(), days: {} }); render(true);
          };
          return;
        }

        const job = JOURNEY.find(j => j.d === next);
        const praise = J_PRAISE[done % J_PRAISE.length];
        D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#0f8f6b">🌱 14일의 여정 · ${done}일째</div>
            <div class="jr-dots">
              ${JOURNEY.map(j => `<div class="jr-dot ${s.days[j.d] ? 'done' : ''} ${j.d === next ? 'today' : ''}">${j.d}</div>`).join('')}
            </div>
            ${justDone ? `
              <div class="jr-stamp-wrap"><div class="jr-stamp">🌙<br>Day ${justDone}<br>완료</div></div>
              <p class="block-quote" style="font-size:13px">${praise}<br><span style="font-size:12.5px;color:var(--txt-dim)">${streak > 1 ? `연속 ${streak}일째 — 스스로를 챙기는 습관이 되고 있어요.` : '오늘의 한 걸음이 마음의 자리를 조금 비워 주었어요.'}</span></p>
            ` : ''}
            <div class="jr-mission">
              <div class="d">DAY ${job.d} · ${job.tag}</div>
              <h3>${job.title}</h3>
              <p>${job.why}</p>
              <p style="font-size:12.5px;color:var(--txt-mute)">${job.how}</p>
              ${job.d === 3 || job.d === 13 ? `<button class="btn ghost" style="margin-top:10px;font-size:12.5px;padding:9px" data-act="letter">💌 편지 쓰러 가기</button>` : ''}
            </div>
            ${doneToday && !justDone ? `<p class="dw-under" style="margin-top:12px">오늘의 미션은 이미 완료했어요. 내일 또 한 걸음 걸어요 🌙</p>` : `
              <button class="btn" data-act="finish" style="margin-top:14px">오늘의 미션 완료!</button>
              <p class="btn-hint">완료하면 이 기기에만 기록돼요 · 로그인 없음</p>`}
            <div class="read-block" style="text-align:left">
              <h3><i>🌿</i>이 여정에 대해</h3>
              <p style="margin:0;font-size:12.5px;line-height:1.8;color:var(--txt-mute)">잊기 위한 챌린지가 아니에요. 좋았던 기억을 고맙게 떠나보내는 연습이에요. 하루 쉬어도 괜찮아요. 다시 오면 이어서 걸을 수 있어요.</p>
            </div>
            <div class="btn-row" style="margin-top:12px">
              <button class="btn ghost" data-act="share2">📤 여정 나누기</button>
              <button class="btn ghost" data-act="reset">↺ 처음부터</button>
            </div>
            <p class="disclaimer">모든 기록은 이 기기 안에만 저장돼요.<br>내일도 당신의 마음을 챙기러 오세요 🌙</p>
          </div>`);
        const out = $('.dw-out', p);
        const fin = out.querySelector('[data-act="finish"]');
        if (fin) fin.onclick = () => {
          const s2 = jLoad();
          s2.days[job.d] = D.todayKey();
          D.store.set(JOURNEY_KEY, s2);
          Sound.reveal();
          render(job.d);
        };
        const lb = out.querySelector('[data-act="letter"]');
        if (lb) lb.onclick = () => switchTab(9);
        out.querySelector('[data-act="share2"]').onclick = () => copyText(`🌱 상처 대신 추억으로 고이 보내주는 14일의 여정 — ${done}일째\n\n“억지로 잊지 않아도 괜찮아요. 좋았던 기억을 하나씩 고맙게 떠나보내는 시간이에요.”\n\n${siteUrl()}`, '여정을 복사했어요 🌙');
        let armed = false;
        out.querySelector('[data-act="reset"]').onclick = (e) => {
          if (!armed) { armed = true; e.target.textContent = '정말 처음부터 걸을까요?'; return; }
          D.store.set(JOURNEY_KEY, { start: D.todayKey(), days: {} }); render();
        };
        if (justDone) Sound.reveal();
      }

      function renderIntro() {
        D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#a9763f">🌱 14일의 여정</div>
            <h3 style="font-family:var(--serif);font-size:19px;line-height:1.5;margin:4px 0 10px;color:#1e1b26">상처 대신 추억으로<br>고이 보내주는 14일</h3>
            <p class="dw-under">하루 하나씩, 마음의 자리를 비워요.<br>14일 뒤에는 그 사람이 <b style="color:#1e1b26">추억</b>으로 남아 있어요.</p>
            <div class="read-block" style="text-align:left;margin-top:16px">
              <h3><i>🌙</i>이 여정은 이렇게 흘러가요</h3>
              <ul>
                <li>매일 하나, 작은 셀프케어 미션을 해요.</li>
                <li>상대를 지우는 미션이 아니라, 나를 안아주는 미션이에요.</li>
                <li>로그인 없이 이 기기에만 기록돼요. 하루 쉬어도 괜찮아요.</li>
              </ul>
            </div>
            <button class="btn" id="jrStart" style="margin-top:16px">오늘부터 한 걸음 시작하기</button>
            <p class="disclaimer">14일이 지나면, 그 사람은 상처가 아니라 추억으로 남아요.</p>
          </div>`);
        $('#jrStart', p).onclick = () => {
          D.store.set(JOURNEY_KEY, { start: D.todayKey(), days: {} });
          Sound.reveal(); render();
        };
      }
    }
  };
})();
