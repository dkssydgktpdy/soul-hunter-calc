// =========================================================================
  // [SECTION 20] 영원 장비 연마 실전 미니게임 시뮬레이터
  // =========================================================================
  const refSimState = {
    equip: 'scythe',
    lv: 10,
    bestLv: 10,
    tries: 0,
    succ: 0,
    keep: 0,
    drop: 0,
    spentStone: 0,
    spentDia: 0
  };

  function initRefSimUI() {
    const sel = document.getElementById('refsim_jump_lv');
    if (sel && sel.options.length === 0) {
      let h = '';
      for (let i = 0; i <= 19; i++) h += `<option value="${i}" ${i === refSimState.lv ? 'selected' : ''}>Lv.${i}</option>`;
      sel.innerHTML = h;
    }
    renderRefSimUI();
  }

  function setRefSimEquip(eqKey) {
    refSimState.equip = eqKey;
    ['scythe', 'orb', 'accessory'].forEach(k => document.getElementById('refsim_eq_' + k)?.classList.toggle('active', k === eqKey));
    renderRefSimUI();
  }

  function jumpRefSimLevel(val) {
    refSimState.lv = Math.max(0, Math.min(20, parseInt(val, 10) || 0));
    refSimState.bestLv = Math.max(refSimState.bestLv, refSimState.lv);
    const b = document.getElementById('refsim_result_banner');
    if (b) { b.className = 'refsim-result-banner'; b.innerText = `Lv.${refSimState.lv} 단계로 이동했습니다. 연마를 시작하세요!`; }
    renderRefSimUI();
  }

  function resetRefSimAll() {
    refSimState.lv = 10;
    refSimState.bestLv = 10;
    refSimState.tries = refSimState.succ = refSimState.keep = refSimState.drop = 0;
    refSimState.spentStone = refSimState.spentDia = 0;
    const sel = document.getElementById('refsim_jump_lv');
    if (sel) sel.value = '10';
    const b = document.getElementById('refsim_result_banner');
    if (b) { b.className = 'refsim-result-banner'; b.innerText = '초기화 완료! 아래 [연마] 버튼을 눌러 강화를 시도해 보세요!'; }
    renderRefSimUI();
  }

  function getRefSimStepInfo() {
    const rate = REFINE_RATES[refSimState.lv] || { lv: 20, s: 0, k: 1, d: 0 };
    const safe = document.getElementById('refsim_chk_safe')?.checked ?? false;
    const useDia = document.getElementById('refsim_chk_dia')?.checked ?? false;
    const baseStone = (REFINE_STONE_COSTS[refSimState.equip] || {})[refSimState.lv];
    const stoneCost = baseStone !== undefined ? baseStone * (safe ? 2 : 1) : 60000 * (safe ? 2 : 1);
    const effKeep = (safe && rate.d > 0) ? (rate.k + rate.d) : rate.k;
    const effDrop = safe ? 0 : rate.d;
    return { s: rate.s, k: effKeep, d: effDrop, safe, useDia, stoneCost, diaCost: stoneCost * 100 };
  }

  function rollRefSimOnce() {
    if (refSimState.lv >= 20) {
      const b = document.getElementById('refsim_result_banner');
      if (b) { b.className = 'refsim-result-banner res-succ'; b.innerText = '👑 이미 최종 Lv.20 연마를 달성했습니다!'; }
      return 'max';
    }
    const info = getRefSimStepInfo();
    refSimState.tries++;
    if (info.useDia) refSimState.spentDia += info.diaCost;
    else refSimState.spentStone += info.stoneCost;

    const r = Math.random();
    const b = document.getElementById('refsim_result_banner');
    let outcome = 'keep';
    if (r < info.s) {
      outcome = 'succ';
      refSimState.succ++;
      refSimState.lv++;
      refSimState.bestLv = Math.max(refSimState.bestLv, refSimState.lv);
      if (b) { b.className = 'refsim-result-banner res-succ'; b.innerText = `✨ 연마 성공!! Lv.${refSimState.lv - 1} ➔ Lv.${refSimState.lv} 달성!`; }
    } else if (r < info.s + info.k) {
      outcome = 'keep';
      refSimState.keep++;
      if (b) { b.className = 'refsim-result-banner res-keep'; b.innerText = `💨 연마 실패 (Lv.${refSimState.lv} 단계 유지)`; }
    } else {
      outcome = 'drop';
      refSimState.drop++;
      refSimState.lv = Math.max(0, refSimState.lv - 1);
      if (b) { b.className = 'refsim-result-banner res-drop'; b.innerText = `💥 연마 실패! 단계 하락... (Lv.${refSimState.lv + 1} ➔ Lv.${refSimState.lv})`; }
    }
    const sel = document.getElementById('refsim_jump_lv');
    if (sel && refSimState.lv <= 19) sel.value = String(refSimState.lv);
    renderRefSimUI();
    return outcome;
  }

  function autoRollRefSimNext() {
    if (refSimState.lv >= 20) { rollRefSimOnce(); return; }
    const startLv = refSimState.lv, targetLv = startLv + 1;
    let cnt = 0, drops = 0;
    while (refSimState.lv < targetLv && cnt < 3000) {
      const res = rollRefSimOnce();
      cnt++;
      if (res === 'drop') drops++;
    }
    const b = document.getElementById('refsim_result_banner');
    if (b) {
      if (refSimState.lv >= targetLv) {
        b.className = 'refsim-result-banner res-succ';
        b.innerText = `⚡ 자동 연마 완료! ${cnt}회 만에 Lv.${startLv} ➔ Lv.${targetLv} 성공! (하락 ${drops}회)`;
      } else {
        b.className = 'refsim-result-banner res-drop';
        b.innerText = `⚠️ 3,000회 시도 동안 Lv.${targetLv} 도달 실패 (현재 Lv.${refSimState.lv} · 하락 ${drops}회)`;
      }
    }
  }

  function renderRefSimUI() {
    const eqMeta = {
      scythe:    { name: '영원 대낫', img: 'images/scythe.png' },
      orb:       { name: '영원 오브', img: 'images/orb.png' },
      accessory: { name: '영원 장식', img: 'images/accessory.png' }
    }[refSimState.equip] || { name: '영원 대낫', img: 'images/scythe.png' };
    const info = getRefSimStepInfo();

    const imgEl = document.getElementById('refsim_equip_img');
    if (imgEl) { imgEl.src = eqMeta.img; imgEl.style.display = 'block'; }
    const nmEl = document.getElementById('refsim_equip_name');
    if (nmEl) nmEl.innerText = eqMeta.name;

    const pS = document.getElementById('refsim_p_succ'), pK = document.getElementById('refsim_p_keep'), pD = document.getElementById('refsim_p_drop');
    if (pS) pS.innerText = refSimState.lv >= 20 ? 'MAX' : `${(info.s * 100).toFixed(1)}%`;
    if (pK) pK.innerText = refSimState.lv >= 20 ? '-' : `${(info.k * 100).toFixed(1)}%`;
    if (pD) pD.innerText = refSimState.lv >= 20 ? '-' : `${(info.d * 100).toFixed(1)}%`;

    const curEl = document.getElementById('refsim_lv_cur'), nxtEl = document.getElementById('refsim_lv_next');
    if (curEl) curEl.innerText = `Lv.${refSimState.lv}`;
    if (nxtEl) nxtEl.innerText = refSimState.lv >= 20 ? 'MAX' : `Lv.${refSimState.lv + 1}`;

    const orbsRow = document.getElementById('refsim_orbs_row');
    if (orbsRow) {
      let html = '';
      for (let g = 0; g < 4; g++) {
        html += `<div class="refsim-orb-group">`;
        for (let k = 0; k < 5; k++) {
          const idx = g * 5 + k + 1;
          html += `<span class="refsim-orb ${idx <= refSimState.lv ? 'on' : ''}"></span>`;
        }
        html += `</div>`;
      }
      orbsRow.innerHTML = html;
    }

    const costPill = document.getElementById('refsim_btn_cost_pill');
    if (costPill) {
      const iconHtml = info.useDia ? calcResIcon('res_blue_dia.png', 16) : `<img src="images/eternity_stone.png" alt="" style="width:16px;height:16px;object-fit:contain;" onerror="this.style.display='none';">`;
      costPill.innerHTML = refSimState.lv >= 20 ? 'MAX 달성' : `${iconHtml}${(info.useDia ? info.diaCost : info.stoneCost).toLocaleString()}`;
    }

    const setT = (id, t) => { const e = document.getElementById(id); if (e) e.innerText = t; };
    setT('refsim_best_lv', `Lv.${refSimState.bestLv}`);
    setT('refsim_tries_cnt', `${refSimState.tries.toLocaleString()}회`);
    setT('refsim_stat_s', refSimState.succ.toLocaleString());
    setT('refsim_stat_k', refSimState.keep.toLocaleString());
    setT('refsim_stat_d', refSimState.drop.toLocaleString());
    setT('refsim_spent_stone', `${formatKoreanNumber(refSimState.spentStone)}개`);
    setT('refsim_spent_dia', `${formatKoreanNumber(refSimState.spentDia)}개`);
  }

  // =========================================================================
  // [SECTION 21] 몬스터 카드 세팅 도우미 (v.1.0.0) 전체 DB · 시너지 SVG · 최적화 엔진
  // =========================================================================
  const MCARD_TIER_META = {
    advanced: { kr:'상급', badge:'grade-advanced', baseScore:1, perBrk:2,  synSlots:1, ptsPerSlot:1, eff:[10,30,60],   brk10Atk:50 },
    unique:   { kr:'특급', badge:'grade-unique',   baseScore:2, perBrk:3,  synSlots:1, ptsPerSlot:1, eff:[10,30,60],   brk10Atk:50 },
    legend:   { kr:'전설', badge:'grade-legend',   baseScore:3, perBrk:7,  synSlots:2, ptsPerSlot:2, eff:[30,50,120],  brk10Atk:150 },
    mythic:   { kr:'신화', badge:'grade-mythic',   baseScore:5, perBrk:10, synSlots:3, ptsPerSlot:3, eff:[30,120,800], brk10Atk:1000 }
  };

  const MCARD_SYN_KEYS = ['command', 'veteran', 'fear', 'crit', 'evolve'];
  const MCARD_SYN_META = {
    command: { name:'지휘', color:'#f59e0b', desc:'카드 공격력 (+50 / +100 / +250% · 합연산 5배)' },
    veteran: { name:'노련', color:'#38bdf8', desc:'챕터 100/125/150 모피증 (+50 / +150 / +400% · 7배)' },
    fear:    { name:'공포', color:'#c084fc', desc:'카드 공격력 증폭 (+100 / +300 / +600% · 합연산 11배)' },
    crit:    { name:'치명', color:'#2dd4bf', desc:'크피50% × 슈크피100% × 하크피400% (곱연산 최대 15배!)' },
    evolve:  { name:'진화', color:'#f97316', desc:'1/2/3차 모피증 (+150 / +300 / +1,050% · 합연산 16배)' }
  };

  function getMcardSynSvg(synKey, size = 20) {
    const s = size;
    if (synKey === 'command') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><polygon points="14,2 25,8 25,20 14,26 3,20 3,8" fill="#78350f" stroke="#fbbf24" stroke-width="1.8"/><path d="M7 18L8.5 11L12 14L14 9.5L16 14L19.5 11L21 18H7Z" fill="#fde047" stroke="#fff" stroke-width="0.9" stroke-linejoin="round"/></svg>`;
    }
    if (synKey === 'veteran') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><polygon points="14,2 25,8 25,20 14,26 3,20 3,8" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.8"/><path d="M14 6.5C14 6.5 9.5 11 9.5 15.5C9.5 18.2 11.5 20.5 14 20.5C16.5 20.5 18.5 18.2 18.5 15.5C18.5 13 17 11 16 9.8C16 11.8 14.8 12.6 14 12.6C14.8 10.6 14.6 8.5 14 6.5Z" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="1"/></svg>`;
    }
    if (synKey === 'fear') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><polygon points="14,2 25,8 25,20 14,26 3,20 3,8" fill="#3b0764" stroke="#c084fc" stroke-width="1.8"/><path d="M14 7.5C10.5 7.5 8.5 10 8.5 13C8.5 15 9.6 16.5 10.8 17.3V19.8H17.2V17.3C18.4 16.5 19.5 15 19.5 13C19.5 10 17.5 7.5 14 7.5Z" fill="#e9d5ff"/><circle cx="11.8" cy="13" r="1.4" fill="#3b0764"/><circle cx="16.2" cy="13" r="1.4" fill="#3b0764"/></svg>`;
    }
    if (synKey === 'crit') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><polygon points="14,2 25,8 25,20 14,26 3,20 3,8" fill="#064e3b" stroke="#2dd4bf" stroke-width="1.8"/><path d="M8.5 18L15 8.5M12.5 19.5L18.5 9.5M16.5 19.5L20.8 12.5" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/></svg>`;
    }
    return `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><polygon points="14,2 25,8 25,20 14,26 3,20 3,8" fill="#7c2d12" stroke="#fb923c" stroke-width="1.8"/><path d="M9 11L7.5 7.5L11.5 9.5H16.5L20.5 7.5L19 11C19.6 12.3 19.8 14 19 16.2C18 18.6 16 20 14 20C12 20 10 18.6 9 16.2C8.2 14 8.4 12.3 9 11Z" fill="#fdba74"/><circle cx="11.8" cy="13.5" r="1.3" fill="#7c2d12"/><circle cx="16.2" cy="13.5" r="1.3" fill="#7c2d12"/></svg>`;
  }


  // 인게임 순서 100% 일치 24종 몬스터 카드 DB (.jpg 적용)
  const MONSTER_CARDS_DB = [
    // 상급 (3종)
    { id:'mc_goblin',          tier:'advanced', name:'고블린',       cat:'job',       req:'reaper', val:100, img:'images/mc_goblin.jpg',          desc:'강타 피해량 +100%' },
    { id:'mc_skeleton',        tier:'advanced', name:'스켈레톤',     cat:'job',       req:'mage',   val:100, img:'images/mc_skeleton.jpg',        desc:'스킬 피해량 +100%' },
    { id:'mc_firedragon',      tier:'advanced', name:'화룡',         cat:'job',       req:'lord',   val:100, img:'images/mc_firedragon.jpg',      desc:'영웅 스킬 피해량 +100%' },
    // 특급 (3종)
    { id:'mc_minotaur',        tier:'unique',   name:'미노타우로스', cat:'elem',      req:'fire',   val:150, img:'images/mc_minotaur.jpg',        desc:'화염 속성 피해량 +150%' },
    { id:'mc_viper',           tier:'unique',   name:'독사',         cat:'elem',      req:'light',  val:150, img:'images/mc_viper.jpg',           desc:'번개 속성 피해량 +150%' },
    { id:'mc_gargoyle',        tier:'unique',   name:'가고일',       cat:'elem',      req:'dark',   val:150, img:'images/mc_gargoyle.jpg',        desc:'어둠 속성 피해량 +150%' },
    // 전설 (9종)
    { id:'mc_golem',           tier:'legend',   name:'원소 골렘',    cat:'job',       req:'reaper', val:180, img:'images/mc_golem.jpg',           desc:'몬카 강타 피해량 +180%' },
    { id:'mc_spirit_know',     tier:'legend',   name:'지식의 정령',  cat:'job',       req:'mage',   val:180, img:'images/mc_spirit_know.jpg',     desc:'몬카 스킬 피해량 +180%' },
    { id:'mc_hero_soul',       tier:'legend',   name:'영웅의 혼',    cat:'job',       req:'lord',   val:180, img:'images/mc_hero_soul.jpg',       desc:'몬카 영웅 스킬 피해량 +180%' },
    { id:'mc_trial_knight',    tier:'legend',   name:'시련의 기사',  cat:'elem',      req:'fire',   val:180, img:'images/mc_trial_knight.jpg',    desc:'몬카 화염 속성 피해량 +180%' },
    { id:'mc_mimic',           tier:'legend',   name:'미믹',         cat:'elem',      req:'light',  val:180, img:'images/mc_mimic.jpg',           desc:'몬카 번개 속성 피해량 +180%' },
    { id:'mc_wisp',            tier:'legend',   name:'위습',         cat:'elem',      req:'dark',   val:180, img:'images/mc_wisp.jpg',            desc:'몬카 어둠 속성 피해량 +180%' },
    { id:'mc_guardian_spirit', tier:'legend',   name:'수호령',       cat:'final',     req:'all',    val:180, img:'images/mc_guardian_spirit.jpg', desc:'몬카 최종 피해량 +180%' },
    { id:'mc_dragon_soul',     tier:'legend',   name:'드래곤 소울',  cat:'def_ign',   req:'all',    val:270, img:'images/mc_dragon_soul.jpg',     desc:'방어도 무시 피해 증폭 +270%' },
    { id:'mc_despair_knight',  tier:'legend',   name:'절망의 기사',  cat:'score_atk', req:'all',    val:55,  stepPts:100, img:'images/mc_despair_knight.jpg', desc:'카드 100점당 몬카 공 +55%' },
    // 신화 (9종)
    { id:'mc_argos',           tier:'mythic',   name:'아르고스',     cat:'job',       req:'reaper', val:500, img:'images/mc_argos.jpg',           desc:'몬카 강타 피해량 +500%' },
    { id:'mc_caelus',          tier:'mythic',   name:'카엘루스',     cat:'job',       req:'mage',   val:500, img:'images/mc_caelus.jpg',          desc:'몬카 스킬 피해량 +500%' },
    { id:'mc_barkan',          tier:'mythic',   name:'바르칸',       cat:'job',       req:'lord',   val:500, img:'images/mc_barkan.jpg',          desc:'몬카 영웅 스킬 피해량 +500%' },
    { id:'mc_frigion',         tier:'mythic',   name:'프리기온',     cat:'elem',      req:'fire',   val:500, img:'images/mc_frigion.jpg',         desc:'몬카 화염 속성 피해량 +500%' },
    { id:'mc_laska',           tier:'mythic',   name:'라스카',       cat:'elem',      req:'light',  val:500, img:'images/mc_laska.jpg',           desc:'몬카 번개 속성 피해량 +500%' },
    { id:'mc_nactis',          tier:'mythic',   name:'나크티스',     cat:'elem',      req:'dark',   val:500, img:'images/mc_nactis.jpg',          desc:'몬카 어둠 속성 피해량 +500%' },
    { id:'mc_luparg',          tier:'mythic',   name:'루파르그',     cat:'final',     req:'all',    val:500, img:'images/mc_luparg.jpg',          desc:'몬카 최종 피해량 +500%' },
    { id:'mc_tigron',          tier:'mythic',   name:'티그론',       cat:'def_ign',   req:'all',    val:750, img:'images/mc_tigron.jpg',          desc:'방어도 무시 피해 증폭 +750%' },
    { id:'mc_dracargo',        tier:'mythic',   name:'드라카르고',   cat:'score_atk', req:'all',    val:750, stepPts:500, img:'images/mc_dracargo.jpg', desc:'카드 500점당 몬카 공 +750%' }
  ];

  let mcardUserSpecs = {}; // { [cardId]: { owned: true, brk: 0~10, unlockedSyns: ['fear','crit',...] } }
  let mcardCondState = { narita3: false, hcrit: false, idealSyn: false, jobTier: 3, chap: 800, scoreOverride: '' };

  function getMcardScore(cardDef, brk) {
    const tm = MCARD_TIER_META[cardDef.tier];
    return tm.baseScore + Math.max(0, Math.min(10, parseInt(brk, 10) || 0)) * tm.perBrk;
  }

  function getMcardEffMult(cardDef, brk) {
    const tm = MCARD_TIER_META[cardDef.tier];
    const b = Math.max(0, Math.min(10, parseInt(brk, 10) || 0));
    const addPct = (b >= 3 ? tm.eff[0] : 0) + (b >= 6 ? tm.eff[1] : 0) + (b >= 9 ? tm.eff[2] : 0);
    return 1 + addPct / 100;
  }

  function getMcardAutoTotalScore() {
    let sum = 0;
    MONSTER_CARDS_DB.forEach(c => {
      const sp = mcardUserSpecs[c.id];
      if (sp && sp.owned) sum += getMcardScore(c, sp.brk);
    });
    return sum;
  }

  function getEffectiveMcardTotalScore() {
    const ov = parseInt(mcardCondState.scoreOverride, 10);
    return (!isNaN(ov) && mcardCondState.scoreOverride !== '' && ov >= 0) ? ov : getMcardAutoTotalScore();
  }

  function syncMcardCondFromInventory(isManualBtn = false) {
    const narita = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName('hero', '나리타') : null;
    if (narita && narita.found && narita.owned) mcardCondState.narita3 = (narita.awk >= 3);

    const bestCores = window._latestBestConnectEval?.slots || [];
    const hasHRate = bestCores.some(x => x && x.coreId === 'c5_hcrit_rate');
    const hasHDmg  = bestCores.some(x => x && x.coreId === 'c6_hcrit_dmg');
    if (bestCores.some(Boolean)) mcardCondState.hcrit = (hasHRate && hasHDmg);

    const lv3 = parseInt(document.getElementById('jc3_cur_lv')?.value || '0', 10);
    const lv2 = parseInt(document.getElementById('jc2_cur_lv')?.value || '0', 10);
    const lv1 = parseInt(document.getElementById('jc1_cur_lv')?.value || '0', 10);
    mcardCondState.jobTier = lv3 >= 1 ? 3 : (lv2 >= 1 ? 2 : (lv1 >= 1 ? 1 : 0));
    mcardCondState.chap = stageDiagState?.curC || 800;

    applyMcardCondToDom();
    calculateBestMcardLoadout();
    if (isManualBtn) {
      triggerAutoSave();
      showGlobalCopyToast('인벤토리 · 유니온 · 소울 조건 동기화 완료!', `나리타3각: ${mcardCondState.narita3?'ON':'OFF'} · 하크확: ${mcardCondState.hcrit?'ON':'OFF'} · ${mcardCondState.jobTier}차 · ${mcardCondState.chap}챕터`);
    }
  }

  function applyMcardCondToDom() {
    const setC = (id, v) => { const e = document.getElementById(id); if (e) e.checked = Boolean(v); };
    const setV = (id, v) => { const e = document.getElementById(id); if (e) e.value = v; };
    setC('mc_cond_narita3', mcardCondState.narita3);
    setC('mc_cond_hcrit', mcardCondState.hcrit);
    setC('mc_cond_ideal_syn', mcardCondState.idealSyn);
    setV('mc_cond_jobtier', String(mcardCondState.jobTier));
    setV('mc_cond_chap', String(mcardCondState.chap));
    const ovEl = document.getElementById('mc_cond_score_override');
    if (ovEl && document.activeElement !== ovEl) ovEl.value = mcardCondState.scoreOverride ?? '';
  }

  function onMcardCondManualChange() {
    mcardCondState.narita3 = document.getElementById('mc_cond_narita3')?.checked ?? false;
    mcardCondState.hcrit = document.getElementById('mc_cond_hcrit')?.checked ?? false;
    mcardCondState.idealSyn = document.getElementById('mc_cond_ideal_syn')?.checked ?? false;
    mcardCondState.jobTier = parseInt(document.getElementById('mc_cond_jobtier')?.value || '3', 10);
    mcardCondState.chap = Math.max(1, parseInt(document.getElementById('mc_cond_chap')?.value || '800', 10) || 1);
    mcardCondState.scoreOverride = (document.getElementById('mc_cond_score_override')?.value || '').trim();
    calculateBestMcardLoadout();
    triggerAutoSave();
  }

  function evaluateMcardSynTotals(synPtsMap) {
    const { hcrit, jobTier, chap } = mcardCondState;
    let totalMult = 1;
    const details = {};

    // 1. 지휘 (카드 공격력: 합연산 50/100/250 -> 최대 5.0배)
    const pCmd = synPtsMap.command || 0;
    const mCmd = 1 + ((pCmd >= 3 ? 50 : 0) + (pCmd >= 6 ? 100 : 0) + (pCmd >= 9 ? 250 : 0)) / 100;
    details.command = { pts: pCmd, mult: mCmd }; totalMult *= mCmd;

    // 2. 노련 (챕터 100/125/150 모피증: 합연산 50/150/400 -> 최대 7.0배)
    const pVet = synPtsMap.veteran || 0;
    const mVet = 1 + ((pVet >= 3 && chap >= 100 ? 50 : 0) + (pVet >= 6 && chap >= 125 ? 150 : 0) + (pVet >= 9 && chap >= 150 ? 400 : 0)) / 100;
    details.veteran = { pts: pVet, mult: mVet }; totalMult *= mVet;

    // 3. 공포 (카드 공격력 증폭: 합연산 100/300/600 -> 최대 11.0배)
    const pFear = synPtsMap.fear || 0;
    const mFear = 1 + ((pFear >= 3 ? 100 : 0) + (pFear >= 6 ? 300 : 0) + (pFear >= 9 ? 600 : 0)) / 100;
    details.fear = { pts: pFear, mult: mFear }; totalMult *= mFear;

    // 4. 치명 (세트별 곱연산! 1.5 × 2.0 × 5.0 = 15.0배, 9셋은 하크확+하크피 필수)
    const pCrit = synPtsMap.crit || 0;
    const mCrit = (pCrit >= 3 ? 1.5 : 1) * (pCrit >= 6 ? 2.0 : 1) * (pCrit >= 9 && hcrit ? 5.0 : 1);
    details.crit = { pts: pCrit, mult: mCrit }; totalMult *= mCrit;

    // 5. 진화 (1/2/3차 모피증 곱연산: 합연산 150/300/1050 -> 최대 16.0배)
    const pEvo = synPtsMap.evolve || 0;
    const mEvo = 1 + ((pEvo >= 3 && jobTier >= 1 ? 150 : 0) + (pEvo >= 6 && jobTier >= 2 ? 300 : 0) + (pEvo >= 9 && jobTier >= 3 ? 1050 : 0)) / 100;
    details.evolve = { pts: pEvo, mult: mEvo }; totalMult *= mEvo;

    return { synMult: totalMult, details };
  }

  function evaluateMcardEquipEffects(cardInstances, totalScore) {
    const job = currentRuneJob || 'reaper';
    const elem = currentRuneElem || 'fire';
    const narita3 = mcardCondState.narita3;
    const catSums = { job: 0, elem: 0, final: 0, def_ign: 0, score_atk: 0 };

    cardInstances.forEach(inst => {
      if (!inst || !inst.card) return;
      const c = inst.card;
      const effMult = getMcardEffMult(c, inst.brk);
      if (c.cat === 'job') {
        if (c.req === job) catSums.job += c.val * effMult;
      } else if (c.cat === 'elem') {
        if (c.req === elem) catSums.elem += c.val * effMult;
      } else if (c.cat === 'final') {
        catSums.final += c.val * effMult;
      } else if (c.cat === 'def_ign') {
        // 나리타 3각 미보유(방무 부족) 시 티그론/드래곤소울 최우선 가중치, 보유 시 방무 희석 반영
        const val = narita3 ? (c.val * effMult * 0.22) : (c.val * effMult * 1.35);
        catSums.def_ign += val;
      } else if (c.cat === 'score_atk') {
        const stacks = Math.floor(totalScore / (c.stepPts || 500));
        catSums.score_atk += stacks * c.val * effMult;
      }
    });

    const mult = (1 + catSums.job / 100) * (1 + catSums.elem / 100) * (1 + catSums.final / 100) * (1 + catSums.def_ign / 100) * (1 + catSums.score_atk / 100);
    return { equipMult: Math.max(1, mult), catSums };
  }

  // 카드 1~3장의 해금 시너지 풀 내에서 최고 배율 시너지 배치 탐색 (중복 허용 · 캐싱으로 5ms 미만 초고속)
  function findBestSynergyAssignmentForCombo(cardInstances, synCache) {
    const ideal = mcardCondState.idealSyn;
    const slotGroups = cardInstances.map(inst => {
      const tm = MCARD_TIER_META[inst.card.tier];
      const unlocked = ideal ? MCARD_SYN_KEYS : (inst.unlockedSyns || []).filter(k => MCARD_SYN_KEYS.includes(k));
      return { slots: tm.synSlots, pts: tm.ptsPerSlot, pool: unlocked };
    });

    const sig = slotGroups.map(g => `${g.slots}:${g.pts}:${g.pool.join(',')}`).join('|');
    if (synCache && synCache.has(sig)) return synCache.get(sig);

    // 각 카드에서 만들 수 있는 중복조합(순서 무관) 생성
    function genMultisets(pool, k) {
      if (k <= 0 || !pool.length) return [[]];
      const out = [];
      (function rec(idx, cur) {
        if (cur.length === k) { out.push([...cur]); return; }
        for (let i = idx; i < pool.length; i++) {
          cur.push(pool[i]); rec(i, cur); cur.pop();
        }
      })(0, []);
      return out;
    }

    const cardOptions = slotGroups.map(g => genMultisets(g.pool, g.slots));
    let bestSynMult = -1;
    let bestPicks = slotGroups.map(() => []);
    let bestTotals = { command:0, veteran:0, fear:0, crit:0, evolve:0 };
    let bestDetails = null;

    const N = cardOptions.length;
    const curTotals = { command:0, veteran:0, fear:0, crit:0, evolve:0 };
    const curPicks = new Array(N);

    (function dfs(ci) {
      if (ci === N) {
        const ev = evaluateMcardSynTotals(curTotals);
        if (ev.synMult > bestSynMult) {
          bestSynMult = ev.synMult;
          bestPicks = curPicks.map(p => [...p]);
          bestTotals = { ...curTotals };
          bestDetails = ev.details;
        }
        return;
      }
      const pts = slotGroups[ci].pts;
      const opts = cardOptions[ci];
      for (let i = 0; i < opts.length; i++) {
        const arr = opts[i];
        curPicks[ci] = arr;
        for (let j = 0; j < arr.length; j++) curTotals[arr[j]] += pts;
        dfs(ci + 1);
        for (let j = 0; j < arr.length; j++) curTotals[arr[j]] -= pts;
      }
    })(0);

    const res = { synMult: Math.max(1, bestSynMult), picks: bestPicks, totals: bestTotals, details: bestDetails || evaluateMcardSynTotals(bestTotals).details };
    if (synCache) synCache.set(sig, res);
    return res;
  }

  function calculateBestMcardLoadout() {
    const totalScore = getEffectiveMcardTotalScore();
    const autoScore = getMcardAutoTotalScore();
    const hintEl = document.getElementById('mc_auto_score_hint');
    if (hintEl) hintEl.innerText = `(자동 ${autoScore}점)`;
    const scoreBadge = document.getElementById('mcard_total_score_badge');
    if (scoreBadge) scoreBadge.innerText = `총 카드 점수: ${totalScore}점`;

    const ownedList = [];
    MONSTER_CARDS_DB.forEach(c => {
      const sp = mcardUserSpecs[c.id];
      if (sp && sp.owned) {
        ownedList.push({ card: c, brk: sp.brk || 0, unlockedSyns: Array.isArray(sp.unlockedSyns) ? sp.unlockedSyns : [] });
      }
    });

    const cntBadge = document.getElementById('mcard_owned_cnt_badge');
    if (cntBadge) cntBadge.innerText = `보유 등록: ${ownedList.length} / ${MONSTER_CARDS_DB.length}종`;

    const synCache = new Map();
    let bestCombo = [], bestEquip = { equipMult: 1, catSums: {} }, bestSyn = { synMult: 1, picks: [], totals: {}, details: evaluateMcardSynTotals({}).details }, bestTotalMult = -1;

    const evalCandidate = (arr) => {
      const eq = evaluateMcardEquipEffects(arr, totalScore);
      const sy = findBestSynergyAssignmentForCombo(arr, synCache);
      const tot = eq.equipMult * sy.synMult;
      if (tot > bestTotalMult) { bestTotalMult = tot; bestCombo = arr; bestEquip = eq; bestSyn = sy; }
    };

    const n = ownedList.length;
    if (n > 0 && n <= 3) {
      evalCandidate(ownedList);
    } else if (n > 3) {
      for (let i = 0; i < n - 2; i++)
        for (let j = i + 1; j < n - 1; j++)
          for (let k = j + 1; k < n; k++)
            evalCandidate([ownedList[i], ownedList[j], ownedList[k]]);
    }

    const finalMult = Math.max(1, bestTotalMult);
    window._latestBestMcardEval = {
      log10: Math.log10(finalMult),
      cards: bestCombo.map((inst, idx) => ({ cardId: inst.card.id, syns: bestSyn.picks[idx] || [] }))
    };
    renderHelperBenchmarkBar('mcard', 'mcard_rec_3slots', Math.log10(finalMult), null);

    // 추천 3슬롯 보드 렌더링
    const slotsEl = document.getElementById('mcard_rec_3slots');
    if (slotsEl) {
      slotsEl.innerHTML = [0, 1, 2].map(idx => {
        const inst = bestCombo[idx];
        if (!inst) {
          return `<div class="mcard-slot-card"><div style="font-size:11px; color:#64748b; font-weight:800;">슬롯 ${idx + 1}</div><div style="font-size:13px; color:#64748b; font-weight:800;">보유 카드를 등록하세요</div><div style="font-size:11px; color:#475569;">-</div></div>`;
        }
        const c = inst.card, tm = MCARD_TIER_META[c.tier];
        const score = getMcardScore(c, inst.brk);
        const effMult = getMcardEffMult(c, inst.brk);
        const picks = bestSyn.picks[idx] || [];
        const synBadges = picks.length > 0
          ? picks.map(sk => `<span class="mcard-syn-badge" style="border-color:${MCARD_SYN_META[sk].color};">${getMcardSynSvg(sk, 16)}<span>${tm.ptsPerSlot}</span></span>`).join('')
          : `<span style="font-size:10.5px; color:#94a3b8;">해금 시너지 없음</span>`;
        let statTxt = c.desc;
        if (c.cat === 'score_atk') {
          const st = Math.floor(totalScore / c.stepPts);
          statTxt = `${st}스택 · 공 +${Math.round(st * c.val * effMult).toLocaleString()}%`;
        } else {
          statTxt = `${c.desc.split('+')[0]}+${Math.round(c.val * effMult).toLocaleString()}%`;
        }

        return `<div class="mcard-slot-card tier-${c.tier}">
          <div style="width:100%; display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <span style="font-size:11px; font-weight:900; color:#fde047;">${score}점</span>
            <span class="grade-badge ${tm.badge}" style="font-size:10px; padding:1px 6px;">${tm.kr} ${inst.brk}돌</span>
          </div>
          <div class="mcard-art-box icon-clean-wrap">
            <div class="icon-stars-top">${getBreakStarHtml(inst.brk)}</div>
            <img src="${c.img}" alt="${c.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <span style="display:none; width:100%; height:100%; align-items:center; justify-content:center; font-size:12px; font-weight:900; color:#e2e8f0; text-align:center; padding:4px;">${c.name}</span>
          </div>
          <div style="font-size:14px; font-weight:900; color:#ffffff; text-align:center;">${c.name}</div>
          <div style="font-size:11px; color:#7dd3fc; font-weight:800; text-align:center;">${statTxt}</div>
          <div class="mcard-syn-row">${synBadges}</div>
        </div>`;
      }).join('');
    }

    // 활성화 시너지 바
    const synBar = document.getElementById('mcard_active_syn_bar');
    if (synBar) {
      const actChips = MCARD_SYN_KEYS.map(sk => {
        const d = bestSyn.details[sk] || { pts: 0, mult: 1 };
        if (d.pts <= 0) return '';
        const tierHit = d.pts >= 9 ? '9세트' : (d.pts >= 6 ? '6세트' : (d.pts >= 3 ? '3세트' : '세트 미달'));
        return `<div class="mcard-syn-badge" style="border-color:${MCARD_SYN_META[sk].color}; padding:4px 9px; font-size:12px;">
          ${getMcardSynSvg(sk, 20)}
          <span>${MCARD_SYN_META[sk].name} <strong style="color:#fde047;">${d.pts}개</strong> <small style="color:${d.mult>1?'#6ee7b7':'#94a3b8'};">(${tierHit} · ${d.mult.toFixed(1)}배)</small></span>
        </div>`;
      }).filter(Boolean).join('');
      synBar.innerHTML = `<div style="font-size:12.5px; font-weight:900; color:#93c5fd;">활성화 시너지</div><div style="display:flex; flex-wrap:wrap; gap:7px;">${actChips || '<span style="font-size:12px; color:#64748b;">활성화된 시너지 없음 (카드 아래 시너지 아이콘을 선택하세요)</span>'}</div>`;
    }

    const gMultEl = document.getElementById('mcard_grand_mult');
    if (gMultEl) gMultEl.innerText = finalMult >= 10000 ? `약 ${formatKoreanNumber(Math.round(finalMult))}배` : `${finalMult.toLocaleString(undefined, { maximumFractionDigits: 2 })}배`;
    const bdEl = document.getElementById('mcard_mult_breakdown');
    if (bdEl) bdEl.innerHTML = `카드 3장 장착 배율 <strong style="color:#7dd3fc;">${bestEquip.equipMult.toLocaleString(undefined,{maximumFractionDigits:2})}배</strong> × 활성화 시너지 배율 <strong style="color:#fde047;">${bestSyn.synMult.toLocaleString(undefined,{maximumFractionDigits:2})}배</strong>`;

    if (!window._syncingScMcard && typeof calculateBestConnectLoadout === 'function' && typeof ownedCoresMap !== 'undefined' && ownedCoresMap.size > 0) {
      window._syncingScMcard = true;
      try {
        window._scMcardSynCache = {};
        calculateBestConnectLoadout();
      } finally {
        window._syncingScMcard = false;
      }
    }
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  let mcardAutoTabTimer = null;

  function focusNextMcardBrkInput(curEl, dir = 1) {
    const scope = curEl.closest('#mcard_roster_accordions, #minv_inline_editor_body') || document;
    const inputs = Array.from(scope.querySelectorAll('.mcard-brk-autotab'));
    const idx = inputs.indexOf(curEl);
    if (idx !== -1 && idx + dir >= 0 && idx + dir < inputs.length) {
      const nextEl = inputs[idx + dir];
      nextEl.closest('.accordion-item')?.classList.add('active');
      nextEl.focus();
      nextEl.select();
    }
  }

  function onMcardBrkKeyDown(e, el, cardId) {
    if (e.key === '0' && el.value === '1') {
      e.preventDefault();
      el.value = '10';
      onMcardBrkInput(el, cardId);
      return;
    }
    if (e.key === 'Backspace' && el.value === '') {
      e.preventDefault();
      focusNextMcardBrkInput(el, -1);
    } else if (e.key === 'Delete' || e.key === '-') {
      e.preventDefault();
      el.value = '';
      onMcardBrkInput(el, cardId);
      focusNextMcardBrkInput(el, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusNextMcardBrkInput(el, -1);
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      e.preventDefault();
      focusNextMcardBrkInput(el, 1);
    }
  }

  function onMcardBrkInput(el, cardId) {
    if (mcardAutoTabTimer) { clearTimeout(mcardAutoTabTimer); mcardAutoTabTimer = null; }
    let raw = el.value.replace(/[^0-9]/g, '');
    if (raw === '') {
      delete mcardUserSpecs[cardId];
      updateSingleMcardEditorUI(cardId);
      calculateBestMcardLoadout();
      triggerAutoSave();
      return;
    }
    let num = parseInt(raw, 10);
    if (num > 10) {
      raw = raw.slice(-2); num = parseInt(raw, 10);
      if (num > 10) { raw = raw.slice(-1); num = parseInt(raw, 10); }
    }
    el.value = num;
    const prev = mcardUserSpecs[cardId] || { owned: true, brk: 0, unlockedSyns: [] };
    mcardUserSpecs[cardId] = { ...prev, owned: true, brk: num };
    updateSingleMcardEditorUI(cardId);
    calculateBestMcardLoadout();
    triggerAutoSave();

    if (num === 1 && raw.length === 1) {
      mcardAutoTabTimer = setTimeout(() => { if (document.activeElement === el) focusNextMcardBrkInput(el, 1); }, 360);
    } else {
      focusNextMcardBrkInput(el, 1);
    }
  }

  function toggleMcardUnlockedSyn(cardId, synKey) {
    if (!mcardUserSpecs[cardId] || !mcardUserSpecs[cardId].owned) {
      mcardUserSpecs[cardId] = { owned: true, brk: 0, unlockedSyns: [synKey] };
      const inp = document.getElementById('mc_brk_' + cardId);
      if (inp) inp.value = '0';
    } else {
      const list = mcardUserSpecs[cardId].unlockedSyns || [];
      const idx = list.indexOf(synKey);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(synKey);
      mcardUserSpecs[cardId].unlockedSyns = list;
    }
    updateSingleMcardEditorUI(cardId);
    calculateBestMcardLoadout();
    triggerAutoSave();
  }

  function updateSingleMcardEditorUI(cardId) {
    const c = MONSTER_CARDS_DB.find(x => x.id === cardId);
    if (!c) return;
    const sp = mcardUserSpecs[cardId];
    const owned = Boolean(sp && sp.owned);
    const cardEl = document.getElementById('mc_editor_' + cardId);
    if (cardEl) cardEl.classList.toggle('owned', owned);
    const scEl = document.getElementById('mc_sc_' + cardId);
    if (scEl) scEl.innerText = owned ? `${getMcardScore(c, sp.brk)}점` : '미보유';
    const starEl = document.getElementById('mc_stars_' + cardId);
    if (starEl) starEl.innerHTML = owned ? getBreakStarHtml(sp.brk) : '';
    MCARD_SYN_KEYS.forEach(sk => {
      const btn = document.getElementById(`mc_stog_${cardId}_${sk}`);
      if (btn) btn.classList.toggle('unlocked', owned && (sp.unlockedSyns || []).includes(sk));
    });
    const mCard = document.getElementById('minv_mc_card_' + cardId);
    if (mCard) mCard.classList.toggle('owned', owned);
    const mSc = document.getElementById('minv_mc_sc_' + cardId);
    if (mSc) mSc.innerText = owned ? `${getMcardScore(c, sp.brk)}점` : '-';
  }

  function applyMcardQuickPreset(mode) {
    if (mode === 'mid') {
      MONSTER_CARDS_DB.forEach(c => {
        if (c.tier === 'advanced' || c.tier === 'unique') {
          mcardUserSpecs[c.id] = { owned: true, brk: 10, unlockedSyns: ['fear', 'crit', 'evolve'] };
        } else if (c.tier === 'legend') {
          mcardUserSpecs[c.id] = { owned: true, brk: 4, unlockedSyns: ['fear', 'crit', 'evolve'] };
        }
      });
    } else if (mode === 'mythic') {
      MONSTER_CARDS_DB.forEach(c => {
        if (c.tier === 'advanced' || c.tier === 'unique') {
          mcardUserSpecs[c.id] = { owned: true, brk: 10, unlockedSyns: ['fear', 'crit', 'evolve'] };
        } else if (c.tier === 'legend') {
          mcardUserSpecs[c.id] = { owned: true, brk: 5, unlockedSyns: ['fear', 'crit', 'evolve'] };
        } else {
          mcardUserSpecs[c.id] = { owned: true, brk: 2, unlockedSyns: ['fear', 'crit', 'evolve', 'veteran', 'command'] };
        }
      });
    }
    renderMcardAll();
    triggerAutoSave();
  }

  function resetAllMcardSpecs() {
    if (!confirm('몬스터 카드 보유 및 시너지 등록 내역을 모두 초기화하시겠습니까?')) return;
    mcardUserSpecs = {};
    renderMcardAll();
    triggerAutoSave();
  }

  function renderMcardAll() {
    ['reaper', 'mage', 'lord'].forEach(j => document.getElementById('mc_job_' + j)?.classList.toggle('selected', j === currentRuneJob));
    ['fire', 'light', 'dark'].forEach(e => document.getElementById('mc_elem_' + e)?.classList.toggle('selected', e === currentRuneElem));
    applyMcardCondToDom();

    const container = document.getElementById('mcard_roster_accordions');
    if (container) {
      const tierGroups = [
        { k:'mythic',   title:'신화 카드 (9종 · 시너지 3칸×3P · 명함 5점 +10/돌)', cls:'acc-mythic',   badge:'grade-mythic' },
        { k:'legend',   title:'전설 카드 (9종 · 시너지 2칸×2P · 명함 3점 +7/돌)',  cls:'acc-legend',   badge:'grade-legend' },
        { k:'unique',   title:'특급 카드 (3종 · 시너지 1칸×1P · 명함 2점 +3/돌)',  cls:'acc-unique',   badge:'grade-unique' },
        { k:'advanced', title:'상급 카드 (3종 · 시너지 1칸×1P · 명함 1점 +2/돌)',  cls:'acc-advanced', badge:'grade-advanced' }
      ];
      container.innerHTML = tierGroups.map((tg, idx) => {
        const list = MONSTER_CARDS_DB.filter(c => c.tier === tg.k);
        const cardsHtml = list.map(c => {
          const sp = mcardUserSpecs[c.id];
          const owned = Boolean(sp && sp.owned);
          const brkVal = owned ? sp.brk : '';
          const unlocked = owned ? (sp.unlockedSyns || []) : [];
          const synBtns = MCARD_SYN_KEYS.map(sk => `
            <button type="button" id="mc_stog_${c.id}_${sk}" class="mcard-syn-tog-btn ${unlocked.includes(sk)?'unlocked':''}" onclick="toggleMcardUnlockedSyn('${c.id}','${sk}')" title="${MCARD_SYN_META[sk].name} 시너지 해금 여부 토글">
              ${getMcardSynSvg(sk, 18)}
              <span>${MCARD_SYN_META[sk].name}</span>
            </button>`).join('');

          return `<div class="mcard-editor-card ${owned?'owned':''}" id="mc_editor_${c.id}">
            <div style="display:flex; align-items:center; gap:8px;">
              <div class="icon-clean-wrap" style="width:44px; height:44px; border-radius:8px; background:#090e1a; border:1.5px solid #475569; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
                <div class="icon-stars-top" id="mc_stars_${c.id}" style="font-size:8px;">${owned ? getBreakStarHtml(sp.brk) : ''}</div>
                <img src="${c.img}" alt="${c.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <span style="display:none; font-size:9px; color:#94a3b8; font-weight:800;">카드</span>
              </div>
              <div style="flex:1; min-width:0;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                  <strong style="font-size:13px; color:#ffffff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.name}</strong>
                  <span id="mc_sc_${c.id}" style="font-size:11px; font-weight:900; color:#fde047;">${owned ? getMcardScore(c, sp.brk) + '점' : '미보유'}</span>
                </div>
                <div style="font-size:10.5px; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.desc}</div>
              </div>
            </div>
            <input type="text" inputmode="numeric" class="mcard-brk-autotab" id="mc_brk_${c.id}" value="${brkVal}" placeholder="돌파 (0~10 · 빈칸=미보유)" maxlength="2" onfocus="this.select()" onkeydown="onMcardBrkKeyDown(event,this,'${c.id}')" oninput="onMcardBrkInput(this,'${c.id}')" style="padding:6px; font-size:12.5px; font-weight:900; text-align:center; color:#fde047; background:#090d16; border:1.5px solid #334155;">
            <div class="mcard-syn-toggle-row">${synBtns}</div>
          </div>`;
        }).join('');

        return `<div class="accordion-item ${tg.cls} ${idx === 0 ? 'active' : ''}" id="mc_acc_${tg.k}">
          <div class="accordion-header" onclick="toggleNewbieAccordion('mc_acc_${tg.k}')">
            <div class="accordion-left"><span class="accordion-toggle-icon">▶</span><span class="accordion-title-text"><span class="grade-badge ${tg.badge}">${MCARD_TIER_META[tg.k].kr}</span> ${tg.title}</span></div>
            <span class="accordion-count-badge">${list.length}종</span>
          </div>
          <div class="accordion-content"><div class="mcard-roster-grid">${cardsHtml}</div></div>
        </div>`;
      }).join('');
    }
    calculateBestMcardLoadout();
  }

  // ---- 통합 인벤토리 인라인 몬스터 카드 편집 ----
  function renderMasterInvMcardEditor(edBox) {
    const cardsHtml = MONSTER_CARDS_DB.map(c => {
      const sp = mcardUserSpecs[c.id];
      const owned = Boolean(sp && sp.owned);
      const tm = MCARD_TIER_META[c.tier];
      return `<div id="minv_mc_card_${c.id}" class="minv-mini-card ${owned?'owned':''}" style="gap:5px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <strong style="font-size:12px; color:#fff;">${c.name}</strong>
          <span class="grade-badge ${tm.badge}" style="font-size:9px; padding:1px 4px;">${tm.kr}</span>
        </div>
        <div style="display:flex; align-items:center; gap:5px;">
          <input type="text" inputmode="numeric" class="mcard-brk-autotab" value="${owned ? sp.brk : ''}" placeholder="미보유" maxlength="2" onfocus="this.select()" onkeydown="onMcardBrkKeyDown(event,this,'${c.id}')" oninput="onMcardBrkInput(this,'${c.id}')" style="padding:4px; font-size:12px; font-weight:900; text-align:center; color:#fde047;">
          <span id="minv_mc_sc_${c.id}" style="font-size:10.5px; color:#6ee7b7; white-space:nowrap;">${owned ? getMcardScore(c, sp.brk) + '점' : '-'}</span>
        </div>
      </div>`;
    }).join('');
    edBox.innerHTML = `<div style="font-size:11.5px; color:#94a3b8; margin-bottom:8px;">돌파 수(0~10) 빠른 입력 · 시너지 상세 설정은 [몬스터 카드 도우미]에서 가능합니다.</div><div class="minv-inline-scroll"><div class="minv-unit-row">${cardsHtml}</div></div>`;
  }

  // ---- 진단실 4번 탭 (내 현재 몬스터 카드 3장 비교) ----
  function evaluateUserCustomMcards() {
    const slots = (stageDiagState.mcards || [null, null, null]).filter(x => x && x.cardId);
    if (slots.length === 0) return { hasInput: false, log10: 0, filledCnt: 0 };
    const totalScore = getEffectiveMcardTotalScore();
    const insts = [];
    const synTotals = { command:0, veteran:0, fear:0, crit:0, evolve:0 };
    slots.forEach(s => {
      const c = MONSTER_CARDS_DB.find(x => x.id === s.cardId);
      if (!c) return;
      const sp = mcardUserSpecs[c.id];
      const brk = sp && sp.owned ? sp.brk : 0;
      const tm = MCARD_TIER_META[c.tier];
      insts.push({ card: c, brk });
      (s.syns || []).slice(0, tm.synSlots).forEach(sk => { if (synTotals[sk] !== undefined) synTotals[sk] += tm.ptsPerSlot; });
    });
    const eq = evaluateMcardEquipEffects(insts, totalScore);
    const sy = evaluateMcardSynTotals(synTotals);
    return { hasInput: true, log10: Math.log10(Math.max(1, eq.equipMult * sy.synMult)), filledCnt: insts.length };
  }

  function copyRecMcardsToDiag() {
    const rec = window._latestBestMcardEval?.cards;
    if (!rec || !rec.length) { alert('먼저 [몬스터 카드 도우미]에서 보유 카드를 등록해 주세요.'); return; }
    stageDiagState.mcards = [0, 1, 2].map(i => rec[i] ? { cardId: rec[i].cardId, syns: [...rec[i].syns] } : null);
    renderStageDiagAll();
    triggerAutoSave();
  }

  function clearDiagMcards() {
    stageDiagState.mcards = [null, null, null];
    renderStageDiagAll();
    triggerAutoSave();
  }

  function openDiagMcardPicker(slotIdx) {
    const cur = (stageDiagState.mcards || [])[slotIdx] || null;
    diagPickerCtx = { type: 'mcard', slotIdx, selectedCardId: cur?.cardId || null, selectedSyns: cur ? [...cur.syns] : [] };
    document.getElementById('diag_picker_title').innerText = `[몬스터 카드 ${slotIdx + 1}번 슬롯] 현재 장착 카드 & 시너지`;
    document.getElementById('diag_picker_subtitle').innerText = '카드를 고르고 장착 중인 시너지를 클릭한 뒤 [적용]을 누르세요';
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
  }

  function selectDiagMcardPickerCard(cardId) {
    if (!diagPickerCtx) return;
    diagPickerCtx.selectedCardId = cardId;
    const c = MONSTER_CARDS_DB.find(x => x.id === cardId);
    const maxS = c ? MCARD_TIER_META[c.tier].synSlots : 0;
    diagPickerCtx.selectedSyns = (diagPickerCtx.selectedSyns || []).slice(0, maxS);
    renderDiagPickerList();
  }

  function pushDiagMcardPickerSyn(synKey) {
    if (!diagPickerCtx || !diagPickerCtx.selectedCardId) return;
    const c = MONSTER_CARDS_DB.find(x => x.id === diagPickerCtx.selectedCardId);
    const maxS = c ? MCARD_TIER_META[c.tier].synSlots : 3;
    if (diagPickerCtx.selectedSyns.length >= maxS) diagPickerCtx.selectedSyns.shift();
    diagPickerCtx.selectedSyns.push(synKey);
    renderDiagPickerList();
  }

  function applyDiagMcardPicker() {
    if (!diagPickerCtx) return;
    if (!Array.isArray(stageDiagState.mcards)) stageDiagState.mcards = [null, null, null];
    stageDiagState.mcards[diagPickerCtx.slotIdx] = diagPickerCtx.selectedCardId
      ? { cardId: diagPickerCtx.selectedCardId, syns: [...diagPickerCtx.selectedSyns] }
      : null;
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }

  function renderDiagMcardPickerList(ctrlEl, wrapEl, q) {
    const selC = diagPickerCtx.selectedCardId ? MONSTER_CARDS_DB.find(x => x.id === diagPickerCtx.selectedCardId) : null;
    const maxS = selC ? MCARD_TIER_META[selC.tier].synSlots : 0;
    const synPickBtns = selC ? MCARD_SYN_KEYS.map(sk => `<button type="button" onclick="pushDiagMcardPickerSyn('${sk}')" style="display:inline-flex;align-items:center;gap:4px;padding:5px 8px;border-radius:7px;background:#0f172a;border:1px solid ${MCARD_SYN_META[sk].color};color:#fff;font-size:11.5px;font-weight:800;cursor:pointer;">${getMcardSynSvg(sk, 16)}<span>+${MCARD_SYN_META[sk].name}</span></button>`).join('') : '';

    ctrlEl.innerHTML = `<div style="background:#0b1120; border:1px solid #334155; border-radius:10px; padding:9px 11px; margin-bottom:8px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
        <strong style="font-size:12px; color:#fde047;">선택 카드: ${selC ? `${selC.name} (시너지 ${diagPickerCtx.selectedSyns.length}/${maxS}칸)` : '아래에서 먼저 선택하세요'}</strong>
        <div style="display:flex; gap:5px;">
          ${selC ? `<button type="button" onclick="applyDiagMcardPicker()" style="background:#059669;border:1px solid #6ee7b7;color:#fff;padding:4px 10px;border-radius:7px;font-size:11.5px;font-weight:900;cursor:pointer;">장착 적용</button>` : ''}
          <button type="button" onclick="diagPickerCtx.selectedCardId=null; applyDiagMcardPicker();" style="background:#450a0a;border:1px solid #ef4444;color:#fca5a5;padding:4px 9px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;">슬롯 비우기</button>
        </div>
      </div>
      ${selC ? `<div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:6px;">${synPickBtns}</div><div style="font-size:11px; color:#7dd3fc;">현재 담은 시너지: ${diagPickerCtx.selectedSyns.map(sk => MCARD_SYN_META[sk].name).join(' · ') || '없음'}</div>` : ''}
    </div>`;

    const list = MONSTER_CARDS_DB.filter(c => !q || `${c.name} ${c.desc}`.toLowerCase().includes(q));
    wrapEl.innerHTML = `<div class="item-compact-grid">${list.map(c => {
      const tm = MCARD_TIER_META[c.tier];
      const isOwned = Boolean(mcardUserSpecs[c.id]?.owned);
      return `<div class="item-select-box ${diagPickerCtx.selectedCardId===c.id?'selected':''}" onclick="selectDiagMcardPickerCard('${c.id}')">
        <div class="item-box-badges">${isOwned?'<span class="mini-tag" style="background:#059669;color:#fff;">보유</span>':''}<span class="grade-badge ${tm.badge}" style="font-size:9px;padding:1px 4px;">${tm.kr}</span></div>
        <div class="item-box-name">${c.name}</div>
        <div class="item-box-sub">${c.desc}</div>
      </div>`;
    }).join('')}</div>`;
  }

  function renderStageDiagMcardTab(body, rep) {
    const slots = stageDiagState.mcards || [null, null, null];
    const banner = !rep.userMcard.hasInput
      ? `<div style="background:#0f172a; border:1px dashed #475569; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">3칸 중 슬롯을 클릭해 현재 장착 중인 몬스터 카드와 시너지를 입력하거나 <strong>[추천 세팅 그대로 복사]</strong>를 눌러보세요.</div>`
      : (rep.recMcard.log10 <= 0
        ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13px;">먼저 [몬스터 카드 도우미]에서 보유 카드를 등록해 주세요.</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-mcard');">몬스터 카드 도우미로 이동 ➔</button></div>`
        : (rep.mcardDeltaLog > 0.002
          ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">몬스터 카드 추천 변경사항 발생 — 추천 조합 적용 시 ${formatDeltaMultiplierText(rep.mcardDeltaLog)} 강해집니다!</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-mcard');">몬스터 카드 도우미로 이동 ➔</button></div>`
          : `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 장착 중인 몬스터 카드 3장이 추천 조합과 동급 이상(최적)입니다.</strong></div>`));

    const cardsHtml = [0, 1, 2].map(idx => {
      const s = slots[idx];
      const c = s && s.cardId ? MONSTER_CARDS_DB.find(x => x.id === s.cardId) : null;
      if (!c) {
        return `<div class="mcard-slot-card diag-slot-clickable" onclick="openDiagMcardPicker(${idx})"><div style="font-size:11px;color:#38bdf8;font-weight:800;">슬롯 ${idx + 1} · 클릭 선택</div><div style="font-size:13px;color:#64748b;font-weight:800;">+ 현재 장착 카드</div><div style="font-size:11px;color:#475569;">-</div></div>`;
      }
      const tm = MCARD_TIER_META[c.tier];
      const spBrk = mcardUserSpecs[c.id]?.owned ? (mcardUserSpecs[c.id].brk || 0) : 0;
      const synBadges = (s.syns || []).map(sk => `<span class="mcard-syn-badge" style="border-color:${MCARD_SYN_META[sk].color};">${getMcardSynSvg(sk, 15)}<span>${tm.ptsPerSlot}</span></span>`).join('');
      return `<div class="mcard-slot-card tier-${c.tier} diag-slot-clickable" onclick="openDiagMcardPicker(${idx})">
        <div style="width:100%;display:flex;justify-content:space-between;"><span style="font-size:11px;color:#94a3b8;font-weight:800;">슬롯 ${idx + 1}</span><span class="grade-badge ${tm.badge}" style="font-size:10px;padding:1px 5px;">${tm.kr}</span></div>
        <div class="mcard-art-box icon-clean-wrap"><div class="icon-stars-top">${getBreakStarHtml(spBrk)}</div><img src="${c.img}" alt="${c.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><span style="display:none; width:100%; height:100%; align-items:center; justify-content:center; font-size:12px; font-weight:900; color:#fff;">${c.name}</span></div>
        <div style="font-size:14px;font-weight:900;color:#fff;">${c.name}</div>
        <div class="mcard-syn-row">${synBadges || '<span style="font-size:10px;color:#94a3b8;">시너지 미입력</span>'}</div>
      </div>`;
    }).join('');

    body.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
      <span style="font-size:13px; color:#cbd5e1; font-weight:700;">슬롯 클릭 시 카드 &amp; 시너지 선택창이 열립니다.</span>
      <div style="display:flex; gap:6px;">
        <button type="button" onclick="copyRecMcardsToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">추천 세팅 그대로 복사</button>
        <button type="button" onclick="clearDiagMcards()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:6px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">비우기</button>
      </div>
    </div>${banner}<div class="mcard-board-window"><div class="mcard-equip-3grid" style="margin-bottom:0;">${cardsHtml}</div></div>`;
  }

  // =========================================================================
  // [SECTION 22] 기본 특성(CP) 세팅 도우미 (v.1.0.0) — 인게임 육각 트리 & CP 자동 분배
  // =========================================================================
  const BTRAIT_STORAGE_KEY = 'shk_btrait_state_v1';
  let basicTraitState = { lv: 25000, subTab: 'basic', job3Lv10: true, job3Lv30: true };
  try {
    const rawBt = localStorage.getItem(BTRAIT_STORAGE_KEY);
    if (rawBt) basicTraitState = { ...basicTraitState, ...JSON.parse(rawBt) };
  } catch (e) {}

  function saveBasicTraitState() {
    try { localStorage.setItem(BTRAIT_STORAGE_KEY, JSON.stringify(basicTraitState)); } catch (e) {}
  }

  function getBtraitNodeSvg(iconType, tabTheme = 'basic') {
    const pal = {
      basic: { main:'#93c5fd', hi:'#e0f2fe', glow:'rgba(96,165,250,0.85)', dark:'#1e3a8a' },
      skill: { main:'#e879f9', hi:'#fae8ff', glow:'rgba(217,70,239,0.85)', dark:'#4c1d95' },
      hero:  { main:'#4ade80', hi:'#dcfce7', glow:'rgba(74,222,128,0.85)', dark:'#064e3b' }
    }[tabTheme] || { main:'#93c5fd', hi:'#e0f2fe', glow:'rgba(96,165,250,0.85)', dark:'#1e3a8a' };
    const w = `width="26" height="26" viewBox="0 0 28 28" fill="none" style="filter:drop-shadow(0 0 4px ${pal.glow});"`;

    switch (iconType) {
      case 'spd_slash': // 일반 1: 공속 검+속도선
        return `<svg ${w}><path d="M21 5L10 16L12 18L23 7L21 5Z" fill="${pal.hi}" stroke="${pal.main}" stroke-width="1"/><path d="M8 14L14 20M6 22L10 18" stroke="#fde047" stroke-width="2" stroke-linecap="round"/><path d="M4 9H11M5 12H9M16 20H23" stroke="${pal.main}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
      case 'atk_sword': // 1-1: 검+방패/공격
        return `<svg ${w}><path d="M20 5L9 16L12 19L23 8L20 5Z" fill="${pal.hi}"/><path d="M7 14L14 21M5 23L9 19" stroke="${pal.main}" stroke-width="2" stroke-linecap="round"/><path d="M6 7L10 5L14 7V11C14 13.5 12 15 10 16C8 15 6 13.5 6 11V7Z" fill="rgba(147,197,253,0.28)" stroke="${pal.main}" stroke-width="1.4"/></svg>`;
      case 'hp_heart': // 1-2: 하트
        return `<svg ${w}><path d="M14 22.5C14 22.5 5.5 17 5.5 11.2C5.5 8.2 7.8 6 10.6 6C12.2 6 13.3 6.9 14 8C14.7 6.9 15.8 6 17.4 6C20.2 6 22.5 8.2 22.5 11.2C22.5 17 14 22.5 14 22.5Z" fill="rgba(255,255,255,0.2)" stroke="${pal.main}" stroke-width="1.8"/><path d="M14 11V17M11 14H17" stroke="${pal.hi}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      case 'aura_man': // 일반 2 / 3-2: 기운 뿜는 실루엣
        return `<svg ${w}><circle cx="14" cy="8.5" r="3" fill="${pal.hi}"/><path d="M9 21V15.5C9 13.5 11 12.5 14 12.5C17 12.5 19 13.5 19 15.5V21" fill="${pal.main}" stroke="${pal.hi}" stroke-width="1.2"/><path d="M5 10L7.5 12M23 10L20.5 12M5 16H7.5M20.5 16H23" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/></svg>`;
      case 'crit_burst': // 2-1: 크리 확률 폭발 별+검
        return `<svg ${w}><polygon points="14,3.5 16.5,10 23.5,10.5 18,15 19.5,22 14,18 8.5,22 10,15 4.5,10.5 11.5,10" fill="rgba(147,197,253,0.32)" stroke="${pal.hi}" stroke-width="1.4"/><circle cx="14" cy="13.5" r="2.5" fill="#fde047"/></svg>`;
      case 'crit_dice': // 2-2: 폭발 주사위
        return `<svg ${w}><rect x="7" y="7" width="14" height="14" rx="3" fill="rgba(147,197,253,0.3)" stroke="${pal.hi}" stroke-width="1.6"/><circle cx="11" cy="11" r="1.4" fill="#fde047"/><circle cx="17" cy="17" r="1.4" fill="#fde047"/><circle cx="14" cy="14" r="1.4" fill="#fff"/><path d="M14 3V5M14 23V25M3 14H5M23 14H25" stroke="${pal.main}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
      case 'vortex': // 일반 3: 소용돌이
        return `<svg ${w}><circle cx="14" cy="14" r="9" stroke="${pal.main}" stroke-width="1.7" stroke-dasharray="10 4"/><path d="M14 7.5C17.5 7.5 19.5 10.5 18.5 14C17.5 17 14 18.5 11.5 17C9.5 15.8 9.5 12.5 12 11.5C13.8 10.8 15.5 12 15 14" stroke="${pal.hi}" stroke-width="1.9" stroke-linecap="round"/></svg>`;
      case 'strike_arc': // 3-1, 5-1~8-1: 검 + 원호 궤적
        return `<svg ${w}><path d="M6 17C7 10 13 6 21 7" stroke="${pal.main}" stroke-width="2.2" stroke-linecap="round"/><path d="M8 21C11 19 16 17 22 12" stroke="#fde047" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/><path d="M21 6L11 16L13 18L23 8L21 6Z" fill="${pal.hi}"/><path d="M8 15L14 21M6 22L10 18" stroke="${pal.hi}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      case 'def_break': // 3-3, 스킬 1, 2-1, 영웅 2-1: 깨지는 방패 + 검
        return `<svg ${w}><path d="M14 4L22 7.5V14C22 19 18.5 22.5 14 24.5C9.5 22.5 6 19 6 14V7.5L14 4Z" fill="rgba(255,255,255,0.14)" stroke="${pal.main}" stroke-width="1.7"/><path d="M11 8L15 13L12 16L16 21" stroke="#fde047" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="7" y1="21" x2="21" y2="7" stroke="${pal.hi}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      case 'multi_x': // 일반 4: 교차 빛줄기
        return `<svg ${w}><path d="M6 6L22 22M22 6L6 22" stroke="${pal.hi}" stroke-width="2.2" stroke-linecap="round"/><circle cx="14" cy="14" r="4" fill="${pal.main}" stroke="#fde047" stroke-width="1.4"/></svg>`;
      case 'three_blades': // 4-1: 3개 칼날
        return `<svg ${w}><path d="M14 4L16 18L14 23L12 18L14 4Z" fill="${pal.hi}"/><path d="M8 7L10 17L8 21L6.5 17L8 7Z" fill="${pal.main}"/><path d="M20 7L21.5 17L20 21L18 17L20 7Z" fill="${pal.main}"/></svg>`;
      case 'spark_star': // 4-2: 중앙 폭발 스파크
        return `<svg ${w}><path d="M14 3L16.5 11.5L25 14L16.5 16.5L14 25L11.5 16.5L3 14L11.5 11.5L14 3Z" fill="${pal.hi}" stroke="${pal.main}" stroke-width="1.1"/><circle cx="14" cy="14" r="2.6" fill="#fde047"/></svg>`;
      case 'vamp_jaw': // 4-3: 이빨/흡혈
        return `<svg ${w}><path d="M6 12C8 8 20 8 22 12C20 18 17 21 14 21C11 21 8 18 6 12Z" fill="rgba(147,197,253,0.22)" stroke="${pal.main}" stroke-width="1.6"/><path d="M9 12L10.5 15L12 12L14 15.5L16 12L17.5 15L19 12" stroke="${pal.hi}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
      case 'eye_orb': // 일반 5,6,8 / 영웅 3: 신비한 눈
        return `<svg ${w}><path d="M3.5 14C6.5 8.5 10.5 6.5 14 6.5C17.5 6.5 21.5 8.5 24.5 14C21.5 19.5 17.5 21.5 14 21.5C10.5 21.5 6.5 19.5 3.5 14Z" fill="rgba(255,255,255,0.16)" stroke="${pal.hi}" stroke-width="1.7"/><circle cx="14" cy="14" r="3.8" fill="${pal.main}" stroke="#fde047" stroke-width="1.3"/><circle cx="14" cy="14" r="1.4" fill="#090e1a"/></svg>`;
      case 'skull_sword': // 일반 7: 해골 + 검
        return `<svg ${w}><line x1="6" y1="22" x2="22" y2="6" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/><path d="M14 6.5C10.5 6.5 8 9 8 12.2C8 14.3 9 15.8 10.5 16.8V19.5H17.5V16.8C19 15.8 20 14.3 20 12.2C20 9 17.5 6.5 14 6.5Z" fill="${pal.hi}" stroke="${pal.dark}" stroke-width="1"/><circle cx="11.8" cy="12.5" r="1.4" fill="${pal.dark}"/><circle cx="16.2" cy="12.5" r="1.4" fill="${pal.dark}"/></svg>`;
      case 'all_emblem': // 5-2~8-2: 모든 피해량 대칭 엠블렘(뿔/왕관형)
        return `<svg ${w}><path d="M14 4L17 9L22.5 7.5L20 14L22.5 20.5L17 19L14 24L11 19L5.5 20.5L8 14L5.5 7.5L11 9L14 4Z" fill="rgba(255,255,255,0.2)" stroke="${pal.main}" stroke-width="1.6" stroke-linejoin="round"/><polygon points="14,9 17.5,14 14,19 10.5,14" fill="${pal.hi}" stroke="#fde047" stroke-width="1"/></svg>`;
      case 'drop_heal': // 스킬 1-2: 물방울+십자
        return `<svg ${w}><path d="M14 4C14 4 7 11.5 7 16.5C7 20.4 10.1 23.5 14 23.5C17.9 23.5 21 20.4 21 16.5C21 11.5 14 4 14 4Z" fill="rgba(232,121,249,0.24)" stroke="${pal.main}" stroke-width="1.7"/><path d="M14 13V19M11 16H17" stroke="${pal.hi}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      case 'skill_flame': // 스킬 2, 5-1~8-1: 보라 불꽃 영혼
        return `<svg ${w}><path d="M14 3.5C14 3.5 7.5 9.5 7.5 15.5C7.5 19.5 10.5 22.5 14 22.5C17.5 22.5 20.5 19.5 20.5 15.5C20.5 12.5 18.8 10.2 17 8.8C17 11.5 15.2 12.8 14 12.8C15 10 14.8 6.5 14 3.5Z" fill="${pal.main}" stroke="${pal.hi}" stroke-width="1.4"/><path d="M14 14L16 17.5L14 20.5L12 17.5L14 14Z" fill="#fde047"/></svg>`;
      case 'status_q': // 스킬 2-2: 물음표 상태이상 실루엣
        return `<svg ${w}><circle cx="14" cy="14.5" r="3" fill="${pal.main}"/><path d="M9 23C9 19.5 11 18 14 18C17 18 19 19.5 19 23" fill="${pal.main}"/><text x="14" y="10" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900">???</text></svg>`;
      case 'spellbook': // 스킬 3: 펼쳐진 마법서
        return `<svg ${w}><path d="M4.5 9.5C7.5 8 11 8.5 14 10.5C17 8.5 20.5 8 23.5 9.5V21C20.5 19.5 17 20 14 22C11 20 7.5 19.5 4.5 21V9.5Z" fill="rgba(232,121,249,0.28)" stroke="${pal.hi}" stroke-width="1.6" stroke-linejoin="round"/><line x1="14" y1="10.5" x2="14" y2="22" stroke="${pal.hi}" stroke-width="1.4"/><circle cx="14" cy="6" r="2.3" fill="#fde047"/></svg>`;
      case 'eye_book': // 스킬 5~8: 마법서 + 중앙 눈
        return `<svg ${w}><path d="M4.5 10.5C7.5 9 11 9.5 14 11.5C17 9.5 20.5 9 23.5 10.5V21.5C20.5 20 17 20.5 14 22.5C11 20.5 7.5 20 4.5 21.5V10.5Z" fill="rgba(232,121,249,0.24)" stroke="${pal.main}" stroke-width="1.5"/><ellipse cx="14" cy="15.5" rx="4.5" ry="2.6" fill="#090e1a" stroke="#fde047" stroke-width="1.3"/><circle cx="14" cy="15.5" r="1.3" fill="${pal.hi}"/></svg>`;
      case 'book_fire': // 3-1: 책 위 화염
        return `<svg ${w}><path d="M5 18L14 21L23 18V21.5L14 24.5L5 21.5V18Z" fill="rgba(255,255,255,0.22)" stroke="${pal.hi}" stroke-width="1.2"/><path d="M14 4C14 4 8.5 8.5 8.5 13C8.5 16 11 18 14 18C17 18 19.5 16 19.5 13C19.5 10.5 18 8.8 16.5 7.5C16.5 9.8 15 10.8 14 10.8C14.8 8.5 14.6 6 14 4Z" fill="#f97316" stroke="#fef08a" stroke-width="1.2"/></svg>`;
      case 'book_light': // 3-2: 책 위 번개
        return `<svg ${w}><path d="M5 18L14 21L23 18V21.5L14 24.5L5 21.5V18Z" fill="rgba(255,255,255,0.22)" stroke="${pal.hi}" stroke-width="1.2"/><path d="M16 4L8.5 13H13.5L11.5 19L19.5 10H14.5L16 4Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
      case 'book_dark': // 3-3: 책 위 초승달
        return `<svg ${w}><path d="M5 18L14 21L23 18V21.5L14 24.5L5 21.5V18Z" fill="rgba(255,255,255,0.22)" stroke="${pal.hi}" stroke-width="1.2"/><path d="M19.5 12.5A6.2 6.2 0 1 1 12.2 5.2 4.8 4.8 0 0 0 19.5 12.5Z" fill="#c084fc" stroke="#f5d0fe" stroke-width="1.2"/></svg>`;
      case 'hourglass': // 스킬 4: 모래시계
        return `<svg ${w}><path d="M8 5H20L15 14L20 23H8L13 14L8 5Z" fill="rgba(232,121,249,0.25)" stroke="${pal.hi}" stroke-width="1.7" stroke-linejoin="round"/><line x1="7" y1="5" x2="21" y2="5" stroke="#fde047" stroke-width="2" stroke-linecap="round"/><line x1="7" y1="23" x2="21" y2="23" stroke="#fde047" stroke-width="2" stroke-linecap="round"/></svg>`;
      case 'magic_wand': // 스킬 4-2: 마법 지팡이 + 폭발
        return `<svg ${w}><line x1="7" y1="21" x2="18" y2="10" stroke="${pal.hi}" stroke-width="2.2" stroke-linecap="round"/><polygon points="19,5 20.5,8.5 24,10 20.5,11.5 19,15 17.5,11.5 14,10 17.5,8.5" fill="#fde047" stroke="#fff" stroke-width="0.9"/></svg>`;
      case 'dual_sword': // 스킬 4-1: X자 쌍검
        return `<svg ${w}><path d="M7 7L21 21M21 7L7 21" stroke="${pal.main}" stroke-width="2.2" stroke-linecap="round"/><path d="M6 17L11 22M22 17L17 22" stroke="${pal.hi}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      case 'hero_bust': // 영웅 1, 5-1~8-1: 영웅 실루엣 + 빛
        return `<svg ${w}><circle cx="14" cy="9" r="3.6" fill="${pal.hi}"/><path d="M7 22C7 17.2 10 14.5 14 14.5C18 14.5 21 17.2 21 22" fill="${pal.main}" stroke="${pal.hi}" stroke-width="1.4" stroke-linecap="round"/><path d="M6 12L10 14M22 12L18 14" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/></svg>`;
      case 'hero_duo': // 영웅 4-1, 4-2: 영웅 2인
        return `<svg ${w}><circle cx="10.5" cy="9.5" r="2.8" fill="${pal.main}"/><path d="M5.5 21C5.5 17.2 7.5 15 10.5 15C13.5 15 15.5 17.2 15.5 21" fill="rgba(74,222,128,0.4)" stroke="${pal.main}" stroke-width="1.3"/><circle cx="18" cy="10.5" r="2.6" fill="${pal.hi}"/><path d="M13.5 21C13.5 17.5 15.3 15.8 18 15.8C20.7 15.8 22.5 17.5 22.5 21" fill="${pal.main}" stroke="${pal.hi}" stroke-width="1.3"/></svg>`;
      case 'hero_elem3': // 영웅 5~8: 영웅 + 3속성 구슬
        return `<svg ${w}><circle cx="14" cy="12" r="3" fill="${pal.hi}"/><path d="M8.5 22.5C8.5 18.5 10.8 16.5 14 16.5C17.2 16.5 19.5 18.5 19.5 22.5" fill="${pal.main}" stroke="${pal.hi}" stroke-width="1.2"/><circle cx="14" cy="5.5" r="2.1" fill="#f97316"/><circle cx="7" cy="9.5" r="2.1" fill="#38bdf8"/><circle cx="21" cy="9.5" r="2.1" fill="#c084fc"/></svg>`;
      case 'hero_orb': // 영웅 4: 강타 게이지 구체
        return `<svg ${w}><circle cx="14" cy="14" r="8.5" fill="rgba(74,222,128,0.28)" stroke="${pal.hi}" stroke-width="1.7"/><path d="M10 14H18M14 10V18" stroke="#fde047" stroke-width="2" stroke-linecap="round"/></svg>`;
      default:
        return `<svg ${w}><polygon points="14,4 22,14 14,24 6,14" fill="rgba(255,255,255,0.16)" stroke="${pal.main}" stroke-width="1.6"/></svg>`;
    }
  }

  // 인게임 3탭(기본 · 스킬 · 영웅) 48개 전 노드 정식 명칭 & 실제 CP 비용(관문 1/5/10/20/30/50/70/90 · 노드 3/7/10/15/25/40/60/80) 정밀 반영
  function buildBasicTraitTreeDef() {
    const mk = (id, name, shortName, max, cost, icon, role, statName, perLv, unit = '%', extraNote = '') => ({
      id, name, shortName, max, cost, icon, role, statName, perLv, unit, extraNote, cur: 0, isExtra: false, extraStage: 0
    });
    return {
      basic: [
        [mk('b_g1','일반 특성 1','공속 +30%',1,1,'spd_slash','core','공격속도 증가',30,'%')],
        [mk('b_2a','일반 특성 1-1','공격력',20,3,'atk_sword','core','공격력 증가',12.5,'%'),
         mk('b_2b','일반 특성 1-2','체력',20,3,'hp_heart','skip','체력 증가',2.5,'%','생존용(미투자)')],
        [mk('b_g2','일반 특성 2','시작 강타',1,5,'aura_man','core','전투 시작 시 강타 즉시 발동',1,'회')],
        [mk('b_4a','일반 특성 2-1','크리 확률',20,7,'crit_burst','core','크리티컬 확률 증가',0.5,'%'),
         mk('b_4b','일반 특성 2-2','크리 피해',20,7,'crit_dice','skip','크리티컬 피해 증가',1.5,'%','합연산 미미 ➔ 전 직업 미투자')],
        [mk('b_g3','일반 특성 3','강타게이지+1',1,10,'vortex','core','스킬 사용 시 강타 게이지',1,'')],
        [mk('b_6a','일반 특성 3-1','강타 피해',20,10,'strike_arc','reaper_early','강타 피해량 증가',25,'%','사신 필수'),
         mk('b_6b','일반 특성 3-2','게이지 감소',20,10,'aura_man','reaper_early','강타 게이지 감소',0.25,'','사신 필수'),
         mk('b_6c','일반 특성 3-3','방어도 무시',20,10,'def_break','non_reaper_early','방어도 무시',15,'','앜메·닼로 필수')],
        [mk('b_g4','일반 특성 4','평타3회 추가',1,20,'multi_x','core','기본 공격 3회 시 추가 발동',1,'회')],
        [mk('b_8a','일반 특성 4-1','평타 공증',20,15,'three_blades','skip','기본 공격 시 공격력 증가(5초·5중첩)',50,'%','미투자'),
         mk('b_8b','일반 특성 4-2','평타 크피',20,15,'spark_star','core','기본 공격 시 크리티컬 피해 증가(5초·5중첩)',1,'%'),
         mk('b_8c','일반 특성 4-3','평타 체회',20,15,'vamp_jaw','skip','기본 공격 시 체력 회복',500,'','생존용(미투자)')],
        [mk('b_g5','일반 특성 5','최종피해 50%',1,30,'eye_orb','core','기본 공격 시 5초간 최종 피해 증가(5중첩)',50,'%')],
        [mk('b_10a','일반 특성 5-1','강타 피해 I',20,25,'strike_arc','basic_dmg','강타 피해량 증가',50,'%','사신 주력'),
         mk('b_10b','일반 특성 5-2','모든 피해 I',20,25,'all_emblem','basic_all','모든 피해량 증가',125,'%')],
        [mk('b_g6','일반 특성 6','최종피해 150%',1,50,'eye_orb','core','기본 공격 시 5초간 최종 피해 증가(5중첩)',150,'%')],
        [mk('b_12a','일반 특성 6-1','강타 피해 II',20,40,'strike_arc','basic_dmg','강타 피해량 증가',150,'%','사신 주력'),
         mk('b_12b','일반 특성 6-2','모든 피해 II',20,40,'all_emblem','basic_all','모든 피해량 증가',250,'%')],
        [mk('b_g7','일반 특성 7','일반몹 고뎀2%',1,70,'skull_sword','core','모든 공격 시 일반 몬스터 고정 피해',2,'%')],
        [mk('b_14a','일반 특성 7-1','특성 강타 I',20,60,'strike_arc','basic_trait_dmg','특성 강타 피해량 증가',15,'%','사신 전용 · 전환 미적용'),
         mk('b_14b','일반 특성 7-2','모든 피해 III',20,60,'all_emblem','basic_all','모든 피해량 증가',500,'%')],
        [mk('b_g8','일반 특성 8','최종피해 500%',1,90,'eye_orb','core','기본 공격 시 5초간 최종 피해 증가(5중첩)',500,'%')],
        [mk('b_16a','일반 특성 8-1','특성 강타 II',40,80,'strike_arc','basic_trait_dmg','특성 강타 피해량 증가',35,'%','사신 전용 · 전환 미적용'),
         mk('b_16b','일반 특성 8-2','모든 피해 IV',40,80,'all_emblem','basic_all','모든 피해량 증가',800,'%')]
      ],
      skill: [
        [mk('s_g1','스킬 특성 1','방무 +100',1,1,'def_break','core','방어도 무시',100,'')],
        [mk('s_2a','스킬 특성 1-1','공격력',20,3,'atk_sword','core','공격력 증가',12.5,'%'),
         mk('s_2b','스킬 특성 1-2','초당 체회',20,3,'drop_heal','skip','초당 체력 회복 증가',0.25,'%','생존용(미투자)')],
        [mk('s_g2','스킬 특성 2','스피증 +200%',1,5,'skill_flame','core','스킬 피해량 증가',200,'%')],
        [mk('s_4a','스킬 특성 2-1','적중 방무',20,7,'def_break','skip','스킬 적중 시 방어도 무시',25,'','미투자 (2-2 상태이상 피해 투자!)'),
         mk('s_4b','스킬 특성 2-2','상태이상 스피',20,7,'status_q','core','상태이상에 걸린 적에게 주는 스킬 피해량',2.5,'%','전 직업 공통 필수 투자!')],
        [mk('s_g3','스킬 특성 3','모속피 +100%',1,10,'spellbook','core','모든 속성 피해량 증가',100,'%')],
        [mk('s_6f','스킬 특성 3-1','화염 속피',20,10,'book_fire','elem_fire','화염 속성 피해량 증가',2.5,'%','3차 Lv.30+ 전속성 투자'),
         mk('s_6l','스킬 특성 3-2','번개 속피',20,10,'book_light','elem_light','번개 속성 피해량 증가',2.5,'%','3차 Lv.30+ 전속성 투자'),
         mk('s_6d','스킬 특성 3-3','어둠 속피',20,10,'book_dark','elem_dark','어둠 속성 피해량 증가',2.5,'%','3차 Lv.30+ 전속성 투자')],
        [mk('s_g4','스킬 특성 4','강타 쿨감 5%',1,20,'hourglass','core','강타 사용 시 스킬 쿨타임 감소',5,'%')],
        [mk('s_8a','스킬 특성 4-1','스킬 공증',20,15,'dual_sword','skip','스킬 사용 시 공격력 증가(5초·5중첩)',50,'%','미투자'),
         mk('s_8b','스킬 특성 4-2','스킬 크피',20,15,'magic_wand','core','스킬 사용 시 크리티컬 피해 증가(5초·5중첩)',1,'%'),
         mk('s_8c','스킬 특성 4-3','스킬 체증',20,15,'hp_heart','skip','스킬 사용 시 체력 증가',25000,'','생존용(미투자)')],
        [mk('s_g5','스킬 특성 5','최종피해 50%',1,30,'eye_book','core','스킬 사용 시 5초간 최종 피해 증가(5중첩)',50,'%')],
        [mk('s_10a','스킬 특성 5-1','스킬 피해 I',20,25,'skill_flame','skill_dmg','스킬 피해량 증가',50,'%','사신·닼로 3차 Lv.10+ 전환 적용!'),
         mk('s_10b','스킬 특성 5-2','모든 피해 I',20,25,'all_emblem','skill_all','모든 피해량 증가',125,'%')],
        [mk('s_g6','스킬 특성 6','최종피해 150%',1,50,'eye_book','core','스킬 사용 시 5초간 최종 피해 증가(5중첩)',150,'%')],
        [mk('s_12a','스킬 특성 6-1','스킬 피해 II',20,40,'skill_flame','skill_dmg','스킬 피해량 증가',150,'%','사신·닼로 3차 Lv.10+ 전환 적용!'),
         mk('s_12b','스킬 특성 6-2','모든 피해 II',20,40,'all_emblem','skill_all','모든 피해량 증가',250,'%')],
        [mk('s_g7','스킬 특성 7','최종피해 350%',1,70,'eye_book','core','스킬 사용 시 5초간 최종 피해 증가(5중첩)',350,'%')],
        [mk('s_14a','스킬 특성 7-1','특성 스킬 I',20,60,'skill_flame','skill_trait_dmg','특성 스킬 피해량 증가',15,'%','아크메이지 핵심 · 사신 3차 Lv.10+ 전환 시 모피증보다 우선 투자!'),
         mk('s_14b','스킬 특성 7-2','모든 피해 III',20,60,'all_emblem','skill_all','모든 피해량 증가',500,'%')],
        [mk('s_g8','스킬 특성 8','최종피해 500%',1,90,'eye_book','core','스킬 사용 시 5초간 최종 피해 증가(5중첩)',500,'%')],
        [mk('s_16a','스킬 특성 8-1','특성 스킬 II',40,80,'skill_flame','skill_trait_dmg','특성 스킬 피해량 증가',35,'%','아크메이지 핵심 · 사신 3차 Lv.10+ 전환 시 모피증보다 우선 투자!'),
         mk('s_16b','스킬 특성 8-2','모든 피해 IV',40,80,'all_emblem','skill_all','모든 피해량 증가',800,'%')]
      ],
      hero: [
        [mk('h_g1','영웅 특성 1','영스피 +200%',1,1,'hero_bust','core','영웅 스킬 피해량 증가',200,'%')],
        [mk('h_2a','영웅 특성 1-1','공격력',20,3,'atk_sword','core','공격력 증가',25,'%'),
         mk('h_2b','영웅 특성 1-2','체력',20,3,'hp_heart','skip','체력 증가',7.5,'%','생존용(미투자)')],
        [mk('h_g2','영웅 특성 2','영웅공속+20%',1,5,'spd_slash','core','영웅 공격속도 증가',20,'%')],
        [mk('h_4a','영웅 특성 2-1','영웅 방무',20,7,'def_break','core','영웅 스킬 적중 시 방어도 무시(5초·5중첩)',100,''),
         mk('h_4b','영웅 특성 2-2','영웅 체회',20,7,'drop_heal','skip','영웅 스킬 사용 시 체력 회복',0.25,'%','생존용(미투자)')],
        [mk('h_g3','영웅 특성 3','최피증 +100%',1,10,'eye_orb','core','최종 피해량 증가',100,'%')],
        [mk('h_6f','영웅 특성 3-1','화염 속피',20,10,'book_fire','elem_fire','화염 속성 피해량 증가',2.5,'%','3차 Lv.30+ 전속성 투자'),
         mk('h_6l','영웅 특성 3-2','번개 속피',20,10,'book_light','elem_light','번개 속성 피해량 증가',2.5,'%','3차 Lv.30+ 전속성 투자'),
         mk('h_6d','영웅 특성 3-3','어둠 속피',20,10,'book_dark','elem_dark','어둠 속성 피해량 증가',2.5,'%','3차 Lv.30+ 전속성 투자')],
        [mk('h_g4','영웅 특성 4','강타게이지+6',1,20,'hero_orb','core','영웅 스킬 사용 시 강타 게이지 증가',6,'')],
        [mk('h_8a','영웅 특성 4-1','영웅 공증',20,15,'hero_duo','skip','영웅 스킬 사용 시 공격력 증가(5초·5중첩)',50,'%','미투자'),
         mk('h_8b','영웅 특성 4-2','영웅 크피',20,15,'spark_star','core','영웅 스킬 사용 시 크리티컬 피해 증가(5초·5중첩)',1,'%'),
         mk('h_8c','영웅 특성 4-3','영웅 최피증',20,15,'dual_sword','reaper_early','영웅 스킬 사용 시 최종 피해 증가(5중첩)',1,'%','앜메·닼로 미투자 (남는 CP는 모피증!)')],
        [mk('h_g5','영웅 특성 5','모속피 50%',1,30,'hero_elem3','core','영웅 스킬 사용 시 5초간 모든 속성 피해 증가(5중첩)',50,'%')],
        [mk('h_10a','영웅 특성 5-1','영스피 I',20,25,'hero_bust','hero_dmg','영웅 스킬 피해량 증가',50,'%','아크메이지 3차 Lv.10+ 전환 적용!'),
         mk('h_10b','영웅 특성 5-2','모든 피해 I',20,25,'all_emblem','hero_all','모든 피해량 증가',125,'%')],
        [mk('h_g6','영웅 특성 6','모속피 150%',1,50,'hero_elem3','core','영웅 스킬 사용 시 5초간 모든 속성 피해 증가(5중첩)',150,'%')],
        [mk('h_12a','영웅 특성 6-1','영스피 II',20,40,'hero_bust','hero_dmg','영웅 스킬 피해량 증가',150,'%','아크메이지 3차 Lv.10+ 전환 적용!'),
         mk('h_12b','영웅 특성 6-2','모든 피해 II',20,40,'all_emblem','hero_all','모든 피해량 증가',250,'%')],
        [mk('h_g7','영웅 특성 7','모속피 350%',1,70,'hero_elem3','core','영웅 스킬 사용 시 5초간 모든 속성 피해 증가(5중첩)',350,'%')],
        [mk('h_14a','영웅 특성 7-1','특성 영스피 I',20,60,'hero_bust','hero_trait_dmg','특성 영웅 스킬 피해량 증가',15,'%','⚠️ 다크로드 전용! (전환 미적용 ➔ 아크메이지 미투자)'),
         mk('h_14b','영웅 특성 7-2','모든 피해 III',20,60,'all_emblem','hero_all','모든 피해량 증가',500,'%')],
        [mk('h_g8','영웅 특성 8','모속피 500%',1,90,'hero_elem3','core','영웅 스킬 사용 시 5초간 모든 속성 피해 증가(5중첩)',500,'%')],
        [mk('h_16a','영웅 특성 8-1','특성 영스피 II',40,80,'hero_bust','hero_trait_dmg','특성 영웅 스킬 피해량 증가',35,'%','⚠️ 다크로드 전용! (전환 미적용 ➔ 아크메이지 미투자)'),
         mk('h_16b','영웅 특성 8-2','모든 피해 IV',40,80,'all_emblem','hero_all','모든 피해량 증가',800,'%')]
      ]
    };
  }

  function formatBtraitNodeEffectText(n) {
    const curVal = +(n.perLv * n.cur).toFixed(2);
    const maxVal = +(n.perLv * n.max).toFixed(2);
    const fmt = v => (Math.abs(v) >= 1000 ? v.toLocaleString() : String(v));
    const perTxt = `${fmt(n.perLv)}${n.unit}`;
    const curTxt = `${fmt(curVal)}${n.unit}`;
    const maxTxt = `${fmt(maxVal)}${n.unit}`;
    const note = n.extraNote ? ` · <span style="color:#fde047;">${n.extraNote}</span>` : '';
    if (n.max === 1) return `${n.statName} <strong style="color:#6ee7b7;">+${maxTxt}</strong>${note}`;
    return `${n.statName}: 현재 <strong style="color:#6ee7b7;">+${curTxt}</strong> <small style="color:#94a3b8;">(1포인트당 +${perTxt} / 만렙 +${maxTxt})</small>${note}`;
  }

  function simulateBasicTraitCP() {
    const lv = Math.max(10000, Math.min(50000, parseInt(basicTraitState.lv, 10) || 10000));
    let remCP = lv;
    const job = currentRuneJob || 'reaper';
    const elem = currentRuneElem || 'fire';
    const { job3Lv10, job3Lv30 } = basicTraitState;
    const trees = buildBasicTraitTreeDef();

    const allNodes = [...trees.basic.flat(), ...trees.skill.flat(), ...trees.hero.flat()];
    const byId = Object.fromEntries(allNodes.map(n => [n.id, n]));
    const byRole = (r) => allNodes.filter(n => n.role === r);
    const investNode = (node, extraStage = 0, maxCap = null) => {
      if (!node) return;
      const lim = maxCap !== null ? Math.min(node.max, maxCap) : node.max;
      while (node.cur < lim && remCP >= node.cost) {
        node.cur++;
        remCP -= node.cost;
        if (extraStage > 0) {
          node.isExtra = true;
          if (!node.extraStage) node.extraStage = extraStage;
        }
      }
    };

    // 1. 상반부(1~5관문) 필수 관문 + 초반 공통 딜 노드 + 직업별 3단계
    const LOWER_GATES = new Set(['b_g6','b_g7','b_g8','s_g6','s_g7','s_g8','h_g6','h_g7','h_g8']);
    byRole('core').filter(n => !LOWER_GATES.has(n.id)).forEach(n => investNode(n, 0));
    if (job === 'reaper') byRole('reaper_early').forEach(n => investNode(n, 0));
    else byRole('non_reaper_early').forEach(n => investNode(n, 0));

    // 2. 속성 피해량 (3차 Lv.30+면 3속성 전부, 미만이면 주속성만!)
    if (job3Lv30) {
      ['elem_fire', 'elem_light', 'elem_dark'].forEach(r => byRole(r).forEach(n => investNode(n, 0)));
    } else {
      byRole('elem_' + elem).forEach(n => investNode(n, 0));
    }

    // 3. 하반부 관문(6·7·8) 순차 해금 — 반드시 전 단계 -1 또는 -2 중 하나를 20/20 MAX 찍어야 다음 관문 개방!
    const activeLeftRoles = new Set(
      job === 'reaper'
        ? ['basic_dmg', 'basic_trait_dmg', ...(job3Lv10 ? ['skill_dmg', 'skill_trait_dmg'] : [])]
        : (job === 'mage'
          ? ['skill_dmg', 'skill_trait_dmg', ...(job3Lv10 ? ['hero_dmg'] : [])]
          : ['hero_dmg', 'hero_trait_dmg', ...(job3Lv10 ? ['skill_dmg'] : [])])
    );
    const tabOrder = job === 'reaper' ? ['basic', 'skill', 'hero'] : (job === 'mage' ? ['skill', 'hero', 'basic'] : ['hero', 'skill', 'basic']);

    tabOrder.forEach(tabKey => {
      const rows = trees[tabKey];
      [[9, 10], [11, 12], [13, 14]].forEach(([prevRowIdx, gateRowIdx]) => {
        const prevGate = rows[prevRowIdx - 1][0];
        if (prevGate.cur < 1) return;
        const pair = rows[prevRowIdx];
        const gate = rows[gateRowIdx][0];
        const bridge = activeLeftRoles.has(pair[0].role) ? pair[0] : pair[1];
        investNode(bridge, 0);
        if (bridge.cur >= bridge.max && gate.cur < 1) investNode(gate, 0, 1);
      });
    });

    // 4. 8관문이 열린 주력 / 전환 탭의 8-1 (특성 피해 II · 40/40) 최우선 마스터!
    if (job === 'reaper') {
      if (trees.basic[14][0].cur >= 1) investNode(trees.basic[15][0], 0);
      if (job3Lv10 && trees.skill[14][0].cur >= 1) investNode(trees.skill[15][0], 0);
    } else if (job === 'mage') {
      if (trees.skill[14][0].cur >= 1) investNode(trees.skill[15][0], 0);
    } else {
      if (trees.hero[14][0].cur >= 1) investNode(trees.hero[15][0], 0);
    }

    // 5. 남는 CP 1순위: [모든 피해량(-2)] — 1CP당 효율 최고 순 (8-2 ➔ 7-2 ➔ 6-2 ➔ 5-2)
    const allDmgOrderTabs = job === 'reaper' ? ['hero', 'skill', 'basic'] : (job === 'mage' ? ['basic', 'hero', 'skill'] : ['basic', 'skill', 'hero']);
    const overflowCandidates = [];
    allDmgOrderTabs.forEach((tabKey, tIdx) => {
      const rows = trees[tabKey];
      [15, 13, 11, 9].forEach(rIdx => {
        if (rows[rIdx - 1][0].cur >= 1) {
          const allNode = rows[rIdx][1];
          if (allNode.cur < allNode.max) {
            overflowCandidates.push({ node: allNode, rate: allNode.perLv / allNode.cost, tabPri: tIdx });
          }
        }
      });
    });
    overflowCandidates.sort((a, b) => (b.rate - a.rate) || (a.tabPri - b.tabPri));
    overflowCandidates.forEach(item => investNode(item.node, 1));

    // 6~8. 모피증 12칸 100% 완료 후 남는 CP 순차 최적화 (이전 단계 완료 전 잔여 CP 유출 방지!)
    const allDmgDone = allNodes.filter(n => n.role.endsWith('_all')).every(n => n.cur >= n.max);
    const gateReq = {
      b_10a:'b_g5', b_12a:'b_g6', b_14a:'b_g7', b_16a:'b_g8',
      s_10a:'s_g5', s_12a:'s_g6', s_14a:'s_g7', s_16a:'s_g8',
      h_10a:'h_g5', h_12a:'h_g6', h_14a:'h_g7', h_16a:'h_g8'
    };
    const investSeq = (ids, stage) => {
      for (const id of ids) {
        const g = gateReq[id];
        if (g && (!byId[g] || byId[g].cur < 1)) continue;
        const nd = byId[id];
        if (!nd) continue;
        investNode(nd, stage);
        if (nd.cur < nd.max) return false;
      }
      return true;
    };

    let postPhase = allDmgDone ? 1 : 0; // 0: 모피증 진행중 | 1: 딜·유틸 | 2: 생존 | 3: 비주력 올마스터 | 4: 전체 올마스터(40,728)
    if (allDmgDone) {
      // 6단계(extraStage=2): 유효 딜·유틸 (최피증 ➔ 방무 CP효율순 ➔ 쿨감연동 게이지 ➔ 4-1 합연산 공증 업타임순 ➔ 크피)
      const postDpsIds = job === 'reaper'
        ? ['s_4a', 'b_6c', 'b_8a', 's_8a', 'h_8a', 'b_4b']
        : (job === 'mage'
          ? ['h_8c', 's_4a', 'b_6b', 'b_8a', 's_8a', 'h_8a', 'b_4b']
          : ['h_8c', 's_4a', 'b_6b', 'b_8a', 'h_8a', 's_8a', 'b_4b']);
      if (investSeq(postDpsIds, 2)) {
        postPhase = 2;
        // 7단계(extraStage=3): 생존 체력·회복 (체력% 효율순 ➔ %회복 ➔ 고정 체력/회복)
        const survIds = ['h_2b', 'b_2b', 's_2b', 'h_4b', 's_8c', 'b_8c'];
        if (investSeq(survIds, 3)) {
          postPhase = 3;
          // 8단계(extraStage=4): 잉여 CP 비주력/전환 미적용 노드 올마스터
          const fillIds = job === 'reaper'
            ? ['h_12a', 'h_10a', 'h_16a', 'h_14a']
            : (job === 'mage'
              ? ['h_16a', 'h_14a', 'b_12a', 'b_6a', 'b_10a', 'b_16a', 'b_14a']
              : ['s_16a', 's_14a', 'b_12a', 'b_6a', 'b_10a', 'b_16a', 'b_14a']);
          const fillOk = investSeq(fillIds, 4);
          if (fillOk) {
            // 3차 토글 OFF 등으로 미투자된 노드가 남아있으면 마무리 투자
            for (const nd of allNodes) {
              const g = gateReq[nd.id];
              if (g && (!byId[g] || byId[g].cur < 1)) continue;
              if (nd.cur < nd.max) {
                investNode(nd, 4);
                if (nd.cur < nd.max) break;
              }
            }
          }
          if (allNodes.every(n => n.cur >= n.max)) postPhase = 4;
        }
      }
    }

    const overflowRole = job === 'reaper' ? 'basic_all' : (job === 'mage' ? 'skill_all' : 'hero_all');
    const tabCP = {};
    ['basic', 'skill', 'hero'].forEach(k => {
      tabCP[k] = trees[k].flat().reduce((acc, n) => acc + n.cur * n.cost, 0);
    });
    return { lv, totalCP: lv, usedCP: lv - remCP, remCP, trees, tabCP, overflowRole, allDmgDone, postPhase };
  }

  function setBasicTraitLv(val) {
    basicTraitState.lv = Math.max(10000, Math.min(50000, parseInt(val, 10) || 10000));
    const inp = document.getElementById('bt_char_lv_input');
    if (inp) inp.value = String(basicTraitState.lv);
    saveBasicTraitState();
    renderBasicTraitAll();
    triggerAutoSave();
  }

  function onBasicTraitLvInput(val) {
    const n = parseInt(val, 10);
    if (isNaN(n)) return;
    basicTraitState.lv = Math.max(10000, Math.min(50000, n));
    if (n >= 10000) {
      saveBasicTraitState();
      triggerAutoSave();
    }
    renderBasicTraitAll();
  }

  function onBasicTraitLvBlur(el) {
    const n = parseInt(el.value, 10);
    const fixed = isNaN(n) || n < 10000 ? 10000 : Math.min(50000, n);
    basicTraitState.lv = fixed;
    el.value = String(fixed);
    saveBasicTraitState();
    renderBasicTraitAll();
    triggerAutoSave();
  }

  function onBasicTraitCondChange() {
    basicTraitState.job3Lv10 = document.getElementById('bt_chk_job3_lv10')?.checked ?? true;
    basicTraitState.job3Lv30 = document.getElementById('bt_chk_job3_lv30')?.checked ?? true;
    saveBasicTraitState();
    renderBasicTraitAll();
    triggerAutoSave();
  }

  function switchBasicTraitSubTab(tab) {
    basicTraitState.subTab = tab;
    saveBasicTraitState();
    renderBasicTraitAll();
  }

  function showBasicTraitNodeById(nodeId) {
    const n = (window._latestBtraitNodesMap || {})[nodeId];
    const bar = document.getElementById('btrait_node_info_bar');
    if (!n || !bar) return;
    const stMeta = {
      1: { bCol:'#38bdf8', tCol:'#7dd3fc', bg:'#0284c7', lbl:'남는 CP 1순위 · 모피증' },
      2: { bCol:'#10b981', tCol:'#6ee7b7', bg:'#059669', lbl:'모피증 완료 후 1순위 · 딜/유틸' },
      3: { bCol:'#a855f7', tCol:'#d8b4fe', bg:'#7e22ce', lbl:'모피증 완료 후 2순위 · 생존' },
      4: { bCol:'#94a3b8', tCol:'#cbd5e1', bg:'#475569', lbl:'잉여 CP · 비주력 올마스터' }
    }[n.extraStage || 0];
    bar.style.borderColor = stMeta ? stMeta.bCol : '#fde047';
    const tagHtml = stMeta ? ` <span class="mini-tag" style="background:${stMeta.bg};color:#fff;">${stMeta.lbl}</span>` : '';
    bar.innerHTML = `<strong style="color:${stMeta ? stMeta.tCol : '#fde047'};">${n.name} (${n.cur}/${n.max} · 레벨당 ${n.cost} CP)</strong>${tagHtml}<div style="color:#e2e8f0; margin-top:3px;">${formatBtraitNodeEffectText(n)}</div>`;
  }

  function renderBasicTraitAll() {
    const job = currentRuneJob || 'reaper';
    const lvInp = document.getElementById('bt_char_lv_input');
    if (lvInp && document.activeElement !== lvInp) lvInp.value = String(basicTraitState.lv);
    ['reaper', 'mage', 'lord'].forEach(j => document.getElementById('bt_job_' + j)?.classList.toggle('selected', j === job));
    ['fire', 'light', 'dark'].forEach(e => document.getElementById('bt_elem_' + e)?.classList.toggle('selected', e === currentRuneElem));

    const chk10 = document.getElementById('bt_chk_job3_lv10');
    const chk30 = document.getElementById('bt_chk_job3_lv30');
    if (chk10) chk10.checked = Boolean(basicTraitState.job3Lv10);
    if (chk30) chk30.checked = Boolean(basicTraitState.job3Lv30);

    const sub10 = document.getElementById('bt_sub_job3_lv10');
    if (sub10) {
      sub10.innerText = job === 'mage'
        ? '영웅 5-1(+1,000%) · 6-1(+3,000%)만 추가 투자 ("특성" 붙은 7-1·8-1 제외!)'
        : (job === 'reaper'
          ? '스킬피해(5-1·6-1) + 특성 스킬피해(7-1·8-1)를 모피증보다 최우선 투자!'
          : '스킬 5-1(+1,000%) · 6-1(+3,000%)만 추가 투자 ("특성" 붙은 7-1·8-1 제외!)');
    }

    const sim = simulateBasicTraitCP();
    window._latestBtraitNodesMap = {};
    [...sim.trees.basic.flat(), ...sim.trees.skill.flat(), ...sim.trees.hero.flat()].forEach(n => { window._latestBtraitNodesMap[n.id] = n; });

    const tab = basicTraitState.subTab || 'basic';
    const tabKr = tab === 'basic' ? '기본 특성' : (tab === 'skill' ? '스킬 특성' : '영웅 특성');
    const jobKr = job === 'reaper' ? '사신' : (job === 'mage' ? '아크메이지' : '다크로드');

    const win = document.getElementById('btrait_window_wrap');
    if (win) win.className = `btrait-window tab-${tab}`;
    const head = document.getElementById('btrait_board_head');

    const setT = (id, t) => { const e = document.getElementById(id); if (e) e.innerText = t; };
    setT('btrait_stat_total', sim.totalCP.toLocaleString());
    setT('btrait_stat_used', sim.usedCP.toLocaleString());
    setT('btrait_stat_rem', sim.remCP.toLocaleString());
    const totalAllDmgPct = [...sim.trees.basic.flat(), ...sim.trees.skill.flat(), ...sim.trees.hero.flat()]
      .filter(n => n.role.endsWith('_all')).reduce((acc, n) => acc + n.cur * n.perLv, 0);
    if (head) head.innerHTML = `성장 ▸ [${jobKr}] ${tabKr} 추천 트리 <span style="font-size:11.5px; color:#7dd3fc; font-weight:800; margin-left:6px;">(3탭 총 모피증 +${totalAllDmgPct.toLocaleString()}%)</span>`;
    setT('bt_tab_cp_basic', `${sim.tabCP.basic.toLocaleString()} CP`);
    setT('bt_tab_cp_skill', `${sim.tabCP.skill.toLocaleString()} CP`);
    setT('bt_tab_cp_hero',  `${sim.tabCP.hero.toLocaleString()} CP`);

    ['basic', 'skill', 'hero'].forEach(k => {
      const b = document.getElementById('bt_tab_' + k);
      if (b) b.className = 'btrait-tab-btn' + (k === tab ? ` active-${k}` : '');
    });

    const rows = sim.trees[tab] || [];
    const renderHalf = (sliceRows, title) => {
      const bodyRows = sliceRows.map((rowNodes, idx) => {
        const conn = idx === 0 ? '' : (rowNodes.length > 1 ? '<div class="btrait-conn-bracket"></div>' : '<div class="btrait-conn-line"></div>');
        const nodesHtml = rowNodes.map(n => {
          const exCls = n.extraStage === 1 ? 'is-extra'
            : (n.extraStage === 2 ? 'is-post-dps'
            : (n.extraStage === 3 ? 'is-post-surv'
            : (n.extraStage === 4 ? 'is-post-fill' : '')));
          const stCls = n.cur > 0 ? (`is-on ${exCls}`).trim() : 'is-off';
          return `<div class="btrait-node-wrap th-${tab} ${stCls}" onclick="showBasicTraitNodeById('${n.id}')">
            ${n.cost >= 25 ? `<span class="btrait-cost-tag">${n.cost}P</span>` : ''}
            <div class="btrait-hex"><div class="btrait-hex-inner">${getBtraitNodeSvg(n.icon, tab)}</div></div>
            <span class="btrait-lv-pill">${n.cur} / ${n.max}</span>
            <span class="btrait-node-name">${n.shortName}</span>
          </div>`;
        }).join('');
        return `${conn}<div class="btrait-row">${nodesHtml}</div>`;
      }).join('');
      return `<div class="btrait-half-box"><div style="font-size:11.5px; font-weight:900; color:#93c5fd; text-align:center; margin-bottom:8px; padding-bottom:5px; border-bottom:1px dashed #334155;">${title}</div>${bodyRows}</div>`;
    };

    const gridEl = document.getElementById('btrait_tree_2col');
    if (gridEl) {
      gridEl.innerHTML = renderHalf(rows.slice(0, 8), '상반부 (1 ~ 4단계 · 필수 관문 & 속성)') + renderHalf(rows.slice(8), '하반부 (5 ~ 8단계 · 25 / 40 / 60 / 80P 핵심)');
    }

    const tipEl = document.getElementById('btrait_summary_tip');
    if (tipEl) {
      const postDpsTxt = job === 'reaper'
        ? '스킬 2-1 적중방무(3.57/P) ➔ 일반 3-3 방무(1.50/P) ➔ 4-1 합연산 공증(평타➔스킬➔영웅) ➔ 일반 2-2 크피'
        : (job === 'mage'
          ? '영웅 4-3 영웅 최피증(5중첩) ➔ 스킬 2-1 적중방무 ➔ 일반 3-2 게이지(스킬4 쿨감) ➔ 4-1 합연산 공증(평타➔스킬➔영웅) ➔ 일반 2-2 크피'
          : '영웅 4-3 영웅 최피증(5중첩) ➔ 스킬 2-1 적중방무 ➔ 일반 3-2 게이지(스킬4 쿨감) ➔ 4-1 합연산 공증(평타➔영웅➔스킬) ➔ 일반 2-2 크피');
      const phaseBadge = sim.postPhase === 4
        ? `<span class="mini-tag" style="background:#059669; color:#fff; margin-left:6px;">전체 78노드 올마스터 완료 (40,728 CP)</span>`
        : (sim.allDmgDone
          ? `<span class="mini-tag" style="background:#0d9488; color:#fff; margin-left:6px;">모피증 MAX 완료 ➔ 추가 효율 투자 중</span>`
          : '');
      const baseLine = job === 'reaper'
        ? '① 3탭 하반부 관문(6·7·8) 해금 (기본 <code>5-1~7-1</code> · 스킬 <code>5-1~7-1</code> · 영웅 <code>5-2~7-2</code> 각 20/20) ➔ ② <strong>기본/스킬 8-1</strong> 마스터 ➔ ③ <span style="color:#7dd3fc; font-weight:800;">모피증(하늘)</span> <strong>8-2 ➔ 7-2 ➔ 6-2 ➔ 5-2</strong> 순 투자'
        : '① 3탭 하반부 관문(6·7·8) 해금 및 주력 <code>8-1</code> 마스터 ➔ ② <span style="color:#7dd3fc; font-weight:800;">모피증(하늘)</span> <strong>8-2 ➔ 7-2 ➔ 6-2 ➔ 5-2</strong> 순 투자';

      tipEl.innerHTML = `💡 <strong style="color:#fde047;">[${jobKr}] CP 자동 최적화 순서 (잔여 <strong style="color:#6ee7b7;">${sim.remCP.toLocaleString()}P</strong>)</strong>${phaseBadge}<br>
        • <strong>핵심 ~ 모피증 MAX:</strong> ${baseLine}<br>
        • <strong style="color:#6ee7b7;">모피증 완료 후 1순위(민트 · 딜/유틸):</strong> ${postDpsTxt}<br>
        • <strong style="color:#d8b4fe;">2순위(보라 · 생존):</strong> 체력%(영웅 1-2 ➔ 일반 1-2) ➔ %체회(스킬 1-2 ➔ 영웅 2-2) ➔ 고정 체력/체회(스킬 4-3 ➔ 일반 4-3) ➔ <span style="color:#cbd5e1;">3순위(은색): 잉여 CP 비주력 올마스터</span>`;
    }
  }

  // ==================== ☀️/🌙 다크 · 라이트 모드 (기기 자동 인식 + 수동 전환) ====================
  const THEME_PREF_KEY = 'shk_theme_pref_v1';
  let currentThemePref = 'auto'; // 'auto' | 'light' | 'dark'

  function applySiteThemeMode(pref) {
    currentThemePref = pref || 'auto';
    const sysLight = Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
    const isLight = (currentThemePref === 'light') || (currentThemePref === 'auto' && sysLight);

    document.documentElement.classList.toggle('theme-light', isLight);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#e2e8f0' : '#0b1120');

    ['auto', 'light', 'dark'].forEach(k => {
      document.getElementById('theme_btn_' + k)?.classList.toggle('active', k === currentThemePref);
    });

    const hintEl = document.getElementById('theme_mode_status_hint');
    if (hintEl) {
      hintEl.innerText = currentThemePref === 'auto'
        ? `기기 설정 자동 (${isLight ? '라이트' : '다크'})`
        : (isLight ? '라이트 모드 적용 중' : '다크 모드 적용 중');
    }
  }

  function setSiteThemeMode(pref) {
    try { localStorage.setItem(THEME_PREF_KEY, pref); } catch (e) {}
    applySiteThemeMode(pref);
  }

  function initThemeModeUI() {
    let saved = 'auto';
    try { saved = localStorage.getItem(THEME_PREF_KEY) || 'auto'; } catch (e) {}
    applySiteThemeMode(saved);
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: light)');
      const onSysChange = () => { if (currentThemePref === 'auto') applySiteThemeMode('auto'); };
      if (mq.addEventListener) mq.addEventListener('change', onSysChange);
      else if (mq.addListener) mq.addListener(onSysChange);
    }
  }

  // ==================== 📂 스마트 서랍 자동 숨김/펼침 (되돌아가기 · 테마 · 자동저장) ====================
  let drawerIdleTimer = null;
  let lastDrawerScrollY = 0;
  let themeDrawerAutoMuted = false;
  try { themeDrawerAutoMuted = localStorage.getItem('shk_theme_drawer_muted_v1') === '1'; } catch (e) {}

  function setBackDrawerFolded(folded) {
    const el = document.getElementById('floating_back_btn');
    const arr = document.getElementById('back_drawer_arrow');
    if (!el) return;
    el.classList.toggle('folded', Boolean(folded));
    if (arr) arr.innerText = folded ? '‹' : '›';
  }

  function setThemeDrawerFolded(folded) {
    const el = document.getElementById('floating_theme_widget');
    const arr = document.getElementById('theme_drawer_arrow');
    if (!el) return;
    el.classList.toggle('folded', Boolean(folded));
    if (arr) arr.innerText = folded ? '›' : '‹';
  }

  function setSaveDrawerFolded(folded) {
    const w = document.getElementById('floating_save_widget');
    const arr = document.getElementById('drawer_arrow_icon');
    if (!w) return;
    w.classList.toggle('folded', Boolean(folded));
    const isRight = w.classList.contains('dock-right');
    if (arr) arr.innerText = isRight ? (folded ? '←' : '→') : (folded ? '→' : '←');
  }

  function toggleBackDrawerManual(e) {
    if (e) e.stopPropagation();
    const el = document.getElementById('floating_back_btn');
    if (!el) return;
    const nextFold = !el.classList.contains('folded');
    setBackDrawerFolded(nextFold);
    if (!nextFold) scheduleDrawerAutoFold();
  }

  function toggleThemeDrawerManual(e) {
    if (e) e.stopPropagation();
    const el = document.getElementById('floating_theme_widget');
    if (!el) return;
    const nextFold = !el.classList.contains('folded');
    setThemeDrawerFolded(nextFold);
    if (nextFold) {
      themeDrawerAutoMuted = true;
      try { localStorage.setItem('shk_theme_drawer_muted_v1', '1'); } catch (err) {}
    } else {
      scheduleDrawerAutoFold();
    }
  }

  function scheduleDrawerAutoFold() {
    if (drawerIdleTimer) clearTimeout(drawerIdleTimer);
    drawerIdleTimer = setTimeout(() => {
      setBackDrawerFolded(true);
      setThemeDrawerFolded(true);
      setSaveDrawerFolded(true);
    }, 2200); // 스크롤 멈추거나 가만히 2.2초 지나면 자동으로 쏙 들어감
  }

  function initSmartFloatingDrawers() {
    lastDrawerScrollY = window.scrollY || 0;

    // 1) 스크롤 감지: 위쪽 스크롤 ➔ 되돌아가기 & (미음소거 시) 테마만 쏙 튀어나옴 / 아래쪽 스크롤 & 멈춤 ➔ 쏙 들어감
    window.addEventListener('scroll', () => {
      const curY = window.scrollY || 0;
      const dy = curY - lastDrawerScrollY;
      if (dy < -16) {
        const backBtn = document.getElementById('floating_back_btn');
        if (backBtn && backBtn.style.display !== 'none') setBackDrawerFolded(false);
        if (!themeDrawerAutoMuted) setThemeDrawerFolded(false);
      } else if (dy > 16) {
        // 아래로 스크롤: 3개 서랍 모두 쏙 접힘
        setBackDrawerFolded(true);
        setThemeDrawerFolded(true);
        setSaveDrawerFolded(true);
      }
      lastDrawerScrollY = curY;
      scheduleDrawerAutoFold();
    }, { passive: true });

    // 2) 메인창 아무 곳이나 한 번 터치/클릭하면 열려있는 서랍 즉시 쏙 접힘
    document.addEventListener('click', (e) => {
      const t = e.target;
      if (!t.closest('#floating_back_btn')) setBackDrawerFolded(true);
      if (!t.closest('#floating_theme_widget')) setThemeDrawerFolded(true);
      if (!t.closest('#floating_save_widget')) setSaveDrawerFolded(true);
    });
  }

  // =========================================================================
  // [SECTION 23] 스킬 & 영웅 자동 추천 도우미 (v.2.0.0 · 90종 원문 툴팁 · 좌/우 3-3-1)
  // =========================================================================
  const DECK_HELPER_STORAGE_KEY = 'shk_deck_helper_pref_v2';
  let deckHelperPref = {
    stageTier: 'auto',
    overgrowth: 'auto',
    curseRune: 'auto',
    gyeokhwa: 'auto',
    elemCreate10: 'auto',
    guardianType: 'trans',
    synPts: 'auto',
    showCompare: false,
    showRoadmap: false,
    quickTab: 'skill',
    quickGrade: 'mythic'
  };
  try {
    const rawDk = localStorage.getItem(DECK_HELPER_STORAGE_KEY);
    if (rawDk) deckHelperPref = { ...deckHelperPref, ...JSON.parse(rawDk), showCompare: false, showRoadmap: false };
  } catch (e) {}

  function saveDeckHelperPref() {
    try {
      const toSave = { ...deckHelperPref, showCompare: false, showRoadmap: false };
      localStorage.setItem(DECK_HELPER_STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {}
  }

  const DECK_DIFF_STATE = { prev: null, diffs: {} };

  // ---- 전 스킬(특급~신화 44종) & 영웅(특급~신화 42종) 공식 인게임 툴팁 DB ----
  // 형식: [방식, 기본핵심, [X3, X6, X9, X10], [X1각, X2각, X3각]]
  const DECK_SKILL_TOOLTIPS = {
    '전투태세': ['쿨 10초 · 버프', '5초간 공격력 +9,800% · 이속 +60%', ['쿨 -2초', '버프 +100%', '지속 +10초', '버프 +200%'], ['버프 증폭 +50%', '버프 증폭 +100%', '버프 증폭 +150%']],
    '불기둥': ['확률 15% · 화염', '3타 공격력 800%', ['방무 +1,000', '피해 +200%', '발동확률 +50%', '피해 +500%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '신속베기': ['확률 15% · 번개', '5타 공격력 480%', ['피해 +100%', '체력50%↑ 피해 +250%', '발동확률 +50%', '피해 +250%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '어둠낙뢰': ['쿨 4.3초 · 어둠', '3타 · 50% 혼돈(7초)', ['피해 +100%', '방무 +5,000', '상태이상 추가피해 +500%', '피해 +250%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '집중모드': ['쿨 15초 · 버프', '10초간 크리티컬 피해 +200%', ['지속 +5초', '버프 +100%', '전 스킬 쿨 -10%', '버프 +200%'], ['버프 증폭 +50%', '버프 증폭 +100%', '버프 증폭 +150%']],
    '불의 장막': ['쿨 7.8초 · 화염', '5초간 10타 지속 화염', ['발동 중 최피 +150%', '타수 +20', '피해 +300%', '피해 +900%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '뇌전폭풍': ['확률 10% · 번개', '2초간 20타 번개 소용돌이', ['피해 +100%', '발동확률 +50%', '피해 +300%', '피해 +1,200%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '어둠난무': ['쿨 8.5초 · 어둠', '5타 어둠 칼날', ['피해 +100%', '쿨 -3.4초', '상태이상 추가피해 +500%', '피해 +300%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '플레임 버스트': ['쿨 5.2초 · 화염', '70% 화상(12초)', ['피해 +100%', '상태이상 추가피해 +300%', '쿨 -3.3초', '피해 +300%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '번개섬광': ['쿨 4.5초 · 번개', '3타 번개 섬광', ['피해 +100%', '상태이상 추가피해 +300%', '쿨 -2.7초', '피해 +300%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '원소돌파': ['쿨 20초 · 버프', '5초간 모든 속성 피해 +750%', ['지속 +10초', '버프 +100%', '추가 최피 +500%', '버프 +300%'], ['최피 증폭 +500%', '최피 증폭 +1,500%', '시너지200↑ 최피 증폭 +3,000%']],
    '화염 토네이도': ['확률 5% · 화염', '5타 · 화상 추가피해 +300%', ['랜덤 +3회 시전', '방무 +10%', '상태추가피해 +1,000%', '피해 +300%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '썬더 슬래시': ['확률 10% · 번개', '3타 · 50% 감전(5초)', ['발동확률 +30%', '상태추가피해 +300%', '피해 +300%', '피해 +1,200%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '메테오': ['쿨 6.5초 · 화염', '100% 화상(10초)', ['상태추가피해 +200%', '랜덤 +5회 시전', '피해 +300%', '피해 +1,200%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '사신의 낫': ['쿨 7.2초 · 어둠', '5타 · 100% 혼돈(10초)', ['피해 +100%', '타수 +10', '상태추가피해 +500%', '피해 +700%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '썬더 스톰': ['쿨 15초 · 번개', '10타 · 감전 추가피해 +300%', ['방무 +10%', '추가 +5회 시전', '피해 +300%', '피해 +1,200%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '연쇄 낙뢰': ['쿨 6.2초 · 번개', '3타 연쇄 번개', ['타수 +3', '상태추가피해 +300%', '피해 +300%', '피해 +1,200%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '그림자 포효': ['쿨 13.5초 · 어둠', '혼돈 추가피해 +300% · 9돌 필수', ['방무 +10%', '타수 +2', '영구 망각(받피 +1,000%)', '피해 +300%'], ['망각 +1,000%', '적에게 혼돈 부여', '망각 +9,000% (총 111배)']],
    '어둠폭발': ['확률 5% · 어둠', '50% 혼돈(5초)', ['발동확률 +30%', '상태추가피해 +300%', '피해 +300%', '피해 +1,200%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '불벼락': ['쿨 12.5초 · 화염', '5타 · 9돌 열상(불 받피 +1,000%)', ['쿨 -2.5초', '방무 +10%', '영구 열상(화상 적 +1,000%)', '피해 +300%'], ['열상 +1,000%', '화상 상태이상 부여', '열상 +9,000% (원소창조 881배)']],
    '어둠 방출': ['확률 5% · 어둠', '5타 · 혼돈 추가피해 +300%', ['발동확률 +30%', '방무 +10%', '상태추가피해 +1,000%', '피해 +300%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '뇌전검무': ['쿨 10.5초 · 번개', '5타 · 9돌 과부하(번개 받피 +1,000%)', ['피해 +100%', '쿨 -4.2초', '영구 과부하(감전 적 +1,000%)', '피해 +700%'], ['과부하 +1,000%', '감전 상태이상 부여', '과부하 +9,000% (원소창조 881배)']],
    '심판의 인장': ['쿨 15초 · 버프', '10초간 최종 피해량 +2,200%', ['지속 +5초', '버프 +100%', '버프 +200%', '버프 +300%'], ['버프 증폭 +50%', '버프 증폭 +150%', '버프 증폭 +500%']],
    '암흑붕괴': ['쿨 12.8초 · 어둠', '3타 · 9돌 공포(어둠 받피 +1,000%)', ['방무 +10%', '쿨 -6초', '영구 공포(혼돈 적 +1,000%)', '피해 +300%'], ['공포 +1,000%', '혼돈 상태이상 부여', '공포 +9,000% (원소창조 881배)']],
    '환영나비': ['쿨 20초 · 버프', '상태이상 확률 +110% · 9돌 2상태이상', ['버프 +100%', '지속 +10초', '영구 취약(2상태↑ +1,000%)', '버프 +300%'], ['취약 +1,000%', '취약 +4,000%', '스킬각성합9↑ 취약 +18,000%']],
    '지옥불베기': ['확률 10% · 화염', '스킬 타격수 곱연산(×6.5) · 70% 화상(12초)', ['발동확률 +30%', '상태추가피해 +300%', '버프 +100%', '피해 +300%'], ['버프 +100%', '버프 증폭 +150%', '시너지100↑ 버프 증폭 +500%']],
    '썬더 익스큐션': ['확률 10% · 번개', '2차 번개 메인딜 (3타)', ['피해 +100%', '상태추가피해 +300%', '2차 전직 피해 +1,500%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '암영참': ['확률 10% · 어둠', '2차 어둠 메인딜 (3타)', ['상태추가피해 +100%', '타수 +6', '2차 전직 피해 +1,500%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '인페르노 크라운': ['확률 10% · 화염', '2차 화염 메인딜 (3타)', ['피해 +100%', '타수 +6', '2차 전직 피해 +1,500%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '레디언스': ['쿨 20초 · 버프', '표식 수호신 장착 시 최피 +2,600%', ['버프 +50%', '지속 +10초', '버프 +200%', '버프 +300%'], ['수호신3돌↑ 표식당 +100%', '6돌↑ 표식당 +250%', '9돌↑ 표식당 +1,000%']],
    '보이드 펄스': ['쿨 20초 · 어둠', '모든 영웅 스킬 피해(곱) +740%', ['버프 +50%', '지속 +10초', '피해 +300%', '버프 +300%'], ['버프 증폭 +50%', '버프 증폭 +150%', '시너지100↑ 버프 증폭 +500%']],
    '썬더 오빗': ['쿨 20초 · 번개', '모든 강타 피해(곱) +740%', ['버프 +50%', '지속 +10초', '피해 +300%', '버프 +300%'], ['버프 증폭 +50%', '버프 증폭 +150%', '시너지100↑ 버프 증폭 +500%']],
    '엘리멘탈 차지': ['쿨 20초 · 버프', '3차 속성 버프 추가피해(곱) +500%', ['버프 +50%', '지속 +10초', '버프 +100%', '버프 +250%'], ['버프 증폭 +100%', '2차 전직 증폭 +300%', '3차 전직 증폭 +500% (251배)']],
    '플레어 필라': ['확률 10% · 화염', '3차 화염 메인딜 (3타)', ['피해 +100%', '타수 +6', '3차 전직 피해 +3,000%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +200%', '3차 전직 증폭 +1,500%']],
    '볼트 스파이럴': ['확률 10% · 번개', '3차 번개 메인딜 (3타)', ['피해 +100%', '상태추가피해 +300%', '3차 전직 피해 +3,000%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +200%', '3차 전직 증폭 +1,500%']],
    '블랙 베일': ['확률 10% · 어둠', '3차 어둠 메인딜 (3타)', ['상태추가피해 +100%', '타수 +6', '3차 전직 피해 +3,000%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +200%', '3차 전직 증폭 +1,500%']],
    '오버드라이브': ['쿨 20초 · 버프', '10초간 패시브 효율 +500%', ['버프 +50%', '지속 +10초', '버프 +200%', '버프 +300%'], ['2차 전직 증폭 +100%', '3차 전직 증폭 +230%', '전직Lv.80 증폭 +500%']],
    '크림슨 웨이브': ['쿨 20초 · 출혈', '기본공격 시 출혈(받피 +460%)', ['고대낫4 버프 +75%', '지속 +10초', '고대오브4 버프 +200%', '고대장식4 버프 +500%'], ['영원낫 증폭 +100%', '영원오브 증폭 +250%', '영원장식 증폭 +600%']],
    '플레임 펄스': ['확률 10% · 보유효과', '3차 화염 보유효과 전용 (미장착 1각 필수)', ['피해 +100%', '발동확률 +50%', '상태추가피해 +1,200%', '피해 +700%'], ['(보유) 3차10%↑ 불피 +1,000% 곱', '(보유) 50%↑ 불피 +5,000% 곱', '(보유) 최대 시 불피 +24,000% 곱']],
    '썬더 펄스': ['확률 10% · 보유효과', '3차 번개 보유효과 전용 (미장착 1각 필수)', ['피해 +100%', '발동확률 +50%', '상태추가피해 +1,200%', '피해 +700%'], ['(보유) 3차10%↑ 번개피 +1,000% 곱', '(보유) 50%↑ 번개피 +5,000% 곱', '(보유) 최대 시 번개피 +24,000% 곱']],
    '다크 펄스': ['확률 10% · 보유효과', '3차 어둠 보유효과 전용 (미장착 1각 필수)', ['피해 +100%', '발동확률 +50%', '상태추가피해 +1,200%', '피해 +700%'], ['(보유) 3차10%↑ 어둠피 +1,000% 곱', '(보유) 50%↑ 어둠피 +5,000% 곱', '(보유) 최대 시 어둠피 +24,000% 곱']],
    '블레이즈 이럽션': ['확률 10% · 화염', '4차 화염 종결 메인딜 (3타)', ['피해 +100%', '타수 +6', '4차 전직 피해 +10,000%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +500%', '4차 전직 증폭 +5,000%']],
    '플라즈마 이럽션': ['확률 10% · 번개', '4차 번개 종결 메인딜 (3타)', ['피해 +100%', '상태추가피해 +300%', '4차 전직 피해 +10,000%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +500%', '4차 전직 증폭 +5,000%']],
    '어비스 이럽션': ['확률 10% · 어둠', '4차 어둠 종결 메인딜 (3타)', ['상태추가피해 +100%', '타수 +6', '4차 전직 피해 +10,000%', '피해 +700%'], ['발동확률 +10%', '피해 증폭 +500%', '4차 전직 증폭 +5,000%']],
    '불벼락(극)': ['화염 · 버프 곱연산', '5타 3,000% · 불피 +300%(+2.5%/Lv · 10초)', ['불벼락 3돌↑ +50%', '불벼락 6돌↑ +100%', '불벼락 9돌↑ +200%', '버프효과 +300%'], ['불벼락 1각↑ 증폭 +100%', '불벼락 2각↑ 증폭 +300%', '불벼락 3각↑ 증폭 +600% (619.8배)']],
    '뇌전검무(극)': ['번개 · 버프 곱연산', '5타 2,700% · 번개피 +300%(+2.5%/Lv · 10초)', ['뇌전검무 3돌↑ +50%', '뇌전검무 6돌↑ +100%', '뇌전검무 9돌↑ +200%', '버프효과 +300%'], ['뇌전검무 1각↑ 증폭 +100%', '뇌전검무 2각↑ 증폭 +300%', '뇌전검무 3각↑ 증폭 +600% (619.8배)']],
    '암흑 붕괴(극)': ['어둠 · 버프 곱연산', '3타 5,500% · 어둠피 +300%(+2.5%/Lv · 10초)', ['암흑붕괴 3돌↑ +50%', '암흑붕괴 6돌↑ +100%', '암흑붕괴 9돌↑ +200%', '버프효과 +300%'], ['암흑붕괴 1각↑ 증폭 +100%', '암흑붕괴 2각↑ 증폭 +300%', '암흑붕괴 3각↑ 증폭 +600% (619.8배)']]
  };

  const DECK_HERO_TOOLTIPS = {
    '페이': ['쿨 9.5초 · 화염', '화염탄 · 30% 화상(13초)', ['피해 +100%', '방무 +5,000', '타수 +4', '공+80% · 공/이속+20%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '나찰': ['확률 15% · 어둠', '암흑의 심판 · 30% 혼돈(13초) · 강타게이지↑', ['피해 +100%', '발동확률 +35%', '타수 +4', '공+80% · 공/이속+20%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '바토리': ['확률 15% · 번개', '전류 폭발 · 30% 감전(13초)', ['피해 +100%', '발동확률 +35%', '타수 +4', '공+80% · 공/이속+20%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '키르케': ['쿨 10.2초 · 화염', '화염 폭탄 · 5초 방무 +60,000', ['타수 +2', '피해 +200%', '상태추가피해 +500%', '공+80% · 공/이속+20%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '아카네': ['쿨 11초 · 번개', '썬더 체인 (5타)', ['타수 +5', '방무 +20,000', '피해 +300%', '공+100% · 공/이속+30%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '데미나': ['쿨 13.5초 · 어둠', '암흑 구체 · 50% 혼돈(16초)', ['타수 +1', '피해 +200%', '쿨 -8.1초', '공+100% · 공/이속+30%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '오로라': ['확률 10% · 화염', '화염 방사 · 50% 화상(16초) · 불피 +375%', ['발동확률 +30%', '피해 +200%', '버프 +250%', '공+100% · 공/이속+30%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '엘리': ['쿨 8.9초 · 번개', '전격 강타 · 50% 감전(16초)', ['피해 +100%', '방무 +10%', '피해 +300%', '공+100% · 공/이속+30%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '벨라트릭스': ['쿨 15초 · 어둠', '블랙홀 단일 폭딜', ['타수 +1', '피해 +200%', '상태추가피해 +500%', '공+100% · 공/이속+30%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '렌': ['쿨 12.8초 · 화염', '불꽃 소용돌이 · 5초 피해감소 +21%', ['버프 +50%', '버프 +100%', '피해 +300%', '공+100% · 공/이속+30%'], ['피해 증폭 +50%', '피해 증폭 +100%', '피해 증폭 +150%']],
    '시라누이': ['확률 10% · 번개', '썬더 스매쉬 (3타 · 감전 +300%)', ['발동확률 +20%', '타수 +6', '방무 +10%', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '아스타로테': ['확률 5% · 어둠', '그림자 늪 (10타 · 혼돈 +300%)', ['발동확률 +20%', '타수 +20', '상태추가피해 +1,000%', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '나리타': ['쿨 18.7초 · 어둠', '방무 +14% · 3각 시 상시 501배 필수!', ['방무 +50,000', '방무 +10%', '방무 버프 +20%', '공+200% · 공/이속+50%'], ['방무 버프 +10%', '방무 버프 +10%', '방어도 무시 피해 증폭 +50,000% (501배)']],
    '프레이야': ['쿨 14.3초 · 번개', '번개피 +250% · 9돌 번개 받피 +700%', ['버프 +50%', '상태추가피해 +300%', '적 번개 받피 +700%', '공+200% · 공/이속+50%'], ['번개 받피 증폭 +50%', '번개 받피 증폭 +150%', '증폭 +400% (시너지150↑ 추가 +800%)']],
    '리리스': ['쿨 17.2초 · 어둠', '100% 혼돈(20초) · 어둠피 +225%', ['쿨 -3.5초', '버프 +100%', '상태추가피해 +500%', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '케인': ['쿨 16.4초 · 화염', '100% 화상(20초) · 모속피 +400% (화염·번개사신 종결!)', ['쿨 -3.3초', '버프 +100%', '추가 최피 +500%', '공+200% · 공/이속+50%'], ['모속피 증폭 +1,000%', '모속피 증폭 +3,000%', '모속피 증폭 +6,000% (누적 101배!)']],
    '백운귀': ['쿨 14.5초 · 번개', '100% 감전(20초) · 영스피 +225% (닼로 3각 501배)', ['쿨 -2.9초', '피해 +200%', '버프 +250%', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '시너지300↑ 낙인(영웅피해 +50,000%)']],
    '백운요': ['확률 5% · 화염', '플레임 서클 (5타 · 화상 +300%)', ['방무 +10%', '발동확률 +40%', '타수 +20', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '이블린': ['쿨 15.3초 · 화염', '100% 화상(20초) · 불피 +225%', ['쿨 -3.1초', '버프 +100%', '상태추가피해 +500%', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '엘리제': ['쿨 17.5초 · 어둠', '혼돈 +300% · 9돌 어둠 받피 +700%', ['쿨 -3.5초', '타수 +6', '적 어둠 받피 +700%', '공+200% · 공/이속+50%'], ['어둠 받피 증폭 +50%', '어둠 받피 증폭 +150%', '증폭 +400% (시너지150↑ 추가 +800%)']],
    '라이카': ['쿨 14.2초 · 번개', '정전기장 (3타 · 감전 +300%)', ['쿨 -2.9초', '피해 +200%', '상태추가피해 +500%', '공+200% · 공/이속+50%'], ['피해 증폭 +100%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '플레어': ['쿨 17.5초 · 화염', '화상 +300% · 9돌 불 받피 +700%', ['피해 +100%', '상태추가피해 +200%', '적 불 받피 +700%', '공+200% · 공/이속+50%'], ['불 받피 증폭 +50%', '불 받피 증폭 +150%', '증폭 +400% (시너지150↑ 추가 +800%)']],
    '카엘': ['쿨 15.2초 · 어둠', '100% 혼돈(20초) · 동료 타격수 ×6.5 (닼로 필수)', ['쿨 -3.1초', '상태추가피해 +300%', '버프 +100%', '공+200% · 공/이속+50%'], ['버프 +100%', '버프 증폭 +150%', '시너지100↑ 버프 증폭 +500%']],
    '셀렌': ['쿨 17.5초 · 번개', '100% 감전(20초) · 강타 타격수 ×6.5 (사신 필수)', ['상태추가피해 +100%', '쿨 -5.5초', '버프 +100%', '공+200% · 공/이속+50%'], ['버프 +100%', '버프 증폭 +150%', '시너지100↑ 단일강타+500% · 증폭+500%']],
    '루비': ['쿨 16초 · 화염', '100% 화상(20초) · 9돌 무방비(3상태 +1,000%)', ['상태추가피해 +100%', '쿨 -4초', '영구 무방비(3상태↑ +1,000%)', '공+200% · 공/이속+50%'], ['무방비 +1,000%', '격화룬 장착 시 무방비 +4,000%', '무방비 +10,000% (어둠사신 종결)']],
    '묵영': ['확률 10% · 어둠', '2차 어둠 메인딜 (5타)', ['피해 +100%', '상태추가피해 +300%', '2차 전직 피해 +1,500%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '레이나': ['확률 10% · 화염', '2차 화염 메인딜 (5타)', ['상태추가피해 +100%', '타수 +10', '2차 전직 피해 +1,500%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '일레나': ['확률 10% · 번개', '2차 번개 메인딜 (5타)', ['피해 +100%', '타수 +10', '2차 전직 피해 +1,500%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +200%', '피해 증폭 +700%']],
    '세리아': ['쿨 16.4초 · 어둠', '변신 수호신 장착 시 최피 +2,600%', ['버프 +50%', '지속 +10초', '버프 +300%', '공+200% · 공/이속+50%'], ['수호신3돌↑ 모피 증폭 +100%', '6돌↑ 모피 증폭 +250%', '9돌↑ 모피 증폭 +1,500% (19.5배)']],
    '카엔': ['쿨 20초 · 화염', '10초간 모든 스킬 피해(곱) +740% (앜메 필수)', ['버프 +50%', '지속 +10초', '버프 +300%', '공+200% · 공/이속+50%'], ['버프 증폭 +50%', '버프 증폭 +150%', '시너지100↑ 버프 증폭 +500%']],
    '엘리시아': ['쿨 20초 · 번개', '10초간 패시브 효율 증가 (영원 과성장 1번 고정)', ['버프 +50%', '지속 +10초', '버프 +150%', '공+200% · 공/이속+50%'], ['버프 증폭 +50%', '2차 전직 증폭 +100%', '3차 전직 증폭 +230%']],
    '칼리아': ['확률 10% · 화염', '3차 화염 메인딜 (5타)', ['상태추가피해 +100%', '타수 +10', '3차 전직 피해 +3,000%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +200%', '3차 전직 증폭 +1,500%']],
    '카이렌': ['확률 10% · 번개', '3차 번개 메인딜 (5타)', ['피해 +100%', '타수 +10', '3차 전직 피해 +3,000%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +200%', '3차 전직 증폭 +1,500%']],
    '모르반': ['확률 10% · 어둠', '3차 어둠 메인딜 (5타)', ['피해 +100%', '상태추가피해 +300%', '3차 전직 피해 +3,000%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +200%', '3차 전직 증폭 +1,500%']],
    '솔라리스': ['쿨 14.3초 · 화염', '모속피 +1,350% · 9돌 붕괴(받피 +1,500%)', ['버프 +50%', '상태추가피해 +300%', '영구 붕괴(받피 +1,500%)', '공+200% · 공/이속+50%'], ['시너지100↑ 모속받피 증폭 +200%', '시너지300↑ 모속받피 증폭 +600%', '시너지600↑ 모속받피 증폭 +1,700%']],
    '현묵': ['쿨 20초 · 보유효과', '3차 주속성 보유효과 전용 (미장착 1각 필수)', ['버프 +50%', '지속 +10초', '버프 +300%', '공+200% · 공/이속+50%'], ['(보유) 3차10%↑ 주속피 +3,000% 곱', '(보유) 50%↑ 주속피 +9,000% 곱', '(보유) 최대 시 주속피 +30,000% 곱']],
    '이그니스': ['쿨 14초 · 화염', '100% 화상(20초) · 9돌 쿨-7초(한계초월 난사!)', ['피해 +100%', '상태추가피해 +300%', '쿨 -7초 (한계초월 시 0초)', '공+200% · 공/이속+50%'], ['시너지200↑ 불 받피 +300%', '시너지400↑ 불 받피 +1,200%', '시너지600↑ 불 받피 증폭 +2,500%']],
    '제논': ['쿨 12초 · 번개', '100% 감전(20초) · 9돌 쿨-6초(한계초월 난사!)', ['피해 +100%', '상태추가피해 +300%', '쿨 -6초 (한계초월 시 0초)', '공+200% · 공/이속+50%'], ['시너지200↑ 번개 받피 +300%', '시너지400↑ 번개 받피 +1,200%', '시너지600↑ 번개 받피 증폭 +2,500%']],
    '다미안': ['쿨 16초 · 어둠', '100% 혼돈(20초) · 9돌 쿨-8초(한계초월 난사!)', ['피해 +100%', '상태추가피해 +300%', '쿨 -8초 (한계초월 시 0초)', '공+200% · 공/이속+50%'], ['시너지200↑ 어둠 받피 +300%', '시너지400↑ 어둠 받피 +1,200%', '시너지600↑ 어둠 받피 증폭 +2,500%']],
    '화련': ['확률 10% · 화염', '4차 화염 종결 메인딜 (5타 · 900,000%)', ['상태추가피해 +100%', '타수 +10', '4차 전직 피해 +10,000%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +500%', '4차 전직 증폭 +5,000%']],
    '청운': ['확률 10% · 번개', '4차 번개 종결 메인딜 (5타 · 1,000,000%)', ['피해 +100%', '타수 +10', '4차 전직 피해 +10,000%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +500%', '4차 전직 증폭 +5,000%']],
    '자월': ['확률 10% · 어둠', '4차 어둠 종결 메인딜 (5타 · 1,000,000%)', ['피해 +100%', '상태추가피해 +300%', '4차 전직 피해 +10,000%', '공+200% · 공/이속+50%'], ['발동확률 +10%', '피해 증폭 +500%', '4차 전직 증폭 +5,000%']],
    '현야': ['어둠 · 보유효과', '5타 10,000% · 최피 +1,500%(10초) · 4차 모속피 보유효과 (미장착 1각 필수)', ['버프 +50%', '지속 +10초', '버프 +300%', '공+200% · 공/이속+50%'], ['(보유) 4차 Lv.10↑ 모속피 +3,000% 곱 (31배)', '(보유) 4차 Lv.25↑ 모속피 +9,000% 곱 (121배)', '(보유) 4차 Lv.40↑ 모속피 +30,000% 곱 (421배)']]
  };

  function showDeckTooltip(ev, type, cleanName, brk, awk) {
    const data = (type === 'skill' ? DECK_SKILL_TOOLTIPS : DECK_HERO_TOOLTIPS)[cleanName];
    if (!data) return;
    let tip = document.getElementById('deck_hover_tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'deck_hover_tooltip';
      document.body.appendChild(tip);
    }
    const [metaTxt, baseDesc, brks, awks] = data;
    const bNum = parseInt(brk, 10) || 0, aNum = parseInt(awk, 10) || 0;
    const bSteps = [3, 6, 9, 10];
    tip.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
        <strong style="font-size:13.5px; color:#fde047;">${cleanName}</strong>
        <span class="mini-tag" style="background:#1e293b; border:1px solid #475569; color:#cbd5e1; font-size:10px; padding:1px 6px;">${metaTxt}</span>
      </div>
      <div style="color:#e2e8f0; font-weight:700; margin-bottom:4px;">${baseDesc}</div>
      <div class="dtt-sec-title">돌파 효과 (현재 ${bNum}돌)</div>
      ${brks.map((txt, i) => `<div class="dtt-line ${bNum >= bSteps[i] ? 'is-hit' : ''}">X${bSteps[i]} · ${txt}</div>`).join('')}
      <div class="dtt-sec-title">각성 효과 (현재 ${aNum}각)</div>
      ${awks.map((txt, i) => `<div class="dtt-line ${aNum >= (i + 1) ? 'is-awk-hit' : ''}">X${i + 1} · ${txt}</div>`).join('')}
    `;
    moveDeckTooltip(ev);
    tip.classList.add('visible');
  }

  function moveDeckTooltip(ev) {
    const tip = document.getElementById('deck_hover_tooltip');
    if (!tip || !ev) return;
    const pad = 14, w = 320, h = tip.offsetHeight || 250;
    let x = (ev.clientX || 0) + 16;
    let y = (ev.clientY || 0) + 16;
    if (x + w > window.innerWidth - pad) x = Math.max(pad, (ev.clientX || 0) - w - 16);
    if (y + h > window.innerHeight - pad) y = Math.max(pad, window.innerHeight - h - pad);
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }

  function hideDeckTooltip() {
    const tip = document.getElementById('deck_hover_tooltip');
    if (tip) tip.classList.remove('visible');
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.deck-slot-card') && !e.target.closest('.deck-qcard-tip')) hideDeckTooltip();
  });

  function getDeckResolvedContext() {
    const job = currentRuneJob || 'reaper';
    const elem = currentRuneElem || 'fire';
    const lv1 = parseInt(document.getElementById('jc1_cur_lv')?.value || '1', 10) || 1;
    const lv2 = parseInt(document.getElementById('jc2_cur_lv')?.value || '1', 10) || 1;
    const lv3 = parseInt(document.getElementById('jc3_cur_lv')?.value || '0', 10) || 0;
    const lv4 = Math.max(parseInt(document.getElementById('jc4_cur_lv')?.value || '0', 10) || 0, currentTrait4thLv || 0);

    let stageTier = deckHelperPref.stageTier;
    if (stageTier === 'auto') {
      if (lv4 >= 1) stageTier = '4th';
      else if (lv3 >= 35) stageTier = '3rd35';
      else if (lv3 >= 1) stageTier = '3rd';
      else if (lv2 >= 1) stageTier = '2nd';
      else if (lv1 >= 1) stageTier = '1st';
      else stageTier = 'early';
    }

    const slots = stageTier === 'early'
      ? { skill: 4, hero: 3 }
      : (stageTier === '1st'
        ? { skill: 5, hero: job === 'lord' ? 5 : 4 }
        : ((stageTier === '2nd' || stageTier === '3rd')
          ? { skill: job === 'mage' ? 6 : 5, hero: job === 'lord' ? 5 : 4 }
          : (job === 'reaper' ? { skill: 6, hero: 5 } : (job === 'mage' ? { skill: 7, hero: 4 } : { skill: 5, hero: 6 }))));

    const eqRuneSlots = window._latestBestRuneEval?.slots || {};
    const armorEqIds = [eqRuneSlots.armor_top, eqRuneSlots.armor_mid, eqRuneSlots.armor_bot];
    const overgrowth = deckHelperPref.overgrowth !== 'auto'
      ? deckHelperPref.overgrowth
      : (eqRuneSlots.ring === 'ete_rg_gwaseong' ? 'eternal' : (eqRuneSlots.ring === 'anc_rg_gwaseong' ? 'ancient' : 'off'));
    const hasCurse = deckHelperPref.curseRune !== 'auto'
      ? (deckHelperPref.curseRune === 'on')
      : (eqRuneSlots.abyss === 'ete_ab_jeoju' || eqRuneSlots.abyss === 'imm_ab_jeoju2');
    const hasGyeokhwa = deckHelperPref.gyeokhwa !== 'auto'
      ? (deckHelperPref.gyeokhwa === 'on')
      : armorEqIds.some(id => id && id.includes('gyeokhwa'));
    const ec10 = deckHelperPref.elemCreate10 !== 'auto' ? (deckHelperPref.elemCreate10 === 'on') : Boolean(hasElemCreate10);
    const eternalWeaps = {
      scythe: (masterEquipRefine.scythe ?? -1) >= 0,
      orb:    (masterEquipRefine.orb ?? -1) >= 0,
      acc:    (masterEquipRefine.accessory ?? -1) >= 0
    };

    let synPts = 0;
    if (deckHelperPref.synPts !== 'auto') {
      synPts = parseInt(deckHelperPref.synPts, 10) || 0;
    } else {
      const domSyn = parseInt(document.getElementById('syn_cur_points')?.value || '0', 10) || 0;
      let estSyn = 0;
      ['skill', 'hero'].forEach(tp => {
        Object.values(unionUserSpecs[tp] || {}).forEach(sp => {
          if (!sp || !sp.owned || !sp.awk) return;
          estSyn += sp.awk * (sp.grade === 'mythic' ? 15 : (sp.grade === 'legend' ? 3 : 2));
        });
      });
      synPts = Math.max(domSyn, estSyn);
    }

    return {
      job, elem, stageTier, slots, lv1, lv2, lv3, lv4,
      is2ndPlus: ['2nd', '3rd', '3rd35', '4th'].includes(stageTier),
      is3rdPlus: ['3rd', '3rd35', '4th'].includes(stageTier),
      is4th: stageTier === '4th',
      overgrowth, hasCurse, hasGyeokhwa, ec10, eternalWeaps,
      guardianType: deckHelperPref.guardianType || 'trans',
      synPts
    };
  }

  function getDeckUnitStatuses(type, cleanName, awk) {
    if (type === 'skill') {
      if (cleanName === '지옥불베기' || cleanName === '메테오' || cleanName === '플레임 버스트') return ['burn'];
      if (cleanName === '불벼락') return awk >= 2 ? ['burn'] : [];
      if (cleanName === '뇌전검무') return awk >= 2 ? ['shock'] : [];
      if (cleanName === '암흑붕괴' || cleanName === '그림자 포효') return awk >= 2 ? ['chaos'] : [];
      if (cleanName === '썬더 슬래시') return ['shock'];
      if (cleanName === '어둠폭발' || cleanName === '사신의 낫' || cleanName === '어둠낙뢰') return ['chaos'];
      return [];
    }
    if (['루비', '케인', '이그니스', '이블린', '오로라', '페이'].includes(cleanName)) return ['burn'];
    if (['셀렌', '백운귀', '제논', '바토리', '엘리'].includes(cleanName)) return ['shock'];
    if (['카엘', '리리스', '다미안', '나찰', '데미나'].includes(cleanName)) return ['chaos'];
    return [];
  }

  function getDeckUnitCatalogWithSpecs(type, useIdeal = false) {
    return getUnionCatalog(type).map(u => {
      const cleanName = ssGetCleanUnitName(u.name);
      if (useIdeal) return { ...u, cleanName, owned: true, lv: 180, brk: 10, awk: 3 };
      const sp = (unionUserSpecs[type] || {})[u.uid];
      const owned = Boolean(sp && (sp.owned || Number(sp.awk) > 0 || (sp.brk !== undefined && sp.brk !== '' && Number(sp.brk) >= 0)));
      const awk = owned ? Math.min(3, Math.max(0, parseInt(sp.awk, 10) || 0)) : 0;
      const brk = owned ? (awk > 0 ? 10 : Math.min(10, Math.max(0, parseInt(sp.brk, 10) || 0))) : 0;
      return { ...u, cleanName, owned, lv: owned ? calcAutoUnionLevel(brk, awk) : 0, brk, awk };
    }).filter(u => u.owned);
  }

  // ★ 아크메이지 딜스킬 실질 계수 산출 (차수 무관하게 2/3/4차 + 초보 랜덤 신화 중 최고 화력 자동 선택!)
  function calcMageMainSkillPower(u, ctx) {
    const n = u.cleanName, b = u.brk, a = u.awk;
    const isMatchElem = (ctx.elem === 'fire' && u.attr === '🔥') || (ctx.elem === 'light' && u.attr === '⚡') || (ctx.elem === 'dark' && u.attr === '🌑');
    const elemMult = isMatchElem ? 2.5 : 0.45;
    const m4 = ['블레이즈 이럽션', '플라즈마 이럽션', '어비스 이럽션'];
    const m3 = ['플레어 필라', '볼트 스파이럴', '블랙 베일'];
    const m2 = ['인페르노 크라운', '썬더 익스큐션', '암영참'];

    if (m4.includes(n)) {
      const base = 35000 * (1 + b * 0.15);
      const brk9 = (b >= 9 && ctx.is4th) ? 101 : 1;
      const brk10 = b >= 10 ? 8 : 1;
      const awkM = (a >= 2 ? 6 : 1) * (a >= 3 && ctx.is4th ? 51 : 1);
      return { power: base * brk9 * brk10 * awkM * elemMult, tierLbl: '4차 메인딜' };
    }
    if (m3.includes(n)) {
      const base = 22000 * (1 + b * 0.15);
      const brk9 = (b >= 9 && ctx.is3rdPlus) ? 31 : 1;
      const brk10 = b >= 10 ? 8 : 1;
      const awkM = (a >= 2 ? 3 : 1) * (a >= 3 && ctx.is3rdPlus ? 16 : 1);
      return { power: base * brk9 * brk10 * awkM * elemMult, tierLbl: '3차 메인딜' };
    }
    if (m2.includes(n)) {
      const base = 12000 * (1 + b * 0.12);
      const brk9 = (b >= 9 && ctx.is2ndPlus) ? 16 : 1;
      const brk10 = b >= 10 ? 8 : 1;
      const awkM = (a >= 2 ? 3 : 1) * (a >= 3 ? 8 : 1);
      return { power: base * brk9 * brk10 * awkM * elemMult, tierLbl: '2차 메인딜' };
    }
    // 초보 랜덤 신화 공격 스킬 (화염토네이도, 썬더스톰, 어둠방출, 메테오 등)
    const randDealers = ['화염 토네이도', '썬더 스톰', '어둠 방출', '메테오', '사신의 낫', '연쇄 낙뢰', '썬더 슬래시', '어둠폭발'];
    if (randDealers.includes(n)) {
      const base = 5000 * (1 + b * 0.12) * (1 + a * 1.5);
      return { power: base * elemMult, tierLbl: '초반 신화딜' };
    }
    return { power: 0, tierLbl: '' };
  }

  // ★ 다크로드 딜영웅 실질 계수 산출 (차수 무관하게 2/3/4차 + 초보 랜덤 신화 중 최고 화력 자동 선택!)
  function calcLordMainHeroPower(u, ctx) {
    const n = u.cleanName, b = u.brk, a = u.awk;
    const isMatchElem = (ctx.elem === 'fire' && u.attr === '🔥') || (ctx.elem === 'light' && u.attr === '⚡') || (ctx.elem === 'dark' && u.attr === '🌑');
    const elemMult = isMatchElem ? 2.5 : 0.45;
    const h4 = ['화련', '청운', '자월'];
    const h3 = ['칼리아', '카이렌', '모르반'];
    const h2 = ['레이나', '일레나', '묵영'];

    if (h4.includes(n)) {
      const base = 950000 * (1 + b * 0.15);
      const brk9 = (b >= 9 && ctx.is4th) ? 101 : 1;
      const awkM = (a >= 2 ? 6 : 1) * (a >= 3 && ctx.is4th ? 51 : 1);
      return { power: base * brk9 * awkM * elemMult, tierLbl: '4차 메인딜' };
    }
    if (h3.includes(n)) {
      const base = 250000 * (1 + b * 0.15);
      const brk9 = (b >= 9 && ctx.is3rdPlus) ? 31 : 1;
      const awkM = (a >= 2 ? 3 : 1) * (a >= 3 && ctx.is3rdPlus ? 16 : 1);
      return { power: base * brk9 * awkM * elemMult, tierLbl: '3차 메인딜' };
    }
    if (h2.includes(n)) {
      const base = 30000 * (1 + b * 0.12);
      const brk9 = (b >= 9 && ctx.is2ndPlus) ? 16 : 1;
      const awkM = (a >= 2 ? 3 : 1) * (a >= 3 ? 8 : 1);
      return { power: base * brk9 * awkM * elemMult, tierLbl: '2차 메인딜' };
    }
    const randDealers = ['시라누이', '아스타로테', '백운요', '라이카', '이블린', '리리스'];
    if (randDealers.includes(n)) {
      return { power: 8000 * (1 + b * 0.12) * (1 + a * 1.5) * elemMult, tierLbl: '초반 신화딜' };
    }
    return { power: 0, tierLbl: '' };
  }

  // ★ 14종 1렙당 증가치 정밀 역산 + B안 확정 공식 (기본%(Lv) × (1+돌파증가) × (1+각성증폭) ➔ 1 + 최종버프%/100)
  function calcExactSkillBuffMult(cleanName, brk, awk, ctx, activeStatusSet) {
    const b = brk, a = awk, lv = Math.max(1, calcAutoUnionLevel(b, a));
    const { job, elem, is2ndPlus, is3rdPlus, is4th, lv4, ec10, eternalWeaps, guardianType, synPts } = ctx;
    const stCnt = activeStatusSet.size;
    const elemDebSk = elem === 'fire' ? '불벼락' : (elem === 'light' ? '뇌전검무' : '암흑붕괴');
    const elemStatus = elem === 'fire' ? 'burn' : (elem === 'light' ? 'shock' : 'chaos');

    // 1. 엘리멘탈 차지 (+2%/Lv · 140 + 2*Lv -> Lv.180=500%) -> 1각 43배 / 3각 251배
    if (cleanName === '엘리멘탈 차지') {
      if (!is3rdPlus && a === 0) return 1.2;
      const basePct = 140 + 2 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 1.0 : 0) + (b >= 10 ? 2.5 : 0);
      const ampMult = 1 + (a >= 1 ? 1.0 : 0) + (a >= 2 && is2ndPlus ? 3.0 : 0) + (a >= 3 && is3rdPlus ? 5.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 100;
    }

    // 2. 크림슨 웨이브 (+2%/Lv · 100 + 2*Lv -> Lv.140=380%, Lv.180=460%) -> 1각 67.5배 / 2각 151.9배 / 3각 423.6배
    if (cleanName === '크림슨 웨이브') {
      const basePct = 100 + 2 * lv;
      const incMult = 1 + (b >= 3 ? 0.75 : 0) + (b >= 9 ? 2.0 : 0) + (b >= 10 ? 5.0 : 0);
      const ampMult = 1 + (a >= 1 && eternalWeaps.scythe ? 1.0 : 0) + (a >= 2 && eternalWeaps.orb ? 2.5 : 0) + (a >= 3 && eternalWeaps.acc ? 6.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 100;
    }

    // 3. 썬더 오빗(사신 전용) / 보이드 펄스(다크로드 전용) (+3%/Lv · 200 + 3*Lv -> Lv.180=740%)
    if (cleanName === '썬더 오빗') {
      if (job !== 'reaper') return 1.05;
      const basePct = 200 + 3 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 10 ? 3.0 : 0);
      const ampMult = 1 + (a >= 1 ? 0.5 : 0) + (a >= 2 ? 1.5 : 0) + (a >= 3 && synPts >= 100 ? 5.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 100;
    }
    if (cleanName === '보이드 펄스') {
      if (job !== 'lord') return 1.05;
      const basePct = 200 + 3 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 10 ? 3.0 : 0);
      const ampMult = 1 + (a >= 1 ? 0.5 : 0) + (a >= 2 ? 1.5 : 0) + (a >= 3 && synPts >= 100 ? 5.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 100;
    }

    // 4. 지옥불베기 (아크메이지 전용 — 타직업은 타수곱 미적용) -> 1각 17.5배 / 3각 147.25배
    if (cleanName === '지옥불베기') {
      if (job !== 'mage') return 1.05;
      const baseAddPct = 200 + 2.5 * lv;
      const incMult = 1 + (b >= 9 ? 1.0 : 0) + (a >= 1 ? 1.0 : 0);
      const ampMult = 1 + (a >= 2 ? 1.5 : 0) + (a >= 3 && synPts >= 100 ? 5.0 : 0);
      return 1 + (baseAddPct * incMult * ampMult) / 100;
    }

    // 5. 오버드라이브 (+2.5%/Lv · 50 + 2.5*Lv -> Lv.180=500%)
    if (cleanName === '오버드라이브') {
      const basePct = 50 + 2.5 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 2.0 : 0) + (b >= 10 ? 3.0 : 0);
      const ampMult = 1 + (a >= 1 && is2ndPlus ? 1.0 : 0) + (a >= 2 && is3rdPlus ? 2.3 : 0) + (a >= 3 && ctx.lv1 >= 80 ? 5.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 100;
    }

    // 6. 심판의 인장 (+10%/Lv · 400 + 10*Lv -> Lv.80=1,200%, Lv.180=2,200%)
    if (cleanName === '심판의 인장') {
      const basePct = 400 + 10 * lv;
      const incMult = 1 + (b >= 6 ? 1.0 : 0) + (b >= 9 ? 2.0 : 0) + (b >= 10 ? 3.0 : 0);
      const ampMult = 1 + (a >= 1 ? 0.5 : 0) + (a >= 2 ? 1.5 : 0) + (a >= 3 ? 5.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 5000;
    }

    // 7. 레디언스 (+10%/Lv · 800 + 10*Lv -> Lv.80=1,600%, Lv.180=2,600%)
    if (cleanName === '레디언스') {
      if (guardianType !== 'mark') return 1.1;
      const basePct = 800 + 10 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 2.0 : 0) + (b >= 10 ? 3.0 : 0);
      const markAwkM = a === 3 ? 14.5 : (a === 2 ? 4.5 : (a === 1 ? 2.8 : 1.0));
      return (1 + (basePct * incMult) / 5000) * markAwkM;
    }

    if (cleanName === '환영나비') {
      if (b < 9) return 1;
      const baseM = a === 3 ? 241 : (a === 2 ? 61 : (a === 1 ? 21 : 11));
      return stCnt >= 2 ? baseM : 1.0;
    }
    if (cleanName === elemDebSk) {
      if (b < 9) return 1;
      const rawPct = 1000 + (a >= 1 ? 1000 : 0) + (a >= 3 ? 9000 : 0);
      const finalPct = ec10 ? rawPct * 8 : rawPct;
      const hasElemSt = activeStatusSet.has(elemStatus) || a >= 2;
      return hasElemSt ? (1 + finalPct / 100) : 1.5;
    }
    if (cleanName === '그림자 포효') {
      if (b < 9) return 1;
      const baseM = a === 3 ? 111 : (a >= 1 ? 21 : 11);
      const fireMage80Only = (job === 'mage' && elem === 'fire' && is4th && lv4 >= 80 && lv4 < 85);
      return fireMage80Only ? baseM * 51 : baseM;
    }
    const EX_SKILL_MAP = {
      '불벼락(극)':   { elem: 'fire',  prev: '불벼락' },
      '뇌전검무(극)': { elem: 'light', prev: '뇌전검무' },
      '암흑 붕괴(극)':{ elem: 'dark',  prev: '암흑붕괴' }
    };
    if (EX_SKILL_MAP[cleanName]) {
      const exInfo = EX_SKILL_MAP[cleanName];
      if (exInfo.elem !== elem) return 1.05;
      const prevSp = ctx.isIdealMode
        ? { owned: true, brk: 10, awk: 3 }
        : ((typeof getUnionSpecByName === 'function') ? getUnionSpecByName('skill', exInfo.prev) : { owned: true, brk: 10, awk: 3 });
      const pBrk = prevSp?.owned ? (prevSp.brk || 0) : 0;
      const pAwk = prevSp?.owned ? (prevSp.awk || 0) : 0;
      const basePct = 300 + 2.5 * lv;
      const incMult = 1 + (b >= 3 && pBrk >= 3 ? 0.5 : 0) + (b >= 6 && pBrk >= 6 ? 1.0 : 0) + (b >= 9 && pBrk >= 9 ? 2.0 : 0) + (b >= 10 ? 3.0 : 0);
      const ampMult = 1 + (a >= 1 && pAwk >= 1 ? 1.0 : 0) + (a >= 2 && pAwk >= 2 ? 3.0 : 0) + (a >= 3 && pAwk >= 3 ? 6.0 : 0);
      const baseExMult = 1 + (basePct * incMult * ampMult) / 100;
      // 화염 아크메이지 Lv.80~84: 불벼락(극)도 45렙 작열의 낙인(×51)을 받을 수 있으므로 그림자 포효(×51)와 공정 비교!
      const fireMage80ExBonus = (cleanName === '불벼락(극)' && job === 'mage' && elem === 'fire' && is4th && lv4 >= 80 && lv4 < 85 && pAwk >= 1 && a >= 1) ? 51 : 1;
      return baseExMult * fireMage80ExBonus;
    }
    if (cleanName === '원소돌파') return a === 3 ? (synPts >= 200 ? 51 : 21) : (a === 2 ? 21 : (a === 1 ? 6 : 2.5));
    return 1 + b * 0.1 + a * 0.4;
  }

  function calcExactHeroBuffMult(cleanName, brk, awk, ctx, activeStatusSet) {
    const b = brk, a = awk, lv = Math.max(1, calcAutoUnionLevel(b, a));
    const { job, elem, hasGyeokhwa, guardianType, synPts } = ctx;
    const stCnt = activeStatusSet.size;
    const oldElemHr = elem === 'fire' ? '플레어' : (elem === 'light' ? '프레이야' : '엘리제');
    const newElemHr = elem === 'fire' ? '이그니스' : (elem === 'light' ? '제논' : '다미안');
    const elemStatus = elem === 'fire' ? 'burn' : (elem === 'light' ? 'shock' : 'chaos');

    // 1. 카엔 (아크메이지 전용) -> 1각 42.9배 / 3각 267.4배
    if (cleanName === '카엔') {
      if (job !== 'mage') return 1.05;
      const basePct = 200 + 3 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0);
      const ampMult = 1 + (a >= 1 ? 0.5 : 0) + (a >= 2 ? 1.5 : 0) + (a >= 3 && synPts >= 100 ? 5.0 : 0);
      return 1 + (basePct * incMult * ampMult) / 100;
    }

    // 2. 셀렌 (사신 전용 — 타직업 강타 버프 미적용!) -> 1각 17.5배 / 3각 883.5배
    if (cleanName === '셀렌') {
      if (job !== 'reaper') return 1.05;
      const baseAddPct = 200 + 2.5 * lv;
      const incMult = 1 + (b >= 9 ? 1.0 : 0) + (a >= 1 ? 1.0 : 0);
      const ampMult = 1 + (a >= 2 ? 1.5 : 0) + (a >= 3 && synPts >= 100 ? 5.0 : 0);
      const singleMult = (a >= 3 && synPts >= 100) ? 6.0 : 1.0;
      return (1 + (baseAddPct * incMult * ampMult) / 100) * singleMult;
    }

    // 3. 카엘 (다크로드 전용) -> 1각 17.5배 / 3각 147.25배
    if (cleanName === '카엘') {
      if (job !== 'lord') return 1.05;
      const baseAddPct = 200 + 2.5 * lv;
      const incMult = 1 + (b >= 9 ? 1.0 : 0) + (a >= 1 ? 1.0 : 0);
      const ampMult = 1 + (a >= 2 ? 1.5 : 0) + (a >= 3 && synPts >= 100 ? 5.0 : 0);
      return 1 + (baseAddPct * incMult * ampMult) / 100;
    }

    if (cleanName === '나리타') return a >= 3 ? 501 : (1 + (10 + 0.1 * lv) / 100);
    if (cleanName === '백운귀') {
      if (job !== 'lord') return 1.05;
      return (a >= 3 && synPts >= 300) ? 501 : (1 + ((150 + 2.5 * lv) * (1 + (b >= 9 ? 2.5 : 0))) / 2500);
    }

    // 4. 솔라리스: 9돌 붕괴 +1,500% × 증폭(×26) -> 391배
    if (cleanName === '솔라리스') {
      if (b < 9) return 1 + (1000 + 10 * lv) / 5000;
      const ampMult = 1 + (a >= 1 && synPts >= 100 ? 2.0 : 0) + (a >= 2 && synPts >= 300 ? 6.0 : 0) + (a >= 3 && synPts >= 600 ? 17.0 : 0);
      return 1 + 15 * ampMult;
    }

    // 5. 신영웅 (이그니스/제논/다미안): 1·2각 합 +1,500% × 3각 증폭(×26) -> 391배
    if (cleanName === newElemHr) {
      const incPct = (a >= 1 && synPts >= 200 ? 300 : 0) + (a >= 2 && synPts >= 400 ? 1200 : 0);
      const ampM = (a >= 3 && synPts >= 600) ? 26 : 1;
      if (incPct > 0) return 1 + (incPct * ampM) / 100;
      return 1.3 + b * 0.08 + a * 0.25;
    }

    // 6. 구영웅 (플레어/프레이야/엘리제): 9돌 +700% × 각성 증폭(×15) -> 106배
    if (cleanName === oldElemHr) {
      if (b < 9) return 1.1 + b * 0.05;
      const hasElemSt = activeStatusSet.has(elemStatus);
      const ampMult = 1 + (a >= 1 ? 0.5 : 0) + (a >= 2 ? 1.5 : 0) + (a >= 3 ? (4.0 + (synPts >= 150 ? 8.0 : 0)) : 0);
      const m = 1 + 7 * ampMult;
      return hasElemSt ? m : 1.4;
    }

    if (cleanName === '루비') {
      // 루비 자체가 100% 화상 부여하므로 본인 투입 시 기준 상태이상 개수로 판정
      const stWithRuby = new Set([...activeStatusSet, 'burn']).size;
      if (b < 9 || stWithRuby < 3) return 1.35 + b * 0.05;
      const pct = 1000 + (a >= 1 ? 1000 : 0) + (a >= 2 && hasGyeokhwa ? 4000 : 0) + (a >= 3 ? 10000 : 0);
      return 1 + pct / 100;
    }

    // 7. 케인: 1~3각 모속피 증폭(11배 / 41배 / 101배), 0각일 때도 액티브 모속피+최피 버프 정확히 계산
    if (cleanName === '케인') {
      const baseAdd = (1 + ((250 + 3 * lv) * (1 + (b >= 6 ? 1.0 : 0))) / 3500) + (b >= 9 ? 1.0 : 0);
      if (a >= 1) {
        const awkM = a === 3 ? 101 : (a === 2 ? 41 : 11);
        return awkM;
      }
      return Math.max(1.6, +baseAdd.toFixed(2));
    }

    // 8. 세리아 (+10%/Lv · 800 + 10*Lv -> Lv.110=1,900%, Lv.180=2,600%) × 돌파(3돌+50%, 9돌+300% = ×4.5) × 각성 모피 증폭(1각 2배 / 2각 4.5배 / 3각 19.5배)
    if (cleanName === '세리아') {
      if (guardianType !== 'trans') return 1.1;
      const basePct = 800 + 10 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0);
      const activeFinalPct = basePct * incMult; // 9돌 Lv.110 = +8,550%
      const awkM = a === 3 ? 19.5 : (a === 2 ? 4.5 : (a === 1 ? 2.0 : 1.0));
      return +((1 + activeFinalPct / 5000) * awkM).toFixed(2);
    }

    // 9. 현묵 장착 액티브 버프 (+15%/Lv · 1,200 + 15*Lv -> Lv.110=2,850%, Lv.160=3,600%, Lv.180=3,900%) × 돌파(3돌+50%, 9돌+300% = ×4.5)
    // (※ 각성 1~3각은 미장착 보유효과이므로 슬롯 장착 시 추가되는 순수 액티브 최종피해량만 세리아와 동일 기준으로 비교!)
    if (cleanName === '현묵') {
      const basePct = 1200 + 15 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0);
      const activeFinalPct = basePct * incMult;
      const brk10Bonus = b >= 10 ? 1.12 : 1.0;
      return +((1 + activeFinalPct / 5000) * brk10Bonus).toFixed(2);
    }
    if (cleanName === '현야') {
      const basePct = 1500 + 15 * lv;
      const incMult = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0);
      const activeFinalPct = basePct * incMult;
      const brk10Bonus = b >= 10 ? 1.12 : 1.0;
      return +((1 + activeFinalPct / 5000) * brk10Bonus).toFixed(2);
    }

    return 1 + b * 0.05 + a * 0.18;
  }

  function scoreSingleDeckSkill(u, ctx, activeStatusSet, bestMageMainUid) {
    const n = u.cleanName, b = u.brk, a = u.awk;
    const { job, elem, is3rdPlus, is4th, lv4, ec10, eternalWeaps, guardianType } = ctx;
    const elemDebSk = elem === 'fire' ? '불벼락' : (elem === 'light' ? '뇌전검무' : '암흑붕괴');
    const stCnt = activeStatusSet.size;
    const m = calcExactSkillBuffMult(n, b, a, ctx, activeStatusSet);

    if (job === 'mage' && bestMageMainUid && u.uid === bestMageMainUid) {
      const pInfo = calcMageMainSkillPower(u, ctx);
      return { score: 990000, role: `1번 ${pInfo.tierLbl}`, pinFirst: true, multTxt: `${b}돌·${a}각 주력` };
    }
    if (n === '썬더 오빗')  return job === 'reaper' ? { score: 400000 + m, role: '사신 전용 필수', multTxt: `약 ${m.toFixed(1)}배` } : { score: 0.2, role: '사신 전용', multTxt: '타직업 미적용' };
    if (n === '지옥불베기') return job === 'mage'   ? { score: 400000 + m, role: '앜메 전용 (화상)', multTxt: `타수곱 · ${m.toFixed(1)}배` } : { score: 0.2, role: '앜메 전용', multTxt: '타직업 미적용' };
    if (n === '보이드 펄스') return job === 'lord'   ? { score: 400000 + m, role: '닼로 전용 필수', multTxt: `약 ${m.toFixed(1)}배` } : { score: 0.2, role: '닼로 전용', multTxt: '타직업 미적용' };

    if (n === '오버드라이브') return { score: 350000 + m, role: '전직업 최우선 버프', multTxt: '패시브 효율 증폭' };

    // ★ 주속성 디버프 스킬(불벼락 / 뇌전검무 / 암흑붕괴 · 9돌+):
    // - 사신 & 아크메이지: 공략 탭과 동일하게 1~4차 전 구간 필수 고정 코어 (4차 소울 링크 맹위/낙인 & 초전도·홍염·절망 반지 룬 필수 트리거!)
    // - 다크로드(5슬롯): 원소창조 10돌 ON(881배) 시 환영나비(241배)를 제치고 자동 투입!
    if (n === elemDebSk) {
      if (b < 9) return { score: 0.5, role: '9돌 미만 제외', multTxt: '9돌 필수' };
      const eqRuneSlots = window._latestBestRuneEval?.slots || {};
      const hasElemRing = ['ete_rg_hongyeom','ete_rg_chojeondo','ete_rg_jeolmang','imm_rg_hongyeom','imm_rg_chojeondo','imm_rg_jeolmang'].includes(eqRuneSlots.ring);
      if (job === 'mage' || job === 'reaper') {
        // 3차 화염 아크메이지(저주 룬 보유 & 4차 미만 & 원소창조 10돌 미만 & 불벼락 1각 이하)만 나비+포효와 순수 배율 비교, 그 외엔 주속성 필수 고정!
        const isFireMage3rdFlex = (job === 'mage' && elem === 'fire' && !is4th && !ec10 && !hasElemRing && ctx.hasCurse && a <= 1);
        const corePinBonus = isFireMage3rdFlex ? 0 : 180000;
        const roleTxt = is4th
          ? (lv4 >= 75 ? '4차 상위낙인 필수' : '4차 소울링크 필수')
          : (ec10 ? '원소창조 881배' : (hasElemRing ? '반지룬 필수 트리거' : '주속성 디버프 필수'));
        return { score: corePinBonus + m, role: roleTxt, multTxt: `${Math.round(m)}배${a >= 2 ? ' (+상태)' : ''}` };
      }
      // 다크로드: 순수 배율(111배 vs 원소창조 881배)로 환영나비(241배)와 공정 비교!
      return { score: m, role: ec10 ? '원소창조 881배!' : '주속성 디버프', multTxt: `${Math.round(m)}배` };
    }

    // ★ 엘리멘탈 차지 · 환영나비 · 그림자 포효 · 크림슨 웨이브: 인위적 가중치 왜곡 없이 실제 실효 배율(m)로 1:1 공정 비교!
    if (n === '엘리멘탈 차지') {
      return { score: m, role: is3rdPlus ? '3차 핵심 버프' : '3차 전직 시 발동', multTxt: `약 ${Math.round(m)}배` };
    }
    if (n === '환영나비') {
      if (b < 9) return { score: 0.4, role: '9돌 미만 제외', multTxt: '9돌 필수' };
      return { score: m, role: stCnt >= 2 ? '2상태이상 취약' : '상태이상 2종 필요', multTxt: stCnt >= 2 ? `${Math.round(m)}배` : '조건 미달' };
    }
    if (n === '그림자 포효') {
      if (b < 9) return { score: 0.4, role: '9돌 미만 제외', multTxt: '9돌 필수' };
      const fireMage80Only = (job === 'mage' && elem === 'fire' && is4th && lv4 >= 80 && lv4 < 85);
      return { score: m, role: fireMage80Only ? '불앜메 Lv.80~84 종결' : (a >= 2 ? '망각 + 혼돈(2각)' : '망각 디버프'), multTxt: fireMage80Only ? '5,661배' : `${Math.round(m)}배` };
    }
    if (n === '불벼락(극)' || n === '뇌전검무(극)' || n === '암흑 붕괴(극)') {
      const targetEx = elem === 'fire' ? '불벼락(극)' : (elem === 'light' ? '뇌전검무(극)' : '암흑 붕괴(극)');
      if (n !== targetEx) return { score: 0.2, role: '타속성 신스킬', multTxt: '타속성 미적용' };
      return { score: m, role: '주속성 신스킬(극)', multTxt: `약 ${m.toFixed(1)}배` };
    }
    if (n === '크림슨 웨이브') {
      const eqRuneSlots = window._latestBestRuneEval?.slots || {};
      const hasJeoju2 = (eqRuneSlots.abyss === 'imm_ab_jeoju2');
      // 저주 II 착용 시 심연장식 3배 증폭(×3.0) 반영, 미착용 시 평타 출혈 실전 가동률(0.82)을 반영해 상시 디버프(포효 3각 111배 · 나비 2각 61배)와 공정 비교!
      const effScore = hasJeoju2 ? (m * 3.0 + 120000) : (m * 0.82);
      return {
        score: effScore,
        role: hasJeoju2 ? '출혈 고정 (저주II 120만배!)' : '출혈 받피증 (평타)',
        multTxt: `약 ${m.toFixed(1)}배`
      };
    }
    if (n === '원소돌파') return { score: m, role: a >= 1 ? '최피 증폭 버프' : '모속피 버프', multTxt: a >= 1 ? `${Math.round(m)}배` : '모속피 +750%' };
    if (n === '심판의 인장') return { score: m, role: '최종피해 국밥', multTxt: `약 ${m.toFixed(1)}배` };
    if (n === '레디언스') return { score: m, role: guardianType === 'mark' ? '표식 수호신 버프' : '표식 전용(비추천)', multTxt: guardianType === 'mark' ? `약 ${m.toFixed(1)}배` : '변신 미적용' };
    if (n === '전투태세') return { score: 6.5 + b * 0.2, role: '초반 공증·이속', multTxt: '공 +9,800%' };
    if (n === '집중모드') return { score: 6.0 + b * 0.2, role: '초반 크피 버프', multTxt: '크피 +200%' };
    if (n === '불기둥' || n === '신속베기') return { score: 4.5 + b * 0.15, role: '초반 확률형 딜', multTxt: '초반 딜링' };
    if (['플레임 펄스', '썬더 펄스', '다크 펄스'].includes(n)) return { score: 0.3, role: '미장착 보유효과', multTxt: '장착 불필요' };
    return { score: 1.5 + a * 0.6 + b * 0.08, role: '일반 신화', multTxt: `${b}돌·${a}각` };
  }

  function scoreSingleDeckHero(u, ctx, activeStatusSet, allOwnedHeroes, allOwnedSkills, bestLordMainUid) {
    const n = u.cleanName, b = u.brk, a = u.awk, lv = Math.max(1, u.lv || calcAutoUnionLevel(b, a));
    const { job, elem, is4th, overgrowth, guardianType, synPts } = ctx;
    const oldElemHr = elem === 'fire' ? '플레어' : (elem === 'light' ? '프레이야' : '엘리제');
    const newElemHr = elem === 'fire' ? '이그니스' : (elem === 'light' ? '제논' : '다미안');
    const stCnt = activeStatusSet.size;

    const overSk = allOwnedSkills.find(x => x.cleanName === '오버드라이브');
    const elisiaHr = allOwnedHeroes.find(x => x.cleanName === '엘리시아');
    const solarisHr = allOwnedHeroes.find(x => x.cleanName === '솔라리스');
    const overAwk = overSk ? overSk.awk : -1;
    const eliAwk = elisiaHr ? elisiaHr.awk : -1;
    const isOvergrowthGrad = (overgrowth === 'off') || (solarisHr && solarisHr.brk >= 9 && (overAwk >= 3 || overAwk > eliAwk));

    const usingElisiaOvergrowth = !isOvergrowthGrad && elisiaHr && elisiaHr.brk >= 3 && (overgrowth === 'eternal' || overgrowth === 'ancient');
    const lvFactorForOvergrowth = (usingElisiaOvergrowth && n !== '엘리시아')
      ? Math.pow(Math.max(20, lv) / 100, overgrowth === 'eternal' ? 1.85 : 1.15)
      : 1.0;

    if (job === 'lord' && bestLordMainUid && u.uid === bestLordMainUid) {
      const pInfo = calcLordMainHeroPower(u, ctx);
      return { score: 990000, role: pInfo.tierLbl, pinFirst: isOvergrowthGrad, multTxt: `${b}돌·${a}각 주력` };
    }

    if (n === '엘리시아') {
      if (overgrowth === 'eternal' && b >= 3 && !isOvergrowthGrad) {
        const m = a === 3 ? 2428037 : (a === 2 ? 659425 : (a === 1 ? 237783 : (b >= 10 ? 105898 : 3000 * b)));
        return { score: 550000 + m * 0.1, role: '1번 슬롯 (영원 과성장)', pinFirst: true, multTxt: `약 ${formatKoreanNumber(Math.round(m))}배` };
      }
      if (overgrowth === 'ancient' && b >= 3 && !isOvergrowthGrad) {
        const m = a === 3 ? 85 : (a === 2 ? 30 : (a === 1 ? 14 : 6 + b * 0.4));
        return { score: m * 2.0, role: '1번 슬롯 (고대 과성장)', pinFirst: true, multTxt: `약 ${m.toFixed(0)}배` };
      }
      const diluted = Boolean(overSk && overSk.owned);
      const m = diluted ? (1.1 + a * 0.05) : (a === 3 ? 67.2 : (a === 2 ? 19.8 : (a === 1 ? 8.35 : 4.5)));
      return {
        score: diluted ? m : (isOvergrowthGrad ? m * 0.55 : m),
        role: diluted ? '과성장 졸업 (합연산 제외)' : (isOvergrowthGrad ? '과성장 졸업' : '패시브 버퍼'),
        multTxt: diluted ? `합연산 희석 (약 ${m.toFixed(2)}배)` : `노과성장 ${m.toFixed(1)}배`
      };
    }

    const m = calcExactHeroBuffMult(n, b, a, ctx, activeStatusSet);

    if (n === '솔라리스') {
      if (b < 9) return { score: m * lvFactorForOvergrowth, role: '9돌 미만 (육성중)', multTxt: `약 ${m.toFixed(1)}배 (9돌 16배)` };
      return { score: (isOvergrowthGrad ? 300000 + m : m) * lvFactorForOvergrowth, role: isOvergrowthGrad ? '과성장 졸업 종결' : '붕괴 디버퍼', multTxt: `약 ${Math.round(m)}배` };
    }

    if (n === '셀렌')   return job === 'reaper' ? { score: (350000 + m) * lvFactorForOvergrowth, role: '사신 전용 (감전)', multTxt: `약 ${m.toFixed(1)}배` } : { score: 0.2, role: '사신 전용', multTxt: '타직업 미적용' };
    if (n === '카엔')   return job === 'mage'   ? { score: (350000 + m) * lvFactorForOvergrowth, role: '앜메 전용 필수', multTxt: `약 ${m.toFixed(1)}배` } : { score: 0.2, role: '앜메 전용', multTxt: '타직업 미적용' };
    if (n === '카엘')   return job === 'lord'   ? { score: (350000 + m) * lvFactorForOvergrowth, role: '닼로 전용 (혼돈)', multTxt: `약 ${m.toFixed(1)}배` } : { score: 0.2, role: '닼로 전용', multTxt: '타직업 미적용' };
    if (n === '백운귀') {
      if (job !== 'lord') return { score: 0.2, role: '닼로 전용', multTxt: '타직업 미적용' };
      if (a < 3 || synPts < 300) return { score: m * lvFactorForOvergrowth, role: '3각·시너지300 필수', multTxt: `약 ${m.toFixed(1)}배 (3각 501배)` };
      return { score: (320000 + 501) * lvFactorForOvergrowth, role: '닼로 필수 (감전)', multTxt: '상시 501배' };
    }
    if (n === '나리타') {
      if (a < 3) return { score: m * lvFactorForOvergrowth, role: '3각 미만 미발동', multTxt: `약 ${m.toFixed(1)}배 (3각 501배)` };
      return { score: (340000 + 501) * lvFactorForOvergrowth, role: '전직업 필수 3각', multTxt: '상시 501배' };
    }

    if (n === newElemHr) {
      const lord70Boost = (job === 'lord' && is4th && ctx.lv4 >= 70 && b >= 9) ? 120000 : 0;
      const elemStNeeded = !activeStatusSet.has(elem === 'fire' ? 'burn' : (elem === 'light' ? 'shock' : 'chaos')) ? 1.35 : 1.15;
      return {
        score: (lord70Boost + m * elemStNeeded) * lvFactorForOvergrowth,
        role: lord70Boost > 0 ? '4차 한계초월 난사' : '신영웅 (+상태)',
        multTxt: a >= 1 && synPts >= 200 ? `약 ${Math.round(m)}배` : `약 ${m.toFixed(1)}배 (상태부여)`
      };
    }
    if (n === oldElemHr) {
      if (b < 9) return { score: m * lvFactorForOvergrowth, role: '9돌 미만 제외', multTxt: `약 ${m.toFixed(1)}배 (9돌 필수)` };
      return { score: m * 1.15 * lvFactorForOvergrowth, role: '주속성 디버퍼', multTxt: `약 ${Math.round(m)}배` };
    }
    if (n === '루비') {
      if (b < 9) return { score: m * lvFactorForOvergrowth, role: '화상 유틸 (9돌↓)', multTxt: `약 ${m.toFixed(1)}배 (9돌 필수)` };
      const stWithRuby = new Set([...activeStatusSet, 'burn']).size;
      const hasLv85Focus2 = (is4th && ctx.lv4 >= 85);
      if (job === 'reaper' && elem !== 'dark' && (is4th || ctx.stageTier === '3rd35') && !ctx.hasCurse && !hasLv85Focus2 && stWithRuby < 3) {
        return { score: 1.5 * lvFactorForOvergrowth, role: '포효 제거 ➔ 케인 교체', multTxt: '3상태 미달' };
      }
      return { score: m * lvFactorForOvergrowth, role: hasLv85Focus2 ? 'Lv.85 찰나II 3상태 종결' : (stWithRuby >= 3 ? '어둠/3상태 종결' : '화상 (3상태 미달)'), multTxt: stWithRuby >= 3 ? `약 ${Math.round(m)}배` : `약 ${m.toFixed(1)}배 (3상태 미달)` };
    }
    if (n === '케인') {
      const hasLv85Focus2 = (is4th && ctx.lv4 >= 85);
      const reaperFireLightBonus = (job === 'reaper' && elem !== 'dark' && !hasLv85Focus2) ? 1.45 : 1.0;
      return {
        score: m * reaperFireLightBonus * lvFactorForOvergrowth,
        role: (job === 'reaper' && elem !== 'dark' && !hasLv85Focus2) ? 'Lv.85 전 화염·번개 고정' : '화상 + 모속피 증폭',
        multTxt: a >= 1 ? `누적 ${Math.round(m)}배` : `약 ${m.toFixed(1)}배 (화상+모속피)`
      };
    }

    if (n === '세리아') {
      const activeFinalPct = (800 + 10 * lv) * (1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0));
      const awkTxt = a >= 1 ? `모피 ${a===3?'19.5':(a===2?'4.5':'2')}배` : `최피 +${formatKoreanNumber(activeFinalPct)}%`;
      return {
        score: m * lvFactorForOvergrowth,
        role: guardianType === 'trans' ? (a >= 1 ? '변신 모피 증폭' : '변신 최피 버프(미각성)') : '변신 수호신 전용',
        multTxt: `약 ${m}배 (${awkTxt})`
      };
    }
    if (n === '현묵') {
      const activeFinalPct = (1200 + 15 * lv) * (1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0));
      return {
        score: m * lvFactorForOvergrowth,
        role: '장착 최피 버프 (보유효과 별도)',
        multTxt: `약 ${m}배 (최피 +${formatKoreanNumber(activeFinalPct)}%)`
      };
    }
    if (n === '현야') {
      const activeFinalPct = (1500 + 15 * lv) * (1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 3.0 : 0));
      return {
        score: m * lvFactorForOvergrowth,
        role: '장착 최피 버프 (4차 보유효과 별도)',
        multTxt: `약 ${m}배 (최피 +${formatKoreanNumber(activeFinalPct)}%)`
      };
    }

    if (n === '바토리' || n === '나찰' || n === '오로라') {
      const baseUtil = (n === '나찰' && job === 'reaper' && !ctx.is3rdPlus) ? 2.6 : 1.75;
      const overNote = usingElisiaOvergrowth ? `과성장 Lv.${lv} 증폭` : '초반 상태이상';
      return { score: baseUtil * lvFactorForOvergrowth, role: overNote, multTxt: `Lv.${lv} (+${lv * (overgrowth === 'eternal' ? 100 : 40)}렙)` };
    }
    return { score: m * lvFactorForOvergrowth, role: usingElisiaOvergrowth ? `과성장 Lv.${lv} 보조` : '일반 영웅', multTxt: `약 ${m.toFixed(1)}배 (${b}돌)` };
  }

  function getDeckUnitRealMult(u, isSkill, ctx, activeStatusSet, allOwnedHeroes, allOwnedSkills, bestMainUid, equippedHeroesForOvergrowth = null) {
    const n = u.cleanName, b = u.brk, a = u.awk;
    const { job, overgrowth } = ctx;

    if (isSkill) {
      if (job === 'mage' && bestMainUid && u.uid === bestMainUid) {
        return Math.max(1, calcMageMainSkillPower(u, ctx).power / 10000);
      }
      return Math.max(1, calcExactSkillBuffMult(n, b, a, ctx, activeStatusSet));
    }

    if (job === 'lord' && bestMainUid && u.uid === bestMainUid) {
      return Math.max(1, calcLordMainHeroPower(u, ctx).power / 10000);
    }
    if (n === '엘리시아') {
      const overSk = allOwnedSkills.find(x => x.cleanName === '오버드라이브');
      const solarisHr = allOwnedHeroes.find(x => x.cleanName === '솔라리스');
      const isGrad = (overgrowth === 'off') || (solarisHr && solarisHr.brk >= 9 && ((overSk?.awk ?? -1) >= 3 || (overSk?.awk ?? -1) > a));
      if ((overgrowth === 'eternal' || overgrowth === 'ancient') && b >= 3 && !isGrad) {
        const baseM = overgrowth === 'eternal'
          ? (a === 3 ? 2428037 : (a === 2 ? 659425 : (a === 1 ? 237783 : (b >= 10 ? 105898 : 3000 * b))))
          : (a === 3 ? 85 : (a === 2 ? 30 : (a === 1 ? 14 : 6 + b * 0.4)));
        if (Array.isArray(equippedHeroesForOvergrowth)) {
          const otherHolders = equippedHeroesForOvergrowth.filter(h => h && h.cleanName !== '엘리시아');
          const sumOtherLv = otherHolders.reduce((acc, h) => acc + (h.lv || 120), 0);
          const refSum = Math.max(180, otherHolders.length * 160);
          return Math.max(1, baseM * (sumOtherLv / refSum));
        }
        return baseM;
      }
      if (overSk && overSk.owned) return 1.1 + a * 0.05;
      return a === 3 ? 67.2 : (a === 2 ? 19.8 : (a === 1 ? 8.35 : 4.5));
    }
    return Math.max(1, calcExactHeroBuffMult(n, b, a, ctx, activeStatusSet));
  }

  function alignDeckSlotsToPinned(pickedArr, slotCount, prefix, prevSnap) {
    const out = new Array(slotCount).fill(null);
    if (!pickedArr.length) return out;
    const rem = [...pickedArr];

    const pinIdx = rem.findIndex(u => u && u.eval && u.eval.pinFirst);
    if (pinIdx !== -1) { out[0] = rem.splice(pinIdx, 1)[0]; }

    if (prevSnap) {
      const stillLeft = [];
      rem.forEach(u => {
        let placed = false;
        for (let i = 0; i < slotCount; i++) {
          if (!out[i] && prevSnap[`${prefix}_${i}`]?.uid === u.uid) {
            out[i] = u; placed = true; break;
          }
        }
        if (!placed) stillLeft.push(u);
      });
      for (let i = 0; i < slotCount; i++) if (!out[i] && stillLeft.length) out[i] = stillLeft.shift();
    } else {
      for (let i = 0; i < slotCount; i++) if (!out[i] && rem.length) out[i] = rem.shift();
    }
    return out;
  }

  function solveOptimalDeck(rawCtx, useIdeal = false, alignToPrevSnap = null) {
    const ctx = useIdeal
      ? {
          ...rawCtx,
          isIdealMode: true,
          synPts: Math.max(rawCtx.synPts || 0, 600),
          eternalWeaps: { scythe: true, orb: true, acc: true },
          overgrowth: 'off',
          hasCurse: rawCtx.is4th ? false : rawCtx.hasCurse,
          hasGyeokhwa: rawCtx.is4th ? false : rawCtx.hasGyeokhwa,
          lv4: rawCtx.is4th ? Math.max(rawCtx.lv4 || 0, 85) : rawCtx.lv4
        }
      : { ...rawCtx, isIdealMode: false };
    const ownedSkills = getDeckUnitCatalogWithSpecs('skill', useIdeal);
    const ownedHeroes = getDeckUnitCatalogWithSpecs('hero', useIdeal);

    let bestMageMainUid = null;
    if (ctx.job === 'mage') {
      let bestP = 0;
      ownedSkills.forEach(s => { const p = calcMageMainSkillPower(s, ctx).power; if (p > bestP) { bestP = p; bestMageMainUid = s.uid; } });
    }
    let bestLordMainUid = null;
    if (ctx.job === 'lord') {
      let bestP = 0;
      ownedHeroes.forEach(h => { const p = calcLordMainHeroPower(h, ctx).power; if (p > bestP) { bestP = p; bestLordMainUid = h.uid; } });
    }

    const hasLv85AllStatus = (ctx.is4th && ctx.lv4 >= 85);
    const initSt = new Set((ctx.hasCurse || hasLv85AllStatus) ? ['burn', 'shock', 'chaos'] : []);
    if (ctx.job === 'reaper') initSt.add('shock');
    if (ctx.job === 'mage') initSt.add('burn');
    if (ctx.job === 'lord') initSt.add('chaos');
    if (ctx.elem === 'fire') initSt.add('burn');
    else if (ctx.elem === 'light') initSt.add('shock');
    else initSt.add('chaos');

    const elem = ctx.elem;
    const mageMains = new Set(['블레이즈 이럽션','플라즈마 이럽션','어비스 이럽션','플레어 필라','볼트 스파이럴','블랙 베일','인페르노 크라운','썬더 익스큐션','암영참']);
    const lordMains = new Set(['화련','청운','자월','칼리아','카이렌','모르반','레이나','일레나','묵영']);
    const elemHeroPair = new Set(elem === 'fire' ? ['이그니스','플레어'] : (elem === 'light' ? ['제논','프레이야'] : ['다미안','엘리제']));

    const pickWithStatus = (stSet) => {
      const skScored = ownedSkills.map(u => ({ ...u, eval: scoreSingleDeckSkill(u, ctx, stSet, bestMageMainUid) }));
      const hrScored = ownedHeroes.map(u => ({ ...u, eval: scoreSingleDeckHero(u, ctx, stSet, ownedHeroes, ownedSkills, bestLordMainUid) }));
      skScored.sort((a, b) => b.eval.score - a.eval.score);
      const pickedSkills = [];
      for (const s of skScored) {
        if (pickedSkills.length >= ctx.slots.skill) break;
        if (ctx.job === 'mage' && mageMains.has(s.cleanName) && s.uid !== bestMageMainUid) continue;
        pickedSkills.push(s);
      }
      hrScored.sort((a, b) => b.eval.score - a.eval.score);
      const pickedHeroes = [];
      let hasElemDeb = false;
      for (const h of hrScored) {
        if (pickedHeroes.length >= ctx.slots.hero) break;
        if (ctx.job === 'lord' && lordMains.has(h.cleanName) && h.uid !== bestLordMainUid) continue;
        if (elemHeroPair.has(h.cleanName)) { if (hasElemDeb) continue; hasElemDeb = true; }
        pickedHeroes.push(h);
      }
      return { skills: pickedSkills, heroes: pickedHeroes };
    };

    const collectStatuses = (skills, heroes) => {
      const map = { burn: [], shock: [], chaos: [] };
      if (ctx.hasCurse) { map.burn.push('저주 룬'); map.shock.push('저주 룬'); map.chaos.push('저주 룬'); }
      if (hasLv85AllStatus) {
        const lv85Name = (ctx.job === 'reaper') ? '불멸의 일격' : '찰나의 집중 II';
        map.burn.push(lv85Name); map.shock.push(lv85Name); map.chaos.push(lv85Name);
      }
      skills.filter(Boolean).forEach(s => getDeckUnitStatuses('skill', s.cleanName, s.awk).forEach(st => map[st].push(s.cleanName)));
      heroes.filter(Boolean).forEach(h => getDeckUnitStatuses('hero', h.cleanName, h.awk).forEach(st => map[st].push(h.cleanName)));
      const set = new Set();
      ['burn', 'shock', 'chaos'].forEach(k => { if (map[k].length) set.add(k); });
      return { map, set };
    };

    const calcDeckRealLog10 = (skArr, hrArr, stSet) => {
      let sLog = 0, hLog = 0;
      skArr.forEach(s => { if (s) sLog += Math.log10(Math.max(1, getDeckUnitRealMult(s, true, ctx, stSet, ownedHeroes, ownedSkills, bestMageMainUid, hrArr))); });
      hrArr.forEach(h => { if (h) hLog += Math.log10(Math.max(1, getDeckUnitRealMult(h, false, ctx, stSet, ownedHeroes, ownedSkills, bestMageMainUid, hrArr))); });
      return sLog + hLog;
    };

    let res = pickWithStatus(initSt);
    let stInfo = collectStatuses(res.skills, res.heroes);
    res = pickWithStatus(stInfo.set);
    stInfo = collectStatuses(res.skills, res.heroes);

    // 실제 최종 상태이상(stInfo.set)으로 스킬·영웅 평가치 즉시 동기화 (1상태인데 나비 61배로 뜨는 버그 차단)
    res.skills = res.skills.map(s => s ? { ...s, eval: scoreSingleDeckSkill(s, ctx, stInfo.set, bestMageMainUid) } : s);
    res.heroes = res.heroes.map(h => h ? { ...h, eval: scoreSingleDeckHero(h, ctx, stInfo.set, ownedHeroes, ownedSkills, bestLordMainUid) } : h);

    // 상태이상이 1종뿐이고 환영나비(9돌+) 보유 시: 미보유 상태이상 부여 스킬(예: 그림자 포효 2각+) 교체 실배율 비교
    const bfOwned = ownedSkills.find(s => s.cleanName === '환영나비' && s.brk >= 9);
    if (bfOwned && stInfo.set.size < 2) {
      let bestRealLog = calcDeckRealLog10(res.skills, res.heroes, stInfo.set);
      const curSkUids = new Set(res.skills.filter(Boolean).map(s => s.uid));
      const missingStatusSkills = ownedSkills.filter(s =>
        !curSkUids.has(s.uid) &&
        getDeckUnitStatuses('skill', s.cleanName, s.awk).some(st => !stInfo.set.has(st))
      );
      const protectedCore = new Set(['오버드라이브', '지옥불베기', '썬더 오빗', '보이드 펄스']);

      for (const stSk of missingStatusSkills) {
        for (let i = 0; i < res.skills.length; i++) {
          const oldSk = res.skills[i];
          if (!oldSk || oldSk.eval?.pinFirst || protectedCore.has(oldSk.cleanName) || oldSk.cleanName === '환영나비') continue;
          const candSk = [...res.skills];
          candSk[i] = stSk;
          if (!candSk.some(x => x && x.uid === bfOwned.uid)) {
            let weakIdx = -1, weakVal = Infinity;
            candSk.forEach((x, xi) => {
              if (!x || x.uid === stSk.uid || x.eval?.pinFirst || protectedCore.has(x.cleanName)) return;
              const v = getDeckUnitRealMult(x, true, ctx, stInfo.set, ownedHeroes, ownedSkills, bestMageMainUid, res.heroes);
              if (v < weakVal) { weakVal = v; weakIdx = xi; }
            });
            if (weakIdx !== -1) candSk[weakIdx] = bfOwned;
          }
          const candSt = collectStatuses(candSk, res.heroes);
          if (candSt.set.size >= 2) {
            const candLog = calcDeckRealLog10(candSk, res.heroes, candSt.set);
            if (candLog > bestRealLog + 0.001) {
              bestRealLog = candLog;
              res.skills = candSk.map(s => s ? { ...s, eval: scoreSingleDeckSkill(s, ctx, candSt.set, bestMageMainUid) } : s);
              res.heroes = res.heroes.map(h => h ? { ...h, eval: scoreSingleDeckHero(h, ctx, candSt.set, ownedHeroes, ownedSkills, bestLordMainUid) } : h);
              stInfo = candSt;
            }
          }
        }
      }
    }

    const hasButterfly = res.skills.some(s => s && s.cleanName === '환영나비' && s.brk >= 9);
    if (hasButterfly && stInfo.set.size < 2 && res.heroes.length >= 2) {
      const curSet = new Set(res.heroes.map(h => h.uid));
      const cand = ownedHeroes
        .filter(h => !curSet.has(h.uid) && getDeckUnitStatuses('hero', h.cleanName, h.awk).some(st => !stInfo.set.has(st)))
        .map(h => ({ ...h, eval: scoreSingleDeckHero(h, ctx, new Set([...stInfo.set, ...getDeckUnitStatuses('hero', h.cleanName, h.awk)]), ownedHeroes, ownedSkills, bestLordMainUid) }))
        .sort((a, b) => b.eval.score - a.eval.score)[0];
      if (cand) {
        const lastIdx = res.heroes.length - 1;
        if (!res.heroes[lastIdx].eval.pinFirst && res.heroes[lastIdx].eval.score < 200) {
          res.heroes[lastIdx] = { ...cand, eval: { ...cand.eval, role: `${cand.eval.role} (나비 유지)` } };
          stInfo = collectStatuses(res.skills, res.heroes);
          res.skills = res.skills.map(s => ({ ...s, eval: scoreSingleDeckSkill(s, ctx, stInfo.set, bestMageMainUid) }));
        }
      }
    }

    const alignedSkills = alignDeckSlotsToPinned(res.skills, ctx.slots.skill, 'sk', alignToPrevSnap);
    const alignedHeroes = alignDeckSlotsToPinned(res.heroes, ctx.slots.hero, 'hr', alignToPrevSnap);

    // 엘리시아 과성장 실배율 표시를 나머지 장착 영웅 레벨 합에 맞춰 업데이트
    const eliSlot = alignedHeroes.find(h => h && h.cleanName === '엘리시아');
    if (eliSlot && eliSlot.eval.pinFirst && ctx.overgrowth === 'eternal') {
      const otherLvSum = alignedHeroes.filter(h => h && h.cleanName !== '엘리시아').reduce((acc, h) => acc + (h.lv || 120), 0);
      const realEliMult = getDeckUnitRealMult(eliSlot, false, ctx, stInfo.set, ownedHeroes, ownedSkills, bestLordMainUid, alignedHeroes);
      eliSlot.eval = {
        ...eliSlot.eval,
        role: `1번 과성장 (Lv.${(otherLvSum * 100).toLocaleString()})`,
        multTxt: `약 ${formatKoreanNumber(Math.round(realEliMult))}배`
      };
    }

    let skillLog10 = 0, heroLog10 = 0;
    alignedSkills.forEach(s => { if (s) skillLog10 += Math.log10(Math.max(1, getDeckUnitRealMult(s, true, ctx, stInfo.set, ownedHeroes, ownedSkills, bestMageMainUid, alignedHeroes))); });
    alignedHeroes.forEach(h => { if (h) heroLog10  += Math.log10(Math.max(1, getDeckUnitRealMult(h, false, ctx, stInfo.set, ownedHeroes, ownedSkills, bestLordMainUid, alignedHeroes))); });

    const pulseName = ctx.elem === 'fire' ? '플레임 펄스' : (ctx.elem === 'light' ? '썬더 펄스' : '다크 펄스');
    return {
      skills: alignedSkills,
      heroes: alignedHeroes,
      stInfo,
      skillLog10,
      heroLog10,
      totalLog10: skillLog10 + heroLog10,
      ownedCnt: { skill: ownedSkills.length, hero: ownedHeroes.length },
      passiveOwned: { pulseName, pulseSpec: getUnionSpecByName('skill', pulseName), hyunSpec: getUnionSpecByName('hero', '현묵'), hyunyaSpec: getUnionSpecByName('hero', '현야') }
    };
  }

  function evaluateCustomDeckLoadout(skillUids, heroUids, rawCtx) {
    const ctx = { ...(rawCtx || getDeckResolvedContext()), isIdealMode: false };
    const fullSkCat = getUnionCatalog('skill').map(u => ({ ...u, cleanName: ssGetCleanUnitName(u.name) }));
    const fullHrCat = getUnionCatalog('hero').map(u => ({ ...u, cleanName: ssGetCleanUnitName(u.name) }));
    const skById = new Map(fullSkCat.map(u => [u.uid, u]));
    const hrById = new Map(fullHrCat.map(u => [u.uid, u]));

    const resolveUnit = (uid, type, byId) => {
      if (!uid) return null;
      const base = byId.get(uid);
      if (!base) return null;
      const sp = (unionUserSpecs[type] || {})[uid];
      const owned = Boolean(sp && (sp.owned || Number(sp.awk) > 0 || (sp.brk !== undefined && sp.brk !== '' && Number(sp.brk) >= 0)));
      const awk = owned ? Math.min(3, Math.max(0, parseInt(sp.awk, 10) || 0)) : 0;
      const brk = owned ? (awk > 0 ? 10 : Math.min(10, Math.max(0, parseInt(sp.brk, 10) || 0))) : 0;
      return { ...base, owned, brk, awk, lv: owned ? calcAutoUnionLevel(brk, awk) : 20 };
    };

    const skills = Array.from({ length: ctx.slots.skill }, (_, i) => resolveUnit((skillUids || [])[i], 'skill', skById));
    const heroes = Array.from({ length: ctx.slots.hero },  (_, i) => resolveUnit((heroUids || [])[i],  'hero',  hrById));
    const filledSk = skills.filter(Boolean);
    const filledHr = heroes.filter(Boolean);
    if (!filledSk.length && !filledHr.length) {
      return { hasInput: false, filledSkillCnt: 0, filledHeroCnt: 0, skills, heroes, stInfo: { map: { burn:[], shock:[], chaos:[] }, set: new Set() }, skillLog10: 0, heroLog10: 0, totalLog10: 0 };
    }

    const hasLv85AllStatus = (ctx.is4th && ctx.lv4 >= 85);
    const stMap = { burn: [], shock: [], chaos: [] };
    if (ctx.hasCurse) { stMap.burn.push('저주 룬'); stMap.shock.push('저주 룬'); stMap.chaos.push('저주 룬'); }
    if (hasLv85AllStatus) {
      const lv85Name = (ctx.job === 'reaper') ? '불멸의 일격' : '찰나의 집중 II';
      stMap.burn.push(lv85Name); stMap.shock.push(lv85Name); stMap.chaos.push(lv85Name);
    }
    filledSk.forEach(s => getDeckUnitStatuses('skill', s.cleanName, s.awk).forEach(st => stMap[st].push(s.cleanName)));
    filledHr.forEach(h => getDeckUnitStatuses('hero', h.cleanName, h.awk).forEach(st => stMap[st].push(h.cleanName)));
    const stSet = new Set();
    ['burn', 'shock', 'chaos'].forEach(k => { if (stMap[k].length) stSet.add(k); });

    let bestMageMainUid = null;
    if (ctx.job === 'mage') {
      let bestP = 0;
      filledSk.forEach(s => { const p = calcMageMainSkillPower(s, ctx).power; if (p > bestP) { bestP = p; bestMageMainUid = s.uid; } });
    }
    let bestLordMainUid = null;
    if (ctx.job === 'lord') {
      let bestP = 0;
      filledHr.forEach(h => { const p = calcLordMainHeroPower(h, ctx).power; if (p > bestP) { bestP = p; bestLordMainUid = h.uid; } });
    }

    const mageMains = new Set(['블레이즈 이럽션','플라즈마 이럽션','어비스 이럽션','플레어 필라','볼트 스파이럴','블랙 베일','인페르노 크라운','썬더 익스큐션','암영참']);
    const lordMains = new Set(['화련','청운','자월','칼리아','카이렌','모르반','레이나','일레나','묵영']);
    const isElisiaFirst = (heroes[0]?.cleanName === '엘리시아');
    const ctxForEval = isElisiaFirst ? ctx : { ...ctx, overgrowth: 'off' };

    let skillLog10 = 0, heroLog10 = 0;
    filledSk.forEach(s => {
      if (ctx.job === 'mage' && mageMains.has(s.cleanName) && s.uid !== bestMageMainUid) return; // 중복 메인딜 버프 취급 방지
      skillLog10 += Math.log10(Math.max(1, getDeckUnitRealMult(s, true, ctxForEval, stSet, filledHr, filledSk, bestMageMainUid, filledHr)));
    });
    filledHr.forEach(h => {
      if (ctx.job === 'lord' && lordMains.has(h.cleanName) && h.uid !== bestLordMainUid) return; // 중복 메인딜 버프 취급 방지
      heroLog10 += Math.log10(Math.max(1, getDeckUnitRealMult(h, false, ctxForEval, stSet, filledHr, filledSk, bestLordMainUid, filledHr)));
    });

    return {
      hasInput: true,
      filledSkillCnt: filledSk.length,
      filledHeroCnt: filledHr.length,
      skills, heroes,
      stInfo: { map: stMap, set: stSet },
      skillLog10, heroLog10,
      totalLog10: skillLog10 + heroLog10
    };
  }

  function setDeckPref(key, val) { deckHelperPref[key] = val; saveDeckHelperPref(); renderDeckHelperAll(); }
  function toggleDeckIosBool(key, currentResolvedBool) {
    deckHelperPref[key] = currentResolvedBool ? 'off' : 'on';
    saveDeckHelperPref();
    renderDeckHelperAll();
  }
  function toggleDeckOvergrowthIos(curTier) {
    deckHelperPref.overgrowth = (curTier === 'eternal') ? 'off' : 'eternal';
    saveDeckHelperPref();
    renderDeckHelperAll();
  }
  function toggleDeckGuardianIos(curType) {
    deckHelperPref.guardianType = (curType === 'mark') ? 'trans' : 'mark';
    saveDeckHelperPref();
    renderDeckHelperAll();
  }
  function toggleDeckIdealCompare() { deckHelperPref.showCompare = !deckHelperPref.showCompare; saveDeckHelperPref(); renderDeckHelperAll(); }
  function toggleDeckStageRoadmap() { deckHelperPref.showRoadmap = !deckHelperPref.showRoadmap; saveDeckHelperPref(); renderDeckHelperAll(); }
  function switchDeckQuickEditTab(tab) { deckHelperPref.quickTab = tab; saveDeckHelperPref(); renderDeckQuickRoster(); }
  function switchDeckQuickGrade(g) { deckHelperPref.quickGrade = g; saveDeckHelperPref(); renderDeckQuickRoster(); }
  function clearDeckDiffHighlights() { pinHelperBenchmark('deck', false); }

  function syncDeckFromAllHelpers(showToast = false) {
    ['stageTier', 'overgrowth', 'curseRune', 'gyeokhwa', 'elemCreate10', 'synPts'].forEach(k => deckHelperPref[k] = 'auto');
    deckHelperPref.guardianType = 'trans';
    saveDeckHelperPref();
    renderDeckHelperAll();
    if (showToast) showGlobalCopyToast('타 도우미 조건 새로고침 완료', '전직 레벨 · 룬 · 무기 · 시너지 조건이 자동 동기화되었습니다.');
  }

  function renderDeckSingleSlotCard(u, slotIdx, isSkill, isIdealView, diffInfo) {
    if (!u) {
      return `<div class="deck-slot-card is-empty"><span class="build-slot-tag" style="background:#334155; color:#cbd5e1;">${slotIdx + 1}번</span><div style="font-size:11.5px; color:#94a3b8; margin-top:4px;">미보유 / 빈칸</div></div>`;
    }
    const type = isSkill ? 'skill' : 'hero';
    const fk = (isSkill ? SKILL_ICON_MAP : HERO_ICON_MAP)[u.cleanName];
    const imgSrc = u.img || (fk ? `images/${fk}.png` : '');
    const starHtml = u.awk > 0 ? `<div class="icon-stars-top is-awk">${getAwkStarHtml(u.awk)}</div>` : (u.brk > 0 ? `<div class="icon-stars-top">${getBreakStarHtml(u.brk)}</div>` : '');
    const isMain = slotIdx === 0 && u.eval.pinFirst;
    // 종결 오버랩 모드에서는 11칸 전체 글로우를 끄고 깔끔한 목표 배지만 표시!
    const diffCls = (diffInfo && !isIdealView) ? ' slot-diff-changed' : '';
    const diffPill = diffInfo
      ? `<div class="slot-diff-pill ${diffInfo.isNew ? 'is-new' : ''}">${diffInfo.pillText}</div>`
      : '';
    const specTxt = isIdealView ? '목표 10돌·3각' : `${u.brk}돌${u.awk > 0 ? '·' + u.awk + '각' : ''}`;
    const safeName = u.cleanName.replace(/'/g, "\\'");
    const shortInit = u.cleanName.slice(0, 2);
    const thumbBody = imgSrc
      ? `<img src="${imgSrc}" alt="" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${imgSrc.replace('.png','.PNG')}';}else{this.style.display='none';this.nextElementSibling.style.display='flex';}"><div class="deck-thumb-fallback" style="display:none;">${shortInit}</div>`
      : `<div class="deck-thumb-fallback">${shortInit}</div>`;

    return `<div class="deck-slot-card ${isMain ? 'is-main' : ''} ${isIdealView ? 'is-ideal' : ''}${diffCls}"
      onmouseenter="showDeckTooltip(event,'${type}','${safeName}',${u.brk},${u.awk})"
      onmousemove="moveDeckTooltip(event)"
      onmouseleave="hideDeckTooltip()"
      onclick="showDeckTooltip(event,'${type}','${safeName}',${u.brk},${u.awk})">
      <span class="build-slot-tag" style="background:${isMain ? '#e11d48' : (isIdealView ? '#b45309' : '#0284c7')}; color:#fff;">${slotIdx + 1}번 · ${specTxt}</span>
      <div class="build-slot-thumb icon-clean-wrap" style="width:46px; height:46px; margin-bottom:5px;">${starHtml}${thumbBody}</div>
      <div class="build-slot-name" style="font-size:13px;">${u.cleanName}</div>
      <div class="build-slot-note deck-role-txt" style="color:#fde047; font-weight:800; font-size:10.5px;">${u.eval.role}</div>
      <div class="build-slot-note deck-mult-txt" style="font-size:10px;">${u.eval.multTxt}</div>
      ${diffPill}
    </div>`;
  }

  function buildDeckSplitBoardHtml(deckObj, ctx, isIdealView = false, diffMap = {}) {
    const skCount = ctx.slots.skill, hrCount = ctx.slots.hero;
    const row1 = [0, 1, 2].map(i => renderDeckSingleSlotCard(deckObj.skills[i], i, true, isIdealView, diffMap[`sk_${i}`])).join('');
    const row2 = [3, 4, 5].filter(i => i < skCount).map(i => renderDeckSingleSlotCard(deckObj.skills[i], i, true, isIdealView, diffMap[`sk_${i}`])).join('');
    const row3 = skCount >= 7 ? `<div class="deck-skill-row-1">${renderDeckSingleSlotCard(deckObj.skills[6], 6, true, isIdealView, diffMap['sk_6'])}</div>` : '';
    const heroCards = Array.from({ length: hrCount }, (_, i) => renderDeckSingleSlotCard(deckObj.heroes[i], i, false, isIdealView, diffMap[`hr_${i}`])).join('');

    return `<div class="deck-split-stage">
      <div>
        <div class="deck-col-head">
          <span class="deck-col-title">${isIdealView ? '최고 종결 스킬' : '추천 스킬'} (${skCount}슬롯 · 3-3-1)</span>
          <span class="grade-badge ${isIdealView ? 'grade-legend' : 'grade-eternal'}">${isIdealView ? '종결 기준' : `보유 ${deckObj.ownedCnt.skill}종`}</span>
        </div>
        <div class="deck-skill-rows">
          <div class="deck-skill-row-3">${row1}</div>
          ${row2 ? `<div class="deck-skill-row-3">${row2}</div>` : ''}
          ${row3}
        </div>
      </div>
      <div class="deck-split-vline"></div>
      <div>
        <div class="deck-col-head">
          <span class="deck-col-title">${isIdealView ? '최고 종결 영웅' : '추천 영웅'} (${hrCount}슬롯)</span>
          <span class="grade-badge ${isIdealView ? 'grade-legend' : 'grade-eternal'}">${isIdealView ? '종결 기준' : `보유 ${deckObj.ownedCnt.hero}종`}</span>
        </div>
        <div class="deck-hero-grid">${heroCards}</div>
      </div>
    </div>`;
  }

  function buildDeckStageRoadmapHtml(ctx) {
    const { job, elem, stageTier } = ctx;
    const debSk  = elem === 'fire' ? '불벼락' : (elem === 'light' ? '뇌전검무' : '암흑붕괴');
    const pulseSk= elem === 'fire' ? '플레임 펄스' : (elem === 'light' ? '썬더 펄스' : '다크 펄스');
    const m3Sk   = elem === 'fire' ? '플레어 필라' : (elem === 'light' ? '볼트 스파이럴' : '블랙 베일');
    const m4Sk   = elem === 'fire' ? '블레이즈 이럽션' : (elem === 'light' ? '플라즈마 이럽션' : '어비스 이럽션');
    const l3Hr   = elem === 'fire' ? '칼리아' : (elem === 'light' ? '카이렌' : '모르반');
    const l4Hr   = elem === 'fire' ? '화련' : (elem === 'light' ? '청운' : '자월');
    const oldHr  = elem === 'fire' ? '플레어' : (elem === 'light' ? '프레이야' : '엘리제');
    const newHr  = elem === 'fire' ? '이그니스' : (elem === 'light' ? '제논' : '다미안');
    const jobSk  = job === 'reaper' ? '썬더 오빗' : (job === 'mage' ? '지옥불베기' : '보이드 펄스');
    const jobHr  = job === 'reaper' ? '셀렌' : (job === 'mage' ? '카엔' : '카엘');
    const rpEnd5 = elem === 'dark' ? '루비' : '케인';

    const plans = {
      early: {
        title: '입문 (Lv.5,000 미만) — 초반 육성 및 1차 준비 목표',
        now: [{ t:'skill', n:'전투태세', req:'풀돌', note:'공증·이속' }, { t:'skill', n:'집중모드', req:'풀돌', note:'크피 버프' }, { t:'hero', n:'오로라', req:'보유', note:'화상 부여' }, { t:'hero', n:'바토리', req:'보유', note:'감전 확률' }, { t:'hero', n:'나찰', req:'보유', note:'혼돈·게이지' }],
        prep: [{ t:'skill', n:'오버드라이브', req:'최우선 확보', note:'전 직업 1순위' }, { t:'hero', n:'셀렌', req:'6돌 권장', note:'초반 사신 핵심' }, { t:'hero', n:'엘리시아', req:'3돌↑', note:'영원 과성장 준비' }]
      },
      '1st': {
        title: '1차 전직 — 9돌파 핵심 컷 & 2~3차 대비 육성 목표',
        now: [{ t:'skill', n:jobSk, req:'10돌·1각', note:'직업 필수 버프' }, { t:'skill', n:'오버드라이브', req:'9돌➔10돌', note:'전 직업 최우선' }, { t:'skill', n:debSk, req:'9돌 필수', note:'9돌 미만 금지' }, { t:'skill', n:'환영나비', req:'9돌 필수', note:'2상태이상 취약' }, { t:'hero', n:jobHr, req:'10돌·1각', note:'직업 전용 영웅' }, { t:'hero', n:'나리타', req:'3각 필수', note:'상시 501배' }],
        prep: [{ t:'hero', n:'솔라리스', req:'9돌 목표', note:'붕괴 + 과성장 졸업' }, { t:'hero', n:newHr, req:'2~3각 목표', note:'시너지 400/600점' }, { t:'hero', n:'현묵', req:'1각 필수', note:'미장착 보유효과' }, ...(job==='lord'?[{ t:'hero', n:l3Hr, req:'10돌 준비', note:'3차 메인딜 대비' }]:[])]
      },
      '2nd': {
        title: '2차 전직 — 올 1각 도배 & 3차 메인딜 사전 육성 목표',
        now: [{ t:'skill', n:'오버드라이브', req:'3각 최우선', note:'1순위 3각' }, { t:'skill', n:jobSk, req:'10돌·1각↑', note:'직업 전용' }, { t:'skill', n:'엘리멘탈 차지', req:'2각↑', note:'공용 핵심 버프' }, { t:'hero', n:'엘리시아', req:'3돌~10돌', note:'영원 과성장 1번' }, { t:'hero', n:'나리타', req:'3각 필수', note:'상시 501배' }, ...(job==='mage'?[{ t:'skill', n:m3Sk, req:'10돌·1각 주차', note:'3차 메인딜(3각X)' }]:[])],
        prep: [{ t:'skill', n:'크림슨 웨이브', req:'명함~1각', note:'출혈 받피증 고정' }, { t:'skill', n:pulseSk, req:'1각 필수', note:'주속성 보유효과' }, { t:'hero', n:newHr, req:'시너지 600점+', note:`${oldHr} 대체 준비` }, ...(job==='lord'?[{ t:'hero', n:'백운귀', req:'3각·시너지300', note:'상시 501배' }]:[])]
      },
      '3rd': {
        title: '3차 전직 — 3차 완성 & 4차 주력기 사전 육성 목표',
        now: [{ t:'skill', n:'오버드라이브', req:'3각 필수', note:'부동의 1순위' }, { t:'skill', n:'엘리멘탈 차지', req:'3각(251배)', note:'3차 풀효율' }, { t:'skill', n:'크림슨 웨이브', req:'1각↑ 고정', note:'고대/영원 무기 연동' }, ...(job==='mage'?[{ t:'skill', n:m3Sk, req:'1각 주차', note:'4차 신스킬에 3각' }]:[]), ...(job==='lord'?[{ t:'hero', n:l3Hr, req:'1각 주차', note:'4차 신영웅에 3각' }]:[]), { t:'hero', n:'나리타', req:'3각 필수', note:'501배 고정' }, { t:'hero', n:jobHr, req:'3각 목표', note:'직업 핵심 버퍼' }],
        prep: [...(job==='mage'?[{ t:'skill', n:m4Sk, req:'4차 3각 목표', note:'4차 종결 주력딜' }]:[]), ...(job==='lord'?[{ t:'hero', n:l4Hr, req:'4차 3각 목표', note:'4차 종결 주력딜' }]:[]), { t:'hero', n:'솔라리스', req:'9돌~3각', note:'시너지 600점 391배' }, { t:'hero', n:newHr, req:'3각(시너지600+)', note:job==='lord'?'4차 한계초월 난사':'신영웅 391배' }, ...(job==='reaper'?[{ t:'hero', n:rpEnd5, req:'1~3각 목표', note:elem==='dark'?'어둠사신 루비 고정':'화염·번개사신 케인 고정' }]:[])]
      }
    };
    plans['3rd35'] = { ...plans['3rd'], title: '3차 전직 (Lv.35+ 확장) — 4차 직전 핵심 완성 목표' };
    plans['4th'] = {
      title: '4차 전직 — 최종 종결 완성 목표 (4차 주력기 · Lv.75~80 낙인 · 원소창조)',
      now: [...(job==='mage'?[{ t:'skill', n:m4Sk, req:'10돌·3각 최우선', note:'4차 1번 메인딜' }]:[]), ...(job==='lord'?[{ t:'hero', n:l4Hr, req:'10돌·3각 최우선', note:'4차 주기전환 II' }]:[]), { t:'skill', n:'오버드라이브', req:'3각 필수', note:'한계초월/졸업 코어' }, { t:'skill', n:debSk, req:'3각(원소창조 881배)', note:'Lv.75 상위 낙인' }, { t:'hero', n:'솔라리스', req:'3각(시너지600+)', note:'391배 종결' }, { t:'hero', n:newHr, req:'3각(시너지600+)', note:job==='lord'?'한계초월 쿨0 난사':'391배 종결' }, ...(job==='reaper'?[{ t:'hero', n:rpEnd5, req:'3각 목표', note:elem==='dark'?'어둠사신 루비 고정':'화염·번개사신 케인(101배) 고정' }]:[]), ...(job==='mage'&&elem==='fire'?[{ t:'skill', n:'그림자 포효', req:'3각 필수', note:'불앜메 Lv.80 혼돈낙인' }]:[])],
      prep: [{ t:'skill', n:pulseSk, req:'1각 필수(3각 최후)', note:'보유효과 마무리' }, { t:'hero', n:'현묵', req:'1각 필수(3각 최후)', note:'보유효과 마무리' }, { t:'skill', n:'크림슨 웨이브', req:'3각 마무리', note:'영원 무기 출혈 증폭' }]
    };

    const p = plans[stageTier] || plans['3rd'];
    const mkChip = (item) => {
      const sp = getUnionSpecByName(item.t, item.n);
      const fk = (item.t === 'skill' ? SKILL_ICON_MAP : HERO_ICON_MAP)[item.n];
      const stTxt = !sp.owned ? '<span style="color:#f87171;">미보유</span>' : `<span style="color:#6ee7b7;">${sp.brk}돌${sp.awk>0?'·'+sp.awk+'각':''}</span>`;
      const safeN = item.n.replace(/'/g, "\\'");
      return `<div class="deck-qcard-tip" style="background:#131d33; border:1px solid #334155; border-radius:9px; padding:7px 10px; display:flex; align-items:center; gap:8px; cursor:pointer;"
        onmouseenter="showDeckTooltip(event,'${item.t}','${safeN}',${sp.brk||0},${sp.awk||0})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" onclick="showDeckTooltip(event,'${item.t}','${safeN}',${sp.brk||0},${sp.awk||0})">
        ${fk ? `<img src="images/${fk}.png" style="width:30px;height:30px;border-radius:6px;object-fit:cover;flex-shrink:0;" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${fk}.jpg';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${fk}.PNG';}else{this.style.display='none';}">` : ''}
        <div style="min-width:0; flex:1; line-height:1.3;">
          <div style="display:flex; justify-content:space-between; gap:4px; align-items:center;"><strong style="font-size:12px; color:#fff;">${item.n}</strong><span style="font-size:10.5px; font-weight:800;">${stTxt}</span></div>
          <div style="font-size:10.5px; color:#fde047; font-weight:700;">목표: ${item.req} <span style="color:#94a3b8; font-weight:600;">· ${item.note}</span></div>
        </div>
      </div>`;
    };

    return `<div style="background:#0f172a; border:1.5px solid #10b981; border-left:4px solid #34d399; border-radius:12px; padding:13px 15px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px; padding-bottom:7px; border-bottom:1px dashed #334155;">
        <strong style="font-size:13.5px; color:#6ee7b7;">${p.title}</strong>
        <button type="button" class="deck-act-btn" onclick="openAwakeningHelperFromHub()" style="padding:4px 9px; font-size:11px;">각성 우선순위 가이드</button>
      </div>
      <div style="font-size:11.5px; font-weight:800; color:#fde047; margin-bottom:6px;">1. 현재 차수 핵심 육성 목표</div>
      <div class="grid-3" style="gap:7px; margin-bottom:11px;">${p.now.map(mkChip).join('')}</div>
      <div style="font-size:11.5px; font-weight:800; color:#7dd3fc; margin-bottom:6px;">2. 다음 차수를 위해 미리 키워둘 목록</div>
      <div class="grid-3" style="gap:7px;">${p.prep.map(mkChip).join('')}</div>
    </div>`;
  }

  function renderDeckHelperAll() {
    const ctx = getDeckResolvedContext();
    ['reaper', 'mage', 'lord'].forEach(j => document.getElementById('dk_job_' + j)?.classList.toggle('selected', j === ctx.job));
    ['fire', 'light', 'dark'].forEach(e => document.getElementById('dk_elem_' + e)?.classList.toggle('selected', e === ctx.elem));

    const slotBadge = document.getElementById('deck_slot_count_badge');
    if (slotBadge) slotBadge.innerText = `스킬 ${ctx.slots.skill}칸 · 영웅 ${ctx.slots.hero}칸`;

    const cmpBtn = document.getElementById('deck_compare_toggle_btn');
    if (cmpBtn) cmpBtn.classList.toggle('is-on', Boolean(deckHelperPref.showCompare));
    const goalBtn = document.getElementById('deck_goal_toggle_btn');
    if (goalBtn) goalBtn.classList.toggle('is-on', Boolean(deckHelperPref.showRoadmap));

    // 1. 전직 단계 라디오
    const stagePills = document.getElementById('deck_stage_pills');
    if (stagePills) {
      const stageKr = { early:'입문', '1st':'1차', '2nd':'2차', '3rd':'3차', '3rd35':'3차35+', '4th':'4차' }[ctx.stageTier] || '3차';
      const defs = [
        { k:'auto', l:`자동 (${stageKr})` }, { k:'early', l:'입문 (<5천)' }, { k:'1st', l:'1차' },
        { k:'2nd', l:'2차' }, { k:'3rd', l:'3차 (<35)' }, { k:'3rd35', l:'3차 (35+)' }, { k:'4th', l:'4차' }
      ];
      stagePills.innerHTML = defs.map(d => `<div class="radio-pill ${deckHelperPref.stageTier===d.k?'selected':''}" onclick="setDeckPref('stageTier','${d.k}')" style="padding:6px 5px; font-size:11.5px; min-width:66px;">${d.l}</div>`).join('');
    }

    // 2. 아이폰식 ON/OFF 슬라이드 토글 + 각성 시너지 바
    const condBox = document.getElementById('deck_cond_controls_box');
    if (condBox) {
      const mkIos = (title, sub, isOn, onclickJs) => `
        <div class="ios-sw-row ${isOn ? 'is-on' : ''}" onclick="${onclickJs}">
          <div class="ios-sw-label">${title}<small>${sub}</small></div>
          <div class="ios-sw-track"><div class="ios-sw-thumb"></div></div>
        </div>`;
      const synBtns = [['auto',`자동(${ctx.synPts})`],['100','100+'],['200','200+'],['400','400+'],['600','600+']].map(([v, l]) =>
        `<button type="button" class="seg-pill-btn ${deckHelperPref.synPts===v?'active':''}" onclick="setDeckPref('synPts','${v}')" style="padding:3px 8px; font-size:11px;">${l}</button>`
      ).join('');
      condBox.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
          <span class="newbie-star-pill">★ 필수 · 조건 적용 후 확인</span>
          <strong style="font-size:12px; color:#fde047;">내 캐릭터 룬 · 원소창조 · 수호신 조건 (스위치로 변경 가능)</strong>
        </div>
        <div class="ios-cond-grid">
          ${mkIos('영원 과성장 룬', ctx.overgrowth==='eternal'?'ON · 엘리시아 1번':'OFF · 솔라리스 우위', ctx.overgrowth==='eternal', `toggleDeckOvergrowthIos('${ctx.overgrowth}')`)}
          ${mkIos('저주 / 저주II 룬', ctx.hasCurse?'ON · 3상태 자동':'OFF · 직접 부여', ctx.hasCurse, `toggleDeckIosBool('curseRune',${ctx.hasCurse})`)}
          ${mkIos('격화 룬 (루비)', ctx.hasGyeokhwa?'ON · 격화 발동':'OFF · 미착용', ctx.hasGyeokhwa, `toggleDeckIosBool('gyeokhwa',${ctx.hasGyeokhwa})`)}
          ${mkIos('원소창조 10돌', ctx.ec10?'ON · 디버프 881배':'OFF · 111배', ctx.ec10, `toggleDeckIosBool('elemCreate10',${ctx.ec10})`)}
          ${mkIos('표식 수호신', ctx.guardianType==='mark'?'ON · 표식(래디언스)':'OFF · 변신(세리아)', ctx.guardianType==='mark', `toggleDeckGuardianIos('${ctx.guardianType}')`)}
        </div>
        <div style="margin-top:8px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; padding-top:8px; border-top:1px dashed #334155;">
          <span style="font-size:11.5px; font-weight:800; color:#cbd5e1;">각성 시너지 기준 <small style="color:#6ee7b7;">(현재 ${ctx.synPts}점 · 이그니스류/솔라리스/백운귀 연동)</small></span>
          <div style="display:flex; gap:4px; flex-wrap:wrap;">${synBtns}</div>
        </div>`;
    }

    // 3. 내 보유 스펙 최적 덱 (기존 슬롯 위치 영구 고정) & 최고 종결 덱 계산
    const myDeck = solveOptimalDeck(ctx, false, DECK_DIFF_STATE.prev);
    const idealDeck = solveOptimalDeck(ctx, true, DECK_DIFF_STATE.prev);

    const curSnap = {};
    for (let i = 0; i < ctx.slots.skill; i++) curSnap[`sk_${i}`] = { label: `스킬 ${i + 1}`, uid: myDeck.skills[i]?.uid || '', name: myDeck.skills[i]?.cleanName || '' };
    for (let i = 0; i < ctx.slots.hero; i++)  curSnap[`hr_${i}`] = { label: `영웅 ${i + 1}`, uid: myDeck.heroes[i]?.uid || '', name: myDeck.heroes[i]?.cleanName || '' };

    // 유니온과 동일: 기준점(HELPER_BENCHMARK.deck)이 살아있는 동안 모든 누적 변경사항 유지!
    if (!isRestoringState && DECK_DIFF_STATE.prev) {
      const nextDiffs = {};
      Object.entries(curSnap).forEach(([k, info]) => {
        const old = DECK_DIFF_STATE.prev[k];
        if ((old?.uid || '') !== info.uid && (old?.name || info.name)) {
          nextDiffs[k] = {
            slotLabel: info.label,
            oldName: old?.name || '',
            newName: info.name || '비어있음',
            isNew: !old?.name,
            pillText: old?.name ? `변경 · 이전: ${old.name}` : '신규 추천'
          };
        }
      });
      if (HELPER_BENCHMARK.deck.active || Object.keys(nextDiffs).length > 0) DECK_DIFF_STATE.diffs = nextDiffs;
    }
    if (!HELPER_BENCHMARK.deck.active) DECK_DIFF_STATE.prev = curSnap;
    persistPinnedLayout('deck', curSnap);
    renderHelperBenchmarkBar('deck', 'deck_diff_summary_bar', myDeck.totalLog10, curSnap);

    const diffBar = document.getElementById('deck_diff_summary_bar');
    if (diffBar) {
      const entries = Object.values(DECK_DIFF_STATE.diffs || {});
      if (entries.length === 0 || deckHelperPref.showCompare) {
        diffBar.style.display = 'none';
      } else {
        diffBar.innerHTML = `<div class="diff-summary-items"><span style="color:#fde047; font-weight:900; white-space:nowrap;">추천 변경 (${entries.length}칸)</span>${entries.map(d => `<span class="diff-summary-chip">[${d.slotLabel}] ${d.oldName ? `<span style="color:#94a3b8; text-decoration:line-through;">${d.oldName}</span> ➔ ` : ''}<strong>${d.newName}</strong></span>`).join('')}</div><button type="button" class="diff-clear-btn" onclick="clearDeckDiffHighlights()">${getConfirmCheckSvg()}<span>변경 확인 (알림 끄기)</span></button>`;
        diffBar.style.display = 'flex';
      }
    }

    // 4. 상태이상 3종 추적 바 (오버랩 중이면 종결 덱 기준 표시)
    const activeDeck = deckHelperPref.showCompare ? idealDeck : myDeck;
    const stBar = document.getElementById('deck_status_tracker_bar');
    if (stBar) {
      const m = activeDeck.stInfo.map;
      const mkChip = (lbl, arr, col) => `<span class="cond-chip ${arr.length?'is-on':'is-off'}" style="${arr.length?`border-color:${col};`:''}">${lbl}: <strong style="color:${arr.length?col:'#64748b'};">${arr.length ? arr.slice(0,2).join(', ') : '미부여'}</strong></span>`;
      stBar.innerHTML = `<div style="background:#0f172a; border:1px solid #334155; border-radius:9px; padding:8px 11px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
          <strong style="font-size:11.5px; color:#fde047;">상태이상 3종 (${activeDeck.stInfo.set.size}/3)</strong>
          ${mkChip('화상', m.burn, '#fb923c')}
          ${mkChip('감전', m.shock, '#38bdf8')}
          ${mkChip('혼돈', m.chaos, '#c084fc')}
        </div>
        <span style="font-size:10.5px; color:#94a3b8;">${(ctx.hasGyeokhwa || activeDeck.heroes.some(h => h && h.cleanName === '루비')) ? '루비·격화 활성 ➔ 3상태이상 필요' : (activeDeck.skills.some(s => s && s.cleanName === '환영나비' && s.brk >= 9) ? '루비·격화 미착용 ➔ 환영나비 2상태만 충족하면 완료!' : '주속성 상태이상 유지')}</span>
      </div>`;
    }

    // 5. 좌/우 추천 보드 (종결 비교 ON 시 이 자리에 스르륵 오버랩!)
    const overlapWrap = document.getElementById('deck_overlap_stage');
    const recBoard = document.getElementById('deck_recommended_board');
    if (overlapWrap) overlapWrap.classList.toggle('is-ideal-overlay', Boolean(deckHelperPref.showCompare));

    if (recBoard) {
      if (deckHelperPref.showCompare) {
        // 종결 덱과 내 현재 덱의 차이만 슬롯별로 표시
        const idealDiffMap = {};
        const mySkUids = new Set(myDeck.skills.filter(Boolean).map(x => x.uid));
        const myHrUids = new Set(myDeck.heroes.filter(Boolean).map(x => x.uid));
        idealDeck.skills.forEach((u, i) => {
          if (!u) return;
          const mySp = getUnionSpecByName('skill', u.cleanName);
          if (!mySkUids.has(u.uid)) idealDiffMap[`sk_${i}`] = { isNew: true, pillText: mySp.owned ? `교체 목표 (${mySp.brk}돌·${mySp.awk}각)` : '미보유 목표' };
          else if (mySp.awk < 3) idealDiffMap[`sk_${i}`] = { isNew: false, pillText: `현재 ${mySp.brk}돌·${mySp.awk}각 ➔ 3각` };
        });
        idealDeck.heroes.forEach((u, i) => {
          if (!u) return;
          const mySp = getUnionSpecByName('hero', u.cleanName);
          if (!myHrUids.has(u.uid)) idealDiffMap[`hr_${i}`] = { isNew: true, pillText: mySp.owned ? `교체 목표 (${mySp.brk}돌·${mySp.awk}각)` : '미보유 목표' };
          else if (mySp.awk < 3) idealDiffMap[`hr_${i}`] = { isNew: false, pillText: `현재 ${mySp.brk}돌·${mySp.awk}각 ➔ 3각` };
        });

        const gapLog = Math.max(0, idealDeck.totalLog10 - myDeck.totalLog10);
        const gapTxt = gapLog > 0.005 ? `종결 완성 시 현재 대비 ${formatDeltaMultiplierText(gapLog)} 상승` : '현재 차수 종결 배율 도달!';
        recBoard.innerHTML = `
          <div class="deck-overlap-banner">
            <span>최고 종결 목표 오버랩 보기 (10돌·3각 풀세팅 기준 · ${gapTxt})</span>
            <button type="button" class="deck-act-btn" onclick="toggleDeckIdealCompare()" style="padding:4px 9px; font-size:11px;">내 추천 덱으로 복귀</button>
          </div>
          ${buildDeckSplitBoardHtml(idealDeck, ctx, true, idealDiffMap)}`;
      } else {
        const noOwned = (myDeck.ownedCnt.skill === 0 && myDeck.ownedCnt.hero === 0)
          ? `<div style="background:rgba(245,158,11,0.12); border:1px solid #f59e0b; border-radius:9px; padding:9px 12px; margin-bottom:10px; font-size:12px; color:#fef08a;">보유 등록된 스킬·영웅이 없습니다. 아래 빠른 설정이나 유니온에 돌파·각성을 입력하면 맞춤 추천이 즉시 표시됩니다.</div>`
          : '';
        const pName = myDeck.passiveOwned.pulseName, pSp = myDeck.passiveOwned.pulseSpec, hSp = myDeck.passiveOwned.hyunSpec, hySp = myDeck.passiveOwned.hyunyaSpec;
        const pFk = SKILL_ICON_MAP[pName] || 'flame_p';
        const pCurMult = !pSp.owned || pSp.awk <= 0 ? '미각성 (1각 11배 · 2각 61배 · 3각 301배)' : (pSp.awk === 1 ? '현재 11배 (2각 61배 · 3각 301배)' : (pSp.awk === 2 ? '현재 61배 (3각 301배)' : '현재 301배 (MAX)'));
        const hCurMult = !hSp.owned || hSp.awk <= 0 ? '미각성 (1각 31배 · 2각 121배 · 3각 421배)' : (hSp.awk === 1 ? '현재 31배 (2각 121배 · 3각 421배)' : (hSp.awk === 2 ? '현재 121배 (3각 421배)' : '현재 421배 (MAX)'));
        const hyCurMult = !hySp?.owned || hySp.awk <= 0 ? '미각성 (4차 1각 31배 · 2각 121배 · 3각 421배)' : (hySp.awk === 1 ? '현재 31배 (2각 121배 · 3각 421배)' : (hySp.awk === 2 ? '현재 121배 (3각 421배)' : '현재 421배 (MAX)'));
        const safePName = pName.replace(/'/g, "\\'");

        const passiveBar = `<div style="margin-top:12px; background:#090e1a; border:1.5px solid #26334a; border-radius:11px; padding:10px 13px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
            <strong style="font-size:12px; color:#6ee7b7;">미장착 보유효과 스킬 · 영웅 (슬롯에 끼우지 않아도 발동 · 1각 도배 필수!)</strong>
            <span style="font-size:10.5px; color:#94a3b8;">클릭(터치) 시 보유효과 상세 확인</span>
          </div>
          <div class="grid-3" style="gap:8px;">
            <div class="deck-qcard-tip" onclick="showDeckTooltip(event,'skill','${safePName}',${pSp.brk||10},${pSp.awk||1})" onmouseenter="showDeckTooltip(event,'skill','${safePName}',${pSp.brk||10},${pSp.awk||1})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" style="background:#131d33; border:1.5px solid ${pSp.awk>=1?'#10b981':'#f59e0b'}; border-radius:9px; padding:8px 10px; display:flex; align-items:center; gap:9px; cursor:pointer;">
              <div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:8px; border:1.5px solid ${pSp.awk>=1?'#34d399':'#fbbf24'}; background:#0f172a; flex-shrink:0;">
                ${pSp.awk > 0 ? `<div class="icon-stars-top is-awk" style="font-size:9px;">${getAwkStarHtml(pSp.awk)}</div>` : ''}
                <img src="images/${pFk}.png" alt="${pName}" onerror="this.style.display='none';">
              </div>
              <div style="min-width:0; flex:1; line-height:1.3;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                  <strong style="font-size:12.5px; color:#ffffff;">${pName} <small style="color:#7dd3fc;">(스킬)</small></strong>
                  <span class="mini-tag" style="background:${pSp.awk>=1?'#059669':'#b45309'}; color:#fff;">${pSp.owned ? `${pSp.brk}돌·${pSp.awk}각` : '미보유'}</span>
                </div>
                <div style="font-size:10.5px; color:#fde047; font-weight:800; margin-top:2px;">${pCurMult}</div>
              </div>
            </div>
            <div class="deck-qcard-tip" onclick="showDeckTooltip(event,'hero','현묵',${hSp.brk||10},${hSp.awk||1})" onmouseenter="showDeckTooltip(event,'hero','현묵',${hSp.brk||10},${hSp.awk||1})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" style="background:#131d33; border:1.5px solid ${hSp.awk>=1?'#10b981':'#f59e0b'}; border-radius:9px; padding:8px 10px; display:flex; align-items:center; gap:9px; cursor:pointer;">
              <div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:8px; border:1.5px solid ${hSp.awk>=1?'#34d399':'#fbbf24'}; background:#0f172a; flex-shrink:0;">
                ${hSp.awk > 0 ? `<div class="icon-stars-top is-awk" style="font-size:9px;">${getAwkStarHtml(hSp.awk)}</div>` : ''}
                <img src="images/hyunmuk.png" alt="현묵" onerror="this.style.display='none';">
              </div>
              <div style="min-width:0; flex:1; line-height:1.3;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                  <strong style="font-size:12.5px; color:#ffffff;">현묵 <small style="color:#f9a8d4;">(3차)</small></strong>
                  <span class="mini-tag" style="background:${hSp.awk>=1?'#059669':'#b45309'}; color:#fff;">${hSp.owned ? `${hSp.brk}돌·${hSp.awk}각` : '미보유'}</span>
                </div>
                <div style="font-size:10.5px; color:#fde047; font-weight:800; margin-top:2px;">${hCurMult}</div>
              </div>
            </div>
            <div class="deck-qcard-tip" onclick="showDeckTooltip(event,'hero','현야',${hySp?.brk||10},${hySp?.awk||1})" onmouseenter="showDeckTooltip(event,'hero','현야',${hySp?.brk||10},${hySp?.awk||1})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" style="background:#131d33; border:1.5px solid ${hySp?.awk>=1?'#10b981':'#f59e0b'}; border-radius:9px; padding:8px 10px; display:flex; align-items:center; gap:9px; cursor:pointer;">
              <div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:8px; border:1.5px solid ${hySp?.awk>=1?'#34d399':'#fbbf24'}; background:#0f172a; flex-shrink:0;">
                ${hySp?.awk > 0 ? `<div class="icon-stars-top is-awk" style="font-size:9px;">${getAwkStarHtml(hySp.awk)}</div>` : ''}
                <img src="images/hero_hyunya.png" alt="현야" onerror="this.style.display='none';">
              </div>
              <div style="min-width:0; flex:1; line-height:1.3;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                  <strong style="font-size:12.5px; color:#ffffff;">현야 <small style="color:#c084fc;">(4차)</small></strong>
                  <span class="mini-tag" style="background:${hySp?.awk>=1?'#059669':'#b45309'}; color:#fff;">${hySp?.owned ? `${hySp.brk}돌·${hySp.awk}각` : '미보유'}</span>
                </div>
                <div style="font-size:10.5px; color:#fde047; font-weight:800; margin-top:2px;">${hyCurMult}</div>
              </div>
            </div>
          </div>
        </div>`;
        const reaperNote = (ctx.job === 'reaper' && ctx.elem !== 'dark')
          ? `<div style="margin-top:9px; font-size:11.5px; color:#fed7aa; background:rgba(249,115,22,0.12); border:1px solid rgba(249,115,22,0.45); border-radius:8px; padding:8px 11px;"><strong>[${ctx.elem==='fire'?'화염':'번개'} 사신 종결]</strong> 그림자 포효가 빠지는 시점부터 루비 대신 <strong>케인</strong>을 고정합니다. (화상 부여로 환영나비 241배 유지 + 모속피 증폭 101배 · 어둠 사신만 루비 고정)</div>`
          : '';

        recBoard.innerHTML = `${getMiniTooltipGuideBannerHtml()}${noOwned}${buildDeckSplitBoardHtml(myDeck, ctx, false, DECK_DIFF_STATE.diffs)}${passiveBar}${reaperNote}`;
      }
    }

    // 6. 하단 스킬 × 영웅 종합 배율 대시보드
    const multDash = document.getElementById('deck_mult_dashboard');
    if (multDash) {
      const d = activeDeck;
      const diffGapLog = idealDeck.totalLog10 - myDeck.totalLog10;
      multDash.innerHTML = `<div class="result-dashboard" style="margin-top:0; padding:16px 18px;">
        <div class="res-label">${deckHelperPref.showCompare ? '현재 차수 최고 종결 덱 종합 곱연산 배율' : '현재 추천 스킬 × 영웅 종합 곱연산 배율'}</div>
        <div class="res-value" style="font-size:26px; color:#38bdf8; margin-bottom:6px;">${formatLog10ShortMult(d.totalLog10)}</div>
        <div class="res-sub" style="font-size:12.5px;">
          <span>스킬 종합: <strong style="color:#7dd3fc;">${formatLog10ShortMult(d.skillLog10)}</strong></span>
          <span>×</span>
          <span>영웅 종합: <strong style="color:#f9a8d4;">${formatLog10ShortMult(d.heroLog10)}</strong></span>
          ${!deckHelperPref.showCompare && diffGapLog > 0.005 ? `<span>|</span><span>종결 목표까지 잔여 성장폭: <strong style="color:#fde047;">${formatDeltaMultiplierText(diffGapLog)}</strong></span>` : ''}
        </div>
      </div>`;
    }

    // 7. 스르륵 열리는 패널: 현재 차수 육성 목표
    const goalPanel = document.getElementById('deck_stage_roadmap_panel');
    if (goalPanel) {
      goalPanel.classList.toggle('open', deckHelperPref.showRoadmap);
      if (deckHelperPref.showRoadmap) goalPanel.innerHTML = buildDeckStageRoadmapHtml(ctx);
    }

    renderDeckQuickRoster();
  }

  let deckQuickAutoTabTimer = null;
  let deckBoardDebounceTimer = null;

  function scheduleDeckBoardRefresh(delayMs = 420) {
    if (deckBoardDebounceTimer) clearTimeout(deckBoardDebounceTimer);
    deckBoardDebounceTimer = setTimeout(() => {
      deckBoardDebounceTimer = null;
      syncUnionToRuneConditions();
      calculateBestRuneLoadout();
      if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
      window._skipDeckQuickRosterRender = true;
      try { renderDeckHelperAll(); } finally { window._skipDeckQuickRosterRender = false; }
      triggerAutoSave();
    }, delayMs);
  }

  function focusNextDeckBrkInput(curUid, dir = 1) {
    const allInputs = Array.from(document.querySelectorAll('#deck_quick_roster_container .deck-brk-autotab'));
    const idx = allInputs.findIndex(el => el.id === `dk_brk_${curUid}`);
    if (idx !== -1 && idx + dir >= 0 && idx + dir < allInputs.length) {
      const nextEl = allInputs[idx + dir];
      nextEl.focus();
      nextEl.select();
    }
  }

  function updateSingleDeckQuickCardUI(type, uid, grade, skipInputVal = false) {
    const sp = (unionUserSpecs[type] || {})[uid];
    const owned = Boolean(sp && sp.owned);
    const brk = owned ? sp.brk : 0, awk = owned ? sp.awk : 0;

    document.getElementById(`dk_qcard_${uid}`)?.classList.toggle('owned', owned);
    const inpEl = document.getElementById(`dk_brk_${uid}`);
    if (inpEl) {
      if (!skipInputVal) inpEl.value = owned ? String(brk) : '';
      inpEl.style.borderColor = owned ? '#10b981' : '#334155';
      inpEl.style.background = owned ? 'rgba(16, 185, 129, 0.14)' : '#090d16';
    }
    const subEl = document.getElementById(`dk_qsub_${uid}`);
    if (subEl) { subEl.style.color = owned ? '#fde047' : '#64748b'; subEl.innerText = owned ? `${brk}돌${awk > 0 ? '·' + awk + '각' : ''}` : '미보유'; }
    const starEl = document.getElementById(`dk_qstars_${uid}`);
    if (starEl) {
      starEl.className = `icon-stars-top ${awk > 0 ? 'is-awk' : ''}`;
      starEl.innerHTML = owned ? (awk > 0 ? getAwkStarHtml(awk) : (brk > 0 ? getBreakStarHtml(brk) : '')) : '';
    }
    [1, 2, 3].forEach(a => {
      const btn = document.getElementById(`dk_qawk_${uid}_${a}`);
      if (!btn) return;
      const act = owned && awk === a;
      btn.style.borderColor = act ? '#e879f9' : '#334155';
      btn.style.background = act ? '#7e22ce' : '#0f172a';
      btn.style.color = act ? '#ffffff' : '#cbd5e1';
    });
  }

  function setDeckQuickUnitSpec(type, uid, grade, brk, awk, skipInputVal = false, delayMs = 420) {
    if (!unionUserSpecs[type]) unionUserSpecs[type] = {};
    if (brk === -1) delete unionUserSpecs[type][uid];
    else unionUserSpecs[type][uid] = { owned: true, grade, lv: calcAutoUnionLevel(brk, awk), brk, awk };

    saveUnionDataToLocal(true);
    updateSingleDeckQuickCardUI(type, uid, grade, skipInputVal);
    // 입력을 끝마친 뒤 보드가 부드럽게 한 번에 반영 (연속 오토탭 튐 0%)
    scheduleDeckBoardRefresh(delayMs);
  }

  function onDeckQuickBrkAutoTab(inputEl, type, uid, grade) {
    if (deckQuickAutoTabTimer) { clearTimeout(deckQuickAutoTabTimer); deckQuickAutoTabTimer = null; }
    let raw = inputEl.value.replace(/[^0-9]/g, '');
    if (raw === '') { setDeckQuickUnitSpec(type, uid, grade, -1, 0, true, 450); return; }
    let num = parseInt(raw, 10);
    if (num > 10) {
      raw = raw.slice(-2); num = parseInt(raw, 10);
      if (num > 10) { raw = raw.slice(-1); num = parseInt(raw, 10); }
    }
    inputEl.value = num;
    const prev = (unionUserSpecs[type] || {})[uid];
    const awk = (num === 10 && prev && prev.owned) ? (prev.awk || 0) : 0;

    // '1' 입력 시 '10' 입력 대기(360ms) 동안은 보드가 미리 흔들리지 않도록 보류!
    if (num === 1 && raw.length === 1) {
      setDeckQuickUnitSpec(type, uid, grade, 1, awk, true, 650);
      deckQuickAutoTabTimer = setTimeout(() => { if (document.activeElement === inputEl) focusNextDeckBrkInput(uid, 1); }, 360);
    } else {
      setDeckQuickUnitSpec(type, uid, grade, num, awk, true, 450);
      focusNextDeckBrkInput(uid, 1);
    }
  }

  function onDeckQuickBrkKeyDown(e, type, uid, grade) {
    if (e.key === '0' && e.target.value === '1') { e.preventDefault(); e.target.value = '10'; onDeckQuickBrkAutoTab(e.target, type, uid, grade); return; }
    if (e.key === 'Backspace' && e.target.value === '') { e.preventDefault(); focusNextDeckBrkInput(uid, -1); }
    else if (e.key === 'Delete' || e.key === '-') { e.preventDefault(); e.target.value = ''; onDeckQuickBrkAutoTab(e.target, type, uid, grade); focusNextDeckBrkInput(uid, 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); focusNextDeckBrkInput(uid, -1); }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); focusNextDeckBrkInput(uid, 1); }
  }

  function onDeckQuickAwkClick(type, uid, grade, targetAwk) {
    if (deckQuickAutoTabTimer) { clearTimeout(deckQuickAutoTabTimer); deckQuickAutoTabTimer = null; }
    const prev = (unionUserSpecs[type] || {})[uid];
    const nextAwk = (prev && prev.owned && prev.awk === targetAwk) ? 0 : targetAwk;
    setDeckQuickUnitSpec(type, uid, grade, 10, nextAwk, false, 380);
    focusNextDeckBrkInput(uid, 1);
  }

  function renderDeckQuickRoster() {
    if (window._skipDeckQuickRosterRender) return;
    const type = deckHelperPref.quickTab || 'skill';
    const grade = deckHelperPref.quickGrade || 'mythic';
    document.getElementById('dk_qtab_skill')?.classList.toggle('active', type === 'skill');
    document.getElementById('dk_qtab_hero')?.classList.toggle('active', type === 'hero');
    const dkInTitle = document.getElementById('ss_deck_inline_title');
    const dkInBtn   = document.getElementById('ss_deck_inline_btn');
    if (dkInTitle) dkInTitle.innerText = type === 'skill' ? '[스킬 편성 전용] 스크린샷 자동 스캔' : '[영웅 편성 전용] 스크린샷 자동 스캔';
    if (dkInBtn)   dkInBtn.innerText   = type === 'skill' ? '스킬 스샷 업로드' : '영웅 스샷 업로드';
    injectInlineScannerExamples();
    ['mythic', 'legend', 'unique'].forEach(g => document.getElementById('dk_qgr_' + g)?.classList.toggle('active', g === grade));

    const container = document.getElementById('deck_quick_roster_container');
    if (!container) return;
    const q = (document.getElementById('deck_quick_search')?.value || '').trim().toLowerCase();
    const list = getUnionCatalog(type).filter(u => (q ? u.name.toLowerCase().includes(q) : u.grade === grade));

    const ctx = getDeckResolvedContext();
    const curDeck = solveOptimalDeck(ctx, false, DECK_DIFF_STATE.prev);
    const recUidSet = new Set((type === 'skill' ? curDeck.skills : curDeck.heroes).filter(Boolean).map(x => x.uid));

    if (!list.length) {
      container.innerHTML = `<div style="text-align:center; padding:24px; color:#94a3b8; font-size:13px;">해당 조건의 항목이 없습니다.</div>`;
      return;
    }

    container.innerHTML = `<div class="union-roster-grid">${list.map(u => {
      const sp = (unionUserSpecs[type] || {})[u.uid];
      const owned = Boolean(sp && sp.owned);
      const brk = owned ? sp.brk : 0, awk = owned ? sp.awk : 0;
      const clean = ssGetCleanUnitName(u.name);
      const safeClean = clean.replace(/'/g, "\\'");
      const isRec = recUidSet.has(u.uid);
      const starOverlay = owned ? (awk > 0 ? getAwkStarHtml(awk) : (brk > 0 ? getBreakStarHtml(brk) : '')) : '';
      return `<div class="union-unit-editor ${owned?'owned':''}" id="dk_qcard_${u.uid}" style="padding:8px 9px;">
        <div class="deck-qcard-tip" style="display:flex; align-items:center; gap:7px; margin-bottom:6px; cursor:pointer;"
          onmouseenter="showDeckTooltip(event,'${type}','${safeClean}',${brk},${awk})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" onclick="showDeckTooltip(event,'${type}','${safeClean}',${brk},${awk})">
          <div class="icon-clean-wrap" style="width:36px; height:36px; border-radius:7px; border:1px solid ${isRec?'#fbbf24':'#475569'}; background:#0f172a; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
            <div class="icon-stars-top ${awk>0?'is-awk':''}" id="dk_qstars_${u.uid}" style="font-size:8px;">${starOverlay}</div>
            ${u.img ? `<img src="${u.img}" alt="${clean}" onerror="this.style.display='none';">` : `<span style="font-size:9px; color:#94a3b8;">${type==='skill'?'스킬':'영웅'}</span>`}
          </div>
          <div style="min-width:0; flex:1;">
            <div style="display:flex; align-items:center; gap:4px;">
              <div style="font-size:12px; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${clean}</div>
              ${isRec ? `<span class="mini-tag" style="background:#d97706; color:#fef08a; font-size:9px; padding:1px 4px; flex-shrink:0;">★추천</span>` : ''}
            </div>
            <div id="dk_qsub_${u.uid}" style="font-size:10.5px; color:${owned?'#fde047':'#64748b'}; font-weight:800;">${owned ? `${brk}돌${awk>0?'·'+awk+'각':''}` : '미보유'}</div>
          </div>
        </div>
        <div style="display:flex; gap:4px; align-items:center;">
          <input type="text" inputmode="numeric" class="deck-brk-autotab" id="dk_brk_${u.uid}" value="${owned ? brk : ''}" placeholder="0~10돌" maxlength="2" onfocus="this.select()" onkeydown="onDeckQuickBrkKeyDown(event,'${type}','${u.uid}','${u.grade}')" oninput="onDeckQuickBrkAutoTab(this,'${type}','${u.uid}','${u.grade}')" style="width:60px; padding:5px 4px; font-size:12px; font-weight:900; text-align:center; color:#fde047; background:${owned?'rgba(16,185,129,0.14)':'#090d16'}; border:1.5px solid ${owned?'#10b981':'#334155'};">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:3px; flex:1;">
            ${[1, 2, 3].map(a => `<button type="button" id="dk_qawk_${u.uid}_${a}" onclick="onDeckQuickAwkClick('${type}','${u.uid}','${u.grade}',${a})" style="padding:5px 2px; font-size:11px; font-weight:900; border-radius:6px; cursor:pointer; border:1px solid ${owned && awk===a?'#e879f9':'#334155'}; background:${owned && awk===a?'#7e22ce':'#0f172a'}; color:${owned && awk===a?'#fff':'#cbd5e1'};">${a}각</button>`).join('')}
          </div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  // =========================================================================
  // [SECTION 24] 수호신 도감 계산 도우미 (v.1.0.0 · 14종 4-4-4-2 · 개별 목표 재화)
  // =========================================================================
  const GUARDIAN_BOOK_DB = [
    { id:'baekhwarin', name:'백화린', role:'공용 변신',     img:'images/grd_baekhwarin.png', accent:'#cbd5e1' },
    { id:'jeokunyeong',name:'적운영', role:'공용 표식',     img:'images/grd_jeokunyeong.png',accent:'#f43f5e' },
    { id:'noctis',     name:'녹티스', role:'사신 전용',     img:'images/grd_noctis.png',     accent:'#fb7185' },
    { id:'noctia',     name:'녹티아', role:'아크메이지 전용',img:'images/grd_noctia.png',     accent:'#38bdf8' },
    { id:'kaion',      name:'카이온', role:'다크로드 전용', img:'images/grd_kaion.png',      accent:'#c084fc' },
    { id:'omen',       name:'오멘',   role:'3차 공용',      img:'images/grd_omen.png',       accent:'#94a3b8' },
    { id:'karmina',    name:'카르미나',role:'3차 사신 전용',img:'images/grd_karmina.png',    accent:'#e11d48' },
    { id:'luciel',     name:'루시엘', role:'3차 앜메 전용', img:'images/grd_luciel.png',     accent:'#0ea5e9' },
    { id:'azael',      name:'아자엘', role:'3차 닼로 전용', img:'images/grd_azael.png',      accent:'#a855f7' },
    { id:'aurel',      name:'아우렐', role:'3차 공용(즉발)',img:'images/grd_aurel.png',      accent:'#facc15' },
    { id:'noctiel',    name:'녹티엘', role:'4차 사신 전용', img:'images/grd_noctiel.png',    accent:'#f43f5e' },
    { id:'seraphin',   name:'세라핀', role:'4차 앜메 전용', img:'images/grd_seraphin.png',   accent:'#38bdf8' },
    { id:'camilla',    name:'카밀라', role:'4차 닼로 전용', img:'images/grd_camilla.png',    accent:'#c084fc' },
    { id:'yeonnarae',  name:'연나래', role:'4차 공용 종결', img:'images/grd_yeonnarae.png',  accent:'#fde047' }
  ];

  let guardianBookSpecs = {}; // { [id]: { curBrk, ownedCnt, curLv, curPot, tarBrk, tarLv, tarPot } }
  let guardianBookMeta  = { hideDone: false, holdToken: 0, holdStone: 0, holdScroll: 0, dungeonRew: 3000, treas2Rew: 5000 };

  function getGuardianSpec(id) {
    const s = guardianBookSpecs[id];
    if (!s) return { curBrk: 0, ownedCnt: 0, curLv: 1, curPot: 0, tarBrk: 0, tarLv: 1, tarPot: 0 };
    return {
      curBrk:   Math.max(0, Math.min(10, parseInt(s.curBrk, 10) || 0)),
      ownedCnt: Math.max(0, Math.min(99, parseInt(s.ownedCnt, 10) || 0)),
      curLv:    Math.max(1, Math.min(120, parseInt(s.curLv, 10) || 1)),
      curPot:   Math.max(0, Math.min(100, parseInt(s.curPot, 10) || 0)),
      tarBrk:   Math.max(0, Math.min(10, parseInt(s.tarBrk, 10) || 0)),
      tarLv:    Math.max(1, Math.min(120, parseInt(s.tarLv, 10) || 1)),
      tarPot:   Math.max(0, Math.min(100, parseInt(s.tarPot, 10) || 0))
    };
  }

  // 도감 달성도 계산 (30칸 기준: 돌파 1~10돌[10칸] + 레벨 10~100[10칸] + 잠재 10~100[10칸])
  function calcGuardianBookProgress(sp) {
    const bPts = Math.min(10, Math.max(0, sp.curBrk));
    const lPts = Math.min(10, Math.max(0, Math.floor(sp.curLv / 10)));
    const pPts = Math.min(10, Math.max(0, Math.floor(sp.curPot / 10)));
    const done = bPts + lPts + pPts;
    return { done, total: 30, pct: done >= 30 ? 100 : +((done / 30) * 100).toFixed(2) };
  }

  function calcGuardianUpgradeCosts(curBrk, ownedCnt, curLv, curPot, tarBrk, tarLv, tarPot) {
    const cB = Math.max(0, Math.min(10, curBrk));
    const tB = Math.max(cB, Math.min(10, tarBrk));
    let remOwned = Math.max(0, ownedCnt);
    let totalUnits = 0, buyUnits = 0, brkTokens = 0;

    GUARDIAN_BREAK_TABLE.forEach(r => {
      if (r.from >= cB && r.to <= tB) {
        totalUnits += r.needUnits;
        const used = Math.min(remOwned, r.needUnits);
        remOwned -= used;
        const toBuy = r.needUnits - used;
        buyUnits += toBuy;
        brkTokens += toBuy * r.unitTokenCost;
      }
    });

    const cP = Math.max(0, Math.min(100, Math.floor(curPot / 5) * 5));
    const tP = Math.max(cP, Math.min(100, Math.floor(tarPot / 5) * 5));
    let potStones = 0, potTokens = 0;
    GUARDIAN_POTENTIAL_TABLE.forEach(r => {
      if (r.startLv >= cP && r.endLv <= tP) {
        potStones += r.stepStones;
        potTokens += r.stepTokens;
      }
    });

    const cL = Math.max(1, Math.min(120, curLv));
    const tL = Math.max(cL, Math.min(120, tarLv));
    let scrolls = 0;
    for (let lv = cL; lv < tL; lv++) scrolls += (GUARDIAN_SCROLL_COST_TABLE[lv] || 1000);

    return { totalUnits, buyUnits, brkTokens, potStones, potTokens, totalTokens: brkTokens + potTokens, scrolls };
  }

  function getGuardianFallbackSvg(name, accent) {
    return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <path d="M10 22C14 14 21 12 26 22C21 24 17 29 14 36C10 31 8 26 10 22Z" fill="${accent}" fill-opacity="0.26" stroke="${accent}" stroke-width="1.5"/>
      <path d="M54 22C50 14 43 12 38 22C43 24 47 29 50 36C54 31 56 26 54 22Z" fill="${accent}" fill-opacity="0.26" stroke="${accent}" stroke-width="1.5"/>
      <circle cx="32" cy="24" r="10" fill="#1e293b" stroke="${accent}" stroke-width="2"/>
      <path d="M20 50C20 41 25 36 32 36C39 36 44 41 44 50" fill="#1e293b" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
      <text x="32" y="28" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">${name.slice(0, 2)}</text>
    </svg>`;
  }

  function onGuardianBookMetaInput() {
    guardianBookMeta.holdToken  = Math.max(0, parseInt(document.getElementById('gb_hold_token')?.value || '0', 10) || 0);
    guardianBookMeta.holdStone  = Math.max(0, parseInt(document.getElementById('gb_hold_stone')?.value || '0', 10) || 0);
    guardianBookMeta.holdScroll = Math.max(0, parseInt(document.getElementById('gb_hold_scroll')?.value || '0', 10) || 0);
    guardianBookMeta.dungeonRew = Math.max(1, parseInt(document.getElementById('gb_dungeon_rew')?.value || '3000', 10) || 3000);
    guardianBookMeta.treas2Rew  = Math.max(1, parseInt(document.getElementById('gb_treas2_rew')?.value || '5000', 10) || 5000);
    renderGuardianBookDashboard();
    triggerAutoSave();
  }

  function toggleGuardianBookHideDone() {
    guardianBookMeta.hideDone = !guardianBookMeta.hideDone;
    renderGuardianBookAll();
    triggerAutoSave();
  }

  function updateGuardianBookField(id, field, rawVal) {
    const sp = getGuardianSpec(id);
    const num = Math.max(0, parseInt(rawVal, 10) || 0);

    if (field === 'curBrk') {
      sp.curBrk = Math.min(10, num);
      const maxCurLv = 20 + sp.curBrk * 10;
      if (sp.curLv > maxCurLv) sp.curLv = maxCurLv;
      if (sp.tarBrk < sp.curBrk) sp.tarBrk = sp.curBrk;
      if (sp.tarLv < sp.curLv) sp.tarLv = sp.curLv;
    } else if (field === 'ownedCnt') {
      sp.ownedCnt = Math.min(99, num);
    } else if (field === 'curLv') {
      sp.curLv = Math.max(1, Math.min(120, num));
      const reqBrk = Math.max(0, Math.ceil((sp.curLv - 20) / 10));
      if (sp.curBrk < reqBrk) sp.curBrk = reqBrk;
      if (sp.tarBrk < sp.curBrk) sp.tarBrk = sp.curBrk;
      if (sp.tarLv < sp.curLv) sp.tarLv = sp.curLv;
    } else if (field === 'curPot') {
      sp.curPot = Math.min(100, Math.round(num / 5) * 5);
      if (sp.curPot > 0 && sp.curBrk < 6) sp.curBrk = 6;
      if (sp.tarBrk < sp.curBrk) sp.tarBrk = sp.curBrk;
      if (sp.tarPot < sp.curPot) sp.tarPot = sp.curPot;
    } else if (field === 'tarBrk') {
      sp.tarBrk = Math.max(sp.curBrk, Math.min(10, num));
      const maxTarLv = 20 + sp.tarBrk * 10;
      if (sp.tarLv > maxTarLv) sp.tarLv = Math.max(sp.curLv, maxTarLv);
    } else if (field === 'tarLv') {
      sp.tarLv = Math.max(sp.curLv, Math.min(120, num));
      const reqBrk = Math.max(0, Math.ceil((sp.tarLv - 20) / 10));
      if (sp.tarBrk < reqBrk) sp.tarBrk = reqBrk;
    } else if (field === 'tarPot') {
      sp.tarPot = Math.max(sp.curPot, Math.min(100, Math.round(num / 5) * 5));
      if (sp.tarPot > 0 && sp.tarBrk < 6) sp.tarBrk = 6;
    }

    guardianBookSpecs[id] = sp;
    renderGuardianBookAll();
    triggerAutoSave();
  }

  function quickActionGuardianBookUnit(id, mode) {
    const sp = getGuardianSpec(id);
    if (mode === 'done100') {
      sp.curBrk = 10; sp.ownedCnt = 0; sp.curLv = Math.max(120, sp.curLv); sp.curPot = 100;
      sp.tarBrk = 10; sp.tarLv = Math.max(120, sp.curLv); sp.tarPot = 100;
    } else if (mode === 'tar100') {
      sp.tarBrk = 10; sp.tarLv = Math.max(120, sp.curLv); sp.tarPot = 100;
    } else if (mode === 'match') {
      sp.tarBrk = sp.curBrk; sp.tarLv = sp.curLv; sp.tarPot = sp.curPot;
    }
    guardianBookSpecs[id] = sp;
    renderGuardianBookAll();
    triggerAutoSave();
  }

  function batchSetGuardianBookTargets(mode) {
    GUARDIAN_BOOK_DB.forEach(g => {
      const sp = getGuardianSpec(g.id);
      if (mode === '100') {
        sp.tarBrk = 10; sp.tarLv = Math.max(120, sp.curLv); sp.tarPot = 100;
      } else if (mode === 'brk3') {
        sp.tarBrk = Math.max(sp.curBrk, 3); sp.tarLv = Math.max(sp.curLv, 50); sp.tarPot = sp.curPot;
      } else if (mode === 'brk6') {
        sp.tarBrk = Math.max(sp.curBrk, 6); sp.tarLv = Math.max(sp.curLv, 80); sp.tarPot = sp.curPot;
      } else if (mode === 'match') {
        sp.tarBrk = sp.curBrk; sp.tarLv = sp.curLv; sp.tarPot = sp.curPot;
      }
      guardianBookSpecs[g.id] = sp;
    });
    renderGuardianBookAll();
    triggerAutoSave();
  }

  function resetGuardianBookAll() {
    if (!confirm('수호신 도감 14종의 현재 스펙 및 목표 설정을 모두 초기화하시겠습니까?')) return;
    guardianBookSpecs = {};
    renderGuardianBookAll();
    triggerAutoSave();
  }

  function focusGuardianEditorCard(id) {
    const el = document.getElementById('gbook_ed_' + id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('is-focus-flash');
    setTimeout(() => el.classList.remove('is-focus-flash'), 1200);
  }

  function syncGuardianBookToSoulConnect() {
    let doneCnt = 0;
    GUARDIAN_BOOK_DB.forEach(g => {
      if (calcGuardianBookProgress(getGuardianSpec(g.id)).pct >= 100) doneCnt++;
    });
    const val = doneCnt >= 5 ? '3' : (doneCnt >= 3 ? '2' : (doneCnt >= 1 ? '1' : '0'));
    const sel = document.getElementById('sc_sel_book');
    if (sel) sel.value = val;
    calculateBestConnectLoadout();
    triggerAutoSave();
    showGlobalCopyToast(`소울커넥트 코어3 도감 조건 반영 완료!`, `도감 100% ${doneCnt}명 ➔ 코어3 수호신 도감 [${doneCnt >= 5 ? '5개 100% MAX' : (doneCnt >= 3 ? '3개 100%' : (doneCnt >= 1 ? '1개 100%' : '미달'))}] 적용됨`);
  }

  function renderGuardianBookDashboard() {
    let doneCnt = 0, totalPctSum = 0;
    let sumTotalUnits = 0, sumBuyUnits = 0, sumBrkTokens = 0, sumPotStones = 0, sumPotTokens = 0, sumScrolls = 0;
    let activeTargetCount = 0;

    GUARDIAN_BOOK_DB.forEach(g => {
      const sp = getGuardianSpec(g.id);
      const prog = calcGuardianBookProgress(sp);
      totalPctSum += prog.pct;
      if (prog.pct >= 100) doneCnt++;

      const cost = calcGuardianUpgradeCosts(sp.curBrk, sp.ownedCnt, sp.curLv, sp.curPot, sp.tarBrk, sp.tarLv, sp.tarPot);
      if (cost.totalUnits > 0 || cost.potStones > 0 || cost.scrolls > 0) activeTargetCount++;
      sumTotalUnits += cost.totalUnits;
      sumBuyUnits   += cost.buyUnits;
      sumBrkTokens  += cost.brkTokens;
      sumPotStones  += cost.potStones;
      sumPotTokens  += cost.potTokens;
      sumScrolls    += cost.scrolls;
    });

    const badge = document.getElementById('gbook_done_cnt_badge');
    if (badge) badge.innerText = `도감 100% 완료: ${doneCnt} / 14명 (평균 ${(totalPctSum / 14).toFixed(1)}%)`;

    const netPotStones = Math.max(0, sumPotStones - guardianBookMeta.holdStone);
    const netPotTokens = Math.ceil(netPotStones * 2.5);
    const grandTokenNeed = sumBrkTokens + netPotTokens;
    const netTokens = Math.max(0, grandTokenNeed - guardianBookMeta.holdToken);
    const netScrolls = Math.max(0, sumScrolls - guardianBookMeta.holdScroll);
    const needDungeon = Math.ceil(netTokens / Math.max(1, guardianBookMeta.dungeonRew));
    const needTreas2  = Math.ceil(netTokens / Math.max(1, guardianBookMeta.treas2Rew));

    const dash = document.getElementById('gbook_top_dashboard');
    if (!dash) return;
    const simGbook = (typeof buildDualKeySimulatorHtml === 'function')
      ? buildDualKeySimulatorHtml('gbook', netTokens, '수호신의 던전', '장', Math.max(1, guardianBookMeta.dungeonRew), '#6ee7b7', '보물던전 2', '개', Math.max(1, guardianBookMeta.treas2Rew), '#fde047')
      : '';
    dash.innerHTML = `<div class="result-dashboard green" style="margin-top:0; padding:18px 16px;">
      <div class="res-label">설정한 목표 달성까지 총 부족 수호신의 증표 (${activeTargetCount}명 목표 설정 중 · 돌파 + 잠재 환산 합계)</div>
      <div class="res-value" style="font-size:30px; color:#34d399;">
        ${calcResIcon('res_guardian_token.png', 26)}${formatKoreanNumber(netTokens)}개 <small style="font-size:14.5px; color:#cbd5e1;">(${netTokens.toLocaleString()}개)</small>
      </div>
      <div class="grid-3" style="gap:9px; margin:12px 0; text-align:center;">
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #38bdf8; border-radius:10px; padding:10px;">
          <div style="font-size:11.5px; color:#7dd3fc; font-weight:800;">필요 수호신 구매 수</div>
          <div style="font-size:20px; font-weight:900; color:#ffffff; margin:3px 0;">${sumBuyUnits.toLocaleString()}마리</div>
          <div style="font-size:11px; color:#94a3b8;">총 ${sumTotalUnits}마리 중 보유 ${sumTotalUnits - sumBuyUnits}마리 차감 · ${formatKoreanNumber(sumBrkTokens)} 증표</div>
        </div>
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:10px; padding:10px;">
          <div style="font-size:11.5px; color:#fde68a; font-weight:800;">부족 잠재 강화석</div>
          <div style="font-size:20px; font-weight:900; color:#fde047; margin:3px 0;">${formatKoreanNumber(netPotStones)}개</div>
          <div style="font-size:11px; color:#94a3b8;">총 ${sumPotStones.toLocaleString()}개 · 증표 환산 ${formatKoreanNumber(netPotTokens)}개</div>
        </div>
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #c084fc; border-radius:10px; padding:10px;">
          <div style="font-size:11.5px; color:#e9d5ff; font-weight:800;">부족 수호신 강화서</div>
          <div style="font-size:20px; font-weight:900; color:#d8b4fe; margin:3px 0;">${formatKoreanNumber(netScrolls)}개</div>
          <div style="font-size:11px; color:#94a3b8;">구간 합계 ${sumScrolls.toLocaleString()}개 (보유 차감)</div>
        </div>
      </div>
      <div class="res-sub" style="font-size:12.5px;">
        <span>수호신의 던전 소탕권: <strong style="color:#6ee7b7;">${needDungeon.toLocaleString()}장</strong></span>
        <span>|</span>
        <span>보물던전 2 열쇠: <strong style="color:#fde047;">${needTreas2.toLocaleString()}개</strong></span>
        <span>|</span>
        <span>코어3 도감 조건: <strong style="color:${doneCnt>=5?'#34d399':'#fbbf24'};">${doneCnt}/5명 ${doneCnt>=5?'(MAX 달성!)':''}</strong></span>
      </div>
      ${simGbook}
    </div>`;
  }

  function renderGuardianBookAll() {
    const setIn = (id, v) => { const e = document.getElementById(id); if (e && document.activeElement !== e) e.value = String(v); };
    setIn('gb_hold_token',  guardianBookMeta.holdToken || 0);
    setIn('gb_hold_stone',  guardianBookMeta.holdStone || 0);
    setIn('gb_hold_scroll', guardianBookMeta.holdScroll || 0);
    setIn('gb_dungeon_rew', guardianBookMeta.dungeonRew || 3000);
    setIn('gb_treas2_rew',  guardianBookMeta.treas2Rew || 5000);

    const sw = document.getElementById('gbook_hide_done_sw');
    if (sw) sw.classList.toggle('is-on', Boolean(guardianBookMeta.hideDone));

    renderGuardianBookDashboard();

    // 1) 상단 4-4-4-2 비주얼 도감 그리드
    const vGrid = document.getElementById('gbook_visual_grid');
    if (vGrid) {
      const visibleList = GUARDIAN_BOOK_DB.filter(g => !guardianBookMeta.hideDone || calcGuardianBookProgress(getGuardianSpec(g.id)).pct < 100);
      if (visibleList.length === 0) {
        vGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:26px; color:#6ee7b7; font-weight:800;">모든 수호신 도감 100%를 완료했습니다!</div>`;
      } else {
        vGrid.innerHTML = visibleList.map(g => {
          const sp = getGuardianSpec(g.id);
          const prog = calcGuardianBookProgress(sp);
          const isDone = prog.pct >= 100;
          const hasTar = (sp.tarBrk > sp.curBrk || sp.tarLv > sp.curLv || sp.tarPot > sp.curPot);
          const c100 = calcGuardianUpgradeCosts(sp.curBrk, sp.ownedCnt, sp.curLv, sp.curPot, 10, Math.max(120, sp.curLv), 100);
          const remTxt = isDone
            ? `<strong style="color:#4ade80;">도감 100% 완료!</strong>`
            : `100%까지: <strong style="color:#fde047;">${c100.buyUnits}마리</strong> · 증표 <strong style="color:#67e8f9;">${formatKoreanNumber(c100.totalTokens)}</strong>${c100.scrolls > 0 ? `<br>강화서 ${formatKoreanNumber(c100.scrolls)}` : ''}`;

          return `<div class="gbook-card ${isDone ? 'is-done' : (hasTar ? 'has-target' : '')}" onclick="focusGuardianEditorCard('${g.id}')">
            <div class="gbook-name-ribbon">${g.name}</div>
            <div style="display:flex; justify-content:space-between; width:100%; font-size:9.5px; font-weight:800; color:#94a3b8; padding:0 2px;">
              <span>${sp.curBrk}돌·Lv.${sp.curLv}·잠${sp.curPot}</span>
              ${hasTar ? `<span style="color:#38bdf8;">목표설정</span>` : `<span>${g.role}</span>`}
            </div>
            <div class="gbook-art-wrap">
              <img src="${g.img}" alt="${g.name}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${g.img.replace('.png','.jpg')}';}else if(this.dataset.f==1){this.dataset.f=2;this.src='${g.img.replace('.png','.PNG')}';}else{this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex';}">
              <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">${getGuardianFallbackSvg(g.name, g.accent)}</div>
            </div>
            <div class="gbook-prog-bar">
              <div class="gbook-prog-fill" style="width:${prog.pct}%;"></div>
              <div class="gbook-prog-txt">달성도 ${prog.pct}%</div>
            </div>
            <div class="gbook-rem-mini">${remTxt}</div>
          </div>`;
        }).join('');
      }
    }

    // 2) 하단 14종 상세 입력 카드
    const eGrid = document.getElementById('gbook_editor_grid');
    if (eGrid) {
      let potOpts = '';
      for (let p = 0; p <= 100; p += 5) potOpts += `<option value="${p}">${p}</option>`;

      eGrid.innerHTML = GUARDIAN_BOOK_DB.map(g => {
        const sp = getGuardianSpec(g.id);
        const prog = calcGuardianBookProgress(sp);
        const isDone = prog.pct >= 100;
        const tCost = calcGuardianUpgradeCosts(sp.curBrk, sp.ownedCnt, sp.curLv, sp.curPot, sp.tarBrk, sp.tarLv, sp.tarPot);
        const hasTar = (tCost.totalUnits > 0 || tCost.potStones > 0 || tCost.scrolls > 0);

        const mkPotSel = (val, field) => {
          let h = '';
          for (let p = 0; p <= 100; p += 5) h += `<option value="${p}" ${val === p ? 'selected' : ''}>Lv.${p}</option>`;
          return `<select onchange="updateGuardianBookField('${g.id}','${field}',this.value)">${h}</select>`;
        };
        const mkBrkSel = (val, field) => {
          let h = '';
          for (let b = 0; b <= 10; b++) h += `<option value="${b}" ${val === b ? 'selected' : ''}>${b}돌</option>`;
          return `<select onchange="updateGuardianBookField('${g.id}','${field}',this.value)">${h}</select>`;
        };

        const costBarHtml = hasTar
          ? `목표 필요: <strong style="color:#ffffff;">${tCost.buyUnits}마리</strong>${tCost.totalUnits > tCost.buyUnits ? `<small style="color:#6ee7b7;">(보유 -${tCost.totalUnits - tCost.buyUnits})</small>` : ''} · 증표 <strong style="color:#34d399;">${formatKoreanNumber(tCost.totalTokens)}</strong> · 강화석 <strong style="color:#fde047;">${formatKoreanNumber(tCost.potStones)}</strong> · 강화서 <strong style="color:#d8b4fe;">${formatKoreanNumber(tCost.scrolls)}</strong>`
          : `<span style="color:#6ee7b7;">현재 상태가 목표와 일치합니다 (추가 재화 0)</span>`;

        return `<div class="gbook-editor-card ${isDone ? 'is-done' : (hasTar ? 'has-target' : '')}" id="gbook_ed_${g.id}">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:36px; height:36px; border-radius:8px; border:1.5px solid ${g.accent}; background:#090e1a; overflow:hidden; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                <img src="${g.img}" alt="" style="width:100%; height:100%; object-fit:contain;" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${g.img.replace('.png','.jpg')}';}else{this.style.display='none';this.nextElementSibling.style.display='block';}">
                <span style="display:none; font-size:11px; font-weight:900; color:${g.accent};">${g.name.slice(0,2)}</span>
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:5px;">
                  <strong style="font-size:14px; color:#ffffff;">${g.name}</strong>
                  <span class="mini-tag" style="background:#1e293b; border:1px solid #475569; color:#cbd5e1;">${g.role}</span>
                </div>
                <div style="font-size:11px; color:${isDone ? '#4ade80' : '#fbbf24'}; font-weight:800;">도감 달성도 ${prog.pct}% (${prog.done}/30)</div>
              </div>
            </div>
            <div style="display:flex; gap:4px;">
              <button type="button" class="seg-pill-btn" onclick="quickActionGuardianBookUnit('${g.id}','done100')" style="padding:3px 7px; font-size:10.5px; border-color:#10b981; color:#6ee7b7;">100% 완료</button>
              <button type="button" class="seg-pill-btn" onclick="quickActionGuardianBookUnit('${g.id}','tar100')" style="padding:3px 7px; font-size:10.5px; border-color:#38bdf8; color:#bae6fd;">목표 100%</button>
              <button type="button" class="seg-pill-btn" onclick="quickActionGuardianBookUnit('${g.id}','match')" style="padding:3px 7px; font-size:10.5px;">일치</button>
            </div>
          </div>

          <div style="background:rgba(9,14,26,0.65); border:1px solid #26334a; border-radius:8px; padding:7px 8px;">
            <div style="font-size:10.5px; font-weight:800; color:#7dd3fc; margin-bottom:5px;">현재 보유 스펙 (보유 수호신 개수 차감 반영)</div>
            <div class="gbook-field-grid-4">
              <div class="gbook-mini-inp-box"><label>현재 돌파</label>${mkBrkSel(sp.curBrk, 'curBrk')}</div>
              <div class="gbook-mini-inp-box"><label>보유 개수</label><input type="number" min="0" max="99" value="${sp.ownedCnt}" onchange="updateGuardianBookField('${g.id}','ownedCnt',this.value)"></div>
              <div class="gbook-mini-inp-box"><label>현재 레벨</label><input type="number" min="1" max="120" value="${sp.curLv}" onchange="updateGuardianBookField('${g.id}','curLv',this.value)"></div>
              <div class="gbook-mini-inp-box"><label>현재 잠재</label>${mkPotSel(sp.curPot, 'curPot')}</div>
            </div>
          </div>

          <div style="background:rgba(14,165,233,0.08); border:1px solid rgba(56,189,248,0.35); border-radius:8px; padding:7px 8px;">
            <div style="font-size:10.5px; font-weight:800; color:#fde047; margin-bottom:5px;">목표 스펙 설정</div>
            <div class="gbook-field-grid-3">
              <div class="gbook-mini-inp-box"><label>목표 돌파</label>${mkBrkSel(sp.tarBrk, 'tarBrk')}</div>
              <div class="gbook-mini-inp-box"><label>목표 레벨</label><input type="number" min="1" max="120" value="${sp.tarLv}" onchange="updateGuardianBookField('${g.id}','tarLv',this.value)"></div>
              <div class="gbook-mini-inp-box"><label>목표 잠재</label>${mkPotSel(sp.tarPot, 'tarPot')}</div>
            </div>
          </div>

          <div style="font-size:11.5px; color:#cbd5e1; background:#090e1a; border:1px solid #26334a; border-radius:7px; padding:6px 9px; line-height:1.45;">
            ${costBarHtml}
          </div>
        </div>`;
      }).join('');
    }
  }

  // ==================== 도우미 진입 시 [조건 설정 필수 안내] 팝업 엔진 ====================
  const HELPER_COND_GUIDE_DB = {
    rune: {
      title: '룬 착용 도우미 — 조건 설정을 꼭 먼저 맞춰주세요!',
      img: 'images/cond_guide_rune.png',
      desc: '상단 <strong>[STEP 02 · 내 캐릭터 스펙 조건]</strong>에서 <strong>별·달·해 가호 단계, 엘리시아/오버드라이브 각성, 출혈(크림슨), 영원 연마</strong>를 본인 스펙에 맞게 설정해야 <strong>별·달·해 3세트·과성장·저주II</strong>가 정확하게 추천됩니다!'
    },
    connect: {
      title: '소울커넥트 도우미 — 코어 조건 & 보석을 먼저 맞춰주세요!',
      img: 'images/cond_guide_connect.png',
      desc: '상단 <strong>[STEP 02 · 코어 발동 조건 설정]</strong>에서 <strong>수호신 도감, 전직, 보스전, 룬던전, 스테이지 달성도</strong>와 <strong>보유 보석(24칸)</strong>을 먼저 설정하시면 실제 인게임 배율과 동일한 조합이 추천됩니다.'
    },
    deck: {
      title: '스킬 & 영웅 도우미 — 룬·시너지 조건을 확인해 주세요!',
      img: 'images/cond_guide_deck.png',
      desc: '상단 조건 스위치에서 <strong>영원 과성장 룬 · 저주 룬 · 격화 룬 · 원소창조 10돌 · 각성 시너지 점수</strong>를 본인 스펙에 맞게 맞춘 뒤 추천 조합을 확인해 주세요.'
    },
    mcard: {
      title: '몬스터 카드 도우미 — 발동 조건을 확인해 주세요!',
      img: 'images/cond_guide_mcard.png',
      desc: '상단 <strong>[몬스터 카드 발동 조건]</strong>에서 <strong>나리타 3각성 · 하크확 코어 · 총 카드 점수(500점 기준)</strong>를 맞춰야 티그론 / 드라카르고 / 치명 9세트 추천이 정확하게 계산됩니다.'
    },
    btrait: {
      title: '기본 특성(CP) 도우미 — 레벨 & 3차 조건을 맞춰주세요!',
      img: 'images/cond_guide_btrait.png',
      desc: '상단에서 <strong>내 캐릭터 레벨(CP)</strong>과 <strong>3차 전직 Lv.10 / Lv.30 달성 여부</strong>를 먼저 설정하시면 남는 CP가 모든 피해량 고효율 노드에 자동 배분됩니다.'
    },
    trait: {
      title: '전직 특성 도우미 — 1~4차 조건 토글을 확인해 주세요!',
      img: 'images/cond_guide_trait.png',
      desc: '각 전직 차수 상단의 <strong>과성장 여부 · 각성기 봉인 · 1차 Lv.80+ 버프 · 주력 스킬 3각 여부</strong> 토글을 본인 상태에 맞게 맞추셔야 정확한 최적 트리가 표시됩니다.'
    }
  };
  let _activeCondGuideKey = null;
  const _condGuideSeenSession = {};

  function maybeOpenHelperCondModal(helperKey) {
    const info = HELPER_COND_GUIDE_DB[helperKey];
    if (!info || _condGuideSeenSession[helperKey]) return;
    try { if (localStorage.getItem(`shk_cond_modal_hide_v1_${helperKey}`) === '1') return; } catch (e) {}

    _activeCondGuideKey = helperKey;
    const titleEl = document.getElementById('hcg_modal_title');
    const descEl  = document.getElementById('hcg_modal_desc');
    const imgWrap = document.getElementById('hcg_modal_img_wrap');
    const imgEl   = document.getElementById('hcg_modal_img');
    if (titleEl) titleEl.innerText = info.title;
    if (descEl)  descEl.innerHTML  = info.desc;
    if (imgEl && imgWrap) {
      imgWrap.style.display = 'block';
      imgEl.dataset.f = '';
      imgEl.onerror = function () {
        if (!this.dataset.f) { this.dataset.f = '1'; this.src = info.img.replace('.png', '.jpg'); }
        else if (this.dataset.f === '1') { this.dataset.f = '2'; this.src = info.img.replace('.png', '.PNG'); }
        else { this.onerror = null; imgWrap.style.display = 'none'; }
      };
      imgEl.src = info.img;
    }
    const overlay = document.getElementById('helper_cond_guide_modal_overlay');
    if (overlay) overlay.style.display = 'flex';
  }

  function closeHelperCondGuideModal(neverAgain = false) {
    if (_activeCondGuideKey) {
      _condGuideSeenSession[_activeCondGuideKey] = true;
      if (neverAgain) {
        try { localStorage.setItem(`shk_cond_modal_hide_v1_${_activeCondGuideKey}`, '1'); } catch (e) {}
      }
    }
    const overlay = document.getElementById('helper_cond_guide_modal_overlay');
    if (overlay) overlay.style.display = 'none';
  }