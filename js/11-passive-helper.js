// =========================================================================
// [SECTION 28] v.17.0.0 패시브 5슬롯 도우미 + 진단실 확장 3탭 + 인벤토리 확장 4탭
// =========================================================================
(function () {
  const PASSIVE_HELPER_KEY = 'shk_passive_helper_v17';
  const DIAG_EXTRA_KEY     = 'shk_diag_extra_v17';

  // ---- 1. 패시브 · 정령 카탈로그 ----
  const PASSIVE_CATALOG = {
    ancient: [
      { id: 'ap_job',    nameMap: { reaper: '강타의 대가', mage: '마력광란', lord: '전투 통솔' }, imgMap: { reaper: 'strike_master', mage: 'frenzy', lord: 'command' }, role: '1순위 직업 고패', desc: '직업 주력 피해량 곱연산' },
      { id: 'ap_pierce', name: '근원관통', img: 'pierce', role: '2순위 필수 고패', desc: '방어도 무시 곱연산 증폭' },
      { id: 'ap_elem',   nameMap: { fire: '불길의 지배', light: '천둥의 진노', dark: '그림자 동화' }, imgMap: { fire: 'elem_fire', light: 'elem_light', dark: 'elem_dark' }, role: '3순위 주속성 고패', desc: '주속성 피해량 대폭 증폭' },
      { id: 'ap_create', name: '원소창조', img: 'elem_create', role: '4순위 종결 고패', desc: '10돌 시 주속성 디버프 ×8배' },
      { id: 'ap_mem',    name: '고대의 기억', img: 'ancient_mem', role: '5순위 종결 고패', desc: '고패 돌파·각성 합 연동 최종 증폭' }
    ],
    normal: [
      { id: 'p_elem_myth', nameMap: { fire: '불길의 권능', light: '천둥의 격노', dark: '어둠의 장막' }, imgMap: { fire: 'fire_power', light: 'thunder_fury', dark: 'dark_veil' }, grade: '신화', role: '주속성 신화' },
      { id: 'p_elem_fus',  name: '원소융합', img: 'elem_fusion', grade: '신화', role: '모속성 신화' },
      { id: 'p_mana',      name: '마력폭주', img: 'mana_surge',  grade: '특급', role: '스피 변환 / 앜메 재료' },
      { id: 'p_blast',     name: '폭발준비', img: 'blast_ready', grade: '전설', role: '사신 1고패 재료' },
      { id: 'p_cmd',       name: '전투지휘', img: 'battle_command', grade: '특급', role: '닼로 1고패 재료 (앜메 각성X)' },
      { id: 'p_haste',     name: '전술가속', img: 'tactical_haste', grade: '전설', role: '초반 유틸 (각성금지)' }
    ]
  };

  const SPIRIT_CATALOG = [
    { id: 'sp_hong',   name: '홍련',   elem: 'fire',  role: '화염 종결 리더 (시너지 400+)' },
    { id: 'sp_raiza',  name: '라이자', elem: 'light', role: '번개 종결 리더 (시너지 400+)' },
    { id: 'sp_lilith', name: '릴리스', elem: 'dark',  role: '어둠 종결 리더 (시너지 400+)' },
    { id: 'sp_lavana', name: '라바나', elem: 'fire',  role: '화염 중·후반 리더 (300+)' },
    { id: 'sp_zeph',   name: '제피라', elem: 'light', role: '번개 중·후반 리더 (300+)' },
    { id: 'sp_morna',  name: '모르나', elem: 'dark',  role: '어둠 중·후반 리더 (300+)' },
    { id: 'sp_pyro',   name: '파이로', elem: 'fire',  role: '화염 초반 가성비 리더' },
    { id: 'sp_sparky', name: '스파키', elem: 'light', role: '번개 초반 가성비 리더' },
    { id: 'sp_chrono', name: '크로노', elem: 'dark',  role: '어둠 초반 가성비 리더' },
    { id: 'sp_helia',  name: '헬리아', elem: 'all',   role: '공용 종결 서포터' },
    { id: 'sp_mira',   name: '미라',   elem: 'all',   role: '변신 수호신 시너지 서포터' },
    { id: 'sp_ain',    name: '아인',   elem: 'all',   role: '공용 핵심 서포터' },
    { id: 'sp_hera',   name: '헤라',   elem: 'all',   role: '공용 서포터' },
    { id: 'sp_vesta',  name: '베스타', elem: 'all',   role: '공용 서포터' },
    { id: 'sp_pira',   name: '피라',   elem: 'fire',  role: '화염 서포터' },
    { id: 'sp_lumia',  name: '루미아', elem: 'light', role: '번개 서포터' },
    { id: 'sp_noxia',  name: '녹시아', elem: 'dark',  role: '어둠 서포터' }
  ];

  // ---- 2. 상태 관리 ----
  window.passiveHelperState = {
    ownedAncients: { ap_job: false, ap_pierce: false, ap_elem: false, ap_create: false, ap_mem: false },
    ancientBrk:    { ap_job: 0, ap_pierce: 0, ap_elem: 0, ap_create: 0, ap_mem: 0 },
    manaAwkGtBlast: false,
    slotOverride: 'auto' // 'auto' | 1 | 2 | 3 | 4 | 5
  };

  window.v17DiagExtraState = {
    passives: [null, null, null, null, null],
    spiritTier: 'end', // 'early' | 'mid' | 'end'
    spirits: [null, null, null, null], // [리더, 서폿1, 서폿2, 서폿3]
    btraitCheck: { coreDone: null, elemDone: null, surplusOrder: null } // null | true | false
  };

  function loadStates() {
    try {
      const r1 = localStorage.getItem(PASSIVE_HELPER_KEY);
      if (r1) {
        const p = JSON.parse(r1);
        window.passiveHelperState = {
          ...window.passiveHelperState, ...p,
          ownedAncients: { ...window.passiveHelperState.ownedAncients, ...(p.ownedAncients || {}) },
          ancientBrk:    { ...window.passiveHelperState.ancientBrk,    ...(p.ancientBrk || {}) }
        };
      }
      const r2 = localStorage.getItem(DIAG_EXTRA_KEY);
      if (r2) {
        const p2 = JSON.parse(r2);
        window.v17DiagExtraState = {
          ...window.v17DiagExtraState, ...p2,
          passives: Array.isArray(p2.passives) ? p2.passives.slice(0, 5).concat(Array(5).fill(null)).slice(0, 5) : [null, null, null, null, null],
          spirits:  Array.isArray(p2.spirits)  ? p2.spirits.slice(0, 4).concat(Array(4).fill(null)).slice(0, 4)  : [null, null, null, null],
          btraitCheck: { ...window.v17DiagExtraState.btraitCheck, ...(p2.btraitCheck || {}) }
        };
      }
    } catch (e) {}
  }

  function saveStates() {
    try {
      localStorage.setItem(PASSIVE_HELPER_KEY, JSON.stringify(window.passiveHelperState));
      localStorage.setItem(DIAG_EXTRA_KEY, JSON.stringify(window.v17DiagExtraState));
    } catch (e) {}
    if (typeof triggerAutoSave === 'function') triggerAutoSave();
  }

  // ---- 3. 정확한 5슬롯 해금 조건 계산 ----
  // 1슬롯: 기본 / 2슬롯: Lv.2,000 / 3슬롯: Lv.2,500 / 4슬롯: 1차 Lv.70 또는 3차 / 5슬롯: 3차 Lv.15
  function getPassiveHelperContext() {
    const job    = (typeof currentRuneJob !== 'undefined' && currentRuneJob) ? currentRuneJob : 'reaper';
    const elem   = (typeof currentRuneElem !== 'undefined' && currentRuneElem) ? currentRuneElem : 'fire';
    const charLv = parseInt(document.getElementById('minv_char_lv')?.value || window.shkCharLv || (typeof basicTraitState !== 'undefined' ? basicTraitState.lv : 25000) || '25000', 10) || 1;
    const lv1    = parseInt(document.getElementById('jc1_cur_lv')?.value || '1', 10) || 1;
    const lv3    = parseInt(document.getElementById('jc3_cur_lv')?.value || '0', 10) || 0;
    const curC   = (typeof stageDiagState !== 'undefined' && stageDiagState) ? (parseInt(stageDiagState.curC, 10) || 1) : 1;
    const curS   = (typeof stageDiagState !== 'undefined' && stageDiagState) ? (parseInt(stageDiagState.curS, 10) || 1) : 1;

    const slotConds = [
      { idx: 0, unlocked: true, reqTxt: '기본 해금' },
      { idx: 1, unlocked: charLv >= 2000, reqTxt: '캐릭터 Lv.2,000' },
      { idx: 2, unlocked: charLv >= 2500, reqTxt: '캐릭터 Lv.2,500' },
      { idx: 3, unlocked: (lv1 >= 70 || lv3 >= 1), reqTxt: '1차 Lv.70 · 3차 전직' },
      { idx: 4, unlocked: lv3 >= 15, reqTxt: '3차 전직 Lv.15' }
    ];

    let unlockedSlots = slotConds.filter(s => s.unlocked).length;
    if (window.passiveHelperState.slotOverride !== 'auto') {
      unlockedSlots = Math.max(1, Math.min(5, parseInt(window.passiveHelperState.slotOverride, 10) || unlockedSlots));
    }
    const isPre3rd = (lv3 < 1 && lv1 < 70);
    return { job, elem, charLv, lv1, lv3, curC, curS, unlockedSlots, slotConds, isPre3rd };
  }

  function resolveItemMeta(item, job, elem) {
    const name = item.nameMap ? (item.nameMap[job] || item.nameMap[elem] || '') : item.name;
    const img  = item.imgMap  ? (item.imgMap[job]  || item.imgMap[elem]  || '') : item.img;
    return { ...item, name, img };
  }

  function computeRecommendedPassives(ctx) {
    const st = window.passiveHelperState;
    const own = st.ownedAncients;
    const ancResolved  = PASSIVE_CATALOG.ancient.map(a => resolveItemMeta(a, ctx.job, ctx.elem));
    const normResolved = PASSIVE_CATALOG.normal.map(n => resolveItemMeta(n, ctx.job, ctx.elem));
    const byId = {};
    ancResolved.forEach(x => { byId[x.id] = x; });
    normResolved.forEach(x => { byId[x.id] = x; });

    const picked = [];
    ['ap_job', 'ap_pierce', 'ap_elem', 'ap_create', 'ap_mem'].forEach(aid => {
      if (own[aid]) {
        const brk = Math.max(0, Math.min(13, parseInt(st.ancientBrk[aid], 10) || 0));
        const brkLabel = brk > 10 ? `${brk - 10}각` : `${brk}돌`;
        picked.push({ ...byId[aid], isAncient: true, tag: `고대 · ${brkLabel}`, bc: '#06b6d4', bg: '#0891b2' });
      }
    });

    const fillOrder = [
      { ...byId.p_elem_myth, tag: '주속성 신화', bc: '#f43f5e', bg: '#e11d48' },
      { ...byId.p_elem_fus,  tag: '모속성 신화', bc: '#f43f5e', bg: '#e11d48' }
    ];

    if (ctx.job === 'reaper' || ctx.isPre3rd) {
      if (st.manaAwkGtBlast) {
        fillOrder.push({ ...byId.p_mana,  tag: '마력폭주 (각성 우위)', bc: '#a855f7', bg: '#7e22ce' });
        fillOrder.push({ ...byId.p_blast, tag: '폭발준비 (1고패 재료)', bc: '#eab308', bg: '#ca8a04' });
      } else {
        fillOrder.push({ ...byId.p_blast, tag: '폭발준비 (초반 고정)', bc: '#eab308', bg: '#ca8a04' });
        fillOrder.push({ ...byId.p_mana,  tag: '마력폭주 (변환/재활용)', bc: '#a855f7', bg: '#7e22ce' });
      }
      fillOrder.push({ ...byId.p_haste, tag: '임시 유틸 (각성금지)', bc: '#64748b', bg: '#475569' });
    } else if (ctx.job === 'mage') {
      fillOrder.push({ ...byId.p_cmd,   tag: '임시 (절대 각성금지)', bc: '#ef4444', bg: '#dc2626' });
      fillOrder.push({ ...byId.p_haste, tag: '임시 유틸 (각성금지)', bc: '#64748b', bg: '#475569' });
      fillOrder.push({ ...byId.p_mana,  tag: '1고패 재료', bc: '#a855f7', bg: '#7e22ce' });
    } else {
      fillOrder.push({ ...byId.p_mana,  tag: '스피 변환 (임시)', bc: '#a855f7', bg: '#7e22ce' });
      fillOrder.push({ ...byId.p_cmd,   tag: '1고패 재료 (3각)', bc: '#a855f7', bg: '#7e22ce' });
      fillOrder.push({ ...byId.p_haste, tag: '임시 유틸 (각성금지)', bc: '#64748b', bg: '#475569' });
    }

    for (const cand of fillOrder) {
      if (picked.length >= 5) break;
      picked.push(cand);
    }

    const ancCount = ['ap_job', 'ap_pierce', 'ap_elem', 'ap_create', 'ap_mem'].filter(k => own[k]).length;
    return { picked, ancCount, ancResolved, normResolved, allPool: [...ancResolved, ...normResolved] };
  }

  function buildDragonNestAlertHtml(ctx) {
    const c = ctx.curC, s = ctx.curS;
    if (c < 300) {
      return `<div class="ph-nest-alert is-pre">
        <div class="ph-nest-badge">고대룡의 둥지 미개방 (현재 ${c}-${s})</div>
        <div class="ph-nest-body"><strong>300-1 스테이지</strong> 도달 시 <strong>고대룡의 둥지</strong>가 오픈됩니다. 지금은 각성석으로 1~3순위 고패 제작을 우선 준비하세요.</div>
      </div>`;
    }
    if (c >= 300 && c < 310) {
      return `<div class="ph-nest-alert is-warn">
        <div class="ph-nest-badge">고대룡의 둥지 300-1 오픈 · 310-1 클리어 전 열쇠 존버 권장 (현재 ${c}-${s})</div>
        <div class="ph-nest-body"><strong>300-1 오픈</strong> 구간입니다. <strong>310-1 클리어</strong> 이후 보상 효율이 크게 상승하므로 급한 돌파 컷이 아니라면 310-1까지 열쇠를 아껴두세요.</div>
      </div>`;
    }
    return `<div class="ph-nest-alert is-ok">
      <div class="ph-nest-badge">고대룡의 둥지 310-1 클리어 완료 · 본격 파밍 구간 (현재 ${c}-${s})</div>
      <div class="ph-nest-body"><strong>310-1+ 효율 구간</strong>에 도달했습니다. 원소창조 10돌 ➔ 5고패 균등 돌파(3·6·9돌) ➔ 올 1각·2각 순으로 투자하세요.</div>
    </div>`;
  }

  // ---- 4. 패시브 도우미 메인 렌더링 ----
  window.togglePassiveHelperOwned = function (aid) {
    window.passiveHelperState.ownedAncients[aid] = !window.passiveHelperState.ownedAncients[aid];
    saveStates();
    window.renderPassiveHelperAll();
    if (typeof renderStageDiagAll === 'function' && document.getElementById('mode_mychar_container')?.style.display === 'block') renderStageDiagAll();
  };
  window.setPassiveHelperBrk = function (aid, val) {
    const v = Math.max(0, Math.min(13, parseInt(val, 10) || 0));
    window.passiveHelperState.ancientBrk[aid] = v;
    if (v > 0) window.passiveHelperState.ownedAncients[aid] = true;
    saveStates();
    window.renderPassiveHelperAll();
  };
  window.setPassiveHelperSlotMode = function (mode) {
    window.passiveHelperState.slotOverride = mode;
    saveStates();
    window.renderPassiveHelperAll();
  };
  window.togglePassiveHelperReaperMana = function () {
    window.passiveHelperState.manaAwkGtBlast = !window.passiveHelperState.manaAwkGtBlast;
    saveStates();
    window.renderPassiveHelperAll();
  };

  window.renderPassiveHelperAll = function () {
    const root = document.getElementById('passive_helper_dynamic_root');
    if (!root) return;
    const ctx = getPassiveHelperContext();
    const res = computeRecommendedPassives(ctx);

    ['reaper', 'mage', 'lord'].forEach(j => document.getElementById('ph_job_' + j)?.classList.toggle('selected', j === ctx.job));
    ['fire', 'light', 'dark'].forEach(e => document.getElementById('ph_elem_' + e)?.classList.toggle('selected', e === ctx.elem));

    const badge = document.getElementById('ph_summary_badge');
    if (badge) badge.innerText = `${res.ancCount}고패 · 해금 ${ctx.unlockedSlots}/5슬롯`;

    const pre3rdBanner = ctx.isPre3rd
      ? `<div class="ph-nest-alert is-warn" style="margin-bottom:12px;">
          <div class="ph-nest-badge">3차 전직 이전 구간 — 초반 사신 고정 빌드 안내 (현재 1차 Lv.${ctx.lv1} · 3차 Lv.${ctx.lv3})</div>
          <div class="ph-nest-body">
            3차 전직(<strong>1차 Lv.70</strong>) 전까지는 <strong>사신 고정 빌드</strong>로 육성하는 것이 정석입니다.
            <strong>주속성 신화 + 원소융합 + 폭발준비 + (1순위 강타의 대가 제작 후 장착)</strong> 조합을 유지하시고, 임시 패시브(전술가속·전투지휘 등)에는 각성석을 절대 쓰지 마세요!
          </div>
        </div>`
      : '';

    const slotsHtml = [0, 1, 2, 3, 4].map(idx => {
      const unlocked = (idx + 1) <= ctx.unlockedSlots;
      const condMeta = ctx.slotConds[idx];
      const item = res.picked[idx];
      if (!unlocked) {
        return `<div class="ph-slot-card is-locked">
          <div class="ph-slot-num">${idx + 1}번 슬롯 · 잠김</div>
          <div style="font-size:11.5px; font-weight:800; color:var(--ink-2); margin:10px 0;">해금 조건:<br>${condMeta.reqTxt}</div>
        </div>`;
      }
      if (!item) return '';
      return `<div class="ph-slot-card ${item.isAncient ? 'is-ancient' : ''}" style="border-color:${item.bc};">
        <span class="build-slot-tag" style="background:${item.bg}; color:#fff;">${idx + 1}번 · ${item.tag}</span>
        <div class="build-slot-thumb icon-clean-wrap" style="width:44px; height:44px; border-color:${item.bc}; margin:4px auto;">
          <img src="images/${item.img}.jpg" alt="${item.name}" onerror="this.onerror=null;this.src='images/${item.img}.png';">
        </div>
        <div class="build-slot-name" style="font-size:13px;">${item.name}</div>
        <div class="build-slot-note" style="font-size:10.5px;">${item.role || ''}</div>
      </div>`;
    }).join('');

    const ancEditorsHtml = res.ancResolved.map(a => {
      const owned = Boolean(window.passiveHelperState.ownedAncients[a.id]);
      const brk = window.passiveHelperState.ancientBrk[a.id] || 0;
      let opts = '';
      for (let i = 0; i <= 10; i++) opts += `<option value="${i}" ${brk === i ? 'selected' : ''}>${i}돌</option>`;
      for (let k = 1; k <= 3; k++) opts += `<option value="${10 + k}" ${brk === (10 + k) ? 'selected' : ''}>${k}각</option>`;

      return `<div class="ph-anc-card ${owned ? 'is-owned' : ''}">
        <div style="display:flex; align-items:center; gap:9px; cursor:pointer; flex:1;" onclick="togglePassiveHelperOwned('${a.id}')">
          <div class="icon-clean-wrap" style="width:36px; height:36px; border-radius:8px; border:1.5px solid ${owned ? '#22d3ee' : 'var(--line-2)'}; flex-shrink:0;">
            <img src="images/${a.img}.jpg" alt="${a.name}" onerror="this.onerror=null;this.src='images/${a.img}.png';">
          </div>
          <div style="min-width:0;">
            <div style="font-size:13px; font-weight:800; color:var(--ink-1);">${a.name}</div>
            <div style="font-size:10.5px; color:var(--ink-2);">${a.role} · ${a.desc}</div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          <select onchange="setPassiveHelperBrk('${a.id}', this.value)" style="width:68px; padding:4px 5px; font-size:11.5px; font-weight:800;">${opts}</select>
          <button type="button" class="seg-pill-btn ${owned ? 'active' : ''}" onclick="togglePassiveHelperOwned('${a.id}')" style="padding:5px 9px; font-size:11px;">${owned ? '보유 ✓' : '미보유'}</button>
        </div>
      </div>`;
    }).join('');

    const slotModeBtns = [
      ['auto', `자동 (${ctx.unlockedSlots}칸)`],
      ['1', '1칸'], ['2', '2칸(2천)'], ['3', '3칸(2.5천)'], ['4', '4칸(1차70/3차)'], ['5', '5칸(3차15)']
    ].map(([k, l]) => `<button type="button" class="seg-pill-btn ${String(window.passiveHelperState.slotOverride) === k ? 'active' : ''}" onclick="setPassiveHelperSlotMode('${k}')" style="padding:4px 8px; font-size:11px;">${l}</button>`).join('');

    const reaperOptHtml = ctx.job === 'reaper'
      ? `<div class="v17-field-card" style="margin-top:10px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <span style="font-size:12px; font-weight:700;">사신 2고패 조건: <strong>마력폭주 각성 &gt; 폭발준비 각성</strong> 여부</span>
          <button type="button" class="seg-pill-btn ${window.passiveHelperState.manaAwkGtBlast ? 'active' : ''}" onclick="togglePassiveHelperReaperMana()">${window.passiveHelperState.manaAwkGtBlast ? '마력폭주 우위 ON' : '폭발준비 우위 (기본)'}</button>
        </div>`
      : '';

    root.innerHTML = `
      ${pre3rdBanner}
      ${buildDragonNestAlertHtml(ctx)}

      <div class="ph-stage-box">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong style="font-size:14px;">추천 패시브 5슬롯 배치도 (${res.ancCount}고패 · Lv.${ctx.charLv.toLocaleString()})</strong>
          <div style="display:flex; gap:4px; flex-wrap:wrap;">${slotModeBtns}</div>
        </div>
        <div class="ph-5slots-grid">${slotsHtml}</div>
        ${reaperOptHtml}
        <div style="margin-top:10px; display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="deck-act-btn" onclick="openDeepCalculator('tab-passive-break')">고대의 돌 계산기 ➔</button>
          <button type="button" class="deck-act-btn" onclick="openDeepCalculator('tab-passive')">고패 제작 계산기 ➔</button>
          <button type="button" class="deck-act-btn" onclick="openAwakeningHelperFromHub()">0~5고패 가이드 ➔</button>
        </div>
      </div>

      <div class="ph-anc-wrap">
        <div style="font-size:13px; font-weight:800; color:var(--accent-ink); margin-bottom:9px;">보유 고대 패시브 5종 설정 (클릭 시 상단 5슬롯 &amp; 진단실 즉시 연동)</div>
        <div class="ph-anc-grid">${ancEditorsHtml}</div>
      </div>`;
  };

  // ---- 5. 정령 4칸 추천 헬퍼 (진단실 8번 탭용) ----
  function getRecommendedSpirits(elem, tier) {
    const leaders = {
      early: { fire: 'sp_pyro',   light: 'sp_sparky', dark: 'sp_chrono' },
      mid:   { fire: 'sp_lavana', light: 'sp_zeph',   dark: 'sp_morna' },
      end:   { fire: 'sp_hong',   light: 'sp_raiza',  dark: 'sp_lilith' }
    };
    const subElem = { fire: 'sp_pira', light: 'sp_lumia', dark: 'sp_noxia' };
    const leaderId = (leaders[tier] || leaders.end)[elem] || 'sp_hong';
    const supIds = tier === 'early'
      ? [subElem[elem] || 'sp_pira', 'sp_ain', 'sp_hera']
      : ['sp_helia', 'sp_mira', 'sp_ain'];
    return [leaderId, ...supIds];
  }

  // ---- 6. 진단실 신규 3탭 리포트 & 렌더링 (7. 패시브 · 8. 정령 · 9. 기본 특성 CP) ----
  window.calcV17DiagExtraReport = function () {
    const ctx = getPassiveHelperContext();
    const recP = computeRecommendedPassives(ctx);
    const ex = window.v17DiagExtraState;

    // 7. 패시브 5칸 비교
    const activeRecPIds = new Set(recP.picked.slice(0, ctx.unlockedSlots).map(x => x.id));
    const userPFilled = ex.passives.slice(0, ctx.unlockedSlots).filter(Boolean);
    const pHasInput = userPFilled.length > 0;
    const pIsDiff = pHasInput && (userPFilled.length !== activeRecPIds.size || userPFilled.some(id => !activeRecPIds.has(id)));

    // 8. 정령 4칸 비교
    const recSpIds = getRecommendedSpirits(ctx.elem, ex.spiritTier || 'end');
    const userSpFilled = ex.spirits.filter(Boolean);
    const spHasInput = userSpFilled.length > 0;
    const spIsDiff = spHasInput && (ex.spirits[0] !== recSpIds[0] || userSpFilled.some(id => !recSpIds.includes(id)));

    // 9. 기본 특성 CP 체크
    const bc = ex.btraitCheck || {};
    const btVals = [bc.coreDone, bc.elemDone, bc.surplusOrder].filter(v => v !== null && v !== undefined);
    const btHasInput = btVals.length > 0;
    const btIsDiff = btVals.some(v => v === false);

    const extraChanges = [];
    if (pIsDiff)  extraChanges.push({ key: 'passive', label: '패시브 5슬롯',   deltaLog: null, goto: () => { switchMainMode('helpers'); openDeepCalculator('tab-passive-helper'); }, btnText: '패시브 도우미로 이동' });
    if (spIsDiff) extraChanges.push({ key: 'spirit',  label: '정령 4칸 편성',  deltaLog: null, goto: () => { switchMainMode('guides'); openCategoryGuideDirect('spirit'); }, btnText: '정령 가이드로 이동' });
    if (btIsDiff) extraChanges.push({ key: 'btrait',  label: '기본 특성(CP)',  deltaLog: null, goto: () => { switchMainMode('helpers'); openDeepCalculator('tab-btrait'); }, btnText: '기본 특성 도우미로 이동' });

    return {
      passive: { hasInput: pHasInput, isDiff: pIsDiff, recIds: Array.from(activeRecPIds) },
      spirit:  { hasInput: spHasInput, isDiff: spIsDiff, recIds: recSpIds },
      btrait:  { hasInput: btHasInput, isDiff: btIsDiff },
      extraChanges
    };
  };

  window.clearV17DiagExtraInputs = function () {
    window.v17DiagExtraState.passives = [null, null, null, null, null];
    window.v17DiagExtraState.spirits  = [null, null, null, null];
    window.v17DiagExtraState.btraitCheck = { coreDone: null, elemDone: null, surplusOrder: null };
    saveStates();
  };

  window.applyV17DiagExtraRecs = function () {
    const ctx = getPassiveHelperContext();
    const recP = computeRecommendedPassives(ctx);
    const ex = window.v17DiagExtraState;
    if (ex.passives.some(Boolean)) {
      ex.passives = [0, 1, 2, 3, 4].map(i => (i < ctx.unlockedSlots && recP.picked[i]) ? recP.picked[i].id : null);
    }
    if (ex.spirits.some(Boolean)) {
      ex.spirits = getRecommendedSpirits(ctx.elem, ex.spiritTier || 'end');
    }
    if (Object.values(ex.btraitCheck || {}).some(v => v !== null)) {
      ex.btraitCheck = { coreDone: true, elemDone: true, surplusOrder: true };
    }
    saveStates();
  };

  window.setDiagExtraPassive = function (slotIdx, pid) {
    window.v17DiagExtraState.passives[slotIdx] = pid || null;
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };
  window.copyRecPassiveToDiag = function () {
    const ctx = getPassiveHelperContext();
    const recP = computeRecommendedPassives(ctx);
    window.v17DiagExtraState.passives = [0, 1, 2, 3, 4].map(i => (i < ctx.unlockedSlots && recP.picked[i]) ? recP.picked[i].id : null);
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };
  window.clearDiagExtraPassive = function () {
    window.v17DiagExtraState.passives = [null, null, null, null, null];
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };

  window.setDiagExtraSpirit = function (slotIdx, spId) {
    window.v17DiagExtraState.spirits[slotIdx] = spId || null;
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };
  window.setDiagExtraSpiritTier = function (tier) {
    window.v17DiagExtraState.spiritTier = tier;
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };
  window.copyRecSpiritToDiag = function () {
    const ctx = getPassiveHelperContext();
    window.v17DiagExtraState.spirits = getRecommendedSpirits(ctx.elem, window.v17DiagExtraState.spiritTier || 'end');
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };
  window.clearDiagExtraSpirit = function () {
    window.v17DiagExtraState.spirits = [null, null, null, null];
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };

  window.setDiagExtraBtraitCheck = function (key, val) {
    const cur = window.v17DiagExtraState.btraitCheck[key];
    window.v17DiagExtraState.btraitCheck[key] = (cur === val) ? null : val;
    saveStates();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
  };

  window.renderV17DiagExtraTab = function (tabKey, containerEl) {
    if (!containerEl) return;
    const ctx = getPassiveHelperContext();
    const ex = window.v17DiagExtraState;

    // 7. 패시브 (5칸)
    if (tabKey === 'passive') {
      const recP = computeRecommendedPassives(ctx);
      const recSet = new Set(recP.picked.slice(0, ctx.unlockedSlots).map(x => x.id));
      const poolOpts = recP.allPool.map(p => `<option value="${p.id}">${p.name} (${p.role})</option>`).join('');

      const cards = [0, 1, 2, 3, 4].map(i => {
        const unlocked = (i + 1) <= ctx.unlockedSlots;
        if (!unlocked) {
          return `<div class="v17-diag-pick-card" style="opacity:0.5; border-style:dashed; cursor:default;">
            <span style="font-size:11px; color:var(--ink-3); font-weight:800;">슬롯 ${i + 1} 잠김</span>
            <span style="font-size:11px; color:var(--ink-2);">${ctx.slotConds[i].reqTxt}</span>
          </div>`;
        }
        const curId = ex.passives[i];
        const curObj = curId ? recP.allPool.find(x => x.id === curId) : null;
        const isMis = Boolean(curId && !recSet.has(curId));
        const isOk  = Boolean(curId && recSet.has(curId));
        const recItem = recP.picked[i];

        return `<div class="v17-diag-pick-card ${isMis ? 'is-mismatch' : (isOk ? 'is-ok' : '')}">
          <span style="font-size:11px; font-weight:800; color:var(--ink-2);">패시브 ${i + 1}칸</span>
          ${curObj ? `<img src="images/${curObj.img}.jpg" alt="${curObj.name}" style="width:36px;height:36px;border-radius:8px;object-fit:cover;" onerror="this.onerror=null;this.src='images/${curObj.img}.png';">` : ''}
          <select onchange="setDiagExtraPassive(${i}, this.value)" style="padding:5px 4px; font-size:11.5px; font-weight:700;">
            <option value="">-- 미선택 --</option>
            ${recP.allPool.map(p => `<option value="${p.id}" ${curId === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}
          </select>
          <span style="font-size:10.5px; color:${isMis ? 'var(--danger-ink)' : 'var(--ink-3)'};">추천: ${recItem ? recItem.name : '-'}</span>
        </div>`;
      }).join('');

      containerEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:12.5px; color:var(--ink-2); font-weight:700;">현재 해금 ${ctx.unlockedSlots}/5슬롯 (Lv.${ctx.charLv.toLocaleString()} · 1차 Lv.${ctx.lv1} · 3차 Lv.${ctx.lv3})</span>
          <div style="display:flex; gap:6px;">
            <button type="button" class="cond-open-btn" style="padding:6px 11px; font-size:12px;" onclick="copyRecPassiveToDiag()">추천 세팅 그대로 복사</button>
            <button type="button" class="comm-mini-act" onclick="clearDiagExtraPassive()">비우기</button>
          </div>
        </div>
        <div class="v17-diag-extra-grid-5">${cards}</div>`;
      return;
    }

    // 8. 정령 (4칸)
    if (tabKey === 'spirit') {
      const tier = ex.spiritTier || 'end';
      const recIds = getRecommendedSpirits(ctx.elem, tier);
      const labels = ['리더 (1번)', '서포터 1', '서포터 2', '서포터 3'];

      const cards = [0, 1, 2, 3].map(i => {
        const curId = ex.spirits[i];
        const recObj = SPIRIT_CATALOG.find(s => s.id === recIds[i]);
        const isMis = Boolean(curId && (i === 0 ? curId !== recIds[0] : !recIds.includes(curId)));
        const isOk  = Boolean(curId && !isMis);
        return `<div class="v17-diag-pick-card ${isMis ? 'is-mismatch' : (isOk ? 'is-ok' : '')}">
          <span style="font-size:11px; font-weight:800; color:${i === 0 ? 'var(--warn-ink)' : 'var(--ink-2)'};">${labels[i]}</span>
          <select onchange="setDiagExtraSpirit(${i}, this.value)" style="padding:6px 5px; font-size:12px; font-weight:700;">
            <option value="">-- 정령 선택 --</option>
            ${SPIRIT_CATALOG.map(sp => `<option value="${sp.id}" ${curId === sp.id ? 'selected' : ''}>${sp.name} (${sp.role.split(' ')[0]})</option>`).join('')}
          </select>
          <span style="font-size:10.5px; color:${isMis ? 'var(--danger-ink)' : 'var(--ink-3)'};">추천: ${recObj ? recObj.name : '-'}</span>
        </div>`;
      }).join('');

      containerEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <button type="button" class="seg-pill-btn ${tier==='early'?'active':''}" onclick="setDiagExtraSpiritTier('early')">3차 이전 (가성비)</button>
            <button type="button" class="seg-pill-btn ${tier==='mid'?'active':''}" onclick="setDiagExtraSpiritTier('mid')">시너지 300점</button>
            <button type="button" class="seg-pill-btn ${tier==='end'?'active':''}" onclick="setDiagExtraSpiritTier('end')">400점+ 종결</button>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="cond-open-btn" style="padding:6px 11px; font-size:12px;" onclick="copyRecSpiritToDiag()">추천 정령 복사</button>
            <button type="button" class="comm-mini-act" onclick="clearDiagExtraSpirit()">비우기</button>
          </div>
        </div>
        <div class="v17-diag-extra-grid-4">${cards}</div>`;
      return;
    }

    // 9. 기본 특성 CP
    if (tabKey === 'btrait') {
      const bc = ex.btraitCheck || {};
      const checks = [
        { k: 'coreDone',     title: '1. 기본·스킬·영웅 주력 필수 노드 20/20 완료', sub: '주속성 피해 + 주력 직업 피해 + 3차 Lv.10 전환 특화 반영 여부' },
        { k: 'elemDone',     title: '2. 3차 Lv.30+ 타속성 3속성 전부 20/20 완료',    sub: '3차 Lv.30 이상이면 스킬·영웅 3속성 모두 찍어야 500% 전환 극대화' },
        { k: 'surplusOrder', title: '3. 잔여 CP 모든 피해량 [80➔60➔40➔25P] 순서 준수', sub: '25P 먼저 찍고 15P 더 모이면 초기화 후 40P로 갈아타는 최적화 방식' }
      ];
      const rows = checks.map(c => {
        const v = bc[c.k];
        return `<div class="v17-field-card" style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px; border-color:${v===false?'var(--danger-border)':(v===true?'var(--ok-border)':'var(--line-1)')};">
          <div>
            <div style="font-size:13px; font-weight:800;">${c.title}</div>
            <div style="font-size:11.5px; color:var(--ink-2); margin-top:2px;">${c.sub}</div>
          </div>
          <div style="display:flex; gap:5px;">
            <button type="button" class="seg-pill-btn ${v===true?'active':''}" onclick="setDiagExtraBtraitCheck('${c.k}', true)">적용됨 ✓</button>
            <button type="button" class="seg-pill-btn ${v===false?'active':''}" style="${v===false?'background:var(--danger)!important;border-color:var(--danger)!important;':''}" onclick="setDiagExtraBtraitCheck('${c.k}', false)">미적용</button>
          </div>
        </div>`;
      }).join('');

      containerEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:12.5px; color:var(--ink-2); font-weight:700;">현재 캐릭터 Lv.${ctx.charLv.toLocaleString()} (총 ${ctx.charLv.toLocaleString()} CP) 기준 체크</span>
          <button type="button" class="cond-open-btn" style="padding:6px 11px; font-size:12px;" onclick="switchMainMode('helpers'); openDeepCalculator('tab-btrait');">기본 특성(CP) 도우미 열기 ➔</button>
        </div>
        ${rows}`;
    }
  };

  // ---- 7. 통합 인벤토리 확장 4탭 (`passive` · `spirit` · `magicstone` · `guardian`) ----
  window.renderV17InvExtraTab = function (tabKey, containerEl) {
    if (!containerEl) return;
    const ctx = getPassiveHelperContext();

    if (tabKey === 'passive') {
      const res = computeRecommendedPassives(ctx);
      containerEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
          <span style="font-size:12px; color:var(--ink-2); font-weight:700;">고대 패시브 5종 보유 현황 (패시브 도우미·진단실 자동 연동)</span>
          <button type="button" class="comm-mini-act" onclick="switchMainMode('helpers'); openDeepCalculator('tab-passive-helper');">패시브 도우미 열기 ➔</button>
        </div>
        <div class="ph-anc-grid">${res.ancResolved.map(a => {
          const owned = Boolean(window.passiveHelperState.ownedAncients[a.id]);
          const brk = window.passiveHelperState.ancientBrk[a.id] || 0;
          let opts = '';
          for (let i = 0; i <= 10; i++) opts += `<option value="${i}" ${brk === i ? 'selected' : ''}>${i}돌</option>`;
          for (let k = 1; k <= 3; k++) opts += `<option value="${10 + k}" ${brk === (10 + k) ? 'selected' : ''}>${k}각</option>`;
          return `<div class="ph-anc-card ${owned ? 'is-owned' : ''}">
            <div style="font-size:12.5px; font-weight:800; cursor:pointer;" onclick="togglePassiveHelperOwned('${a.id}'); renderV17InvExtraTab('passive', document.getElementById('minv_inline_editor_body'));">${a.name}<div style="font-size:10.5px; color:var(--ink-3);">${a.role}</div></div>
            <div style="display:flex; gap:5px; align-items:center;">
              <select onchange="setPassiveHelperBrk('${a.id}', this.value); renderV17InvExtraTab('passive', document.getElementById('minv_inline_editor_body'));" style="width:66px; padding:4px; font-size:11px;">${opts}</select>
              <button type="button" class="seg-pill-btn ${owned ? 'active' : ''}" onclick="togglePassiveHelperOwned('${a.id}'); renderV17InvExtraTab('passive', document.getElementById('minv_inline_editor_body'));" style="padding:4px 8px; font-size:11px;">${owned ? '보유 ✓' : '미보유'}</button>
            </div>
          </div>`;
        }).join('')}</div>`;
      return;
    }

    if (tabKey === 'spirit') {
      const ex = window.v17DiagExtraState;
      const curList = ex.spirits.map(id => SPIRIT_CATALOG.find(s => s.id === id)?.name || '미설정').join(' · ');
      containerEl.innerHTML = `
        <div class="v17-field-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-size:13px; font-weight:800;">정령 4칸 편성 연동 현황</div>
            <div style="font-size:12px; color:var(--ink-2); margin-top:3px;">현재 진단실 등록 정령: <strong>${curList}</strong></div>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="comm-mini-act" onclick="switchMyCharSubTab('compare'); switchStageDiagTab('spirit');">정령 4칸 편집 ↓</button>
            <button type="button" class="comm-mini-act" onclick="switchMainMode('guides'); openCategoryGuideDirect('spirit');">정령 5단계 가이드 ➔</button>
          </div>
        </div>`;
      return;
    }

    if (tabKey === 'magicstone') {
      const owned = (typeof msOwnedMap !== 'undefined' && msOwnedMap) ? msOwnedMap : {};
      const cnt = Object.keys(owned).length;
      containerEl.innerHTML = `
        <div class="v17-field-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-size:13px; font-weight:800;">보유 마법석 현황 (64종)</div>
            <div style="font-size:12px; color:var(--ink-2); margin-top:3px;">현재 등록된 마법석: <strong style="color:var(--accent-ink);">${cnt}종</strong> (룬 &amp; 마법석 도우미 실시간 연동)</div>
          </div>
          <button type="button" class="cond-open-btn" style="padding:7px 12px; font-size:12px;" onclick="switchMainMode('helpers'); openRuneHelperView(); if(typeof switchRuneStep3Mode==='function') switchRuneStep3Mode('ms');">마법석 64종 편집하러 가기 ➔</button>
        </div>`;
      return;
    }

    if (tabKey === 'guardian') {
      const specs = (typeof guardianBookSpecs !== 'undefined' && guardianBookSpecs) ? guardianBookSpecs : {};
      const ids = Object.keys(specs);
      let doneCnt = 0;
      ids.forEach(id => {
        const g = specs[id] || {};
        if ((g.curBrk || 0) >= 10 && (g.curLv || 1) >= 100 && (g.curPot || 0) >= 100) doneCnt++;
      });
      containerEl.innerHTML = `
        <div class="v17-field-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-size:13px; font-weight:800;">수호신 14종 도감 연동 현황</div>
            <div style="font-size:12px; color:var(--ink-2); margin-top:3px;">도감 100% 완료: <strong style="color:var(--ok-ink);">${doneCnt} / 14명</strong> · 1단위 돌파/레벨/잠재 수호신 도감과 자동 연동</div>
          </div>
          <button type="button" class="cond-open-btn" style="padding:7px 12px; font-size:12px;" onclick="switchMainMode('helpers'); openDeepCalculator('tab-guardian-book');">수호신 14종 도감 편집 ➔</button>
        </div>`;
    }
  };

  loadStates();
})();