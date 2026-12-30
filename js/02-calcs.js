  // =========================================================================
  // [SECTION 4] 고대 패시브 계산기
  // =========================================================================
  const AWAKENING_COSTS = {
    advanced: [0, 6500, 18500, 35500],
    unique:   [0, 15000, 43000, 83000],
    legend:   [0, 20000, 60000, 125000],
    mythic:   [0, 100000, 450000, 1150000]
  };

  const ANCIENT_LIST = [
    { id: "frenzy", name: "마력광란", job: "아크메이지 (1순위)", rank: 1, desc: "스킬 피해량 +10,000%", materials: [{ name: "마력폭주", grade: "unique", need: 3 }, { name: "시간왜곡", grade: "legend", need: 3 }] },
    { id: "strike_master", name: "강타의 대가", job: "대사신 (1순위)", rank: 1, desc: "강타 피해량 대폭 증가", materials: [{ name: "강타전문가", grade: "advanced", need: 3 }, { name: "폭발준비", grade: "legend", need: 3 }] },
    { id: "command", name: "전투 통솔", job: "다크로드 (1순위)", rank: 1, desc: "영웅 스킬 피해량 +10,000%", materials: [{ name: "전투지휘", grade: "unique", need: 3 }, { name: "전술가속", grade: "legend", need: 3 }] },
    { id: "pierce", name: "근원관통", job: "전 직업 필수", rank: 2, desc: "방어도 무시 곱연산 증폭", materials: [{ name: "철갑관통", grade: "legend", need: 3 }, { name: "절대관통", grade: "mythic", need: 3 }] },
    { id: "elem_fire", name: "불길의 지배", job: "화염 속성 (3순위)", rank: 3, desc: "화염 속성 피해량 +20,000%", materials: [{ name: "불길의 권능", grade: "mythic", need: 3 }, { name: "원소융합", grade: "mythic", need: 3 }] },
    { id: "elem_light", name: "천둥의 진노", job: "번개 속성 (3순위)", rank: 3, desc: "번개 속성 피해량 +20,000%", materials: [{ name: "천둥의 격노", grade: "mythic", need: 3 }, { name: "원소융합", grade: "mythic", need: 3 }] },
    { id: "elem_dark", name: "그림자 동화", job: "어둠 속성 (3순위)", rank: 3, desc: "어둠 속성 피해량 +20,000%", materials: [{ name: "그림자 침식", grade: "mythic", need: 3 }, { name: "원소융합", grade: "mythic", need: 3 }] },
    { id: "elem_create", name: "원소창조", job: "엔드 종결 (4고패)", rank: 4, desc: "디버프 증폭 & 영원오브 연마 연계", materials: [{ name: "원소융합", grade: "mythic", need: 3 }] },
    { id: "ancient_mem", name: "고대의 기억", job: "엔드 종결 (5고패)", rank: 4, desc: "신화 5종 풀각 / 고패공 +50,000%", materials: [{ name: "타속성 1", grade: "mythic", need: 3 }, { name: "타속성 2", grade: "mythic", need: 3 }, { name: "원소융합", grade: "mythic", need: 3 }, { name: "절대관통", grade: "mythic", need: 3 }] }
  ];

  const MATERIAL_IMAGE_MAP = {
    "마력폭주": "mana_surge", "시간왜곡": "time_warp", "강타전문가": "strike_expert", "강타 전문가": "strike_expert",
    "폭발준비": "blast_ready", "전투지휘": "battle_command", "전술가속": "tactical_haste", "철갑관통": "armor_pierce",
    "절대관통": "absolute_pierce", "원소융합": "elem_fusion", "불길의 권능": "flame_power", "천둥의 격노": "thunder_rage",
    "그림자 침식": "shadow_erosion", "타속성 1": "thunder_rage", "타속성 2": "shadow_erosion"
  };

  let selectedAncients = new Set();
  let excludedMaterials = new Set();

  function toggleRankAccordion(rank) {
    document.getElementById(`acc-item-${rank}`)?.classList.toggle("active");
  }

  function updateAccordionBadges() {
    [1, 2, 3, 4].forEach(rank => {
      const items = ANCIENT_LIST.filter(a => a.rank === rank);
      const selCount = items.filter(a => selectedAncients.has(a.id)).length;
      const badge = document.getElementById(`acc-count-${rank}`);
      if (!badge) return;
      badge.innerText = selCount > 0 ? `선택 ${selCount}개` : "선택 없음";
      badge.classList.toggle("has-selected", selCount > 0);
    });
  }

  function renderAncientCards() {
    [1, 2, 3, 4].forEach(rank => {
      const container = document.getElementById(`rank-${rank}-container`);
      if (!container) return;
      container.innerHTML = "";
      ANCIENT_LIST.filter(a => a.rank === rank).forEach(item => {
        const isSel = selectedAncients.has(item.id);
        const card = document.createElement("div");
        card.className = "ancient-select-card" + (isSel ? " selected" : "");
        card.onclick = () => toggleAncient(item.id);
        card.innerHTML = `
          <div>
            <div class="ancient-header">
              <div class="ancient-title-box">
                <div class="icon-avatar-wrapper">
                  <span class="icon-avatar-fallback">고대</span>
                  <img src="images/${item.id}.jpg" alt="${item.name}" onerror="this.onerror=null; this.src='images/${item.id}.png'; this.onerror=function(){this.style.display='none';}" class="icon-avatar-img">
                </div>
                <div><span class="ancient-name">${item.name}</span><span class="ancient-sub">${item.job}</span></div>
              </div>
              <span class="grade-badge grade-ancient">고대</span>
            </div>
            <div class="ancient-desc">${item.desc}</div>
          </div>
          <div class="ancient-req">필요: ${item.materials.map(m => m.name).join(' + ')}</div>
        `;
        container.appendChild(card);
      });
    });
    updateAccordionBadges();
    renderMaterialList();

    const isEndgameOnly = (selectedAncients.has('elem_create') || selectedAncients.has('ancient_mem'))
      && !selectedAncients.has('frenzy') && !selectedAncients.has('strike_master') && !selectedAncients.has('command');
    document.getElementById('ap_preset_am')?.classList.toggle('selected', selectedAncients.has('frenzy'));
    document.getElementById('ap_preset_reaper')?.classList.toggle('selected', selectedAncients.has('strike_master'));
    document.getElementById('ap_preset_phantom')?.classList.toggle('selected', selectedAncients.has('command'));
    document.getElementById('ap_preset_endgame')?.classList.toggle('selected', isEndgameOnly);
  }

  function toggleAncient(id) {
    const target = ANCIENT_LIST.find(a => a.id === id);
    if (!target) return;
    if (target.rank <= 3) {
      if (selectedAncients.has(id)) selectedAncients.delete(id);
      else {
        ANCIENT_LIST.filter(a => a.rank === target.rank).forEach(a => selectedAncients.delete(a.id));
        selectedAncients.add(id);
      }
    } else {
      if (selectedAncients.has(id)) selectedAncients.delete(id);
      else selectedAncients.add(id);
    }

    renderAncientCards();
    calculateAncientCost();

    if (selectedAncients.has(id)) {
      if (id === 'frenzy') syncAllJobs('mage');
      else if (id === 'strike_master') syncAllJobs('reaper');
      else if (id === 'command') syncAllJobs('lord');
      else if (id === 'elem_fire') syncAllElems('fire');
      else if (id === 'elem_light') syncAllElems('light');
      else if (id === 'elem_dark') syncAllElems('dark');
    }
    triggerAutoSave();
  }

  function selectJobCore(jobType) {
    selectedAncients.clear();
    excludedMaterials.clear();
    if (jobType === 'am') selectedAncients.add("frenzy");
    else if (jobType === 'reaper') selectedAncients.add("strike_master");
    else if (jobType === 'phantom') selectedAncients.add("command");

    selectedAncients.add("pierce");
    selectedAncients.add("elem_" + (currentRuneElem || "fire"));

    [1, 2, 3].forEach(r => document.getElementById(`acc-item-${r}`)?.classList.add("active"));
    document.getElementById("acc-item-4")?.classList.remove("active");

    renderAncientCards();
    calculateAncientCost();
    syncAllJobs(jobType === 'am' ? 'mage' : (jobType === 'phantom' ? 'lord' : 'reaper'));
  }

  function selectEndgamePassives() {
    selectedAncients.clear();
    excludedMaterials.clear();
    selectedAncients.add("elem_create");
    selectedAncients.add("ancient_mem");
    excludedMaterials.add("원소융합");
    excludedMaterials.add("절대관통");

    document.getElementById("acc-item-4")?.classList.add("active");
    [1, 2, 3].forEach(r => document.getElementById(`acc-item-${r}`)?.classList.remove("active"));
    renderAncientCards();
    calculateAncientCost();
    triggerAutoSave();
  }

  function clearAncientSelection() {
    selectedAncients.clear();
    renderAncientCards();
    calculateAncientCost();
    triggerAutoSave();
  }

  function renderMaterialList() {
    const listCard = document.getElementById("recipe-card");
    const container = document.getElementById("material-list");
    if (!listCard || !container) return;
    container.innerHTML = "";

    if (selectedAncients.size === 0) { listCard.style.display = "none"; return; }
    listCard.style.display = "block";

    const materialMap = new Map();
    selectedAncients.forEach(ancId => {
      const anc = ANCIENT_LIST.find(a => a.id === ancId);
      if (!anc) return;
      anc.materials.forEach(mat => {
        if (!materialMap.has(mat.name)) materialMap.set(mat.name, { grade: mat.grade });
      });
    });

    const gradeInfoMap = {
      advanced: { cls: "grade-advanced", kr: "상급", cost: "약 3.55만 개(추정)" },
      unique:   { cls: "grade-unique",   kr: "특급", cost: "8.3만 개" },
      legend:   { cls: "grade-legend",   kr: "전설", cost: "12.5만 개" },
      mythic:   { cls: "grade-mythic",   kr: "신화", cost: "115만 개" }
    };

    materialMap.forEach((val, matName) => {
      const isExcluded = excludedMaterials.has(matName);
      const gi = gradeInfoMap[val.grade] || gradeInfoMap.mythic;
      const row = document.createElement("div");
      row.className = "material-row" + (isExcluded ? " excluded" : "");
      row.id = `row_${matName}`;
      row.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="icon-avatar-wrapper" style="width:38px; height:38px; border-radius:8px; border-color:#475569;">
            <span class="icon-avatar-fallback" style="font-size:11px; color:#cbd5e1;">${gi.kr}</span>
            <img src="images/${MATERIAL_IMAGE_MAP[matName] || matName}.jpg" alt="${matName}" onerror="this.onerror=null; this.src='images/${MATERIAL_IMAGE_MAP[matName] || matName}.png'; this.onerror=function(){this.style.display='none';};" class="icon-avatar-img">
          </div>
          <div>
            <div style="display:flex; align-items:center; gap:6px;"><span class="grade-badge ${gi.cls}">${gi.kr}</span><strong style="font-size:15px; color:#ffffff;">${matName}</strong></div>
            <span style="font-size:12px; color:#94a3b8;">${gi.cost} 소모</span>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:4px;">
          <label style="margin:0; font-size:12px;">현재</label>
          <select id="cur_${matName}" onchange="calculateAncientCost()" ${isExcluded ? 'disabled' : ''} style="padding:6px;"><option value="0">0각</option><option value="1">1각</option><option value="2">2각</option><option value="3">3각</option></select>
        </div>
        <div style="display:flex; align-items:center; gap:4px;">
          <label style="margin:0; font-size:12px;">목표</label>
          <select id="tar_${matName}" onchange="calculateAncientCost()" ${isExcluded ? 'disabled' : ''} style="padding:6px;"><option value="0">0각</option><option value="1">1각</option><option value="2">2각</option><option value="3" selected>3각 (풀각)</option></select>
        </div>
        <div>
          <label class="exclude-btn"><input type="checkbox" onchange="toggleExcludeMaterial('${matName}', this.checked)" ${isExcluded ? 'checked' : ''}><span>이미 보유 / 제외</span></label>
        </div>
      `;
      container.appendChild(row);
    });
  }

  function toggleExcludeMaterial(matName, checked) {
    if (checked) excludedMaterials.add(matName);
    else excludedMaterials.delete(matName);
    const row = document.getElementById(`row_${matName}`);
    if (row) {
      row.classList.toggle("excluded", checked);
      row.querySelectorAll("select").forEach(s => s.disabled = checked);
    }
    calculateAncientCost();
    triggerAutoSave();
  }

  function calculateAncientCost() {
    let totalStones = 0;
    const materialMap = new Map();
    selectedAncients.forEach(ancId => {
      const anc = ANCIENT_LIST.find(a => a.id === ancId);
      if (anc) anc.materials.forEach(mat => materialMap.set(mat.name, mat.grade));
    });

    materialMap.forEach((grade, matName) => {
      if (excludedMaterials.has(matName)) return;
      const cur = parseInt(document.getElementById("cur_" + matName)?.value || '0', 10);
      const tar = parseInt(document.getElementById("tar_" + matName)?.value || '3', 10);
      if (tar > cur) totalStones += (AWAKENING_COSTS[grade][tar] - AWAKENING_COSTS[grade][cur]);
    });

    const war = parseInt(document.getElementById("p_war_gain")?.value, 10) || 0;
    const evt = parseInt(document.getElementById("p_event_gain")?.value, 10) || 0;
    const daily = parseInt(document.getElementById("p_daily_gain")?.value, 10) || 0;
    const holding = parseInt(document.getElementById("p_current_holding")?.value, 10) || 0;

    const weeklyGain = war + evt + (daily * 7);
    const needNet = Math.max(0, totalStones - holding);
    const weeksLeft = weeklyGain > 0 ? (needNet / weeklyGain).toFixed(1) : "∞";
    const daysLeft = weeklyGain > 0 ? Math.ceil(needNet / (weeklyGain / 7)) : 0;

    document.getElementById("p_total_cost").innerText = totalStones.toLocaleString() + "개";
    document.getElementById("p_cost_man").innerText = (totalStones / 10000).toFixed(1) + "만 개";
    document.getElementById("p_weekly_total").innerText = weeklyGain.toLocaleString() + "개 / 주";
    document.getElementById("p_weeks_left").innerText = `${weeksLeft}주 (약 ${daysLeft}일)`;
  }

  // ==================== 고대 패시브 돌파 · 각성 재화(고대의 돌) & 배율 계산기 + 2대 배율표 엔진 ====================
  const ANCIENT_PASSIVE_BREAK_TABLE = [
    { from: 0,  to: 1,  label: '0돌 ➔ 1돌',   lvTo: 30,  cost: 10000,  cum: 10000,  kind: 'brk' },
    { from: 1,  to: 2,  label: '1돌 ➔ 2돌',   lvTo: 40,  cost: 12500,  cum: 22500,  kind: 'brk' },
    { from: 2,  to: 3,  label: '2돌 ➔ 3돌',   lvTo: 50,  cost: 20000,  cum: 42500,  kind: 'brk' },
    { from: 3,  to: 4,  label: '3돌 ➔ 4돌',   lvTo: 60,  cost: 20000,  cum: 62500,  kind: 'brk' },
    { from: 4,  to: 5,  label: '4돌 ➔ 5돌',   lvTo: 70,  cost: 25000,  cum: 87500,  kind: 'brk' },
    { from: 5,  to: 6,  label: '5돌 ➔ 6돌',   lvTo: 80,  cost: 37500,  cum: 125000, kind: 'brk' },
    { from: 6,  to: 7,  label: '6돌 ➔ 7돌',   lvTo: 90,  cost: 40000,  cum: 165000, kind: 'brk' },
    { from: 7,  to: 8,  label: '7돌 ➔ 8돌',   lvTo: 100, cost: 50000,  cum: 215000, kind: 'brk' },
    { from: 8,  to: 9,  label: '8돌 ➔ 9돌',   lvTo: 110, cost: 80000,  cum: 295000, kind: 'brk' },
    { from: 9,  to: 10, label: '9돌 ➔ 10돌',  lvTo: 120, cost: 120000, cum: 415000, kind: 'brk' },
    { from: 10, to: 11, label: '10돌 ➔ 1각',  lvTo: 140, cost: 80000,  cum: 495000, kind: 'awk' },
    { from: 11, to: 12, label: '1각 ➔ 2각',   lvTo: 160, cost: 150000, cum: 645000, kind: 'awk' },
    { from: 12, to: 13, label: '2각 ➔ 3각',   lvTo: 180, cost: 300000, cum: 945000, kind: 'awk' }
  ];

  const ANCIENT_PASSIVE_MULT_DB = [
    {
      key: 'job',
      name: '직업 고패 (마력 광란 · 전투 통솔 · 강타의 대가)',
      shortName: '마력 광란류',
      img: 'images/frenzy.jpg',
      effect: '직업 주력 피해량 (스킬/영웅/강타)',
      base0: 10000, perLv: 2000,
      brkSteps: [30, 70, 150, 500], // 3/6/9/10돌 (+750%, ×8.5)
      awkSteps: [50, 150, 300],     // 1/2/3각 (+500%, ×6.0)
      brkNote: '3/6/9/10돌: +30 / +70 / +150 / +500% (×8.5)',
      awkNote: '1/2/3각: +50 / +150 / +300% (×6.0) · 전투통솔·강타의대가 동일 기준'
    },
    {
      key: 'elem',
      name: '주속성 고패 (불길의 지배 · 천둥의 진노 · 그림자 동화)',
      shortName: '속성 고패',
      img: 'images/elem_fire.jpg',
      effect: '주속성 피해량 증가',
      base0: 20000, perLv: 3000,
      brkSteps: [30, 70, 150, 500],
      awkSteps: [50, 150, 300],
      brkNote: '3/6/9/10돌: +30 / +70 / +150 / +500% (×8.5)',
      awkNote: '1/2/3각: +50 / +150 / +300% (×6.0)'
    },
    {
      key: 'pierce',
      name: '근원 관통 (전 직업 필수)',
      shortName: '근원 관통',
      img: 'images/pierce.jpg',
      effect: '방어도 무시 피해량 증가',
      base0: 25000, perLv: 3000,
      brkSteps: [30, 70, 150, 500],
      awkSteps: [150, 300, 900],    // 1/2/3각 (+1,350%, ×14.5 · 영원 장식 5/10/15연마)
      needsRefine: true,
      brkNote: '3/6/9/10돌: +30 / +70 / +150 / +500% (×8.5)',
      awkNote: '영원 장식 5/10/15강: +150 / +300 / +900% (×14.5)'
    },
    {
      key: 'create',
      name: '원소 창조 (전 직업 종결)',
      shortName: '원소 창조',
      img: 'images/elem_create.jpg',
      effect: '모든 속성 피해 + 10돌 디버프 ×8배',
      base0: 30000, perLv: 4000,
      brkSteps: [30, 70, 150, 0],   // 10돌은 디버프 +700% (×8배 별도 곱연산!)
      awkSteps: [150, 300, 900],    // 영원 오브 5/10/15연마
      hasDebuff10: true,
      needsRefine: true,
      brkNote: '3/6/9돌: +30/+70/+150%(×3.5) · 10돌: 열상·과부하·공포 +700%(×8배!)',
      awkNote: '영원 오브 5/10/15강: +150 / +300 / +900% (×14.5)'
    },
    {
      key: 'mem',
      name: '고대의 기억 (5고패 최종 종결)',
      shortName: '고대의 기억',
      img: 'images/ancient_mem.jpg',
      effect: '고대 패시브 공격력 (50돌·5/10/15각)',
      base0: 50000, perLv: 4000,
      brkSteps: [30, 70, 150, 3000], // 10돌(50돌 조건): +3,000% (합 +3,250%, ×33.5)
      awkSteps: [150, 300, 1400],    // 각성합 5/10/15: +150/+300/+1,400% (합 +1,850%, ×19.5)
      needsMemCond: true,
      brkNote: '3/6/9돌 + 10돌(장착 50돌): +3,000% (×33.5!)',
      awkNote: '각성합 5/10/15: +150 / +300 / +1,400% (×19.5!)'
    }
  ];

  let apMultOpts = { includeCreateDebuff: true, includeRefineCond: true, includeMemCond: true };

  function toggleApMultOpt(key) {
    apMultOpts[key] = !apMultOpts[key];
    renderAncientPassiveMultTables();
    calculateAncientPassiveBreak();
  }

  function getApStepLabel(stepIdx) {
    if (stepIdx <= 10) return `${stepIdx}돌 (Lv.${20 + stepIdx * 10})`;
    const awk = stepIdx - 10;
    return `${awk}각 (Lv.${120 + awk * 20})`;
  }

  function calcAncientPassiveMult(typeKey, stepIdx, opts = apMultOpts) {
    const p = ANCIENT_PASSIVE_MULT_DB.find(x => x.key === typeKey) || ANCIENT_PASSIVE_MULT_DB[0];
    const brk = Math.min(10, Math.max(0, stepIdx));
    const awk = Math.max(0, Math.min(3, stepIdx - 10));
    const lv = 20 + brk * 10 + awk * 20;

    const basePct = p.base0 + p.perLv * lv;
    const b10Pct = (p.needsMemCond && !opts.includeMemCond) ? 0 : p.brkSteps[3];
    const brkIncPct = (brk >= 3 ? p.brkSteps[0] : 0) + (brk >= 6 ? p.brkSteps[1] : 0) + (brk >= 9 ? p.brkSteps[2] : 0) + (brk >= 10 ? b10Pct : 0);

    const allowAwk = (!p.needsRefine || opts.includeRefineCond) && (!p.needsMemCond || opts.includeMemCond);
    const awkAmpPct = allowAwk
      ? ((awk >= 1 ? p.awkSteps[0] : 0) + (awk >= 2 ? p.awkSteps[1] : 0) + (awk >= 3 ? p.awkSteps[2] : 0))
      : 0;

    const debuffMult = (p.hasDebuff10 && brk >= 10 && opts.includeCreateDebuff) ? 8 : 1;
    return (basePct / 100) * (1 + brkIncPct / 100) * (1 + awkAmpPct / 100) * debuffMult;
  }

  function getApRangeStoneCost(fromStep, toStep) {
    let sum = 0;
    ANCIENT_PASSIVE_BREAK_TABLE.forEach(r => {
      if (r.from >= fromStep && r.to <= toStep) sum += r.cost;
    });
    return sum;
  }

  function formatApMultCompact(m) {
    if (!isFinite(m) || m <= 0) return '1배';
    if (m >= 1000000) return `${(m / 10000).toLocaleString(undefined, { maximumFractionDigits: 1 })}만배`;
    return `${Math.round(m).toLocaleString()}배`;
  }

  function initAncientPassiveBreakTable() {
    const container = document.getElementById('apb_table_container');
    if (!container) return;
    const rows = ANCIENT_PASSIVE_BREAK_TABLE.map(r => {
      const isAwk = r.kind === 'awk';
      const badge = isAwk
        ? `<span class="mini-tag" style="background:#9333ea; color:#fff; margin-left:4px;">각성</span>`
        : '';
      return `<tr>
        <td style="font-weight:800; color:${isAwk ? '#f0abfc' : '#ffffff'};">${r.label}${badge} <small style="color:#94a3b8;">(Lv.${r.lvTo})</small></td>
        <td style="color:${isAwk ? '#f0abfc' : '#67e8f9'}; font-weight:800;">${r.cost.toLocaleString()}개</td>
        <td style="color:#cbd5e1;">${formatKoreanNumber(r.cum)}개 <small style="color:#64748b;">(${r.cum.toLocaleString()})</small></td>
        <td style="color:#fde047;">${formatKoreanNumber(r.cum * 5)}개 <small style="color:#94a3b8;">(${(r.cum * 5).toLocaleString()})</small></td>
      </tr>`;
    }).join('');
    container.innerHTML = `<table class="custom-table" style="font-size:13px;">
      <thead><tr><th>성장 구간</th><th>${calcResIcon('ancient_stone.png', 16)}구간 필요 고대의 돌</th><th>1개 기준 누적</th><th>5고패 전체 누적 (×5)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  }

  const DUAL_KEY_SIM_STORAGE = 'shk_dual_key_sim_v1';
  let dualKeySimHold = {};
  try {
    const rawSim = localStorage.getItem(DUAL_KEY_SIM_STORAGE);
    if (rawSim) dualKeySimHold = JSON.parse(rawSim) || {};
  } catch (e) {}

  window._dualKeySimMeta = {};

  function buildDualKeySimulatorHtml(simId, netNeed, labelA, unitA, rewA, colA, labelB, unitB, rewB, colB) {
    window._dualKeySimMeta[simId] = { netNeed, labelA, unitA, rewA, colA, labelB, unitB, rewB, colB };
    if (!dualKeySimHold[simId]) dualKeySimHold[simId] = { a: 0, b: 0 };
    const hA = dualKeySimHold[simId].a || 0;
    const hB = dualKeySimHold[simId].b || 0;
    return `
      <div class="dual-key-sim-box">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
          <strong style="font-size:13px; color:#7dd3fc;">보유 열쇠·소탕권 혼합 시뮬레이터 (${labelA} + ${labelB})</strong>
          <span style="font-size:11px; color:#94a3b8;">한쪽 또는 양쪽 보유 수량을 입력하면 나머지 필요 개수를 계산합니다</span>
        </div>
        <div class="dual-key-sim-inputs">
          <div>
            <label style="font-size:11.5px; color:${colA}; margin-bottom:4px;">보유 중인 [${labelA}] (${unitA})</label>
            <input type="number" min="0" value="${hA}" oninput="onDualKeySimInput('${simId}','a',this.value)" style="padding:7px 9px; font-size:13.5px; font-weight:800; color:${colA};">
          </div>
          <div>
            <label style="font-size:11.5px; color:${colB}; margin-bottom:4px;">보유 중인 [${labelB}] (${unitB})</label>
            <input type="number" min="0" value="${hB}" oninput="onDualKeySimInput('${simId}','b',this.value)" style="padding:7px 9px; font-size:13.5px; font-weight:800; color:${colB};">
          </div>
        </div>
        <div id="dksim_out_${simId}">${renderDualKeySimOutputHtml(simId)}</div>
      </div>`;
  }

  function renderDualKeySimOutputHtml(simId) {
    const m = window._dualKeySimMeta[simId];
    if (!m) return '';
    const h = dualKeySimHold[simId] || { a: 0, b: 0 };
    const covered = (h.a || 0) * m.rewA + (h.b || 0) * m.rewB;
    const rem = Math.max(0, m.netNeed - covered);
    const pct = m.netNeed > 0 ? Math.min(100, (covered / m.netNeed) * 100).toFixed(1) : '100.0';
    if (rem <= 0) {
      return `<div style="background:rgba(16,185,129,0.16); border:1px solid #34d399; border-radius:8px; padding:8px 11px; font-size:12.5px; font-weight:800; color:#6ee7b7; text-align:center;">
        목표 달성 가능! (달성률 100% · 여유 재화 +${formatKoreanNumber(covered - m.netNeed)}개)
      </div>`;
    }
    const needA = Math.ceil(rem / Math.max(1, m.rewA));
    const needB = Math.ceil(rem / Math.max(1, m.rewB));
    return `<div style="background:rgba(9,14,26,0.65); border:1px solid #334155; border-radius:9px; padding:9px 11px; font-size:12px; color:#e2e8f0; line-height:1.6;">
      <div style="margin-bottom:5px;">현재 열쇠 수급: <strong style="color:#ffffff;">${formatKoreanNumber(covered)}개</strong> (${pct}%) · 남은 부족 재화: <strong style="color:#fde047;">${formatKoreanNumber(rem)}개</strong></div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px,1fr)); gap:7px;">
        <div style="background:rgba(15,23,42,0.85); border:1px solid ${m.colB}; border-radius:7px; padding:6px 10px;">
          나머지 [${m.labelB}]로 채울 시: <strong style="color:${m.colB}; font-size:13.5px;">${needB.toLocaleString()}${m.unitB}</strong> 추가 필요
        </div>
        <div style="background:rgba(15,23,42,0.85); border:1px solid ${m.colA}; border-radius:7px; padding:6px 10px;">
          나머지 [${m.labelA}]로 채울 시: <strong style="color:${m.colA}; font-size:13.5px;">${needA.toLocaleString()}${m.unitA}</strong> 추가 필요
        </div>
      </div>
    </div>`;
  }

  function onDualKeySimInput(simId, which, val) {
    if (!dualKeySimHold[simId]) dualKeySimHold[simId] = { a: 0, b: 0 };
    dualKeySimHold[simId][which] = Math.max(0, parseInt(val, 10) || 0);
    try { localStorage.setItem(DUAL_KEY_SIM_STORAGE, JSON.stringify(dualKeySimHold)); } catch (e) {}
    const out = document.getElementById(`dksim_out_${simId}`);
    if (out) out.innerHTML = renderDualKeySimOutputHtml(simId);
  }

  function calculateAncientPassiveBreak() {
    const resBox = document.getElementById('apb_result_box');
    if (!resBox) return;

    const pKey = document.getElementById('apb_passive_type')?.value || 'job';
    const curStep = parseInt(document.getElementById('apb_cur_brk')?.value || '0', 10);
    const tarStep = parseInt(document.getElementById('apb_tar_brk')?.value || '13', 10);
    const unitCnt = Math.max(1, Math.min(5, parseInt(document.getElementById('apb_unit_cnt')?.value || '1', 10) || 1));
    const holdStone = Math.max(0, parseInt(document.getElementById('apb_hold_stone')?.value || '0', 10) || 0);
    const nestRew = Math.max(1, parseInt(document.getElementById('apb_nest_reward')?.value || '10000', 10) || 10000);
    const treas3Rew = Math.max(1, parseInt(document.getElementById('apb_treas3_reward')?.value || '25000', 10) || 25000);

    const pMeta = ANCIENT_PASSIVE_MULT_DB.find(x => x.key === pKey) || ANCIENT_PASSIVE_MULT_DB[0];
    const curLbl = getApStepLabel(curStep), tarLbl = getApStepLabel(tarStep);

    if (tarStep <= curStep) {
      resBox.innerHTML = `<div class="result-dashboard"><div class="res-label">목표 단계를 현재 단계보다 높게 설정해 주세요.</div><div class="res-value" style="font-size:24px; color:#94a3b8;">${curLbl} ➔ ${tarLbl}</div></div>`;
      return;
    }

    let brkNeed = 0, awkNeed = 0;
    ANCIENT_PASSIVE_BREAK_TABLE.forEach(r => {
      if (r.from >= curStep && r.to <= tarStep) {
        if (r.kind === 'awk') awkNeed += r.cost;
        else brkNeed += r.cost;
      }
    });
    const perUnitNeed = brkNeed + awkNeed;
    const totalNeed = perUnitNeed * unitCnt;
    const netNeed = Math.max(0, totalNeed - holdStone);
    const nestKeys = Math.ceil(netNeed / nestRew);
    const treas3Keys = Math.ceil(netNeed / treas3Rew);

    const curMult = calcAncientPassiveMult(pKey, curStep, apMultOpts);
    const tarMult = calcAncientPassiveMult(pKey, tarStep, apMultOpts);
    const gainRatio = tarMult / Math.max(1, curMult);
    const effPer100k = perUnitNeed > 0 ? Math.pow(gainRatio, 100000 / perUnitNeed) : 1;

    let all5GainTxt = '';
    if (unitCnt === 5) {
      let logSum = 0;
      ANCIENT_PASSIVE_MULT_DB.forEach(pm => {
        const m1 = calcAncientPassiveMult(pm.key, curStep, apMultOpts);
        const m2 = calcAncientPassiveMult(pm.key, tarStep, apMultOpts);
        logSum += Math.log10(Math.max(1, m2 / Math.max(1, m1)));
      });
      all5GainTxt = `<div style="margin-top:6px; font-size:12.5px; color:#a7f3d0; font-weight:800;">5고패 전체 동시 달성 시 종합 상승폭: <strong style="color:#fde047;">${formatDeltaMultiplierText(logSum)}</strong></div>`;
    }

    const simHtml = buildDualKeySimulatorHtml('apb', netNeed, '고대룡의 둥지', '개', nestRew, '#67e8f9', '보물던전 3', '개', treas3Rew, '#fde047');

    resBox.innerHTML = `<div class="result-dashboard">
      <div class="res-label">[${curLbl} ➔ ${tarLbl}${unitCnt > 1 ? ` · ${unitCnt}개 기준` : ''}] 목표 달성까지 부족한 고대의 돌</div>
      <div class="res-value" style="color:#67e8f9; display:flex; align-items:center; justify-content:center; gap:6px; flex-wrap:wrap;">${calcResIcon('ancient_stone.png', 30)}<span>${formatKoreanNumber(netNeed)}개</span> <small style="font-size:16px; color:#cbd5e1;">(${netNeed.toLocaleString()}개)</small></div>
      <div style="font-size:13px; color:#cbd5e1; margin-bottom:12px;">
        구간 총 필요량: <strong style="color:#ffffff;">${totalNeed.toLocaleString()}개</strong>
        <small style="color:#94a3b8;">(돌파 ${(brkNeed * unitCnt).toLocaleString()} + 각성 ${(awkNeed * unitCnt).toLocaleString()})</small>
        | 현재 보유: <strong style="color:#34d399;">${holdStone.toLocaleString()}개</strong>
      </div>

      <div style="background:rgba(15,23,42,0.88); border:1.5px solid #34d399; border-radius:12px; padding:13px 16px; margin-bottom:14px;">
        <div style="font-size:12px; color:#6ee7b7; font-weight:800;">[${pMeta.shortName}] 업그레이드 실질 상승 배율</div>
        <div style="font-size:24px; font-weight:900; color:#fde047; margin:4px 0;">
          약 ${gainRatio.toLocaleString(undefined, { maximumFractionDigits: 2 })}배 상승!
          <small style="font-size:13px; color:#bae6fd; font-weight:800;">(고대의 돌 10만 개당 ×${effPer100k.toFixed(2)}배 효율)</small>
        </div>
        <div style="font-size:12.5px; color:#cbd5e1;">
          ${curLbl} <strong style="color:#ffffff;">${formatApMultCompact(curMult)}</strong> ➔ ${tarLbl} <strong style="color:#38bdf8;">${formatApMultCompact(tarMult)}</strong>
        </div>
        ${all5GainTxt}
      </div>

      <div class="grid-2" style="text-align:center;">
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #06b6d4; border-radius:12px; padding:13px;">
          <div style="font-size:13px; color:#a5f3fc; font-weight:800;">[고대룡의 둥지] 열쇠로만 파밍 시</div>
          <div style="font-size:25px; font-weight:900; color:#67e8f9; margin:5px 0;">${nestKeys.toLocaleString()}개</div>
          <div style="font-size:12px; color:#94a3b8;">(1회당 ${nestRew.toLocaleString()}개 획득 기준)</div>
        </div>
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:12px; padding:13px;">
          <div style="font-size:13px; color:#fde68a; font-weight:800;">[보물던전 3] 열쇠로만 파밍 시</div>
          <div style="font-size:25px; font-weight:900; color:#fde047; margin:5px 0;">${treas3Keys.toLocaleString()}개</div>
          <div style="font-size:12px; color:#94a3b8;">(1회당 ${treas3Rew.toLocaleString()}개 획득 기준)</div>
        </div>
      </div>
      ${simHtml}
    </div>`;
  }

  function buildApMultToggleBarHtml() {
    const mkSw = (key, title, sub, isOn) => `
      <div class="ios-sw-row ${isOn ? 'is-on' : ''}" onclick="toggleApMultOpt('${key}')">
        <div class="ios-sw-label">${title}<small>${sub}</small></div>
        <div class="ios-sw-track"><div class="ios-sw-thumb"></div></div>
      </div>`;
    return [
      mkSw('includeCreateDebuff', '원소창조 10돌 디버프 ×8배', '열상·과부하·공포 +700% 합산', apMultOpts.includeCreateDebuff),
      mkSw('includeRefineCond',   '영원 연마 5/10/15강 달성', '근원관통(장식)·원소창조(오브) 각성', apMultOpts.includeRefineCond),
      mkSw('includeMemCond',      '고대의 기억 50돌·5/10/15각', '5고패 돌파합 50 & 각성합 조건', apMultOpts.includeMemCond)
    ].join('');
  }

  function getApPassiveIconHtml(p) {
    let baseId = p.key === 'pierce' ? 'pierce' : (p.key === 'create' ? 'elem_create' : (p.key === 'mem' ? 'ancient_mem' : 'frenzy'));
    if (p.key === 'job') baseId = currentRuneJob === 'reaper' ? 'strike_master' : (currentRuneJob === 'lord' ? 'command' : 'frenzy');
    else if (p.key === 'elem') baseId = currentRuneElem === 'light' ? 'elem_light' : (currentRuneElem === 'dark' ? 'elem_dark' : 'elem_fire');
    return `<img src="images/${baseId}.jpg" alt="${p.shortName}" style="width:26px; height:26px; border-radius:6px; object-fit:cover; border:1px solid #475569; flex-shrink:0;" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${baseId}.png';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${baseId}.JPG';}else if(this.dataset.f==2){this.dataset.f=3;this.src='images/${baseId}.PNG';}else{this.onerror=null;this.style.display='none';}">`;
  }

  function renderAncientPassiveMultTables() {
    const swHtml = buildApMultToggleBarHtml();
    const sw1 = document.getElementById('ap_mult_toggle_bar');
    const sw2 = document.getElementById('ap_step_toggle_bar');
    if (sw1) sw1.innerHTML = swHtml;
    if (sw2) sw2.innerHTML = swHtml;

    // 1) 탭 1: 0돌(20) ~ 3각(180) 총배율표
    const mainWrap = document.getElementById('ap_mult_main_table_wrap');
    if (mainWrap) {
      const cols = [
        { s:0, l:'0돌<br><small>Lv.20</small>' },
        { s:3, l:'3돌<br><small>Lv.50</small>' },
        { s:6, l:'6돌<br><small>Lv.80</small>' },
        { s:9, l:'9돌<br><small>Lv.110</small>' },
        { s:10, l:'10돌<br><small>Lv.120</small>' },
        { s:11, l:'1각<br><small>Lv.140</small>' },
        { s:12, l:'2각<br><small>Lv.160</small>' },
        { s:13, l:'3각<br><small>Lv.180</small>' }
      ];
      const rowsHtml = ANCIENT_PASSIVE_MULT_DB.map(p => {
        const tds = cols.map(c => {
          const val = calcAncientPassiveMult(p.key, c.s, apMultOpts);
          const colStyle = c.s >= 11 ? 'color:#f0abfc; font-weight:900;' : (c.s === 10 ? 'color:#fde047; font-weight:900;' : 'color:#e2e8f0; font-weight:700;');
          return `<td style="${colStyle} white-space:nowrap;">${formatApMultCompact(val)}</td>`;
        }).join('');
        return `<tr>
          <td style="text-align:left; font-weight:900; color:#ffffff; white-space:nowrap;">
            <div style="display:flex; align-items:center; gap:7px;">
              ${getApPassiveIconHtml(p)}
              <span>${p.shortName}</span>
            </div>
          </td>
          ${tds}
        </tr>`;
      }).join('');
      mainWrap.innerHTML = `<div class="custom-table-container" style="margin-top:0;"><table class="custom-table" style="font-size:12.5px;">
        <thead><tr><th style="text-align:left;">고대 패시브</th>${cols.map(c => `<th>${c.l}</th>`).join('')}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table></div>`;
    }

    // 2) 탭 1 하단: 고대 패시브 공식 & 스펙 요약표
    const specWrap = document.getElementById('ap_mult_spec_table_wrap');
    if (specWrap) {
      specWrap.innerHTML = `<div class="custom-table-container" style="margin-top:0;"><table class="custom-table" style="font-size:12.5px;">
        <thead><tr><th style="text-align:left;">고대 패시브</th><th>레벨업 공식 (Lv.20 기준)</th><th>돌파 효과</th><th>각성 효과 (${calcResIcon('ancient_stone.png', 15)}1각 8만 · 2각 15만 · 3각 30만)</th></tr></thead>
        <tbody>${ANCIENT_PASSIVE_MULT_DB.map(p => `<tr>
          <td style="text-align:left; font-weight:800; color:#67e8f9;">${p.name}</td>
          <td style="white-space:nowrap;"><code>${p.base0.toLocaleString()} + ${p.perLv.toLocaleString()}×Lv</code><br><small style="color:#94a3b8;">Lv.20 = ${(p.base0 + p.perLv * 20).toLocaleString()}%</small></td>
          <td style="text-align:left; font-size:12px;">${p.brkNote}</td>
          <td style="text-align:left; font-size:12px;">${p.awkNote}</td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    }

    // 3) 탭 2 상단: 각성 단계 점프 상승배율 비교표 (10돌➔1각 / 1➔2각 / 2➔3각 / 10돌➔3각)
    const awkWrap = document.getElementById('ap_step_awk_table_wrap');
    if (awkWrap) {
      const jumps = [
        { from:10, to:11, title:'10돌 ➔ 1각', cost:80000,  sub:'8만 고대의 돌' },
        { from:11, to:12, title:'1각 ➔ 2각',  cost:150000, sub:'15만 고대의 돌' },
        { from:12, to:13, title:'2각 ➔ 3각',  cost:300000, sub:'30만 고대의 돌' },
        { from:10, to:13, title:'10돌 ➔ 3각', cost:530000, sub:'누적 53만 돌' }
      ];
      // 각 열 최고 상승배율 탐색
      const bestByCol = jumps.map(j => Math.max(...ANCIENT_PASSIVE_MULT_DB.map(p => calcAncientPassiveMult(p.key, j.to, apMultOpts) / calcAncientPassiveMult(p.key, j.from, apMultOpts))));

      const rowsHtml = ANCIENT_PASSIVE_MULT_DB.map(p => {
        const tds = jumps.map((j, ci) => {
          const m1 = calcAncientPassiveMult(p.key, j.from, apMultOpts);
          const m2 = calcAncientPassiveMult(p.key, j.to, apMultOpts);
          const r = m2 / Math.max(1, m1);
          const eff100k = Math.pow(r, 100000 / j.cost);
          const isBest = Math.abs(r - bestByCol[ci]) < 0.005;
          return `<td style="white-space:nowrap;">
            <strong style="font-size:14.5px; color:${isBest ? '#fde047' : '#38bdf8'};">×${r.toFixed(2)}배</strong>
            <div style="font-size:10.5px; color:${isBest ? '#6ee7b7' : '#94a3b8'}; font-weight:700;">10만돌당 ×${eff100k.toFixed(2)}배</div>
          </td>`;
        }).join('');
        return `<tr>
          <td style="text-align:left; font-weight:900; color:#ffffff; white-space:nowrap;">
            <div style="display:flex; align-items:center; gap:7px;">
              ${getApPassiveIconHtml(p)}
              <span>${p.shortName}</span>
            </div>
          </td>
          ${tds}
        </tr>`;
      }).join('');

      awkWrap.innerHTML = `<div class="custom-table-container" style="margin-top:0;"><table class="custom-table" style="font-size:12.5px;">
        <thead><tr><th style="text-align:left;">고대 패시브</th>${jumps.map(j => `<th>${j.title}<br><small style="color:#fde047;">${calcResIcon('ancient_stone.png', 13)}${j.sub}</small></th>`).join('')}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table></div>`;
    }

    // 4) 탭 2 하단: 돌파 단계 점프 상승배율 비교표 (0➔3 / 3➔6 / 6➔9 / 9➔10 / 0➔10)
    const brkWrap = document.getElementById('ap_step_brk_table_wrap');
    if (brkWrap) {
      const bJumps = [
        { from:0, to:3,  title:'0돌 ➔ 3돌',  cost:getApRangeStoneCost(0, 3),  sub:'4.25만 돌' },
        { from:3, to:6,  title:'3돌 ➔ 6돌',  cost:getApRangeStoneCost(3, 6),  sub:'8.25만 돌' },
        { from:6, to:9,  title:'6돌 ➔ 9돌',  cost:getApRangeStoneCost(6, 9),  sub:'17만 돌' },
        { from:9, to:10, title:'9돌 ➔ 10돌', cost:getApRangeStoneCost(9, 10), sub:'12만 돌' },
        { from:0, to:10, title:'0돌 ➔ 10돌', cost:getApRangeStoneCost(0, 10), sub:'누적 41.5만' }
      ];
      const bestByCol = bJumps.map(j => Math.max(...ANCIENT_PASSIVE_MULT_DB.map(p => calcAncientPassiveMult(p.key, j.to, apMultOpts) / calcAncientPassiveMult(p.key, j.from, apMultOpts))));

      const rowsHtml = ANCIENT_PASSIVE_MULT_DB.map(p => {
        const tds = bJumps.map((j, ci) => {
          const m1 = calcAncientPassiveMult(p.key, j.from, apMultOpts);
          const m2 = calcAncientPassiveMult(p.key, j.to, apMultOpts);
          const r = m2 / Math.max(1, m1);
          const eff100k = Math.pow(r, 100000 / j.cost);
          const isBest = Math.abs(r - bestByCol[ci]) < 0.005;
          return `<td style="white-space:nowrap;">
            <strong style="font-size:14px; color:${isBest ? '#fde047' : '#6ee7b7'};">×${r.toFixed(2)}배</strong>
            <div style="font-size:10.5px; color:${isBest ? '#fde047' : '#94a3b8'}; font-weight:700;">10만돌당 ×${eff100k.toFixed(2)}배</div>
          </td>`;
        }).join('');
        return `<tr>
          <td style="text-align:left; font-weight:900; color:#ffffff; white-space:nowrap;">
            <div style="display:flex; align-items:center; gap:7px;">
              ${getApPassiveIconHtml(p)}
              <span>${p.shortName}</span>
            </div>
          </td>
          ${tds}
        </tr>`;
      }).join('');

      brkWrap.innerHTML = `<div class="custom-table-container" style="margin-top:0;"><table class="custom-table" style="font-size:12.5px;">
        <thead><tr><th style="text-align:left;">고대 패시브</th>${bJumps.map(j => `<th>${j.title}<br><small style="color:#67e8f9;">${calcResIcon('ancient_stone.png', 13)}${j.sub}</small></th>`).join('')}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table></div>`;
    }

    const tipEl = document.getElementById('ap_step_priority_tip');
    if (tipEl) {
      tipEl.innerHTML = `<strong>[가성비 수치 해석]</strong><br>
        • <strong>돌파 최고 효율:</strong> <code>0➔3돌(4.25만 돌)</code>이 전 고패 ×2.5~2.86배로 가성비가 압도적이며, <code>9➔10돌(12만 돌)</code> 구간에서는 <strong>원소 창조(×8.68배)</strong>와 <strong>고대의 기억(50돌 조건 ×10.35배)</strong>이 독보적 1티어입니다.<br>
        • <strong>각성 최고 효율:</strong> <strong>1각성(8만 돌)</strong>은 근원 관통·원소 창조·고대의 기억 모두 <strong>×2.88~2.89배 (10만 돌당 ×3.76배)</strong>로 가장 가성비가 높으며, 최종 <code>2각➔3각(30만 돌)</code>에서는 각성합 15 조건의 <strong>고대의 기억(×3.96배)</strong> 상승폭이 가장 큽니다.`;
    }
  }

  // =========================================================================
  // [SECTION 5] 각성 시너지 점수 계산기
  // =========================================================================
  const SYNERGY_TABLE = [
    { pts: 70, pct: "700%" }, { pts: 100, pct: "1,000%" }, { pts: 150, pct: "1,000%" },
    { pts: 200, pct: "1,500%" }, { pts: 250, pct: "1,500%" }, { pts: 265, pct: "1,500%" },
    { pts: 280, pct: "1,800%" }, { pts: 295, pct: "2,000%" }, { pts: 310, pct: "2,000%" },
    { pts: 325, pct: "2,000%" }, { pts: 340, pct: "2,500%" }, { pts: 370, pct: "3,200%" },
    { pts: 385, pct: "3,700%" }, { pts: 400, pct: "4,200%" }, { pts: 415, pct: "4,900%" },
    { pts: 430, pct: "5,600%" }, { pts: 445, pct: "6,400%" }, { pts: 460, pct: "7,400%" },
    { pts: 475, pct: "8,500%" }, { pts: 490, pct: "9,800%" }, { pts: 520, pct: "11,300%" },
    { pts: 550, pct: "13,000%" }, { pts: 580, pct: "14,900%" }, { pts: 610, pct: "17,100%" },
    { pts: 640, pct: "19,700%" }, { pts: 670, pct: "22,600%" }, { pts: 700, pct: "26,000%" },
    { pts: 730, pct: "30,000%" }, { pts: 760, pct: "34,400%" }, { pts: 790, pct: "39,600%" },
    { pts: 820, pct: "45,500%" }, { pts: 850, pct: "52,400%" }, { pts: 880, pct: "60,200%" },
    { pts: 910, pct: "69,300%" }, { pts: 940, pct: "79,700%" }, { pts: 970, pct: "91,600%" },
    { pts: 1000, pct: "105,400%" }, { pts: 1030, pct: "121,200%" }, { pts: 1060, pct: "139,300%" },
    { pts: 1090, pct: "160,200%" }, { pts: 1120, pct: "184,300%" }, { pts: 1150, pct: "211,900%" },
    { pts: 1200, pct: "243,700%" }, { pts: 1250, pct: "280,200%" }, { pts: 1300, pct: "322,300%" },
    { pts: 1350, pct: "370,600%" }, { pts: 1400, pct: "426,200%" }, { pts: 1450, pct: "490,100%" },
    { pts: 1500, pct: "563,600%" }, { pts: 1550, pct: "648,200%" }, { pts: 1600, pct: "745,400%" },
    { pts: 1650, pct: "857,200%" }, { pts: 1700, pct: "985,800%" }, { pts: 1750, pct: "1,133,700%" },
    { pts: 1800, pct: "1,303,700%" }, { pts: 1850, pct: "1,499,300%" }, { pts: 1900, pct: "1,724,200%" },
    { pts: 1950, pct: "1,982,800%" }, { pts: 2000, pct: "2,280,200%" }, { pts: 2400, pct: "6,975,300%" },
    { pts: 2450, pct: "8,021,600%" }, { pts: 2500, pct: "9,224,800%" }, { pts: 2550, pct: "10,608,500%" },
    { pts: 2600, pct: "12,199,800%" }, { pts: 2650, pct: "14,029,700%" }
  ];

  function getSynergyAtkPct(points) {
    if (points < 70) return "0%";
    let matched = "0%";
    for (const row of SYNERGY_TABLE) {
      if (points >= row.pts) matched = row.pct;
      else break;
    }
    return matched;
  }

  function initSynergyReferenceTable() {
    const tbody = document.getElementById("synergy_reference_tbody");
    if (!tbody) return;
    const perCol = Math.ceil(SYNERGY_TABLE.length / 3);
    let html = "";
    for (let i = 0; i < perCol; i++) {
      const r1 = SYNERGY_TABLE[i], r2 = SYNERGY_TABLE[i + perCol], r3 = SYNERGY_TABLE[i + perCol * 2];
      html += `<tr>
        <td style="font-weight:700; color:#cbd5e1;">${r1 ? r1.pts + '점' : '-'}</td><td style="color:#67e8f9;">${r1 ? r1.pct : '-'}</td>
        <td style="font-weight:700; color:#cbd5e1;">${r2 ? r2.pts + '점' : '-'}</td><td style="color:#67e8f9;">${r2 ? r2.pct : '-'}</td>
        <td style="font-weight:700; color:#cbd5e1;">${r3 ? r3.pts + '점' : '-'}</td><td style="color:#67e8f9;">${r3 ? r3.pct : '-'}</td>
      </tr>`;
    }
    tbody.innerHTML = html;
  }

  function calculateSynergyDetailed() {
    const mp = parseInt(document.getElementById("syn_mythic_p")?.value, 10) || 0;
    const ms = parseInt(document.getElementById("syn_mythic_s")?.value, 10) || 0;
    const mh = parseInt(document.getElementById("syn_mythic_h")?.value, 10) || 0;
    const l  = parseInt(document.getElementById("syn_legend_all")?.value, 10) || 0;
    const u  = parseInt(document.getElementById("syn_unique_all")?.value, 10) || 0;
    const curPts = parseInt(document.getElementById("syn_cur_points")?.value, 10) || 0;

    const mythicCount = mp + ms + mh;
    const stoneCost = (mythicCount * 100000) + (l * 20000) + (u * 15000);
    const addPoints = (mythicCount * 15) + (l * 3) + (u * 2);
    const finalPts = curPts + addPoints;

    document.getElementById("syn_total_stones").innerText = stoneCost.toLocaleString() + "개";
    document.getElementById("syn_stones_man").innerText = (stoneCost / 10000).toFixed(1) + "만 개";
    document.getElementById("syn_add_points").innerText = "+" + addPoints.toLocaleString() + "점";
    document.getElementById("syn_final_points").innerText = finalPts.toLocaleString() + "점";
    document.getElementById("syn_cur_atk_pct").innerText = getSynergyAtkPct(curPts);
    document.getElementById("syn_final_atk_pct").innerText = getSynergyAtkPct(finalPts);
  }

  // =========================================================================
  // [SECTION 6] 영원 장비 연마 계산기 (마르코프 연쇄 정밀식)
  // =========================================================================
  let currentRefineEquip = 'scythe';
  let currentRefineRes = 'stone';

  const REFINE_RATES = [
    { lv: 0, s: 1.00, k: 0.00, d: 0.00 }, { lv: 1, s: 0.90, k: 0.10, d: 0.00 },
    { lv: 2, s: 0.80, k: 0.20, d: 0.00 }, { lv: 3, s: 0.65, k: 0.35, d: 0.00 },
    { lv: 4, s: 0.45, k: 0.55, d: 0.00 }, { lv: 5, s: 0.48, k: 0.52, d: 0.00 },
    { lv: 6, s: 0.40, k: 0.60, d: 0.00 }, { lv: 7, s: 0.32, k: 0.68, d: 0.00 },
    { lv: 8, s: 0.28, k: 0.72, d: 0.00 }, { lv: 9, s: 0.20, k: 0.80, d: 0.00 },
    { lv: 10, s: 0.20, k: 0.80, d: 0.00 }, { lv: 11, s: 0.20, k: 0.75, d: 0.05 },
    { lv: 12, s: 0.12, k: 0.82, d: 0.06 }, { lv: 13, s: 0.18, k: 0.76, d: 0.06 },
    { lv: 14, s: 0.15, k: 0.78, d: 0.07 }, { lv: 15, s: 0.05, k: 0.87, d: 0.08 },
    { lv: 16, s: 0.10, k: 0.81, d: 0.09 }, { lv: 17, s: 0.05, k: 0.80, d: 0.15 },
    { lv: 18, s: 0.03, k: 0.80, d: 0.17 }, { lv: 19, s: 0.01, k: 0.795, d: 0.195 }
  ];

  const REFINE_STONE_COSTS = {
    scythe:    { 0:5000, 1:6250, 2:7500, 3:8750, 4:12500, 5:12500, 6:13750, 7:16250, 8:20000, 9:25000, 10:25000, 11:31250, 12:37500, 13:37500, 14:47500, 15:50000, 16:52500, 17:55000 },
    orb:       { 0:5000, 1:6250, 2:7500, 3:8750, 4:12500, 5:12500, 6:13750, 7:16250, 8:20000, 9:25000, 10:25000, 11:31250, 12:37500, 13:37500, 14:43750, 15:50000, 16:52500, 17:52500 },
    accessory: { 0:7500, 1:9375, 2:11250, 3:13125, 4:18750, 5:18750, 6:20625, 7:24375, 8:30000, 9:37500, 10:37500, 11:46875, 12:56250, 13:56250, 14:65625, 15:75000, 16:78750, 17:82500 }
  };

  function selectRefineEquip(eqType, skipAutoLv = false) {
    currentRefineEquip = eqType;
    ['scythe', 'orb', 'accessory'].forEach(k => document.getElementById('ref_eq_' + k)?.classList.toggle('selected', k === eqType));
    if (!skipAutoLv) {
      const savedLv = masterEquipRefine[eqType];
      if (savedLv !== undefined && savedLv >= 0) {
        const curSel = document.getElementById('ref_cur_lv');
        const tarSel = document.getElementById('ref_tar_lv');
        if (curSel) curSel.value = String(savedLv);
        if (tarSel && parseInt(tarSel.value, 10) <= savedLv) tarSel.value = String(Math.min(20, savedLv + 1));
      }
    }
    calculateRefineExpected();
    triggerAutoSave();
  }

  function selectRefineResource(resType, skipSave = false) {
    currentRefineRes = resType;
    ['stone', 'dia'].forEach(k => document.getElementById('ref_res_' + k)?.classList.toggle('selected', k === resType));
    calculateRefineExpected();
    if (!skipSave) triggerAutoSave();
  }

  function initRefineSelects() {
    const curSel = document.getElementById("ref_cur_lv");
    const tarSel = document.getElementById("ref_tar_lv");
    if (!curSel || !tarSel) return;
    let cH = "", tH = "";
    for (let i = 0; i <= 20; i++) {
      cH += `<option value="${i}" ${i === 10 ? "selected" : ""}>Lv.${i}</option>`;
      tH += `<option value="${i}" ${i === 15 ? "selected" : ""}>Lv.${i}</option>`;
    }
    curSel.innerHTML = cH;
    tarSel.innerHTML = tH;
    renderRefineTable();
  }

  function renderRefineTable() {
    const tbody = document.getElementById("refine_rates_tbody");
    if (!tbody) return;
    const safeMode = document.getElementById("ref_safe_mode")?.checked ?? true;
    const eqKr = currentRefineEquip === 'scythe' ? '영원 대낫' : (currentRefineEquip === 'orb' ? '영원 오브' : '영원 장식');
    const resKr = currentRefineRes === 'stone' ? '영원의 돌' : '블루 다이아';
    // 기존: const mult = (currentRefineRes === 'dia' ? 1000 : 1) * (safeMode ? 2 : 1);
    const mult = (currentRefineRes === 'dia' ? 100 : 1) * (safeMode ? 2 : 1);
    const stoneIconHtml = currentRefineRes === 'stone'
      ? `<img src="images/eternity_stone.png" alt="영원의돌" style="width:16px; height:16px; vertical-align:middle; margin-right:4px; object-fit:contain;" onerror="this.onerror=null; this.src='images/eternity_stone.PNG'; this.onerror=function(){this.style.display='none';};">`
      : calcResIcon('res_blue_dia.png', 16);

 document.getElementById("ref_table_header_title").innerText = `[${eqKr}] 연마 단계별 공식 확률 & 소모 재화표`;
    document.getElementById("ref_table_badge").innerText = `${resKr} 기준 ${safeMode ? '(하락방지 ×2배 반영)' : '(일반 1배)'}`;
    document.getElementById("ref_table_col_cost").innerHTML = `1회 소모 ${resKr}`;

    const costMap = REFINE_STONE_COSTS[currentRefineEquip] || {};
    tbody.innerHTML = REFINE_RATES.map(r => {
      const effKeep = (safeMode && r.d > 0) ? (r.k + r.d) : r.k;
      const effDrop = safeMode ? 0 : r.d;
      const baseCost = costMap[r.lv];
      const costHtml = baseCost !== undefined
        ? `${stoneIconHtml}<strong style="color:${currentRefineRes==='dia'?'#38bdf8':'#fde047'};">${formatKoreanNumber(baseCost * mult)}개</strong> <small style="color:#94a3b8;">(${(baseCost * mult).toLocaleString()})</small>`
        : `<span style="color:#64748b; font-size:12px;">데이터 수집 중</span>`;
      return `<tr>
        <td style="font-weight:700;">Lv.${r.lv} ➔ Lv.${r.lv + 1}</td>
        <td style="color:#34d399; font-weight:700;">${(r.s * 100).toFixed(1)}%</td>
        <td style="color:#cbd5e1;">${(effKeep * 100).toFixed(1)}%${safeMode && r.d > 0 ? ` <small style="color:#38bdf8;">(+${(r.d * 100).toFixed(1)}%)</small>` : ''}</td>
        <td style="color:#f43f5e; font-weight:700;">${effDrop > 0 ? (effDrop * 100).toFixed(1) + '%' : (safeMode && r.d > 0 ? '<span style="color:#10b981;">0.0% (하방)</span>' : '-')}</td>
        <td>${costHtml}</td>
      </tr>`;
    }).join('');
  }

  function calculateRefineExpected() {
    renderRefineTable();
    const cur = parseInt(document.getElementById("ref_cur_lv")?.value || '0', 10);
    const tar = parseInt(document.getElementById("ref_tar_lv")?.value || '0', 10);
    const safeMode = document.getElementById("ref_safe_mode")?.checked ?? true;
    const eqKr = currentRefineEquip === 'scythe' ? '영원 대낫' : (currentRefineEquip === 'orb' ? '영원 오브' : '영원 장식');
    const resIconHtml = currentRefineRes === 'stone'
      ? `<img src="images/eternity_stone.png" alt="영원의돌" style="width:24px; height:24px; vertical-align:middle; margin-right:5px; object-fit:contain;" onerror="this.onerror=null; this.src='images/eternity_stone.PNG'; this.onerror=function(){this.style.display='none';};">영원의 돌`
      :`${calcResIcon('res_blue_dia.png', 22)}블루 다이아`;

    document.getElementById("ref_dash_title").innerText = `[${eqKr}] Lv.${cur} ➔ Lv.${tar} 평균 연마 기댓값`;
    const costBox = document.getElementById("ref_expected_cost_box");

    if (tar <= cur) {
      document.getElementById("ref_expected_trials").innerText = "0회";
      document.getElementById("ref_prob_range").innerText = "-";
      costBox.innerHTML = `<span style="color:#94a3b8; font-size:15px;">목표 단계를 현재 단계보다 높게 설정하세요.</span>`;
      return;
    }

    const costMap = REFINE_STONE_COSTS[currentRefineEquip] || {};
    // 기존: const resMult = (currentRefineRes === 'dia' ? 1000 : 1) * (safeMode ? 2 : 1);
    const resMult = (currentRefineRes === 'dia' ? 100 : 1) * (safeMode ? 2 : 1);
    const U = new Array(tar).fill(0), C = new Array(tar).fill(0);
    const missingSteps = [];

    for (let i = 0; i < tar; i++) {
      const s = REFINE_RATES[i] ? REFINE_RATES[i].s : 0.01;
      const d = (safeMode || !REFINE_RATES[i]) ? 0 : REFINE_RATES[i].d;
      const stepCost = costMap[i] !== undefined ? (costMap[i] * resMult) : null;
      if (i === 0 || d === 0) { U[i] = 1.0 / s; C[i] = stepCost !== null ? (stepCost / s) : 0; }
      else { U[i] = (1.0 + d * U[i - 1]) / s; C[i] = stepCost !== null ? ((stepCost + d * C[i - 1]) / s) : 0; }
      if ((i >= cur && stepCost === null) || (!safeMode && i >= 10 && i < cur && stepCost === null && tar > 11)) {
        missingSteps.push(`${i}➔${i + 1}`);
      }
    }

    let expectedTrials = 0, expectedCost = 0;
    for (let i = cur; i < tar; i++) { expectedTrials += U[i]; expectedCost += C[i]; }

    document.getElementById("ref_safe_status").innerText = safeMode ? "ON (재화 2배 소모, 하락 0% 고정)" : "OFF (마르코프 연쇄 연쇄하락 정밀 반영)";
    document.getElementById("ref_safe_status").style.color = safeMode ? "#10b981" : "#ef4444";
    document.getElementById("ref_expected_trials").innerText = Math.round(expectedTrials).toLocaleString() + "회";
    document.getElementById("ref_prob_range").innerText = `${(REFINE_RATES[tar - 1]?.s * 100 || 1).toFixed(1)}% ~ ${(REFINE_RATES[cur]?.s * 100 || 100).toFixed(1)}%`;

    costBox.innerHTML = missingSteps.length > 0
      ? `<div style="background:rgba(15,23,42,0.75); border:1px dashed #64748b; border-radius:10px; padding:10px 14px; display:inline-block;">
          <div style="font-size:15px; color:#f87171; font-weight:800;">${shkIco('lock','is-muted')}데이터 수집 중으로 재화 계산 불가</div>
          <div style="font-size:12px; color:#cbd5e1; font-weight:normal; margin-top:3px;">선택한 구간 내 미확인 단계(<strong>${missingSteps.join(', ')}강</strong>)가 포함되어 있습니다.</div>
        </div>`
      : `<div style="display:flex; align-items:center; justify-content:center; gap:6px; flex-wrap:wrap;">
          <span>예상 소모 ${resIconHtml} :</span>
          <span style="color:#ffffff; font-size:22px;">약 ${formatKoreanNumber(Math.round(expectedCost))}개</span>
          <small style="font-size:14px; color:#cbd5e1;">(${Math.round(expectedCost).toLocaleString()}개)</small>
        </div>`;
  }

  // =========================================================================
  // [SECTION 7] 영원 장비 옵션 변환 계산기
  // =========================================================================
  let currentEquipPart = 'scythe';
  let currentEquipSlot = 'left';
  const GRADE_ORDER = ["SSS", "SS", "S", "A", "B", "C", "D"];

  const EQUIP_COMMON_RATES = {
    "상급": { opt1: { SSS:2600, SS:1300, S:650, A:330, B:200, C:160, D:130, ANY:0 }, opt2: { SSS:2000, SS:1500, S:1000, A:400, B:300, C:240, D:200, ANY:0 }, prob: { SSS:0.005, SS:0.015, S:0.08, A:0.15, B:0.20, C:0.25, D:0.30 } },
    "특급": { opt1: { SSS:6600, SS:3300, S:1650, A:830, B:500, C:400, D:330, ANY:0 }, opt2: { SSS:4000, SS:3000, S:2000, A:800, B:600, C:480, D:400, ANY:0 }, prob: { SSS:0.005, SS:0.015, S:0.08, A:0.15, B:0.20, C:0.25, D:0.30 } },
    "전설": { opt1: { SSS:166000, SS:24900, S:4150, A:2080, B:1250, C:1000, D:830, ANY:0 }, opt2: { SSS:40000, SS:12000, S:4000, A:1600, B:1200, C:960, D:800, ANY:0 }, prob: { SSS:0.003, SS:0.01, S:0.08, A:0.15, B:0.20, C:0.25, D:0.307 } },
    "신화": { opt1: { SSS:1248000, SS:104000, S:10400, A:5200, B:3120, C:2500, D:2080, ANY:0 }, opt2: { SSS:160000, SS:24000, S:8000, A:3200, B:2400, C:1920, D:1600, ANY:0 }, prob: { SSS:0.001, SS:0.007, S:0.08, A:0.15, B:0.20, C:0.25, D:0.312 } }
  };

  const EQUIP_DATA = {
    scythe: { name: "영원 대낫", opt1_title: "1옵션: 영원 대낫 공격력(%)", opt2_title: "2옵션: 영원 대낫 크리티컬 피해(%)", rates: EQUIP_COMMON_RATES },
    orb:    { name: "영원 오브", opt1_title: "1옵션: 영원 오브 공격력(%)", opt2_title: "2옵션: 모든 속성 피해량 증가(%)", rates: EQUIP_COMMON_RATES }
  };

  function selectEquipPart(part) {
    currentEquipPart = part;
    ['scythe', 'orb', 'accessory'].forEach(p => document.getElementById(`equip_card_${p}`)?.classList.toggle('selected', p === part));

    const isAcc = (part === 'accessory');
    document.getElementById('equip_accessory_notice').style.display = isAcc ? 'block' : 'none';
 document.getElementById('equip_active_badge').innerText = isAcc ? "장식 미구현": `${EQUIP_DATA[part].name} 선택됨`;
    document.getElementById('table_current_part_name').innerText = isAcc ? "영원 장식 (미구현)" : EQUIP_DATA[part].name;

    if (isAcc) {
      document.getElementById('equip_calc_body').style.display = 'none';
      document.getElementById('equip_result_dashboard').style.display = 'none';
      document.getElementById('slot_right_notice').style.display = 'none';
      return;
    }

    const isRight = (currentEquipSlot === 'right');
    document.getElementById('equip_calc_body').style.display = isRight ? 'none' : 'block';
    document.getElementById('equip_result_dashboard').style.display = isRight ? 'none' : 'block';
    document.getElementById('slot_right_notice').style.display = isRight ? 'block' : 'none';

    document.getElementById('orb_opt1_title').innerText = EQUIP_DATA[part].opt1_title;
    document.getElementById('orb_opt2_title').innerText = EQUIP_DATA[part].opt2_title;
    calculateOrbExpected();
    renderEquipRateTable();
  }

  function selectEquipSlot(slot) {
    currentEquipSlot = slot;
    if (currentEquipPart === 'accessory') return;
    const isLeft = (slot === 'left');
    document.getElementById('btn_slot_left').style.background = isLeft ? 'var(--accent)' : '#1e293b';
    document.getElementById('btn_slot_left').style.color = isLeft ? '#ffffff' : '#94a3b8';
    document.getElementById('btn_slot_right').style.background = isLeft ? '#1e293b' : 'var(--accent)';
    document.getElementById('btn_slot_right').style.color = isLeft ? '#94a3b8' : '#ffffff';
    document.getElementById('equip_calc_body').style.display = isLeft ? 'block' : 'none';
    document.getElementById('equip_result_dashboard').style.display = isLeft ? 'block' : 'none';
    document.getElementById('slot_right_notice').style.display = isLeft ? 'none' : 'block';
    if (isLeft) calculateOrbExpected();
  }

  function renderEquipRateTable() {
    if (currentEquipPart === 'accessory') return;
    const tier = document.getElementById("equip_table_tier_select")?.value || "신화";
    const data = EQUIP_DATA[currentEquipPart]?.rates[tier];
    const tbody = document.getElementById("equip_rates_tbody");
    if (!tbody || !data) return;

    tbody.innerHTML = GRADE_ORDER.map(g => `<tr>
      <td><span class="grade-badge ${g === 'SSS' || g === 'SS' ? 'grade-mythic' : 'grade-ancient'}">${g}급</span></td>
      <td style="color:#38bdf8; font-weight:700;">+${data.opt1[g].toLocaleString()}%</td>
      <td style="color:#f43f5e; font-weight:700;">+${data.opt2[g].toLocaleString()}%</td>
      <td style="color:#cbd5e1;">${(data.prob[g] * 100).toFixed(g === "SSS" || g === "SS" ? 3 : 1)}%</td>
    </tr>`).join('');
  }

  function getCumulativeProb(probDict, targetGrade) {
    if (targetGrade === "ANY") return 1.0;
    let sum = 0;
    for (const g of GRADE_ORDER) { sum += probDict[g] || 0; if (g === targetGrade) break; }
    return sum;
  }

  function calculateOrbExpected() {
    if (currentEquipPart === 'accessory' || currentEquipSlot === 'right') return;
    const tier = document.getElementById("orb_tier")?.value || "신화";
    const grade1 = document.getElementById("orb_target_grade1")?.value || "S";
    const grade2 = document.getElementById("orb_target_grade2")?.value || "SS";
    const data = EQUIP_DATA[currentEquipPart].rates[tier];

    const pBoth = getCumulativeProb(data.prob, grade1) * getCumulativeProb(data.prob, grade2);
    const tries = pBoth > 0 ? Math.round(1 / pBoth) : 0;
    const essenceCost = tries * 2;
    const val1 = data.opt1[grade1] || 0;
    const val2 = data.opt2[grade2] || 0;
    const multiplier = ((1 + val1 / 100) * (1 + val2 / 100)).toFixed(1);

    document.getElementById("orb_expected_tries").innerText = tries.toLocaleString() + "회";
    document.getElementById("orb_essence_cost_text").innerHTML = `필요 심연정수 기댓값: <strong style="color:#ffffff;">${essenceCost.toLocaleString()}개</strong> <span style="font-size:14.5px; color:#c084fc;">(약 ${formatKoreanNumber(essenceCost)}개)</span>`;
    document.getElementById("orb_combined_prob").innerText = (pBoth * 100).toFixed(4) + "%";
    document.getElementById("orb_val1_detail").innerText = grade1 === "ANY" ? "옵션 미지정 (+0%)" : `+${val1.toLocaleString()}%`;
    document.getElementById("orb_val2_detail").innerText = grade2 === "ANY" ? "옵션 미지정 (+0%)" : `+${val2.toLocaleString()}%`;
    document.getElementById("orb_opt1_badge").innerText = grade1 === "ANY" ? "자유" : grade1 + "급";
    document.getElementById("orb_opt2_badge").innerText = grade2 === "ANY" ? "자유" : grade2 + "급";
    document.getElementById("orb_mult").innerText = `약 ${Number(multiplier).toLocaleString()}배`;
  }

  // =========================================================================
  // [SECTION 8] 가호 & 원혼 어빌리티 계산기
  // =========================================================================
  let currentGahoType = 'star';

  const GAHO_CONFIG = {
 star: { name: "별의 가호", baseCost: 100000, stepCost: 100000, prob: 0.00064, slots: 7 },
 moon: { name: "달의 가호", baseCost: 500000, stepCost: 500000, prob: 0.00064, slots: 7 },
 sun: { name: "해의 가호", baseCost: 700000, stepCost: 700000, prob: 0.00064, slots: 7 },
 shooting_star: { name: "유성의 가호", baseCost: 1000000, stepCost: 1000000, prob: 0.00064, slots: 7 }
  };

  function selectGahoType(type) {
    currentGahoType = type;
    ['star', 'moon', 'sun', 'shooting_star'].forEach(t => document.getElementById(`gaho_btn_${t}`)?.classList.toggle('selected', t === type));
    document.getElementById("gaho_active_badge").innerText = `${GAHO_CONFIG[type].name} 선택됨`;
    calculateGaho();
    triggerAutoSave();
  }

  function calculateGaho() {
    const locked = parseInt(document.getElementById("gaho_locked")?.value || '0', 10);
    const cfg = GAHO_CONFIG[currentGahoType];
    const remain = cfg.slots - locked;
    document.getElementById("gaho_remain_slots").innerText = remain + "칸";

    const pNext = 1 - Math.pow(1 - cfg.prob, remain);
    const nextStepTries = pNext > 0 ? Math.round(1 / pNext) : 0;
    let totalTries = 0, totalDice = 0;
    for (let i = locked; i < cfg.slots; i++) {
      const stepTries = 1 / (1 - Math.pow(1 - cfg.prob, cfg.slots - i));
      totalTries += stepTries;
      totalDice += stepTries * (cfg.baseCost + i * cfg.stepCost);
    }

    const curCost = cfg.baseCost + locked * cfg.stepCost;
    document.getElementById("gaho_cost_per_try").innerText = (curCost / 10000).toFixed(0) + "만 개";
    document.getElementById("gaho_next_step_tries").innerText = nextStepTries.toLocaleString() + "회";
    document.getElementById("gaho_next_step_dice").innerText = `(약 ${formatKoreanNumber(nextStepTries * curCost)}개 소모)`;
    document.getElementById("gaho_total_tries").innerText = Math.round(totalTries).toLocaleString() + "회";
    document.getElementById("gaho_total_dice_formatted").innerHTML = `총 필요 옵션 주사위: <strong style="color:#ffffff;">${formatKoreanNumber(totalDice)}개</strong>`;
    document.getElementById("gaho_total_dice_raw").innerText = `(실제 기댓값 수치: ${Math.round(totalDice).toLocaleString()}개)`;
  }

  function calculateWonhon() {
    const locked = parseInt(document.getElementById("wonhon_locked")?.value || '0', 10);
    const remain = 6 - locked;
    const costPerTry = 300000 + locked * 300000;
    const pBase = 0.00019;

    const nextStepTries = Math.round(1 / (1 - Math.pow(1 - pBase, remain)));
    let totalTries = 0, totalDice = 0;
    for (let i = locked; i < 6; i++) {
      const stepTries = 1 / (1 - Math.pow(1 - pBase, 6 - i));
      totalTries += stepTries;
      totalDice += stepTries * (300000 + i * 300000);
    }

    document.getElementById("wonhon_remain_slots").innerText = remain + "칸";
    document.getElementById("wonhon_cost_per_try").innerText = (costPerTry / 10000).toFixed(0) + "만 개";
    document.getElementById("wonhon_next_step_tries").innerText = nextStepTries.toLocaleString() + "회";
    document.getElementById("wonhon_next_step_dice").innerText = `(약 ${formatKoreanNumber(nextStepTries * costPerTry)}개 소모)`;
    document.getElementById("wonhon_total_tries").innerText = Math.round(totalTries).toLocaleString() + "회";
    document.getElementById("wonhon_total_dice_formatted").innerHTML = `총 필요 옵션 주사위: <strong style="color:#ffffff;">${formatKoreanNumber(totalDice)}개</strong>`;
    document.getElementById("wonhon_total_dice_raw").innerText = `(실제 기댓값 수치: ${Math.round(totalDice).toLocaleString()}개)`;
  }

  // =========================================================================
  // [SECTION 9] 1·2·3차 전직 · 드래곤 · 수호신(돌파/잠재/강화서) 재화 계산기
  // =========================================================================
  let currentGrowthSubTab = 'job1';
  let currentGuardianMode = 'break';

  const JOB1_COST_TABLE = {
    1:1000, 2:1500, 3:2000, 4:2500, 5:3000, 6:3500, 7:4000, 8:4500, 9:5000, 10:5500,
    11:8000, 12:10500, 13:13000, 14:15500, 15:18000, 16:20500, 17:23000, 18:25500, 19:28000, 20:30500,
    21:35000, 22:39500, 23:44000, 24:48500, 25:53000, 26:57500, 27:62000, 28:66500, 29:71000, 30:75500,
    31:80000, 32:90000, 33:100000, 34:110000, 35:120000, 36:130000, 37:140000, 38:150000, 39:160000, 40:170000,
    41:190000, 42:210000, 43:230000, 44:250000, 45:270000, 46:290000, 47:310000, 48:330000, 49:350000, 50:370000,
    51:400000, 52:450000, 53:500000, 54:550000, 55:600000, 56:650000, 57:700000, 58:750000, 59:800000, 60:1000000,
    61:1250000, 62:1500000, 63:1750000, 64:2000000, 65:2250000, 66:2500000, 67:2750000, 68:3000000, 69:3250000, 70:3500000,
    71:4000000, 72:4500000, 73:5000000, 74:5500000, 75:6000000, 76:6500000, 77:7000000, 78:7500000, 79:8000000, 80:8500000,
    81:9000000, 82:9500000, 83:10000000, 84:11000000, 85:12000000, 86:13000000, 87:14000000, 88:15000000, 89:16000000, 90:17000000,
    91:18000000, 92:19000000, 93:20000000, 94:21000000, 95:22000000, 96:23000000, 97:24000000, 98:25000000, 99:26000000, 100:30000000,
    101:32000000, 102:34000000, 103:36000000, 104:38000000, 105:40000000, 106:42000000, 107:44000000, 108:46000000, 109:48000000, 110:50000000
  };

  const JOB2_CONFIRMED_MAX_LV = 123; // Lv.122 -> Lv.123 (780,000) 실측 확인
  const JOB2_COST_TABLE = (() => {
    const tbl = {};
    for (let lv = 1; lv <= 18; lv++)   tbl[lv] = 1000 + lv * 500;           // 1,500 ~ 10,000 (+500)
    for (let lv = 19; lv <= 28; lv++)  tbl[lv] = 10000 + (lv - 18) * 1000;  // 11,000 ~ 20,000 (+1,000)
    for (let lv = 29; lv <= 64; lv++)  tbl[lv] = 20000 + (lv - 28) * 5000;  // 25,000 ~ 200,000 (+5,000)
    for (let lv = 65; lv <= 144; lv++) tbl[lv] = 200000 + (lv - 64) * 10000; // 210,000 ~ 1,000,000 (+10,000 · Lv.122→123 = 78만 실측)
    for (let lv = 145; lv <= 169; lv++) tbl[lv] = 1000000 + (lv - 144) * 20000; // 1,020,000 ~ 1,500,000 (+20,000 추정)
    return tbl;
  })();

  const JOB3_COST_TABLE = {
    1:1000, 2:3000, 3:5000, 4:7000, 5:10000, 6:12000, 7:14000, 8:16000, 9:18000, 10:20000,
    11:22000, 12:24000, 13:26000, 14:28000, 15:30000, 16:40000, 17:42000, 18:44000, 19:46000, 20:48000,
    21:50000, 22:60000, 23:70000, 24:80000, 25:100000, 26:110000, 27:120000, 28:130000, 29:140000, 30:150000,
    31:170000, 32:190000, 33:210000, 34:230000, 35:250000, 36:300000, 37:350000, 38:400000, 39:450000, 40:500000,
    41:600000, 42:700000, 43:800000, 44:900000,
    45:1050000, 46:1200000, 47:1350000, 48:1500000, 49:1650000,
    50:1850000, 51:2050000, 52:2250000, 53:2450000, 54:2650000
  };

  const JOB4_COST_TABLE = {
    0:1000, 1:2000, 2:3000, 3:4000, 4:7000, 5:10000, 6:12000, 7:14000, 8:16000, 9:18000,
    10:20000, 11:22000, 12:24000, 13:26000, 14:28000, 15:30000, 16:40000, 17:44000, 18:48000, 19:52000,
    20:56000, 21:60000, 22:64000, 23:68000, 24:72000, 25:76000, 26:80000, 27:84000, 28:88000, 29:92000,
    30:96000, 31:100000, 32:104000, 33:108000, 34:112000, 35:116000, 36:120000, 37:124000, 38:128000, 39:132000,
    40:136000, 41:140000, 42:144000, 43:148000, 44:152000, 45:156000, 46:160000, 47:164000, 48:168000, 49:172000,
    50:176000, 51:180000, 52:190000, 53:120000, 54:125000, 55:130000, 56:135000, 57:140000, 58:145000, 59:150000,
    60:155000, 61:160000, 62:165000, 63:170000, 64:175000, 65:180000, 66:185000, 67:190000, 68:195000, 69:200000,
    70:210000, 71:220000, 72:230000, 73:240000, 74:250000, 75:260000, 76:270000, 77:280000, 78:290000, 79:300000,
    80:320000, 81:340000, 82:360000, 83:380000, 84:400000
  };

  const DRAGON_COST_TABLE = {
    1:500, 2:500, 3:500, 4:500, 5:1000, 6:1000, 7:1000, 8:1000, 9:1000,
    10:2000, 11:2000, 12:2000, 13:2000, 14:2000, 15:3000, 16:3000, 17:3000, 18:3000, 19:3000,
    20:4000, 21:4000, 22:4000, 23:4000, 24:4000, 25:5000, 26:5000, 27:5000, 28:5000, 29:5000,
    30:7000, 31:7000, 32:7000, 33:7000, 34:7000, 35:9000, 36:9000, 37:9000, 38:9000, 39:9000,
    40:12000, 41:12000, 42:12000, 43:12000, 44:12000, 45:17000, 46:17000, 47:17000, 48:17000, 49:17000,
    50:27000, 51:27000, 52:27000, 53:27000, 54:27000, 55:47000, 56:47000, 57:47000, 58:47000, 59:47000,
    60:77000, 61:77000, 62:77000, 63:77000, 64:77000,
    65:117000, 66:117000, 67:117000, 68:117000, 69:117000,
    70:140000, 71:140000, 72:140000, 73:140000, 74:140000, 75:140000, 76:140000, 77:140000, 78:140000, 79:140000,
    80:170000, 81:170000, 82:170000, 83:170000, 84:170000, 85:170000, 86:170000, 87:170000, 88:170000, 89:170000,
    90:220000, 91:220000, 92:220000, 93:220000, 94:220000, 95:220000, 96:220000, 97:220000, 98:220000, 99:220000
  };
  const DRAGON_PROMO_COSTS = { 20: 15000, 40: 60000, 60: 235000, 80: 850000, 100: 1100000 };

  const GUARDIAN_BREAK_TABLE = [
    { from:0, to:1, needUnits:2, unitTokenCost:5000,  totalToken:10000,  cumToken:10000 },
    { from:1, to:2, needUnits:2, unitTokenCost:6000,  totalToken:12000,  cumToken:22000 },
    { from:2, to:3, needUnits:3, unitTokenCost:6500,  totalToken:19500,  cumToken:41500 },
    { from:3, to:4, needUnits:3, unitTokenCost:7000,  totalToken:21000,  cumToken:62500 },
    { from:4, to:5, needUnits:4, unitTokenCost:8000,  totalToken:32000,  cumToken:94500 },
    { from:5, to:6, needUnits:4, unitTokenCost:9000,  totalToken:36000,  cumToken:130500 },
    { from:6, to:7, needUnits:5, unitTokenCost:10000, totalToken:50000,  cumToken:180500 },
    { from:7, to:8, needUnits:5, unitTokenCost:15000, totalToken:75000,  cumToken:255500 },
    { from:8, to:9, needUnits:6, unitTokenCost:20000, totalToken:120000, cumToken:375500 },
    { from:9, to:10, needUnits:6, unitTokenCost:25000, totalToken:150000, cumToken:525500 }
  ];

  const GUARDIAN_POTENTIAL_TABLE = [
    { startLv:0,  endLv:5,   stepStones:1800,  cumStones:1800,   stepTokens:4500,  cumTokens:4500,   atkPct:8,    ampPct:100,  mult:2.16 },
    { startLv:5,  endLv:10,  stepStones:3600,  cumStones:5400,   stepTokens:9000,  cumTokens:13500,  atkPct:24,   ampPct:130,  mult:2.852 },
    { startLv:10, endLv:15,  stepStones:5400,  cumStones:10800,  stepTokens:13500, cumTokens:27000,  atkPct:48,   ampPct:170,  mult:3.996 },
    { startLv:15, endLv:20,  stepStones:7200,  cumStones:18000,  stepTokens:18000, cumTokens:45000,  atkPct:80,   ampPct:220,  mult:5.76 },
    { startLv:20, endLv:25,  stepStones:9000,  cumStones:27000,  stepTokens:22500, cumTokens:67500,  atkPct:120,  ampPct:280,  mult:8.36 },
    { startLv:25, endLv:30,  stepStones:10800, cumStones:37800,  stepTokens:27000, cumTokens:94500,  atkPct:168,  ampPct:350,  mult:12.06 },
    { startLv:30, endLv:35,  stepStones:12600, cumStones:50400,  stepTokens:31500, cumTokens:126000, atkPct:224,  ampPct:440,  mult:17.496 },
    { startLv:35, endLv:40,  stepStones:14400, cumStones:64800,  stepTokens:36000, cumTokens:162000, atkPct:288,  ampPct:550,  mult:25.22 },
    { startLv:40, endLv:45,  stepStones:16200, cumStones:81000,  stepTokens:40500, cumTokens:202500, atkPct:360,  ampPct:690,  mult:36.34 },
    { startLv:45, endLv:50,  stepStones:18000, cumStones:99000,  stepTokens:45000, cumTokens:247500, atkPct:440,  ampPct:870,  mult:52.38 },
    { startLv:50, endLv:55,  stepStones:19800, cumStones:118800, stepTokens:49500, cumTokens:297000, atkPct:484,  ampPct:1090, mult:69.496 },
    { startLv:55, endLv:60,  stepStones:21600, cumStones:140400, stepTokens:54000, cumTokens:351000, atkPct:532,  ampPct:1370, mult:92.904 },
    { startLv:60, endLv:65,  stepStones:23400, cumStones:163800, stepTokens:58500, cumTokens:409500, atkPct:584,  ampPct:1720, mult:124.488 },
    { startLv:65, endLv:70,  stepStones:25200, cumStones:189000, stepTokens:63000, cumTokens:472500, atkPct:640,  ampPct:2150, mult:166.5 },
    { startLv:70, endLv:75,  stepStones:27000, cumStones:216000, stepTokens:67500, cumTokens:540000, atkPct:700,  ampPct:2690, mult:223.2 },
    { startLv:75, endLv:80,  stepStones:28800, cumStones:244800, stepTokens:72000, cumTokens:612000, atkPct:764,  ampPct:3370, mult:299.808 },
    { startLv:80, endLv:85,  stepStones:30600, cumStones:275400, stepTokens:76500, cumTokens:688500, atkPct:832,  ampPct:4220, mult:402.624 },
    { startLv:85, endLv:90,  stepStones:32400, cumStones:307800, stepTokens:81000, cumTokens:769500, atkPct:904,  ampPct:5280, mult:540.152 },
    { startLv:90, endLv:95,  stepStones:34200, cumStones:342000, stepTokens:85500, cumTokens:855000, atkPct:980,  ampPct:6600, mult:723.6 },
    { startLv:95, endLv:100, stepStones:36000, cumStones:378000, stepTokens:90000, cumTokens:945000, atkPct:1060, ampPct:8250, mult:968.6 }
  ];

  const GUARDIAN_SCROLL_COST_TABLE = (() => {
    const tbl = {};
    [
      { min:1, max:19, cost:100 }, { min:20, max:29, cost:200 }, { min:30, max:39, cost:400 },
      { min:40, max:49, cost:700 }, { min:50, max:59, cost:1100 }, { min:60, max:69, cost:1600 },
      { min:70, max:79, cost:2300 }, { min:80, max:89, cost:3200 }, { min:90, max:99, cost:4500 },
      { min:100, max:109, cost:6500 }, { min:110, max:119, cost:9500 }
    ].forEach(b => { for (let lv = b.min; lv <= b.max; lv++) tbl[lv] = b.cost; });
    return tbl;
  })();

  function initGrowthCalcSelects() {
    const brkCur = document.getElementById('grd_brk_cur'), brkTar = document.getElementById('grd_brk_tar');
    if (brkCur && brkTar) {
      let cH = '', tH = '';
      for (let i = 0; i <= 10; i++) {
        cH += `<option value="${i}" ${i === 0 ? 'selected' : ''}>${i}돌파 (최대 Lv.${20 + i * 10})</option>`;
        if (i >= 1) tH += `<option value="${i}" ${i === 10 ? 'selected' : ''}>${i}돌파 (최대 Lv.${20 + i * 10})</option>`;
      }
      brkCur.innerHTML = cH; brkTar.innerHTML = tH;
    }

    const potCur = document.getElementById('grd_pot_cur'), potTar = document.getElementById('grd_pot_tar');
    if (potCur && potTar) {
      let cH = '', tH = '';
      for (let lv = 0; lv <= 100; lv += 5) {
        cH += `<option value="${lv}" ${lv === 0 ? 'selected' : ''}>잠재 Lv.${lv}</option>`;
        if (lv >= 5)  tH += `<option value="${lv}" ${lv === 100 ? 'selected' : ''}>잠재 Lv.${lv}</option>`;
      }
      potCur.innerHTML = cH; potTar.innerHTML = tH;
    }

    renderGrowthReferenceTables();
    renderGuardianReferenceTable();
  }

  function onGrowthLevelTyped(id, minV, maxV) {
    const inp = document.getElementById(id);
    if (!inp || inp.value === '') return;
    const lv = parseInt(inp.value, 10);
    if (isNaN(lv)) return;

    if (id === 'jc1_cur_lv') {
      if (document.getElementById('minv_job1_lv')) document.getElementById('minv_job1_lv').value = lv;
      const rcJobLv = document.getElementById('rc_job_lv');
      if (rcJobLv) rcJobLv.value = lv >= 80 ? '80' : (lv >= 60 ? '60' : '0');
      currentTrait1stLv = lv;
      syncSoulConnectJobLv();
      calculateBestRuneLoadout();
    } else if (id === 'jc2_cur_lv') {
      if (document.getElementById('minv_job2_lv')) document.getElementById('minv_job2_lv').value = lv;
      currentTrait2ndLv = lv;
      syncSoulConnectJobLv();
    } else if (id === 'jc3_cur_lv') {
      if (document.getElementById('minv_job3_lv')) document.getElementById('minv_job3_lv').value = lv;
      currentTrait3rdLv = lv;
      syncSoulConnectJobLv();
    } else if (id === 'jc4_cur_lv') {
      const prevLv4 = currentTrait4thLv;
      if (document.getElementById('minv_job4_lv')) document.getElementById('minv_job4_lv').value = lv;
      currentTrait4thLv = lv;
      syncSoulConnectJobLv();
      if (typeof handleTrait4thCrossAlerts === 'function') handleTrait4thCrossAlerts(prevLv4, lv);
    } else if (id === 'drg_cur_lv') {
      if (document.getElementById('minv_drg_lv')) document.getElementById('minv_drg_lv').value = lv;
    }
    calculateAllGrowthCalcs();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  function renderGrowthReferenceTables() {
    const buildTable = (costTable, maxLv, unitName, promoMap = null, startLv = 1) => {
      let rows = '', cum = 0;
      for (let lv = startLv; lv <= maxLv; lv++) {
        const cost = costTable[lv] || 0;
        cum += cost;
        const promoNote = (promoMap && promoMap[lv]) ? ` <span style="color:#fde047; font-size:11px; font-weight:800;">(+Lv.${lv} 승급: ${promoMap[lv].toLocaleString()})</span>` : '';
        rows += `<tr><td style="font-weight:700;">Lv.${lv} ➔ Lv.${lv + 1}</td><td style="color:#38bdf8; font-weight:800;">${cost.toLocaleString()}개${promoNote}</td><td style="color:#cbd5e1;">${formatKoreanNumber(cum)}개 <small style="color:#64748b;">(${cum.toLocaleString()})</small></td></tr>`;
      }
      return `<table class="custom-table" style="font-size:13px;"><thead><tr><th>레벨 구간</th><th>필요 ${unitName}</th><th>Lv.${startLv}부터 누적 합계</th></tr></thead><tbody>${rows}</tbody></table>`;
    };
    document.getElementById('jc1_table_container').innerHTML = buildTable(JOB1_COST_TABLE, 110, '시련의 정수')
      .replace('</tbody>', '<tr><td style="font-weight:700; color:#94a3b8;">Lv.111 ➔ Lv.112+</td><td style="color:#f87171; font-weight:800;">데이터 없음</td><td style="color:#64748b;">-</td></tr></tbody>');
    let jc2Rows = '', jc2Cum = 0;
    for (let lv = 1; lv <= 169; lv++) {
      const cost = JOB2_COST_TABLE[lv] || 0;
      jc2Cum += cost;
      const isEst = lv >= JOB2_CONFIRMED_MAX_LV;
      const estTag = isEst ? ` <span class="mini-tag" style="background:#b45309; color:#fef08a; font-size:9.5px; padding:1px 5px;">예상치</span>` : '';
      jc2Rows += `<tr style="${isEst ? 'background:rgba(245,158,11,0.06);' : ''}"><td style="font-weight:700;">Lv.${lv} ➔ Lv.${lv + 1}${estTag}</td><td style="color:${isEst ? '#fde047' : '#38bdf8'}; font-weight:800;">${cost.toLocaleString()}개</td><td style="color:#cbd5e1;">${formatKoreanNumber(jc2Cum)}개 <small style="color:#64748b;">(${jc2Cum.toLocaleString()})</small></td></tr>`;
    }
    document.getElementById('jc2_table_container').innerHTML = `<table class="custom-table" style="font-size:13px;"><thead><tr><th>레벨 구간</th><th>필요 극한의 정수</th><th>Lv.1부터 누적 합계</th></tr></thead><tbody>${jc2Rows}</tbody></table>`;
    document.getElementById('jc3_table_container').innerHTML = buildTable(JOB3_COST_TABLE, 54, '절망의 정수');
    const jc4Tbl = document.getElementById('jc4_table_container');
    if (jc4Tbl) jc4Tbl.innerHTML = buildTable(JOB4_COST_TABLE, 84, '종언의 정수', null, 0);
    document.getElementById('drg_table_container').innerHTML = buildTable(DRAGON_COST_TABLE, 99, '드래곤의 영혼', DRAGON_PROMO_COSTS)
      .replace('</tbody>', `<tr><td style="font-weight:700; color:#fde047;">Lv.100 승급 (5단계)</td><td style="color:#fde047; font-weight:800;">1,100,000개</td><td style="color:#6ee7b7;">Lv.80~100 합계 500만개 (전체 920.2만)</td></tr></tbody>`);
  }

  function calculateSingleJobGrowth(prefix, costTable, essName, towerName, treasName, colorHex, hasTreasureDungeon = true) {
    const curLv = parseInt(document.getElementById(`${prefix}_cur_lv`)?.value ?? '1', 10);
    const tarLv = parseInt(document.getElementById(`${prefix}_tar_lv`)?.value ?? '2', 10);
    const holdEss = Math.max(0, parseInt(document.getElementById(`${prefix}_hold_ess`)?.value || '0', 10) || 0);
    const towerRew = Math.max(1, parseInt(document.getElementById(`${prefix}_tower_reward`)?.value || '1', 10) || 1);
    const treasRew = hasTreasureDungeon ? Math.max(1, parseInt(document.getElementById(`${prefix}_treas_reward`)?.value || '1', 10) || 1) : 1;
    const resBox = document.getElementById(`${prefix}_result_box`);
    if (!resBox) return;

    if (tarLv <= curLv) {
      resBox.innerHTML = `<div class="result-dashboard"><div class="res-label">목표 레벨을 현재 레벨보다 높게 설정해주세요.</div><div class="res-value" style="font-size:24px; color:#94a3b8;">Lv.${curLv} ➔ Lv.${tarLv}</div></div>`;
      return;
    }

    let totalNeed = 0, hasMissingData = false;
    for (let lv = curLv; lv < tarLv; lv++) {
      if (costTable[lv] === undefined) { hasMissingData = true; break; }
      totalNeed += costTable[lv];
    }
    if (hasMissingData) {
      resBox.innerHTML = `<div class="result-dashboard" style="border-color:#ef4444;"><div class="res-label" style="color:#fca5a5;">[Lv.${curLv} ➔ Lv.${tarLv}] 미확인 구간 포함</div><div class="res-value" style="font-size:24px; color:#f87171;">데이터 없음</div><div style="font-size:13px; color:#cbd5e1;">현재 공식 데이터가 확인된 최대 구간을 초과했습니다. 목표 레벨을 낮춰서 계산해 주세요.</div></div>`;
      return;
    }
    const netNeed = Math.max(0, totalNeed - holdEss);
    const towerKeys = Math.ceil(netNeed / towerRew);
    const treasKeys = Math.ceil(netNeed / treasRew);

    const essIcon = prefix === 'jc1' ? calcResIcon('res_ess_job1.png', 24) : (prefix === 'jc2' ? calcResIcon('res_ess_job2.png', 24) : '');
    const towerIcon = prefix === 'jc4' ? calcResIcon('res_key_job4.png', 18) : '';
    const treasIcon = prefix === 'jc1' ? calcResIcon('res_key_treasure1.png', 18) : (prefix === 'jc2' ? calcResIcon('res_key_treasure2.png', 18) : '');

   const simHtml = hasTreasureDungeon
      ? buildDualKeySimulatorHtml(prefix, netNeed, towerName, '개', towerRew, colorHex, treasName, '개', treasRew, '#fde047')
      : '';
    const keyCardsHtml = hasTreasureDungeon
      ? `<div class="grid-2" style="margin-top:14px; text-align:center;">
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid ${colorHex}; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#cbd5e1; font-weight:800;">${towerIcon}[${towerName}] 열쇠로만 파밍 시</div><div style="font-size:26px; font-weight:900; color:${colorHex}; margin:6px 0;">${towerKeys.toLocaleString()}개</div><div style="font-size:12px; color:#94a3b8;">(1회당 ${towerRew.toLocaleString()}개 획득 기준)</div></div>
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#fde68a; font-weight:800;">${treasIcon}[${treasName}] 열쇠로만 파밍 시</div><div style="font-size:26px; font-weight:900; color:#fde047; margin:6px 0;">${treasKeys.toLocaleString()}개</div><div style="font-size:12px; color:#94a3b8;">(1회당 ${treasRew.toLocaleString()}개 획득 기준)</div></div>
        </div>${simHtml}`
      : `<div style="margin-top:14px; background:rgba(15,23,42,0.85); border:1.5px solid ${colorHex}; border-radius:12px; padding:16px; text-align:center;">
          <div style="font-size:13.5px; color:${colorHex}; font-weight:800;">${towerIcon}[${towerName}] 필요 열쇠 수 (단독 수급처)</div>
          <div style="font-size:28px; font-weight:900; color:${colorHex}; margin:6px 0;">${towerKeys.toLocaleString()}개</div>
          <div style="font-size:12px; color:#94a3b8;">(${towerName} 소탕 1회당 ${towerRew.toLocaleString()}개 획득 기준)</div>
        </div>`;

      const estWarnHtml = (prefix === 'jc2' && tarLv > JOB2_CONFIRMED_MAX_LV)
      ? `<div style="background:rgba(245,158,11,0.16); border:1.5px solid #f59e0b; border-radius:10px; padding:9px 12px; margin-bottom:12px; font-size:12px; color:#fef08a; line-height:1.55; text-align:left;">
          ${shkIco('warn','is-warn')}<strong>[Lv.${JOB2_CONFIRMED_MAX_LV} 초과 예상치 주의]</strong> Lv.123(78만)까지만 인게임 실측 확인되었으며, Lv.124~170은 패턴 분석 추정치(100만까지 +1만, Lv.145+ 100만 돌파 후 +2만 · 실제 패치에 따라 +1만 유지 또는 +5만 변동 가능)입니다.
        </div>`
      : '';

    resBox.innerHTML = `<div class="result-dashboard">
      ${estWarnHtml}
      <div class="res-label">[Lv.${curLv} ➔ Lv.${tarLv}] 목표 달성까지 부족한 ${essName}</div>
        <div class="res-value" style="color:${colorHex};">${essIcon}${formatKoreanNumber(netNeed)}개 <small style="font-size:16px; color:#cbd5e1;">(${netNeed.toLocaleString()}개)</small></div>
        <div style="font-size:13.5px; color:#94a3b8; margin-bottom:10px;">구간 총 필요량: <strong style="color:#ffffff;">${totalNeed.toLocaleString()}개</strong> (${formatKoreanNumber(totalNeed)}) | 현재 보유: <strong style="color:#34d399;">${holdEss.toLocaleString()}개</strong></div>
        ${keyCardsHtml}
      </div>`;

    
  }

  function calculateDragonGrowth() {
    const curLv = parseInt(document.getElementById('drg_cur_lv')?.value || '1', 10);
    const tarLv = parseInt(document.getElementById('drg_tar_lv')?.value || '2', 10);
    const holdSoul = Math.max(0, parseInt(document.getElementById('drg_hold_soul')?.value || '0', 10) || 0);
    const keyRew = Math.max(1, parseInt(document.getElementById('drg_key_reward')?.value || '2500', 10) || 2500);
    const incPromo = document.getElementById('drg_inc_promo')?.checked ?? true;
    const alreadyPromotedCur = document.getElementById('drg_already_promoted_cur')?.checked ?? false;
    const resBox = document.getElementById('drg_result_box');
    if (!resBox) return;

    if (tarLv <= curLv) {
      resBox.innerHTML = `<div class="result-dashboard"><div class="res-label">목표 레벨을 현재 레벨보다 높게 설정해주세요.</div><div class="res-value" style="font-size:24px; color:#94a3b8;">Lv.${curLv} ➔ Lv.${tarLv}</div></div>`;
      return;
    }

    let levelUpCost = 0, promoCost = 0;
    for (let lv = curLv; lv < tarLv; lv++) levelUpCost += (DRAGON_COST_TABLE[lv] || 0);
    const includedPromos = [];
    if (incPromo) {
      [20, 40, 60, 80, 100].forEach(pLv => {
        if ((pLv > curLv && pLv <= tarLv) || (pLv === curLv && !alreadyPromotedCur)) {
          promoCost += DRAGON_PROMO_COSTS[pLv];
          includedPromos.push(`Lv.${pLv}(${formatKoreanNumber(DRAGON_PROMO_COSTS[pLv])})`);
        }
      });
    }

    const netNeed = Math.max(0, (levelUpCost + promoCost) - holdSoul);
    const treas3Rew = Math.max(1, parseInt(document.getElementById('drg_treas3_reward')?.value || '15000', 10) || 15000);
    const needKeys = Math.ceil(netNeed / keyRew);
    const needTreas3Keys = Math.ceil(netNeed / treas3Rew);
    const drgSimHtml = buildDualKeySimulatorHtml('drg', netNeed, '드래곤 던전', '개', keyRew, '#34d399', '보물던전 3', '개', treas3Rew, '#38bdf8');
    resBox.innerHTML = `<div class="result-dashboard">
      <div class="res-label">[Lv.${curLv} ➔ Lv.${tarLv}] 목표 달성까지 부족한 드래곤의 영혼</div>
      <div class="res-value" style="color:#fde047;">${formatKoreanNumber(netNeed)}개 <small style="font-size:16px; color:#cbd5e1;">(${netNeed.toLocaleString()}개)</small></div>
      <div class="grid-2" style="margin:12px 0 14px 0; text-align:center;">
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #10b981; border-radius:12px; padding:12px;"><div style="font-size:12.5px; color:#a7f3d0; font-weight:800;">[드래곤 던전] 열쇠 필요량</div><div style="font-size:24px; font-weight:900; color:#34d399; margin:4px 0;">${needKeys.toLocaleString()}개</div><div style="font-size:11.5px; color:#94a3b8;">(1회당 ${keyRew.toLocaleString()}개 기준)</div></div>
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #38bdf8; border-radius:12px; padding:12px;"><div style="font-size:12.5px; color:#bae6fd; font-weight:800;">[보물던전 3] 열쇠 필요량</div><div style="font-size:24px; font-weight:900; color:#38bdf8; margin:4px 0;">${needTreas3Keys.toLocaleString()}개</div><div style="font-size:11.5px; color:#94a3b8;">(1회당 ${treas3Rew.toLocaleString()}개 기준)</div></div>
      </div>
      ${drgSimHtml}
      <div class="res-sub" style="font-size:13px; margin-top:12px;">
        <span>순수 레벨업 소모: <strong>${levelUpCost.toLocaleString()}개</strong></span><span>|</span>
        <span>구간 승급 소모: <strong style="color:#fb923c;">${promoCost.toLocaleString()}개</strong> ${includedPromos.length > 0 ? `<small>(${includedPromos.join(', ')})</small>` : '<small>(해당 없음)</small>'}</span>
      </div>
    </div>`;
  }

  function switchGuardianMode(mode, skipSave = false) {
    currentGuardianMode = mode;
    ['break', 'potential', 'scroll'].forEach(m => {
      document.getElementById(`grd_radio_${m}`)?.classList.toggle('selected', m === mode);
      const viewEl = document.getElementById(`grd_mode_${m}_view`);
      if (viewEl) viewEl.style.display = (m === mode) ? 'block' : 'none';
    });
    const dLabel = document.getElementById('grd_dungeon_input_label');
    const tLabel = document.getElementById('grd_treas2_input_label');
 if (dLabel) dLabel.innerHTML = mode === 'scroll'? '수호신의 던전 1회(소탕권 1개)당 획득 강화서': '수호신의 던전 1회(소탕권 1개)당 획득 수호신의 증표';
    if (tLabel) tLabel.innerHTML = mode === 'scroll'
      ? `${calcResIcon('res_key_treasure2.png', 17)}보물던전 2 1회(열쇠 1개)당 획득 강화서`
      : `${calcResIcon('res_key_treasure2.png', 17)}보물던전 2 1회(열쇠 1개)당 획득 수호신의 증표`;
    renderGuardianReferenceTable();
    calculateGuardianAll();
    if (!skipSave) triggerAutoSave();
  }

  function calculateGuardianAll() {
    const resBox = document.getElementById('grd_result_box');
    if (!resBox) return;
    const dungeonRew = Math.max(1, parseInt(document.getElementById('grd_dungeon_reward')?.value || '3000', 10) || 3000);
    const treas2Rew  = Math.max(1, parseInt(document.getElementById('grd_treas2_reward')?.value || '5000', 10) || 5000);

    if (currentGuardianMode === 'break') {
      const curBrk = parseInt(document.getElementById('grd_brk_cur')?.value || '0', 10);
      const tarBrk = parseInt(document.getElementById('grd_brk_tar')?.value || '10', 10);
      const holdToken = Math.max(0, parseInt(document.getElementById('grd_brk_hold_token')?.value || '0', 10) || 0);
      if (tarBrk <= curBrk) { resBox.innerHTML = `<div class="result-dashboard"><div class="res-label">목표 돌파 단계를 현재 돌파보다 높게 설정하세요.</div></div>`; return; }

      let needUnitsSum = 0, needTokenSum = 0;
      GUARDIAN_BREAK_TABLE.forEach(r => { if (r.from >= curBrk && r.to <= tarBrk) { needUnitsSum += r.needUnits; needTokenSum += r.totalToken; } });
      const netToken = Math.max(0, needTokenSum - holdToken);
      const simBrk = buildDualKeySimulatorHtml('grd_brk', netToken, '수호신의 던전', '장', dungeonRew, '#34d399', '보물던전 2', '개', treas2Rew, '#fde047');
      resBox.innerHTML = `<div class="result-dashboard green">
        <div class="res-label">수호신 [${curBrk}돌파 ➔ ${tarBrk}돌파] 필요 수호신 <strong style="color:#fde047;">총 ${needUnitsSum}개</strong> 구매 비용</div>
        <div class="res-value" style="color:#34d399;">${calcResIcon('res_guardian_token.png', 28)}${formatKoreanNumber(netToken)} <small style="font-size:16px; color:#cbd5e1;">(${netToken.toLocaleString()}개)</small></div>
        <div style="font-size:13.5px; color:#d1fae5; margin-bottom:12px;">구간 총 필요 증표: <strong>${needTokenSum.toLocaleString()}개</strong> | 현재 보유 증표: <strong>${holdToken.toLocaleString()}개</strong></div>
        <div class="grid-2" style="text-align:center;">
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #10b981; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#a7f3d0; font-weight:800;">[수호신의 던전] 소탕권 필요량</div><div style="font-size:26px; font-weight:900; color:#34d399; margin:6px 0;">${Math.ceil(netToken / dungeonRew).toLocaleString()}장</div><div style="font-size:12px; color:#94a3b8;">(소탕권 1장당 ${dungeonRew.toLocaleString()} 증표)</div></div>
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#fde68a; font-weight:800;">${calcResIcon('res_key_treasure2.png', 17)}[보물던전 2] 열쇠 필요량</div><div style="font-size:26px; font-weight:900; color:#fde047; margin:6px 0;">${Math.ceil(netToken / treas2Rew).toLocaleString()}개</div><div style="font-size:12px; color:#94a3b8;">(열쇠 1개당 ${treas2Rew.toLocaleString()} 증표)</div></div>
        </div>
        ${simBrk}
      </div>`;
    } else if (currentGuardianMode === 'potential') {
      const curLv = parseInt(document.getElementById('grd_pot_cur')?.value || '0', 10);
      const tarLv = parseInt(document.getElementById('grd_pot_tar')?.value || '100', 10);
      const holdStone = Math.max(0, parseInt(document.getElementById('grd_pot_hold_stone')?.value || '0', 10) || 0);
      const holdToken = Math.max(0, parseInt(document.getElementById('grd_pot_hold_token')?.value || '0', 10) || 0);
      if (tarLv <= curLv) { resBox.innerHTML = `<div class="result-dashboard"><div class="res-label">목표 잠재능력 레벨을 현재 레벨보다 높게 설정하세요.</div></div>`; return; }

      let needStones = 0, tarRow = null;
      GUARDIAN_POTENTIAL_TABLE.forEach(r => { if (r.startLv >= curLv && r.endLv <= tarLv) needStones += r.stepStones; if (r.endLv === tarLv) tarRow = r; });
      const netStones = Math.max(0, needStones - holdStone);
      // 상점 고정 교환 단위: 25,000 증표 -> 10,000 잠재 강화석 (올림 필수)
      const packsToBuy = Math.ceil(netStones / 10000);
      const packTokensTotal = packsToBuy * 25000;
      const surplusStones = (packsToBuy * 10000) - netStones;
      const netTokensAfterHold = Math.max(0, packTokensTotal - holdToken);

      const simPot = buildDualKeySimulatorHtml('grd_pot', netTokensAfterHold, '수호신의 던전', '장', dungeonRew, '#34d399', '보물던전 2', '개', treas2Rew, '#fde047');
      resBox.innerHTML = `<div class="result-dashboard">
        <div class="res-label">수호신 잠재능력 [Lv.${curLv} ➔ Lv.${tarLv}] (25,000 증표 ➔ 1만 강화석 고정 교환)</div>
        <div class="res-value" style="color:#fde047;">${calcResIcon('res_guardian_pot.png', 28)}잠재 강화석 ${netStones.toLocaleString()}개</div>
        <div style="font-size:13px; color:#94a3b8; margin-bottom:8px;">
          구간 총 필요: <strong style="color:#ffffff;">${needStones.toLocaleString()}개</strong> |
          보유 강화석: <strong style="color:#fde047;">${holdStone.toLocaleString()}개</strong> |
          보유 증표: <strong style="color:#34d399;">${holdToken.toLocaleString()}개</strong>
        </div>
        <div style="font-size:15.5px; font-weight:900; color:#34d399; margin-bottom:10px;">
          ${calcResIcon('res_guardian_token.png', 20)}추가 필요 증표 <span style="color:#ffffff; font-size:20px;">${netTokensAfterHold.toLocaleString()}개</span>
          <small style="color:#a7f3d0;">(고정 교환 ${packsToBuy}회 = ${packTokensTotal.toLocaleString()} 증표${surplusStones > 0 ? ` · 교환 후 강화석 +${surplusStones.toLocaleString()}개 남음` : ''})</small>
        </div>
        ${tarRow ? `<div style="font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">Lv.${tarLv} 달성 시 총 효과: 공격력 <strong style="color:#38bdf8;">+${tarRow.atkPct}%</strong> · 공증 <strong style="color:#f472b6;">+${tarRow.ampPct.toLocaleString()}%</strong> (최종 <strong style="color:#fde047;">${tarRow.mult}배</strong>)</div>` : ''}
        <div class="grid-2" style="text-align:center;">
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #10b981; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#a7f3d0; font-weight:800;">[수호신의 던전] 소탕권 필요량</div><div style="font-size:26px; font-weight:900; color:#34d399; margin:6px 0;">${Math.ceil(netTokensAfterHold / dungeonRew).toLocaleString()}장</div><div style="font-size:11.5px; color:#94a3b8;">(1회당 ${dungeonRew.toLocaleString()} 증표 기준)</div></div>
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#fde68a; font-weight:800;">${calcResIcon('res_key_treasure2.png', 17)}[보물던전 2] 열쇠 필요량</div><div style="font-size:26px; font-weight:900; color:#fde047; margin:6px 0;">${Math.ceil(netTokensAfterHold / treas2Rew).toLocaleString()}개</div><div style="font-size:11.5px; color:#94a3b8;">(1회당 ${treas2Rew.toLocaleString()} 증표 기준)</div></div>
        </div>
        ${simPot}
      </div>`;
    } else {
      const curLv = parseInt(document.getElementById('grd_scr_cur')?.value || '1', 10);
      const tarLv = parseInt(document.getElementById('grd_scr_tar')?.value || '120', 10);
      const holdScr = Math.max(0, parseInt(document.getElementById('grd_scr_hold')?.value || '0', 10) || 0);
      const customPerLv = Math.max(0, parseInt(document.getElementById('grd_scr_custom_per_lv')?.value || '0', 10) || 0);
      if (tarLv <= curLv) { resBox.innerHTML = `<div class="result-dashboard"><div class="res-label">목표 수호신 레벨을 현재 레벨보다 높게 설정하세요.</div></div>`; return; }

      let totalScrolls = 0;
      for (let lv = curLv; lv < tarLv; lv++) totalScrolls += (customPerLv > 0 ? customPerLv : (GUARDIAN_SCROLL_COST_TABLE[lv] || 1000));
      const netScrolls = Math.max(0, totalScrolls - holdScr);
      const reqBrk = Math.max(0, Math.ceil((tarLv - 20) / 10));
      const simScr = buildDualKeySimulatorHtml('grd_scr', netScrolls, '수호신의 던전', '장', dungeonRew, '#38bdf8', '보물던전 2', '개', treas2Rew, '#fde047');
      resBox.innerHTML = `<div class="result-dashboard">
        <div class="res-label">수호신 레벨업 [Lv.${curLv} ➔ Lv.${tarLv}] 부족한 수호신 강화서 (최소 <strong style="color:#fde047;">${reqBrk}돌파</strong> 필요)</div>
        <div class="res-value" style="color:#38bdf8;">${formatKoreanNumber(netScrolls)}개 <small style="font-size:16px; color:#cbd5e1;">(${netScrolls.toLocaleString()}개)</small></div>
        <div style="font-size:13.5px; color:#94a3b8; margin-bottom:12px;">구간 총 필요 강화서: <strong style="color:#ffffff;">${totalScrolls.toLocaleString()}개</strong> | 현재 보유: <strong style="color:#34d399;">${holdScr.toLocaleString()}개</strong></div>
        <div class="grid-2" style="text-align:center;">
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #38bdf8; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#7dd3fc; font-weight:800;">[수호신의 던전] 소탕권 필요량</div><div style="font-size:26px; font-weight:900; color:#38bdf8; margin:6px 0;">${Math.ceil(netScrolls / dungeonRew).toLocaleString()}장</div></div>
          <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#fde68a; font-weight:800;">${calcResIcon('res_key_treasure2.png', 17)}[보물던전 2] 열쇠 필요량</div><div style="font-size:26px; font-weight:900; color:#fde047; margin:6px 0;">${Math.ceil(netScrolls / treas2Rew).toLocaleString()}개</div></div>
        </div>
        ${simScr}
      </div>`;
    }
  }

  function renderGuardianReferenceTable() {
    const container = document.getElementById('grd_table_container');
    const titleEl = document.getElementById('grd_table_acc_title');
    if (!container) return;

    if (currentGuardianMode === 'break') {
 if (titleEl) titleEl.innerText = '[수호신 돌파] 0돌 ➔ 10돌 단계별 필요 수호신 개수 & 수호신의 증표 기준표';
      container.innerHTML = `<table class="custom-table" style="font-size:13px;"><thead><tr><th>돌파 구간</th><th>필요 수호신 개수</th><th>수호신 1개당 가격</th><th>구간 필요 증표</th><th>누적 증표</th></tr></thead><tbody>${
        GUARDIAN_BREAK_TABLE.map(r => `<tr><td style="font-weight:800; color:#ffffff;">${r.from}돌 ➔ ${r.to}돌 <small style="color:#94a3b8;">(Max Lv.${20 + r.to * 10})</small></td><td style="color:#38bdf8; font-weight:800;">${r.needUnits}마리</td><td style="color:#fde047;">${r.unitTokenCost.toLocaleString()} 증표</td><td style="color:#34d399; font-weight:900;">${r.totalToken.toLocaleString()} 증표</td><td style="color:#cbd5e1;">${r.cumToken.toLocaleString()} 증표</td></tr>`).join('')
      }</tbody></table>`;
    } else if (currentGuardianMode === 'potential') {
 if (titleEl) titleEl.innerText = '[수호신 잠재능력] Lv.0 ➔ Lv.100 (등불 9개 기준) 잠재 강화석 & 증표 환산표';
      container.innerHTML = `<table class="custom-table" style="font-size:13px;"><thead><tr><th>잠재 레벨 구간</th><th>구간 잠재강화석 (누적)</th><th>환산 수호신의 증표 (누적)</th><th>달성 시 누적 효과 (배율)</th></tr></thead><tbody>${
        GUARDIAN_POTENTIAL_TABLE.map(r => `<tr><td style="font-weight:800; color:#ffffff;">Lv.${r.startLv} ➔ Lv.${r.endLv}</td><td style="color:#38bdf8; font-weight:800;">${r.stepStones.toLocaleString()}개 <small style="color:#94a3b8;">(${r.cumStones.toLocaleString()})</small></td><td style="color:#fde047; font-weight:800;">${r.stepTokens.toLocaleString()}개 <small style="color:#94a3b8;">(${r.cumTokens.toLocaleString()})</small></td><td style="color:#34d399;">공 +${r.atkPct}% / 증폭 +${r.ampPct.toLocaleString()}% (<strong>${r.mult}배</strong>)</td></tr>`).join('')
      }</tbody></table>`;
    } else {
 if (titleEl) titleEl.innerText = '[수호신 강화서] 돌파 단계별 최대 레벨(Lv.20~120) 및 구간별 강화서 기준표';
      let rows = '', cum = 0;
      for (let b = 0; b <= 10; b++) {
        const sLv = b === 0 ? 1 : (10 + b * 10), eLv = 20 + b * 10;
        let stepSum = 0;
        for (let l = sLv; l < eLv; l++) stepSum += (GUARDIAN_SCROLL_COST_TABLE[l] || 0);
        cum += stepSum;
        rows += `<tr><td style="font-weight:800; color:#ffffff;">${b}돌파 구간 (Lv.${sLv} ➔ Lv.${eLv})</td><td style="color:#38bdf8;">${(GUARDIAN_SCROLL_COST_TABLE[sLv] || 0).toLocaleString()}개 / 1업</td><td style="color:#34d399; font-weight:800;">${stepSum.toLocaleString()}개</td><td style="color:#cbd5e1;">${cum.toLocaleString()}개</td></tr>`;
      }
      container.innerHTML = `<table class="custom-table" style="font-size:13px;"><thead><tr><th>돌파 해금 레벨 구간</th><th>1레벨업당 강화서</th><th>구간 합계</th><th>누적 합계</th></tr></thead><tbody>${rows}</tbody></table>`;
    }
  }

  function calculateAllGrowthCalcs() {
    calculateSingleJobGrowth('jc1', JOB1_COST_TABLE, '시련의 정수', '시련의 탑', '보물던전 1', '#38bdf8', true);
    calculateSingleJobGrowth('jc2', JOB2_COST_TABLE, '극한의 정수', '극한의 탑', '보물던전 2', '#c084fc', true);
    calculateSingleJobGrowth('jc3', JOB3_COST_TABLE, '절망의 정수', '절망의 탑', '보물던전 3', '#f43f5e', true);
    calculateSingleJobGrowth('jc4', JOB4_COST_TABLE, '종언의 정수', '종언의 탑', '', '#facc15', false);
    calculateDragonGrowth();
    calculateGuardianAll();
    triggerAutoSave();
  }

  function switchGrowthSubTab(subKey) {
    currentGrowthSubTab = subKey;
    ['job1', 'job2', 'job3', 'job4', 'dragon', 'guardian'].forEach(k => {
      const btn = document.getElementById(`gsub_btn_${k}`);
      const panel = document.getElementById(`gpanel_${k}`);
      if (btn) btn.className = 'growth-sub-tab-btn' + (k === subKey ? ` active-${k}` : '');
      if (panel) panel.style.display = (k === subKey) ? 'block' : 'none';
    });
    calculateAllGrowthCalcs();
  }

  function openGrowthResourceCalculator(subKey) {
    openDeepCalculator('tab-growth-calc');
    switchGrowthSubTab(subKey || currentGrowthSubTab || 'job1');
    document.getElementById('floating_back_text').innerText = '확률·재화 메뉴로 돌아가기';
  }

    // =========================================================================
  // [SECTION 10] 소환 확률 기댓값 & 27슬롯 장비 Auto-Tab 계산기
  // =========================================================================
  let currentNewbieCat = 'equip';
  let selectedEquipType = 'scythe';
  let selectedTargetItem = null;
  let equipInventories = { scythe: {}, orb: {}, accessory: {} };

  const INVENTORY_SLOT_SEQUENCE = [
    'anc4', 'anc3', 'anc2',
    'myt4', 'myt3', 'myt2', 'myt1',
    'leg4', 'leg3', 'leg2', 'leg1',
    'uni4', 'uni3', 'uni2', 'uni1',
    'adv4', 'adv3', 'adv2', 'adv1',
    'mid4', 'mid3', 'mid2', 'mid1',
    'nor4', 'nor3', 'nor2', 'nor1'
  ];

  const SUMMON_RATES = {
    equip: {
      1:  { normal: 0.85,   middle: 0.12, advanced: 0.03,  unique: 0.00,  legend: 0.00,   mythic: 0.00 },
      2:  { normal: 0.82,   middle: 0.15, advanced: 0.03,  unique: 0.00,  legend: 0.00,   mythic: 0.00 },
      3:  { normal: 0.78,   middle: 0.19, advanced: 0.03,  unique: 0.00,  legend: 0.00,   mythic: 0.00 },
      4:  { normal: 0.75,   middle: 0.20, advanced: 0.05,  unique: 0.00,  legend: 0.00,   mythic: 0.00 },
      5:  { normal: 0.72,   middle: 0.21, advanced: 0.06,  unique: 0.01,  legend: 0.00,   mythic: 0.00 },
      6:  { normal: 0.6645, middle: 0.22, advanced: 0.10,  unique: 0.015, legend: 0.0005, mythic: 0.00 },
      7:  { normal: 0.609,  middle: 0.24, advanced: 0.12,  unique: 0.03,  legend: 0.001,  mythic: 0.00 },
      8:  { normal: 0.55,   middle: 0.26, advanced: 0.14,  unique: 0.048, legend: 0.002,  mythic: 0.00 },
      9:  { normal: 0.49,   middle: 0.28, advanced: 0.165, unique: 0.06,  legend: 0.0048, mythic: 0.0002 },
      10: { normal: 0.4308, middle: 0.29, advanced: 0.189, unique: 0.08,  legend: 0.01,   mythic: 0.0002 }
    },
    passive: {
      1:  { middle: 0.95,  advanced: 0.05, unique: 0.00, legend: 0.00,  mythic: 0.00 },
      2:  { middle: 0.91,  advanced: 0.09, unique: 0.00, legend: 0.00,  mythic: 0.00 },
      3:  { middle: 0.86,  advanced: 0.14, unique: 0.00, legend: 0.00,  mythic: 0.00 },
      4:  { middle: 0.80,  advanced: 0.18, unique: 0.02, legend: 0.00,  mythic: 0.00 },
      5:  { middle: 0.73,  advanced: 0.22, unique: 0.05, legend: 0.00,  mythic: 0.00 },
      6:  { middle: 0.689, advanced: 0.24, unique: 0.07, legend: 0.001, mythic: 0.00 },
      7:  { middle: 0.637, advanced: 0.26, unique: 0.10, legend: 0.003, mythic: 0.00 },
      8:  { middle: 0.605, advanced: 0.27, unique: 0.12, legend: 0.005, mythic: 0.00 },
      9:  { middle: 0.572, advanced: 0.28, unique: 0.14, legend: 0.007, mythic: 0.001 },
      10: { middle: 0.538, advanced: 0.30, unique: 0.15, legend: 0.01,  mythic: 0.002 }
    }
  };
  SUMMON_RATES.skill = SUMMON_RATES.equip;
  SUMMON_RATES.hero = SUMMON_RATES.equip;
  SUMMON_RATES.spirit = SUMMON_RATES.equip;

  const SUMMON_ITEMS = {
    passive: {
      mythic: [
        { name: "원소융합", img: "images/elem_fusion.jpg" }, { name: "불길의 권능", img: "images/flame_power.jpg" },
        { name: "천둥의 격노", img: "images/thunder_rage.jpg" }, { name: "그림자 침식", img: "images/shadow_erosion.png" },
        { name: "절대관통", img: "images/absolute_pierce.jpg" }
      ],
      legend: [
        { name: "시간왜곡", img: "images/time_warp.jpg" },
        { name: "폭발준비", img: "images/blast_ready.jpg" },
        { name: "전술가속", img: "images/tactical_haste.jpg" },
        { name: "철갑관통", img: "images/armor_pierce.jpg" }
      ],
      unique: [
        { name: "마력폭주", img: "images/mana_surge.jpg" },
        { name: "전투지휘", img: "images/battle_command.jpg" }
      ],
      advanced: [{ name: "강타 전문가", img: "images/strike_expert.png" }, { name: "생명의 흐름" }],
      middle: [{ name: "억센육체" }, { name: "단련된 힘" }]
    },
    skill: {
      mythic: [
        { name: "원소돌파", attr: "⚪", star: true, img: "images/elem_break.png" },
        { name: "화염 토네이도", attr: "🔥", img: "images/skill_fire_tor.jpg" },
        { name: "썬더 슬래시", attr: "⚡", prob_proc: true, star: true, img: "images/skill_thunder_slash.jpg" },
        { name: "메테오", attr: "🔥", img: "images/skill_meteor.jpg" },
        { name: "사신의 낫", attr: "🌑", img: "images/skill_reaper_schyte.jpg" },
        { name: "썬더 스톰", attr: "⚡", img: "images/skill_thunder_storm.jpg" },
        { name: "연쇄 낙뢰", attr: "⚡", img: "images/skill_continuous_thunder.jpg" },
        { name: "그림자 포효", attr: "🌑", star: true, img: "images/shadow_roar.png" },
        { name: "어둠폭발", attr: "🌑", prob_proc: true, star: true, img: "images/skill_dark_explosion.jpg" },
        { name: "불벼락", attr: "🔥", star: true, img: "images/fire_light.png" },
        { name: "어둠 방출", attr: "🌑", img: "images/dark_en.png" },
        { name: "뇌전검무", attr: "⚡", star: true, img: "images/light_sword.png" },
        { name: "심판의 인장", attr: "⚪", star: true, img: "images/judge.png" },
        { name: "암흑붕괴", attr: "🌑", star: true, img: "images/dark_des.png" },
        { name: "환영나비", attr: "⚪", star: true, img: "images/butter.png" },
        { name: "지옥불베기(불베기)", attr: "🔥", prob_proc: true, star: true, img: "images/hell.png" },
        { name: "썬더 익스큐션", attr: "⚡", prob_proc: true, img: "images/thunder_ex.png" },
        { name: "암영참", attr: "🌑", prob_proc: true, img: "images/ahm.png" },
        { name: "인페르노 크라운", attr: "🔥", prob_proc: true, img: "images/skill_inferno_crown.jpg" },
        { name: "레디언스", attr: "⚪", star: true, img: "images/skill_rediance.jpg" },
        { name: "보이드 펄스", attr: "🌑", star: true, img: "images/void.png" },
        { name: "썬더 오빗", attr: "⚡", star: true, img: "images/thunder_orb.png" },
        { name: "엘리멘탈 차지", attr: "⚪", star: true, img: "images/elem_ch.png" },
        { name: "플레어 필라", attr: "🔥", prob_proc: true, star: true, img: "images/flare_p.png" },
        { name: "볼트 스파이럴", attr: "⚡", prob_proc: true, star: true, img: "images/volt_sp.png" },
        { name: "블랙 베일", attr: "🌑", star: true, img: "images/black_v.png" },
        { name: "오버드라이브", attr: "⚪", star: true, img: "images/overdrive.png" },
        { name: "크림슨 웨이브", attr: "⚪", star: true, img: "images/wave.png" },
        { name: "플레임 펄스", attr: "🔥", prob_proc: true, star: true, isNew: true, img: "images/flame_p.png" },
        { name: "썬더 펄스", attr: "⚡", prob_proc: true, star: true, isNew: true, img: "images/thunder_p.png" },
        { name: "다크 펄스", attr: "🌑", prob_proc: true, star: true, isNew: true, img: "images/dark_pu.png" },
        { name: "블레이즈 이럽션", attr: "🔥", star: true, isNew: true, img: "images/skill_blaze_irr.png" },
        { name: "플라즈마 이럽션", attr: "⚡", star: true, isNew: true, img: "images/skill_plasma_irr.png" },
        { name: "어비스 이럽션", attr: "🌑", star: true, isNew: true, img: "images/skill_abyss_irr.png" },
        { name: "불벼락(극)", attr: "🔥", star: true, isNew: true, img: "images/skill_fire_light_ex.png" },
        { name: "뇌전검무(극)", attr: "⚡", star: true, isNew: true, img: "images/skill_light_sword_ex.png" },
        { name: "암흑 붕괴(극)", attr: "🌑", star: true, isNew: true, img: "images/skill_dark_des_ex.png" }
      ],
      legend: [
        { name: "집중모드", attr: "⚪", img: "images/concentration.png" }, { name: "불의 장막", attr: "🔥", img: "images/skill_fire_shield.jpg" },
        { name: "뇌전폭풍", attr: "⚡", prob_proc: true, img: "images/skill_thunder_pokpung.jpg" }, { name: "어둠난무", attr: "🌑", img: "images/skill_dark_slash.jpg" },
        { name: "플레임 버스트", attr: "🔥", img: "images/skill_flamebust.jpg" }, { name: "번개섬광", attr: "⚡", img: "images/skill_thunderlightshock.jpg" }
      ],
      unique: [
        { name: "전투태세", attr: "⚪", img: "images/combat_ready.png" }, { name: "불기둥", attr: "🔥", prob_proc: true, img: "images/firetor.png" },
        { name: "신속베기", attr: "⚡", prob_proc: true, img: "images/rapidslash.png" }, { name: "어둠낙뢰", attr: "🌑", img: "images/skill_dark_thunder.jpg" }
      ],
      advanced: [{ name: "번개 회오리", attr: "⚡" }, { name: "어둠의 참격", attr: "🌑" }],
      middle: [{ name: "화염참격", attr: "🔥" }, { name: "불 회오리", attr: "🔥" }],
      normal: [{ name: "전류폭발", attr: "⚡" }, { name: "천둥의 심판", attr: "⚡" }]
    },
    hero: {
      mythic: [
        { name: "시라누이", attr: "⚡", img: "images/hero_siranui.jpg" }, { name: "아스타로테", attr: "🌑", img: "images/hero_astarote.jpg" },
        { name: "나리타", attr: "🌑", star: true, img: "images/narita.png" }, { name: "프레이야", attr: "⚡", star: true, img: "images/preiya.png" },
        { name: "리리스", attr: "🌑", star: true, img: "images/riris.png" }, { name: "케인", attr: "🔥", img: "images/hero_kayne.jpg" },
        { name: "백운귀", attr: "⚡", star: true, img: "images/backgui.png" }, { name: "백운요", attr: "🔥", img: "images/hero_backyo.jpg" },
        { name: "이블린", attr: "🔥", img: "images/evelyn.png" }, { name: "엘리제", attr: "🌑", star: true, img: "images/elize.png" },
        { name: "라이카", attr: "⚡", img: "images/ryca.png" }, { name: "플레어", attr: "🔥", star: true, img: "images/plare.png" },
        { name: "카엘", attr: "🌑", star: true, img: "images/kael.png" }, { name: "셀렌", attr: "⚡", star: true, img: "images/selen.png" },
        { name: "루비", attr: "🔥", star: true, img: "images/ruby.png" }, { name: "묵영", attr: "🌑", img: "images/hero_mukyoung.jpg" },
        { name: "레이나", attr: "🔥", img: "images/hero_reyna.jpg" }, { name: "일레나", attr: "⚡", img: "images/hero_illena.jpg" },
        { name: "세리아", attr: "🌑", star: true, img: "images/serya.png" }, { name: "카엔", attr: "🔥", star: true, img: "images/kaen.png" },
        { name: "엘리시아", attr: "⚡", star: true, img: "images/elisia.png" }, { name: "칼리아", attr: "🔥", star: true, img: "images/kalia.png" },
        { name: "카이렌", attr: "⚡", star: true, img: "images/kairen.png" }, { name: "모르반", attr: "🌑", star: true, img: "images/morban.png" },
        { name: "솔라리스", attr: "🔥", star: true, img: "images/solaris.png" }, { name: "현묵", attr: "⚡", star: true, img: "images/hyunmuk.png" },
        { name: "이그니스", attr: "🔥", star: true, isNew: true, img: "images/ignis.png" }, { name: "제논", attr: "⚡", star: true, isNew: true, img: "images/xenon.png" },
        { name: "다미안", attr: "🌑", star: true, isNew: true, img: "images/hero_damian.jpg" }, { name: "화련", attr: "🔥", star: true, isNew: true, img: "images/hero_hwaryun.png" },
        { name: "청운", attr: "⚡", star: true, isNew: true, img: "images/hero_chungun.png" },
        { name: "자월", attr: "🌑", star: true, isNew: true, img: "images/hero_zawall.png" },
        { name: "현야", attr: "🌑", star: true, isNew: true, img: "images/hero_hyunya.png" }
      ],
      legend: [
        { name: "아카네", attr: "⚡", img: "images/hero_akane.jpg" }, { name: "데미나", attr: "🌑", img: "images/hero_demina.jpg" },
        { name: "오로라", attr: "🔥", img: "images/orora.png" }, { name: "엘리", attr: "⚡", img: "images/hero_elli.jpg" },
        { name: "벨라트릭스", attr: "🌑", img: "images/hero_belatrix.jpg" }, { name: "렌", attr: "🔥", img: "images/hero_len.jpg" }
      ],
      unique: [
        { name: "페이", attr: "🔥", img: "images/hero_pei.jpg" }, { name: "나찰", attr: "🌑", star: true, img: "images/nachal.png" },
        { name: "바토리", attr: "⚡", star: true, img: "images/batory.png" }, { name: "키르케", attr: "🔥", img: "images/hero_kirke.jpg" }
      ],
      advanced: [{ name: "칸나", attr: "🔥" }, { name: "단테", attr: "🌑" }],
      middle: [{ name: "루시", attr: "🔥" }, { name: "크리스", attr: "⚡" }],
      normal: [{ name: "카이", attr: "🔥" }, { name: "샤모스", attr: "⚡" }]
    },
    spirit: {
      mythic: [
        { name: "헤스티아", attr: "🔥", role: "🛡️", star: true, img: "images/spirit_hestia.jpg" },
        { name: "레비나", attr: "⚡", role: "🛡️", star: true, img: "images/spirit_lebina.jpg" },
        { name: "에레보스", attr: "🌑", role: "🛡️", star: true, img: "images/spirit_erebos.jpg" },
        { name: "베스타", attr: "🔥", role: "🛡️", star: true, img: "images/spirit_besta.jpg" },
        { name: "바즈라", attr: "⚡", role: "🛡️", star: true, img: "images/spirit_bazra.jpg" },
        { name: "할로우", attr: "🌑", role: "🛡️", star: true, img: "images/spirit_hallow.jpg" },
        { name: "드라카", attr: "🔥", role: "🛡️", star: true, img: "images/spirit_draka.jpg" },
        { name: "유레이", attr: "⚡", role: "🛡️", star: true, img: "images/spirit_urei.jpg" },
        { name: "아케론", attr: "🌑", role: "🛡️", img: "images/spirit_akeron.jpg" },
        { name: "레이메이", attr: "⚡", role: "🛡️", star: true, img: "images/spirit_leimei.jpg" },
        { name: "헤라", attr: "⚪", role: "🛡️", star: true, noPickup: true, img: "images/spirit_hella.jpg" },
        { name: "녹스", attr: "🌑", role: "🛡️", img: "images/spirit_nox.jpg" },
        { name: "미라", attr: "⚪", role: "🛡️", noPickup: true, img: "images/spirit_mira.jpg" },
        { name: "피라", attr: "🔥", role: "👑", star: true, img: "images/spirit_pira.jpg" },
        { name: "루미아", attr: "⚡", role: "👑", star: true, img: "images/spirit_lumina.jpg" },
        { name: "녹시아", attr: "🌑", role: "👑", star: true, img: "images/spirit_noxia.jpg" },
        { name: "플레아", attr: "🔥", role: "🛡️", star: true, img: "images/spirit_flea.jpg" },
        { name: "엘로아", attr: "⚡", role: "🛡️", img: "images/spirit_elloa.jpg" },
        { name: "니벨", attr: "🌑", role: "🛡️", star: true, img: "images/spirit_nibel.jpg" },
        { name: "아인", attr: "⚪", role: "🛡️", star: true, noPickup: true, img: "images/spirit_ain.jpg" },
        { name: "라바나", attr: "🔥", role: "🛡️", star: true, isNew: true, img: "images/spirit_labana.jpg" },
        { name: "제피라", attr: "⚡", role: "🛡️", star: true, isNew: true, img: "images/spirit_zepira.jpg" },
        { name: "모르나", attr: "🌑", role: "🛡️", star: true, isNew: true, img: "images/spirit_morna.jpg" },
        { name: "홍련 (4차전용)", attr: "🔥", role: "👑", star: true, isNew: true, img: "images/spirit_hong.jpg" },
        { name: "라이자 (4차전용)", attr: "⚡", role: "👑", star: true, isNew: true, img: "images/spirit_ryza.jpg" },
        { name: "릴리스 (4차전용)", attr: "🌑", role: "👑", star: true, isNew: true, img: "images/spirit_lilis.jpg" },
        { name: "헬리아 (4차전용)", attr: "🔥", role: "🛡️", star: true, isNew: true, img: "images/spirit_helia.jpg" },
        { name: "아스트라 (4차전용)", attr: "⚡", role: "🛡️", star: true, isNew: true, img: "images/spirit_astra.jpg" },
        { name: "베스페라 (4차전용)", attr: "🌑", role: "🛡️", star: true, isNew: true, img: "images/spirit_vespera.jpg" }
      ],
      legend: [{ name: "시온", attr: "⚡", role: "👑/🛡️" }, { name: "말파스", attr: "🌑", role: "👑/🛡️" }],
      unique: [{ name: "스파키", attr: "⚡", role: "👑", star: true, img: "images/spirit_sparky.jpg" }, { name: "크로노", attr: "🌑", role: "👑", star: true, img: "images/spirit_krono.jpg" }],
      advanced: [{ name: "더스크", attr: "🌑", role: "👑", img: "images/spirit_dusk.jpg" }, { name: "파이로", attr: "🔥", role: "👑", star: true, img: "images/spirit_pyro.jpg" }],
      middle: [{ name: "플레미", attr: "🔥", role: "👑", star: true, img: "images/spirit_flemi.jpg" }, { name: "볼트", attr: "⚡", role: "👑", star: true, img: "images/spirit_volt.jpg" }]
    }
  };

  function getGradeKrName(g) {
    return { mythic: "신화", legend: "전설", unique: "특급", advanced: "상급", middle: "중급", normal: "하급", ancient: "고대" }[g] || g;
  }

  function getGradeColor(grade) {
    return { mythic: "#f43f5e", legend: "#eab308", unique: "#a855f7", advanced: "#3b82f6", middle: "#4ade80", normal: "#f59e0b" }[grade] || "#38bdf8";
  }

 function openNewbieCalculator(cat, skipScroll = false) {
    const _ec = document.getElementById("mode_encyclopedia_container"); if (_ec) _ec.style.display = "none";
    const _sd = document.getElementById("mode_stage_diag_container"); if (_sd) _sd.style.display = "none";
    currentMainMode = 'calcs';
    currentNewbieCat = cat;
    document.getElementById("mode_deep_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "none";
    document.getElementById("mode_newbie_container").style.display = "block";
    document.getElementById("newbie_rune_view").style.display = "none";
    document.getElementById("newbie_calc_view").style.display = "block";

    document.getElementById("floating_back_btn").style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "flex";
    document.getElementById("floating_back_text").innerText = "계산기 메뉴로 돌아가기";

    const meta = {
      equip:   { guide: '장비 소환', title: '장비 소환 기댓값 계산기', badge: '장비 (대낫/오브/장식)' },
      passive: { guide: '패시브 소환', title: '패시브 소환 기댓값 계산기', badge: '패시브 (200 다이아)' },
      skill:   { guide: '스킬 소환', title: '스킬 소환 기댓값 계산기', badge: '스킬 (200 다이아)' },
      hero:    { guide: '영웅 소환', title: '영웅 소환 기댓값 계산기', badge: '영웅 (500 다이아)' },
      spirit:  { guide: '정령 소환', title: '정령 소환 기댓값 계산기', badge: '정령 (200 정령석)' }
    }[cat] || { guide: '소환 계산기', title: '소환 확률 기댓값 계산기', badge: '소환' };

    setFloatingGuideContext(cat, meta.guide);
    document.getElementById("newbie_detail_title").innerText = meta.title;
    document.getElementById("summon_active_badge").innerText = meta.badge;

    // 소환 5종 통합 라디오 바 렌더링
    const sumRadioBar = document.getElementById('summon_cat_radio_bar');
    if (sumRadioBar) {
      const cats = [
        { k:'equip',   label:'장비 소환',   img:'images/main_equip.png',   cls:'tier-step-1' },
        { k:'passive', label:'패시브 소환', img:'images/main_passive.png', cls:'tier-step-2' },
        { k:'skill',   label:'스킬 소환',   img:'images/main_skill.png',   cls:'tier-step-4' },
        { k:'hero',    label:'영웅 소환',   img:'images/main_hero.png',    cls:'tier-step-3' },
        { k:'spirit',  label:'정령 소환',   img:'images/main_spirit.png',  cls:'tier-step-5' }
      ];
      sumRadioBar.innerHTML = `
        <div style="font-size:12px; font-weight:800; color:#fda4af; margin-bottom:8px;">소환 항목 선택 (장비 · 패시브 · 스킬 · 영웅 · 정령)</div>
        <div class="radio-pill-group">
          ${cats.map(c => `<div class="radio-pill ${c.cls} ${cat===c.k?'selected':''}" onclick="openNewbieCalculator('${c.k}', true)" style="display:flex; align-items:center; justify-content:center; gap:7px; padding:9px 8px; font-size:13px;">${UI_SVG.imgIcon(c.img,'',22)}<span>${c.label}</span></div>`).join('')}
        </div>`;
    }

    const warnTitle = document.getElementById("summon_warn_banner_title");
    const warnDesc = document.getElementById("summon_warn_banner_desc");
    if (cat === 'spirit') {
      warnTitle.innerHTML = `${shkIco('warn','is-warn')}<strong>정령 상시(통상) 소환 비효율 경고 &amp; 정령석 투자 팁</strong>`;
      warnDesc.innerHTML = `<strong>정령석</strong>을 상시(통상) 소환에 소모하는 것은 저격 확률이 극히 낮아 매우 비효율적입니다. 정령석은 반드시 원하는 정령의 <strong>픽업 소환 기간(0.1% 고정)</strong>에 집중 투자하시고, 정령 던전 열쇠 파밍과 이벤트 상점 교환권을 적극 활용하세요.`;
    } else {
      warnTitle.innerHTML = `${shkIco('warn','is-warn')}<strong>블루 다이아 직접 소환 비효율 경고 &amp; 파밍 권장 팁</strong>`;
      warnDesc.innerHTML = `블루 다이아를 사용한 무한 직접 소환은 소모 재화 대비 효율이 극히 떨어집니다. 본 계산기의 수치는 <strong>목표치 가늠 및 페이스 조절용</strong>으로 참고하시고, <strong>이벤트 상점 교환, 쟁탈전 보상, 마일리지 교환권</strong>을 적극 활용하시는 것을 강력 권장합니다.`;
    }

    renderNewbieCategoryUI();
    renderSummonRatesTable();
  }

  function onSummonLevelChange() {
    updateSummonCalculation();
    renderSummonRatesTable();
    triggerAutoSave();
  }

  function renderNewbieCategoryUI() {
    const container = document.getElementById('summon_dynamic_body');
    if (!container) return;
    selectedTargetItem = null;
    if (currentNewbieCat === 'equip') renderEquipmentUI(container);
    else renderAccordionUI(container);
    updateSummonCalculation();
  }

  function selectSummonEquipType(eqType) {
    selectedEquipType = eqType;
    const container = document.getElementById('summon_dynamic_body');
    if (container && currentNewbieCat === 'equip') renderEquipmentUI(container);
    updateSummonCalculation();
    triggerAutoSave();
  }

  function resetCurrentEquipInventory() {
    if (!confirm('현재 선택된 장비의 인벤토리 입력 수량을 모두 초기화하시겠습니까?')) return;
    equipInventories[selectedEquipType] = {};
    renderEquipmentUI(document.getElementById('summon_dynamic_body'));
    updateSummonCalculation();
    triggerAutoSave();
  }

  function focusNextEquipSlot(curSlotKey, dir = 1) {
    const idx = INVENTORY_SLOT_SEQUENCE.indexOf(curSlotKey);
    const nextKey = INVENTORY_SLOT_SEQUENCE[idx + dir];
    if (idx !== -1 && nextKey) {
      const nextEl = document.getElementById(`eq_inv_${nextKey}`);
      if (nextEl) { nextEl.focus(); nextEl.select(); }
    }
  }

  function onEquipInvInput(inputEl, slotKey) {
    const raw = inputEl.value.replace(/[^0-9]/g, '');
    if (!equipInventories[selectedEquipType]) equipInventories[selectedEquipType] = {};
    if (raw === '') {
      delete equipInventories[selectedEquipType][slotKey];
      updateSummonCalculation();
      triggerAutoSave();
      return;
    }
    const val = parseInt(raw.slice(-1), 10) || 0;
    inputEl.value = val;
    equipInventories[selectedEquipType][slotKey] = val;
    updateSummonCalculation();
    triggerAutoSave();
    focusNextEquipSlot(slotKey, 1);
  }

  function onEquipInvKeyDown(e, slotKey) {
    if (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); focusNextEquipSlot(slotKey, 1); }
    else if (e.key === 'ArrowLeft' || (e.key === 'Backspace' && e.target.value === '')) { e.preventDefault(); focusNextEquipSlot(slotKey, -1); }
    else if (e.key === 'Delete' || e.key === '-') { e.preventDefault(); e.target.value = '0'; onEquipInvInput(e.target, slotKey); }
  }

  function renderEquipmentUI(container) {
    const inv = equipInventories[selectedEquipType] || {};
    const tierConfigs = [
      { key: 'anc', name: '고대', cls: 'grade-ancient',  grades: [4, 3, 2],    ratioText: '2:1 합성 구간' },
      { key: 'myt', name: '신화', cls: 'grade-mythic',   grades: [4, 3, 2, 1], ratioText: '4:1 합성 구간' },
      { key: 'leg', name: '전설', cls: 'grade-legend',   grades: [4, 3, 2, 1], ratioText: '4:1 합성 구간' },
      { key: 'uni', name: '특급', cls: 'grade-unique',   grades: [4, 3, 2, 1], ratioText: '4:1 합성 구간' },
      { key: 'adv', name: '상급', cls: 'grade-advanced', grades: [4, 3, 2, 1], ratioText: '4:1 합성 구간' },
      { key: 'mid', name: '중급', cls: 'grade-middle',   grades: [4, 3, 2, 1], ratioText: '4:1 합성 구간' },
      { key: 'nor', name: '하급', cls: 'grade-normal',   grades: [4, 3, 2, 1], ratioText: '4:1 합성 구간' }
    ];

    const invHtml = tierConfigs.map(tc => `
      <div class="inv-tier-card">
        <div class="inv-tier-header"><span class="grade-badge ${tc.cls}">${tc.name} 등급</span><span style="font-size:11px; color:#94a3b8;">${tc.ratioText}</span></div>
        <div style="display:grid; grid-template-columns:repeat(${tc.grades.length}, 1fr); gap:8px;">
          ${tc.grades.map(g => {
            const slotKey = `${tc.key}${g}`;
            const val = inv[slotKey] !== undefined ? inv[slotKey] : '';
            return `<div style="display:flex; flex-direction:column; gap:4px;">
              <label style="margin:0; font-size:11.5px; color:#cbd5e1; text-align:center;">${tc.name} ${g}등급</label>
              <input type="text" inputmode="numeric" id="eq_inv_${slotKey}" value="${val}" placeholder="0" onfocus="this.select()" onkeydown="onEquipInvKeyDown(event, '${slotKey}')" oninput="onEquipInvInput(this, '${slotKey}')" style="padding:7px 6px; font-size:13.5px; font-weight:800; text-align:center; color:#fde047;">
            </div>`;
          }).join('')}
        </div>
      </div>`).join('');

    container.innerHTML = `
      <div class="grid-3" style="margin-bottom:16px;">
 <div class="ancient-select-card ${selectedEquipType === 'scythe'? 'selected': ''}"onclick="selectSummonEquipType('scythe')"><div class="ancient-header"><div class="ancient-title-box"><div class="icon-avatar-wrapper"style="border-color:#f43f5e;"><span class="icon-avatar-fallback">대낫</span><img src="images/scythe.png"alt="대낫"class="icon-avatar-img"onerror="this.style.display='none';"></div><div><span class="ancient-name">영원 대낫</span><span class="ancient-sub"style="color:#38bdf8;">1회 100 다이아</span></div></div></div></div>
 <div class="ancient-select-card ${selectedEquipType === 'orb'? 'selected': ''}"onclick="selectSummonEquipType('orb')"><div class="ancient-header"><div class="ancient-title-box"><div class="icon-avatar-wrapper"style="border-color:#38bdf8;"><span class="icon-avatar-fallback">오브</span><img src="images/orb.png"alt="오브"class="icon-avatar-img"onerror="this.style.display='none';"></div><div><span class="ancient-name">영원 오브</span><span class="ancient-sub"style="color:#38bdf8;">1회 100 다이아</span></div></div></div></div>
 <div class="ancient-select-card ${selectedEquipType === 'accessory'? 'selected': ''}"onclick="selectSummonEquipType('accessory')"><div class="ancient-header"><div class="ancient-title-box"><div class="icon-avatar-wrapper"style="border-color:#fbbf24;"><span class="icon-avatar-fallback">장식</span><img src="images/accessory.png"alt="장식"class="icon-avatar-img"onerror="this.style.display='none';"></div><div><span class="ancient-name">영원 장식</span><span class="ancient-sub"style="color:#fbbf24;">1회 200 다이아</span></div></div></div></div>
      </div>
      <div style="background:#0f172a; padding:12px 16px; border-radius:10px; border:1px solid #334155; margin-bottom:14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
 <label style="margin:0; color:#38bdf8; font-size:14px;">목표 고대 등급 선택:</label>
          <select id="sum_equip_target" onchange="updateSummonCalculation()" style="width:auto; min-width:220px; font-weight:800;">
            <option value="anc1_1" selected>고대 1등급 1개 (영원 승급 목표)</option><option value="anc1_2">고대 1등급 2개 (영원 합산)</option>
            <option value="anc2_1">고대 2등급 1개</option><option value="anc3_1">고대 3등급 1개</option><option value="anc4_1">고대 4등급 1개</option>
          </select>
        </div>
 <button type="button"onclick="resetCurrentEquipInventory()"style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:7px 12px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">현재 장비 수량 초기화</button>
      </div>
      <div>${invHtml}</div>
    `;
  }

  function selectSummonTargetCard(grade, idx) {
    const item = ((SUMMON_ITEMS[currentNewbieCat] || {})[grade] || [])[idx];
    if (!item) return;
    selectedTargetItem = { ...item, grade, idx };
    document.querySelectorAll('#summon_dynamic_body .item-select-box').forEach(el => {
      el.classList.toggle('selected', el.getAttribute('data-item-key') === `${grade}_${idx}`);
    });
    updateSummonCalculation();
  }

  function filterSummonItems(keyword) {
    const q = keyword.trim().toLowerCase();
    const boxes = document.querySelectorAll('#summon_dynamic_body .item-select-box');
    boxes.forEach(b => b.classList.remove('search-match'));
    if (!q) return;
    let firstMatch = null;
    boxes.forEach(box => {
      if ((box.getAttribute('data-item-name') || '').toLowerCase().includes(q)) {
        box.classList.add('search-match');
        box.closest('.accordion-item')?.classList.add('active');
        if (!firstMatch) firstMatch = box;
      }
    });
    if (firstMatch) firstMatch.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderAccordionUI(container) {
    const catData = SUMMON_ITEMS[currentNewbieCat] || {};
    const gradeOrder = ['mythic', 'legend', 'unique', 'advanced', 'middle', 'normal'];
    if (!selectedTargetItem && catData.mythic?.length) selectedTargetItem = { ...catData.mythic[0], grade: 'mythic', idx: 0 };

    const accordionsHtml = gradeOrder.map((g, gIdx) => {
      const items = catData[g];
      if (!items || !items.length) return '';
      const cardsHtml = items.map((it, idx) => {
        const isSel = selectedTargetItem && selectedTargetItem.grade === g && selectedTargetItem.idx === idx;
        const badges = [
          shkAttrIcon(it.attr), shkAttrIcon(it.role),
          it.prob_proc ? '<span class="mini-tag" style="background:#0284c7;color:#fff;">확률</span>' : '',
          it.star ? shkIco('star','is-gold is-solo') : '',
          it.isNew ? '<span class="mini-tag" style="background:#e11d48;color:#fff;">NEW</span>' : ''
        ].join('');
        const thumbHtml = it.img
          ? `<div style="width:32px; height:32px; border-radius:7px; overflow:hidden; border:1px solid #475569; background:#0f172a; flex-shrink:0;"><img src="${it.img}" alt="${it.name}" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="this.onerror=null;this.parentElement.style.display='none';"></div>`
          : '';
        return `<div class="item-select-box ${isSel ? 'selected' : ''}" data-item-key="${g}_${idx}" data-item-name="${it.name}" onclick="selectSummonTargetCard('${g}', ${idx})">
          <div class="item-box-badges">${badges}</div>
          <div style="display:flex; align-items:center; gap:7px; margin-top:12px;">${thumbHtml}<div style="min-width:0;"><div class="item-box-name" style="margin-top:0;">${it.name}</div><div class="item-box-sub" style="color:${getGradeColor(g)};">${getGradeKrName(g)} (${items.length}종)</div></div></div>
        </div>`;
      }).join('');

      return `<div class="accordion-item acc-${g} ${gIdx === 0 ? 'active' : ''}" id="sum_acc_${g}">
        <div class="accordion-header" onclick="toggleNewbieAccordion('sum_acc_${g}')">
          <div class="accordion-left"><span class="accordion-toggle-icon">▶</span><span class="accordion-title-text"><span class="grade-badge grade-${g}">${getGradeKrName(g)}</span> ${getGradeKrName(g)} 목록</span></div>
          <div class="accordion-right-info"><span class="accordion-count-badge">${items.length}종</span></div>
        </div>
        <div class="accordion-content"><div class="acc-scroll-box"><div class="item-compact-grid">${cardsHtml}</div></div></div>
      </div>`;
    }).join('');

    container.innerHTML = `
      <div class="legend-guide-bar"><span class="legend-item"><strong>${shkIco('flame','is-fire is-solo')}${shkIco('bolt','is-light is-solo')}${shkIco('moon','is-dark is-solo')}${shkIco('circle','is-muted is-solo')}</strong> 속성</span><span class="legend-item"><strong>${shkIco('star','is-gold is-solo')}</strong> 핵심/메타</span><span class="legend-item"><strong>${shkIco('crown','is-gold is-solo')}/${shkIco('shield','is-accent is-solo')}</strong> 리더/서포터</span><span class="legend-item" style="color:var(--warn-ink, #fde047);">${shkIco('info','is-warn')}동일 등급 내 등장 확률은 모두 같습니다</span></div>
      <div class="search-input-wrapper"><span class="search-icon-prefix">${shkIco('search','is-solo is-muted')}</span><input type="text" placeholder="목표 이름 검색 (클릭 시 선택)" oninput="filterSummonItems(this.value)"></div>
      <div class="grid-2" style="margin-bottom:14px;">
 <div><label>현재 보유 장수 (명함 이후 누적 보유량)</label><input type="number"id="sum_item_holding"value="0"min="0"max="500"oninput="updateSummonCalculation()"></div>
 <div><label>목표 필요 장수 (10돌파 풀돌 = 70장)</label><select id="sum_item_target"onchange="updateSummonCalculation()"><option value="1">명함 획득 (1장)</option><option value="15">5돌파 (15장)</option><option value="45">9돌파 (45장)</option><option value="70"selected>10돌파 풀돌 (70장)</option></select></div>
      </div>
      <div class="accordion-group">${accordionsHtml}</div>
    `;
  }

  function updateSummonCalculation() {
    const resBox = document.getElementById('summon_result_box');
    if (!resBox) return;
    const lv = parseInt(document.getElementById('sum_common_level')?.value || '10', 10);
    const lvRates = (SUMMON_RATES[currentNewbieCat] || {})[lv] || {};

    if (currentNewbieCat === 'equip') {
      const w = {
        nor4:1, nor3:4, nor2:16, nor1:64,
        mid4:256, mid3:1024, mid2:4096, mid1:16384,
        adv4:65536, adv3:262144, adv2:1048576, adv1:4194304,
        uni4:16777216, uni3:67108864, uni2:268435456, uni1:1073741824,
        leg4:4294967296, leg3:17179869184, leg2:68719476736, leg1:274877906944,
        myt4:1099511627776, myt3:4398046511104, myt2:17592186044416, myt1:70368744177664,
        anc4:281474976710656, anc3:562949953421312, anc2:1125899906842624, anc1:2251799813685248
      };
      const tSel = document.getElementById('sum_equip_target')?.value || 'anc1_1';
      const targetUnits = { anc1_1: w.anc1, anc1_2: w.anc1 * 2, anc2_1: w.anc2, anc3_1: w.anc3, anc4_1: w.anc4 }[tSel] || w.anc1;
      const inv = equipInventories[selectedEquipType] || {};
      let ownedUnits = 0;
      INVENTORY_SLOT_SEQUENCE.forEach(k => { const c = parseInt(inv[k], 10) || 0; if (c > 0 && w[k]) ownedUnits += c * w[k]; });

      const remainUnits = Math.max(0, targetUnits - ownedUnits);
      const progressPct = Math.min(100, (ownedUnits / targetUnits) * 100).toFixed(2);
      let expUnitsPerPull = 0;
      [{ r:'normal', p:'nor' }, { r:'middle', p:'mid' }, { r:'advanced', p:'adv' }, { r:'unique', p:'uni' }, { r:'legend', p:'leg' }, { r:'mythic', p:'myt' }].forEach(tk => {
        const rp = lvRates[tk.r] || 0;
        if (rp > 0) expUnitsPerPull += rp * (0.4 * w[`${tk.p}4`] + 0.3 * w[`${tk.p}3`] + 0.2 * w[`${tk.p}2`] + 0.1 * w[`${tk.p}1`]);
      });

      const rawPulls = expUnitsPerPull > 0 ? Math.ceil(remainUnits / expUnitsPerPull) : 0;
      const netPulls = Math.ceil(rawPulls * (10000 / 10500));
      const totalDia = netPulls * (selectedEquipType === 'accessory' ? 200 : 100);
      resBox.innerHTML = `<div class="result-dashboard">
        <div class="res-label">목표 달성까지 남은 예상 장비 소환 횟수 (인벤토리 합성 반영: 현재 ${progressPct}%)</div>
        <div class="res-value">${rawPulls.toLocaleString()}회</div>
        <div style="margin-bottom:10px; font-size:18px; font-weight:800; color:#fde047;">${calcResIcon('res_blue_dia.png', 20)}예상 소모 블루 다이아 (1만뽑당 500장 환급 반영): 약 ${formatKoreanNumber(totalDia)}개</div>
        <div class="res-sub"><span>실제 과금/소모 소환 수: <strong>${netPulls.toLocaleString()}회</strong></span><span>|</span><span>현재 인벤토리 달성률: <strong style="color:#34d399;">${progressPct}%</strong></span></div>
      </div>`;
      return;
    }

    if (!selectedTargetItem) return;
    const holding = parseInt(document.getElementById('sum_item_holding')?.value || '0', 10) || 0;
    const targetCnt = parseInt(document.getElementById('sum_item_target')?.value || '70', 10) || 70;
    const needCnt = Math.max(0, targetCnt - holding);
    const grade = selectedTargetItem.grade;
    const rProb = lvRates[grade] || 0;
    const poolSize = ((SUMMON_ITEMS[currentNewbieCat] || {})[grade] || []).length || 1;
    const costUnit = currentNewbieCat === 'hero' ? 500 : 200;
    const resName = currentNewbieCat === 'spirit' ? '정령석' : '블루 다이아';
    const resIconHtml = calcResIcon(currentNewbieCat === 'spirit' ? 'res_spirit_stone.png' : 'res_blue_dia.png', 17);
    const singleNormalProb = rProb / poolSize;
    const normalPulls = singleNormalProb > 0 ? Math.ceil(needCnt / singleNormalProb) : 0;

    if (grade === 'mythic' && currentNewbieCat !== 'passive' && !selectedTargetItem.noPickup) {
      const pickupProb = (currentNewbieCat === 'skill' || currentNewbieCat === 'hero') ? 0.0025 : 0.001;
      const pickupPulls = needCnt > 0 ? Math.ceil(needCnt / pickupProb) : 0;
      resBox.innerHTML = `<div class="result-dashboard">
        <div class="res-label">[${selectedTargetItem.name}] 부족 수량 ${needCnt}장 획득 기댓값 (픽업 vs 통상 비교)</div>
        <div class="grid-2" style="margin-top:12px; text-align:center;">
 <div style="background:rgba(16,185,129,0.15); border:1.5px solid #10b981; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#6ee7b7; font-weight:800;">픽업 소환 시 ${currentNewbieCat !== 'spirit'? '(0.1% + 1만뽑당 15장)': '(0.1% 고정)'}</div><div style="font-size:26px; font-weight:900; color:#34d399; margin:6px 0;">${pickupPulls.toLocaleString()}회</div><div style="font-size:14.5px; color:#fde047; font-weight:800;">필요 ${resIconHtml}${resName}: 약 ${formatKoreanNumber(pickupPulls * costUnit)}개</div></div>
 <div style="background:rgba(244,63,94,0.12); border:1.5px solid #f43f5e; border-radius:12px; padding:14px;"><div style="font-size:13px; color:#fda4af; font-weight:800;">상시(통상) 소환 시 (${poolSize}종 균등)</div><div style="font-size:26px; font-weight:900; color:#fb7185; margin:6px 0;">${normalPulls >0 ? normalPulls.toLocaleString() + '회': '소환 불가(0%)'}</div><div style="font-size:14.5px; color:#cbd5e1; font-weight:800;">필요 ${resIconHtml}${resName}: ${normalPulls >0 ? '약 '+ formatKoreanNumber(normalPulls * costUnit) + '개': '-'}</div></div>
        </div>
      </div>`;
    } else {
      resBox.innerHTML = `<div class="result-dashboard">
        <div class="res-label">[${selectedTargetItem.name}] 부족 수량 ${needCnt}장 통상 소환 기댓값 (${poolSize}종 균등)</div>
        <div class="res-value">${rProb > 0 ? normalPulls.toLocaleString() + '회' : '현재 소환레벨 등장 불가(0%)'}</div>
        <div style="margin-bottom:8px; font-size:18px; font-weight:800; color:#fde047;">필요 ${resIconHtml}${resName}: ${rProb > 0 ? '약 ' + formatKoreanNumber(normalPulls * costUnit) + '개' : '-'}</div>
        <div class="res-sub"><span>단일 저격 확률: <strong>${(singleNormalProb * 100).toFixed(5)}%</strong></span><span>|</span><span>필요 추가 장수: <strong>${needCnt}장</strong></span></div>
      </div>`;
    }
  }

  function renderSummonRatesTable() {
    const tbody = document.getElementById('summon_rates_table_tbody');
    if (!tbody) return;
    const lv = parseInt(document.getElementById('sum_common_level')?.value || '10', 10);
    document.getElementById('summon_rates_table_badge').innerText = `Lv.${lv} 기준`;
 document.getElementById('summon_rates_table_title').innerText = `공식 ${document.getElementById('summon_active_badge')?.innerText || '소환'} 확률표`;
    const rates = (SUMMON_RATES[currentNewbieCat] || {})[lv] || {};
    const isEquip = (currentNewbieCat === 'equip');
    tbody.innerHTML = [
      { key: "mythic", name: "신화", cls: "grade-mythic" }, { key: "legend", name: "전설", cls: "grade-legend" },
      { key: "unique", name: "특급", cls: "grade-unique" }, { key: "advanced", name: "상급", cls: "grade-advanced" },
      { key: "middle", name: "중급", cls: "grade-middle" }, { key: "normal", name: "하급", cls: "grade-normal" }
    ].filter(r => rates[r.key] !== undefined).map(r => {
      const p = rates[r.key];
      const pPct = (p * 100).toFixed(p > 0 && p < 0.001 ? 3 : (p > 0 && p < 0.01 ? 2 : 1)) + "%";
      return `<tr><td><span class="grade-badge ${r.cls}">${r.name}</span></td><td style="font-weight:700; color:#ffffff;">${pPct}</td><td style="color:#94a3b8;">${isEquip ? '40%' : '-'}</td><td style="color:#94a3b8;">${isEquip ? '30%' : '-'}</td><td style="color:#94a3b8;">${isEquip ? '20%' : '-'}</td><td style="color:#94a3b8;">${isEquip ? '10%' : '-'}</td></tr>`;
    }).join('');
  }
