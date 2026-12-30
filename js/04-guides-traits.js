// =========================================================================
  // [SECTION 14] 직업별 세팅 가이드 (극초반 · 각성 우선순위 · 전환 · 스킬 · 영웅 · 정령)
  // =========================================================================
  let currentGuideType = 'skill'; // 'early' | 'transition' | 'transition_beta' | 'awakening_order' | 'skill' | 'hero' | 'spirit' | 'trait'
  let guideBuildTab = 'skill';  // 'skill' | 'hero'
  let guideBuildStep = 1;       // 1 | 2 | 3 | 4 (차수 라디오)
  let guideSpiritStep = 1;      // 1 | 2 | 3 | 4 | 5 (정령 단계 라디오)

  let hasElemCreate10 = false;
  function toggleElemCreate10(checked) {
    hasElemCreate10 = Boolean(checked);
    renderBuildGuideContent();
  }
  function buildElemCreate10ToggleHtml(subDesc) {
    return `<label class="cond-toggle-row" style="margin-bottom:14px; padding:11px 14px; border:2px solid ${hasElemCreate10?'#f43f5e':'#475569'}; background:${hasElemCreate10?'linear-gradient(90deg, rgba(244,63,94,0.22) 0%, #161026 100%)':'linear-gradient(90deg, rgba(30,41,59,0.75) 0%, #0f172a 100%)'}; box-shadow:${hasElemCreate10?'0 0 16px rgba(244,63,94,0.35)':'none'};">
      <input type="checkbox" class="neon-toggle-input" ${hasElemCreate10?'checked':''} onchange="toggleElemCreate10(this.checked)">
      <div style="display:flex; align-items:center; gap:11px; flex:1; min-width:0;">
        <div class="icon-clean-wrap" style="width:44px; height:44px; border-radius:10px; border:2px solid ${hasElemCreate10?'#fde047':'#64748b'}; flex-shrink:0; background:#090e1a;">
          <div class="icon-stars-top">${getBreakStarHtml(10)}</div>
          <img src="images/elem_create.jpg" alt="원소창조" onerror="this.onerror=null;this.src='images/elem_create.png';">
        </div>
        <div style="min-width:0;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <strong style="font-size:13.5px; color:#ffffff;">고대 패시브 [원소창조 10돌파] 보유</strong>
            <span class="grade-badge" style="background:${hasElemCreate10?'#e11d48':'#1e293b'}; color:${hasElemCreate10?'#fef08a':'#94a3b8'}; border:1px solid ${hasElemCreate10?'#fde047':'#475569'};">${hasElemCreate10?'ON · 열상/과부하/공포 +700% (881배!)':'OFF · 미보유 (111배)'}</span>
          </div>
          <div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">${subDesc}</div>
        </div>
      </div>
      <div class="neon-toggle-right"><span class="neon-toggle-track"><span class="neon-toggle-thumb"></span></span></div>
    </label>`;
  }
  
  function buildElemCreate10BlueBannerHtml(descText) {
    return `<div style="margin-bottom:14px; padding:11px 14px; border-radius:11px; border:1.5px solid #38bdf8; border-left:4px solid #0ea5e9; background:linear-gradient(90deg, rgba(14,165,233,0.2) 0%, #0f172a 100%); display:flex; align-items:center; gap:11px; box-shadow:0 4px 14px rgba(14,165,233,0.18);">
      <div class="icon-clean-wrap" style="width:42px; height:42px; border-radius:9px; border:1.5px solid #7dd3fc; flex-shrink:0; background:#090e1a;">
        <div class="icon-stars-top">${getBreakStarHtml(10)}</div>
        <img src="images/elem_create.jpg" alt="원소창조" onerror="this.onerror=null;this.src='images/elem_create.png';">
      </div>
      <div style="min-width:0; line-height:1.45;">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <strong style="font-size:13px; color:#e0f2fe;">고대 패시브 [원소창조 10돌파] 시너지 안내</strong>
          <span class="mini-tag" style="background:#0284c7; color:#ffffff; font-size:10px; padding:1.5px 6px;">열상·과부하·공포 +700% (881배)</span>
        </div>
        <div style="font-size:11.5px; color:#bae6fd; margin-top:2px;">${descText}</div>
      </div>
    </div>`;
  }

  function selectGuideBuildTab(tab) { guideBuildTab = tab; renderBuildGuideContent(); }
  function selectGuideBuildStep(step) { guideBuildStep = step; renderBuildGuideContent(); }
  function selectGuideSpiritStep(step) { guideSpiritStep = step; renderBuildGuideContent(); }

  let guideJob = 'reaper';
  let guideElem = 'fire';

  let awkGuideJob = 'reaper';
  let awkGuideElem = 'fire';
  let awkSubView = 'hub';
  let awkSlotReaperState = 'pre80_blast';

  const JOB_NAMES_FULL = {
    reaper: { title: "사신 (대사신 / 소울리퍼 / 그림리퍼)", icon: "images/reaper.png", color: "#f43f5e", c1: "사신", c2: "대사신", c3: "소울리퍼", c4: "그림리퍼" },
    mage:   { title: "아크메이지 (미스틱 / 제네시스 / 슈프림)", icon: "images/mystic.png", color: "#38bdf8", c1: "아크메이지", c2: "미스틱", c3: "제네시스", c4: "슈프림" },
    lord:   { title: "오버로드 (다크로드 / 팬텀 / 오버로드 / 소울이터)", icon: "images/overload.png", color: "#a855f7", c1: "다크로드", c2: "팬텀", c3: "오버로드", c4: "소울이터" }
  };

  const GUIDE_UNIT_MULT_BADGE_MAP = {
    '오버드라이브': '패시브 효율 대폭 증폭',
    '크림슨 웨이브': '1각 67.5배 · 3각 423.6배',
    '엘리멘탈 차지': '1각 43배 · 3각 251배',
    '환영나비': '1각 21배 · 3각 241배',
    '썬더 오빗': '1각 42.9배 · 3각 267.4배',
    '보이드 펄스': '1각 42.9배 · 3각 267.4배',
    '지옥불베기': '1각 17.5배 · 3각 147.3배',
    '불벼락': '3각 111배 (원소창조 881배)',
    '뇌전검무': '3각 111배 (원소창조 881배)',
    '암흑붕괴': '3각 111배 (원소창조 881배)',
    '그림자 포효': '1각 21배 · 3각 111배',
    '플레임 펄스': '1각 11배 · 2각 61배 · 3각 301배',
    '썬더 펄스': '1각 11배 · 2각 61배 · 3각 301배',
    '다크 펄스': '1각 11배 · 2각 61배 · 3각 301배',
    '원소돌파': '1각 6배 · 3각 51배',
    '심판의 인장': '명함~3각 최종피해 버프',
    '전투태세': '공격력 +9,800% · 이속 +60%',
    '집중모드': '크리티컬 피해 +200%',
    '플레어 필라': '3차 화염 주력 딜링기',
    '볼트 스파이럴': '3차 번개 주력 딜링기',
    '블랙 베일': '3차 어둠 주력 딜링기',
    '블레이즈 이럽션': '4차 화염 종결 딜링기',
    '플라즈마 이럽션': '4차 번개 종결 딜링기',
    '어비스 이럽션': '4차 어둠 종결 딜링기',
    '나리타': '3각 상시 501배 (필수)',
    '셀렌': '1각 17.5배 · 3각 883.5배',
    '카엔': '1각 42.9배 · 3각 267.4배',
    '카엘': '1각 17.5배 · 3각 147.3배',
    '백운귀': '3각 상시 501배 (시너지300+)',
    '엘리시아': '영원 과성장 1번 슬롯 핵심',
    '솔라리스': '9돌 16배 · 3각 391배',
    '이그니스': '1각 4배 · 2각 16배 · 3각 391배',
    '제논': '1각 4배 · 2각 16배 · 3각 391배',
    '다미안': '1각 4배 · 2각 16배 · 3각 391배',
    '플레어': '9돌 8배 · 3각 106배',
    '프레이야': '9돌 8배 · 3각 106배',
    '엘리제': '9돌 8배 · 3각 106배',
    '케인': '1각 11배 · 2각 41배 · 3각 101배',
    '루비': '1각 21배 · 3각 121배(격화 161배)',
    '세리아': '1각 2.5배 · 3각 19.5배',
    '현묵': '1각 31배 · 2각 121배 · 3각 421배',
    '현야': '1각 31배 · 2각 121배 · 3각 421배 (4차)',
    '불벼락(극)': '1각 98.5배 · 3각 619.8배',
    '뇌전검무(극)': '1각 98.5배 · 3각 619.8배',
    '암흑 붕괴(극)': '1각 98.5배 · 3각 619.8배',
    '칼리아': '3차 화염 주력 딜영웅',
    '카이렌': '3차 번개 주력 딜영웅',
    '모르반': '3차 어둠 주력 딜영웅',
    '화련': '4차 화염 종결 딜영웅',
    '청운': '4차 번개 종결 딜영웅',
    '자월': '4차 어둠 종결 딜영웅'
  };

  function makeGuideSlotHtml(name, tagText, noteText, isSkill, styleType, awkNum = 0) {
    const cleanName = (typeof ssGetCleanUnitName === 'function') ? ssGetCleanUnitName(name) : (name || '').split('(')[0].trim();
    const fileKey = (isSkill ? SKILL_ICON_MAP : HERO_ICON_MAP)[cleanName] || null;
    const cls = styleType === 'fix' ? 'core-fix' : (styleType === 'future' ? 'future-4th' : 'flex-pick');
    const tagBg = styleType === 'fix' ? '#e11d48' : (styleType === 'future' ? '#ca8a04' : '#0284c7');
    const imgHtml = fileKey
 ? `<img src="images/${fileKey}.png"alt="${cleanName}"onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${fileKey}.jpg';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${fileKey}.PNG';}else if(this.dataset.f==2){this.dataset.f=3;this.src='images/${fileKey}.JPG';}else{this.onerror=null;this.parentElement.innerHTML='';}">`
      : `<span>${isSkill ? shkIco('bolt','is-light is-solo') : shkIco('users','is-dark is-solo')}</span>`;
    const awkOverlay = awkNum > 0 ? `<div class="icon-stars-top is-awk">${getAwkStarHtml(awkNum)}</div>` : '';

    let comboPartnerHtml = '', subSuffix = '';
    if (!isSkill && cleanName === '루비') {
      const isEndRuby = (currentGuideType === 'job_build' && guideBuildStep >= 4);
      if (isEndRuby) {
        subSuffix = ' <small style="color:#fde047;">(+별·달·해)</small>';
        comboPartnerHtml = `<span style="font-size:12px; font-weight:900; color:#fde047; margin:0 2px;">+</span><div style="width:44px; height:44px; border-radius:10px; background:linear-gradient(135deg, #facc15 0%, #38bdf8 50%, #f43f5e 100%); padding:1.5px; display:flex; align-items:center; justify-content:center; margin-bottom:6px;"><div style="width:100%; height:100%; background:#0f172a; border-radius:8.5px; display:flex; flex-direction:column; align-items:center; justify-content:center; line-height:1.1;"><span style="font-size:8.5px; color:#fda4af; font-weight:800;">불멸 3셋</span><span style="font-size:10.5px; color:#fef08a; font-weight:900;">별·달·해</span></div></div>`;
      } else {
        subSuffix = ' <small style="color:#67e8f9;">(+격화)</small>';
        comboPartnerHtml = `<span style="font-size:12px; font-weight:900; color:#fde047; margin:0 2px;">+</span><div style="width:44px; height:44px; border-radius:10px; background:linear-gradient(135deg, #06b6d4 0%, #10b981 50%, #f43f5e 100%); padding:1.5px; display:flex; align-items:center; justify-content:center; margin-bottom:6px;"><div style="width:100%; height:100%; background:#0f172a; border-radius:8.5px; display:flex; flex-direction:column; align-items:center; justify-content:center; line-height:1.1;"><span style="font-size:8.5px; color:#67e8f9; font-weight:800;">고·영·불</span><span style="font-size:11px; color:#ffffff; font-weight:900;">격화룬</span></div></div>`;
      }
    } else if (!isSkill && cleanName === '솔라리스') {
      subSuffix = ' <small style="color:#fde047;">(+오버3각)</small>';
 comboPartnerHtml = `<span style="font-size:12px; font-weight:900; color:#fde047; margin:0 2px;">+</span><div class="build-slot-thumb icon-clean-wrap"style="border-color:#f59e0b; position:relative;"><div class="icon-stars-top is-awk">★★★</div><img src="images/overdrive.png"alt="오버드라이브"onerror="this.onerror=null; this.src='images/overdrive.PNG'; this.onerror=function(){this.parentElement.innerHTML='';};"></div>`;
    } else if (!isSkill && cleanName === '엘리시아') {
      subSuffix = ' <small style="color:#34d399;">(+과성장)</small>';
      comboPartnerHtml = `<span style="font-size:12px; font-weight:900; color:#fde047; margin:0 2px;">+</span><div style="width:44px; height:44px; border-radius:10px; background:linear-gradient(135deg, #06b6d4 0%, #10b981 100%); padding:1.5px; display:flex; align-items:center; justify-content:center; margin-bottom:6px;"><div style="width:100%; height:100%; background:#0f172a; border-radius:8.5px; display:flex; flex-direction:column; align-items:center; justify-content:center; line-height:1.1;"><span style="font-size:8.5px; color:#34d399; font-weight:800;">고대·영원</span><span style="font-size:11px; color:#ffffff; font-weight:900;">과성장</span></div></div>`;
    }

    const typeStr = isSkill ? 'skill' : 'hero';
    const userSp = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName(typeStr, cleanName) : null;
    const tipBrk = (userSp && userSp.owned) ? userSp.brk : 10;
    const tipAwk = (userSp && userSp.owned) ? userSp.awk : (awkNum > 0 ? awkNum : 3);
    const safeClean = cleanName.replace(/'/g, "\\'");
    const multBadgeTxt = GUIDE_UNIT_MULT_BADGE_MAP[cleanName] || '';
    let multBadgeHtml = multBadgeTxt
      ? `<div style="margin-top:3px; padding:1.5px 6px; border-radius:5px; background:rgba(16,185,129,0.16); border:1px solid rgba(52,211,153,0.45); color:#6ee7b7; font-size:10px; font-weight:800; line-height:1.25;">${multBadgeTxt}</div>`
      : '';

    if (!isSkill && cleanName === '솔라리스') {
      // 솔라리스 단독(9돌 16배 · 3각 391배) vs 오버드라이브 동시 사용 시(패시브 1칸 환산 + 내 보유 스펙 계산)
      const mySol = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName('hero', '솔라리스') : null;
      const myOv  = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName('skill', '오버드라이브') : null;
      const calcSolM = (b, a) => b < 9 ? 1.5 : (1 + 15 * (1 + (a >= 1 ? 2 : 0) + (a >= 2 ? 6 : 0) + (a >= 3 ? 17 : 0)));
      const calcOvM  = (b, a) => {
        const lv = calcAutoUnionLevel(b, a);
        const base = 50 + 2.5 * lv;
        const inc = 1 + (b >= 3 ? 0.5 : 0) + (b >= 9 ? 2.0 : 0) + (b >= 10 ? 3.0 : 0);
        const amp = 1 + (a >= 1 ? 1.0 : 0) + (a >= 2 ? 2.3 : 0) + (a >= 3 ? 5.0 : 0);
        return 1 + (base * inc * amp) / 100;
      };
      const maxSol = 391, maxOv1 = calcOvM(10, 3); // 303.25배 (패시브 1칸 기준)
      const maxComb1 = maxSol * maxOv1;            // 약 11.86만배 (패시브 1칸 환산)
      let mySpecLine = '';
      if (mySol?.owned && myOv?.owned) {
        const ms = calcSolM(mySol.brk, mySol.awk);
        const mo = calcOvM(myOv.brk, myOv.awk);
        mySpecLine = `<div style="margin-top:2px; padding-top:2px; border-top:1px dashed rgba(250,204,21,0.35); color:#fde047;">내 스펙: 단독 ${ms.toFixed(0)}배 × 옵드(1칸) ${mo.toFixed(1)}배 = <strong>${formatKoreanNumber(Math.round(ms * mo))}배</strong></div>`;
      }
      multBadgeHtml = `<div style="margin-top:4px; padding:4px 6px; border-radius:6px; background:rgba(15,23,42,0.72); border:1px solid rgba(52,211,153,0.45); font-size:9.5px; line-height:1.38; text-align:left; width:100%;">
        <div style="color:#6ee7b7; font-weight:800;">• 솔라리스 단독 배율: 9돌 16배 · 3각 391배</div>
        <div style="color:#7dd3fc; font-weight:800;">• 오버3각 동시 사용: 1패시브 환산 <strong>약 ${formatKoreanNumber(Math.round(maxComb1))}배</strong> <span style="opacity:0.85;">(391×303배 · 5고패 동시증폭)</span></div>
        ${mySpecLine}
      </div>`;
    }

    return `<div class="build-slot-item deck-qcard-tip ${cls}" style="cursor:pointer;"
      onclick="showDeckTooltip(event,'${typeStr}','${safeClean}',${tipBrk},${tipAwk})"
      onmouseenter="showDeckTooltip(event,'${typeStr}','${safeClean}',${tipBrk},${tipAwk})"
      onmousemove="moveDeckTooltip(event)"
      onmouseleave="hideDeckTooltip()">
      <span class="build-slot-tag" style="background:${tagBg}; color:#fff;">${tagText}</span>
      <div style="display:flex; align-items:center; justify-content:center;"><div class="build-slot-thumb icon-clean-wrap">${awkOverlay}${imgHtml}</div>${comboPartnerHtml}</div>
      <div class="build-slot-name">${cleanName}${subSuffix}</div>
      ${multBadgeHtml}
      <div class="build-slot-note">${noteText}</div>
    </div>`;
  }

  function setAwkSlotReaperState(stateVal) { awkSlotReaperState = stateVal; renderBuildGuideContent(); }
  function changeAwkGuideJob(jVal) { awkGuideJob = jVal; renderBuildGuideContent(); }
  function changeAwkGuideElem(eVal) { awkGuideElem = eVal; renderBuildGuideContent(); }

 // 스킬 & 영웅 통합 3각성 가이드 전용 고퀄리티 SVG 생성 함수 ( 이모티콘 대체)
  function getAwkSkillHeroSvg() {
    return `
      <svg width="36" height="36" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 0 7px rgba(129,140,248,0.85));">
        <defs>
          <linearGradient id="awkSHBg" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stop-color="#38bdf8"/><stop offset="0.5" stop-color="#818cf8"/><stop offset="1" stop-color="#c084fc"/>
          </linearGradient>
          <linearGradient id="awkSHCore" x1="14" y1="10" x2="30" y2="34" gradientUnits="userSpaceOnUse">
            <stop stop-color="#ffffff"/><stop offset="0.5" stop-color="#bae6fd"/><stop offset="1" stop-color="#818cf8"/>
          </linearGradient>
        </defs>
        <!-- 외곽 마법진 팔각 오라 -->
        <polygon points="22,2 30,6 38,6 38,14 42,22 38,30 38,38 30,38 22,42 14,38 6,38 6,30 2,22 6,14 6,6 14,6" stroke="url(#awkSHBg)" stroke-width="1.4" fill="rgba(79,70,229,0.18)"/>
        <!-- 중앙 승천 각성 검 + 방패 실루엣 -->
        <path d="M22 7L27 17L35 22L27 27L22 37L17 27L9 22L17 17L22 7Z" fill="url(#awkSHCore)" stroke="#e0f2fe" stroke-width="1.2" stroke-linejoin="round"/>
        <!-- 3각성(★★★)을 상징하는 3개의 빛나는 노바 다이아 -->
        <polygon points="22,15 24.5,19.5 22,24 19.5,19.5" fill="#1e1b4b"/>
        <circle cx="15" cy="11" r="1.8" fill="#7dd3fc"/>
        <circle cx="29" cy="11" r="1.8" fill="#c084fc"/>
        <circle cx="22" cy="5.5" r="2" fill="#ffffff"/>
      </svg>
    `;
  }

  const AWK_1ST_WARN_HIDE_KEY = 'shk_awk_1st_warn_hide_v1';
  let awk1stWarnSeenThisSession = false;

  function openAwk1stWarnModal() {
    const el = document.getElementById('awk_1st_warn_modal_overlay');
    if (el) el.style.display = 'flex';
  }

  function closeAwk1stWarnModal(neverShowAgain = false) {
    awk1stWarnSeenThisSession = true;
    if (neverShowAgain) {
      try { localStorage.setItem(AWK_1ST_WARN_HIDE_KEY, '1'); } catch (e) {}
    }
    const el = document.getElementById('awk_1st_warn_modal_overlay');
    if (el) el.style.display = 'none';
  }

  function openAwkSubView(viewName) {
    awkSubView = viewName;
    const floatTxt = document.getElementById("floating_back_text");
    if (floatTxt) {
      if (viewName === 'hub') {
        floatTxt.innerText = (currentGuideOrigin === 'helpers') ? "도우미 모음으로 돌아가기" : "가이드 목록으로 돌아가기";
      } else {
        floatTxt.innerText = "각성 도우미 메뉴로 돌아가기";
      }
    }
    renderBuildGuideContent();
    if (viewName === 'skill_hero_awk' && !awk1stWarnSeenThisSession) {
      let hideForever = false;
      try { hideForever = (localStorage.getItem(AWK_1ST_WARN_HIDE_KEY) === '1'); } catch (e) {}
      if (!hideForever) openAwk1stWarnModal();
    }
  }

  function openAwakeningHelperFromHub() {
    currentMainMode = 'helpers';
    openSpecialGuideDetail('awakening_order');
    currentGuideOrigin = 'helpers';
    document.getElementById("floating_back_text").innerText = "도우미 모음으로 돌아가기";
  }

  function jumpToPassiveSlotGuide(targetJob) {
    currentMainMode = 'helpers';
    currentGuideOrigin = 'helpers';
    currentGuideType = 'awakening_order';
    awkGuideJob = targetJob || guideJob || 'reaper';
    awkGuideElem = guideElem || 'fire';
    awkSubView = 'passive_slot';

    document.getElementById("mode_deep_container").style.display = "none";
    document.getElementById("mode_newbie_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "block";
    document.getElementById("guides_hub_view").style.display = "none";
    document.getElementById("guides_detail_view").style.display = "block";
    document.getElementById("guide_job_inner_controls").style.display = "none";
    document.getElementById("guide_job_header_icon").style.display = "none";
    document.getElementById("btn_mode_helpers")?.classList.add("active");
    document.getElementById("btn_mode_guides")?.classList.remove("active");
    document.getElementById("btn_mode_calcs")?.classList.remove("active");

 document.getElementById("guide_view_title").innerText = "각성 우선순위 & 패시브 세팅 가이드";
    document.getElementById("guide_view_badge").innerText = "1~3고패 슬롯 교체표";
    document.getElementById("guide_view_subtitle").innerText = "고대 패시브 제작 단계별(0고패 ➔ 1고패 ➔ 2고패 ➔ 3고패) 패시브 5슬롯 장착 가이드입니다.";

    document.getElementById("floating_back_btn").style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "none";
    document.getElementById("floating_back_text").innerText = "각성 가이드 메뉴로 돌아가기";

    renderBuildGuideContent();
  }

  function jumpToAncientRecipeGuide() {
    currentMainMode = 'helpers';
    currentGuideOrigin = 'helpers';
    currentGuideType = 'awakening_order';
    awkGuideJob = guideJob || 'reaper';
    awkGuideElem = guideElem || 'fire';
    awkSubView = 'recipe';

    document.getElementById("mode_deep_container").style.display = "none";
    document.getElementById("mode_newbie_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "block";
    document.getElementById("guides_hub_view").style.display = "none";
    document.getElementById("guides_detail_view").style.display = "block";
    document.getElementById("guide_job_inner_controls").style.display = "none";
    document.getElementById("guide_job_header_icon").style.display = "none";
    document.getElementById("btn_mode_helpers")?.classList.add("active");
    document.getElementById("btn_mode_guides")?.classList.remove("active");
    document.getElementById("btn_mode_calcs")?.classList.remove("active");

 document.getElementById("guide_view_title").innerText = "각성 우선순위 & 패시브 세팅 가이드";
    document.getElementById("guide_view_badge").innerText = "1~3순위 고패 제작식";
    document.getElementById("guide_view_subtitle").innerText = "직업별 1~3순위 고대 패시브 제작 조합식과 필요 각성석 가이드입니다.";

    document.getElementById("floating_back_btn").style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "none";
    document.getElementById("floating_back_text").innerText = "각성 도우미 메뉴로 돌아가기";
    renderBuildGuideContent();
  }

  function openSpecialGuideDetail(type) {
    const _ec = document.getElementById("mode_encyclopedia_container"); if (_ec) _ec.style.display = "none";
    const _sd = document.getElementById("mode_stage_diag_container"); if (_sd) _sd.style.display = "none";
    currentGuideOrigin = 'guides';
    currentGuideType = type;
    document.getElementById("mode_deep_container").style.display = "none";
    document.getElementById("mode_newbie_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "block";
    document.getElementById("guides_hub_view").style.display = "none";
    document.getElementById("guides_detail_view").style.display = "block";
    document.getElementById("guide_job_inner_controls").style.display = "none";
    document.getElementById("guide_job_header_icon").style.display = "none";

    document.getElementById("floating_back_btn").style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "none";
    document.getElementById("floating_back_text").innerText = "가이드 목록으로 돌아가기";

    const meta = {
 early: { t:"5,000렙 이후 극초반 스킬 & 영웅 세팅", b:"Lv.5,000+ 입문", s:"캐릭터 5,000레벨 달성 후 해금되는 스킬 5번째 칸과 영웅 4번째 칸의 정석 세팅 빌드입니다."},
 awakening_order: { t:"각성 우선순위 & 패시브 세팅 가이드", b:"0순위 고패 & 패시브 편성", s:"원하시는 가이드를 아래 배너에서 선택하세요. (초반 각성석 0순위는 무조건 1~3순위 고대 패시브 제작입니다!)"},
 transition: { t:"사신 ➔ 아크메이지 전환 완벽 가이드", b:"직업 전환 타이밍", s:"초반 사신으로 시작해 3차 전직 이후 아크메이지(제네시스)로 공백 없이 넘어가는 핵심 로드맵입니다."},
 transition_beta: { t:"내가 사신에서 아크메이지로 갈아탈 수 있을까?", b:"v.1.0.0 · 전환 판정기", s:"내 주속성과 체크리스트, 유니온·소울커넥트 스펙을 비교해 아크메이지 전환 가능 여부를 즉시 판정합니다."}
    }[type];

    if (type === 'awakening_order') { awkGuideJob = 'reaper'; awkSubView = 'hub'; }
    if (meta) {
      document.getElementById("guide_view_title").innerText = meta.t;
      document.getElementById("guide_view_badge").innerText = meta.b;
      document.getElementById("guide_view_subtitle").innerText = meta.s;
    }

    renderBuildGuideContent();
  }

  function openCategoryGuideDirect(catType) {
    const _ec = document.getElementById("mode_encyclopedia_container"); if (_ec) _ec.style.display = "none";
    const _sd = document.getElementById("mode_stage_diag_container"); if (_sd) _sd.style.display = "none";
    if (catType === 'skill' || catType === 'hero') {
      guideBuildTab = catType;
      catType = 'job_build';
    }
    currentGuideOrigin = (catType === 'trait') ? 'helpers' : 'guides';
    currentGuideType = catType;
    document.getElementById("mode_deep_container").style.display = "none";
    document.getElementById("mode_newbie_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "block";
    document.getElementById("guides_hub_view").style.display = "none";
    document.getElementById("guides_detail_view").style.display = "block";

    document.getElementById("floating_back_btn").style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "none";
    document.getElementById("floating_back_text").innerText = (catType === 'trait') ? "도우미 모음으로 돌아가기" : "가이드 목록으로 돌아가기";

    const innerCtrl = document.getElementById("guide_job_inner_controls");
    const jobBox = document.getElementById("guide_job_switch_box");
    const gridEl = document.getElementById("guide_job_elem_grid");
    const promptTxt = document.getElementById("guide_banner_prompt_text");
    innerCtrl.style.display = "block";

    if (catType === 'spirit') {
      jobBox.style.display = "none";
      gridEl.style.gridTemplateColumns = "1fr";
      promptTxt.innerText = "내 주속성을 선택하세요 (화염 / 번개 / 어둠)";
    } else {
      jobBox.style.display = "block";
      gridEl.style.gridTemplateColumns = "";
      promptTxt.innerText = "내 직업과 주속성을 선택하세요 (클릭 시 색상 및 세팅 즉시 전환)";
    }

    if (catType === 'trait') currentTraitTabStep = 0;
    updateJobHeaderAndTabs();
    renderBuildGuideContent();
  }

  function openTraitHelperFromHub() {
    currentMainMode = 'helpers';
    openCategoryGuideDirect('trait');
  }

  function updateJobHeaderAndTabs() {
    const jMeta = JOB_NAMES_FULL[guideJob];
    const headerIcon = document.getElementById("guide_job_header_icon");
    ['reaper', 'mage', 'lord'].forEach(k => document.getElementById('g_job_' + k)?.classList.toggle('selected', k === guideJob));
    ['fire', 'light', 'dark'].forEach(k => document.getElementById('g_elem_' + k)?.classList.toggle('selected', k === guideElem));

    if (currentGuideType === 'spirit') {
      headerIcon.src = "images/main_spirit.png"; headerIcon.style.display = "inline-block";
 document.getElementById("guide_view_title").innerText = "속성별 정령 5단계 세팅 가이드";
      document.getElementById("guide_view_badge").innerText = "1~5단계 라디오 선택";
      document.getElementById("guide_view_subtitle").innerText = "주속성과 진행 단계(1~5단계)를 라디오 버튼으로 선택하여 리더와 서포터 정석 배치를 확인하세요.";
    } else if (currentGuideType === 'job_build' || currentGuideType === 'skill' || currentGuideType === 'hero') {
      headerIcon.src = jMeta.icon; headerIcon.style.display = "inline-block";
 document.getElementById("guide_view_title").innerText = `${jMeta.title} - 스킬 & 영웅 종합 공략`;
      document.getElementById("guide_view_badge").innerText = "1차 ~ 4차 종합 세팅";
 document.getElementById("guide_view_subtitle").innerText = "아래 라디오 버튼에서 [1~4차 전직]과 [스킬 / 영웅]을 선택하면 맞춤형 편성이 즉시 전환됩니다.";
    } else if (currentGuideType === 'trait') {
      headerIcon.src = jMeta.icon; headerIcon.style.display = "inline-block";
 document.getElementById("guide_view_title").innerText = `${jMeta.title} - 1~4차 전직 특성 도우미`;
      document.getElementById("guide_view_badge").innerText = currentTraitTabStep === 0 ? "1차 ~ 4차 특성 선택" : `${currentTraitTabStep}차 전직 특성`;
      document.getElementById("guide_view_subtitle").innerText = currentTraitTabStep === 0
        ? "내 직업과 주속성을 확인한 뒤, 아래에서 확인하실 전직 차수(1차 ~ 4차)를 선택하세요."
        : "레벨 버튼을 클릭하면 해금 슬롯과 등급별 테두리 색상 및 최적 특성이 즉시 반영됩니다.";
    }
  }

  function renderBuildGuideContent() {
    const body = document.getElementById("guide_dynamic_body");
    if (!body) return;

    // 1) 극초반 스킬 & 영웅 빌드
    if (currentGuideType === 'early') {
      const forbiddenHtml = [
        { name:"불벼락", img:"fire_light" }, { name:"뇌전검무", img:"light_sword" }, { name:"암흑붕괴", img:"dark_des" },
        { name:"그림자 포효", img:"shadow_roar" }, { name:"환영나비", img:"butter" }
      ].map(sk => `<div style="display:inline-flex; align-items:center; gap:6px; background:rgba(15,23,42,0.85); border:1px solid #ef4444; border-radius:8px; padding:4px 9px;">
        <img src="images/${sk.img}.png" alt="${sk.name}" style="width:24px; height:24px; border-radius:5px; object-fit:cover;" onerror="this.style.display='none';">
 <span style="font-size:12px; font-weight:800; color:#fecdd3;">${sk.name}</span><span style="font-size:10px; color:#f87171;">(9돌 전 )</span>
      </div>`).join('');

      body.innerHTML = `
        <div class="stage-build-card" style="border-left-color:#f59e0b;">
 <div class="stage-build-header"><span class="stage-build-title">극초반 스킬 세팅 (기본 4슬롯 ➔ 5슬롯 확장)</span><span class="grade-badge grade-ancient">Lv.5,000+ 입문</span></div>
 <div style="font-size:12.5px; font-weight:800; color:#cbd5e1; margin-bottom:6px;">기본 4슬롯 필수 장착:</div>
          <div class="build-slot-grid">
            ${makeGuideSlotHtml("전투태세", "특급 필수", "공격력/치명 버프", true, 'fix')}
            ${makeGuideSlotHtml("집중모드", "전설 필수", "치명타 피해 증가", true, 'fix')}
            ${makeGuideSlotHtml("불기둥", "특급 딜링", "확률형 공격 발동", true, 'flex')}
            ${makeGuideSlotHtml("신속베기", "특급 딜링", "타수 지원 발동", true, 'flex')}
          </div>
 <div style="font-size:12.5px; font-weight:800; color:#38bdf8; margin:16px 0 6px 0;">5번째 슬롯 확장 시 (스킬 소환 레벨 8 달성):</div>
 <div class="build-slot-grid"><div class="build-slot-item future-4th"style="grid-column: span 2; display:flex; align-items:center; flex-direction:row; padding:12px 16px; gap:16px;"><div style="font-size:32px;"></div><div style="text-align:left;"><span class="build-slot-tag"style="background:#ca8a04; color:#fff;">소환 Lv.8 달성</span><div style="font-size:14px; font-weight:800; color:#fda4af; margin:4px 0;">신화 스킬 택 1 (아래 9돌 미만 금지 스킬 제외!)</div><div style="font-size:11.5px; color:#94a3b8;">소환 레벨 8 달성 시 획득하는 딜링/버프형 신화 스킬 중 1개 장착</div></div></div></div>
          <div class="build-tip-box" style="margin-top:14px; border-color:#ef4444; background:rgba(239, 68, 68, 0.12); color:#fca5a5;">
            <div style="margin-bottom:8px;">${shkIco('warn','is-warn')}<strong>극초반 사용 금지 스킬 (9돌파 미만 시 기여도 0%):</strong><br>아래 스킬들은 <strong>최소 9돌파</strong> 전까지 딜 기여도가 없으므로 명함 단계에서는 <strong>절대 장착하지 마세요!</strong></div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">${forbiddenHtml}</div>
          </div>
        </div>
        <div class="stage-build-card" style="border-left-color:#eab308; margin-top:20px;">
 <div class="stage-build-header"><span class="stage-build-title">극초반 영웅 세팅 (기본 3슬롯 ➔ 4슬롯 확장)</span><span class="grade-badge grade-ancient">Lv.5,000+ 입문</span></div>
 <div style="font-size:12.5px; font-weight:800; color:#cbd5e1; margin-bottom:6px;">기본 3슬롯 필수 장착:</div>
          <div class="build-slot-grid">
            ${makeGuideSlotHtml("오로라", "전설 1티어", "초반 화염 디버퍼", false, 'fix')}
            ${makeGuideSlotHtml("바토리", "특급 감전", "번개 감전 부여", false, 'fix')}
            ${makeGuideSlotHtml("나찰", "특급 혼돈", "확률형 강타게이지+혼돈", false, 'fix')}
          </div>
 <div style="font-size:12.5px; font-weight:800; color:#38bdf8; margin:16px 0 6px 0;">4번째 슬롯 확장 시 (영웅 소환 레벨 8 달성):</div>
          <div class="build-slot-grid">
            ${makeGuideSlotHtml("셀렌", "★사신 필수/디버퍼", "사신 전용 필수 & 감전 디버퍼", false, 'fix')}
            ${makeGuideSlotHtml("엘리시아", "★과성장 핵심", "고대·영원 과성장 룬 세트", false, 'fix')}
            <div class="build-slot-item future-4th" style="justify-content:center;"><span class="build-slot-tag" style="background:#ca8a04; color:#fff;">기타 신화</span><div style="font-size:13px; font-weight:800; color:#fda4af; margin:10px 0 4px 0;">신화 영웅 택 1</div><div style="font-size:11px; color:#94a3b8;">소환 Lv.8 획득 영웅</div></div>
          </div>
          <div class="build-tip-box" style="margin-top:14px;">• <strong>셀렌:</strong> 강타 피해량 버프와 감전 상태이상을 동시에 제공하는 사신 1순위 필수 영웅입니다.<br>• <strong>엘리시아 (+고대·영원 과성장):</strong> 1번 슬롯에 배치하고 반지 룬 <strong>[과성장]</strong>과 함께 사용하면 폭발적인 버프 효율을 발휘합니다.<br>• <strong>초반 나찰 필수 이유:</strong> 쿨타임 없는 확률형 스킬로 강타 게이지를 수시로 채워줍니다.</div>
        </div>`;
      return;
    }

    // 2) 각성 우선순위 & 패시브 세팅 가이드
    if (currentGuideType === 'awakening_order') {
      const j1 = {
        reaper: { jobKr:"사신 (대사신/소울리퍼)", ancName:"강타의 대가", ancImg:"strike_master", desc:"강타 피해량 대폭 증가 (전 직업 최저 비용!)", m1:{ name:"강타 전문가", gradeKr:"상급", gradeCls:"grade-advanced", img:"strike_expert", cost:35500, costTxt:"3.55만" }, m2:{ name:"폭발준비", gradeKr:"전설", gradeCls:"grade-legend", img:"blast_ready", cost:125000, costTxt:"12.5만" } },
        mage:   { jobKr:"아크메이지 (미스틱/제네시스)", ancName:"마력광란", ancImg:"frenzy", desc:"스킬 피해량 +10,000%", m1:{ name:"마력폭주", gradeKr:"특급", gradeCls:"grade-unique", img:"mana_surge", cost:83000, costTxt:"8.3만" }, m2:{ name:"시간왜곡", gradeKr:"전설", gradeCls:"grade-legend", img:"time_warp", cost:125000, costTxt:"12.5만" } },
        lord:   { jobKr:"다크로드 (팬텀/오버로드)", ancName:"전투 통솔", ancImg:"command", desc:"영웅 스킬 피해량 +10,000%", m1:{ name:"전투지휘", gradeKr:"특급", gradeCls:"grade-unique", img:"battle_command", cost:83000, costTxt:"8.3만" }, m2:{ name:"전술가속", gradeKr:"전설", gradeCls:"grade-legend", img:"tactical_haste", cost:125000, costTxt:"12.5만" } }
      }[awkGuideJob] || {};
      const e3 = {
        fire:  { elemKr:"화염", ancName:"불길의 지배", ancImg:"elem_fire", desc:"화염 속성 피해 +20,000%", m1:{ name:"불길의 권능", gradeKr:"신화", gradeCls:"grade-mythic", img:"flame_power", cost:1150000, costTxt:"115만" } },
        light: { elemKr:"번개", ancName:"천둥의 진노", ancImg:"elem_light", desc:"번개 속성 피해 +20,000%", m1:{ name:"천둥의 격노", gradeKr:"신화", gradeCls:"grade-mythic", img:"thunder_rage", cost:1150000, costTxt:"115만" } },
        dark:  { elemKr:"어둠", ancName:"그림자 동화", ancImg:"elem_dark", desc:"어둠 속성 피해 +20,000%", m1:{ name:"그림자 침식", gradeKr:"신화", gradeCls:"grade-mythic", img:"shadow_erosion", cost:1150000, costTxt:"115만" } }
      }[awkGuideElem] || {};

      if (awkSubView === 'hub') {
        body.innerHTML = `<div style="display:flex; flex-direction:column; gap:12px;">
          <!-- 1. 고대 패시브 (1~3순위) 제작 로드맵 -->
          <div class="hub-card" onclick="openAwkSubView('recipe')" style="border:1.5px solid #38bdf8; background:linear-gradient(135deg, rgba(14,165,233,0.16) 0%, rgba(30,27,75,0.85) 100%); padding:16px 18px; box-shadow:0 4px 16px rgba(14,165,233,0.14);">
            <div class="hub-card-left" style="gap:14px;">
              <div class="hub-card-icon" style="width:48px; height:48px; border-color:#38bdf8; background:#0c4a6e;">
                <img src="images/ancient_passive.png" alt="0순위고패" onerror="this.onerror=null;this.src='images/strike_master.jpg';">
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:7px; margin-bottom:3px; flex-wrap:wrap;">
                  <span style="background:linear-gradient(135deg, #0284c7 0%, #2563eb 100%); color:#ffffff; font-size:11px; font-weight:900; padding:2px 8px; border-radius:6px; letter-spacing:0.3px;">1.</span>
                  <span class="hub-card-title" style="font-size:15.5px; margin:0; color:#f8fafc;">직업별 고대 패시브 (1~3순위) 제작 로드맵 &amp; 각성석</span>
                </div>
                <span class="hub-card-desc" style="color:#cbd5e1;">0순위 최우선! 무엇+무엇으로 만들고 각성석이 몇 개 드는지 한눈에 보기</span>
              </div>
            </div>
            <div class="hub-card-arrow" style="color:#38bdf8; font-weight:900;">➔</div>
          </div>

          <!-- 1.1 0~3고패 단계별 패시브 5슬롯 교체표 (1번의 하위 연동 메뉴 느낌으로 살짝 깊이감 있는 그라데이션) -->
          <div class="hub-card" onclick="openAwkSubView('passive_slot')" style="border:1.5px solid #6366f1; background:linear-gradient(135deg, rgba(59,130,246,0.16) 0%, rgba(49,46,129,0.82) 100%); padding:16px 18px; box-shadow:0 4px 16px rgba(99,102,241,0.14);">
            <div class="hub-card-left" style="gap:14px;">
              <div class="hub-card-icon" style="width:48px; height:48px; border-color:#818cf8; background:#1e1b4b;">
                <img src="images/main_passive.png" alt="패시브세팅" onerror="this.onerror=null;this.src='images/pierce.jpg';">
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:7px; margin-bottom:3px; flex-wrap:wrap;">
                  <span style="background:linear-gradient(135deg, #2563eb 0%, #4f46e5 100%); color:#ffffff; font-size:11px; font-weight:900; padding:2px 8px; border-radius:6px; letter-spacing:0.3px;">1.1</span>
                  <span class="hub-card-title" style="font-size:15.5px; margin:0; color:#f8fafc;">0고패 ➔ 1고패 ➔ 2고패 ➔ 3고패 패시브 5슬롯 장착 가이드</span>
                </div>
                <span class="hub-card-desc" style="color:#cbd5e1;">고패를 하나씩 만들 때마다 기존 패시브 중 무엇을 빼고 끼는지 확인!</span>
              </div>
            </div>
            <div class="hub-card-arrow" style="color:#818cf8; font-weight:900;">➔</div>
          </div>

          <!-- 2. 스킬 & 영웅 통합 3각성 우선순위 (이모티콘 제거 & 커스텀 SVG 함수 적용!) -->
          <div class="hub-card" onclick="openAwkSubView('skill_hero_awk')" style="border:1.5px solid #8b5cf6; background:linear-gradient(135deg, rgba(99,102,241,0.18) 0%, rgba(76,29,149,0.72) 100%); padding:16px 18px; box-shadow:0 4px 16px rgba(139,92,246,0.16);">
            <div class="hub-card-left" style="gap:14px;">
              <div class="hub-card-icon" style="width:48px; height:48px; border-color:#a78bfa; background:radial-gradient(circle at center, #312e81 0%, #090d16 100%);">
                ${getAwkSkillHeroSvg()}
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:7px; margin-bottom:3px; flex-wrap:wrap;">
                  <span style="background:linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); color:#ffffff; font-size:11px; font-weight:900; padding:2px 8px; border-radius:6px; letter-spacing:0.3px;">2.</span>
                  <span class="hub-card-title" style="font-size:15.5px; margin:0; color:#f8fafc;">스킬 &amp; 영웅 통합 3각성 우선순위 가이드</span>
                </div>
                <span class="hub-card-desc" style="color:#cbd5e1;">직업별 1순위~5순위 통합 추천 (착용 슬롯 골고루 1각 도배 정석 포함)</span>
              </div>
            </div>
            <div class="hub-card-arrow" style="color:#a78bfa; font-weight:900;">➔</div>
          </div>

          <!-- 3. 심화 공략: 5고패 완성 & 돌파·각성 순서 -->
          <div class="hub-card" onclick="openAwkSubView('endgame_5anc')" style="border:1.5px solid #a855f7; background:linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(88,28,135,0.78) 100%); padding:16px 18px; box-shadow:0 4px 16px rgba(168,85,247,0.18);">
            <div class="hub-card-left" style="gap:14px;">
              <div class="hub-card-icon" style="width:48px; height:48px; border-color:#c084fc; background:#3b0764;">
                <img src="images/ancient_mem.jpg" alt="5고패" onerror="this.onerror=null;this.src='images/elem_create.jpg';">
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:7px; margin-bottom:3px; flex-wrap:wrap;">
                  <span style="background:linear-gradient(135deg, #7c3aed 0%, #9333ea 100%); color:#ffffff; font-size:11px; font-weight:900; padding:2px 8px; border-radius:6px; letter-spacing:0.3px;">3.</span>
                  <span class="hub-card-title" style="font-size:15.5px; margin:0; color:#f8fafc;">[심화 공략] 5고패 완성 &amp; 돌파·각성 최적화 순서</span>
                </div>
                <span class="hub-card-desc" style="color:#cbd5e1;">졸업 유저용 [원소창조 10돌 ➔ 3·6·9 균등 돌파 ➔ 고대의 기억 각성] 정석 로드맵</span>
              </div>
            </div>
            <div class="hub-card-arrow" style="color:#c084fc; font-weight:900;">➔</div>
          </div>
        </div>`;
        return;
      }

      const topCtrl = `<div style="background:#131d33; border:1.5px solid #475569; border-radius:14px; padding:13px 15px; margin-bottom:14px;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
 <span style="font-size:13px; font-weight:900; color:#fde047;">각성 &amp; 패시브 단계 전환 (클릭 시 즉시 이동)</span>
 <button type="button"onclick="openAwkSubView('hub')"style="background:linear-gradient(135deg, #334155 0%, #1e293b 100%); border:1.5px solid #94a3b8; color:#f8fafc; padding:5px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">메뉴 선택 허브로</button>
        </div>
        <div class="radio-pill-group" style="margin-bottom:12px; padding-bottom:12px; border-bottom:1px dashed #334155;">
          <div class="radio-pill tier-step-1 ${awkSubView==='recipe'?'selected':''}" onclick="openAwkSubView('recipe')" style="padding:9px 8px; font-size:12.5px; font-weight:800;"><span style="opacity:0.85; font-size:11px; margin-right:3px;">1.</span>고패 제작식</div>
          <div class="radio-pill tier-step-2 ${awkSubView==='passive_slot'?'selected':''}" onclick="openAwkSubView('passive_slot')" style="padding:9px 8px; font-size:12.5px; font-weight:800;"><span style="opacity:0.85; font-size:11px; margin-right:3px;">1.1</span>0~3고패 슬롯표</div>
          <div class="radio-pill tier-step-3 ${awkSubView==='skill_hero_awk'?'selected':''}" onclick="openAwkSubView('skill_hero_awk')" style="padding:9px 8px; font-size:12.5px; font-weight:800;"><span style="opacity:0.85; font-size:11px; margin-right:3px;">2.</span>스킬·영웅 3각 순위</div>
          <div class="radio-pill tier-step-4 ${awkSubView==='endgame_5anc'?'selected':''}" onclick="openAwkSubView('endgame_5anc')" style="padding:9px 8px; font-size:12.5px; font-weight:800;"><span style="opacity:0.85; font-size:11px; margin-right:3px;">3.</span>심화: 5고패 순서</div>
        </div>
        <div class="grid-2" style="gap:10px;">
          <div style="background:#0b1120; padding:8px 10px; border-radius:9px; border:1px solid #334155;">
 <label style="color:#38bdf8; margin-bottom:5px; font-size:11.5px;">목표 직업</label>
            <div class="radio-pill-group">
              <div class="radio-pill job-pill-btn job-switch-reaper ${awkGuideJob==='reaper'?'selected':''}" onclick="changeAwkGuideJob('reaper')" style="padding:5px 6px; font-size:12px;"><img src="images/reaper.png" alt="사신" onerror="this.style.display='none';"><span>사신</span></div>
              <div class="radio-pill job-pill-btn job-switch-mage ${awkGuideJob==='mage'?'selected':''}" onclick="changeAwkGuideJob('mage')" style="padding:5px 6px; font-size:12px;"><img src="images/mystic.png" alt="아크메이지" onerror="this.style.display='none';"><span>아크메이지</span></div>
              <div class="radio-pill job-pill-btn job-switch-lord ${awkGuideJob==='lord'?'selected':''}" onclick="changeAwkGuideJob('lord')" style="padding:5px 6px; font-size:12px;"><img src="images/overload.png" alt="오버로드" onerror="this.style.display='none';"><span>오버로드</span></div>
            </div>
          </div>
          <div style="background:#0b1120; padding:8px 10px; border-radius:9px; border:1px solid #334155;">
 <label style="color:#fbbf24; margin-bottom:5px; font-size:11.5px;">내 주속성</label>
            <div class="radio-pill-group">
              <div class="radio-pill job-pill-btn elem-switch-fire ${awkGuideElem==='fire'?'selected':''}" onclick="changeAwkGuideElem('fire')" style="padding:5px 6px; font-size:12px;"><span class="elem-orb orb-fire" style="width:14px; height:14px;"></span><span>화염</span></div>
              <div class="radio-pill job-pill-btn elem-switch-light ${awkGuideElem==='light'?'selected':''}" onclick="changeAwkGuideElem('light')" style="padding:5px 6px; font-size:12px;"><span class="elem-orb orb-light" style="width:14px; height:14px;"></span><span>번개</span></div>
              <div class="radio-pill job-pill-btn elem-switch-dark ${awkGuideElem==='dark'?'selected':''}" onclick="changeAwkGuideElem('dark')" style="padding:5px 6px; font-size:12px;"><span class="elem-orb orb-dark" style="width:14px; height:14px;"></span><span>어둠</span></div>
            </div>
          </div>
        </div>
      </div>`;

      const cost1 = j1.m1.cost + j1.m2.cost, cost2 = 1275000, cost3 = 2300000, total3AncCost = cost1 + cost2 + cost3;

      if (awkSubView === 'recipe') {
        const stoneMini = `<img src="images/upgrade_stone.png" alt="각성석" style="width:15px; height:15px; vertical-align:middle; margin-right:2px;" onerror="this.style.display='none';">`;
        const rowFn = (rk, col, m1, m2, ancN, ancI, ancD, sumC) => `<div style="background:#0f172a; border:1px solid #334155; border-left:4px solid ${col}; border-radius:10px; padding:10px 14px; margin-bottom:10px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
          <div style="min-width:175px;"><div style="font-size:13.5px; font-weight:900; color:#ffffff;">${rk} : <span style="color:#67e8f9;">${ancN}</span></div><div style="font-size:11.5px; color:#94a3b8; margin-top:2px;">${ancD}</div><div style="font-size:12px; font-weight:800; color:#fde047; margin-top:3px;">${stoneMini}총 ${(sumC/10000).toFixed(1)}만 각성석</div></div>
          <div style="display:flex; align-items:center; gap:8px; background:#131d33; padding:7px 12px; border-radius:9px; border:1px solid #334155; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:6px;"><div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:7px; border:1.5px solid #c084fc; flex-shrink:0;"><div class="icon-stars-top is-awk" style="font-size:9.5px;">★★★</div><img src="images/${m1.img}.jpg" onerror="this.onerror=null;this.src='images/${m1.img}.png';"></div><div><span class="grade-badge ${m1.gradeCls}" style="font-size:9.5px; padding:1px 4px;">${m1.gradeKr} 3각</span><div style="font-size:12px; font-weight:800; color:#f8fafc;">${m1.name} <small style="color:#fde047;">(${m1.costTxt})</small></div></div></div>
            <span style="font-weight:900; color:#94a3b8;">+</span>
            <div style="display:flex; align-items:center; gap:6px;"><div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:7px; border:1.5px solid #c084fc; flex-shrink:0;"><div class="icon-stars-top is-awk" style="font-size:9.5px;">★★★</div><img src="images/${m2.img}.jpg" onerror="this.onerror=null;this.src='images/${m2.img}.png';"></div><div><span class="grade-badge ${m2.gradeCls}" style="font-size:9.5px; padding:1px 4px;">${m2.gradeKr} 3각</span><div style="font-size:12px; font-weight:800; color:#f8fafc;">${m2.name} <small style="color:#fde047;">(${m2.costTxt})</small></div></div></div>
            <span style="font-weight:900; color:#38bdf8;">➔</span>
            <div style="display:flex; align-items:center; gap:6px; background:rgba(6,182,212,0.15); padding:4px 9px; border-radius:8px; border:1.5px solid #06b6d4;"><div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:7px; border:1.5px solid #22d3ee; flex-shrink:0;"><img src="images/${ancI}.jpg" onerror="this.onerror=null;this.src='images/${ancI}.png';"></div><div><span class="grade-badge grade-ancient" style="font-size:9.5px; padding:1px 4px;">완성</span><div style="font-size:12.5px; font-weight:900; color:#67e8f9;">${ancN}</div></div></div>
          </div>
        </div>`;

        body.innerHTML = `${topCtrl}
          <div class="build-tip-box" style="margin-bottom:12px; padding:9px 12px; font-size:12.5px;">${shkIco('info','is-accent')}<strong>핵심 요약:</strong> 신화 1개 3각 비용(115만)이면 <strong>1순위 직업 메인 고패(16만~20.8만)</strong>를 만들고도 95만 개가 남습니다! 무조건 1➔2➔3순위 순서로 먼저 완성하세요.</div>
 ${rowFn("1순위", "#a855f7", j1.m1, j1.m2, j1.ancName, j1.ancImg, j1.desc, cost1)}
 ${rowFn("2순위", "#38bdf8", { name:"철갑관통", gradeKr:"전설", gradeCls:"grade-legend", img:"armor_pierce", costTxt:"12.5만"}, { name:"절대관통", gradeKr:"신화", gradeCls:"grade-mythic", img:"absolute_pierce", costTxt:"115만"}, "근원관통", "pierce", "방어도 무시 곱연산 증폭", cost2)}
 ${rowFn("3순위", "#f59e0b", e3.m1, { name:"원소융합", gradeKr:"신화", gradeCls:"grade-mythic", img:"elem_fusion", costTxt:"115만"}, e3.ancName, e3.ancImg, e3.desc, cost3)}
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:10px; margin-top:14px;">
            <div style="background:linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%); border:1.5px solid #6366f1; border-radius:12px; padding:12px 14px; display:flex; align-items:center; justify-content:space-between;">
              <div><div style="font-size:11.5px; color:#c7d2fe; font-weight:700;">1~3순위 3고패 총 필요 각성석</div><div style="font-size:20px; font-weight:900; color:#38bdf8;">${(total3AncCost/10000).toFixed(1)}만 개</div></div>
 <button type="button"onclick="switchMainMode('calcs'); openDeepCalculator('tab-passive');"style="background:#6366f1; border:none; color:#fff; padding:7px 11px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">계산기 ➔</button>
            </div>
            <div onclick="openAwkSubView('passive_slot')" style="background:linear-gradient(135deg, rgba(6,182,212,0.22) 0%, #0f172a 100%); border:1.5px solid #06b6d4; border-radius:12px; padding:12px 14px; display:flex; align-items:center; justify-content:space-between; cursor:pointer;">
 <div><div style="font-size:11.5px; color:#67e8f9; font-weight:800;">고패 제작 시 패시브 5칸은 어떻게 끼나요?</div><div style="font-size:13.5px; font-weight:900; color:#ffffff; margin-top:2px;">0~3고패 단계별 패시브 편성 도우미 보기</div></div>
              <span style="font-size:16px; color:#22d3ee; font-weight:900;">➔</span>
            </div>
          </div>
          <div style="margin-top:12px; background:#0b1120; border:1px solid #334155; border-radius:10px; padding:11px 14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
 <span style="font-size:12.5px; color:#cbd5e1;">고대 패시브 &amp; 각성석 운용을 <strong>더 자세하게</strong>알고 싶으시다면?</span>
            <a href="https://naver.me/FNtUSE2n" target="_blank" rel="noopener noreferrer" style="background:#1e293b; border:1px solid #38bdf8; color:#7dd3fc; font-size:12px; font-weight:800; padding:6px 12px; border-radius:7px; text-decoration:none; white-space:nowrap;">네이버 라운지 상세 공략집 보기 ➔</a>
          </div>`;
        return;
      }

     if (awkSubView === 'passive_slot') {
        const mkP = (n, i, t, bg, bc, awkNum = 0, warnBadge = '') => `<div class="build-slot-item" style="border-color:${bc}; padding:8px 6px;"><span class="build-slot-tag" style="background:${bg}; color:#fff;">${t}</span><div class="build-slot-thumb icon-clean-wrap" style="width:46px; height:46px; border-color:${bc};">${awkNum > 0 ? `<div class="icon-stars-top is-awk">${getAwkStarHtml(awkNum)}</div>` : ''}<img src="images/${i}.jpg" alt="${n}" onerror="this.onerror=null;this.src='images/${i}.png';"></div><div class="build-slot-name" style="font-size:12px;">${n}</div>${warnBadge ? `<div style="font-size:10px; font-weight:900; color:#fda4af; margin-top:2px;">${warnBadge}</div>` : ''}</div>`;
        let s0Html = '', s4_1, s5_1, s5_2, out1 = '', out2 = '', out3 = '', rpSw = '', jobExtraNoteHtml = '';
        if (awkGuideJob === 'reaper') {
          s0Html = `<div style="font-size:13px; font-weight:800; color:#94a3b8; margin-bottom:6px;">⓪ [0고패 (고패 제작 전 입문)] 5슬롯 <small style="color:#fde047;">(※ 전술가속은 0고패에서만 사용하고 1고패 완성 시 즉시 뺍니다!)</small>:</div><div class="build-slot-grid" style="margin-bottom:14px;">${mkP(e3.m1.name,e3.m1.img,"주속성 신화","#e11d48","#f43f5e",3)}${mkP("원소융합","elem_fusion","모속성 신화","#e11d48","#f43f5e",3)}${mkP("마력폭주","mana_surge","변환(앜메재료)","#7e22ce","#a855f7",0,"3각 시 앜메 재활용")}${mkP("폭발준비","blast_ready","1고패 재료","#ca8a04","#eab308",3)}${mkP("전술가속","tactical_haste","0고패 임시","#475569","#64748b",0,"각성 X")}</div>`;
          out1 = " (<span style='color:#f87171;'>전술가속 OUT</span> ➔ <span style='color:#67e8f9;'>강타의 대가 IN</span> / 폭발준비 3각 고정!)";
          s4_1 = mkP("마력폭주","mana_surge","변환(앜메재료)","#7e22ce","#a855f7",0,"3각 시 앜메 재활용");
          s5_1 = mkP("폭발준비","blast_ready","★1고패 3각 고정!","#ca8a04","#eab308",3);
          if (awkSlotReaperState === 'pre80_blast') { s5_2 = mkP("폭발준비","blast_ready","폭발준비 3각 우위","#ca8a04","#eab308",3); out2 = "마력폭주 OUT"; out3 = "폭발준비 OUT"; }
          else { s5_2 = mkP("마력폭주","mana_surge","마력폭주 3각 우위","#7e22ce","#a855f7",3,"앜메 직변 시 재활용!"); out2 = "폭발준비 OUT"; out3 = "마력폭주 OUT"; }
 rpSw = `<div style="background:#131d33; border:1.5px solid #f59e0b; border-radius:10px; padding:12px 14px; margin-bottom:12px;"><div style="font-size:13px; font-weight:900; color:#fde047; margin-bottom:8px;">[사신 2고패 조건 선택] 내 각성 상태 클릭</div><div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:8px;">
            <button type="button" onclick="setAwkSlotReaperState('pre80_blast')" style="padding:9px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer; border:2px solid ${awkSlotReaperState==='pre80_blast'?'#fbbf24':'#475569'}; background:${awkSlotReaperState==='pre80_blast'?'#b45309':'#0f172a'}; color:#ffffff;">마력폭주 각성 &lt; 폭발준비 각성 (폭발준비 3각 유지)</button>
            <button type="button" onclick="setAwkSlotReaperState('pre80_mana')" style="padding:9px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer; border:2px solid ${awkSlotReaperState==='pre80_mana'?'#a855f7':'#475569'}; background:${awkSlotReaperState==='pre80_mana'?'#7e22ce':'#0f172a'}; color:#ffffff;">마력폭주 각성 &gt; 폭발준비 각성 (1차 70~75렙 스피증 세트)</button>
          </div></div>`;
          jobExtraNoteHtml = `<div style="margin-top:12px; background:rgba(168,85,247,0.14); border:1.5px solid #c084fc; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#f3e8ff; line-height:1.6;">
 <strong style="color:#fde047;">[사신 마력폭주 각성 팁]</strong>마력폭주는 사신 고패 재료는 아니지만 <strong>3각성을 미리 해두면 사신 구간 변환 효율도 좋아지고, 나중에 아크메이지로 넘어갈 때 1순위 고패 [마력광란] 재료로 그대로 재활용</strong>할 수 있습니다!
          </div>`;
        } else if (awkGuideJob === 'mage') {
 s4_1 = mkP("전투지휘","battle_command","각성 금지!","#dc2626","#ef4444",0,"고패 재료 아님(0각)");
          s5_1 = mkP("전술가속","tactical_haste","임시 유틸","#475569","#64748b",0,"각성 금지(0각)");
 s5_2 = mkP("전투지휘","battle_command","각성 금지!","#dc2626","#ef4444",0,"고패 재료 아님(0각)");
          out2 = "전술가속 OUT"; out3 = "전투지휘 OUT";
          jobExtraNoteHtml = `<div style="margin-top:12px; background:rgba(239,68,68,0.16); border:2px solid #ef4444; border-radius:10px; padding:11px 14px; font-size:12.5px; color:#fecdd3; line-height:1.6;">
 <strong style="color:#fde047;">[아크메이지 필수 경고] 전투지휘(영웅 스킬 피해량)는 절대 각성하지 마세요!</strong><br>
            <strong>전투지휘</strong>와 <strong>전술가속</strong>은 아크메이지 고대 패시브 재료가 아닙니다(다크로드 전용 재료). 3고패를 만들면 바로 빼는 임시 패시브이므로 <strong>각성석을 절대 쓰지 말고 0각 상태로만 사용</strong>하세요!
          </div>`;
        } else {
          out1 = " <small style='color:#fde047;'>(전술가속 OUT ➔ 전투지휘 3각 유지)</small>";
          s4_1 = mkP("마력폭주","mana_surge","스피 변환(임시)","#7e22ce","#a855f7",0,"앜메 갈아탈때만 3각");
          s5_1 = mkP("전투지휘","battle_command","1고패 재료(3각)","#7e22ce","#a855f7",3);
          s5_2 = mkP("마력폭주","mana_surge","스피 변환(임시)","#7e22ce","#a855f7",0,"앜메 갈아탈때만 3각");
          out2 = "전투지휘 OUT"; out3 = "마력폭주 OUT";
          jobExtraNoteHtml = `<div style="margin-top:12px; background:rgba(168,85,247,0.14); border:1.5px solid #c084fc; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#f3e8ff; line-height:1.6;">
 <strong style="color:#fde047;">[다크로드 마력폭주 참고]</strong>1순위 고패 재료인 <strong>전투지휘</strong>는 이미 3각 완성 상태입니다. 임시로 끼우는 <strong>마력폭주</strong>는 아크메이지로 넘어갈 계획이 없다면 각성하지 말고 사용하다가 3고패 완성 시 빼시면 됩니다.
          </div>`;
        }

        body.innerHTML = `${topCtrl}
          <div class="stage-build-card" style="border-left-color:#06b6d4; padding:14px 16px;">
 <div class="stage-build-header"style="margin-bottom:10px;"><span class="stage-build-title"style="font-size:15px;">[${j1.jobKr} · ${e3.elemKr}] 0고패 ➔ 3고패 패시브 5슬롯 교체표</span><span class="grade-badge grade-ancient">3고패 명함 종결</span></div>
            ${s0Html}
            <div style="font-size:13px; font-weight:800; color:#38bdf8; margin-bottom:6px;">① [1고패 달성] ${j1.ancName} 제작 직후 (5슬롯)${out1}:</div>
            <div class="build-slot-grid" style="margin-bottom:14px;">${mkP(j1.ancName,j1.ancImg,"1순위 고패","#0891b2","#06b6d4")}${mkP(e3.m1.name,e3.m1.img,"주속성 신화","#e11d48","#f43f5e",3)}${mkP("원소융합","elem_fusion","모속성 신화","#e11d48","#f43f5e",3)}${s4_1}${s5_1}</div>
            <div style="font-size:13px; font-weight:800; color:#c084fc; margin-bottom:6px;">② [2고패 달성] 근원관통 제작 시 (<span style="color:#f87171;">${out2}</span> ➔ <span style="color:#67e8f9;">근원관통 IN</span>):</div>
            ${rpSw}
            <div class="build-slot-grid" style="margin-bottom:14px;">${mkP(j1.ancName,j1.ancImg,"1순위 고패","#0891b2","#06b6d4")}${mkP("근원관통","pierce","2순위 고패","#0891b2","#06b6d4")}${mkP(e3.m1.name,e3.m1.img,"주속성 신화","#e11d48","#f43f5e",3)}${mkP("원소융합","elem_fusion","모속성 신화","#e11d48","#f43f5e",3)}${s5_2}</div>
            <div style="font-size:13px; font-weight:800; color:#34d399; margin-bottom:6px;">③ [3고패 달성 (가성비 종결!)] ${e3.ancName} 제작 시 (<span style="color:#f87171;">${out3}</span> ➔ <span style="color:#67e8f9;">${e3.ancName} IN</span>):</div>
            <div class="build-slot-grid" style="margin-bottom:10px;">${mkP(j1.ancName,j1.ancImg,"1순위 고패","#0891b2","#06b6d4")}${mkP("근원관통","pierce","2순위 고패","#0891b2","#06b6d4")}${mkP(e3.ancName,e3.ancImg,"3순위 고패","#0891b2","#06b6d4")}${mkP(e3.m1.name,e3.m1.img,"주속성 신화","#e11d48","#f43f5e",3)}${mkP("원소융합","elem_fusion","모속성 신화","#e11d48","#f43f5e",3)}</div>
            ${jobExtraNoteHtml}
          </div>`;
        return;
      }

      if (awkSubView === 'skill_hero_awk') {
        const newElemHero = awkGuideElem === 'fire' ? '이그니스' : (awkGuideElem === 'light' ? '제논' : '다미안');
        const oldElemHero = awkGuideElem === 'fire' ? '플레어' : (awkGuideElem === 'light' ? '프레이야' : '엘리제');
        const elemPulseSk = awkGuideElem === 'fire' ? '플레임 펄스' : (awkGuideElem === 'light' ? '썬더 펄스' : '다크 펄스');
        const debSk = awkGuideElem === 'fire' ? '불벼락' : (awkGuideElem === 'light' ? '뇌전검무' : '암흑붕괴');
        const debSkEx = awkGuideElem === 'fire' ? '불벼락(극)' : (awkGuideElem === 'light' ? '뇌전검무(극)' : '암흑 붕괴(극)');
        const m3Sk = awkGuideElem === 'fire' ? '플레어 필라' : (awkGuideElem === 'light' ? '볼트 스파이럴' : '블랙 베일');
        const m4Sk = awkGuideElem === 'fire' ? '블레이즈 이럽션' : (awkGuideElem === 'light' ? '플라즈마 이럽션' : '어비스 이럽션');
        const l3Hr = awkGuideElem === 'fire' ? '칼리아' : (awkGuideElem === 'light' ? '카이렌' : '모르반');
        const l4Hr = awkGuideElem === 'fire' ? '화련' : (awkGuideElem === 'light' ? '청운' : '자월');

        const newHeroSynergyDesc = `${oldElemHero}(구영웅 3각 106배) 대체용 · 반드시 [각성 시너지 600점+] 달성 후 3각 진행! (시너지 미달 시 3각 효과 미발동)`;

        const ownedEffectBand = {
          num: "보유효과 전용 (1각 도배 필수 포함 · 3각은 최후순위)",
          color: "#10b981",
          subNote: "(슬롯 미장착 보유효과 · 1각 효율이 최고이므로 1각 도배 때 반드시 찍고, 2·3각은 모든 착용 슬롯 3각 후 최후순위로 진행)",
          items: [
            { name:elemPulseSk, isSkill:true, badge:"1각 필수 · 3각 최후순위", multTag:"1각 11배 · 2각 61배 · 3각 301배", desc:"슬롯 미장착 보유효과(3차 버프 비례 주속피 +1,000% / +5,000% / +24,000% 곱연산)! 1각 가성비가 최고이므로 1각 도배 때 먼저 찍고 3각은 맨 마지막에 올리세요." },
            { name:"현묵", isSkill:false, badge:"1각 필수 · 3각 최후순위", multTag:"1각 31배 · 2각 121배 · 3각 421배", desc:"전 직업 공통 미장착 보유효과(3차 버프 비례 주속피 +3,000% / +9,000% / +30,000% 곱연산)! 마찬가지로 1각 도배 때 반드시 1각(31배)을 챙기고 3각은 최후순위로 미루세요." },
            { name:"현야", isSkill:false, badge:"1각 필수 · 3각 최후순위", multTag:"1각 31배 · 2각 121배 · 3각 421배", desc:"전 직업·전 속성 공통 미장착 보유효과(4차 Lv.10/25/40 모속피 +3,000% / +9,000% / +30,000% 곱연산)! 1각 도배 때 현묵과 함께 반드시 1각(31배)을 챙기고 3각은 최후순위로 미루세요." }
          ]
        };

        const debSkItem = {
          name: debSk, isSkill: true,
          badge: hasElemCreate10 ? "★원소창조 10돌 2순위!" : "2각 디버프",
          multTag: hasElemCreate10 ? "3각+원소창조 881배!" : "3각 111배",
          desc: hasElemCreate10 ? "원소창조 10돌(+700%) 적용 시 111배 ➔ 881배로 폭등! 최우선 3각 필수!" : "주속성 상태이상 디버퍼 (3각 111배 · 원소창조 10돌 시 881배)"
        };

        const debSkExItem = {
          name: debSkEx, isSkill: true,
          badge: `★반드시 ${debSk} 3각 후 진행!`,
          multTag: "1각 98.5배 · 3각 619.8배",
          desc: `선행 스킬(${debSk})의 돌파·각성이 있어야 1~3각 효과가 발동합니다! 반드시 [${debSk} 3각 ➔ ${debSkEx} 3각] 순서로 올리세요. (완성 시 619.8배로 환영나비 대체 · 원소창조 10돌 시 ${debSk}(881배)+${debSkEx}(619.8배) 동시 기용 종결!)`
        };

        const tiers = awkGuideJob === 'reaper' ? [
          { num:"1순위 (전 직업 단독 최우선 3각)", color:"#fbbf24", items:[
            { name:"오버드라이브", isSkill:true, badge:"전 직업 부동의 1순위", multTag:"", desc:"영구 지속 레벨 뻥튀기 + 과성장 졸업의 필수 열쇠" }
          ]},
          { num:"2순위 (핵심 3각)", color:"#fb7185", items:[
            { name:"나리타", isSkill:false, badge:"무조건 3각 필수!", multTag:"3각 상시 501배", desc:"1·2각에 멈추지 말고 무조건 3각! 조건 없는 상시 501배 깡곱연산" },
            ...(hasElemCreate10 ? [debSkItem] : []),
            { name:"셀렌", isSkill:false, badge:"사신 핵심 3각", multTag:"3각 883.5배", desc:"Lv.180 타격수 +6.5 × 증가(×3) × 증폭(×7.5) × 단일강타(+500% = ×6) = 883.5배!" },
            { name:"크림슨 웨이브", isSkill:true, badge:"영원무기 3종 보유 시!", multTag:"3각 423.6배", desc:"고대·영원 무기(낫·오브·장식) 풀보유 시 출혈 받피증이 423.6배까지 폭등!" }
          ]},
          { num:"3순위", color:"#38bdf8", items:[
            { name:"엘리멘탈 차지", isSkill:true, badge:"공용 핵심 버프", multTag:"3각 251배", desc:"기본 500% × 증가(+400%) × 3차 전직 증폭(+900%) = 상시 251배 곱연산 버프" },
            { name:"환영나비", isSkill:true, badge:"사신 종결 필수!", multTag:"3각 241배", desc:"셀렌(감전)+루비/케인(화상)으로 상시 발동! 사신 종결 6슬롯 핵심 버프 (3각 241배)" },
            { name:"썬더 오빗", isSkill:true, badge:"사신 전용", multTag:"3각 267.4배", desc:"Lv.180 기본 740% × 증가(+350%) × 시너지 100점 증폭(+700%) = 267.4배 강타 피해 버프" },
            ...(hasElemCreate10 ? [debSkExItem] : [])
          ]},
          { num:"4순위 (후순위 마무리 · 시너지 조건 확인)", color:"#c084fc", items:[
            { name:newElemHero, isSkill:false, badge:"시너지 600점+ 필수!", multTag:`${oldElemHero} 대체 · 391배`, desc:newHeroSynergyDesc },
            { name:"솔라리스", isSkill:false, badge:"과성장 졸업픽", multTag:"3각 391배", desc:"오버드라이브 3각 & 시너지 600점 달성 시 엘리시아 대체" },
            ...(awkGuideElem === 'dark'
              ? [{ name:"루비", isSkill:false, badge:"★어둠사신 종결!", multTag:"1각 21배 · 3각 121배", desc:"어둠 사신은 3상태이상(감전·혼돈·화상)이 자연 충족되어 루비를 최종 고정합니다!" }]
              : [{ name:"케인", isSkill:false, badge:"★화염·번개사신 종결!", multTag:"1각 11배 · 3각 101배", desc:"그림자 포효 졸업 후 루비 대체! 화상 부여(나비 241배 유지) + 모속피 증폭 누적 101배 (※ 단, 4차 Lv.85 [찰나의 집중 II] 달성 시 3상태이상이 자동 부여되어 다시 루비 채택 가능!)" }]),
            ...(!hasElemCreate10 ? [debSkItem, debSkExItem] : [])
          ]},
          ownedEffectBand
        ] : (awkGuideJob === 'mage' ? [
          { num:"1순위 (전 직업 단독 최우선 3각)", color:"#fbbf24", items:[
            { name:"오버드라이브", isSkill:true, badge:"전 직업 부동의 1순위", multTag:"", desc:"스킬 빌드의 심장 · 과성장 졸업 & 4차 한계 초월(+700%) 핵심" }
          ]},
          { num:"2순위 (핵심 3각)", color:"#fb7185", items:[
            { name:m4Sk, isSkill:true, badge:"4차 신스킬 3각!", multTag:"", desc:`3차 주스킬(${m3Sk})은 1각만 하고 사용! 3각성은 무조건 4차 신스킬에 집중` },
            ...(hasElemCreate10 ? [debSkItem] : []),
            { name:"나리타", isSkill:false, badge:"무조건 3각 필수!", multTag:"3각 상시 501배", desc:"1·2각이 아니라 무조건 3각까지 완성 필수 (상시 501배)" },
            { name:"크림슨 웨이브", isSkill:true, badge:"영원무기 3종 보유 시!", multTag:"3각 423.6배", desc:"고대·영원 무기(낫·오브·장식) 풀보유 시 출혈 받피증이 423.6배까지 폭등!" }
          ]},
          { num:"3순위 (나리타 이후 3각)", color:"#38bdf8", items:[
            { name:"카엔", isSkill:false, badge:"앜메 전용 영웅", multTag:"3각 267.4배", desc:"기본 740% × 증가(+350%) × 시너지 100점 증폭(+700%) = 267.4배 아크메이지 전용 버퍼" },
            { name:"엘리멘탈 차지", isSkill:true, badge:"공용 핵심 버프", multTag:"3각 251배", desc:"3차 전직 기준 상시 251배 곱연산 버프" },
            ...(awkGuideElem !== 'fire' ? [
              { name:"환영나비", isSkill:true, badge:"번개·어둠 종결 필수", multTag:"3각 241배", desc:"지옥불베기(화상)+영웅 상태이상으로 상시 발동! 번개·어둠 아크메이지 종결 7슬롯 핵심 버프" }
            ] : []),
            { name:"지옥불베기", isSkill:true, badge:"앜메 전용 스킬", multTag:"3각 147.3배", desc:"스킬 타격수 곱연산 버프 극대화 (4차 찰나의 집중/작열의 낙인 링크)" },
            ...(hasElemCreate10 ? [debSkExItem] : [])
          ]},
          { num:"4순위 (후순위 마무리 · 시너지 조건 확인)", color:"#c084fc", items:[
            { name:newElemHero, isSkill:false, badge:"시너지 600점+ 필수!", multTag:`${oldElemHero} 대체 · 391배`, desc:newHeroSynergyDesc },
            { name:"솔라리스", isSkill:false, badge:"과성장 졸업픽", multTag:"3각 391배", desc:"오버드라이브 3각 & 시너지 600점 시 엘리시아 대체" },
            ...(!hasElemCreate10 ? [debSkItem, debSkExItem] : []),
            ...(awkGuideElem === 'fire' ? [
              { name:"그림자 포효", isSkill:true, badge:"★85렙 전 포효 (졸업)", multTag:"3각 111배 (Lv.80 낙인 5,661배)", desc:"Lv.80~84 구간에서 사용 후, Lv.85 [찰나의 집중 II] & [불벼락(극)] 시대에 졸업합니다!" }
            ] : [])
          ]},
          ownedEffectBand
        ] : [
          { num:"1순위 (전 직업 단독 최우선 3각)", color:"#fbbf24", items:[
            { name:"오버드라이브", isSkill:true, badge:"전 직업 부동의 1순위", multTag:"", desc:"과성장 졸업 및 공용 버프 코어" }
          ]},
          { num:"2순위 (핵심 3각)", color:"#fb7185", items:[
            { name:l4Hr, isSkill:false, badge:"4차 신영웅 3각!", multTag:"", desc:`3차 주영웅(${l3Hr})은 1각만 하고 사용! 3각성은 무조건 4차 신영웅에 집중` },
            ...(hasElemCreate10 ? [debSkItem] : []),
            { name:"나리타", isSkill:false, badge:"무조건 3각 필수!", multTag:"3각 상시 501배", desc:"1·2각에 멈추지 말고 무조건 3각! 조건 없는 상시 501배 깡곱연산" },
            { name:"백운귀", isSkill:false, badge:"닼로 필수 버퍼", multTag:"3각 상시 501배", desc:"다크로드 전용 상시 501배 버퍼 (시너지 300점+ 3각 필수)" },
            { name:"크림슨 웨이브", isSkill:true, badge:"영원무기 3종 보유 시!", multTag:"3각 423.6배", desc:"고대·영원 무기 풀보유 시 출혈 받피증 423.6배!" }
          ]},
          { num:"3순위", color:"#38bdf8", items:[
            { name:"엘리멘탈 차지", isSkill:true, badge:"공용 핵심 버프", multTag:"3각 251배", desc:"3차 전직 기준 상시 251배 곱연산 버프" },
            { name:"환영나비", isSkill:true, badge:hasElemCreate10?'원소창조 10돌 시 교체':'3·4차 5슬롯 핵심', multTag:"3각 241배", desc:hasElemCreate10?'원소창조 10돌 달성 시 주속성 디버프(881배)로 교체되므로 3각 후순위':'원소창조 10돌 이전(3·4차) 다크로드 5슬롯 핵심 버프 (3각 241배)' },
            { name:"보이드 펄스", isSkill:true, badge:"닼로 전용 스킬", multTag:"3각 267.4배", desc:"Lv.180 기본 740% × 증가(+350%) × 시너지 100점 증폭(+700%) = 267.4배 영웅스킬 피해 버프" },
            { name:"카엘", isSkill:false, badge:"닼로 전용 영웅", multTag:"3각 147.3배", desc:"Lv.180 동료 타격수 +6.5 × 증가(×3) × 증폭(×7.5) = 147.3배 (100% 혼돈 부여)" },
            ...(hasElemCreate10 ? [debSkExItem] : [])
          ]},
          { num:"4순위 (후순위 마무리 · 시너지 조건 확인)", color:"#c084fc", items:[
            { name:newElemHero, isSkill:false, badge:"시너지 600점+ 필수!", multTag:`${oldElemHero} 대체 · 391배`, desc:newHeroSynergyDesc },
            { name:"솔라리스", isSkill:false, badge:"과성장 졸업픽", multTag:"3각 391배", desc:"오버드라이브 3각 & 시너지 600점 시 엘리시아 대체" },
            ...(!hasElemCreate10 ? [debSkItem, debSkExItem] : [])
          ]},
          ownedEffectBand
        ]);

        const thirdStopNotice = (awkGuideJob === 'mage' || awkGuideJob === 'lord')
          ? `<div style="background:linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, #1c1008 100%); border:2px solid #facc15; border-radius:12px; padding:11px 15px; margin-bottom:10px; font-size:12.5px; color:#fef08a; line-height:1.6;">
              <strong style="color:#ffffff;">[3차 주력기 각성 주의]</strong> 3차 주력 ${awkGuideJob==='mage'?'스킬':'영웅'}(<strong>${awkGuideJob==='mage'?m3Sk:l3Hr}</strong>)은 <strong style="color:#fda4af; text-decoration:underline;">1각성까지만 찍고 사용</strong>하세요! 2각·3각 각성석을 아껴두었다가 <strong style="color:#6ee7b7;">4차 신규 주력기(${awkGuideJob==='mage'?m4Sk:l4Hr})에 바로 3각성</strong>하는 것이 정석입니다.
            </div>`
          : '';

        const synergyReplaceNotice = `
          <div style="background:linear-gradient(135deg, rgba(168, 85, 247, 0.18) 0%, #131d33 100%); border:1.5px solid #c084fc; border-radius:11px; padding:10px 14px; margin-bottom:12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:12px; color:#f3e8ff; line-height:1.55;">
            <div>
              <strong style="color:#fde047;">[${oldElemHero} ➔ ${newElemHero} 교체 &amp; 3각 주의]</strong>
              <strong>${newElemHero}</strong>로 ${oldElemHero}(풀돌)를 대체하려면 3각이 필요한데, <strong style="color:#fda4af; text-decoration:underline;">각성 시너지 점수(600점 이상)가 없으면 3각 효과를 받을 수 없습니다!</strong> 반드시 <strong>올 1각 도배 + 각성 시너지 점수 확보 후 3각</strong>을 맞추세요.
            </div>
            <button type="button" onclick="switchMainMode('calcs'); openDeepCalculator('tab-synergy');" style="background:#7e22ce; border:1px solid #e9d5ff; color:#fff; font-size:11.5px; font-weight:800; padding:6px 11px; border-radius:7px; cursor:pointer; white-space:nowrap;">시너지 점수 계산기 ➔</button>
          </div>`;

        const bandsHtml = tiers.map(t => `<div style="background:#0f172a; border:1px solid #334155; border-left:4px solid ${t.color}; border-radius:10px; padding:11px 14px; margin-bottom:10px;">
          <div style="font-size:14px; font-weight:900; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;"><strong style="color:${t.color}; font-size:15px;">${t.num}</strong><span style="font-size:11px; color:#94a3b8;">${t.subNote || '(착용 슬롯 + 펄스·현묵·현야 1각 도배 완료 후 순서대로 3각)'}</span></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">${t.items.map(it => {
            const fk = (it.isSkill ? SKILL_ICON_MAP : HERO_ICON_MAP)[it.name];
            const dispAwk = (t.num.includes('보유효과')) ? 1 : 3;
            const typeStr = it.isSkill ? 'skill' : 'hero';
            const safeN = it.name.replace(/'/g, "\\'");
            return `<div class="deck-qcard-tip" onclick="showDeckTooltip(event,'${typeStr}','${safeN}',10,${dispAwk})" onmouseenter="showDeckTooltip(event,'${typeStr}','${safeN}',10,${dispAwk})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" style="background:#131d33; border:1.5px solid #334155; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; gap:9px; flex:1; min-width:225px; cursor:pointer;">
              <div class="icon-clean-wrap" style="width:44px; height:44px; border-radius:8px; border:1.5px solid ${t.color}; background:#0f172a; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
                <div class="icon-stars-top is-awk" style="font-size:10px;">${getAwkStarHtml(dispAwk)}</div>
                ${fk ? `<img src="images/${fk}.png" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${fk}.jpg';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${fk}.PNG';}else if(this.dataset.f==2){this.dataset.f=3;this.src='images/${fk}.JPG';}else{this.onerror=null;this.style.display='none';}">` : `<span style="font-size:11px; color:#cbd5e1; font-weight:800;">${it.isSkill?'스킬':'영웅'}</span>`}
              </div>
              <div style="line-height:1.32; flex:1;">
                <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                  <span class="mini-tag" style="background:${it.isSkill?'#0284c7':'#e11d48'}; color:#fff;">${it.isSkill?'스킬':'영웅'}</span>
                  <strong style="font-size:13.5px; color:#ffffff;">${it.name}</strong>
                  ${it.multTag ? `<span class="mini-tag" style="background:#065f46; border:1px solid #34d399; color:#a7f3d0; font-size:10px; padding:1.5px 6px;">${it.multTag}</span>` : ''}
                  <span style="font-size:11px; font-weight:800; color:#fde047;">${it.badge}</span>
                </div>
                <div style="font-size:11.5px; color:#e2e8f0; margin-top:3px;">${it.desc}</div>
              </div>
            </div>`;
          }).join('')}</div>
        </div>`).join('');

        body.innerHTML = `${topCtrl}
        ${getMiniTooltipGuideBannerHtml()}
        ${buildElemCreate10ToggleHtml('[초극후반 · V. 완전 종결 전용] ON 시 주속성 디버프(불벼락·뇌전검무·암흑붕괴) 3각 배율이 111배 ➔ 881배로 폭등해 2순위로 자동 승격됩니다!')}
          <div style="background:linear-gradient(135deg, #7f1d1d 0%, #450a0a 55%, #78350f 100%); border:2.5px solid #fde047; border-left:6px solid #fb7185; border-radius:13px; padding:14px 16px; margin-bottom:10px; box-shadow:0 6px 22px rgba(225,29,72,0.42);">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="background:#fde047; color:#191919; font-size:11px; font-weight:900; padding:2px 8px; border-radius:5px; letter-spacing:0.3px;">필독 · 최우선 원칙</span>
                <strong style="font-size:15px; color:#ffffff;">3각성 달리기 전 ➔ [착용 슬롯 + 펄스·현묵·현야 1각 도배] &amp; [각성 시너지] 먼저!</strong>
              </div>
              <button type="button" onclick="openAwk1stWarnModal()" style="background:rgba(15,23,42,0.75); border:1px solid #fde047; color:#fef08a; font-size:11px; font-weight:800; padding:3px 9px; border-radius:6px; cursor:pointer;">상세 경고 다시보기</button>
            </div>
            <div style="font-size:12.5px; color:#fef9c3; line-height:1.55;">
              신화 <strong>3각성 1개(115만)</strong> 비용이면 <strong style="color:#6ee7b7; text-decoration:underline;">신화 11개를 1각성(개당 10만)</strong>해서 <strong>각성 시너지 +165점</strong>을 먼저 확보할 수 있습니다. 반드시 <strong>착용 스킬·영웅 + 보유효과(${elemPulseSk} 1각 11배 · 현묵/현야 1각 31배)를 전부 1각성</strong>으로 채우고 시너지 점수를 맞춘 뒤 아래 1~4순위 3각을 진행하세요!
            </div>
          </div>
          ${thirdStopNotice}
          ${synergyReplaceNotice}
          ${bandsHtml}`;
        return;
      }

      if (awkSubView === 'endgame_5anc') {
        window._end5AnimItems = [
          { role:'1순위', name:j1.ancName, img:j1.ancImg },
          { role:'2순위', name:'근원관통', img:'pierce' },
          { role:'3순위', name:e3.ancName, img:e3.ancImg },
          { role:'4순위', name:'원소창조', img:'elem_create' },
          { role:'5순위', name:'고대의 기억', img:'ancient_mem' }
        ];
        body.innerHTML = `${topCtrl}
          <div class="stage-build-card" style="border-left-color:#c084fc;">
            <div class="stage-build-header">
              <span class="stage-build-title">[심화 공략] 5고패 완성 &amp; 고대의 돌 돌파·각성 최적화 순서</span>
              <span class="grade-badge grade-ancient">원소창조 10돌 선행 ➔ 균등 돌파 ➔ 5·10·15각</span>
            </div>
            <div class="build-tip-box" style="margin-bottom:14px; border-color:#38bdf8;">
              <strong>핵심 순서:</strong> ① <strong>원소창조 단독 10돌파</strong>(열상·과부하·공포 +700% = ×8배) ➔ ② 나머지 4고패 <strong>3돌 ➔ 6돌 ➔ 9돌 ➔ 10돌 균등 돌파</strong>(총 50돌 달성 시 고대의 기억 +3,000% 해금!) ➔ ③ <strong>전원 1각(5각 컷) ➔ 원소창조 3각 + 나머지 2각(10각 컷) ➔ 전원 3각(15각 졸업)</strong>!
            </div>

            <div style="background:#0f172a; border:1.5px solid #38bdf8; border-radius:12px; padding:12px 14px; margin-bottom:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                <strong style="font-size:13.5px; color:#7dd3fc;">1. 5고패 돌파 순서 시뮬레이션 (0돌 ➔ 50돌)</strong>
                <div style="display:flex; gap:6px;">
 <button type="button"id="end5_brk_pause_btn"onclick="toggleEnd5AnimPause('brk')"style="background:#1e293b; border:1px solid #38bdf8; color:#bae6fd; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">|| 일시정지</button>
                  <button type="button" onclick="restartEnd5Anim('brk')" style="background:#1e293b; border:1px solid #64748b; color:#e2e8f0; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">처음부터</button>
                </div>
              </div>
              <div id="end5_brk_status_bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; background:#090e1a; border:1px solid #26334a; border-radius:8px; padding:7px 11px; font-size:12px; font-weight:800; color:#fde047;"></div>
              <div id="end5_brk_anim_stage" class="end5-anim-grid"></div>
            </div>

            <div style="background:#0f172a; border:1.5px solid #c084fc; border-radius:12px; padding:12px 14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                <strong style="font-size:13.5px; color:#f0abfc;">2. 5고패 각성 순서 시뮬레이션 (5각 ➔ 10각 ➔ 15각)</strong>
                <div style="display:flex; gap:6px;">
                  <button type="button" id="end5_awk_pause_btn" onclick="toggleEnd5AnimPause('awk')" style="background:#3b0764; border:1px solid #e879f9; color:#fae8ff; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">▶ 각성 순서 재생</button>
                  <button type="button" onclick="restartEnd5Anim('awk')" style="background:#1e293b; border:1px solid #64748b; color:#e2e8f0; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">처음부터</button>
                </div>
              </div>
              <div id="end5_awk_status_bar" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; background:#090e1a; border:1px solid #26334a; border-radius:8px; padding:7px 11px; font-size:12px; font-weight:800; color:#f0abfc;"></div>
              <div id="end5_awk_anim_stage" class="end5-anim-grid"></div>
            </div>
          </div>`;
        setTimeout(startEndgame5AncAnimations, 0);
        return;
      }
      return;
    }

    const elemDebuffSkill = guideElem === 'fire' ? '불벼락' : (guideElem === 'light' ? '뇌전검무' : '암흑붕괴');
    const elemPulseSkill = guideElem === 'fire' ? '플레임 펄스' : (guideElem === 'light' ? '썬더 펄스' : '다크 펄스');
    const mage3rdDeal = guideElem === 'fire' ? '플레어 필라' : (guideElem === 'light' ? '볼트 스파이럴' : '블랙 베일');
    const jobOnlySkill = guideJob === 'reaper' ? '썬더 오빗' : (guideJob === 'mage' ? '지옥불베기' : '보이드 펄스');
    const jobOnlyHero = guideJob === 'reaper' ? '셀렌' : (guideJob === 'mage' ? '카엔' : '카엘');
    const elemDebuffHero = guideElem === 'fire' ? '플레어' : (guideElem === 'light' ? '프레이야' : '엘리제');
    const elemNewHero = guideElem === 'fire' ? '이그니스' : (guideElem === 'light' ? '제논' : '다미안');
    const lord3rdDealHero = guideElem === 'fire' ? '칼리아' : (guideElem === 'light' ? '카이렌' : '모르반');

    // 3) 사신 -> 아크메이지 전환 가이드
    if (currentGuideType === 'transition') {
      body.innerHTML = `
        <div class="stage-build-card" style="border-left-color:#38bdf8;">
 <div class="stage-build-header"><span class="stage-build-title">왜 초반~중반에는 무조건 [사신]으로 먼저 키우나요?</span><span class="grade-badge grade-ancient">최신 전환 로드맵</span></div>
          <div class="build-tip-box" style="margin-bottom:14px;">• <strong>초·중반 가성비 최강 사신:</strong> 1순위 고패(강타의 대가) 제작 비용이 가장 저렴하고 초반 강타 효율이 압도적이어서 <strong>3차 전직 및 아크메이지 3차 전용 스킬 준비 전까지 사신으로 쭉 육성</strong>하는 것이 정석입니다!</div>
 <h4 style="color:#fde047; font-size:15px; margin-bottom:10px;">사신으로 키우면서 그대로 겹쳐서 쓰는 공용 스킬 &amp; 영웅</h4>
          <div class="build-slot-grid">
            ${makeGuideSlotHtml(elemDebuffSkill, '공용 필수', '주속성 9돌~2각 디버프', true, 'fix')}
            ${makeGuideSlotHtml('그림자 포효', '과도기 공용', '원소창조 10돌·4차 Lv.75 전까지 고효율 (후반 교체 · 불앜메만 종결)', true, 'flex')}
            ${makeGuideSlotHtml('오버드라이브', '공용 1순위', '전 직업 최우선 돌파/3각', true, 'fix')}
            ${makeGuideSlotHtml('엘리멘탈 차지', '공용 필수', '3차 전직 핵심 버프', true, 'fix')}
            ${makeGuideSlotHtml('크림슨 웨이브', '공용 필수', '불멸 저주II 출혈용', true, 'fix')}
            ${makeGuideSlotHtml('엘리시아', '공용 영웅', '과성장 핵심 버퍼', false, 'fix')}
            ${makeGuideSlotHtml('나리타', '공용 영웅', '3각성 상시 501배', false, 'fix')}
            ${makeGuideSlotHtml(elemNewHero, '공용 신영웅', '주속성 디버퍼', false, 'fix')}
            ${makeGuideSlotHtml('솔라리스', '공용 영웅', '과성장 졸업픽', false, 'fix')}
          </div>
 <h4 style="color:#38bdf8; font-size:15px; margin:18px 0 10px 0;">언제 아크메이지(제네시스)로 넘어가면 될까? (최신 4대 필수 조건!)</h4>
          <div class="build-slot-grid">
            ${makeGuideSlotHtml(mage3rdDeal, '★3차 전용 메인딜', '사신 주력기보다 고돌파·고각성 필수!', true, 'fix')}
            ${makeGuideSlotHtml(guideElem==='fire'?'블레이즈 이럽션':(guideElem==='light'?'플라즈마 이럽션':'어비스 이럽션'), '★4차 신규 메인딜', '4차 신스킬 보유 시 최우선 대체!', true, 'future')}
            ${makeGuideSlotHtml('지옥불베기', '앜메 전용버프', '스킬 피해 증폭 핵심!', true, 'fix')}
            ${makeGuideSlotHtml('카엔', '앜메 전용영웅', '아크메이지 전용 버퍼!', false, 'fix')}
          </div>
          <div class="build-tip-box" style="border-color:#38bdf8; background:rgba(56,189,248,0.12); color:#e2e8f0;">
            1. <strong>무조건 [3차 전직] 달성 이후 전환</strong> (${mage3rdDeal} 기반)<br>
            2. <strong>사신 주력기(썬더 오빗·셀렌)보다 아크메이지 전용기(${mage3rdDeal}·지옥불베기·카엔)의 돌파·각성 우위 확보</strong><br>
            3. <strong>고대 패시브 1~3순위(마력광란·근원관통·주속성 고패) 선완성</strong><br>
            4. <strong>착용 스킬·영웅 골고루 1각성 도배 후 주력기 3각 진행</strong>
          </div>
          <div onclick="openTransitionCheckerBeta()" style="margin-top:16px; background:linear-gradient(135deg, rgba(16,185,129,0.2) 0%, #0f172a 100%); border:2px solid #10b981; border-radius:12px; padding:14px 18px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; cursor:pointer;">
 <div><div style="font-size:12px; color:#6ee7b7; font-weight:800;">내 현재 스펙으로 지금 당장 아크메이지로 넘어가도 될까?</div><div style="font-size:15px; font-weight:900; color:#ffffff; margin-top:2px;">[내가 사신에서 아크메이지로 갈아탈 수 있을까? (v.1.0.0)] 시뮬레이터 실행하기</div></div>
            <span style="background:#059669; color:#fff; font-weight:900; font-size:12.5px; padding:8px 14px; border-radius:8px;">진단하러 가기 ➔</span>
          </div>
        </div>`;
      return;
    }

    // 4) 전환 판정기 Beta
    if (currentGuideType === 'transition_beta') {
      body.innerHTML = buildTransitionCheckerHtml();
      return;
    }

   // 5~6) 통합 직업·속성별 스킬 & 영웅 종합 공략 (1~4차 + 5번째 [완전 종결] 탭 · 원소창조 10돌 토글 연동)
    if (currentGuideType === 'job_build' || currentGuideType === 'skill' || currentGuideType === 'hero') {
      const mage4thDeal = guideElem === 'fire' ? '블레이즈 이럽션' : (guideElem === 'light' ? '플라즈마 이럽션' : '어비스 이럽션');
      const lord4thDealHero = guideElem === 'fire' ? '화련' : (guideElem === 'light' ? '청운' : '자월');
      const jMeta = JOB_NAMES_FULL[guideJob];
      const NO_AWK_GUIDE_SET = new Set(['원소돌파', '심판의 인장', '바토리', '나찰']);
      const mkBuildSlot = (name, tagText, noteText, isSkill, styleType) =>
        makeGuideSlotHtml(name, tagText, noteText, isSkill, styleType, NO_AWK_GUIDE_SET.has(name) ? 0 : 1);

      const radioControlsHtml = `
        <div style="background:#131d33; border:1.5px solid #475569; border-radius:14px; padding:14px 16px; margin-bottom:14px; display:flex; flex-direction:column; gap:12px;">
          <div>
            <label style="color:#fde047; font-size:12.5px; font-weight:800; margin-bottom:8px;">1. 전직 차수 &amp; 최종 종결 선택 (I ~ V)</label>
            <div class="radio-pill-group">
              ${[
                { s:1, label:`1차 (${jMeta.c1})` },
                { s:2, label:`2차 (${jMeta.c2})` },
                { s:3, label:`3차 (${jMeta.c3})` },
                { s:4, label:`4차 (${jMeta.c4})` },
                { s:5, label:`완전 종결 (별달해·5고패)` }
              ].map(it => `<div class="radio-pill tier-step-${it.s} ${guideBuildStep===it.s?'selected':''}" onclick="selectGuideBuildStep(${it.s})" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 6px; font-size:12.5px; font-weight:800;">${UI_SVG.roman(it.s, 20)}<span>${it.label}</span></div>`).join('')}
            </div>
          </div>
          <div>
            <label style="color:#e2e8f0; font-size:12.5px; font-weight:800; margin-bottom:8px;">2. 확인할 세팅 분야 선택 (스킬 / 영웅)</label>
            <div class="radio-pill-group">
              <div class="radio-pill cat-skill ${guideBuildTab==='skill'?'selected':''}" onclick="selectGuideBuildTab('skill')" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px 12px; font-size:14px; font-weight:800;">${UI_SVG.skill(22)}<span>스킬 세팅 보기</span></div>
              <div class="radio-pill cat-hero ${guideBuildTab==='hero'?'selected':''}" onclick="selectGuideBuildTab('hero')" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px 12px; font-size:14px; font-weight:800;">${UI_SVG.hero(22)}<span>영웅 세팅 보기</span></div>
            </div>
          </div>
        </div>
        ${(guideBuildTab === 'skill' && guideBuildStep === 5)
          ? (guideJob === 'lord'
              ? buildElemCreate10ToggleHtml('다크로드 최종 종결 분기! 원소창조 10돌 ON 시 주속성 디버프(881배)가 환영나비(241배)를 압도해 슬롯이 자동 교체됩니다.')
              : buildElemCreate10BlueBannerHtml('V. 완전 종결(5고패) 구간에서는 원소창조 10돌 효과로 주속성 디버프(불벼락·뇌전검무·암흑붕괴) 배율이 111배 ➔ 881배로 최종 완성됩니다.'))
          : ''}
      `;

      let contentHtml = '';
      if (guideBuildTab === 'skill') {
        const scytheTip = guideJob === 'reaper'
 ? `<strong>대사신 대낫 &amp; 강타 단계 필수 팁:</strong>장비는 가장 높은 것을 장착하되, 강타는 반드시 <strong>[강타 26단계 (고대 대낫 3)]</strong>을 선택하세요!`
 : (guideJob === 'mage'? `<strong>아크메이지 대낫 &amp; 강타 단계 필수 팁:</strong>반드시 <strong>[강타 27단계 (고대 대낫 2 - 스킬 피해량 증폭 1,500%)]</strong>를 사용하세요!`
 : `<strong>다크로드 대낫 &amp; 강타 단계 필수 팁:</strong>강타는 꼭 <strong>[강타 28단계(고대, 영스피 증폭 1,500%)]</strong>또는 <strong>[강타 24단계(신화, 500%)]</strong>를 착용하세요!`);

        const s1Fixed = [
          mkBuildSlot(jobOnlySkill, '직업 필수고정', guideJob==='reaper'?'강타 피해 증가':(guideJob==='mage'?'스킬 타격수 증가':'영웅스킬 피해 증가'), true, 'fix'),
          mkBuildSlot(elemDebuffSkill, '주속성 고정', '최소 9돌파 필수 (3각 111배)', true, 'fix'),
          mkBuildSlot('그림자 포효', '과도기 핵심', '9돌~2각 혼돈 · 후반 교체(불앜메 제외)', true, 'flex')
        ].join('');

        if (guideBuildStep === 1) {
          const s1Flex = [
            mkBuildSlot('오버드라이브', '★1순위 돌파', '나머지 2칸 중 최우선', true, 'flex'),
            mkBuildSlot('환영나비', '우선 돌파', '2상태이상 시 발동(9돌↑)', true, 'flex'),
            mkBuildSlot('엘리멘탈 차지', '우선 돌파', '돌파 높은 순 선택', true, 'flex'),
            mkBuildSlot('심판의 인장', '국밥 버프', '돌파 높은 순 선택', true, 'flex'),
            mkBuildSlot('원소돌파', '1각↑ 유효', '돌파 높은 순 선택', true, 'flex')
          ].join('');
          contentHtml = `<div class="stage-build-card" style="border-left-color:#38bdf8;">
 <div class="stage-build-header"><span class="stage-build-title">1차 전직 (${jMeta.c1}) 스킬 세팅 (고정 3칸 + 선택 2칸)</span><span class="grade-badge grade-advanced">5슬롯</span></div>
 <div style="font-size:12.5px; font-weight:800; color:#fda4af; margin-bottom:6px;">고정 3자리:</div>
            <div class="build-slot-grid">${s1Fixed}</div>
 <div style="font-size:12.5px; font-weight:800; color:#38bdf8; margin:14px 0 6px 0;">나머지 2자리 선택 후보 (오버드라이브 최우선 돌파):</div>
            <div class="build-slot-grid">${s1Flex}</div>
            <div class="build-tip-box" style="margin-top:12px;">• <strong>9돌파 미만 주의:</strong> 그림자 포효, 환영나비, ${elemDebuffSkill}는 <strong>9돌파 달성 시 투입</strong>하세요!<br>• <strong>그림자 포효 안내:</strong> 초·중반(원소창조 10돌·4차 Lv.75 전)에는 2각 혼돈과 111배 망각으로 매우 강력하지만, <strong>화염 아크메이지를 제외하면 후반에 빠지는 과도기 스킬</strong>입니다.</div>
          </div>`;
        } else if (guideBuildStep === 2) {
          let s2Slots = s1Fixed + mkBuildSlot('오버드라이브', '주력 버프', '고돌파 착용', true, 'flex') + mkBuildSlot('환영나비', '주력 버프', '엘차/심판/원소 택1', true, 'flex');
          let s2Cnt = '5슬롯';
          if (guideJob === 'mage') { s2Cnt = '6슬롯 (아크메이지 스킬 +1)'; s2Slots += mkBuildSlot(mage3rdDeal, '★1번슬롯 주력딜', `1번 슬롯 [${mage3rdDeal}] 배치!`, true, 'fix'); }
          const s2Prep = [
            mkBuildSlot('크림슨 웨이브', '3차 출혈준비', '고대·영원 무기 출혈 증폭 & 저주II 필수!', true, 'future'),
            mkBuildSlot(elemPulseSkill, '보유효과 준비', '주속성 보유효과 1각 필수', true, 'future'),
            ...(guideJob === 'mage' ? [mkBuildSlot(mage3rdDeal, '3차 메인딜 육성', '3차 스킬 집중 투자', true, 'fix')] : [])
          ].join('');
          contentHtml = `<div class="stage-build-card" style="border-left-color:#818cf8;">
 <div class="stage-build-header"><span class="stage-build-title">2차 전직 (${jMeta.c2}) 스킬 세팅 &amp; 3차 대비 육성</span><span class="grade-badge grade-unique">${s2Cnt}</span></div>
            <div class="build-slot-grid">${s2Slots}</div>
            <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;"><span class="shk-plus-sym">+</span> 2차 구간부터 미리 키울 스킬:</div>
            <div class="build-slot-grid">${s2Prep}</div>
          </div>`;
        } else if (guideBuildStep === 3) {
          let s3Slots = '', s3Cnt = '', s3Tip = '', s3CompareHtml = '';
          const mkCompareBar = (skA, subA, skB, subB, descHtml) => {
            const imgA = SKILL_ICON_MAP[skA], imgB = SKILL_ICON_MAP[skB];
            return `<div style="margin-top:12px; background:linear-gradient(135deg, rgba(56,189,248,0.12) 0%, #0b1120 100%); border:1.5px solid #38bdf8; border-radius:11px; padding:11px 14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
              <div style="display:flex; align-items:center; gap:9px; flex-shrink:0;">
                <div style="display:flex; align-items:center; gap:6px; background:#131d33; border:1px solid #475569; border-radius:8px; padding:5px 9px;">
                  <div class="icon-clean-wrap" style="width:34px; height:34px; border-radius:7px; border:1.5px solid #38bdf8; flex-shrink:0;"><img src="images/${imgA}.png" alt="${skA}" onerror="this.style.display='none';"></div>
                  <div style="line-height:1.2;"><div style="font-size:12px; font-weight:900; color:#ffffff;">${skA}</div><div style="font-size:10px; color:#7dd3fc; font-weight:700;">${subA}</div></div>
                </div>
                <span style="font-size:16px; font-weight:900; color:#fde047;">⇄</span>
                <div style="display:flex; align-items:center; gap:6px; background:#131d33; border:1px solid #475569; border-radius:8px; padding:5px 9px;">
                  <div class="icon-clean-wrap" style="width:34px; height:34px; border-radius:7px; border:1.5px solid #c084fc; flex-shrink:0;"><img src="images/${imgB}.png" alt="${skB}" onerror="this.style.display='none';"></div>
                  <div style="line-height:1.2;"><div style="font-size:12px; font-weight:900; color:#ffffff;">${skB}</div><div style="font-size:10px; color:#e9d5ff; font-weight:700;">${subB}</div></div>
                </div>
              </div>
              <div style="flex:1; min-width:220px; font-size:12px; color:#e2e8f0; line-height:1.55;">${descHtml}</div>
            </div>`;
          };

          if (guideJob === 'mage') {
            s3Cnt = '7슬롯 (원소창조 10돌 전 · 3차 기준)';
            const slot3 = guideElem === 'fire'
              ? mkBuildSlot('환영나비', '저주룬O 241배', '저주 룬 미착용 시 [불벼락] 사용!', true, 'flex')
              : mkBuildSlot('환영나비', '필수 버프 241배', '불베기(화상)+영웅 상태이상 상시 발동!', true, 'fix');
            const slot4 = guideElem === 'fire'
              ? mkBuildSlot('그림자 포효', '화염 핵심 111배', '4차 Lv.80 혼돈의 낙인까지 그대로 유지!', true, 'fix')
              : mkBuildSlot(elemDebuffSkill, '주속성 고정 111배', '4차 Lv.75 상위 낙인 & 종결까지 승계!', true, 'fix');
            s3Slots = [
              mkBuildSlot(mage3rdDeal,'★1번슬롯 메인딜','강화스킬 적용용 1번 배치!',true,'fix'),
              mkBuildSlot('지옥불베기','직업 고정','스킬 타격수 증가 버프 + 화상 부여',true,'fix'),
              slot3,
              slot4,
              mkBuildSlot('엘리멘탈 차지','고정 버프','3차 핵심 버프 (251배)',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','과성장 졸업 핵심',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★출혈 고정!','고대·영원 무기 출혈 증폭 & 저주II',true,'fix')
            ].join('');

            if (guideElem === 'fire') {
              s3CompareHtml = mkCompareBar('환영나비', '저주룬 O · 241배', '불벼락', '저주룬 X · 111배',
                '<strong style="color:#fde047;">화염 아크메이지 세팅 비교:</strong> [저주/저주 II] 룬이 있으면 <strong>환영나비 + 그림자 포효</strong>가 가장 강하며, 저주 룬이 없다면 나비가 안 켜지므로 <strong>불벼락 + 그림자 포효</strong>로 세팅하세요! (4차 Lv.75~80엔 불벼락+포효 고정)');
            } else if (guideElem === 'light') {
              s3CompareHtml = mkCompareBar('뇌전검무', '기본 추천 · 111배', '그림자 포효', '비교 선택 · 111배',
                '<strong style="color:#fde047;">번개 아크메이지 세팅 비교:</strong> 원소창조 10돌 · 4차 Lv.75 전까지는 두 스킬 모두 3각 111배로 동일합니다! <strong>각성 단계가 더 높은 쪽</strong>을 비석에서 비교해 사용하시고, <strong>4차 Lv.75(과부하의 낙인)부터는 뇌전검무로 고정</strong>하세요.');
            } else {
              s3Tip = `${shkIco('info','is-accent')}<strong>어둠 아크메이지 3차 팁:</strong> 어둠 속성은 <strong>암흑붕괴</strong> 자체가 2각 혼돈 + 111배를 지녀 그림자 포효가 필요 없으며, 4차 Lv.75(공포의 낙인) & 완전 종결까지 그대로 씁니다.`;
            }
          } else if (guideJob === 'reaper') {
            s3Cnt = '6슬롯 (원소창조 10돌 전 · 3차 기준)';
            s3Slots = [
              mkBuildSlot('썬더 오빗','사신 고정','3각 시 267.4배',true,'fix'),
              mkBuildSlot(elemDebuffSkill,'주속성 고정 111배','4차 Lv.75 상위 낙인 & 종결까지 승계!',true,'fix'),
              mkBuildSlot('엘리멘탈 차지','고정 버프','3차 251배',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','최우선 돌파/각성',true,'fix'),
              mkBuildSlot('환영나비','★핵심 241배','셀렌(감전)+루비(화상)로 상시 발동 (포효의 2.17배!)',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★출혈 고정!','고대·영원 무기 출혈 증폭 & 저주II 고정!',true,'fix')
            ].join('');

            if (guideElem === 'dark') {
              s3Tip = `${shkIco('info','is-accent')}<strong>어둠 사신 3차 팁:</strong> 어둠 속성은 <strong>암흑붕괴</strong> 자체가 2각 혼돈 + 111배를 갖추고 있어 그림자 포효 비교 없이 처음부터 <strong>환영나비 + 암흑붕괴</strong>로 쭉 가시면 됩니다!`;
            } else {
              s3CompareHtml = mkCompareBar(elemDebuffSkill, '기본 추천 · 111배', '그림자 포효', '비교 선택 · 111배',
                `<strong style="color:#fde047;">내 세팅에 따라 비교 선택!</strong> 원소창조 10돌 · 4차 Lv.75 전까지는 두 스킬 모두 3각 111배로 동일합니다. <strong>${elemDebuffSkill}</strong>를 기본으로 쓰되, <strong>그림자 포효의 각성이 더 높거나 저주 룬 없이 2각 혼돈(루비·격화 3상태이상)이 필요할 때</strong>는 수련동굴 비석에서 비교해 선택하세요! (※ 4차 Lv.75 상위 낙인부터는 ${elemDebuffSkill} 필수)`);
            }
          } else {
            s3Cnt = '5슬롯 (원소창조 10돌 전 · 3차 기준)';
            s3Slots = [
              mkBuildSlot('보이드 펄스','닼로 고정','영웅스킬 피해 버프',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★출혈 고정!','고대·영원 무기 출혈 증폭 & 저주II',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','최우선 돌파/각성',true,'fix'),
              mkBuildSlot('환영나비','★3차 핵심 241배','원소창조 10돌 전엔 포효·속성디버프(111배) 압도!',true,'fix'),
              mkBuildSlot('엘리멘탈 차지','고정 버프','3각 251배 버프',true,'fix')
            ].join('');
            s3Tip = `${shkIco('info','is-accent')}<strong>오버로드(3차) 5슬롯 안내:</strong> 원소창조 10돌 이전에는 <strong>환영나비(241배)</strong>가 포효·주속성 디버프(111배)보다 2.17배 강합니다! (※ 저주 룬 미착용 등으로 2상태이상 미달 시에만 임시로 그림자 포효 사용 / 원소창조 10돌 교체는 <strong>[V. 완전 종결]</strong> 탭 참고)`;
          }
          contentHtml = `<div class="stage-build-card" style="border-left-color:#a855f7;">
 <div class="stage-build-header"><span class="stage-build-title">3차 전직 (${jMeta.c3}) 스킬 세팅 (원소창조 10돌 이전)</span><span class="grade-badge grade-mythic">${s3Cnt}</span></div>
            <div class="build-slot-grid">${s3Slots}</div>
            ${s3CompareHtml}
            <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;"><span class="shk-plus-sym">+</span> 전 직업 공통 보유효과 스킬 (미장착 · 1각 필수):</div>
            <div class="build-slot-grid">${mkBuildSlot(elemPulseSkill,'보유효과 (1각 필수)','주속성 펄스 미장착 보유효과!',true,'future')}</div>
            ${s3Tip ? `<div class="build-tip-box" style="margin-top:12px;">${s3Tip}</div>` : ''}
          </div>`;
        } else if (guideBuildStep === 4) {
          let s4Slots = '', s4Cnt = '', s4Note = '', s4TopBanner = '';
          if (guideJob === 'mage') {
            s4Cnt = '7슬롯 (4차 이럽션 & Lv.75/80 낙인)';
            const fourth = guideElem === 'fire'
              ? mkBuildSlot('그림자 포효','★불앜메 Lv.80 종결!','4차 Lv.80 혼돈의 낙인(51배) ➔ 5,661배!',true,'fix')
              : mkBuildSlot('환영나비','번개·어둠 종결 241배','그림자 포효 졸업 · 3각 241배 고정!',true,'fix');
            s4Slots = [
              mkBuildSlot(mage4thDeal,'★4차 1번슬롯 메인딜',`[${mage3rdDeal}] 대체 신규 종결 딜스킬!`,true,'future'),
              mkBuildSlot('지옥불베기','직업 고정','스킬 타격수 증가 버프 (찰나의 집중/낙인 링크)',true,'fix'),
              mkBuildSlot(elemDebuffSkill,'★Lv.75 낙인 필수!','4차 Lv.75 상위 낙인 트리거 (포효 교체!)',true,'future'),
              fourth,
              mkBuildSlot('엘리멘탈 차지','고정 버프','3차 핵심 버프 (251배)',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','한계 초월(+700%) 링크 핵심',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★출혈 고정!','고대·영원 무기 출혈 증폭 & 저주II',true,'fix')
            ].join('');
            s4Note = guideElem === 'fire'
 ? `<strong>4차 슈프림(화염) 핵심:</strong>1번 슬롯을 <strong>[${mage4thDeal}]</strong>로 교체하세요! <strong>화염 아크메이지는 유일하게 4차 Lv.80 [혼돈의 낙인] 덕분에 [그림자 포효]를 끝까지 고정 사용</strong>합니다. (Lv.75 전까지는 3차처럼 나비+포효 가능)`
 : `<strong>4차 슈프림(번개·어둠) 핵심:</strong>1번 슬롯을 <strong>[${mage4thDeal}]</strong>로 교체하고, 4차 Lv.75 상위 낙인 해금 시 <strong>그림자 포효를 빼고 [${elemDebuffSkill}]</strong>를 투입해 <strong>환영나비 + ${elemDebuffSkill}</strong>조합으로 졸업합니다!`;
          } else if (guideJob === 'reaper') {
            s4Cnt = '6슬롯 (4차 Lv.75 상위 낙인 기준)';
            s4Slots = [
              mkBuildSlot('썬더 오빗','사신 고정','3각 시 267.4배',true,'fix'),
              mkBuildSlot(elemDebuffSkill,'★Lv.75 낙인 필수!','4차 Lv.75 상위 낙인 트리거 (Lv.74 전엔 포효 가능)',true,'future'),
              mkBuildSlot('엘리멘탈 차지','고정 버프','3차 251배',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','최우선 돌파/각성',true,'fix'),
              mkBuildSlot('환영나비','★핵심 241배','셀렌(감전)+루비(화상) 상시 발동!',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★출혈 고정!','고대·영원 무기 출혈 증폭 & 저주II 고정!',true,'fix')
            ].join('');
            s4Note = `${shkIco('info','is-accent')}<strong>그림리퍼(4차) 핵심 교체 시점:</strong> 4차 Lv.74 이전에는 3차처럼 <strong>그림자 포효(과도기)</strong>를 유지해도 되지만, <strong>Lv.75 상위 낙인(열상/과부하/공포의 낙인, 약 16만 배!)이 열리는 순간 포효를 빼고 [${elemDebuffSkill}]로 반드시 교체</strong>하세요!`;
          } else {
            s4Cnt = '5슬롯 (4차 소울이터 · 영웅 교체 구간)';
            s4TopBanner = `<div style="background:linear-gradient(135deg, rgba(250,204,21,0.18) 0%, #1c1917 100%); border:1.5px solid #facc15; border-radius:11px; padding:11px 14px; margin-bottom:12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
              <div style="font-size:12.5px; color:#fef08a; line-height:1.5;">
 <strong>4차 소울이터 안내:</strong>스킬 5슬롯은 3차와 동일하게 <strong>환영나비(241배)</strong>를 유지하며, <strong>4차 핵심 변경점은 [영웅 탭]의 신규 4차 메인딜 [${lord4thDealHero}] 교체</strong>입니다!
              </div>
 <button type="button"onclick="selectGuideBuildTab('hero')"style="background:#db2777; border:1px solid #f9a8d4; color:#fff; font-size:12px; font-weight:900; padding:6px 12px; border-radius:8px; cursor:pointer; white-space:nowrap;">4차 영웅 [${lord4thDealHero}] 보기 ➔</button>
            </div>`;
            s4Slots = [
              mkBuildSlot('보이드 펄스','닼로 고정','영웅스킬 피해 버프',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★출혈 고정!','고대·영원 무기 출혈 증폭 & 저주II',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','최우선 돌파/각성',true,'fix'),
              mkBuildSlot('환영나비','4차 유지 241배','원소창조 10돌 달성 전까지 고정 (V탭 참고)',true,'fix'),
              mkBuildSlot('엘리멘탈 차지','고정 버프','3각 251배 버프',true,'fix')
            ].join('');
 s4Note = `4차 소울이터 구간은 아직 원소창조 10돌 달성 전이므로 <strong>환영나비(241배)</strong>를 그대로 유지합니다. 추후 5고패 <strong>[원소창조 10돌]</strong>을 달성하는 시점에만 <strong>[V. 완전 종결]</strong>탭처럼 <strong>${elemDebuffSkill}(881배)</strong>로 교체하세요!`;
          }
          contentHtml = `<div class="stage-build-card" style="border-left-color:#facc15;">
 <div class="stage-build-header"><span class="stage-build-title">4차 전직 (${jMeta.c4}) 스킬 세팅 (원소창조 10돌 이전)</span><span class="grade-badge grade-legend">${s4Cnt}</span></div>
            ${s4TopBanner}
            <div class="build-slot-grid">${s4Slots}</div>
            <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;"><span class="shk-plus-sym">+</span> 전 직업 공통 보유효과 스킬 (미장착 · 1각 필수):</div>
            <div class="build-slot-grid">${mkBuildSlot(elemPulseSkill,'보유효과 (1각 필수)','주속성 펄스 미장착 보유효과!',true,'future')}</div>
            <div class="build-tip-box" style="margin-top:12px;">${s4Note}</div>
          </div>`;
        } else {
          // V. 완전 종결 탭 (별·달·해 + 5고패 원소창조 10돌 + 신스킬 (극) + 4차 Lv.85 찰나의 집중 II!)
          const debSkEx = guideElem === 'fire' ? '불벼락(극)' : (guideElem === 'light' ? '뇌전검무(극)' : '암흑 붕괴(극)');
          let s5Slots = '', s5Cnt = '', s5Note = '';
          if (guideJob === 'reaper') {
            s5Cnt = '6슬롯 · 완전 종결 (신스킬 (극) & 원소창조 10돌)';
            s5Slots = [
              mkBuildSlot('썬더 오빗','사신 고정','3각 267.4배',true,'fix'),
              mkBuildSlot(elemDebuffSkill,'★원소창조 881배!','원소창조 10돌(881배) + 75렙 낙인 종결!',true,'future'),
              mkBuildSlot(debSkEx,'★신스킬 619.8배!','환영나비(241배) 대체! 이전 스킬 3각 시 619.8배',true,'future'),
              mkBuildSlot('엘리멘탈 차지','고정 버프','3차 251배',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','최우선 3각',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★필수 고정!','고대·영원 무기 3종 보유 시 출혈 받피증 압도적!',true,'fix')
            ].join('');
 s5Note = `<strong>그림리퍼(사신) 완전 종결 해설:</strong>신스킬 <strong>[${debSkEx}]</strong>(3각 619.8배)가 환영나비(241배)를 완전히 대체합니다! (단, ${debSkEx} 2~3각 전까지는 환영나비 사용 · 4차 Lv.85 <strong>[불멸의 일격]</strong>달성 시 3상태이상 자동 충족으로 영웅에서 다시 <strong>루비</strong>채택 가능!)`;
          } else if (guideJob === 'mage') {
            s5Cnt = '7슬롯 · 완전 종결 (신스킬 (극) & Lv.85 찰나의 집중 II)';
            s5Slots = [
              mkBuildSlot(mage4thDeal,'★4차 1번슬롯 메인딜','운명 전환 II vs 주기 전환 II 비석 비교!',true,'future'),
              mkBuildSlot('지옥불베기','★Lv.85 찰나 II!','4차 Lv.85 찰나의 집중 II (전 맵 화상·감전·혼돈!)',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','한계 초월(+700%) 링크',true,'fix'),
              mkBuildSlot(elemDebuffSkill,'★원소창조 881배!','75렙 상위 낙인 + 원소창조 10돌 881배!',true,'future'),
              mkBuildSlot(debSkEx,'★신스킬 619.8배!','포효/나비 대체 종결 + 5슬롯 찰나의 집중!',true,'future'),
              mkBuildSlot('크림슨 웨이브','★필수 고정!','고대·영원 무기 풀증폭 출혈 받피증!',true,'fix'),
              mkBuildSlot('엘리멘탈 차지','고정 버프','3각 251배 버프',true,'fix')
            ].join('');
 s5Note = `<strong>슈프림(아크메이지) 완전 종결 해설:</strong><strong>[${debSkEx}]</strong>(619.8배) 출시로 ${guideElem==='fire'?'그림자 포효가 완전히 빠지고(※ 85렙 이전 불벼락(극) 3각 미보유 시엔 환영나비 채택!),':'환영나비가 빠지고,'} <strong>지옥불베기(찰나의 집중 II) + ${debSkEx}(기존 찰나의 집중)</strong>으로 최종 완성됩니다!`;
          } else {
            s5Cnt = '5슬롯 · 완전 종결 (신스킬 (극) & 원소창조 10돌)';
            const slot4 = hasElemCreate10
              ? mkBuildSlot(elemDebuffSkill,'★원소창조 881배!','원소창조 10돌 달성 ➔ 881배 고정!',true,'future')
              : mkBuildSlot('엘리멘탈 차지','미보유 시 251배','원소창조 10돌 달성 시 위쪽 토글을 ON으로 켜세요!',true,'flex');
            s5Slots = [
              mkBuildSlot('보이드 펄스','닼로 고정','영웅스킬 피해 버프',true,'fix'),
              mkBuildSlot('크림슨 웨이브','★필수 고정!','고대·영원 무기 풀증폭 출혈 받피증!',true,'fix'),
              mkBuildSlot('오버드라이브','고정 버프','최우선 3각',true,'fix'),
              slot4,
              mkBuildSlot(debSkEx,'★신스킬 619.8배!','엘차(251배)·나비(241배) 대체! 이전 스킬 3각 시 619.8배',true,'future')
            ].join('');
 s5Note = `<strong>소울이터(다크로드) 완전 종결 해설:</strong><strong>[${debSkEx}]</strong>(3각 619.8배)가 엘리멘탈 차지(251배)·환영나비(241배)를 압도하여 5슬롯 종결에 편입됩니다!`;
          }
          contentHtml = `<div class="stage-build-card" style="border-left-color:#e879f9; background:linear-gradient(150deg, rgba(168,85,247,0.14) 0%, #0f172a 100%);">
 <div class="stage-build-header"><span class="stage-build-title">완전 종결 (${jMeta.c4} · 신스킬 (극) &amp; Lv.85 찰나 II) 스킬 세팅</span><span class="grade-badge grade-immortal">${s5Cnt}</span></div>
            <div class="build-slot-grid">${s5Slots}</div>
            <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;"><span class="shk-plus-sym">+</span> 전 직업 공통 보유효과 스킬 (미장착 · 1각 필수):</div>
            <div class="build-slot-grid">${mkBuildSlot(elemPulseSkill,'보유효과 (1각 필수)','주속성 펄스 미장착 보유효과!',true,'future')}</div>
            <div class="build-tip-box" style="margin-top:12px; border-color:#c084fc;">${s5Note}</div>
          </div>`;
        }
        body.innerHTML = `${radioControlsHtml}${getMiniTooltipGuideBannerHtml()}<div class="build-tip-box" style="margin-bottom:14px; border-color:#38bdf8; background:rgba(56,189,248,0.1);">${scytheTip}</div>${contentHtml}`;
        return;
      }

      // 영웅 세팅 (1차 ~ 4차 + V. 완전 종결)
      const h1Cnt = guideJob === 'lord' ? '5슬롯 (다크로드 영웅 +1)' : '4슬롯';
      if (guideBuildStep === 1) {
        const h1Arr = [mkBuildSlot(jobOnlyHero,'직업 필수고정','최우선 육성',false,'fix'), mkBuildSlot('나리타','★3각 최우선','3각성 시 상시 501배',false,'fix'), mkBuildSlot(elemDebuffHero,'주속성 디버프','9돌파 이상 권장',false,'flex'), mkBuildSlot('루비','화상/디버프','3상태이상 충족 시',false,'flex')];
        if (guideJob === 'lord') h1Arr.splice(1, 0, mkBuildSlot('백운귀','닼로 +1슬롯','3각성 시 501배 필수 버퍼',false,'fix'));
        const h1Prep = [mkBuildSlot('솔라리스','3차 대비 육성','9돌 모피증 / 과성장졸업',false,'future'), mkBuildSlot('현묵','보유효과 육성','보유효과 1각 필수',false,'future'), mkBuildSlot(elemNewHero,'3차 디버퍼 육성','고각성 시 플레어류 대체',false,'future'), ...(guideJob==='lord'?[mkBuildSlot(lord3rdDealHero,'3차 메인딜','3차 주력 딜러 미리 육성!',false,'future')]:[])].join('');
        const h0 = [mkBuildSlot(jobOnlyHero,'직업 고정','셀렌/카엔/카엘',false,'fix'), mkBuildSlot('바토리','특급 감전','신화 전 감전 요원',false,'flex'), mkBuildSlot('나찰','특급 혼돈','강타게이지+혼돈',false,'flex')].join('');
        contentHtml = `<div class="stage-build-card" style="border-left-color:#38bdf8;">
 <div class="stage-build-header"><span class="stage-build-title">1차 전직 (${jMeta.c1}) 영웅 세팅 &amp; 육성 준비</span><span class="grade-badge grade-advanced">${h1Cnt}</span></div>
          <div class="build-slot-grid">${h1Arr.join('')}</div>
          <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;"><span class="shk-plus-sym">+</span> 3차 대비 함께 돌파 키워둘 영웅:</div>
          <div class="build-slot-grid">${h1Prep}</div>
          <div style="margin-top:14px; padding-top:12px; border-top:1px dashed #334155;">
 <div style="font-size:12.5px; font-weight:800; color:#94a3b8; margin-bottom:6px;">참고: 1차 전직 이전(신화 부족 시) 입문 대체 조합:</div>
            <div class="build-slot-grid">${h0}</div>
          </div>
        </div>`;
      } else if (guideBuildStep === 2) {
 const h2A = [mkBuildSlot('엘리시아','[A] 1번슬롯 고정','과성장 룬과 함께 채택',false,'fix'), mkBuildSlot(jobOnlyHero,'직업 필수고정','셀렌/카엔/카엘',false,'fix'), ...(guideJob==='lord'?[mkBuildSlot('백운귀','닼로 고정','3각성 버퍼',false,'fix')]:[]), mkBuildSlot('나리타','3각 필수','상시 501배',false,'fix'), mkBuildSlot('루비','격화룬 세트',`또는 ${elemDebuffHero} 채택`,false,'flex')].join('');
 const h2B = [mkBuildSlot('솔라리스','[B] 노과성장 채택','오버드라이브 각성과 함께!',false,'flex'), mkBuildSlot(jobOnlyHero,'직업 필수고정','셀렌/카엔/카엘',false,'fix'), ...(guideJob==='lord'?[mkBuildSlot('백운귀','닼로 고정','3각성 버퍼',false,'fix')]:[]), mkBuildSlot('나리타','3각 필수','상시 501배',false,'fix'), mkBuildSlot(elemDebuffHero,'주속성 디버프','플레어/프레이야/엘리제',false,'flex')].join('');
        contentHtml = `<div class="stage-build-card" style="border-left-color:#818cf8;">
 <div class="stage-build-header"><span class="stage-build-title">2차 전직 (${jMeta.c2}) 영웅 세팅 (과성장 vs 솔라리스 분기)</span><span class="grade-badge grade-unique">${h1Cnt}</span></div>
 <div style="font-size:12.5px; font-weight:800; color:#f43f5e; margin-bottom:6px;">[A] [과성장 룬 + 엘리시아 트리]:</div>
          <div class="build-slot-grid">${h2A}</div>
 <div style="font-size:12.5px; font-weight:800; color:#38bdf8; margin:14px 0 6px 0;">[B] [노과성장 + 솔라리스 트리]:</div>
          <div class="build-slot-grid">${h2B}</div>
        </div>`;
      } else if (guideBuildStep === 3) {
        let h3Slots = '', h3Cnt = '';
        if (guideJob === 'reaper') {
          h3Cnt = '5슬롯 (소울리퍼 영웅 +1)';
          h3Slots = [mkBuildSlot('엘리시아','1번슬롯 고정','오버3각 시 ➔ 솔라리스',false,'fix'), mkBuildSlot('셀렌','사신 고정','3각 883.5배',false,'fix'), mkBuildSlot(elemDebuffHero,'주속성 디버퍼',`시너지 후 ➔ ${elemNewHero}`,false,'flex'), mkBuildSlot('나리타','고정 버퍼','3각 상시 501배',false,'fix'), mkBuildSlot('루비','화상+디버프','3상태이상 유지',false,'fix')].join('');
        } else if (guideJob === 'mage') {
          h3Cnt = '4슬롯 (미스틱 동일)';
          h3Slots = [mkBuildSlot('엘리시아','1번슬롯 고정','오버3각 시 ➔ 솔라리스',false,'fix'), mkBuildSlot('카엔','앜메 고정','3각 267.4배',false,'fix'), mkBuildSlot(elemDebuffHero,'주속성 디버퍼',`시너지 후 ➔ ${elemNewHero}`,false,'flex'), mkBuildSlot('나리타','고정 버퍼','3각 상시 501배',false,'fix')].join('');
        } else {
          h3Cnt = '6슬롯 (오버로드 영웅 +1)';
          h3Slots = [mkBuildSlot('엘리시아','1번슬롯(과성장)','노과성장 시 메인딜을 1번에!',false,'flex'), mkBuildSlot(lord3rdDealHero,'3차 메인딜!','10돌 및 3각 최우선!',false,'fix'), mkBuildSlot('백운귀','닼로 고정','3각 501배',false,'fix'), mkBuildSlot(elemDebuffHero,'주속성 디버퍼',`시너지 후 ➔ ${elemNewHero}`,false,'flex'), mkBuildSlot('카엘','닼로 고정','3각 147.3배',false,'fix'), mkBuildSlot('나리타','고정 버퍼','3각 상시 501배',false,'fix')].join('');
        }
        const h3Sw = [mkBuildSlot(elemNewHero,'고각성 교체픽',`${elemDebuffHero} 풀돌 < ${elemNewHero} 1각`,false,'future'), mkBuildSlot('솔라리스','과성장 졸업픽','오버3각 시 엘리시아 대체',false,'future'), mkBuildSlot('현묵','★공통 보유효과','미장착 보유효과 (1각 필수!)',false,'future')].join('');
        contentHtml = `<div class="stage-build-card" style="border-left-color:#a855f7;">
 <div class="stage-build-header"><span class="stage-build-title">3차 전직 (${jMeta.c3}) 종결 영웅 세팅</span><span class="grade-badge grade-mythic">${h3Cnt}</span></div>
          <div class="build-slot-grid">${h3Slots}</div>
 <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;">조건 달성 시 교체 투입할 종결 영웅 &amp; 공통 보유효과:</div>
          <div class="build-slot-grid">${h3Sw}</div>
        </div>`;
      } else {
        // 4차 & V. 완전 종결 영웅 세팅
        const isFinal = (guideBuildStep === 5);
        let h4Slots = '', h4Cnt = '', h4Note = '';
        if (guideJob === 'reaper') {
          const fifthHero = (guideElem === 'dark' || isFinal)
            ? mkBuildSlot('루비', isFinal ? '★Lv.85 불멸일격 재채택!' : '★어둠사신 종결', isFinal ? '4차 Lv.85 [불멸의 일격]으로 3상태 자동 충족! (Lv.85 전 화염·번개는 케인 사용)' : '셀렌(감전)+암흑붕괴(혼돈)+루비(화상) 3상태 충족!', false, 'fix')
            : mkBuildSlot('케인', '★Lv.85 전 화염·번개 종결', '화상 부여(나비 241배 유지) + 모속피 증폭 101배! (4차 Lv.85 불멸의 일격 달성 시 루비 복귀)', false, 'future');
          h4Cnt = isFinal ? '5슬롯 · 완전 종결 (Lv.85 불멸의 일격 기준)' : '5슬롯 (그림리퍼 4차 · Lv.85 이전)';
          h4Slots = [mkBuildSlot('솔라리스','과성장 졸업','오버드라이브 3각 필수',false,'fix'), mkBuildSlot('셀렌','사신 고정','3각 883.5배 + 감전',false,'fix'), mkBuildSlot(elemNewHero,'주속성 신영웅','시너지 600점+ 3각',false,'fix'), mkBuildSlot('나리타','고정 버퍼','3각 상시 501배',false,'fix'), fifthHero].join('');
          h4Note = isFinal
 ? `<strong>그림리퍼(사신) 완전 종결 (Lv.85 불멸의 일격 기준):</strong>4차 Lv.85 [불멸의 일격]이 강타에 맞은 적에게 화상·감전·혼돈 3상태이상을 자동 부여하므로, 화염·번개 사신도 다시 <strong>[루비 (3각 121배 · 격화 시 161배)]</strong>를 최종 고정할 수 있습니다! (※ Lv.85 미만 화염·번개 사신은 <strong>케인</strong>유지)`
            : (guideElem === 'dark'
 ? `<strong>어둠 그림리퍼 종결:</strong>어둠 속성만 3상태이상(감전·혼돈·화상)이 자연 충족되므로 <strong>루비</strong>를 최종 고정합니다!`
 : `<strong>${guideElem==='fire'?'화염':'번개'} 그림리퍼 (4차 Lv.85 이전):</strong>그림자 포효가 빠지면 루비(3상태 미달) 대신 <strong>[케인 (3각 101배)]</strong>을 쓰다가, <strong>4차 Lv.85 [불멸의 일격] 달성 시 다시 [루비]로 복귀</strong>하세요!`);
        } else if (guideJob === 'mage') {
          h4Cnt = isFinal ? '4슬롯 · 완전 종결' : '4슬롯 (슈프림 종결)';
          h4Slots = [mkBuildSlot('솔라리스','과성장 졸업','오버드라이브 3각 필수',false,'fix'), mkBuildSlot('카엔','앜메 고정','3각 267.4배',false,'fix'), mkBuildSlot(elemNewHero,'주속성 신영웅','시너지 600점+ 3각',false,'fix'), mkBuildSlot('나리타','고정 버퍼','3각 상시 501배',false,'fix')].join('');
          h4Note = `${shkIco('info','is-accent')}<strong>슈프림(${isFinal?'완전 종결':'4차'}):</strong> 스킬 탭에서 <strong>[${mage4thDeal}]</strong>를 1번 슬롯에 배치하고, 영웅 4칸은 위 조합 + 보유효과 <strong>현묵</strong>으로 최종 졸업합니다.`;
        } else {
          h4Cnt = isFinal ? '6슬롯 · 완전 종결 (4차 영웅 동일)' : '6슬롯 (4차 신규 메인딜 교체!)';
          h4Slots = [
            mkBuildSlot(lord4thDealHero,'★4차 메인딜!',`[${lord3rdDealHero}] 대체 4차 종결 딜러!`,false,'future'),
            mkBuildSlot('솔라리스','과성장 졸업','오버드라이브 3각 필수',false,'fix'),
            mkBuildSlot('백운귀','닼로 고정','3각 상시 501배',false,'fix'),
            mkBuildSlot(elemNewHero,'주속성 신영웅','시너지 600점+ 3각',false,'fix'),
            mkBuildSlot('카엘','닼로 고정','3각 147.3배',false,'fix'),
            mkBuildSlot('나리타','고정 버퍼','3각 상시 501배',false,'fix')
          ].join('');
          h4Note = isFinal
 ? `<strong>소울이터(완전 종결):</strong>영웅 6칸은 4차 세팅과 동일하며, 최종 종결 핵심은 <strong>[스킬 탭]에서 원소창조 10돌 토글을 켜 [${elemDebuffSkill}(881배)]로 교체</strong>하는 것입니다! <button type="button"onclick="selectGuideBuildTab('skill')"style="margin-left:6px; background:#d97706; border:1px solid #fde047; color:#fff; font-size:11.5px; font-weight:900; padding:3px 9px; border-radius:6px; cursor:pointer;">스킬 종결 보기 ➔</button>`
 : `<strong>소울이터(4차):</strong>기존 3차 딜러([${lord3rdDealHero}])를 신규 4차 메인딜 영웅 <strong>[${lord4thDealHero}]</strong>으로 교체하고 위 6영웅 + 보유효과 <strong>현묵</strong>으로 완성합니다!`;
        }
        contentHtml = `<div class="stage-build-card" style="border-left-color:${isFinal?'#e879f9':'#facc15'};">
 <div class="stage-build-header"><span class="stage-build-title">${isFinal?'완전 종결':'4차 전직'} (${jMeta.c4}) 최종 종결 영웅 세팅</span><span class="grade-badge ${isFinal?'grade-immortal':'grade-legend'}">${h4Cnt}</span></div>
          <div class="build-slot-grid">${h4Slots}</div>
          <div style="font-size:12.5px; font-weight:800; color:#fde047; margin:14px 0 6px 0;"><span class="shk-plus-sym">+</span> 전 직업 공통 보유효과 영웅 (미장착 · 1각 필수):</div>
          <div class="build-slot-grid">${mkBuildSlot('현묵','★공통 보유효과','미장착 보유효과 (1각 필수!)',false,'future')}${mkBuildSlot('현야','★4차 보유효과','4차 Lv.10/25/40 모속피 (1각 필수!)',false,'future')}</div>
          <div class="build-tip-box" style="margin-top:12px;">${h4Note}</div>
        </div>`;
      }

      body.innerHTML = `${radioControlsHtml}${getMiniTooltipGuideBannerHtml()}${contentHtml}`;
      return;
    }

    // 7) 속성별 정령 5단계 세팅 가이드 (아코디언 제거 ➔ 5단계 라디오 버튼 선택)
    if (currentGuideType === 'spirit') {
      const elemKr = guideElem === 'fire' ? '화염' : (guideElem === 'light' ? '번개' : '어둠');
      const mkSp = (name, role, bg, isLeader = false) => {
        const key = name === '헤라' ? 'spirit_hella' : SPIRIT_IMG_MAP[name];
 const img = key ? `<img src="images/${key}.jpg"alt="${name}"style="width:100%;height:100%;object-fit:cover;display:block;"onerror="this.onerror=null;this.src='images/${key}.png';this.onerror=function(){this.parentElement.innerHTML='';};">`: '';
        return `<div class="build-slot-item" style="border-color:${isLeader?'#fbbf24':'#475569'}; padding:8px 6px; ${isLeader?'min-width:140px;max-width:160px;margin:0 auto 12px auto;':'min-width:115px;flex:1;'}"><span class="build-slot-tag" style="background:${bg}; color:#fff;">${role}</span><div class="build-slot-thumb" style="${isLeader?'width:62px;height:62px;':'width:48px;height:48px;'} border-color:${isLeader?'#fbbf24':'#475569'}; margin-bottom:5px;">${img}</div><div class="build-slot-name" style="font-size:${isLeader?'13.5px':'12px'};">${name}</div></div>`;
      };
 const board = (st, title) =>`<div style="background:#0b1120; border:1.5px solid #334155; border-radius:14px; padding:16px;"><div style="font-size:14.5px; font-weight:800; color:#ffffff; margin-bottom:12px; text-align:center;">${title}</div><div style="display:flex; justify-content:center;">${mkSp(st.leader.name, st.leader.role, st.leader.bg || '#e11d48', true)}</div><div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">${st.sups.map(s =>mkSp(s.name, s.role, s.bg || '#0284c7')).join('')}</div>${st.sub?.length ? `<div style="margin-top:12px; padding-top:10px; border-top:1px dashed #334155;"><div style="font-size:12px; font-weight:800; color:#fde047; margin-bottom:6px;">교체 가능한 서포터 후보군:</div><div style="display:flex; gap:8px; flex-wrap:wrap;">${st.sub.map(sp =>mkSp(sp.name, sp.role, '#ca8a04')).join('')}</div></div>`: ''}<div style="font-size:12.5px; color:#cbd5e1; margin-top:12px; background:rgba(15,23,42,0.85); padding:10px 14px; border-radius:8px; border:1px solid #334155;">${st.tip}</div></div>`;

      const sMap = {
        fire: {
 1:{ title:"1단계 : 3차 전직 이전 (초·중반 가성비)", leader:{name:"파이로",role:"초·중반 리더 (10돌)",bg:"#eab308"}, sups:[{name:"드라카",role:"서포터"},{name:"헤스티아",role:"서포터"},{name:"헤라",role:"무속성 명함",bg:"#6366f1"}], sub:[{name:"베인",role:"대체"},{name:"아그니아",role:"대체"},{name:"미라",role:"6돌 필수!"},{name:"플레미",role:"초반 리더"}], tip:"3차 이전 플레아 사용 불가! 무속성은 헤라(명함) 또는 미라 6돌 사용."},
 2:{ title:"2단계 : 3차 이후 & 시너지 200점 미만", leader:{name:"피라",role:"신화 리더"}, sups:[{name:"드라카",role:"서포터"},{name:"헤스티아",role:"서포터"},{name:"아인",role:"3차이후 명함!",bg:"#6366f1"}], sub:[{name:"베인",role:"대체"},{name:"아그니아",role:"대체"},{name:"헤라",role:"명함"}], tip:"시너지 200점 미만 시 베스타·플레아 제외! 아인 명함 투입 가능."},
 3:{ title:"3단계 : 시너지 200점 이상 (3차 리더 9돌)", leader:{name:"피라",role:"3차 리더 (9돌+)"}, sups:[{name:"베스타",role:"200점↑ 해금!"},{name:"플레아",role:"3차 핵심"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"드라카",role:"서브"},{name:"아그니아",role:"서브"},{name:"베인",role:"서브"}], tip:"시너지 200점 달성 시 베스타 해금 및 플레아 연계 투입!"},
 4:{ title:"4단계 : 시너지 300점 이상 (라바나 해금)", leader:{name:"피라",role:"3차 리더 (9돌)"}, sups:[{name:"라바나",role:"300점↑ 서포터",bg:"#a855f7"},{name:"플레아",role:"서포터"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"베스타",role:"서브"},{name:"드라카",role:"서브"}], tip:"라바나는 화염 시너지 300점 이상부터 사용 가능합니다!"},
          // 화염 5단계
 5:{ title:"5단계 : 4차 전직 & 시너지 400점+ (최종 종결)", leader:{name:"홍련 (4차전용)",role:"4차 종결 리더 (9돌)",bg:"#f43f5e"}, sups:[{name:"헬리아 (4차전용)",role:"4차 종결 서포터!",bg:"#f43f5e"},{name:"라바나",role:"서포터"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"플레아",role:"대체(구종결)"},{name:"베스타",role:"서브"},{name:"드라카",role:"서브"}], tip:"신규 4차 서포터 [헬리아](4차 Lv.40 서포터 장착효과 +3,000% · 풀돌 2,200%)가 플레아를 대체합니다! 홍련 9돌은 화염 시너지 400점+ 필수."}
        },
        light: {
 1:{ title:"1단계 : 3차 전직 이전 (초·중반 가성비)", leader:{name:"스파키",role:"초·중반 리더 (10돌)",bg:"#eab308"}, sups:[{name:"유레이",role:"서포터"},{name:"레비나",role:"서포터"},{name:"헤라",role:"무속성 명함",bg:"#6366f1"}], sub:[{name:"레이메이",role:"대체"},{name:"미라",role:"6돌 필수!"},{name:"볼트",role:"초반 리더"}], tip:"3차 이전 엘로아 발동 안 됨! 무속성은 헤라(명함) 또는 미라 6돌 사용."},
 2:{ title:"2단계 : 3차 이후 & 시너지 200점 미만", leader:{name:"루미아",role:"신화 리더"}, sups:[{name:"유레이",role:"서포터"},{name:"레비나",role:"서포터"},{name:"아인",role:"3차이후 명함!",bg:"#6366f1"}], sub:[{name:"레이메이",role:"대체"},{name:"헤라",role:"명함"}], tip:"시너지 200점 미만 시 바즈라·엘로아 제외!"},
 3:{ title:"3단계 : 시너지 200점 이상 (3차 리더 9돌)", leader:{name:"루미아",role:"3차 리더 (9돌+)"}, sups:[{name:"바즈라",role:"200점↑ 해금!"},{name:"엘로아",role:"3차 핵심"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"유레이",role:"서브"},{name:"레비나",role:"서브"},{name:"레이메이",role:"서브"}], tip:"시너지 200점 달성 시 바즈라 해금 및 엘로아 투입!"},
 4:{ title:"4단계 : 시너지 300점 이상 (제피라 해금)", leader:{name:"루미아",role:"3차 리더 (9돌)"}, sups:[{name:"제피라",role:"300점↑ 서포터",bg:"#a855f7"},{name:"엘로아",role:"서포터"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"바즈라",role:"서브"},{name:"유레이",role:"서브"}], tip:"제피라는 번개 시너지 300점 이상부터 사용 가능합니다!"},
          // 번개 5단계
 5:{ title:"5단계 : 4차 전직 & 시너지 400점+ (최종 종결)", leader:{name:"라이자 (4차전용)",role:"4차 종결 리더 (9돌)",bg:"#f43f5e"}, sups:[{name:"아스트라 (4차전용)",role:"4차 종결 서포터!",bg:"#f43f5e"},{name:"제피라",role:"서포터"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"엘로아",role:"대체(구종결)"},{name:"바즈라",role:"서브"},{name:"유레이",role:"서브"}], tip:"신규 4차 서포터 [아스트라](4차 Lv.40 서포터 장착효과 +3,000% · 풀돌 2,200%)가 엘로아를 대체합니다! 라이자 9돌은 번개 시너지 400점+ 필수."}
        },
        dark: {
 1:{ title:"1단계 : 3차 전직 이전 (초·중반 가성비)", leader:{name:"크로노",role:"초·중반 리더 (10돌)",bg:"#eab308"}, sups:[{name:"아케론",role:"서포터"},{name:"에레보스",role:"서포터"},{name:"헤라",role:"무속성 명함",bg:"#6366f1"}], sub:[{name:"녹스",role:"대체"},{name:"세이라",role:"대체"},{name:"미라",role:"6돌 필수!"},{name:"더스크",role:"초반 리더"}], tip:"3차 이전 니벨 발동 안 됨! 무속성은 헤라(명함) 또는 미라 6돌 사용."},
 2:{ title:"2단계 : 3차 이후 & 시너지 200점 미만", leader:{name:"녹시아",role:"신화 리더"}, sups:[{name:"아케론",role:"서포터"},{name:"에레보스",role:"서포터"},{name:"아인",role:"3차이후 명함!",bg:"#6366f1"}], sub:[{name:"녹스",role:"대체"},{name:"세이라",role:"대체"},{name:"헤라",role:"명함"}], tip:"시너지 200점 미만 시 할로우·니벨 제외!"},
 3:{ title:"3단계 : 시너지 200점 이상 (3차 리더 9돌)", leader:{name:"녹시아",role:"3차 리더 (9돌+)"}, sups:[{name:"할로우",role:"200점↑ 해금!"},{name:"니벨",role:"3차 핵심"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"아케론",role:"서브"},{name:"에레보스",role:"서브"},{name:"녹스",role:"서브"}], tip:"시너지 200점 달성 시 할로우 해금 및 니벨 투입!"},
 4:{ title:"4단계 : 시너지 300점 이상 (모르나 해금)", leader:{name:"녹시아",role:"3차 리더 (9돌)"}, sups:[{name:"모르나",role:"300점↑ 서포터",bg:"#a855f7"},{name:"니벨",role:"서포터"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"할로우",role:"서브"},{name:"에레보스",role:"서브"}], tip:"모르나는 어둠 시너지 300점 이상부터 사용 가능합니다!"},
          // 어둠 5단계
 5:{ title:"5단계 : 4차 전직 & 시너지 400점+ (최종 종결)", leader:{name:"릴리스 (4차전용)",role:"4차 종결 리더 (9돌)",bg:"#f43f5e"}, sups:[{name:"베스페라 (4차전용)",role:"4차 종결 서포터!",bg:"#f43f5e"},{name:"모르나",role:"서포터"},{name:"아인",role:"공용 서포터",bg:"#6366f1"}], sub:[{name:"니벨",role:"대체(구종결)"},{name:"할로우",role:"서브"},{name:"에레보스",role:"서브"}], tip:"신규 4차 서포터 [베스페라](4차 Lv.40 서포터 장착효과 +3,000% · 풀돌 2,200%)가 니벨을 대체합니다! 릴리스 9돌은 어둠 시너지 400점+ 필수."}
        }
      }[guideElem];

     const spStepBtns = [
        { s:1, label:"1단계", sub:"3차 이전" },
        { s:2, label:"2단계", sub:"200점 미만" },
        { s:3, label:"3단계", sub:"200점+" },
        { s:4, label:"4단계", sub:"300점+" },
        { s:5, label:"5단계", sub:"4차·400점+" }
      ].map(b => `<div class="radio-pill tier-step-${b.s} ${guideSpiritStep===b.s?'selected':''}" onclick="selectGuideSpiritStep(${b.s})" style="display:flex; align-items:center; justify-content:center; gap:7px; padding:9px 6px; font-size:12.5px; line-height:1.25;">${UI_SVG.roman(b.s, 22)}<div style="text-align:left;"><strong>${b.label}</strong><br><small style="color:${guideSpiritStep===b.s?'#fef08a':'#cbd5e1'}; font-size:10.5px;">${b.sub}</small></div></div>`).join('');

      const curSpiritData = sMap[guideSpiritStep] || sMap[1];
      body.innerHTML = `<div class="stage-build-card" style="border-left-color:#6366f1;">
        <div class="stage-build-header">
 <span class="stage-build-title">[${elemKr}] 속성 정령 5단계 시너지 로드맵</span>
 <a href="https://naver.me/59lnaObJ"target="_blank"rel="noopener noreferrer"style="font-size:12px; color:#38bdf8; font-weight:800; text-decoration:none; background:rgba(56,189,248,0.15); padding:4px 10px; border-radius:6px; border:1px solid #38bdf8;">붉양님 정령 원문 공략 ➔</a>
        </div>
        <div style="background:#131d33; border:1px solid #334155; border-radius:12px; padding:10px 12px; margin-bottom:14px;">
 <label style="color:#7dd3fc; font-size:12px; font-weight:800; margin-bottom:7px;">내 정령 시너지 진행 단계 선택</label>
          <div class="radio-pill-group">${spStepBtns}</div>
        </div>
        ${board(curSpiritData, curSpiritData.title)}
      </div>`;
      return;
    }

    // 8) 1~4차 전직 특성 도우미
    if (currentGuideType === 'trait') renderTraitGuideFull(body);
  }

  // ==================== 5고패 돌파/각성 독립 자동·수동 애니메이션 엔진 ====================
  let end5BrkTimer = null;
  let end5AwkTimer = null;
  let end5AnimPaused = { brk: false, awk: true };
  let end5BrkStepIdx = 0;
  let end5AwkStepIdx = 0;

  const END5_BRK_SEQ = [
    { vals:[0,0,0,0,0],     hit:-1, txt:'[시작] 5고패 명함(0돌) 상태' },
    { vals:[0,0,0,3,0],     hit:3,  txt:'STEP 1 · [원소창조] 단독 선행 3돌' },
    { vals:[0,0,0,6,0],     hit:3,  txt:'STEP 1 · [원소창조] 단독 선행 6돌' },
    { vals:[0,0,0,9,0],     hit:3,  txt:'STEP 1 · [원소창조] 단독 선행 9돌' },
    { vals:[0,0,0,10,0],    hit:3,  txt:'STEP 1 완료 · [원소창조] 최우선 10돌파 달성!' },
    { vals:[3,0,0,10,0],    hit:0,  txt:'STEP 2 · 1순위 고패 3돌' },
    { vals:[3,3,0,10,0],    hit:1,  txt:'STEP 2 · 근원관통 3돌' },
    { vals:[3,3,3,10,0],    hit:2,  txt:'STEP 2 · 3순위 주속성 3돌' },
    { vals:[3,3,3,10,3],    hit:4,  txt:'STEP 2 · 고대의 기억 3돌 (전원 3돌 완료)' },
    { vals:[6,3,3,10,3],    hit:0,  txt:'STEP 2 · 1순위 고패 6돌' },
    { vals:[6,6,3,10,3],    hit:1,  txt:'STEP 2 · 근원관통 6돌' },
    { vals:[6,6,6,10,3],    hit:2,  txt:'STEP 2 · 3순위 주속성 6돌' },
    { vals:[6,6,6,10,6],    hit:4,  txt:'STEP 2 · 고대의 기억 6돌 (전원 6돌 완료)' },
    { vals:[9,6,6,10,6],    hit:0,  txt:'STEP 2 · 1순위 고패 9돌' },
    { vals:[9,9,6,10,6],    hit:1,  txt:'STEP 2 · 근원관통 9돌' },
    { vals:[9,9,9,10,6],    hit:2,  txt:'STEP 2 · 3순위 주속성 9돌' },
    { vals:[9,9,9,10,9],    hit:4,  txt:'STEP 2 · 고대의 기억 9돌 (전원 9돌 완료)' },
    { vals:[10,9,9,10,9],   hit:0,  txt:'STEP 3 · 1순위 고패 10돌!' },
    { vals:[10,10,9,10,9],  hit:1,  txt:'STEP 3 · 근원관통 10돌!' },
    { vals:[10,10,10,10,9], hit:2,  txt:'STEP 3 · 3순위 주속성 10돌!' },
 { vals:[10,10,10,10,10],hit:4, txt:'최종 완성 · [고대의 기억] 10돌 (총 50돌 졸업!)'},
 { vals:[10,10,10,10,10],hit:-1, txt:'총 50돌파 완성! (처음부터 다시 재생)'}
  ];

  const END5_AWK_SEQ = [
    { vals:[0,0,0,0,0], hit:-1, txt:'[대기] 우측 [▶ 각성 순서 재생] 버튼을 눌러 순서 확인' },
    { vals:[0,0,0,1,0], hit:3,  txt:'STEP 1 (5각 컷) · 원소창조 1각' },
    { vals:[1,0,0,1,0], hit:0,  txt:'STEP 1 (5각 컷) · 1순위 1각' },
    { vals:[1,1,0,1,0], hit:1,  txt:'STEP 1 (5각 컷) · 근원관통 1각' },
    { vals:[1,1,1,1,0], hit:2,  txt:'STEP 1 (5각 컷) · 3순위 1각' },
 { vals:[1,1,1,1,1], hit:4, txt:'전원 1각 완료 (총 5각 증폭 해금!)'},
    { vals:[1,1,1,2,1], hit:3,  txt:'STEP 2 (10각 컷) · 원소창조 선행 2각' },
    { vals:[1,1,1,3,1], hit:3,  txt:'STEP 2 (10각 컷) · 원소창조 최우선 3각!' },
    { vals:[2,1,1,3,1], hit:0,  txt:'STEP 2 (10각 컷) · 1순위 2각' },
    { vals:[2,2,1,3,1], hit:1,  txt:'STEP 2 (10각 컷) · 근원관통 2각' },
 { vals:[2,2,2,3,1], hit:2, txt:'3순위 2각 완료 (총 10각 증폭 해금!)'},
    { vals:[2,2,2,3,2], hit:4,  txt:'STEP 3 (15각 졸업) · 고대의 기억 2각' },
    { vals:[3,2,2,3,2], hit:0,  txt:'STEP 3 (15각 졸업) · 1순위 3각' },
    { vals:[3,3,2,3,2], hit:1,  txt:'STEP 3 (15각 졸업) · 근원관통 3각' },
    { vals:[3,3,3,3,2], hit:2,  txt:'STEP 3 (15각 졸업) · 3순위 3각' },
 { vals:[3,3,3,3,3], hit:4, txt:'최종 졸업 · 고대의 기억 3각 (올 3각 · 총 15각!)'},
 { vals:[3,3,3,3,3], hit:-1, txt:'올 3각(15각) 졸업! (처음부터 다시 재생)'}
  ];

  function renderEnd5BrkFrame() {
    const stage = document.getElementById('end5_brk_anim_stage');
    if (!stage) { if (end5BrkTimer) { clearInterval(end5BrkTimer); end5BrkTimer = null; } return; }
    const items = window._end5AnimItems || [];
    const bf = END5_BRK_SEQ[end5BrkStepIdx % END5_BRK_SEQ.length];
    const brkSum = bf.vals.reduce((a, b) => a + b, 0);
    const bar = document.getElementById('end5_brk_status_bar');
    if (bar) bar.innerHTML = `<span>${bf.txt}</span><span style="color:#34d399;">총 돌파: ${brkSum} / 50</span>`;
    stage.innerHTML = items.map((it, idx) => {
      const v = bf.vals[idx] || 0;
      const cls = idx === bf.hit ? 'is-hit' : (v >= 10 ? 'is-done' : '');
      return `<div class="end5-anim-card ${cls}">
        <span style="font-size:10px; color:#94a3b8; font-weight:800;">${it.role}</span>
        <div class="icon-clean-wrap" style="width:52px; height:52px; border-radius:9px; border:1.5px solid ${v>=10?'#34d399':'#475569'};">
          <div class="icon-stars-top">${getBreakStarHtml(v)}</div>
          <img src="images/${it.img}.jpg" onerror="this.onerror=null;this.src='images/${it.img}.png';">
        </div>
        <div style="font-size:11.5px; font-weight:900; color:#ffffff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%;">${it.name}</div>
        <span style="font-size:12.5px; font-weight:900; color:${v>=10?'#34d399':(idx===bf.hit?'#fde047':'#7dd3fc')};">${v}돌</span>
      </div>`;
    }).join('');
  }

  function renderEnd5AwkFrame() {
    const stage = document.getElementById('end5_awk_anim_stage');
    if (!stage) { if (end5AwkTimer) { clearInterval(end5AwkTimer); end5AwkTimer = null; } return; }
    const items = window._end5AnimItems || [];
    const af = END5_AWK_SEQ[end5AwkStepIdx % END5_AWK_SEQ.length];
    const awkSum = af.vals.reduce((a, b) => a + b, 0);
    const bar = document.getElementById('end5_awk_status_bar');
    if (bar) bar.innerHTML = `<span>${af.txt}</span><span style="color:#fde047;">총 각성: ${awkSum} / 15</span>`;
    stage.innerHTML = items.map((it, idx) => {
      const v = af.vals[idx] || 0;
      const cls = idx === af.hit ? 'is-hit' : (v >= 3 ? 'is-done' : '');
      return `<div class="end5-anim-card ${cls}">
        <span style="font-size:10px; color:#94a3b8; font-weight:800;">${it.role}</span>
        <div class="icon-clean-wrap" style="width:52px; height:52px; border-radius:9px; border:1.5px solid ${v>=3?'#e879f9':'#475569'};">
          <div class="icon-stars-top is-awk">${getAwkStarHtml(v)}</div>
          <img src="images/${it.img}.jpg" onerror="this.onerror=null;this.src='images/${it.img}.png';">
        </div>
        <div style="font-size:11.5px; font-weight:900; color:#ffffff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%;">${it.name}</div>
        <span style="font-size:12.5px; font-weight:900; color:${v>=3?'#f0abfc':(idx===af.hit?'#fde047':'#cbd5e1')};">${v}각</span>
      </div>`;
    }).join('');
  }

  function restartEnd5Anim(kind) {
    const btn = document.getElementById(`end5_${kind}_pause_btn`);
    if (kind === 'brk') {
      if (end5BrkTimer) { clearInterval(end5BrkTimer); end5BrkTimer = null; }
      end5AnimPaused.brk = false;
      end5BrkStepIdx = 0;
 if (btn) btn.innerText = '|| 일시정지';
      renderEnd5BrkFrame();
      end5BrkTimer = setInterval(() => {
        end5BrkStepIdx = (end5BrkStepIdx + 1) % END5_BRK_SEQ.length;
        renderEnd5BrkFrame();
      }, 550);
    } else {
      if (end5AwkTimer) { clearInterval(end5AwkTimer); end5AwkTimer = null; }
      end5AnimPaused.awk = false;
      end5AwkStepIdx = 1;
 if (btn) btn.innerText = '|| 일시정지';
      renderEnd5AwkFrame();
      end5AwkTimer = setInterval(() => {
        end5AwkStepIdx = (end5AwkStepIdx + 1) % END5_AWK_SEQ.length;
        renderEnd5AwkFrame();
      }, 550);
    }
  }

  function toggleEnd5AnimPause(kind) {
    end5AnimPaused[kind] = !end5AnimPaused[kind];
    const btn = document.getElementById(`end5_${kind}_pause_btn`);
    if (kind === 'brk') {
 if (btn) btn.innerText = end5AnimPaused.brk ? '▶ 다시 재생': '|| 일시정지';
      if (end5BrkTimer) { clearInterval(end5BrkTimer); end5BrkTimer = null; }
      if (!end5AnimPaused.brk) {
        end5BrkTimer = setInterval(() => {
          end5BrkStepIdx = (end5BrkStepIdx + 1) % END5_BRK_SEQ.length;
          renderEnd5BrkFrame();
        }, 550);
      }
    } else {
 if (btn) btn.innerText = end5AnimPaused.awk ? '▶ 각성 순서 재생': '|| 일시정지';
      if (end5AwkTimer) { clearInterval(end5AwkTimer); end5AwkTimer = null; }
      if (!end5AnimPaused.awk) {
        if (end5AwkStepIdx === 0) { end5AwkStepIdx = 1; renderEnd5AwkFrame(); }
        end5AwkTimer = setInterval(() => {
          end5AwkStepIdx = (end5AwkStepIdx + 1) % END5_AWK_SEQ.length;
          renderEnd5AwkFrame();
        }, 550);
      }
    }
  }

  function startEndgame5AncAnimations() {
    if (end5BrkTimer) { clearInterval(end5BrkTimer); end5BrkTimer = null; }
    if (end5AwkTimer) { clearInterval(end5AwkTimer); end5AwkTimer = null; }
    end5BrkStepIdx = 0;
    end5AwkStepIdx = 0;
    end5AnimPaused = { brk: false, awk: true };
    renderEnd5BrkFrame();
    renderEnd5AwkFrame();
    // 돌파 순서만 자동 재생 (0.55초 간격), 각성은 수동 버튼 클릭 시 재생!
    end5BrkTimer = setInterval(() => {
      end5BrkStepIdx = (end5BrkStepIdx + 1) % END5_BRK_SEQ.length;
      renderEnd5BrkFrame();
    }, 550);
  }

  // =========================================================================
  // [SECTION 15] 1~4차 전직 특성 도우미 (1차 자동 추천 · 2차 Global DP · 3차 특화)
  // =========================================================================
  let currentTraitTabStep = 0;
  let currentTrait1stLv = 1;
  let currentTrait2ndLv = 1;
  let currentTrait2ndSubTab = 'mark';
  let trait2SealAwk65 = true;
  let trait2Job1Lv80 = false;
  let trait2Lv80ManualOff = false;
  let currentTrait3rdLv = 0;
  let currentTrait4thLv = 0;
  let currentLord3rdMode = 'other';
  let traitUseOvergrowth = false;
  let reaperHas3Ancient = false;

  const TRAIT_TIER_SEQUENCE = [
    { key:"normal", kr:"하급", cls:"tt-normal" }, { key:"middle", kr:"중급", cls:"tt-middle" },
    { key:"advanced", kr:"상급", cls:"tt-advanced" }, { key:"unique", kr:"특급", cls:"tt-unique" },
    { key:"legend", kr:"전설", cls:"tt-legend" }, { key:"mythic", kr:"신화", cls:"tt-mythic" },
    { key:"ancient", kr:"고대", cls:"tt-ancient" }, { key:"eternal", kr:"영원", cls:"tt-eternal" },
    { key:"immortal", kr:"불멸", cls:"tt-immortal" }, { key:"heaven", kr:"천상", cls:"tt-heaven" },
    { key:"abyss", kr:"절대", cls:"tt-abyss" }, { key:"origin", kr:"기원", cls:"tt-origin" },
    { key:"primordial", kr:"태초", cls:"tt-primordial" }, { key:"kalpa", kr:"영겁", cls:"tt-kalpa" },
    { key:"transcend", kr:"초월", cls:"tt-transcend" }, { key:"infinite", kr:"무한", cls:"tt-infinite" },
    { key:"solar", kr:"태양", cls:"tt-solar" }, { key:"genesis", kr:"창세", cls:"tt-genesis" }
  ];

  function getTraitTierMeta(tierKey) {
    return TRAIT_TIER_SEQUENCE.find(t => t.key === tierKey) || TRAIT_TIER_SEQUENCE[0];
  }

  function buildTierSeq(startTierKey, count, customPreTiers = []) {
    const res = [...customPreTiers];
    const startIdx = TRAIT_TIER_SEQUENCE.findIndex(t => t.key === startTierKey);
    for (let i = 0; res.length < count; i++) res.push(TRAIT_TIER_SEQUENCE[Math.min(TRAIT_TIER_SEQUENCE.length - 1, startIdx + i)].key);
    return res;
  }

  const TRAIT_1ST_DB = {
    reaper: [
      { id:"rp_base_dmg", name:"전직 강타 피해량 증가(%)", lvs:[1,25], tiers:["normal","advanced"], vals:[50,500], descFn:v => `전직 강타 피해량이 +${v}% 증가한다.` },
      { id:"rp_enh_strike", name:"강화 강타 사용", lvs:[5,35,40,50,55,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",14,["normal","unique","legend","mythic","ancient"]), vals:[500,3500,8000,18000,54000,300000,1200000,2400000,4800000,9600000,19200000,38400000,76800000,153600000], descFn:(v,lv) => `강타 ${lv===5?5:3}회 사용 후 다음 강타 피해량 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"rp_lv_dmg", name:"전직 레벨당 전직 강타 피해량 증가", lvs:[10,40,55,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["middle","legend","ancient"]), vals:[10,25,80,1500,3000,6000,12000,24000,48000,96000,192000,384000], descFn:v => `전직 레벨 1당 전직 강타 피해량 +${formatKoreanNumber(v)}%` },
      { id:"rp_hit_reduce", name:"강타 타수 감소", lvs:[15], tiers:["mythic"], vals:[15], descFn:v => `강타 발동 필요 기본 공격 타수가 ${v}회 감소한다. (Lv.15 신화 -15회 착용!)` },
      { id:"rp_skill_to_strike", name:"스킬 피해량(%) 1당 전직 강타 피해량 증가", isOvergrowthCore:true, lvs:[20,30,45,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","unique","legend"]), vals:[0.1,0.15,0.25,0.4,0.8,1.6,3.2,6.4,12.8,25.6,51.2,102.4], descFn:v => `스킬 피해량(%) 1당 전직 강타 피해량 +${v}% 증가` },
      { id:"rp_hero_to_strike", name:"영웅 스킬 피해량(%) 1당 전직 강타 피해량 증가", lvs:[20,30,45,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","unique","legend"]), vals:[0.1,0.15,0.25,0.4,0.8,1.6,3.2,6.4,12.8,25.6,51.2,102.4], descFn:v => `영웅 스킬 피해량(%) 1당 전직 강타 피해량 +${v}% 증가` },
      { id:"rp_hit_fix", name:"강타 타수 고정 및 피해량 증가", lvs:[25,40,50,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","legend","mythic"]), vals:[250,700,1500,10000,20000,40000,80000,160000,320000,640000,1280000,2560000], descFn:(v,lv) => `강타 타수 ${lv===25?10:20} 고정, 피해량 +${formatKoreanNumber(v)}% (※영원 난타 룬 없으면 미사용)` },
 { id:"rp_decay_atk", name:"전직 공격력(%) 대폭 증가 후 1초마다 감소", isUnstableBurst:true, lvs:[25,40,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["advanced","legend","eternal"]), vals:[20000,50000,200000,500000,750000,1000000,1500000,2000000,2500000,3000000,3500000,4000000], decays:[4000,10000,40000,100000,100000,150000,200000,250000,300000,350000,400000,450000], descFn:(v,lv,idx,o) =>`전투 시작 시 공증 +${formatKoreanNumber(v)}% (초당 -${formatKoreanNumber(o.decays[idx])}%) 불발 주의`},
      { id:"rp_awk_cd", name:"각성기 충전 시간 감소 및 버프 효과 상승", lvs:[25,40,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["advanced","legend","eternal"]), vals:[16000,175000,6100000,45625000,68437500,89000000,115000000,149000000,193000000,250000000,324000000,420000000], descFn:v => `각성기 충전 -3초, 사용 후 전직 공격력 증폭 +${formatKoreanNumber(v)}%` },
      { id:"rp_stack_dmg", name:"스택에 따른 피해량 증가", lvs:[30,50,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["unique","mythic","eternal"]), vals:[1000,10000,20000,100000,200000,400000,800000,1600000,3200000,6400000,12800000,25600000], descFn:(v,lv) => `강타 시 스택 10 획득, ${lv<=50?50:10}스택 시 모든 강타 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"rp_step_dmg", name:"착용한 강타 단계에 따른 피해량 증가", lvs:[35,60,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",11,["unique","eternal"]), vals:[1000,40000,100000,200000,400000,800000,1600000,3200000,6400000,12800000,25600000], descFn:(v,lv) => `착용 강타 ${lv===35?21:(lv===60?25:26)}단계 이상 시 모든 강타 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"rp_seal_awk", name:"각성기 봉인 및 모든 강타 피해량(%) 증가", lvs:[65,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("immortal",10), vals:[100000,250000,500000,1000000,2000000,4000000,8000000,16000000,32000000,64000000], descFn:v => `각성기 봉인(버프 즉시 획득), 강타 26단계↑ 시 모든 강타 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"rp_awk_hits", name:"각성기 사용 시간 및 타격수 증가", lvs:[75,85,95,115,125,135,145], tiers:buildTierSeq("heaven",7), vals:[1500,3000,6000,12000,24000,48000,96000], descFn:v => `각성기 시간 +2초, 타격수 +${v.toLocaleString()}회 (※각성기 봉인 시 미사용)` },
      { id:"rp_strike_buff", name:"강타 버프 효과 추가", lvs:[80,90,100,110,120,130,140,150], tiers:buildTierSeq("abyss",8), vals:[500000,1000000,2000000,4000000,8000000,16000000,32000000,64000000], descFn:v => `평타 시 50% 확률 강타 발동 / 공속 +200% / 전직 강타 피해 +${formatKoreanNumber(v)}%` }
    ],
    mage: [
      { id:"mg_enh_skill", name:"강화 스킬 사용", lvs:[5,35,50,55,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",13,["normal","unique","mythic","ancient"]), vals:[300,2000,10000,30000,150000,600000,1200000,2400000,4800000,9600000,19200000,38400000,76800000], descFn:(v,lv) => `스킬 ${lv===5?5:3}회 사용 후 다음 1번 슬롯 스킬 피해량 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"mg_eq_lv_sum", name:"장착된 스킬 레벨 총합에 따른 피해량 증가", lvs:[10,30,40,50,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",13,["middle","unique","legend","mythic"]), vals:[250,750,2000,8000,100000,200000,400000,800000,1600000,3200000,6400000,12800000,25600000], reqs:[100,300,450,600,600,600,700,700,700,700,700,700,700], descFn:(v,lv,idx,o) => `장착 스킬 레벨 합 ${o.reqs[idx]} 이상 시 모든 스킬 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"mg_lv_dmg", name:"전직 레벨당 전직 스킬 피해량 증가", lvs:[10,40,55,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["middle","legend","ancient"]), vals:[10,25,80,1500,3000,6000,12000,24000,48000,96000,192000,384000], descFn:v => `전직 레벨 1당 전직 스킬 피해량 +${formatKoreanNumber(v)}%` },
      { id:"mg_hero_to_skill", name:"영웅 스킬 피해량(%) 1당 전직 스킬 피해량 증가", isOvergrowthCore:true, lvs:[20,30,45,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","unique","legend"]), vals:[0.1,0.15,0.25,0.4,0.8,1.6,3.2,6.4,12.8,25.6,51.2,102.4], descFn:v => `영웅 스킬 피해량(%) 1당 전직 스킬 피해량 +${v}% 증가 (★과성장+엘리시아)` },
      { id:"mg_strike_to_skill", name:"강타 피해량(%) 1당 전직 스킬 피해량 증가", lvs:[20,30,45,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","unique","legend"]), vals:[0.12,0.18,0.3,0.5,1,2,4,8,16,32,64,128], descFn:v => `강타 피해량(%) 1당 전직 스킬 피해량 +${v}% 증가` },
      { id:"mg_awk_cd", name:"각성기 충전 시간 감소 및 버프 효과 상승", lvs:[25,40,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["advanced","legend","eternal"]), vals:[16000,175000,6100000,45625000,68437500,89000000,115000000,149000000,193000000,250000000,324000000,420000000], descFn:v => `각성기 충전 -3초, 사용 후 전직 공격력 증폭 +${formatKoreanNumber(v)}%` },
      { id:"mg_stack_dmg", name:"스택에 따른 피해량 증가", lvs:[30,50,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["unique","mythic","eternal"]), vals:[1000,10000,20000,100000,200000,400000,800000,1600000,3200000,6400000,12800000,25600000], descFn:(v,lv) => `스킬 사용 시 스택 3 획득, ${lv===30?50:10}스택 시 모든 스킬 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"mg_all_brk_sum", name:"모든 스킬 돌파 단계 총합에 따른 피해량 증가", lvs:[35,60,75,85,95,105,115,125,135,145], tiers:buildTierSeq("heaven",10,["unique","eternal"]), vals:[1000,40000,150000,300000,600000,1200000,2400000,4800000,9600000,19200000], reqs:[150,250,250,300,300,300,300,300,300,300], descFn:(v,lv,idx,o) => `보유 스킬 돌파 총합 ${o.reqs[idx]} 이상 시 모든 스킬 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"mg_seal_awk", name:"각성기 봉인 및 모든 스킬 피해량(%) 증가", lvs:[65,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("immortal",10), vals:[4000,10000,20000,40000,80000,160000,320000,640000,1280000,2560000], descFn:v => `각성기 봉인(버프 즉시 획득), 보유 스킬 돌파 10당 모든 스킬 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"mg_skill_buff", name:"스킬 버프 효과 추가", lvs:[80,90,100,110,120,130,140,150], tiers:buildTierSeq("abyss",8), vals:[500000,1000000,2000000,4000000,8000000,16000000,32000000,64000000], descFn:v => `확률형 스킬 발동확률 +70% / 스킬 쿨타임 -70% / 전직 스킬 피해 +${formatKoreanNumber(v)}%` }
    ],
    lord: [
 { id:"ld_enh_hero", name:"강화 영웅 스킬 사용", isInvalidWithOvergrowth:true, lvs:[5,35,50,55,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",13,["normal","unique","mythic","ancient"]), vals:[300,2000,10000,30000,150000,600000,1200000,2400000,4800000,9600000,19200000,38400000,76800000], descFn:(v,lv) =>`영웅 스킬 ${lv===5?5:3}회 후 1번 슬롯 영웅 피해 +${formatKoreanNumber(v)}% (과성장 시 미적용!)`},
      { id:"ld_eq_brk_sum", name:"장착된 영웅 돌파 총합에 따른 피해량 증가", lvs:[10,30,40,50,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",13,["middle","unique","legend","mythic"]), vals:[250,750,2000,8000,100000,200000,400000,800000,1600000,3200000,6400000,12800000,25600000], reqs:[20,30,35,40,40,40,40,40,40,40,40,40,40], descFn:(v,lv,idx,o) => `장착 영웅 돌파 합 ${o.reqs[idx]} 이상 시 모든 영웅 스킬 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"ld_lv_dmg", name:"전직 레벨당 전직 영웅 스킬 피해량 증가", lvs:[10,40,55,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["middle","legend","ancient"]), vals:[10,25,80,1500,3000,6000,12000,24000,48000,96000,192000,384000], descFn:v => `전직 레벨 1당 전직 영웅 스킬 피해량 +${formatKoreanNumber(v)}%` },
      { id:"ld_skill_to_hero", name:"스킬 피해량(%) 1당 전직 영웅 스킬 피해량 증가", isOvergrowthCore:true, lvs:[20,30,45,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","unique","legend"]), vals:[0.1,0.15,0.25,0.4,0.8,1.6,3.2,6.4,12.8,25.6,51.2,102.4], descFn:v => `스킬 피해량(%) 1당 전직 영웅 스킬 피해량 +${v}% 증가 (★과성장+엘리시아 필수)` },
      { id:"ld_strike_to_hero", name:"강타 피해량(%) 1당 전직 영웅 스킬 피해량 증가", lvs:[20,30,45,65,75,85,95,105,115,125,135,145], tiers:buildTierSeq("immortal",12,["advanced","unique","legend"]), vals:[0.12,0.18,0.3,0.5,1,2,4,8,16,32,64,128], descFn:v => `강타 피해량(%) 1당 전직 영웅 스킬 피해량 +${v}% 증가` },
      { id:"ld_awk_cd", name:"각성기 충전 시간 감소 및 버프 효과 상승", lvs:[25,40,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["advanced","legend","eternal"]), vals:[16000,175000,6100000,45625000,68437500,89000000,115000000,149000000,193000000,250000000,324000000,420000000], descFn:v => `각성기 충전 -3초, 사용 후 전직 공격력 증폭 +${formatKoreanNumber(v)}%` },
      { id:"ld_stack_dmg", name:"스택에 따른 피해량 증가", lvs:[30,50,60,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("heaven",12,["unique","mythic","eternal"]), vals:[1000,10000,20000,100000,200000,400000,800000,1600000,3200000,6400000,12800000,25600000], descFn:(v,lv) => `영웅 스킬 시 스택 3 획득, ${lv===30?50:10}스택 시 모든 영웅 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"ld_all_brk_sum", name:"모든 영웅 돌파 단계 총합에 따른 피해량 증가", lvs:[35,60,75,85,95,105,115,125,135,145], tiers:buildTierSeq("heaven",10,["unique","eternal"]), vals:[1000,40000,150000,300000,600000,1200000,2400000,4800000,9600000,19200000], reqs:[150,250,250,300,300,300,300,300,300,300], descFn:(v,lv,idx,o) => `보유 영웅 돌파 총합 ${o.reqs[idx]} 이상 시 모든 영웅 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"ld_seal_awk", name:"각성기 봉인 및 모든 영웅 스킬 피해량(%) 증가", lvs:[65,70,80,90,100,110,120,130,140,150], tiers:buildTierSeq("immortal",10), vals:[4000,10000,20000,40000,80000,160000,320000,640000,1280000,2560000], descFn:v => `각성기 봉인(버프 즉시 획득), 보유 영웅 돌파 10당 모든 영웅 피해 +${formatKoreanNumber(v)}% (곱연산)` },
      { id:"ld_hero_buff", name:"영웅 버프 효과 추가", lvs:[80,90,100,110,120,130,140,150], tiers:buildTierSeq("abyss",8), vals:[500000,1000000,2000000,4000000,8000000,16000000,32000000,64000000], descFn:v => `영웅 이동속도 +200% / 영웅 공격속도 +200% / 전직 영웅 피해 +${formatKoreanNumber(v)}%` }
    ]
  };

  function getUnlockedTraitAtLevel(tDef, lv) {
    let idx = -1;
    for (let i = 0; i < tDef.lvs.length; i++) { if (tDef.lvs[i] <= lv) idx = i; else break; }
    if (idx === -1) return null;
    const unlockLv = tDef.lvs[idx], tierKey = tDef.tiers[idx] || "infinite", val = tDef.vals[idx];
    return { id: tDef.id, name: tDef.name, unlockLv, tierKey, tierMeta: getTraitTierMeta(tierKey), val, desc: tDef.descFn(val, unlockLv, idx, tDef) };
  }

  function getRecommended1stTraits(job, lv, useOvergrowth) {
    const unlockedMap = new Map();
    (TRAIT_1ST_DB[job] || []).forEach(t => { const u = getUnlockedTraitAtLevel(t, lv); if (u) unlockedMap.set(t.id, u); });
    const slotCount = lv < 20 ? 1 : (lv < 40 ? 2 : (lv < 60 ? 3 : (lv < 80 ? 4 : 5)));
    let pickedIds = [], subIds = [];

    if (job === 'reaper') {
      if (lv < 5) pickedIds = ["rp_base_dmg"];
      else if (lv < 15) { pickedIds = ["rp_enh_strike"]; subIds = ["rp_base_dmg"]; }
      else if (lv < 20) { pickedIds = ["rp_hit_reduce"]; subIds = ["rp_enh_strike"]; }
      else if (lv < 25) { pickedIds = ["rp_hit_reduce", "rp_lv_dmg"]; subIds = ["rp_enh_strike"]; }
      else if (lv < 30) pickedIds = ["rp_awk_cd", "rp_hit_reduce"];
      else if (lv < 35) { pickedIds = ["rp_awk_cd", "rp_stack_dmg"]; subIds = ["rp_hit_reduce"]; }
      else if (lv < 40) { pickedIds = ["rp_awk_cd", "rp_enh_strike"]; subIds = ["rp_step_dmg", "rp_stack_dmg"]; }
      else if (lv < 50) { pickedIds = ["rp_enh_strike", "rp_awk_cd", "rp_hit_fix"]; subIds = ["rp_step_dmg", "rp_stack_dmg"]; }
      else if (lv < 60) { pickedIds = ["rp_awk_cd", "rp_enh_strike", "rp_stack_dmg"]; subIds = ["rp_step_dmg", "rp_skill_to_strike"]; }
      else if (lv < 65) pickedIds = ["rp_awk_cd", "rp_enh_strike", "rp_step_dmg", "rp_stack_dmg"];
      else if (lv < 70) { pickedIds = ["rp_seal_awk", "rp_enh_strike", "rp_step_dmg", "rp_awk_cd"]; subIds = ["rp_skill_to_strike", "rp_stack_dmg"]; }
      else if (lv < 80) { pickedIds = ["rp_seal_awk", "rp_enh_strike", "rp_awk_cd", "rp_skill_to_strike"]; subIds = ["rp_step_dmg", "rp_stack_dmg"]; }
      else { pickedIds = ["rp_strike_buff", "rp_enh_strike", "rp_stack_dmg", "rp_seal_awk", "rp_step_dmg"]; subIds = ["rp_skill_to_strike", "rp_awk_cd"]; }
    } else if (job === 'mage') {
      const useConv = useOvergrowth && !reaperHas3Ancient;
      if (lv < 65) pickedIds = useConv ? ["mg_hero_to_skill", "mg_all_brk_sum", "mg_stack_dmg", "mg_awk_cd"] : ["mg_all_brk_sum", "mg_stack_dmg", "mg_awk_cd", "mg_enh_skill"];
      else if (lv < 75) { pickedIds = useConv ? ["mg_seal_awk", "mg_hero_to_skill", "mg_eq_lv_sum", "mg_stack_dmg"] : ["mg_seal_awk", "mg_awk_cd", "mg_eq_lv_sum", "mg_enh_skill"]; subIds = ["mg_enh_skill", "mg_all_brk_sum"].filter(id => !pickedIds.includes(id)); }
      else if (lv < 80) { pickedIds = useConv ? ["mg_seal_awk", "mg_hero_to_skill", "mg_eq_lv_sum", "mg_all_brk_sum"] : ["mg_seal_awk", "mg_eq_lv_sum", "mg_all_brk_sum", "mg_stack_dmg"]; subIds = ["mg_stack_dmg", "mg_enh_skill"].filter(id => !pickedIds.includes(id)); }
      else {
        pickedIds = useConv ? ["mg_seal_awk", "mg_hero_to_skill"] : ["mg_seal_awk", "mg_skill_buff"];
        ["mg_enh_skill", "mg_eq_lv_sum", "mg_all_brk_sum", "mg_stack_dmg"].sort((a, b) => (unlockedMap.get(b)?.val || 0) - (unlockedMap.get(a)?.val || 0)).forEach(pid => { if (pickedIds.length < 5) pickedIds.push(pid); else subIds.push(pid); });
        if (useConv) subIds.unshift("mg_skill_buff");
      }
    } else {
      if (lv < 65) pickedIds = useOvergrowth ? ["ld_skill_to_hero", "ld_all_brk_sum", "ld_stack_dmg", "ld_awk_cd"] : ["ld_all_brk_sum", "ld_stack_dmg", "ld_awk_cd", "ld_enh_hero"];
      else if (lv < 75) { pickedIds = useOvergrowth ? ["ld_seal_awk", "ld_skill_to_hero", "ld_awk_cd", "ld_eq_brk_sum"] : ["ld_seal_awk", "ld_awk_cd", "ld_eq_brk_sum", "ld_all_brk_sum"]; subIds = ["ld_all_brk_sum", "ld_stack_dmg"].filter(id => !pickedIds.includes(id)); }
      else if (lv < 80) { pickedIds = useOvergrowth ? ["ld_seal_awk", "ld_skill_to_hero", "ld_eq_brk_sum", "ld_all_brk_sum"] : ["ld_seal_awk", "ld_eq_brk_sum", "ld_all_brk_sum", "ld_stack_dmg"]; subIds = ["ld_stack_dmg", "ld_awk_cd"].filter(id => !pickedIds.includes(id)); }
      else if (useOvergrowth) { pickedIds = ["ld_seal_awk", "ld_skill_to_hero", "ld_eq_brk_sum", "ld_all_brk_sum", "ld_stack_dmg"]; subIds = ["ld_hero_buff"]; }
      else {
        pickedIds = ["ld_seal_awk", "ld_hero_buff", "ld_enh_hero"];
        ["ld_eq_brk_sum", "ld_all_brk_sum", "ld_stack_dmg"].sort((a, b) => (unlockedMap.get(b)?.val || 0) - (unlockedMap.get(a)?.val || 0)).forEach(pid => { if (pickedIds.length < 5) pickedIds.push(pid); else subIds.push(pid); });
      }
    }

    const notRecommended = [];
 if (unlockedMap.has("rp_decay_atk")) notRecommended.push({ trait: unlockedMap.get("rp_decay_atk"), reason: "1초마다 급감하여 실전 딜 불발이 심해 비추천 "});
 if (job === 'reaper'&& unlockedMap.has("rp_hit_fix") && lv === 25) notRecommended.push({ trait: unlockedMap.get("rp_hit_fix"), reason: "영원 난타 룬 없이는 효율이 없어 제외 "});
 if (job === 'lord'&& useOvergrowth && unlockedMap.has("ld_enh_hero")) notRecommended.push({ trait: unlockedMap.get("ld_enh_hero"), reason: "과성장+엘리시아 사용 시 메인 딜 영웅에 미적용 "});
 if (job === 'mage'&& reaperHas3Ancient && useOvergrowth && unlockedMap.has("mg_hero_to_skill")) notRecommended.push({ trait: unlockedMap.get("mg_hero_to_skill"), reason: "3고패 이상에서는 [스킬 버프 효과 추가]가 약 77배 더 강력합니다! "});

    return {
      slotCount,
      activeTraits: pickedIds.slice(0, slotCount).map(id => unlockedMap.get(id)).filter(Boolean),
      subTraits: subIds.map(id => unlockedMap.get(id)).filter(Boolean),
      notRecommended
    };
  }

  const TRAIT_LOCK_REQ_JOB1_LV = { 2: 60, 3: 70, 4: 80 };
  let traitLockPreviewMap = { 2: false, 3: false, 4: false };

  function getEffectiveJob1LvForTraitLock() {
    const elMinv = document.getElementById('minv_job1_lv');
    const elJc1 = document.getElementById('jc1_cur_lv');
    const vMinv = elMinv && elMinv.value !== '' ? parseInt(elMinv.value, 10) : NaN;
    const vJc1 = elJc1 && elJc1.value !== '' ? parseInt(elJc1.value, 10) : NaN;
    const vCur = parseInt(currentTrait1stLv, 10) || 1;
    if (!isNaN(vCur) && vCur !== 1) return vCur;
    if (!isNaN(vMinv) && vMinv >= 1) return vMinv;
    if (!isNaN(vJc1) && vJc1 >= 1) return vJc1;
    return vCur;
  }

  function getTraitLockInfo(step) {
    const reqLv = TRAIT_LOCK_REQ_JOB1_LV[step] || 0;
    const curLv1 = getEffectiveJob1LvForTraitLock();
    const isLocked = reqLv > 0 && curLv1 < reqLv;
    const isPreviewOn = Boolean(traitLockPreviewMap[step]);
    return { step, reqLv, curLv1, isLocked, isPreviewOn, isVeiled: isLocked && !isPreviewOn };
  }

  function toggleTraitLockPreview(step) {
    traitLockPreviewMap[step] = !traitLockPreviewMap[step];
    renderBuildGuideContent();
  }

  function buildTraitJobLockBannerHtml(step) {
    const info = getTraitLockInfo(step);
    if (!info.isLocked) return '';
    return `<div class="v17-job-lock-banner">
      <div style="flex:1; min-width:210px; line-height:1.5;">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:2px;">
          <strong style="font-size:13.5px; color:#fde047;">${shkIco('lock','is-warn')}${step}차 전직 특성 잠금 (필요: 1차 Lv.${info.reqLv} 이상)</strong>
          <span class="mini-tag" style="background:#7f1d1d; border:1px solid #f87171; color:#fecdd3;">현재 1차 Lv.${info.curLv1}</span>
        </div>
        <div style="font-size:12px; color:#cbd5e1;">
          인벤토리의 1차 전직 레벨이 <strong>Lv.${info.reqLv}</strong> 이상이면 자동 해금됩니다.
          ${info.isPreviewOn ? '<span style="color:#6ee7b7; font-weight:800;">(미리보기 ON — 전체 세팅을 자유롭게 열람할 수 있습니다)</span>' : '미리 확인하시려면 우측 <strong>[미리보기 켜기]</strong> 버튼을 눌러주세요.'}
        </div>
      </div>
      <button type="button" class="v17-preview-toggle-btn ${info.isPreviewOn ? 'is-on' : ''}" onclick="toggleTraitLockPreview(${step})">
        ${info.isPreviewOn ? '미리보기 끄기' : '미리보기 켜기'}
      </button>
    </div>`;
  }

  function changeTraitTabStep(step) {
    currentTraitTabStep = step;
    document.getElementById("floating_back_text").innerText = (step === 0) ? "도우미 모음으로 돌아가기" : "전직 차수 선택으로 돌아가기";
    const innerCtrl = document.getElementById("guide_job_inner_controls");
    if (innerCtrl && currentGuideType === 'trait') innerCtrl.style.display = (step === 2 || step === 4) ? "none" : "block";
    updateJobHeaderAndTabs();
    renderBuildGuideContent();
    if ((step === 1 || step === 2 || step === 4) && !getTraitLockInfo(step).isVeiled) maybeOpenHelperCondModal('trait');
  }
  function changeTrait1stLevel(lv) {
    currentTrait1stLv = Math.max(1, Math.min(150, parseInt(lv, 10) || 1));
    const el = document.getElementById('jc1_cur_lv'); if (el) el.value = String(currentTrait1stLv);
    const mv = document.getElementById('minv_job1_lv'); if (mv) mv.value = String(currentTrait1stLv);
    renderBuildGuideContent();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
    triggerAutoSave();
  }
  function changeTrait3rdLevel(lv) {
    currentTrait3rdLv = Math.max(0, Math.min(60, parseInt(lv, 10) || 0));
    const el = document.getElementById('jc3_cur_lv'); if (el) el.value = String(currentTrait3rdLv);
    renderBuildGuideContent();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
    triggerAutoSave();
  }
  function changeLord3rdMode(mode) { currentLord3rdMode = mode; renderBuildGuideContent(); }
  function toggleTraitOvergrowth(chk) { traitUseOvergrowth = chk; renderBuildGuideContent(); }
  function toggleReaperAncientCount(is3) { reaperHas3Ancient = Boolean(is3); renderBuildGuideContent(); }

  // ==================== 2차 전직 특성 TP 계산 & 전역 최적 배분 (Global DP) ====================
  function get2ndJobPointPerLv(lv) {
    return Math.max(1, Math.floor((lv - 1) / 10) + 1);
  }

  function get2ndJobTotalTP(lv) {
    let sum = 0;
    const clamped = Math.max(1, Math.min(180, parseInt(lv, 10) || 1));
    for (let i = 1; i <= clamped; i++) sum += get2ndJobPointPerLv(i);
    return sum;
  }

  function simulate2ndJobTree(lv) {
    const totalTP = get2ndJobTotalTP(lv);
    let remTP = totalTP;
    const isReaper = (guideJob === 'reaper');
    const jobPrefix = isReaper ? '리퍼' : (guideJob === 'mage' ? '미스틱' : '팬텀');
    const markRoot = { reqLv:1, max:1, cost:1, cur:0, name:`${jobPrefix} 표식 개방`, desc:`공격 시 10% 확률로 ${jobPrefix} 표식 1개 획득 / 표식 1개당 피해량 10% 증가 (기본 최대 중첩: 50)` };
    const critRoot = { reqLv:1, max:1, cost:1, cur:0, name:`${jobPrefix} 크리티컬 개방`, desc:`공격 시 10% 확률로 ${jobPrefix} 크리티컬 발동 / 적에게 '2차 저주' 영구 부여 (받는 피해 +100% 곱연산)` };

    const row1Meta = [
      { reqLv:1, max:5, cost:1, cls:"t2c-brown", maxVal:15 }, { reqLv:10, max:5, cost:1, cls:"t2c-green", maxVal:15 },
      { reqLv:20, max:5, cost:1, cls:"t2c-blue", maxVal:15 }, { reqLv:30, max:5, cost:1, cls:"t2c-purple", maxVal:15 },
      { reqLv:40, max:5, cost:2, cls:"t2c-yellow", maxVal:15 }, { reqLv:50, max:5, cost:3, cls:"t2c-orange", maxVal:15 }
    ];
    const markRow2Meta = [
      { reqLv:1, max:5, cost:1, cls:"t2c-brown", maxVal:10 }, { reqLv:10, max:5, cost:1, cls:"t2c-green", maxVal:20 },
      { reqLv:20, max:5, cost:1, cls:"t2c-blue", maxVal:30 }, { reqLv:30, max:5, cost:1, cls:"t2c-purple", maxVal:50 },
      { reqLv:40, max:5, cost:2, cls:"t2c-yellow", maxVal:100 }, { reqLv:50, max:5, cost:3, cls:"t2c-orange", maxVal:200 },
      { reqLv:60, max:5, cost:3, cls:"t2c-cyan", maxVal:350 }, { reqLv:70, max:10, cost:5, cls:"t2c-mint", maxVal:1000 },
      { reqLv:80, max:10, cost:7, cls:"t2c-pink", maxVal:1400 }, { reqLv:90, max:10, cost:10, cls:"t2c-purple", maxVal:2000 },
      { reqLv:100, max:10, cost:10, cls:"t2c-sky-silv", maxVal:2800 }, { reqLv:110, max:10, cost:10, cls:"t2c-blu-silv", maxVal:4000 },
      { reqLv:120, max:10, cost:10, cls:"t2c-silver1", maxVal:6000 }, { reqLv:130, max:10, cost:15, cls:"t2c-silver2", maxVal:9000 },
      { reqLv:140, max:10, cost:15, cls:"t2c-emerald1", maxVal:13500 }, { reqLv:150, max:10, cost:15, cls:"t2c-emerald2", maxVal:20250 },
      { reqLv:160, max:10, cost:15, cls:"t2c-crimson1", maxVal:30380 }, { reqLv:170, max:10, cost:15, cls:"t2c-crimson2", maxVal:45570 }
    ];
    const critRow2Meta = [
      { reqLv:1, max:5, cost:1, cls:"t2c-brown", maxVal:50 }, { reqLv:10, max:5, cost:1, cls:"t2c-green", maxVal:100 },
      { reqLv:20, max:5, cost:1, cls:"t2c-blue", maxVal:150 }, { reqLv:30, max:5, cost:1, cls:"t2c-purple", maxVal:200 },
      { reqLv:40, max:5, cost:2, cls:"t2c-yellow", maxVal:350 }, { reqLv:50, max:5, cost:3, cls:"t2c-orange", maxVal:750 },
      { reqLv:60, max:5, cost:3, cls:"t2c-cyan", maxVal:3500 }, { reqLv:70, max:10, cost:5, cls:"t2c-mint", maxVal:18000 },
      { reqLv:80, max:10, cost:7, cls:"t2c-pink", maxVal:70000 }, { reqLv:90, max:10, cost:10, cls:"t2c-purple", maxVal:300000 },
      { reqLv:100, max:10, cost:10, cls:"t2c-sky-silv", maxVal:1200000 }, { reqLv:110, max:10, cost:10, cls:"t2c-blu-silv", maxVal:3000000 },
      { reqLv:120, max:10, cost:10, cls:"t2c-silver1", maxVal:7500000 }, { reqLv:130, max:10, cost:15, cls:"t2c-silver2", maxVal:18800000 },
      { reqLv:140, max:10, cost:15, cls:"t2c-emerald1", maxVal:47000000 }, { reqLv:150, max:10, cost:15, cls:"t2c-emerald2", maxVal:117500000 },
      { reqLv:160, max:10, cost:15, cls:"t2c-crimson1", maxVal:293800000 }, { reqLv:170, max:10, cost:15, cls:"t2c-crimson2", maxVal:734500000 }
    ];
    const mark3 = [
      { reqLv:10, max:1, cost:2, cls:"t2c-green", maxVal:1, cur:0, desc:"표식 획득 시 +1개 추가 획득" },
      { reqLv:30, max:1, cost:2, cls:"t2c-purple", maxVal:1, cur:0, desc:"표식 획득 시 +1개 추가 획득" },
      { reqLv:45, max:1, cost:10, cls:"t2c-yellow", maxVal:2, cur:0, desc:"표식 획득 시 +2개 추가 획득 (비효율)" },
      { reqLv:60, max:1, cost:10, cls:"t2c-cyan", maxVal:2, cur:0, desc:"표식 획득 시 +2개 추가 획득 (비효율)" },
      { reqLv:80, max:1, cost:20, cls:"t2c-pink", maxVal:3, cur:0, desc:"표식 획득 시 +3개 추가 획득 (비효율)" },
      { reqLv:100, max:1, cost:20, cls:"t2c-sky-silv", maxVal:3, cur:0, desc:"표식 획득 시 +3개 추가 획득 (비효율)" }
    ];
    const crit3 = [
      { reqLv:10, max:1, cost:2, cls:"t2c-green", maxVal:100, cur:0, desc:"2차 저주 상태 적이 입는 피해 +100%" },
      { reqLv:30, max:1, cost:2, cls:"t2c-purple", maxVal:300, cur:0, desc:"2차 저주 상태 적이 입는 피해 +300%" },
      { reqLv:45, max:1, cost:10, cls:"t2c-yellow", maxVal:1000, cur:0, desc:"2차 저주 상태 적이 입는 피해 +1,000%" },
      { reqLv:60, max:1, cost:10, cls:"t2c-cyan", maxVal:4500, cur:0, desc:"2차 저주 상태 적이 입는 피해 +4,500%" },
      { reqLv:80, max:1, cost:20, cls:"t2c-pink", maxVal:13000, cur:0, desc:"2차 저주 상태 적이 입는 피해 +13,000%" },
      { reqLv:100, max:1, cost:20, cls:"t2c-sky-silv", maxVal:40000, cur:0, desc:"2차 저주 상태 적이 입는 피해 +40,000%" }
    ];
    const mark4 = [
      { reqLv:1, max:1, cost:5, cls:"t2c-blue", cur:0, desc:"2차 크리티컬 발동 시 표식 4배 획득" },
      { reqLv:40, max:1, cost:10, cls:"t2c-yellow", cur:0, desc:"표식 최대 중첩 5배 증가 (50➔250개)" },
      { reqLv:60, max:1, cost:20, cls:"t2c-cyan", cur:0, desc:"모든 스킬 돌파 60 이상 시 표식 피해량 +1,000% 증폭 (곱연산)" },
      { reqLv:90, max:1, cost:30, cls:"t2c-pink", cur:0, desc:"표식 최대 중첩(250개) 달성 시 피해량 +1,500% 증가 (곱연산)" }
    ];
    const crit4 = [
      { reqLv:1, max:1, cost:5, cls:"t2c-blue", cur:0, desc:"각성기 사용 후 다음 공격 1회 2차 크리티컬 확정 (각성기 봉인 시 미사용!)" },
      { reqLv:40, max:1, cost:10, cls:"t2c-yellow", cur:0, desc:"2차 저주 상태 적이 입는 피해량 +700% 증폭 (곱연산)" },
      { reqLv:60, max:1, cost:20, cls:"t2c-cyan", cur:0, desc:"표식 1개당 2차 저주 상태 피해량 +6% 증폭 (250개 시 +1,500%)" },
      { reqLv:90, max:1, cost:30, cls:"t2c-pink", cur:0, desc:"크리티컬 확률 100% 달성 시 피해량 +2,000% 증가 (곱연산)" }
    ];

    const mark1 = row1Meta.map(m => ({ ...m, cur:0, desc:`표식 획득 확률 최대 +${m.maxVal}% (레벨당 +3%)` }));
    const crit1 = row1Meta.map(m => ({ ...m, cur:0, desc:`2차 크리티컬 확률 최대 +${m.maxVal}% (레벨당 +3%)` }));
    const mark2 = markRow2Meta.map(m => ({ ...m, cur:0, desc:`표식 1개당 피해량 최대 +${m.maxVal.toLocaleString()}% (레벨당 +${(m.maxVal/m.max).toLocaleString()}%)` }));
    const crit2 = critRow2Meta.map(m => ({ ...m, cur:0, desc:`2차 크리티컬 피해량 최대 +${formatKoreanNumber(m.maxVal)}% (레벨당 +${formatKoreanNumber(m.maxVal/m.max)}%)` }));

    const tryInv = (node, tar) => { if (lv < node.reqLv) return; while (node.cur < tar && remTP >= node.cost) { node.cur++; remTP -= node.cost; } };

    tryInv(markRoot, 1); tryInv(critRoot, 1);
    if (!trait2SealAwk65) tryInv(crit4[0], 1);
    tryInv(mark4[0], 1);
    for (let i = 1; i < 4; i++) { tryInv(crit4[i], 1); tryInv(mark4[i], 1); }
    crit3.forEach(n => tryInv(n, 1));
    tryInv(mark3[0], 1); tryInv(mark3[1], 1);

    // ★ 직업별 2차 표식 획득 확률(1번째 줄) 고정 분리:
    // - 사신(리퍼): [5, 5, 0, 0, 0, 0] (1·2번 칸 10렙 = 40% 고정)
    // - 다크로드(팬텀): [5, 5, 3, 0, 0, 0] (스택이 매우 느려 1·2·3번 칸 5-5-3 = 49% 필수 고정!)
    // - 아크메이지(미스틱): 1차 Lv.80+ 토글 ON 시 [3, 0, 0, 0, 0, 0] (19% 다이어트)
    const isLord = (guideJob === 'lord');
    const isLord4th70 = isLord && (currentTrait4thLv >= 70);
    const isFixedMarkProb = (isReaper || isLord);
    const mark1Target = isReaper
      ? [5, 5, 0, 0, 0, 0]
      : (isLord
        ? (isLord4th70 ? [5, 0, 0, 0, 0, 0] : [5, 5, 3, 0, 0, 0])
        : (trait2Job1Lv80 ? [3, 0, 0, 0, 0, 0] : [5, 1, 0, 0, 0, 0]));

    if (isFixedMarkProb) {
      mark1Target.forEach((t, i) => tryInv(mark1[i], t));
      if (lv >= 90) crit1.forEach(n => tryInv(n, 5));
      else if (lv >= 70) [5,5,0,0,0,0].forEach((t, i) => tryInv(crit1[i], t));
    } else if (lv >= 90) {
      crit1.forEach(n => tryInv(n, 5));
      mark1Target.forEach((t, i) => tryInv(mark1[i], t));
    } else if (lv >= 70) {
      [5,5,0,0,0,0].forEach((t, i) => tryInv(crit1[i], t));
      mark1Target.forEach((t, i) => tryInv(mark1[i], t));
    }

    const maxStacks = mark4[1].cur > 0 ? 250 : 50;
    const buildCurve = meta => {
      const curve = [{ tp:0, val:0, counts:new Array(meta.length).fill(0) }];
      let cTp = 0, cVal = 0; const cnts = new Array(meta.length).fill(0);
      for (let i = 0; i < meta.length && lv >= meta[i].reqLv; i++) {
        for (let s = 0; s < meta[i].max; s++) { cTp += meta[i].cost; cVal += meta[i].maxVal / meta[i].max; cnts[i]++; curve.push({ tp:cTp, val:cVal, counts:[...cnts] }); }
      }
      return curve;
    };
    const mC = buildCurve(markRow2Meta), cC = buildCurve(critRow2Meta);

    const markWeightExp = (lv >= 115 && lv <= 155) ? 0.72 : 1.0;

    let bestP = -1, bestM = mC[0], bestC = cC[0], ci = cC.length - 1;
    for (const me of mC) {
      if (me.tp > remTP) break;
      while (ci > 0 && cC[ci].tp > remTP - me.tp) ci--;
      const markTerm = 1 + ((10 + me.val) * maxStacks) / 100;
      const critTerm = 1 + (100 + cC[ci].val) / 100;
      const prod = Math.pow(markTerm, markWeightExp) * critTerm;
      if (prod > bestP) { bestP = prod; bestM = me; bestC = cC[ci]; }
    }
    bestM.counts.forEach((c, i) => mark2[i].cur = c);
    bestC.counts.forEach((c, i) => crit2[i].cur = c);
    remTP -= (bestM.tp + bestC.tp);

    [5,5,0,0,0,0].forEach((t, i) => tryInv(crit1[i], t));
    mark1Target.forEach((t, i) => tryInv(mark1[i], t));

    const leftoverArrays = (isFixedMarkProb || trait2Job1Lv80) ? [crit1] : [crit1, mark1];
    for (let st = 0; st < 60; st++) {
      let prog = false;
      for (const arr of leftoverArrays) {
        for (const n of arr) { if (lv >= n.reqLv && n.cur < n.max && remTP >= n.cost) { n.cur++; remTP -= n.cost; prog = true; break; } }
      }
      if (!prog) break;
    }
    if ((isFixedMarkProb || trait2Job1Lv80) && remTP > 0) {
      for (const n of mark1) { while (lv >= n.reqLv && n.cur < n.max && remTP >= n.cost) { n.cur++; remTP -= n.cost; } }
    }
    for (let i = 2; i < 6; i++) tryInv(mark3[i], 1);

    const markProbPct = (markRoot.cur ? 10 : 0) + mark1.reduce((a, n) => a + n.cur * 3, 0);
    const critProbPct = (critRoot.cur ? 10 : 0) + crit1.reduce((a, n) => a + n.cur * 3, 0);
    const markPerStackPct = (markRoot.cur ? 10 : 0) + mark2.reduce((a, n) => a + (n.maxVal / n.max) * n.cur, 0);
    const totalMarkMult = markRoot.cur ? (1 + (markPerStackPct * maxStacks) / 100) * (mark4[2].cur ? 11 : 1) * (mark4[3].cur ? 16 : 1) : 1;
    const critDmgPct = 100 + crit2.reduce((a, n) => a + (n.maxVal / n.max) * n.cur, 0);
    const totalCritMult = critRoot.cur ? (1 + critDmgPct / 100) * (crit4[3].cur ? 21 : 1) : 1;
    const curseBasePct = (critRoot.cur ? 100 : 0) + crit3.reduce((a, n) => a + (n.cur ? n.maxVal : 0), 0);
    const totalCurseMult = critRoot.cur ? (1 + curseBasePct / 100) * (crit4[1].cur ? 8 : 1) * (crit4[2].cur ? (1 + 6 * maxStacks / 100) : 1) : 1;

    return { totalTP, usedTP: totalTP - remTP, remTP, perLvTP: get2ndJobPointPerLv(lv), maxStacks, markProbPct, critProbPct, markPerStackPct, totalMarkMult, totalCritMult, totalCurseMult, markRoot, critRoot, mark:{ r1:mark1, r2:mark2, r3:mark3, r4:mark4 }, crit:{ r1:crit1, r2:crit2, r3:crit3, r4:crit4 } };
  }

  let t2ToastTimer = null;
  function showTrait2AutoToast(msg) {
    let el = document.getElementById('t2_auto_toast_popup');
    if (!el) {
      el = document.createElement('div');
      el.id = 't2_auto_toast_popup';
      el.style.cssText = 'position:fixed; top:24px; left:50%; transform:translateX(-50%); z-index:10030; max-width:92vw; background:linear-gradient(135deg,#0f172a 0%,#172554 100%); border:2px solid #38bdf8; border-radius:14px; padding:12px 18px; color:#f8fafc; font-size:13px; font-weight:800; box-shadow:0 12px 32px rgba(0,0,0,0.85), 0 0 18px rgba(56,189,248,0.45); display:flex; align-items:center; gap:12px;';
      document.body.appendChild(el);
    }
    el.innerHTML = `<span style="color:#67e8f9; line-height:1.45;">${msg}</span><button type="button" onclick="this.parentElement.style.display='none'" style="background:#0284c7; border:none; color:#fff; padding:4px 10px; border-radius:7px; font-size:12px; font-weight:900; cursor:pointer; flex-shrink:0;">확인</button>`;
    el.style.display = 'flex';
    if (t2ToastTimer) clearTimeout(t2ToastTimer);
    t2ToastTimer = setTimeout(() => { if (el) el.style.display = 'none'; }, 4200);
  }

  function changeTrait2ndLevel(lv) {
    currentTrait2ndLv = Math.max(1, Math.min(180, parseInt(lv, 10) || 1));
    const sl = document.getElementById('trait2_lv_slider'); if (sl) sl.value = String(currentTrait2ndLv);
    const el = document.getElementById('jc2_cur_lv'); if (el) el.value = String(currentTrait2ndLv);
    const mv = document.getElementById('minv_job2_lv'); if (mv) mv.value = String(currentTrait2ndLv);

    // ★ 2차 Lv.90 도달 시 [1차 Lv.80+ 표식확률 3/5 다이어트] 자동 활성화 & 팝업 안내!
    if (guideJob === 'mage' && currentTrait2ndLv >= 90 && !trait2Job1Lv80 && !trait2Lv80ManualOff) {
      trait2Job1Lv80 = true;
      const chk80 = document.getElementById('t2_chk_job1_lv80');
      if (chk80) chk80.checked = true;
      syncTrait2ToggleBoxStyles();
      showTrait2AutoToast('2차 Lv.90 이상 도달! [1차 Lv.80+ 표식확률 3/5 다이어트] 옵션이 자동 활성화되었습니다.');
    }

    if (typeof syncSoulConnectJobLv === 'function') syncSoulConnectJobLv();
    updateTrait2ndBoardOnly();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
    triggerAutoSave();
  }

  function stepTrait2ndLevel(delta) {
    changeTrait2ndLevel(currentTrait2ndLv + delta);
  }

  function switchTrait2ndSubTab(subTab) {
    currentTrait2ndSubTab = subTab;
    updateTrait2ndBoardOnly();
  }

  function syncTrait2ToggleBoxStyles() {
    const bSeal = document.getElementById('t2_cond_box_seal'), gSeal = document.getElementById('t2_cond_badge_seal');
    if (bSeal) { bSeal.style.borderColor = trait2SealAwk65 ? '#10b981' : '#334155'; bSeal.style.background = trait2SealAwk65 ? 'linear-gradient(90deg, rgba(16,185,129,0.16) 0%, #0f172a 100%)' : '#0b1120'; }
    if (gSeal) { gSeal.style.background = trait2SealAwk65 ? '#059669' : '#1e293b'; gSeal.style.color = trait2SealAwk65 ? '#fff' : '#94a3b8'; gSeal.innerText = trait2SealAwk65 ? 'ON · 5P 절약' : 'OFF'; }

    const b80 = document.getElementById('t2_cond_box_lv80'), g80 = document.getElementById('t2_cond_badge_lv80');
    if (b80) { b80.style.borderColor = trait2Job1Lv80 ? '#38bdf8' : '#334155'; b80.style.background = trait2Job1Lv80 ? 'linear-gradient(90deg, rgba(56,189,248,0.16) 0%, #0f172a 100%)' : '#0b1120'; }
    if (g80) { g80.style.background = trait2Job1Lv80 ? '#0284c7' : '#1e293b'; g80.style.color = trait2Job1Lv80 ? '#fff' : '#94a3b8'; g80.innerText = trait2Job1Lv80 ? 'ON · 표식확률 3/5' : 'OFF'; }
  }

  function toggleTrait2SealAwk(checked) {
    trait2SealAwk65 = Boolean(checked);
    syncTrait2ToggleBoxStyles();
    updateTrait2ndBoardOnly();
    triggerAutoSave();
  }

  function toggleTrait2Job1Lv80(checked) {
    trait2Job1Lv80 = Boolean(checked);
    trait2Lv80ManualOff = !trait2Job1Lv80;
    syncTrait2ToggleBoxStyles();
    updateTrait2ndBoardOnly();
    triggerAutoSave();
  }

  function showTrait2NodeDetail(title, desc) {
    const box = document.getElementById('t2_mobile_node_detail');
    if (!box) return;
    box.style.borderColor = '#fbbf24';
    box.style.background = 'rgba(250, 204, 21, 0.12)';
    box.innerHTML = `<strong style="color:#fde047;">[노드 상세] ${title}</strong><div style="color:#ffffff; margin-top:3px;">${desc}</div>`;
  }

  function getTrait2NodeSvg(isMark, rowIdx, colIdx, isLocked = false) {
    if (isLocked) {
      return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" style="margin-bottom:8px;">
        <rect x="5" y="10" width="14" height="10" rx="2.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
        <path d="M8.5 10V7.5C8.5 5.5 10 4 12 4C14 4 15.5 5.5 15.5 7.5V10" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="12" cy="14.5" r="1.4" fill="#f87171"/>
        <line x1="12" y1="15.5" x2="12" y2="17.8" stroke="#f87171" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`;
    }

    // ★ 사신(리퍼) 전용 다크 크림슨 & 대낫 컨셉 SVG 아이콘 세트
    if (guideJob === 'reaper') {
      if (rowIdx === 0) {
        return isMark
          ? `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 0 6px rgba(251,113,133,0.95));">
              <circle cx="18" cy="18" r="12" fill="rgba(159,18,57,0.45)" stroke="#fecdd3" stroke-width="1.7" stroke-dasharray="5 2.5"/>
              <path d="M24 7C15 7 9 12.5 8.5 20C12.5 15.5 17 13.5 22 13.5L24 7Z" fill="#ffffff" stroke="#fda4af" stroke-width="1"/>
              <line x1="22.5" y1="8" x2="12" y2="29" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="18" cy="18" r="2.6" fill="#fde047"/>
            </svg>`
          : `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 0 6px rgba(254,240,138,0.95));">
              <path d="M7 27C11 16 19 9 29 7C25 14 20 19 11 23" fill="rgba(244,63,94,0.4)" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
              <path d="M18 5L20.5 13.5L29 16L20.5 18.5L18 27L15.5 18.5L7 16L15.5 13.5L18 5Z" fill="#fde047" stroke="#ffffff" stroke-width="1.2"/>
              <circle cx="18" cy="16" r="2.5" fill="#e11d48"/>
            </svg>`;
      }
      if (isMark) {
        if (rowIdx === 1) {
          return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.85));">
            <path d="M20 5C12.5 5 7 10 6.5 17C10 13 14 11.2 18.5 11.2L20 5Z" fill="#ffffff"/>
            <line x1="18.8" y1="6" x2="10.5" y2="24" stroke="#fecdd3" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="20" cy="18" r="3.2" fill="#fde047"/>
          </svg>`;
        }
        if (rowIdx === 2) {
          return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.85));">
            <path d="M14 4C9.5 4 6.5 7.2 6.5 11.5C6.5 14.2 8 16.3 9.5 17.5V21H18.5V17.5C20 16.3 21.5 14.2 21.5 11.5C21.5 7.2 18.5 4 14 4Z" fill="#ffffff"/>
            <circle cx="11.2" cy="11.5" r="1.8" fill="#881337"/><circle cx="16.8" cy="11.5" r="1.8" fill="#881337"/>
            <line x1="11.5" y1="21" x2="11.5" y2="24" stroke="#fecdd3" stroke-width="1.6"/><line x1="14" y1="21" x2="14" y2="24" stroke="#fecdd3" stroke-width="1.6"/><line x1="16.5" y1="21" x2="16.5" y2="24" stroke="#fecdd3" stroke-width="1.6"/>
          </svg>`;
        }
        if (rowIdx === 3) {
          return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.85));">
            <path d="M17 4.5C11 4.5 6.5 8.5 6 14C9 11 12.2 9.8 15.8 9.8L17 4.5Z" fill="#ffffff"/>
            <line x1="16" y1="5.5" x2="9" y2="22" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <path d="M23 8.5C17.5 8.5 13.5 12 13 17C15.5 14.5 18.5 13.5 21.8 13.5L23 8.5Z" fill="#fde047"/>
            <line x1="22" y1="9.5" x2="15.5" y2="24" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
          </svg>`;
        }
        if (colIdx === 0) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><rect x="6" y="4.5" width="16" height="19" rx="2.5" fill="rgba(244,63,94,0.28)" stroke="#ffffff" stroke-width="1.8"/><path d="M14 9L16 13.5L14 18L12 13.5L14 9Z" fill="#fde047"/></svg>`;
        if (colIdx === 1) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><path d="M14 23.5C14 23.5 6 18.2 6 12C6 8.8 8.4 6.5 11.2 6.5C12.7 6.5 13.5 7.4 14 8.4C14.5 7.4 15.3 6.5 16.8 6.5C19.6 6.5 22 8.8 22 12C22 18.2 14 23.5 14 23.5Z" fill="#fb7185" stroke="#ffffff" stroke-width="1.5"/><path d="M10 13.5L13 16L18 11" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/></svg>`;
        if (colIdx === 2) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><circle cx="14" cy="14" r="8.5" stroke="#fecdd3" stroke-width="2" stroke-dasharray="14 4"/><path d="M17 8C12 8.5 9 12 9.5 17C11.5 13.5 14 12 17.5 12L17 8Z" fill="#fde047"/></svg>`;
        return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><polygon points="14,3.5 17.5,11 25,14 17.5,17 14,24.5 10.5,17 3,14 10.5,11" fill="#fda4af" stroke="#ffffff" stroke-width="1.3"/><circle cx="14" cy="14" r="2.5" fill="#fde047"/></svg>`;
      } else {
        if (rowIdx === 1) {
          return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.85));">
            <circle cx="14" cy="14" r="8" stroke="rgba(255,255,255,0.85)" stroke-width="1.8"/>
            <path d="M7 21L21 7M15 7H21V13" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;
        }
        if (rowIdx === 2) {
          return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.85));">
            <path d="M22 6C13.5 5.5 7.5 10 6 18C10.5 13.5 15.5 11.8 20.5 12.2L22 6Z" fill="#ffffff"/>
            <path d="M19 10C13.5 11 9.5 14.5 8.5 20.5C12 17 15.5 15.5 19.5 15.5L19 10Z" fill="#fde047"/>
            <line x1="20.5" y1="6.5" x2="11" y2="24.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
          </svg>`;
        }
        if (rowIdx === 3) {
          return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.85));">
            <path d="M5 19L8 9.5L11.8 14L14 5L16.2 14L20 9.5L23 19L14 17L5 19Z" fill="#ffffff" stroke="#fda4af" stroke-width="1.1" stroke-linejoin="round"/>
            <circle cx="14" cy="13.5" r="2" fill="#e11d48"/>
          </svg>`;
        }
        if (colIdx === 0) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><rect x="7" y="7" width="14" height="14" rx="3" stroke="#ffffff" stroke-width="1.8"/><path d="M10 18L18 10M11 10H18V17" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/></svg>`;
        if (colIdx === 1) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><path d="M21 6C14 6 9 10 8 16.5C11.5 13 15 11.5 19.5 11.5L21 6Z" fill="#fef08a"/><line x1="19.5" y1="7" x2="10" y2="23" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
        if (colIdx === 2) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><path d="M18.5 5.5L9 14.5H14.5L10.5 23L20.5 13.5H15L18.5 5.5Z" fill="#fda4af" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
        return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><polygon points="14,3.5 17.5,11 25,14 17.5,17 14,24.5 10.5,17 3,14 10.5,11" fill="#ffffff" stroke="#fde047" stroke-width="1.2"/><circle cx="14" cy="14" r="2.6" fill="#e11d48"/></svg>`;
      }
    }

    if (rowIdx === 0) {
      return isMark
        ? `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 0 5px rgba(254,240,138,0.85));">
            <circle cx="13" cy="21" r="8" fill="#ca8a04" stroke="#fef08a" stroke-width="1.8"/>
            <path d="M10 19L16 19M13 17V25" stroke="#fef9c3" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="22" cy="14" r="8.5" fill="#eab308" stroke="#ffffff" stroke-width="1.8"/>
            <path d="M18.5 12H25.5M22 9.5V18.5M19 16L25 12" stroke="#451a03" stroke-width="1.6" stroke-linecap="round"/>
          </svg>`
        : `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 0 6px rgba(254,240,138,0.9));">
            <path d="M18 4L21 13L30 14L22.5 19.5L25 28L18 22.5L11 28L13.5 19.5L6 14L15 13L18 4Z" fill="#fde047" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
            <line x1="8" y1="30" x2="22" y2="16" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="22" cy="16" r="2.6" fill="#fef08a"/>
          </svg>`;
    }
    if (isMark) {
      if (rowIdx === 1) {
        return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
          <path d="M4 11C7 9 10 10 11 13C8 14 6 13 4 11Z" fill="rgba(255,255,255,0.45)"/>
          <path d="M24 11C21 9 18 10 17 13C20 14 22 13 24 11Z" fill="rgba(255,255,255,0.45)"/>
          <path d="M15.8 4L9.5 14.5H14L12.2 24L18.8 13H14.2L15.8 4Z" fill="#ffffff" stroke="rgba(255,255,255,0.85)" stroke-width="0.9" stroke-linejoin="round"/>
        </svg>`;
      }
      if (rowIdx === 2) {
        return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
          <path d="M14 5C18.5 5 21 8.5 19.5 12.5C17.5 10.5 15.5 10 14 11C13 8.5 12 6.5 14 5Z" fill="#ffffff"/>
          <path d="M21.8 18.5C19.5 22.3 15 22.8 12.5 19.5C15 19 16.5 17.5 16.5 15.5C19 16 20.8 16.2 21.8 18.5Z" fill="#ffffff"/>
          <path d="M6.2 18.5C4.5 14.5 6.8 10.2 11 10.2C10.5 12.6 11.2 14.5 13 15.8C10.8 17.5 8.5 18.8 6.2 18.5Z" fill="#ffffff"/>
          <circle cx="14" cy="14" r="2.2" fill="#fef08a"/>
        </svg>`;
      }
      if (rowIdx === 3) {
        return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
          <polygon points="14,3.5 17.2,10 16,23 12,23 10.8,10" fill="#ffffff"/>
          <polygon points="7.5,9 9.8,13.5 9,23 6,23 5.5,13.5" fill="rgba(255,255,255,0.75)"/>
          <polygon points="20.5,9 22.5,13.5 22,23 19,23 18.2,13.5" fill="rgba(255,255,255,0.75)"/>
        </svg>`;
      }
      if (colIdx === 0) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><rect x="6" y="4.5" width="16" height="19" rx="2.5" fill="rgba(255,255,255,0.2)" stroke="#ffffff" stroke-width="1.8"/><line x1="10" y1="4.5" x2="10" y2="23.5" stroke="#ffffff" stroke-width="1.5"/><path d="M13 10H19M13 14H19M13 18H17" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round"/></svg>`;
      if (colIdx === 1) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><path d="M14 23.5C14 23.5 6 18.2 6 12C6 8.8 8.4 6.5 11.2 6.5C12.7 6.5 13.5 7.4 14 8.4C14.5 7.4 15.3 6.5 16.8 6.5C19.6 6.5 22 8.8 22 12C22 18.2 14 23.5 14 23.5Z" fill="#fef08a" stroke="#ffffff" stroke-width="1.5"/><path d="M14 10V17M11.5 13.5H16.5" stroke="#78350f" stroke-width="1.7" stroke-linecap="round"/></svg>`;
      if (colIdx === 2) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><circle cx="14" cy="14" r="8.5" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="18 5"/><circle cx="14" cy="14" r="4.5" stroke="#67e8f9" stroke-width="1.8"/><circle cx="14" cy="14" r="1.8" fill="#ffffff"/></svg>`;
      return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><polygon points="14,4 17.5,11 24.5,14 17.5,17 14,24 10.5,17 3.5,14 10.5,11" fill="#ffffff" stroke="#fde047" stroke-width="1.2"/></svg>`;
    } else {
      if (rowIdx === 1) {
        return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
          <path d="M21 14A7 7 0 1 1 14 7" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="14,7.5 18.5,16.5 14,14.5 9.5,16.5" fill="#ffffff"/>
        </svg>`;
      }
      if (rowIdx === 2) {
        return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
          <ellipse cx="14" cy="12" rx="8.5" ry="3.2" stroke="#ffffff" stroke-width="1.8" fill="rgba(255,255,255,0.2)"/>
          <polygon points="10.5,13 17.5,13 15.5,24 12.5,24" fill="#ffffff"/>
          <polygon points="12.5,4 15.5,4 16,11 12,11" fill="rgba(255,255,255,0.85)"/>
        </svg>`;
      }
      if (rowIdx === 3) {
        return `<svg width="30" height="30" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px; filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
          <path d="M5 20L7.5 10L11.5 14L14 5L16.5 14L20.5 10L23 20L14 17.5L5 20Z" fill="#ffffff" stroke="rgba(255,255,255,0.9)" stroke-width="1.1" stroke-linejoin="round"/>
        </svg>`;
      }
      if (colIdx === 0) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><path d="M9 12V9.5C9 8.4 9.9 7.5 11 7.5H17C18.1 7.5 19 8.4 19 9.5V16.5C19 19.5 16.8 21.5 14 21.5C11.2 21.5 9 19.5 9 16.5V12Z" fill="rgba(255,255,255,0.25)" stroke="#ffffff" stroke-width="1.8"/><path d="M12 7.5V13M15 7.5V13M9 13.5H19" stroke="#ffffff" stroke-width="1.4"/></svg>`;
      if (colIdx === 1) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><polygon points="21,5 23,7 12,18 9.5,15.5" fill="#fef08a" stroke="#ffffff" stroke-width="1.1"/><line x1="7.5" y1="13.5" x2="14.5" y2="20.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><line x1="5.5" y1="22.5" x2="10.5" y2="17.5" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/></svg>`;
      if (colIdx === 2) return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><path d="M19 6L9 15L14 16L10 23L20 13L15 12L19 6Z" fill="#67e8f9" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
      return `<svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="margin-bottom:6px;"><polygon points="14,4 17.5,11 24.5,14 17.5,17 14,24 10.5,17 3.5,14 10.5,11" fill="#ffffff" stroke="#fde047" stroke-width="1.2"/></svg>`;
    }
  }

  function updateTrait2ndBoardOnly() {
    const lvLabel = document.getElementById('t2_cur_lv_text');
    if (!lvLabel) { renderBuildGuideContent(); return; }
    const sim = simulate2ndJobTree(currentTrait2ndLv), isMark = (currentTrait2ndSubTab === 'mark');
    const isReaper = (guideJob === 'reaper');
    const jobPrefix = isReaper ? '리퍼' : (guideJob === 'mage' ? '미스틱' : '팬텀');
    const activeTree = isMark ? sim.mark : sim.crit, activeRoot = isMark ? sim.markRoot : sim.critRoot;

    lvLabel.innerText = `Lv.${currentTrait2ndLv}`;
    document.getElementById('t2_per_lv_tp').innerText = `레벨당 +${sim.perLvTP}P`;
    document.getElementById('t2_total_tp').innerText = `${sim.totalTP.toLocaleString()}P`;
    document.getElementById('t2_used_tp').innerText = `${sim.usedTP.toLocaleString()}P`;
    document.getElementById('t2_rem_tp').innerText = `${sim.remTP}P`;
    const warnEl = document.getElementById('t2_lv120_warning_banner');
    if (warnEl) warnEl.style.display = currentTrait2ndLv >= 120 ? 'block' : 'none';

    const multBar = document.getElementById('t2_mult_summary_bar');
    if (multBar) {
      const l10 = Math.log10(Math.max(1, sim.totalMarkMult)) + Math.log10(Math.max(1, sim.totalCritMult)) + Math.log10(Math.max(1, sim.totalCurseMult));
      const cStr = l10 < 16 ? formatKoreanNumber(Math.pow(10, l10)) + '배' : `약 ${Math.pow(10, l10 - Math.floor(l10)).toFixed(2)} × 10^${Math.floor(l10)}배`;
      multBar.innerHTML = `<span class="cond-chip is-on">확률 · ${jobPrefix} 표식 <strong style="color:#34d399;">${sim.markProbPct}%</strong> · ${jobPrefix} 크리 <strong style="color:#34d399;">${sim.critProbPct}%</strong></span><span class="cond-chip">${jobPrefix} 표식(${sim.maxStacks}) <strong style="color:#fde047;">${formatKoreanNumber(Math.round(sim.totalMarkMult))}배</strong></span><span style="color:#64748b;">×</span><span class="cond-chip">${jobPrefix} 크피 <strong style="color:#fda4af;">${formatKoreanNumber(Math.round(sim.totalCritMult))}배</strong></span><span style="color:#64748b;">×</span><span class="cond-chip">${jobPrefix} 저주 <strong style="color:#c084fc;">${formatKoreanNumber(Math.round(sim.totalCurseMult))}배</strong></span><span style="color:#64748b;">=</span><span class="cond-chip" style="border-color:#38bdf8; background:rgba(56,189,248,0.16); color:#ffffff;">총합 <strong style="color:#38bdf8;">${cStr}</strong></span>`;
    }

    document.querySelectorAll('.t2-quick-lv-btn').forEach(btn => {
      const sel = parseInt(btn.getAttribute('data-lv'), 10) === currentTrait2ndLv;
      btn.style.borderColor = sel ? '#fbbf24' : '#334155';
      btn.style.background = sel ? '#b45309' : '#0f172a';
      btn.style.color = sel ? '#ffffff' : '#cbd5e1';
    });
    const mBtn = document.getElementById('t2_btn_mark'), cBtn = document.getElementById('t2_btn_crit');
    if (mBtn) { mBtn.classList.toggle('active', isMark); mBtn.innerText = `${jobPrefix} 표식 트리`; }
    if (cBtn) { cBtn.classList.toggle('active', !isMark); cBtn.innerText = `${jobPrefix} 크리티컬 트리`; }

    const boardEl = document.getElementById('t2_board_main_wrap');
    if (boardEl) boardEl.classList.toggle('reaper-theme', isReaper);

    const buildRow = (nodes, rIdx, rLabel) => `<div style="margin-bottom:13px;"><div style="font-size:11.5px; font-weight:800; color:${isReaper?'#fda4af':'#fdba74'}; margin-bottom:5px; position:sticky; left:0;">${rLabel}</div><div class="trait2-row">${
      nodes.map((n, idx) => {
        const unlocked = currentTrait2ndLv >= n.reqLv, hl = (idx > 0 && rIdx !== 4) ? 'has-line' : '';
        const t = `${rIdx}번째 줄 ${idx + 1}번 칸 (Lv.${n.reqLv} 개방 / 레벨당 ${n.cost}P)`;
        const d = (n.desc || '').replace(/'/g, "\\'");
        if (!unlocked) return `<div class="trait2-node locked-node ${hl}" onclick="showTrait2NodeDetail('${t}', '미개방 노드 | ${d}')" title="${t} | ${n.desc}">${getTrait2NodeSvg(isMark, rIdx, idx, true)}<span class="trait2-node-lv" style="color:#f87171;">Lv.${n.reqLv}</span></div>`;
        return `<div class="trait2-node ${n.cls} ${hl} ${n.cur === 0 ? 'uninvested' : ''}" onclick="showTrait2NodeDetail('${t} - 현재 ${n.cur}/${n.max}', '${d}')" title="[${t}] ${n.desc}"><span class="trait2-node-cost">${n.cost}P</span>${getTrait2NodeSvg(isMark, rIdx, idx, false)}<span class="trait2-node-lv">${n.cur}/${n.max}</span></div>`;
      }).join('')
    }</div></div>`;

    const rootDescEscaped = (activeRoot.desc || '').replace(/'/g, "\\'");
    const rootStyle = isReaper
      ? 'width:66px; height:66px; background:linear-gradient(145deg, #f43f5e, #881337); border:2.5px solid #fecdd3; box-shadow:0 0 18px rgba(244,63,94,0.75);'
      : 'width:66px; height:66px; background:linear-gradient(145deg, #facc15, #b45309); border:2.5px solid #fef08a; box-shadow:0 0 18px rgba(250,204,21,0.65);';

    document.getElementById('t2_tree_rows_container').innerHTML = `
      <div id="t2_mobile_node_detail" style="background:rgba(15,23,42,0.85); border:1px solid ${isReaper?'#be123c':'#475569'}; border-radius:8px; padding:7px 12px; margin-bottom:12px; font-size:12px; color:#cbd5e1; position:sticky; left:0;">
        <span class="mini-tag" style="background:${isReaper?'#e11d48':'#0284c7'}; color:#fff; margin-right:6px;">TIP</span>트리에서 <strong>아무 칸이나 클릭(터치)</strong>하면 해당 노드의 정확한 요구 TP와 피해량(%) 수치가 표시됩니다.
      </div>
      <div style="display:flex; align-items:flex-start; gap:20px; min-width:max-content;">
        <div class="trait2-root-col" style="display:flex; flex-direction:column; align-items:center; padding-top:92px;">
          <div class="trait2-node ${activeRoot.cur > 0 ? '' : 'uninvested'}" onclick="showTrait2NodeDetail('${activeRoot.name} (요구 TP: 1P)', '${rootDescEscaped}')" style="${rootStyle}"><span class="trait2-node-cost" style="color:#fef08a;">1P</span>${getTrait2NodeSvg(isMark, 0, 0, false)}<span class="trait2-node-lv">${activeRoot.cur}/1</span></div>
          <span style="font-size:10.5px; color:${isReaper?'#fecdd3':'#fde047'}; font-weight:800; margin-top:6px; text-align:center;">${activeRoot.name}</span>
        </div>
        <div style="flex:1;">
          ${buildRow(activeTree.r1, 1, isMark ? `1번째 줄 · ${jobPrefix} 표식 획득 확률 증가 ${isReaper ? '(사신 전용: 1·2번 칸 5-5 고정!)' : (guideJob==='lord' ? (currentTrait4thLv>=70 ? '(다크로드 4차 Lv.70+ 연동: 1번 칸 5/5만 투자!)' : '(다크로드 전용: 1·2·3번 칸 5-5-3 고정!)') : '(칸당 +15%)')}` : `1번째 줄 · ${jobPrefix} 크리티컬 확률 증가 (Lv.90부터 100% 마스터)`)}
          ${buildRow(activeTree.r2, 2, isMark ? `2번째 줄 · ${jobPrefix} 표식 1개당 피해량 증가 (Lv.120~170 실측 반영)` : `2번째 줄 · ${jobPrefix} 크리티컬 피해량 증가 (Lv.120~170 실측 반영)`)}
          ${buildRow(activeTree.r3, 3, isMark ? `3번째 줄 · ${jobPrefix} 표식 추가 획득 (1·2번 칸만 투자 고정)` : `3번째 줄 · ${jobPrefix} 저주 상태 적이 입는 피해량 증가 (0순위 마스터)`)}
          ${buildRow(activeTree.r4, 4, isMark ? `4번째 줄 · 3차 전용 ${jobPrefix} 표식 증폭` : `4번째 줄 · 3차 전용 ${jobPrefix} 크리티컬 증폭`)}
        </div>
      </div>`;
  }

  // ==================== 4차 전직 [소울 링크] 도우미 (아크메이지/슈프림) ====================
  let trait4thSkillOverride = 'auto'; // 'auto' | '3rd' | '4th'
  let trait4thMainSkill3Awk = true;   // true: 주력 스킬 3각↑(고양 I·II 우선) / false: 3각 미만(한계돌파·각성의증명 기준)

  function toggleTrait4thMain3Awk(checked) {
    trait4thMainSkill3Awk = Boolean(checked);
    updateTrait4thBoardOnly();
    const box = document.getElementById('t4_cond_box_3awk');
    const bdg = document.getElementById('t4_cond_badge_3awk');
    if (box) {
      box.style.borderColor = trait4thMainSkill3Awk ? '#10b981' : '#334155';
      box.style.background = trait4thMainSkill3Awk ? 'linear-gradient(90deg, rgba(16,185,129,0.16) 0%, #0f172a 100%)' : '#0b1120';
    }
    if (bdg) {
      bdg.style.background = trait4thMainSkill3Awk ? '#059669' : '#1e293b';
      bdg.style.color = trait4thMainSkill3Awk ? '#fff' : '#94a3b8';
      bdg.innerText = trait4thMainSkill3Awk ? 'ON · Lv.15+ 각성의 증명' : 'OFF · 한계돌파 / 고양 II';
    }
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  const TRAIT_4TH_LINKS_DB = [
    { id:'goyang1',     name:'고양 I',        reqLv:0,  tier:'normal',     desc:'링크된 스킬 발동 시 5초간 4차 스킬 피해량 +30% (최대 10중첩, +300%)' },
    { id:'limit_brk',   name:'한계 돌파',     reqLv:0,  tier:'normal',     desc:'링크된 스킬의 돌파 효과 +50% 증가' },
    { id:'awk_proof',   name:'각성의 증명',   reqLv:15, tier:'middle',     desc:'링크된 스킬이 3각성 이상일 때 스킬 피해량 +1,000% (곱연산)' },
    { id:'goyang2',     name:'고양 II',       reqLv:15, tier:'middle',     desc:'링크된 스킬 발동 시 5초간 4차 스킬 피해량 +50% (최대 10중첩, +500%)' },
    { id:'might_fire',  name:'화염의 맹위',   reqLv:25, tier:'advanced',   desc:'링크된 스킬이 화염 속성일 때 화염 피해량 +1,500% (곱연산)' },
    { id:'might_light', name:'번개의 맹위',   reqLv:25, tier:'advanced',   desc:'링크된 스킬이 번개 속성일 때 번개 피해량 +1,500% (곱연산)' },
    { id:'might_dark',  name:'어둠의 맹위',   reqLv:25, tier:'advanced',   desc:'링크된 스킬이 어둠 속성일 때 어둠 피해량 +1,500% (곱연산)' },
    { id:'stack_pow',   name:'쌓이는 힘',     reqLv:35, tier:'unique',     desc:'발동 시 슈프림의 기운 1개 획득 · 기운 1개당 링크된 스킬 피해량 +30% (곱연산, 최대 100개)' },
    { id:'critical_pt', name:'임계점',        reqLv:35, tier:'unique',     desc:'슈프림의 기운 100개 이상일 때 모든 스킬 피해량 +5,000% (곱연산)' },
    { id:'awk_amp',     name:'각성 증폭',     reqLv:35, tier:'unique',     desc:'링크된 스킬의 각성 효과 +400% 증가 (오버드라이브 3각+고패 연동 시 핵심!)' },
    { id:'brand_fire',  name:'작열의 낙인',   reqLv:45, tier:'legend',     desc:'화염 스킬 링크 시 화상 부여 · 모든 스킬 피해량 +5,000% (곱연산)' },
    { id:'brand_light', name:'뇌전의 낙인',   reqLv:45, tier:'legend',     desc:'번개 스킬 링크 시 감전 부여 · 모든 스킬 피해량 +5,000% (곱연산)' },
    { id:'brand_dark',  name:'혼돈의 낙인',   reqLv:45, tier:'legend',     desc:'어둠 스킬 링크 시 혼돈 부여 · 모든 스킬 피해량 +5,000% (곱연산)' },
    { id:'fixed_cd',    name:'일정한 주기',   reqLv:50, tier:'mythic',     desc:'쿨타임 100초 고정 · 링크된 스킬 피해량 +10,000% 곱연산 (확률형 스킬은 페널티 무시!)' },
    { id:'fixed_prob',  name:'일정한 확률',   reqLv:50, tier:'mythic',     desc:'발동 확률 1% 고정 · 링크된 스킬 피해량 +10,000% (곱연산)' },
    { id:'flash_focus', name:'찰나의 집중',   reqLv:55, tier:'ancient',    desc:'스킬 버프 지속시간 50% 감소 · 모든 스킬 피해량 +15,000% (곱연산)' },
    { id:'chain_cast',  name:'연쇄 시전',     reqLv:60, tier:'eternal',    desc:'링크 스킬 발동 시 10% 확률로 타 슬롯 무작위 스킬 5회 시전 (미채용)' },
    { id:'fate_shift',  name:'운명 전환',     reqLv:65, tier:'immortal',   desc:'발동 확률 10% 고정 · 링크된 스킬 피해량 +300,000% 곱연산 (쿨타임/확률 반전 조건)' },
    { id:'cycle_shift', name:'주기 전환',     reqLv:65, tier:'immortal',   desc:'쿨타임 1초 고정 · 링크된 스킬 피해량 +300,000% 곱연산 (확률/쿨타임 반전 조건)' },
    { id:'trans_limit', name:'한계 초월',     reqLv:70, tier:'heaven',     desc:'링크된 스킬의 돌파 효과 +100% · 각성 효과 +700% 증가 (각성 증폭 상위 종결!)' },
    { id:'brand2_fire', name:'열상의 낙인',   reqLv:75, tier:'abyss',      desc:'화염 링크 시 화상 부여 · 모스피 +20,000% + 열상 적 추가 +80,000% (곱연산)' },
    { id:'brand2_light',name:'과부하의 낙인', reqLv:75, tier:'abyss',      desc:'번개 링크 시 감전 부여 · 모스피 +20,000% + 과부하 적 추가 +80,000% (곱연산)' },
    { id:'brand2_dark', name:'공포의 낙인',   reqLv:75, tier:'abyss',      desc:'어둠 링크 시 혼돈 부여 · 모스피 +20,000% + 공포 적 추가 +80,000% (곱연산)' },
    { id:'fate_shift2', name:'운명 전환 II',  reqLv:80, tier:'origin',     desc:'발동 확률 20% 고정 · 링크된 스킬 피해량 극대화 곱연산 (★슈프림 Lv.80 최종 종결 · 주기 전환 II보다 강력!)' },
    { id:'cycle_shift2',name:'주기 전환 II',  reqLv:80, tier:'origin',     desc:'쿨타임 0.5초 고정 · 링크된 스킬 피해량 극대화 곱연산 (유저별 스펙에 따라 운명 전환 II와 비석 비교 필수!)' },
    { id:'flash_focus2',name:'찰나의 집중 II',reqLv:85, tier:'primordial', desc:'링크된 스킬 버프 지속시간 +50% 증가 · 모든 스킬 피해량 +200,000% (곱연산) · 사용 시 맵 전체 적 화상·감전·혼돈 부여!' }
  ];

  function getTrait4LinkById(id) {
    return TRAIT_4TH_LINKS_DB.find(x => x.id === id) || TRAIT_4TH_LINKS_DB[0];
  }

  function getTrait4LinkSvg(linkId) {
    const base = `width="30" height="30" viewBox="0 0 28 28" fill="none" style="filter:drop-shadow(0 0 4px rgba(254,240,138,0.65));"`;
    if (linkId.startsWith('cycle_') || linkId === 'fixed_cd') {
      return `<svg ${base}><circle cx="14" cy="14" r="9.5" stroke="#fef08a" stroke-width="2" stroke-dasharray="14 4"/><path d="M14 8.5V14L18 16.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><polygon points="22,6 24.5,11 19.5,10" fill="#fde047"/></svg>`;
    }
    if (linkId.startsWith('fate_') || linkId === 'fixed_prob') {
      return `<svg ${base}><rect x="6" y="6" width="16" height="16" rx="3.5" fill="rgba(254,240,138,0.22)" stroke="#fef08a" stroke-width="1.8"/><circle cx="10.5" cy="10.5" r="1.5" fill="#fff"/><circle cx="17.5" cy="17.5" r="1.5" fill="#fff"/><circle cx="14" cy="14" r="1.5" fill="#fde047"/></svg>`;
    }
    if (linkId === 'awk_amp' || linkId === 'trans_limit' || linkId === 'awk_proof') {
      return `<svg ${base}><path d="M14 4L17 11L24 14L17 17L14 24L11 17L4 14L11 11L14 4Z" fill="#fef08a" stroke="#ffffff" stroke-width="1.2"/><path d="M10 7L14 3.5L18 7" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    if (linkId.startsWith('brand')) {
      return `<svg ${base}><path d="M14 4C18 8 21 11.5 21 16C21 20 17.8 23 14 23C10.2 23 7 20 7 16C7 11.5 10 8 14 4Z" fill="rgba(254,240,138,0.28)" stroke="#fef08a" stroke-width="1.8"/><path d="M14 10L16 14.5L14 19L12 14.5L14 10Z" fill="#ffffff"/></svg>`;
    }
    if (linkId === 'flash_focus' || linkId === 'flash_focus2') {
      return `<svg ${base}><circle cx="14" cy="14" r="8.5" stroke="#67e8f9" stroke-width="1.8"/><path d="M15.5 6L9.5 14.5H14L12.5 22L18.5 13.5H14L15.5 6Z" fill="#fef08a"/></svg>`;
    }
    if (linkId === 'stack_pow' || linkId === 'critical_pt') {
      return `<svg ${base}><path d="M6 19L14 14L22 19M6 14L14 9L22 14" stroke="#fef08a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 4V11" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    }
    return `<svg ${base}><path d="M14 5C17 9 20 11.5 19.5 16.5C19 20 16.5 22 14 22C11.5 22 9 20 8.5 16.5C8 11.5 11 9 14 5Z" fill="#fef08a" stroke="#ffffff" stroke-width="1.2"/><path d="M19 8V15M16.5 10.5L19 8L21.5 10.5" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  const TRAIT_4TH_REAPER_LINKS_DB = [
    { id:'rp_goyang1',     name:'고양 I',        reqLv:0,  tier:'normal',   desc:'강타 발동 시 5초간 4차 강타 피해량 +30% (최대 10중첩, +300%)' },
    { id:'rp_fixed_beat',  name:'일정한 박자',   reqLv:0,  tier:'normal',   desc:'강타 발동 필요 타수 3회 고정 (초반 강타 회전율 0순위!)' },
    { id:'rp_skilled',     name:'숙련된 일격',   reqLv:15, tier:'middle',   desc:'강타 26단계 이상일 때 강타 피해량 +1,000% (곱연산)' },
    { id:'rp_goyang2',     name:'고양 II',       reqLv:15, tier:'middle',   desc:'강타 발동 시 5초간 4차 강타 피해량 +50% (최대 10중첩, +500%)' },
    { id:'rp_might_fire',  name:'화염의 맹위',   reqLv:25, tier:'advanced', desc:'강타 속성이 화염일 때 화염 피해량 +1,500% (곱연산)' },
    { id:'rp_might_light', name:'번개의 맹위',   reqLv:25, tier:'advanced', desc:'강타 속성이 번개일 때 번개 피해량 +1,500% (곱연산)' },
    { id:'rp_might_dark',  name:'어둠의 맹위',   reqLv:25, tier:'advanced', desc:'강타 속성이 어둠일 때 어둠 피해량 +1,500% (곱연산)' },
    { id:'rp_stack_pow',   name:'쌓이는 힘',     reqLv:35, tier:'unique',   desc:'강타 발동 시 그림리퍼의 기운 1개 획득 · 기운 1개당 강타 피해량 +30% (곱연산, 최대 100개)' },
    { id:'rp_critical_pt', name:'임계점',        reqLv:35, tier:'unique',   desc:'그림리퍼의 기운 100개 이상일 때 강타 피해량 +5,000% (곱연산)' },
    { id:'rp_momentum1',   name:'기세 증폭',     reqLv:35, tier:'unique',   desc:'강타 버프 효과 +2,000% 증가' },
    { id:'rp_brand_fire',  name:'작열의 낙인',   reqLv:45, tier:'legend',   desc:'강타가 화염 속성일 때 화상 부여 · 모든 강타 피해량 +5,000% (곱연산)' },
    { id:'rp_brand_light', name:'뇌전의 낙인',   reqLv:45, tier:'legend',   desc:'강타가 번개 속성일 때 감전 부여 · 모든 강타 피해량 +5,000% (곱연산)' },
    { id:'rp_brand_dark',  name:'혼돈의 낙인',   reqLv:45, tier:'legend',   desc:'강타가 어둠 속성일 때 혼돈 부여 · 모든 강타 피해량 +5,000% (곱연산)' },
    { id:'rp_link_strike', name:'연계 강타',     reqLv:50, tier:'mythic',   desc:'스킬 또는 영웅 스킬 발동 시 강타 3회 추가 발동' },
    { id:'rp_hyper_spd',   name:'초가속',        reqLv:55, tier:'ancient',  desc:'강타 발동 시 공속 +100% · 공속 100% 초과분 1%당 강타 피해량 +50% (곱연산!)' },
    { id:'rp_harvest',     name:'사신의 수확',   reqLv:60, tier:'eternal',  desc:'강타 발동 시 영혼 1개 획득 · 20개마다 초강타 발동 (피해량 +500,000% 강화!)' },
    { id:'rp_eternal_hit', name:'영원한 일격',   reqLv:65, tier:'immortal', desc:'강타가 영원 등급 강타로 변경 (기본 공격 150회마다 자동 발동, 피해량 240,000,000%, 타격 수 4)' },
    { id:'rp_momentum2',   name:'기세 증폭 II',  reqLv:70, tier:'heaven',   desc:'강타 버프 효과 +50,000% 증가 (기세 증폭 상위!)' },
    { id:'rp_brand2_fire', name:'열상의 낙인',   reqLv:75, tier:'abyss',    desc:'화상 부여 · 기본 +20,000% + 열상 적 추가 +80,000% (곱연산 약 16만 배!)' },
    { id:'rp_brand2_light',name:'과부하의 낙인', reqLv:75, tier:'abyss',    desc:'감전 부여 · 기본 +20,000% + 과부하 적 추가 +80,000% (곱연산 약 16만 배!)' },
    { id:'rp_brand2_dark', name:'공포의 낙인',   reqLv:75, tier:'abyss',    desc:'혼돈 부여 · 기본 +20,000% + 공포 적 추가 +80,000% (곱연산 약 16만 배!)' },
    { id:'rp_chain_strike',name:'연쇄 강타',     reqLv:80, tier:'origin',     desc:'스킬 또는 영웅 스킬 발동 시 강타 3회 발동 · 강타 피해량 +150,000% (곱연산!)' },
    { id:'rp_immortal_hit',name:'불멸의 일격',   reqLv:85, tier:'primordial', desc:'강타가 불멸 등급 강타로 변경 (기본 공격 150회마다 자동 발동, 피해량 5,000,000,000%, 타격 수 4) · 강타에 맞은 적에게 화상·감전·혼돈 부여 (※ 영원한 일격과 동시 착용 불가!)' }
  ];

  function getTrait4ReaperLinkById(id) {
    const normId = (id === 'rp_flash_focus2') ? 'rp_immortal_hit' : id;
    return TRAIT_4TH_REAPER_LINKS_DB.find(x => x.id === normId) || TRAIT_4TH_REAPER_LINKS_DB[0];
  }

  function getTrait4ReaperSvg(linkId) {
    const base = `width="30" height="30" viewBox="0 0 28 28" fill="none" style="filter:drop-shadow(0 0 4px rgba(254,205,211,0.75));"`;
    const scythe = `<path d="M18.5 5C12 5 7 9.5 6.5 15.5C9.5 12 13 10.5 17 10.5L18.5 5Z" fill="#ffffff"/><line x1="17.5" y1="6" x2="10" y2="23.5" stroke="#fecdd3" stroke-width="2.1" stroke-linecap="round"/>`;
    if (linkId === 'rp_eternal_hit' || linkId === 'rp_immortal_hit') {
      const col = linkId === 'rp_immortal_hit' ? '#fde047' : '#ffffff';
      return `<svg ${base}><path d="M14 3.5L16.8 10L23.5 11.5L18 16L19.5 23L14 19.2L8.5 23L10 16L4.5 11.5L11.2 10L14 3.5Z" fill="rgba(255,255,255,0.28)" stroke="${col}" stroke-width="1.5"/>${scythe}</svg>`;
    }
    if (linkId === 'rp_hyper_spd') {
      return `<svg ${base}>${scythe}<path d="M17 19L23 13M23 13H18.5M23 13V17.5" stroke="#67e8f9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 23L19 18" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    }
    if (linkId === 'rp_harvest') {
      return `<svg ${base}>${scythe}<path d="M18 15L20 19L24 20.5L20 22L18 25.5L16 22L12 20.5L16 19L18 15Z" fill="#fef08a"/></svg>`;
    }
    if (linkId === 'rp_chain_strike' || linkId === 'rp_link_strike') {
      return `<svg ${base}>${scythe}<circle cx="20" cy="18.5" r="4.5" stroke="#fef08a" stroke-width="1.7" stroke-dasharray="6 2.5"/><path d="M20 15.8V21.2M17.3 18.5H22.7" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    }
    if (linkId.startsWith('rp_brand')) {
      return `<svg ${base}>${scythe}<path d="M20 12C22 14.5 23.5 16.5 23.5 19C23.5 21 22 22.5 20 22.5C18 22.5 16.5 21 16.5 19C16.5 16.5 18 14.5 20 12Z" fill="#fde047" stroke="#ffffff" stroke-width="1"/></svg>`;
    }
    if (linkId.startsWith('rp_momentum')) {
      return `<svg ${base}>${scythe}<path d="M16 21L20 17L24 21M16 17L20 13L24 17" stroke="#f0abfc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    return `<svg ${base}>${scythe}<path d="M19 13V21M16.5 15.5L19 13L21.5 15.5" stroke="#fde047" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  // ==================== 4차 소울이터(다크로드) 영웅 소울 링크 DB & 3차↔4차 자동 연동 ====================
  const TRAIT_4TH_LORD_LINKS_DB = [
    { id:'ld_goyang1',     name:'고양 I',        reqLv:0,  tier:'normal',   desc:'링크된 영웅 발동 시 5초간 4차 영웅 스킬 피해량 +30% (최대 10중첩, +300%)' },
    { id:'ld_limit_brk',   name:'한계 돌파',     reqLv:0,  tier:'normal',   desc:'링크된 영웅의 돌파 효과 +50% 증가' },
    { id:'ld_awk_proof',   name:'각성의 증명',   reqLv:15, tier:'middle',   desc:'링크된 영웅이 3각성 이상일 때 영웅 스킬 피해량 +1,000% (곱연산)' },
    { id:'ld_goyang2',     name:'고양 II',       reqLv:15, tier:'middle',   desc:'링크된 영웅 발동 시 5초간 4차 영웅 스킬 피해량 +50% (최대 10중첩, +500%)' },
    { id:'ld_might_fire',  name:'화염의 맹위',   reqLv:25, tier:'advanced', desc:'링크된 영웅이 화염 속성일 때 화염 피해량 +1,500% (곱연산)' },
    { id:'ld_might_light', name:'번개의 맹위',   reqLv:25, tier:'advanced', desc:'링크된 영웅이 번개 속성일 때 번개 피해량 +1,500% (곱연산)' },
    { id:'ld_might_dark',  name:'어둠의 맹위',   reqLv:25, tier:'advanced', desc:'링크된 영웅이 어둠 속성일 때 어둠 피해량 +1,500% (곱연산)' },
    { id:'ld_stack_pow',   name:'쌓이는 힘',     reqLv:35, tier:'unique',   desc:'영웅 발동 시 기운 1개 획득 · 기운 1개당 링크 영웅 피해 +120% (최대 25개, +3,000%)' },
    { id:'ld_critical_pt', name:'임계점',        reqLv:35, tier:'unique',   desc:'기운 25개 이상일 때 모든 영웅 스킬 피해량 +5,000% (곱연산)' },
    { id:'ld_awk_amp',     name:'각성 증폭',     reqLv:35, tier:'unique',   desc:'링크된 영웅의 각성 효과 +400% 증가' },
    { id:'ld_brand_fire',  name:'작열의 낙인',   reqLv:45, tier:'legend',   desc:'화염 영웅 링크 시 화상 부여 · 모든 영웅 스킬 피해량 +5,000% (곱연산 · 51배)' },
    { id:'ld_brand_light', name:'뇌전의 낙인',   reqLv:45, tier:'legend',   desc:'번개 영웅 링크 시 감전 부여 · 모든 영웅 스킬 피해량 +5,000% (곱연산 · 51배)' },
    { id:'ld_brand_dark',  name:'혼돈의 낙인',   reqLv:45, tier:'legend',   desc:'어둠 영웅 링크 시 혼돈 부여 · 모든 영웅 스킬 피해량 +5,000% (곱연산 · 51배)' },
    { id:'ld_fixed_cd',    name:'일정한 주기',   reqLv:50, tier:'mythic',   desc:'쿨타임 100초 고정 · 링크 영웅 피해 +10,000% (메인딜 확률 20%라 딜 손해 · 미채용)' },
    { id:'ld_fixed_prob',  name:'일정한 확률',   reqLv:50, tier:'mythic',   desc:'발동 확률 1% 고정 · 링크 영웅 피해 +10,000% (확률 저하로 미채용)' },
    { id:'ld_flash_focus', name:'찰나의 집중',   reqLv:55, tier:'ancient',  desc:'영웅 버프 지속시간 50% 감소 · 모든 영웅 스킬 피해량 +15,000% (곱연산 · 151배)' },
    { id:'ld_chain_cast',  name:'연쇄 시전',     reqLv:60, tier:'eternal',  desc:'링크 영웅 발동 시 10% 확률 타 슬롯 무작위 영웅 5회 시전 (딜로스 심해 미채용)' },
    { id:'ld_fate_shift',  name:'운명 전환',     reqLv:65, tier:'immortal', desc:'발동 확률 10% 고정 · 링크된 영웅 스킬 피해량 +300,000% (곱연산 · 3,001배!)' },
    { id:'ld_cycle_shift', name:'주기 전환',     reqLv:65, tier:'immortal', desc:'쿨타임 1초 고정 · 링크된 영웅 스킬 피해량 +300,000% (곱연산)' },
    { id:'ld_trans_limit', name:'한계 초월',     reqLv:70, tier:'heaven',   desc:'링크된 영웅의 돌파 효과 +100% · 각성 효과 +700% 증가 (백운귀 최우선 추천!)' },
    { id:'ld_brand2_fire', name:'열상의 낙인',   reqLv:75, tier:'abyss',    desc:'화상 부여 · 모영스피 +20,000% + 열상 적 추가 +80,000% (곱연산 약 16만배)' },
    { id:'ld_brand2_light',name:'과부하의 낙인', reqLv:75, tier:'abyss',    desc:'감전 부여 · 모영스피 +20,000% + 과부하 적 추가 +80,000% (곱연산 약 16만배)' },
    { id:'ld_brand2_dark', name:'공포의 낙인',   reqLv:75, tier:'abyss',    desc:'혼돈 부여 · 모영스피 +20,000% + 공포 적 추가 +80,000% (곱연산 약 16만배)' },
    { id:'ld_fate_shift2', name:'운명 전환 II',  reqLv:80, tier:'origin',   desc:'발동 확률 20% 고정 · 링크된 영웅 스킬 피해량 +50,000,000% (50만배 최종 종결!)' },
    { id:'ld_cycle_shift2',name:'주기 전환 II',  reqLv:80, tier:'origin',     desc:'쿨타임 0.5초 고정 · 링크된 영웅 스킬 피해량 +50,000,000%' },
    { id:'ld_flash_focus2',name:'찰나의 집중 II',reqLv:85, tier:'primordial', desc:'링크된 영웅 버프 지속시간 +50% · 모든 영웅 스킬 피해량 +200,000% (곱연산) · 사용 시 맵 전체 적 화상·감전·혼돈 부여!' }
  ];

  let lord3rdSyncAlertMsg = '';
  let lord2ndSyncAlertMsg = '';
  let mage3rdElemSyncAlertMsg = '';

  // 3차 전직 추천 [속성 버프]: 아크메이지 4차 Lv.65↑만 화염 고정, 그 외(4차 Lv.64↓ · 사신 · 다크로드)는 본인 주속성 유지!
  function getRecommended3rdBuffElem() {
    if (guideJob === 'mage' && (currentTrait4thLv || 0) >= 65) return 'fire';
    return guideElem;
  }

  // 화염 · 번개 · 어둠 네온 벡터 SVG 아이콘 (다크·라이트 모드 모두 고대비 발광 · ID 중복 방지)
  function getNeonElemSvg(elemKey, size = 18, isLarge = false) {
    const uid = (window._t3ElemSvgSeq = (window._t3ElemSvgSeq || 0) + 1);
    const s = size;

    if (elemKey === 'fire') {
      return `<svg class="neon-elem-svg is-fire" width="${s}" height="${s}" viewBox="0 0 40 40" fill="none" style="flex-shrink:0; display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 ${isLarge ? 7 : 3.5}px rgba(249,115,22,0.92));">
        <defs>
          <radialGradient id="nefBg_${uid}" cx="50%" cy="55%" r="52%">
            <stop offset="0%" stop-color="#f97316" stop-opacity="0.95"/>
            <stop offset="60%" stop-color="#9a1b1b" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="#2c0707" stop-opacity="1"/>
          </radialGradient>
          <linearGradient id="nefFl_${uid}" x1="20" y1="6" x2="20" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="48%" stop-color="#fb923c"/>
            <stop offset="100%" stop-color="#ef4444"/>
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="17.8" fill="url(#nefBg_${uid})" stroke="#fb923c" stroke-width="2"/>
        <circle cx="20" cy="20" r="14.6" stroke="#fde047" stroke-width="0.9" stroke-opacity="0.55" stroke-dasharray="6 3"/>
        <path d="M21.2 6.8C22.4 11.4 29 14.8 29 22.2C29 27.9 25 32.2 19.8 32.2C14.6 32.2 11 28.2 11 22.8C11 18.8 13 15.6 15.1 13.6C15.1 16.5 16.5 18 17.8 18.2C16.8 14 18.4 9.6 21.2 6.8Z" fill="url(#nefFl_${uid})" stroke="#fff7ed" stroke-width="1.15" stroke-linejoin="round"/>
        <path d="M20.2 16.5C22.6 19.2 24.4 21.6 24.2 24.8C24 27.6 22 29.4 19.8 29.4C17.6 29.4 15.8 27.6 15.8 25.1C15.8 22.6 17.6 19.5 20.2 16.5Z" fill="#fef08a"/>
        <circle cx="19.8" cy="25.3" r="2.2" fill="#ffffff"/>
        ${isLarge ? '<circle cx="11.5" cy="12" r="1.2" fill="#fde047"/><circle cx="29.5" cy="11.5" r="1.1" fill="#fed7aa"/>' : ''}
      </svg>`;
    }

    if (elemKey === 'light') {
      return `<svg class="neon-elem-svg is-light" width="${s}" height="${s}" viewBox="0 0 40 40" fill="none" style="flex-shrink:0; display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 ${isLarge ? 7 : 3.5}px rgba(56,189,248,0.95));">
        <defs>
          <radialGradient id="nelBg_${uid}" cx="50%" cy="50%" r="54%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.95"/>
            <stop offset="58%" stop-color="#0369a1" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="#081a33" stop-opacity="1"/>
          </radialGradient>
          <linearGradient id="nelBt_${uid}" x1="14" y1="6" x2="26" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="52%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="17.8" fill="url(#nelBg_${uid})" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="20" cy="20" r="14.6" stroke="#e0f2fe" stroke-width="0.95" stroke-opacity="0.58" stroke-dasharray="8 3.5"/>
        <path d="M9.5 14.5L13 16.5L10.5 20.5M30.5 24.5L27 22.5L29.5 18.5" stroke="#7dd3fc" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="22.8,6.5 11.8,21.5 19.2,21.5 16.8,33.5 28.6,18 21.1,18" fill="url(#nelBt_${uid})" stroke="#ffffff" stroke-width="1.25" stroke-linejoin="round"/>
        ${isLarge ? '<circle cx="28.5" cy="11" r="1.2" fill="#e0f2fe"/><circle cx="11.5" cy="29" r="1.2" fill="#7dd3fc"/>' : ''}
      </svg>`;
    }

    // dark (어둠)
    return `<svg class="neon-elem-svg is-dark" width="${s}" height="${s}" viewBox="0 0 40 40" fill="none" style="flex-shrink:0; display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 ${isLarge ? 7 : 3.5}px rgba(192,132,252,0.95));">
      <defs>
        <radialGradient id="nedBg_${uid}" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stop-color="#a855f7" stop-opacity="0.92"/>
          <stop offset="58%" stop-color="#581c87" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#140624" stop-opacity="1"/>
        </radialGradient>
        <linearGradient id="nedMn_${uid}" x1="10" y1="8" x2="30" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="#f0abfc"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="17.8" fill="url(#nedBg_${uid})" stroke="#c084fc" stroke-width="2"/>
      <circle cx="20" cy="20" r="14.6" stroke="#f5d0fe" stroke-width="0.95" stroke-opacity="0.55" stroke-dasharray="5 3"/>
      <path d="M27.8 25.4A10.2 10.2 0 1 1 16.6 10.1A8 8 0 0 0 27.8 25.4Z" fill="url(#nedMn_${uid})" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M25.5 11.2L26.8 14.3L29.9 15.6L26.8 16.9L25.5 20L24.2 16.9L21.1 15.6L24.2 14.3L25.5 11.2Z" fill="#ffffff"/>
      <circle cx="29.2" cy="20.6" r="1.2" fill="#f0abfc"/>
    </svg>`;
  }

  // 어느 화면에서 4차 레벨을 바꾸든 연쇄 변경 알림(아크메이지 4차 Lv.65 / 다크로드 2·3차)을 공통 발동
  function handleTrait4thCrossAlerts(prevLv, nextLv) {
    if (typeof isRestoringState !== 'undefined' && isRestoringState) return;
    if (prevLv === nextLv) return;

    if (guideJob === 'lord') {
      const prev3rd = getLord3rdSpecPresetBy4thLv(prevLv);
      const next3rd = getLord3rdSpecPresetBy4thLv(nextLv);
      const prev2nd70 = (prevLv >= 70);
      const next2nd70 = (nextLv >= 70);
      const toastParts = [];

      if (prev3rd !== next3rd) {
        const label3 = next3rd === '1333' ? '1-3-3-3 (50스택 고점)' : '3-3-3-3 (20스택 압축)';
        lord3rdSyncAlertMsg = `4차 Lv.${prevLv} ➔ Lv.${nextLv} 변경으로 3차 특화가 [${label3}]으로 변경되었습니다!`;
        toastParts.push(`3차 특화 [${label3}]`);
      }
      if (prev2nd70 !== next2nd70) {
        const label2 = next2nd70 ? '표식 확률 [5-0-0] 다이어트 (나머지 딜 올인!)' : '표식 확률 [5-5-3] 고정 복귀';
        lord2ndSyncAlertMsg = `4차 Lv.${prevLv} ➔ Lv.${nextLv} 변경으로 2차 특성이 [${label2}]으로 변경되었습니다!`;
        toastParts.push(`2차 특성 [${label2}]`);
      }
      if (toastParts.length > 0) {
 showTrait2AutoToast(`다크로드 연쇄 변경: ${toastParts.join('· ')} — 2·3차 탭을 확인하세요!`);
      }
    } else if (guideJob === 'mage' && guideElem !== 'fire') {
      const prev65 = (prevLv >= 65);
      const next65 = (nextLv >= 65);
      if (prev65 !== next65) {
        const myElemKr = guideElem === 'light' ? '번개' : '어둠';
        if (next65) {
          mage3rdElemSyncAlertMsg = `4차 Lv.${nextLv} 달성! [주기 전환] 장착으로 3차 속성 버프를 [${myElemKr} ➔ 화염]으로 변경하세요! (※ Lv.30·Lv.60은 ${myElemKr} 유지)`;
 showTrait2AutoToast(`아크메이지 4차 Lv.65 도달! 3차 속성 버프를 [${myElemKr} ➔ 화염]으로 변경하세요! (3차 탭 확인)`);
        } else {
          mage3rdElemSyncAlertMsg = `4차 Lv.${nextLv} (65 미만): 3차 속성 버프를 본인 주속성 [${myElemKr}]으로 유지하세요!`;
          showTrait2AutoToast(`ℹ️ 아크메이지 4차 Lv.65 미만: 3차 속성 버프를 본인 주속성 [${myElemKr}]으로 유지하세요.`);
        }
      }
    }
  }

  function getTrait4LordLinkById(id) {
    return TRAIT_4TH_LORD_LINKS_DB.find(x => x.id === id) || TRAIT_4TH_LORD_LINKS_DB[0];
  }

  function getLord3rdSpecPresetBy4thLv(lv4) {
    const lv = parseInt(lv4, 10) || 0;
    // Lv.35~39(각증), Lv.45~80(낙인/주기전환/한계초월 50스택) => 1-3-3-(주속성)-3 고정!
    if ((lv >= 35 && lv < 40) || lv >= 45) return '1333';
    return '3333';
  }

  function getRecommended4thLordLinks(lv, elem) {
    const hr3 = elem === 'fire' ? '칼리아' : (elem === 'light' ? '카이렌' : '모르반');
    const hr4 = elem === 'fire' ? '화련'   : (elem === 'light' ? '청운'   : '자월');
    const newElemHr = elem === 'fire' ? '이그니스' : (elem === 'light' ? '제논' : '다미안');
    const cmpMain = compare3rdVs4thMainUnit('hero', hr3, hr4);
    const has4thInInv = cmpMain.prefer4th;
    const use4th = trait4thSkillOverride === '4th' ? true : (trait4thSkillOverride === '3rd' ? false : cmpMain.prefer4th);
    const mainHr = use4th ? hr4 : hr3;

    const mightId  = elem === 'fire' ? 'ld_might_fire'  : (elem === 'light' ? 'ld_might_light'  : 'ld_might_dark');
    const brand1Id = elem === 'fire' ? 'ld_brand_fire'  : (elem === 'light' ? 'ld_brand_light'  : 'ld_brand_dark');
    const brand2Id = elem === 'fire' ? 'ld_brand2_fire' : (elem === 'light' ? 'ld_brand2_light' : 'ld_brand2_dark');
    const subBrandHr = elem === 'fire' ? '카엘' : '솔라리스';
    const subBrandId = elem === 'fire' ? 'ld_brand_dark' : 'ld_brand_fire';
    const flashHero  = elem === 'fire' ? '솔라리스' : '카엘';

    const rec3rdPreset = getLord3rdSpecPresetBy4thLv(lv);
    const unlockedSlots = lv >= 80 ? 5 : (lv >= 60 ? 4 : (lv >= 40 ? 3 : (lv >= 20 ? 2 : (lv >= 5 ? 1 : 0))));
    let slots = [], tip = '';

    if (unlockedSlots === 0) {
      tip = '4차 전직 Lv.5 달성 시 영웅 소울 링크 1슬롯이 최초 해금됩니다. Lv.5까지 먼저 육성해 주세요.';
    } else if (lv < 15) {
      slots = [{ hero: mainHr, linkId: 'ld_limit_brk', note: '메인딜 돌파 효과 +50%' }];
      tip = 'Lv.5~14 (1슬롯 · 3차 3-3-3-3): 초반에는 메인딜 영웅에 [한계 돌파]를 장착합니다.';
    } else if (lv < 20) {
      slots = [{ hero: mainHr, linkId: 'ld_awk_proof', note: '3각↑ 영웅 피해 +1,000% 곱' }];
      tip = 'Lv.15~19 (1슬롯 · 3차 3-3-3-3): 3각성 기준 곱연산 +1,000%인 [각성의 증명]으로 교체합니다.';
    } else if (lv < 25) {
      slots = [
        { hero: mainHr, linkId: 'ld_awk_proof', note: '메인딜 +1,000% 곱연산' },
        { hero: newElemHr, linkId: 'ld_limit_brk', note: '주속성 신영웅 돌파 효과 +50%' }
      ];
      tip = `Lv.20~24 (2슬롯 · 3차 3-3-3-3): 2슬롯 개방! 고양 II 대신 주속성 신영웅(${newElemHr})에 [한계 돌파]를 장착합니다.`;
    } else if (lv < 35) {
      slots = [
        { hero: mainHr, linkId: 'ld_awk_proof', note: '메인딜 +1,000% 곱연산' },
        { hero: newElemHr, linkId: mightId, note: '주속성 +1,500% 곱연산' }
      ];
      tip = `Lv.25~34 (2슬롯 · 3차 3-3-3-3): 고양 II 대신 주속성 영웅(${newElemHr})에 [${getTrait4LordLinkById(mightId).name}(+1,500% 곱)]을 연결합니다.`;
    } else if (lv < 40) {
      slots = [
        { hero: mainHr, linkId: 'ld_awk_amp', note: '★각성증폭! 3차 [1-3-3-3] 필수' },
        { hero: newElemHr, linkId: mightId, note: '주속성 +1,500% 곱연산' }
      ];
      tip = 'Lv.35~39 (2슬롯 · ★3차 1-3-3-3 변경!): 다크로드 1차 Lv.80 버프가 확률이 아닌 이속·공속이라 기운 25스택이 안 쌓입니다. 메인딜 [각성 증폭] + [주속성 맹위]를 쓰고 3차 특화를 [1-3-3-3] 고점으로 변경하세요!';
    } else if (lv < 45) {
      slots = [
        { hero: mainHr, linkId: 'ld_stack_pow', note: '기운 25스택 (+3,000%)' },
        { hero: newElemHr, linkId: 'ld_awk_amp', note: '주속성 신영웅 각성 +400%' },
        { hero: '카엘', linkId: 'ld_critical_pt', note: '임의 영웅 · 기운25 +5,000%' }
      ];
      tip = 'Lv.40~44 (3슬롯 · ★3차 3-3-3-3 복귀!): 3슬롯이 열리면 메인딜 [쌓이는 힘] + 주속성 신영웅 [각성 증폭] + 임의 영웅 [임계점] 조합을 쓰며, 스택 유지 때문에 3차 특화를 [3-3-3-3]으로 복귀합니다!';
    } else if (lv < 55) {
      slots = [
        { hero: mainHr, linkId: 'ld_awk_amp', note: '★각성증폭! 3차 [1-3-3-3]' },
        { hero: newElemHr, linkId: brand1Id, note: '주속성 낙인 +5,000% (51배)' },
        { hero: subBrandHr, linkId: subBrandId, note: '2번째 낙인 +5,000% (51배)' }
      ];
      tip = 'Lv.45~54 (3슬롯 · ★3차 1-3-3-3 변경!): 45렙 낙인 2개(51×51배) + 메인딜 [각성 증폭]으로 전환하며 3차 특화를 다시 [1-3-3-3]으로 맞춥니다. (Lv.50 주기/확률은 메인딜 발동확률이 20%로 낮아 오히려 딜이 떨어지므로 그대로 유지!)';
    } else if (lv < 60) {
      slots = [
        { hero: mainHr, linkId: 'ld_awk_amp', note: '메인딜 각성 +400%' },
        { hero: newElemHr, linkId: brand1Id, note: '주속성 낙인 +5,000% (51배)' },
        { hero: flashHero, linkId: 'ld_flash_focus', note: '낙인1 대체 · +15,000% (151배!)' }
      ];
      tip = 'Lv.55~59 (3슬롯 · 3차 1-3-3-3 유지): 2번째 낙인(51배)을 빼고 55렙 [찰나의 집중(151배)]을 투입합니다.';
    } else if (lv < 65) {
      slots = [
        { hero: mainHr, linkId: 'ld_awk_amp', note: '메인딜 각성 +400%' },
        { hero: newElemHr, linkId: brand1Id, note: '주속성 낙인 +5,000% (51배)' },
        { hero: flashHero, linkId: 'ld_flash_focus', note: '모영스피 +15,000% (151배)' },
        { hero: subBrandHr, linkId: subBrandId, note: '4슬롯 2번째 낙인 (+5,000%)' }
      ];
      tip = 'Lv.60~64 (4슬롯 · 3차 1-3-3-3 유지): 60렙 [연쇄 시전]은 딜로스가 심해 미채용하고, 4슬롯에 [2번째 낙인]을 추가해 [각성 증폭 + 찰나의 집중 + 2낙인]으로 운용합니다.';
    } else if (lv < 70) {
      const subBrand2Hr = elem === 'fire' ? '카엘' : '솔라리스';
      const subBrand2Id = elem === 'fire' ? 'ld_brand_dark' : 'ld_brand_fire';
      slots = [
        { hero: mainHr, linkId: 'ld_cycle_shift', note: '★주기 전환 (1초 고정 · 3차 1-3-3-3)' },
        { hero: '나리타', linkId: 'ld_flash_focus', note: '★찰나의 집중 (나리타 최강 고정!)' },
        { hero: newElemHr, linkId: brand1Id, note: '주속성 하위 낙인 (+5,000% 곱)' },
        { hero: subBrand2Hr, linkId: subBrand2Id, note: elem === 'fire' ? '2번째 하위 낙인 (+5,000%)' : '★화상 부여 (3상태이상 완성!)' }
      ];
      tip = 'Lv.65~69 (4슬롯 · ★3차 1-3-3-3 · 실측: lMl얀님): 메인영웅은 [주기 전환], [찰나의 집중]은 버프 손실이 적고 효율이 가장 높은 [나리타] 고정, 나머지 2칸은 하위 낙인 2개로 구성합니다!';
    } else if (lv < 75) {
      const lowBrandHr = elem === 'fire' ? '카엘' : '솔라리스';
      const lowBrandId = elem === 'fire' ? 'ld_brand_dark' : 'ld_brand_fire';
      slots = [
        { hero: mainHr, linkId: 'ld_cycle_shift', note: '★메인영웅 주기 전환 고정!' },
        { hero: newElemHr, linkId: 'ld_trans_limit', note: '★신영웅 쿨타임 제거 난사! (2차 표식 5/5)' },
        { hero: '나리타', linkId: 'ld_flash_focus', note: '★찰나의 집중 (나리타 고정)' },
        { hero: lowBrandHr, linkId: lowBrandId, note: elem === 'fire' ? '하위 낙인 (+5,000% 곱)' : '★작열의 낙인 (화상 3상태 완성!)' }
      ];
      tip = `Lv.70~74 (4슬롯 · ★3차 1-3-3-3 & 2차 표식 5/5 연동): [한계 초월]은 100% 주속성 신영웅(${newElemHr})에 넣어 쿨타임을 없애고 스킬을 무한 난사합니다! 덕분에 2차 표식 확률도 첫 칸 5/5만 투자하면 됩니다.`;
    } else if (lv < 80) {
      const topBrandHr = elem === 'fire' ? '솔라리스' : (elem === 'light' ? '백운귀' : '카엘');
      slots = [
        { hero: mainHr, linkId: 'ld_cycle_shift', note: '★메인영웅 주기 전환 고정!' },
        { hero: newElemHr, linkId: 'ld_trans_limit', note: '★신영웅 쿨타임 제거 난사!' },
        { hero: topBrandHr, linkId: brand2Id, note: '★주속성 75렙 상위 낙인 1개!' },
        { hero: '나리타', linkId: 'ld_flash_focus', note: '★찰나의 집중 (나리타 고정)' }
      ];
      tip = `Lv.75~79 (4슬롯 · ★실측: lMl얀님): 상위 낙인(75렙) 2개는 2만% 합연산(중복 미적용)이므로 1개만 사용합니다! 주속성 영웅(${topBrandHr})에 [${getTrait4LordLinkById(brand2Id).name}]을 장착하세요.`;
    } else if (lv < 85) {
      const topBrandHr = elem === 'fire' ? '솔라리스' : (elem === 'light' ? '백운귀' : '카엘');
      const lowBrandHr = elem === 'fire' ? '카엘' : '솔라리스';
      const lowBrandId = elem === 'fire' ? 'ld_brand_dark' : 'ld_brand_fire';
      slots = [
        { hero: mainHr, linkId: 'ld_cycle_shift2', note: '★주기 전환 II (0.5초 · 운명전환 II와 비석 비교)' },
        { hero: newElemHr, linkId: 'ld_trans_limit', note: '★신영웅 쿨타임 제거 난사!' },
        { hero: topBrandHr, linkId: brand2Id, note: '★주속성 75렙 상위 낙인 (1개만!)' },
        { hero: '나리타', linkId: 'ld_flash_focus', note: '★찰나의 집중 (나리타 최강 고정!)' },
        { hero: lowBrandHr, linkId: lowBrandId, note: elem === 'fire' ? '45렙 하위 낙인 (+5,000% 곱!)' : '★작열의 낙인 (화상·3상태 완성!)' }
      ];
      tip = `Lv.80~84 (5슬롯 · 3차 1-3-3-3 & 2차 표식 5/5): 메인영웅 [주기 전환 II] · ${newElemHr} [한계 초월] · ${topBrandHr} [75렙 상위 낙인] · 나리타 [찰나의 집중] · 5슬롯 45렙 하위 낙인(+5,000% 곱연산)!`;
    } else {
      // ★ Lv.85 소울이터 최종 종결 (유저 제보 반영):
      // - 찰나의 집중 I (버프 지속 -50%) ➔ 나리타 (지속 여유)
      // - 찰나의 집중 II (버프 지속 +50% · 전 맵 3상태) ➔ 백운귀 (쿨타임 대비 버프 유지시간 최약점 보완!)
      const topBrandHr = elem === 'fire' ? '솔라리스' : (elem === 'dark' ? '카엘' : '솔라리스');
      const topBrandLinkId = elem === 'light' ? 'ld_brand2_fire' : brand2Id;
      const topBrandNote = elem === 'light'
        ? '★75렙 상위 낙인 1개 (번개 3명 핵심 링크 점유 ➔ 솔라리스/카엘 배치)'
        : '★주속성 75렙 상위 낙인 (1개만!)';
      slots = [
        { hero: mainHr, linkId: 'ld_cycle_shift2', note: '★주기 전환 II (운명 전환 II와 비석 비교!)' },
        { hero: newElemHr, linkId: 'ld_trans_limit', note: '★신영웅 쿨타임 제거 난사!' },
        { hero: topBrandHr, linkId: topBrandLinkId, note: topBrandNote },
        { hero: '백운귀', linkId: 'ld_flash_focus2', note: '★Lv.85 찰나의 집중 II (지속 +50% ➔ 백운귀 버프 유지 보완!)' },
        { hero: '나리타', linkId: 'ld_flash_focus', note: '★기존 찰나의 집중 I (지속 -50% ➔ 나리타 고정!)' }
      ];
      tip = 'Lv.85 최종 종결 (5슬롯): 쿨타임 대비 버프 유지시간이 가장 짧은 [백운귀]에 지속시간 +50%인 [찰나의 집중 II (+20만% · 전 맵 3상태)]를 주고, 지속시간 -50%인 [찰나의 집중 I (+15,000%)]은 [나리타]에 배치하는 것이 정석입니다!';
    }
    return { unlockedSlots, slots, tip, mainHr, use4th, has4thInInv, hr3, hr4, rec3rdPreset };
  }

  function changeTrait4thLevel(lv) {
    const prevLv = currentTrait4thLv;
    currentTrait4thLv = Math.max(0, Math.min(85, parseInt(lv, 10) || 0));
    const sl = document.getElementById('trait4_lv_slider'); if (sl) sl.value = String(currentTrait4thLv);
    const el = document.getElementById('jc4_cur_lv'); if (el) el.value = String(currentTrait4thLv);
    const mv = document.getElementById('minv_job4_lv'); if (mv) mv.value = String(currentTrait4thLv);

    handleTrait4thCrossAlerts(prevLv, currentTrait4thLv);
    if (typeof syncSoulConnectJobLv === 'function') syncSoulConnectJobLv();
    updateTrait4thBoardOnly();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
    triggerAutoSave();
  }
  function stepTrait4thLevel(delta) {
    changeTrait4thLevel(currentTrait4thLv + delta);
  }
  function setTrait4thSkillOverride(mode) {
    trait4thSkillOverride = mode;
    renderBuildGuideContent();
  }

  function getRecommended4thReaperLinks(lv, elem) {
    const mightId  = elem === 'fire' ? 'rp_might_fire'  : (elem === 'light' ? 'rp_might_light'  : 'rp_might_dark');
    const brand1Id = elem === 'fire' ? 'rp_brand_fire'  : (elem === 'light' ? 'rp_brand_light'  : 'rp_brand_dark');
    const brand2Id = elem === 'fire' ? 'rp_brand2_fire' : (elem === 'light' ? 'rp_brand2_light' : 'rp_brand2_dark');
    const elemKr   = elem === 'fire' ? '화염' : (elem === 'light' ? '번개' : '어둠');

    const unlockedSlots = lv >= 80 ? 5 : (lv >= 60 ? 4 : (lv >= 40 ? 3 : (lv >= 20 ? 2 : (lv >= 5 ? 1 : 0))));
    let slots = [], tip = '', isEstimated = false;

     if (unlockedSlots === 0) {
      tip = '4차 전직 Lv.5 달성 시 강타 소울 링크 1단계 슬롯이 최초로 해금됩니다. Lv.5까지 먼저 육성해 주세요.';
    } else if (lv < 15) {
      slots = [{ linkId: 'rp_fixed_beat', note: '강타 타수 3회 고정 (고양 I보다 우수!)' }];
      tip = 'Lv.5~14 (1슬롯): 초반에는 고양 I보다 강타 발동 타수를 3회로 고정해 주는 [일정한 박자]가 훨씬 강력합니다!';
    } else if (lv < 20) {
      slots = [{ linkId: 'rp_skilled', note: '강타 26단계↑ +1,000% 곱연산' }];
      tip = 'Lv.15~19 (1슬롯): 강타 26단계 기준 곱연산 +1,000%인 [숙련된 일격]으로 교체합니다.';
    } else if (lv < 25) {
      slots = [
        { linkId: 'rp_skilled', note: '강타 +1,000% 곱연산' },
        { linkId: 'rp_goyang2', note: '4차 강타 피해 +500%' }
      ];
      tip = 'Lv.20~24 (2슬롯): 2번째 슬롯 해금! [숙련된 일격 + 고양 II] 조합을 사용합니다.';
    } else if (lv < 35) {
      slots = [
        { linkId: 'rp_skilled', note: '강타 +1,000% 곱연산' },
        { linkId: mightId,      note: `${elemKr} 속성 +1,500% 곱연산` }
      ];
      tip = `Lv.25~34 (2슬롯): 고양 II를 빼고 주속성 곱연산(+1,500%)인 [${getTrait4ReaperLinkById(mightId).name}]를 장착합니다.`;
    } else if (lv < 40) {
      slots = [
        { linkId: 'rp_stack_pow',   note: '기운 100스택 +3,000%' },
        { linkId: 'rp_critical_pt', note: '기운100 강타 +5,000%' }
      ];
      tip = 'Lv.35~39 (2슬롯): [쌓이는 힘(31배) × 임계점(51배) = 약 1,581배] 시너지로 갈아탑니다! (Lv.40에 3슬롯이 열리면 기세 증폭이 합류합니다.)';
    } else if (lv < 45) {
      slots = [
        { linkId: 'rp_stack_pow',   note: '기운 100스택 생성' },
        { linkId: 'rp_critical_pt', note: '기운100 강타 +5,000%' },
        { linkId: 'rp_momentum1',   note: '강타 버프 +2,000%' }
      ];
      tip = 'Lv.40~44 (3슬롯): 3번째 슬롯 해금! [쌓이는 힘 + 임계점 + 기세 증폭] 3종 세트로 딜을 끌어올립니다.';
    } else if (lv < 50) {
      slots = [
        { linkId: 'rp_stack_pow',   note: '기운 100스택 생성' },
        { linkId: 'rp_critical_pt', note: '기운100 강타 +5,000%' },
        { linkId: brand1Id,         note: '상태이상 + 강타 +5,000%' }
      ];
      tip = `Lv.45~49 (3슬롯): [기세 증폭(+2,000%)]을 빼고 주속성 45렙 [${getTrait4ReaperLinkById(brand1Id).name}(+5,000% 곱연산)]을 투입합니다.`;
    } else if (lv < 55) {
      slots = [
        { linkId: 'rp_stack_pow',   note: '기운 100스택 +3,000%' },
        { linkId: 'rp_critical_pt', note: '기운100 강타 +5,000% (51배 안정 추천!)' },
        { linkId: brand1Id,         note: '상태이상 + 강타 +5,000%' }
      ];
      tip = 'Lv.50~54 (3슬롯): Lv.50 해금 [연계 강타]는 스킬·영웅 최종 세팅이 덜 끝난 경우 추가 발동 타수가 [임계점(+5,000% · 51배)]을 못 넘어 오히려 약해집니다! 따라서 [쌓이는 힘 + 임계점 + 주속성 낙인] 유지를 기본 추천하며, 스킬·영웅 최종 세팅이 완료된 경우에만 [연계 강타]와 수련동굴 비석으로 비교해 보세요.';
    } else if (lv < 60) {
      slots = [
        { linkId: 'rp_hyper_spd', note: '공속 초과 1%당 +50% 곱연산!' },
        { linkId: brand1Id,       note: '강타 +5,000% 곱연산' },
        { linkId: 'rp_stack_pow', note: '기운 100스택 +3,000%' }
      ];
      tip = 'Lv.55~59 (3슬롯): [초가속] 해금! 대낫·오브·장식·속성·어빌리티를 모두 공격속도로 전환하여 [초가속 + 낙인 + 쌓이는 힘]으로 세팅합니다.';
    } else if (lv < 65) {
      slots = [
        { linkId: 'rp_hyper_spd', note: '공속 올인 곱연산' },
        { linkId: brand1Id,       note: '강타 +5,000% 곱연산' },
        { linkId: 'rp_stack_pow', note: '기운 100스택 +3,000%' },
        { linkId: 'rp_harvest',   note: '20회당 초강타 +50만%!' }
      ];
      tip = 'Lv.60~64 (4슬롯): 4번째 슬롯 해금! 20타마다 50만% 초강타가 터지는 [사신의 수확]을 추가합니다.';
    } else if (lv < 70) {
      slots = [
        { linkId: 'rp_eternal_hit', note: '2.4억% 4타 영원 강타!' },
        { linkId: 'rp_hyper_spd',   note: '공속 올인 + 회전율↑' },
        { linkId: brand1Id,         note: '강타 +5,000% 곱연산' },
        { linkId: 'rp_harvest',     note: '20회당 초강타 +50만%' }
      ];
      tip = 'Lv.65~69 (4슬롯 · 실측 검증): [쌓이는 힘]을 빼고 강타 자체를 2.4억% 4타로 바꿔주는 핵심 링크 [영원한 일격]을 장착합니다!';
    } else if (lv < 75) {
      slots = [
        { linkId: 'rp_eternal_hit', note: '2.4억% 4타 영원 강타!' },
        { linkId: 'rp_hyper_spd',   note: '공속 올인 + 회전율↑' },
        { linkId: 'rp_harvest',     note: '20회당 초강타 +50만%' },
        { linkId: 'rp_momentum2',   note: '강타 버프 +50,000%!' }
      ];
      tip = 'Lv.70~74 (4슬롯): 45렙 낙인(+5,000%)을 빼고 강타 버프 효율을 10배 끌어올리는 [기세 증폭 II (+50,000%)]로 교체합니다!';
    } else if (lv < 80) {
      slots = [
        { linkId: 'rp_eternal_hit', note: '2.4억% 4타 영원 강타' },
        { linkId: 'rp_momentum2',   note: '★초가속 대체! 어빌 옵공 복귀' },
        { linkId: 'rp_harvest',     note: '20회당 초강타 +50만%' },
        { linkId: brand2Id,         note: '+2만% × +8만% (약 16만배!)' }
      ];
      tip = `Lv.75~79 (4슬롯 · 실전 검증): [초가속]을 빼고 [${getTrait4ReaperLinkById(brand2Id).name}(약 16만 배)] + [기세 증폭 II(+50,000%)]를 채택한 뒤, 대낫·오브·장식 어빌리티를 다시 [옵션 공격력]으로 복귀하는 것이 초가속+공속 세팅보다 더 강합니다!`;
    } else if (lv < 85) {
      slots = [
        { linkId: 'rp_eternal_hit',  note: '2.4억% 4타 영원 강타' },
        { linkId: brand2Id,          note: '75렙 상위 낙인 (약 16만배)' },
        { linkId: 'rp_chain_strike', note: '강타 3회 + 15만% 곱연산!' },
        { linkId: 'rp_momentum2',    note: '★초가속 졸업! 어빌 옵공 복귀' },
        { linkId: 'rp_harvest',      note: '연쇄강타×초강타 회전율↑' }
      ];
      tip = 'Lv.80~84 (5슬롯 · 실전 검증): [영원한 일격 · 75렙 상위 낙인 · 연쇄 강타(+15만% & 3회) · 기세 증폭 II · 사신의 수확] 5종 완성! [초가속] 졸업 후 장비 어빌리티를 [옵션 공격력]으로 복귀하세요!';
    } else {
      slots = [
        { linkId: 'rp_immortal_hit', note: '★50억% 4타 불멸 강타 + 3상태!' },
        { linkId: brand2Id,          note: '75렙 상위 낙인 (약 16만배)' },
        { linkId: 'rp_chain_strike', note: '강타 3회 + 15만% 곱연산!' },
        { linkId: 'rp_momentum2',    note: '강타 버프 +50,000% (어빌 옵공!)' },
        { linkId: 'rp_harvest',      note: '연쇄강타×초강타 (+50만%)' }
      ];
      tip = 'Lv.85 최종 종결 (5슬롯 · 실전 검증): [영원한 일격]과 [불멸의 일격]은 동시 착용 불가! [영원한 일격]을 [불멸의 일격(50억% 4타 · 화상·감전·혼돈 부여)]으로 업그레이드하고, [75렙 상위 낙인 · 연쇄 강타 · 기세 증폭 II · 사신의 수확] 5종을 완성합니다! (3상태 자동 충족 ➔ 영웅 루비 재채택 가능!)';
    }
    return { unlockedSlots, slots, tip, isEstimated, isEternalStrike: lv >= 65 && lv < 85, isImmortalStrike: lv >= 85 };
  }

  let mage4th80Mode = 'fate2'; // 'fate2': 운명 전환 II (확률 20%) | 'cycle2': 주기 전환 II (쿨 0.5초)
  function setMage4th80Mode(mode) {
    mage4th80Mode = (mode === 'cycle2') ? 'cycle2' : 'fate2';
    if (document.getElementById('t4_cur_lv_text')) updateTrait4thBoardOnly();
    else renderBuildGuideContent();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  let trait4thExSkillMode = 'auto'; // 'auto' | 'on' | 'off'

  function get4thExSkillName(elem) {
    return elem === 'fire' ? '불벼락(극)' : (elem === 'light' ? '뇌전검무(극)' : '암흑 붕괴(극)');
  }

  function has4thExSkillAuto(elem) {
    const sp = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName('skill', get4thExSkillName(elem)) : null;
    return Boolean(sp && sp.owned);
  }

  function getEffectiveHas4thEx(elem) {
    if (trait4thExSkillMode === 'on') return true;
    if (trait4thExSkillMode === 'off') return false;
    return has4thExSkillAuto(elem);
  }

  function setTrait4thExSkillMode(mode) {
    trait4thExSkillMode = ['auto', 'on', 'off'].includes(mode) ? mode : 'auto';
    renderBuildGuideContent();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  // 3차 vs 4차 주력기 실제 화력 비교 (돌파·각성 반영 → 필라 3각 vs 이럽션 1각 버그 완벽 해결!)
  function compare3rdVs4thMainUnit(type, name3, name4) {
    const sp3 = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName(type, name3) : { owned: false, brk: 0, awk: 0 };
    const sp4 = (typeof getUnionSpecByName === 'function') ? getUnionSpecByName(type, name4) : { owned: false, brk: 0, awk: 0 };
    if (!sp4?.owned) return { prefer4th: false, sp3, sp4 };
    if (!sp3?.owned) return { prefer4th: true, sp3, sp4 };

    const calcP = (sp, is4th) => {
      const b = sp.brk || 0, a = sp.awk || 0;
      if (type === 'skill') {
        const base = (is4th ? 35000 : 22000) * (1 + b * 0.15);
        const b9 = b >= 9 ? (is4th ? 101 : 31) : 1;
        const b10 = b >= 10 ? 8 : 1;
        const awkM = (a >= 2 ? (is4th ? 6 : 3) : 1) * (a >= 3 ? (is4th ? 51 : 16) : 1);
        return base * b9 * b10 * awkM;
      } else {
        const base = (is4th ? 950000 : 250000) * (1 + b * 0.15);
        const b9 = b >= 9 ? (is4th ? 101 : 31) : 1;
        const awkM = (a >= 2 ? (is4th ? 6 : 3) : 1) * (a >= 3 ? (is4th ? 51 : 16) : 1);
        return base * b9 * awkM;
      }
    };
    return { prefer4th: calcP(sp4, true) >= calcP(sp3, false), sp3, sp4 };
  }

  function getRecommended4thLinks(lv, elem) {
    const sk3 = elem === 'fire' ? '플레어 필라' : (elem === 'light' ? '볼트 스파이럴' : '블랙 베일');
    const sk4 = elem === 'fire' ? '블레이즈 이럽션' : (elem === 'light' ? '플라즈마 이럽션' : '어비스 이럽션');
    const debSk = elem === 'fire' ? '불벼락' : (elem === 'light' ? '뇌전검무' : '암흑붕괴');
    const debSkEx = get4thExSkillName(elem);

    const cmpMain = compare3rdVs4thMainUnit('skill', sk3, sk4);
    const has4thInInv = cmpMain.prefer4th;
    const use4th = trait4thSkillOverride === '4th' ? true : (trait4thSkillOverride === '3rd' ? false : cmpMain.prefer4th);
    const mainSk = use4th ? sk4 : sk3;

    const hasEx = getEffectiveHas4thEx(elem);
    const debSkForLink = hasEx ? debSkEx : debSk;

    const mightId = elem === 'fire' ? 'might_fire' : (elem === 'light' ? 'might_light' : 'might_dark');
    const brand1Id = elem === 'fire' ? 'brand_fire' : (elem === 'light' ? 'brand_light' : 'brand_dark');
    const brand2Id = elem === 'fire' ? 'brand2_fire' : (elem === 'light' ? 'brand2_light' : 'brand2_dark');
    const mightSkill = elem === 'fire' ? '지옥불베기' : debSkForLink;

    const unlockedSlots = lv >= 80 ? 5 : (lv >= 60 ? 4 : (lv >= 40 ? 3 : (lv >= 20 ? 2 : (lv >= 5 ? 1 : 0))));
    let slots = [], tip = '';

    if (unlockedSlots === 0) {
      tip = '4차 전직 Lv.5 달성 시 1단계 소울 링크 슬롯이 최초로 해금됩니다. Lv.5까지 먼저 육성해 주세요.';
    } else if (lv < 15) {
      if (trait4thMainSkill3Awk) {
        slots = [{ skill: mainSk, linkId: 'goyang1', note: '주스킬 3각↑ · 한계돌파보다 고양 I (4배) 우세!' }];
        tip = 'Lv.5~14 (1슬롯): 주력 스킬이 3각성 이상이면 [한계 돌파]보다 4차 스킬 피해 +300%(4배)인 [고양 I]이 더 강력합니다.';
      } else {
        slots = [{ skill: mainSk, linkId: 'limit_brk', note: '3각 미만 · 돌파 효과 +50%' }];
        tip = 'Lv.5~14 (1슬롯): 주력 스킬이 3각성 미만일 때는 [한계 돌파]를 사용합니다. (3각 달성 시 위 토글을 켜서 [고양 I]으로 변경)';
      }
    } else if (lv < 20) {
      if (trait4thMainSkill3Awk) {
        slots = [{ skill: mainSk, linkId: 'awk_proof', note: '★주스킬 3각↑ · 각성의 증명 (+1,000% · 11배!)' }];
        tip = 'Lv.15~19 (1슬롯): 주력 스킬이 3각성 이상이면 [각성의 증명(+1,000% 곱연산 · 11배)]이 [고양 II(+500% · 6배)]보다 압도적으로 강력합니다!';
      } else {
        slots = [{ skill: mainSk, linkId: 'goyang2', note: '3각 미만 · 고양 II (+500% · 6배)' }];
        tip = 'Lv.15~19 (1슬롯): 주력 스킬이 3각성 미만이면 [각성의 증명]이 발동하지 않으므로 [고양 II(+500% · 6배)]를 장착합니다.';
      }
    } else if (lv < 25) {
      if (trait4thMainSkill3Awk) {
        slots = [
          { skill: mainSk, linkId: 'awk_proof', note: '★메인딜 필수 · 3각 곱연산 (+1,000% · 11배)' },
          { skill: '지옥불베기', linkId: 'goyang2', note: '2슬롯 · 4차 스킬 피해 +500% (6배)' }
        ];
        tip = 'Lv.20~24 (2슬롯): [각성의 증명(+1,000% 곱)]은 링크된 스킬 본인 딜만 올리므로 반드시 메인딜에, 어느 스킬이 발동해도 전체 적용되는 [고양 II(+500%)]는 지옥불베기에 배치합니다! (11×6 = 66배)';
      } else {
        slots = [
          { skill: mainSk, linkId: 'limit_brk', note: '3각 미만 · 주력기 돌파 +50%' },
          { skill: '지옥불베기', linkId: 'goyang2', note: '2슬롯 · 4차 스킬 피해 +500% (6배)' }
        ];
        tip = 'Lv.20~24 (2슬롯 · 3각 미만): 메인딜에 [한계 돌파], 2번 지옥불베기에 [고양 II(+500%)]를 배치합니다.';
      }
    } else if (lv < 35) {
      if (trait4thMainSkill3Awk) {
        slots = [
          { skill: mainSk, linkId: 'awk_proof', note: '★메인딜 필수 · 3각 곱연산 (+1,000% · 11배)' },
          { skill: mightSkill, linkId: mightId, note: '2슬롯 · 주속성 +1,500% 곱연산 (16배)' }
        ];
        tip = `Lv.25~34 (2슬롯): 메인딜에 [각성의 증명(11배)]을 유지하고, 2번 칸의 고양 II(6배)를 상급 속성 맹위 [${getTrait4LinkById(mightId).name}(+1,500% 곱 · 16배)]로 업그레이드합니다! (11×16 = 176배)`;
      } else {
        slots = [
          { skill: mainSk, linkId: 'goyang2', note: '3각 미만 · 4차 스킬 피해 +500% (6배)' },
          { skill: mightSkill, linkId: mightId, note: '2슬롯 · 주속성 +1,500% 곱연산 (16배)' }
        ];
        tip = `Lv.25~34 (2슬롯 · 3각 미만): 메인딜에 [고양 II(6배)], 2번 칸에 주속성 맹위 [${getTrait4LinkById(mightId).name}(16배)]를 연결합니다.`;
      }
    } else if (lv < 40) {
      slots = [
        { skill: mainSk, linkId: 'stack_pow', note: '기운 100스택 +3,000%' },
        { skill: '오버드라이브', linkId: 'awk_amp', note: '옵드 3각×고패 95배↑' }
      ];
      tip = 'Lv.35~39 (2슬롯 핵심 구간): 주력기에 [쌓이는 힘]을 고정하고, 2번 칸은 [오버드라이브 + 각성 증폭]이 3고패 기준 약 95배~1,994배로 [임계점(51배)]을 압도합니다. (※ 단, 옵드 미각성 시 지옥불베기+임계점 사용)';
    } else if (lv < 45) {
      slots = [
        { skill: mainSk, linkId: 'stack_pow', note: '기운 100스택 생성' },
        { skill: '오버드라이브', linkId: 'awk_amp', note: '각성 효과 +400%' },
        { skill: '지옥불베기', linkId: 'critical_pt', note: '기운100 모스피 +5,000%' }
      ];
      tip = 'Lv.40~44 (3슬롯): 3번째 슬롯 해금! [지옥불베기 + 임계점]이 다시 합류해 쌓이는 힘과 시너지를 냅니다.';
    } else if (lv < 50) {
      const subBrandSk = elem === 'fire' ? '그림자 포효' : '지옥불베기';
      const subBrandId = elem === 'fire' ? 'brand_dark' : 'brand_fire';
      slots = [
        { skill: mainSk, linkId: brand1Id, note: '주속성 낙인 +5,000% 곱연산' },
        { skill: '오버드라이브', linkId: 'awk_amp', note: '각성 효과 +400%' },
        { skill: subBrandSk, linkId: subBrandId, note: '2번째 낙인 +5,000% 곱연산!' }
      ];
      tip = `Lv.45~49 (3슬롯 · 2낙인 세팅): [쌓이는 힘(31배)×임계점(51배)=1,581배]을 모두 빼고, 45렙 낙인 2개([${getTrait4LinkById(brand1Id).name}]×[${getTrait4LinkById(subBrandId).name}] = 51×51 = 2,601배 즉발 곱연산!)를 넣는 것이 훨씬 강력합니다!`;
    } else if (lv < 55) {
      slots = [
        { skill: mainSk, linkId: 'fixed_cd', note: '확률형은 쿨100초 무시!' },
        { skill: '오버드라이브', linkId: 'awk_amp', note: '각성 효과 +400%' },
        { skill: debSkForLink, linkId: brand1Id, note: hasEx ? `${debSkEx} 장착 · +5,000% 곱` : '임계점 대체 +5,000%' }
      ];
      tip = 'Lv.50~54 (3슬롯): [일정한 주기(+10,000%)]는 확률형 주스킬에 달면 쿨타임 100초 페널티를 무시합니다! 3번 슬롯에는 주속성 낙인(+5,000%)을 장착합니다.';
    } else if (lv < 60) {
      slots = [
        { skill: mainSk, linkId: 'fixed_cd', note: '주력기 +10,000% 곱연산' },
        { skill: '오버드라이브', linkId: 'awk_amp', note: '각성 효과 +400%' },
        { skill: '지옥불베기', linkId: 'flash_focus', note: '모스피 +15,000% 곱연산' }
      ];
      tip = 'Lv.55~59 (3슬롯): 55렙 [찰나의 집중(+15,000% 곱연산)]이 개방되어 3번 슬롯을 지옥불베기 + 찰나의 집중으로 업그레이드합니다.';
    } else if (lv < 65) {
      slots = [
        { skill: mainSk, linkId: 'fixed_cd', note: '주력기 +10,000% 곱연산' },
        { skill: '오버드라이브', linkId: 'awk_amp', note: '각성 효과 +400%' },
        { skill: '지옥불베기', linkId: 'flash_focus', note: '모스피 +15,000% 곱연산' },
        { skill: debSkForLink, linkId: brand1Id, note: hasEx ? `★${debSkEx} 보유 ➔ 극에 낙인 장착!` : '상태이상 + 모스피 +5,000%' }
      ];
      tip = `Lv.60~64 (4슬롯): 60렙 [연쇄 시전]은 미채용하고, 4번째 슬롯에 ${hasEx ? `[${debSkEx}]` : `[${debSk}]`} + 45렙 낙인을 추가합니다.`;
    } else if (lv < 80) {
      const mainLinkId = 'cycle_shift';
      const mainLinkNote = '★주기 전환 (쿨 1초 · +300,000% 고정! · 3차 속성만 화염)';

      if (lv < 70) {
        slots = [
          { skill: mainSk, linkId: mainLinkId, note: mainLinkNote },
          { skill: '오버드라이브', linkId: 'awk_amp', note: '각성 효과 +400%' },
          { skill: '지옥불베기', linkId: 'flash_focus', note: '모스피 +15,000% 곱연산' },
          { skill: debSkForLink, linkId: brand1Id, note: hasEx ? `★${debSkEx} 보유 ➔ 극에 낙인 장착!` : '모스피 +5,000% 곱연산' }
        ];
        tip = 'Lv.65~69 (4슬롯): 3차 전직 속성만 [화염]으로 설정(Lv.30 속성 변환은 주속성 유지)하면 지옥불베기로 스택이 즉시 차므로, 메인딜은 조건 없이 [주기 전환 (쿨 1초)] 고정입니다!';
      } else if (lv < 75) {
        slots = [
          { skill: mainSk, linkId: mainLinkId, note: mainLinkNote },
          { skill: '오버드라이브', linkId: 'trans_limit', note: '★한계 초월 (돌파+100% · 각성+700%!)' },
          { skill: '지옥불베기', linkId: 'flash_focus', note: '모스피 +15,000% 곱연산' },
          { skill: debSkForLink, linkId: brand1Id, note: hasEx ? `★${debSkEx} 보유 ➔ 극에 낙인 장착!` : '모스피 +5,000% 곱연산' }
        ];
        tip = 'Lv.70~74 (핵심 구간!): 메인딜 [주기 전환 (쿨 1초)] 고정 · 오버드라이브를 [한계 초월]로 넘긴 뒤 종언의 정수를 모아 Lv.80으로 점프하세요!';
      } else {
        slots = [
          { skill: mainSk, linkId: mainLinkId, note: mainLinkNote },
          { skill: '오버드라이브', linkId: 'trans_limit', note: '돌파+100% · 각성+700%' },
          { skill: '지옥불베기', linkId: 'flash_focus', note: '모스피 +15,000% 곱연산' },
          { skill: debSkForLink, linkId: brand2Id, note: hasEx ? `★${debSkEx} · 75렙 상위 낙인!` : '모스피 +2만% + 추가 +8만%' }
        ];
        tip = `Lv.75~79 (4슬롯): 메인딜 [주기 전환 (쿨 1초)] 고정 · 4번 슬롯에 75렙 상위 낙인 [${getTrait4LinkById(brand2Id).name}] 투입! (${hasEx ? `${debSkEx} 보유 중이므로 극에 장착` : `${debSk}에 장착`})`;
      }
    } else if (lv < 85) {
      const mainLink80 = (mage4th80Mode === 'cycle2') ? 'cycle_shift2' : 'fate_shift2';
      const mainNote80 = (mage4th80Mode === 'cycle2')
        ? '옵션 2 · 주기 전환 II (쿨 0.5초 · 운명전환 II와 비석 비교!)'
        : '옵션 1 · 운명 전환 II (확률 20% · 주기전환 II와 비석 비교!)';
      if (elem === 'fire') {
        slots = [
          { skill: mainSk, linkId: mainLink80, note: mainNote80 },
          { skill: '오버드라이브', linkId: 'trans_limit', note: '돌파+100% · 각성+700%' },
          { skill: debSk, linkId: brand2Id, note: '75렙 상위 낙인 (1개만 사용!)' },
          { skill: '지옥불베기', linkId: 'flash_focus', note: '확률형 발동으로 찰나 효율 극대화!' },
          hasEx
            ? { skill: debSkEx, linkId: 'brand_fire', note: '★불벼락(극) 보유 ➔ 포효 대체 + 45렙 작열의 낙인(곱연산)!' }
            : { skill: '그림자 포효', linkId: 'brand_dark', note: '극 미보유 시 45렙 혼돈의 낙인(곱연산)!' }
        ];
        tip = hasEx
          ? 'Lv.80~84 (불속성 · 불벼락(극) 보유): 그림자 포효를 빼고 [불벼락(극) + 45렙 작열의 낙인]을 장착합니다! (75렙 상위 낙인 2개는 합연산이므로 45렙 하위 낙인을 함께 써서 곱연산으로 챙김)'
          : 'Lv.80~84 (불속성 · 극 미보유): [운명 전환 II vs 주기 전환 II]를 비석 비교 후 채택하세요! 추후 [불벼락(극)] 확보 시 포효를 불벼락(극)으로 교체합니다.';
      } else {
        slots = [
          { skill: mainSk, linkId: mainLink80, note: mainNote80 },
          { skill: '오버드라이브', linkId: 'trans_limit', note: '돌파+100% · 각성+700%' },
          { skill: debSkForLink, linkId: brand2Id, note: hasEx ? `★${debSkEx} · 75렙 상위 낙인 (1개만!)` : '주속성 75렙 상위 낙인 (1개만!)' },
          { skill: '지옥불베기', linkId: 'brand_fire', note: '45렙 하위 낙인 (+5,000% 독립 곱연산!)' },
          { skill: '엘리멘탈 차지', linkId: 'flash_focus', note: '5슬롯 모스피 +15,000%' }
        ];
        tip = 'Lv.80~84: 75렙 상위 낙인 1개 + 45렙 하위 낙인(작열의 낙인) 1개로 곱연산을 챙기며, [운명 전환 II vs 주기 전환 II]는 비석에서 더 센 쪽을 채택하세요!';
      }
    } else {
      // ★ Lv.85 최종 종결: 지옥불베기에 [찰나의 집중 II] + 5슬롯에 기존 [찰나의 집중]!
      const mainLink85 = (mage4th80Mode === 'cycle2') ? 'cycle_shift2' : 'fate_shift2';
      const mainNote85 = (mage4th80Mode === 'cycle2')
        ? '주기 전환 II (쿨 0.5초 · 운명전환 II와 비석 비교!)'
        : '운명 전환 II (확률 20% · 주기전환 II와 비석 비교!)';
      const fifthSkill = hasEx ? debSkEx : '환영나비';
      const fifthNote = hasEx
        ? `★기존 찰나의 집중 (+15,000%) · 신스킬 ${debSkEx} 최종 고정!`
        : `★찰나의 집중 (+15,000%) · ${debSkEx} 확보 전까지 환영나비(241배) 채택!`;

      slots = [
        { skill: mainSk, linkId: mainLink85, note: mainNote85 },
        { skill: '오버드라이브', linkId: 'trans_limit', note: '돌파+100% · 각성+700%' },
        { skill: debSk, linkId: brand2Id, note: '주속성 75렙 상위 낙인' },
        { skill: '지옥불베기', linkId: 'flash_focus2', note: '★Lv.85 찰나의 집중 II (+20만% · 전 맵 화상·감전·혼돈!)' },
        { skill: fifthSkill, linkId: 'flash_focus', note: fifthNote }
      ];
      tip = `Lv.85 최종 종결 (5슬롯): 지옥불베기에 [찰나의 집중 II (+20만% · 버프 지속 +50% · 전 맵 3상태이상)]를 장착하고, 5슬롯에 기존 [찰나의 집중 (+15,000%)]을 적용합니다! ${hasEx ? `${debSkEx} 보유 중이므로 5슬롯에 최종 고정됩니다.` : `${debSkEx} 확보 전까지는 환영나비를 사용하세요.`} 메인딜은 [운명 전환 II vs 주기 전환 II]를 비석에서 비교해 채택하세요.`;
    }
    return { unlockedSlots, slots, tip, mainSk, use4th, has4thInInv, sk3, sk4, hasEx, debSkEx, cmpMain };
  }

  let mage4thOptionMode = 'opt1'; // 'opt1': 주기 전환 | 'opt2': 일정한 주기
  function setMage4thOptionMode(mode) {
    mage4thOptionMode = (mode === 'opt2') ? 'opt2' : 'opt1';
    if (document.getElementById('t4_cur_lv_text')) updateTrait4thBoardOnly();
    else renderBuildGuideContent();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  function buildMage4th3rdSyncBannerHtml(lv4) {
    const lv3 = currentTrait3rdLv || 0;
    const is3rd55 = (lv3 >= 55);
    const isFire = (guideElem === 'fire');

    if (lv4 >= 80) {
      const isFate = (mage4th80Mode !== 'cycle2');
      return `<div style="width:100%;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
          <strong style="font-size:13px; color:#fde047;">★ Lv.${lv4} 메인딜 링크 비교 선택 — 유저마다 딜이 다르므로 수련동굴 비석 비교 후 채택하세요!</strong>
          <button type="button" onclick="changeTraitTabStep(3);" style="background:#172554; border:1px solid #38bdf8; color:#bae6fd; font-size:11px; font-weight:800; padding:4px 9px; border-radius:7px; cursor:pointer;">3차 특화 확인 ➔</button>
        </div>
        <div class="mage-opt-choice-grid">
          <button type="button" class="mage-opt-btn is-opt1 ${isFate ? 'is-active' : ''}" onclick="setMage4th80Mode('fate2')">
            <div>
              <div class="mage-opt-head"><span class="mage-opt-title">비교 1 · 운명 전환 II (발동 확률 20% 고정)</span></div>
              <div class="mage-opt-desc" style="margin-top:4px;">확률형 발동 · 공속이 높거나 3차 스택이 잘 쌓이는 세팅에서 고점이 매우 높음 · 3차 <strong>[1-3-3-3-1]</strong></div>
            </div>
            <span class="mage-opt-cta">${isFate ? '✓ 현재 적용 중' : '클릭해서 운명 전환 II 보기 ➔'}</span>
          </button>
          <button type="button" class="mage-opt-btn is-opt2 ${!isFate ? 'is-active' : ''}" onclick="setMage4th80Mode('cycle2')">
            <div>
              <div class="mage-opt-head"><span class="mage-opt-title">비교 2 · 주기 전환 II (쿨타임 0.5초 고정)</span></div>
              <div class="mage-opt-desc" style="margin-top:4px;">0.5초 확정 시전 · 공속·확률 편차 없이 일정한 DPS가 나오며 유저 세팅에 따라 운명 전환 II를 상회할 수 있음</div>
            </div>
            <span class="mage-opt-cta">${!isFate ? '✓ 현재 적용 중' : '클릭해서 주기 전환 II 보기 ➔'}</span>
          </button>
        </div>
        ${lv4 >= 85 ? `<div style="margin-top:7px; font-size:11.5px; color:#6ee7b7; font-weight:800;">• Lv.85 해금: 지옥불베기 [찰나의 집중 II (+20만% · 전 맵 화상·감전·혼돈)] + 5슬롯 [기존 찰나의 집중] 적용 완료!</div>` : ''}
      </div>`;
    }

    const myElemKrPre = guideElem === 'light' ? '번개' : (guideElem === 'dark' ? '어둠' : '화염');
    if (lv4 < 65) {
      return `<div style="flex:1; min-width:220px; font-size:12px; color:#cbd5e1; line-height:1.5;">
        <strong style="color:#7dd3fc;">[슈프림 4차 육성 로드맵]</strong> <strong>Lv.65 [주기 전환 (쿨 1초 고정)]</strong> ➔ <strong>Lv.70 [한계 초월]</strong> ➔ <strong>Lv.80 [운명 전환 II vs 주기 전환 II]</strong> ➔ <strong>Lv.85 [찰나의 집중 II]</strong>!
      </div>
      <span class="cond-chip is-on" style="color:#fde047;">3차 속성 버프: 본인 주속성(${myElemKrPre}) 유지${guideElem !== 'fire' ? ' · Lv.65부터 화염 전환' : ''}</span>`;
    }

    const myElemKr = guideElem === 'light' ? '번개' : (guideElem === 'dark' ? '어둠' : '화염');
    return `<div style="width:100%;">
 ${mage3rdElemSyncAlertMsg ? `<div style="color:#fde047; font-weight:900; font-size:12.5px; margin-bottom:6px; padding:6px 9px; border-radius:8px; background:rgba(245,158,11,0.18); border:1px solid #facc15;">${mage3rdElemSyncAlertMsg}</div>`: ''}
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
        <strong style="font-size:13px; color:#6ee7b7;">★ Lv.${lv4} 메인딜 [주기 전환 (쿨 1초 · +300,000%)] 고정 · 추천 3차 속성 버프: [화염]</strong>
        <button type="button" onclick="mage3rdElemSyncAlertMsg=''; changeTraitTabStep(3);" style="background:linear-gradient(135deg,#ea580c,#b91c1c); border:1.5px solid #fdba74; color:#fff; font-size:11.5px; font-weight:900; padding:5px 10px; border-radius:8px; cursor:pointer;">3차 속성 UI 확인 ➔</button>
      </div>
      <div style="font-size:12px; color:#cbd5e1; line-height:1.55;">
        • 4차 Lv.65 [주기 전환]부터는 <strong>3차 [속성 버프]만 [화염]</strong>으로 설정해야 지옥불베기(화염)로 스택이 빠르게 찹니다! <span style="color:#fde047;">(※ 3차 Lv.30 속성 변환 · Lv.60은 본인 주속성 [${myElemKr}] 그대로 유지)</span>
      </div>
    </div>`;
  }

  function buildTrait4thDynamicHtml() {
    const unlockLvs = [5, 20, 40, 60, 80];

    if (guideJob === 'reaper') {
      const rec = getRecommended4thReaperLinks(currentTrait4thLv, guideElem);
      const slotCardsHtml = [0, 1, 2, 3, 4].map(idx => {
        const reqLv = unlockLvs[idx];
        if (currentTrait4thLv < reqLv) {
          return `<div class="trait4-slot-card is-locked">
            ${getTrait2NodeSvg(true, 1, 0, true)}
            <div style="font-size:12.5px; font-weight:900; color:#f87171;">강타 링크 ${idx + 1}</div>
            <div style="font-size:11px; color:#94a3b8;">4차 Lv.${reqLv} 해금</div>
          </div>`;
        }
        const item = rec.slots[idx];
        if (!item) return '';
        const linkObj = getTrait4ReaperLinkById(item.linkId);
        const tMeta = getTraitTierMeta(linkObj.tier);
        return `<div class="trait4-slot-card t4-card-${linkObj.tier}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <span style="font-size:11px; font-weight:800; color:#fda4af;">링크 슬롯 ${idx + 1}</span>
            <span class="trait-tier-badge ${tMeta.cls}" style="font-size:10px; padding:1px 6px;">${tMeta.kr} · Lv.${linkObj.reqLv}</span>
          </div>
          <div style="display:flex; flex-direction:column; align-items:center; gap:5px; padding:6px 0;">
            <div class="trait4-icon-box t4-box-${linkObj.tier}" style="width:52px; height:52px;">${getTrait4ReaperSvg(linkObj.id)}</div>
            <span style="font-size:12.5px; font-weight:900; color:#fef08a; text-align:center;">${linkObj.name}</span>
          </div>
          <div class="trait4-link-desc"><strong style="color:#ffffff;">${item.note}</strong><br><span style="color:#cbd5e1;">${linkObj.desc}</span></div>
        </div>`;
      }).join('');

      const allLinksHtml = TRAIT_4TH_REAPER_LINKS_DB.map(lk => {
        const tm = getTraitTierMeta(lk.tier);
        const unlocked = currentTrait4thLv >= lk.reqLv;
        return `<div style="background:#0f172a; border:1px solid ${unlocked?'#334155':'#1e293b'}; opacity:${unlocked?1:0.55}; border-radius:9px; padding:9px 11px; display:flex; align-items:center; gap:10px;">
          <div class="trait4-icon-box t4-box-${lk.tier}" style="width:38px; height:38px;">${getTrait4ReaperSvg(lk.id)}</div>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
              <strong style="font-size:12.5px; color:#ffffff;">${lk.name}</strong>
              <span class="trait-tier-badge ${tm.cls}" style="font-size:10px; padding:1px 6px;">${tm.kr} · Lv.${lk.reqLv} 개방</span>
            </div>
            <div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">${lk.desc}</div>
          </div>
        </div>`;
      }).join('');

      return { rec, slotCardsHtml, allLinksHtml, isReaper: true };
    }

    if (guideJob === 'lord') {
      const rec = getRecommended4thLordLinks(currentTrait4thLv, guideElem);
      const slotCardsHtml = [0, 1, 2, 3, 4].map(idx => {
        const reqLv = unlockLvs[idx];
        if (currentTrait4thLv < reqLv) {
          return `<div class="trait4-slot-card is-locked">
            ${getTrait2NodeSvg(true, 1, 0, true)}
            <div style="font-size:12.5px; font-weight:900; color:#f87171;">영웅 슬롯 ${idx + 1}</div>
            <div style="font-size:11px; color:#94a3b8;">4차 Lv.${reqLv} 해금</div>
          </div>`;
        }
        const item = rec.slots[idx];
        if (!item) return '';
        const linkObj = getTrait4LordLinkById(item.linkId);
        const tMeta = getTraitTierMeta(linkObj.tier);
        const hrFile = HERO_ICON_MAP[item.hero];
        const hrImg = hrFile
          ? `<img src="images/${hrFile}.png" alt="${item.hero}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${hrFile}.jpg';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${hrFile}.PNG';}else{this.style.display='none';}">`
          : `<span style="font-size:11px; font-weight:900; color:#e9d5ff;">영웅</span>`;

        return `<div class="trait4-slot-card t4-card-${linkObj.tier}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <span style="font-size:11px; font-weight:800; color:#d8b4fe;">영웅 슬롯 ${idx + 1}</span>
            <span class="trait-tier-badge ${tMeta.cls}" style="font-size:10px; padding:1px 6px;">${tMeta.kr} · Lv.${linkObj.reqLv}</span>
          </div>
          <div class="trait4-link-pair">
            <div style="display:flex; flex-direction:column; align-items:center; gap:3px; min-width:56px;">
              <div class="trait4-icon-box" style="border-color:#c084fc;">${hrImg}</div>
              <span style="font-size:11px; font-weight:800; color:#ffffff; text-align:center; line-height:1.15;">${item.hero}</span>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style="flex-shrink:0; margin-bottom:14px;">
              <path d="M9 12H15M8 8H6C3.8 8 2 9.8 2 12C2 14.2 3.8 16 6 16H8M16 8H18C20.2 8 22 9.8 22 12C22 14.2 20.2 16 18 16H16" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
            <div style="display:flex; flex-direction:column; align-items:center; gap:3px; min-width:56px;">
              <div class="trait4-icon-box t4-box-${linkObj.tier}">${getTrait4LinkSvg(linkObj.id.replace('ld_', ''))}</div>
              <span style="font-size:11px; font-weight:900; color:#fef08a; text-align:center; line-height:1.15;">${linkObj.name}</span>
            </div>
          </div>
          <div class="trait4-link-desc"><strong style="color:#ffffff;">${item.note}</strong><br><span style="color:#cbd5e1;">${linkObj.desc}</span></div>
        </div>`;
      }).join('');

      const allLinksHtml = TRAIT_4TH_LORD_LINKS_DB.map(lk => {
        const tm = getTraitTierMeta(lk.tier);
        const unlocked = currentTrait4thLv >= lk.reqLv;
        return `<div style="background:#0f172a; border:1px solid ${unlocked?'#334155':'#1e293b'}; opacity:${unlocked?1:0.55}; border-radius:9px; padding:9px 11px; display:flex; align-items:center; gap:10px;">
          <div class="trait4-icon-box t4-box-${lk.tier}" style="width:38px; height:38px;">${getTrait4LinkSvg(lk.id.replace('ld_', ''))}</div>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
              <strong style="font-size:12.5px; color:#ffffff;">${lk.name}</strong>
              <span class="trait-tier-badge ${tm.cls}" style="font-size:10px; padding:1px 6px;">${tm.kr} · Lv.${lk.reqLv} 개방</span>
            </div>
            <div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">${lk.desc}</div>
          </div>
        </div>`;
      }).join('');

      return { rec, slotCardsHtml, allLinksHtml, isReaper: false, isLord: true };
    }

    const rec = getRecommended4thLinks(currentTrait4thLv, guideElem);
    const slotCardsHtml = [0, 1, 2, 3, 4].map(idx => {
      const reqLv = unlockLvs[idx];
      if (currentTrait4thLv < reqLv) {
        return `<div class="trait4-slot-card is-locked">
          ${getTrait2NodeSvg(true, 1, 0, true)}
          <div style="font-size:12.5px; font-weight:900; color:#f87171;">스킬 슬롯 ${idx + 1}</div>
          <div style="font-size:11px; color:#94a3b8;">4차 Lv.${reqLv} 해금</div>
        </div>`;
      }
      const item = rec.slots[idx];
      if (!item) return '';
      const linkObj = getTrait4LinkById(item.linkId);
      const tMeta = getTraitTierMeta(linkObj.tier);
      const skFile = SKILL_ICON_MAP[item.skill];
      const skImg = skFile
        ? `<img src="images/${skFile}.png" alt="${item.skill}" onerror="this.onerror=null;this.src='images/${skFile}.PNG';">`
        : `<span style="font-size:11px; font-weight:900; color:#7dd3fc;">스킬</span>`;

      return `<div class="trait4-slot-card t4-card-${linkObj.tier}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <span style="font-size:11px; font-weight:800; color:#fdba74;">스킬 슬롯 ${idx + 1}</span>
          <span class="trait-tier-badge ${tMeta.cls}" style="font-size:10px; padding:1px 6px;">${tMeta.kr} · Lv.${linkObj.reqLv}</span>
        </div>
        <div class="trait4-link-pair">
          <div style="display:flex; flex-direction:column; align-items:center; gap:3px; min-width:56px;">
            <div class="trait4-icon-box" style="border-color:#fb923c;">${skImg}</div>
            <span style="font-size:11px; font-weight:800; color:#ffffff; text-align:center; line-height:1.15;">${item.skill}</span>
          </div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style="flex-shrink:0; margin-bottom:14px;">
            <path d="M9 12H15M8 8H6C3.8 8 2 9.8 2 12C2 14.2 3.8 16 6 16H8M16 8H18C20.2 8 22 9.8 22 12C22 14.2 20.2 16 18 16H16" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
          <div style="display:flex; flex-direction:column; align-items:center; gap:3px; min-width:56px;">
            <div class="trait4-icon-box t4-box-${linkObj.tier}">${getTrait4LinkSvg(linkObj.id)}</div>
            <span style="font-size:11px; font-weight:900; color:#fef08a; text-align:center; line-height:1.15;">${linkObj.name}</span>
          </div>
        </div>
        <div class="trait4-link-desc"><strong style="color:#ffffff;">${item.note}</strong><br><span style="color:#cbd5e1;">${linkObj.desc}</span></div>
      </div>`;
    }).join('');

    const allLinksHtml = TRAIT_4TH_LINKS_DB.map(lk => {
      const tm = getTraitTierMeta(lk.tier);
      const unlocked = currentTrait4thLv >= lk.reqLv;
      return `<div style="background:#0f172a; border:1px solid ${unlocked?'#334155':'#1e293b'}; opacity:${unlocked?1:0.55}; border-radius:9px; padding:9px 11px; display:flex; align-items:center; gap:10px;">
        <div class="trait4-icon-box t4-box-${lk.tier}" style="width:38px; height:38px;">${getTrait4LinkSvg(lk.id)}</div>
        <div style="flex:1; min-width:0;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="font-size:12.5px; color:#ffffff;">${lk.name}</strong>
            <span class="trait-tier-badge ${tm.cls}" style="font-size:10px; padding:1px 6px;">${tm.kr} · Lv.${lk.reqLv} 개방</span>
          </div>
          <div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">${lk.desc}</div>
        </div>
      </div>`;
    }).join('');

    return { rec, slotCardsHtml, allLinksHtml, isReaper: false };
  }

  function getReaper4thSpeedAlertHtml(lv) {
    if (lv >= 75) {
      return `<span class="mini-tag" style="background:#059669; color:#ecfdf5; margin-right:6px;">Lv.75+ 초가속 졸업 · 옵공 복귀!</span>
        <strong style="color:#fde047;">기세 증폭 II + 옵션 공격력 어빌리티 복귀 가이드:</strong>
        Lv.75 이상에서는 <strong>[초가속]보다 [기세 증폭 II]</strong>를 넣고, 공속으로 바꿨던 <strong>대낫 · 오브 · 장식 어빌리티를 다시 [옵션 공격력]으로 복귀</strong>하는 것이 더 강합니다! (Lv.85 <strong>불멸의 일격</strong>으로 영원한 일격 업그레이드 시 3상태 자동 충족 ➔ 루비 재채택!)`;
    }
    return `<span class="mini-tag" style="background:#0891b2; color:#ecfeff; margin-right:6px;">Lv.55~74 초가속 구간</span>
      <strong style="color:#67e8f9;">초가속 세팅 공속 올인 가이드:</strong>
      초가속은 공격속도 100% 초과분 1%당 강타 피해가 <strong style="color:#fde047;">+50% 곱연산</strong>됩니다.
      <strong>Lv.55~74 구간은 대낫 · 오브 · 장식 · 속성 · 어빌리티를 공격속도로 변경</strong>해 주세요! (Lv.75 기세 증폭 II 교체 시 다시 옵공 복귀)`;
  }

  function buildLord4thSyncBannerInnerHtml(lv, rec3rdPreset) {
    const p3Txt = rec3rdPreset === '1333' ? '1-3-3-(주속성)-3 (50스택 고점)' : '3-3-3-(주속성)-3 (20스택 안정)';
    const is70 = (lv >= 70);
    const p2Txt = is70 ? '1번 칸 [5-0-0] 다이어트! (한계초월 난사 연동)' : '1·2·3번 칸 [5-5-3] 고정 (Lv.70 미만)';
    return `<div style="flex:1; min-width:220px; font-size:12.5px; color:#f3e8ff; line-height:1.55;">
 ${lord2ndSyncAlertMsg ? `<div style="color:#fde047; font-weight:900; margin-bottom:2px;">${lord2ndSyncAlertMsg}</div>`: ''}
 ${lord3rdSyncAlertMsg ? `<div style="color:#fde047; font-weight:900; margin-bottom:2px;">${lord3rdSyncAlertMsg}</div>`: ''}
 <div><strong>3차 특화 자동 연동:</strong><strong style="color:#fde047;">[${p3Txt}]</strong></div>
 <div><strong>2차 표식 확률 연동:</strong><strong style="color:${is70 ? '#6ee7b7': '#d8b4fe'};">[${p2Txt}]</strong></div>
    </div>
    <div style="display:flex; gap:6px; flex-wrap:wrap;">
      <button type="button" onclick="lord2ndSyncAlertMsg=''; changeTraitTabStep(2);" style="background:linear-gradient(135deg,#0284c7,#1d4ed8); border:1.5px solid #7dd3fc; color:#fff; font-size:11.5px; font-weight:900; padding:7px 11px; border-radius:8px; cursor:pointer; white-space:nowrap;">2차 특성 확인 ➔</button>
      <button type="button" onclick="lord3rdSyncAlertMsg=''; changeTraitTabStep(3);" style="background:linear-gradient(135deg,#9333ea,#6d28d9); border:1.5px solid #e9d5ff; color:#fff; font-size:11.5px; font-weight:900; padding:7px 11px; border-radius:8px; cursor:pointer; white-space:nowrap;">3차 특화 확인 ➔</button>
    </div>`;
  }

  function updateTrait4thBoardOnly() {
    const lvEl = document.getElementById('t4_cur_lv_text');
    if (!lvEl) { renderBuildGuideContent(); return; }
    const { rec, slotCardsHtml, allLinksHtml, isReaper, isLord } = buildTrait4thDynamicHtml();

    lvEl.innerText = `Lv.${currentTrait4thLv}`;
    const slotChip = document.getElementById('t4_slot_cnt_chip');
    if (slotChip) slotChip.innerText = `해금 슬롯 ${rec.unlockedSlots} / 5칸`;
    const boardTitle = document.getElementById('t4_board_title_text');
    if (boardTitle) {
      boardTitle.innerText = isReaper
        ? `그림리퍼 강타 소울 링크 추천 (Lv.${currentTrait4thLv} · ${rec.isImmortalStrike ? '불멸 등급 강타' : (rec.isEternalStrike ? '영원 등급 강타' : '강타 26단계')})`
        : (isLord
          ? `소울이터 영웅 소울 링크 추천 (Lv.${currentTrait4thLv} · 주력 영웅: ${rec.mainHr})`
          : `소울 링크 추천 배치 (Lv.${currentTrait4thLv} · 주력기: ${rec.mainSk})`);
    }
    const mageSyncEl = document.getElementById('t4_mage_3rd_sync_banner');
    if (mageSyncEl && !isReaper && !isLord) {
      mageSyncEl.innerHTML = buildMage4th3rdSyncBannerHtml(currentTrait4thLv);
    }
    const lordSyncEl = document.getElementById('t4_lord_3rd_sync_banner');
    if (lordSyncEl && isLord) {
      const isChanged = Boolean(lord3rdSyncAlertMsg || lord2ndSyncAlertMsg);
      lordSyncEl.style.borderColor = isChanged ? '#facc15' : '#c084fc';
      lordSyncEl.style.background = isChanged ? 'linear-gradient(135deg, rgba(245,158,11,0.26) 0%, #1c1026 100%)' : 'linear-gradient(135deg, rgba(168,85,247,0.2) 0%, #161026 100%)';
      lordSyncEl.innerHTML = buildLord4thSyncBannerInnerHtml(currentTrait4thLv, rec.rec3rdPreset);
    }
    const rpTargetTxt = document.getElementById('t4_reaper_strike_stage');
    if (rpTargetTxt) rpTargetTxt.innerText = rec.isImmortalStrike ? '불멸 등급 강타 (5,000,000,000% · 4타)' : (rec.isEternalStrike ? '영원 등급 강타 (240,000,000% · 4타)' : '강타 26단계 (고대 대낫 3)');
    const spdAlert = document.getElementById('t4_reaper_speed_alert');
    if (spdAlert) {
      if (isReaper && currentTrait4thLv >= 55) {
        spdAlert.style.display = 'block';
        spdAlert.innerHTML = getReaper4thSpeedAlertHtml(currentTrait4thLv);
      } else {
        spdAlert.style.display = 'none';
      }
    }

    const gridEl = document.getElementById('t4_slot_grid_wrap');
    if (gridEl) gridEl.innerHTML = slotCardsHtml;
    const tipEl = document.getElementById('t4_tip_text_wrap');
    if (tipEl) tipEl.innerHTML = `<span class="mini-tag" style="background:${isReaper ? '#be123c' : (isLord ? '#7e22ce' : '#b45309')}; color:#fef08a; margin-right:6px;">${rec.isEstimated ? '이론 계산' : '핵심 해설'}</span>${rec.tip}`;
    const allEl = document.getElementById('t4_all_links_grid');
    if (allEl) allEl.innerHTML = allLinksHtml;

    document.querySelectorAll('.t4-quick-lv-btn').forEach(btn => {
      const sel = parseInt(btn.getAttribute('data-lv'), 10) === currentTrait4thLv;
      btn.style.borderColor = sel ? '#fbbf24' : '#334155';
      btn.style.background = sel ? '#b45309' : '#0f172a';
      btn.style.color = sel ? '#ffffff' : '#cbd5e1';
    });
  }

  function renderTrait4thSection(stepTabs, jMeta) {
    const clampedLv = Math.min(85, currentTrait4thLv);
    if (currentTrait4thLv > 85) currentTrait4thLv = 85;

    const jobElemSwitchBar = `
      <div class="grid-2" style="gap:10px; margin-bottom:14px;">
        <div style="background:#0b1120; padding:10px 12px; border-radius:11px; border:1px solid #26334a;">
          <label style="color:#94a3b8; font-size:11.5px; margin-bottom:6px;">직업 선택 (택 1)</label>
          <div class="radio-pill-group">
            <div class="radio-pill job-pill-btn job-switch-reaper ${guideJob==='reaper'?'selected':''}" onclick="selectGuideJob('reaper')" style="padding:7px 8px; font-size:12.5px;">
              <img src="images/reaper.png" alt="그림리퍼" onerror="this.style.display='none';"><span>그림리퍼</span>
            </div>
            <div class="radio-pill job-pill-btn job-switch-mage ${guideJob==='mage'?'selected':''}" onclick="selectGuideJob('mage')" style="padding:7px 8px; font-size:12.5px;">
              <img src="images/mystic.png" alt="슈프림" onerror="this.style.display='none';"><span>슈프림</span>
            </div>
            <div class="radio-pill job-pill-btn job-switch-lord ${guideJob==='lord'?'selected':''}" onclick="selectGuideJob('lord')" style="padding:7px 8px; font-size:12.5px;">
              <img src="images/overload.png" alt="소울이터" onerror="this.style.display='none';"><span>소울이터</span>
            </div>
          </div>
        </div>
        <div style="background:#0b1120; padding:10px 12px; border-radius:11px; border:1px solid #26334a;">
          <label style="color:#94a3b8; font-size:11.5px; margin-bottom:6px;">주속성 선택 (택 1)</label>
          <div class="radio-pill-group">
            <div class="radio-pill job-pill-btn elem-switch-fire ${guideElem==='fire'?'selected':''}" onclick="selectGuideElem('fire')" style="padding:7px 8px; font-size:12.5px;">
              <span class="elem-orb orb-fire" style="width:15px; height:15px;"></span><span>화염</span>
            </div>
            <div class="radio-pill job-pill-btn elem-switch-light ${guideElem==='light'?'selected':''}" onclick="selectGuideElem('light')" style="padding:7px 8px; font-size:12.5px;">
              <span class="elem-orb orb-light" style="width:15px; height:15px;"></span><span>번개</span>
            </div>
            <div class="radio-pill job-pill-btn elem-switch-dark ${guideElem==='dark'?'selected':''}" onclick="selectGuideElem('dark')" style="padding:7px 8px; font-size:12.5px;">
              <span class="elem-orb orb-dark" style="width:15px; height:15px;"></span><span>어둠</span>
            </div>
          </div>
        </div>
      </div>`;

    const { rec, slotCardsHtml, allLinksHtml, isReaper, isLord } = buildTrait4thDynamicHtml();
    const quickLvs = [0, 5, 15, 20, 25, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85];
    const quickBtns = quickLvs.map(q => `<button type="button" class="t4-quick-lv-btn" data-lv="${q}" onclick="changeTrait4thLevel(${q})" style="padding:5px 4px; font-size:11.5px; font-weight:800; border-radius:6px; cursor:pointer; border:1.5px solid ${clampedLv===q?'#fbbf24':'#334155'}; background:${clampedLv===q?'#b45309':'#0f172a'}; color:${clampedLv===q?'#fff':'#cbd5e1'};">Lv.${q}</button>`).join('');

    const creditBadge = isReaper
      ? `<span style="display:inline-flex; align-items:center; gap:6px; background:linear-gradient(135deg, rgba(168,85,247,0.24) 0%, rgba(15,23,42,0.95) 100%); border:1.5px solid #c084fc; color:#f3e8ff; padding:3px 10px 3px 5px; border-radius:20px; font-size:11.5px; font-weight:900;">
          <img src="images/oki.png" alt="영웅오키V" style="width:20px; height:20px; border-radius:50%; border:1.5px solid #fde047; object-fit:cover;" onerror="this.style.display='none';">
          <span>데이터 제공: <strong style="color:#fde047;">영웅오키V</strong>님</span>
        </span>`
      : (isLord
        ? `<span style="display:inline-flex; align-items:center; gap:6px; background:linear-gradient(135deg, rgba(168,85,247,0.28) 0%, rgba(15,23,42,0.95) 100%); border:1.5px solid #c084fc; color:#f3e8ff; padding:3px 10px 3px 5px; border-radius:20px; font-size:11.5px; font-weight:900;">
            <img src="images/chunbae.jpg" alt="냐한춘배(둡둡)" style="width:20px; height:20px; border-radius:50%; border:1.5px solid #fde047; object-fit:cover;" onerror="this.style.display='none';">
            <span>데이터 제공: <strong style="color:#fde047;">냐한춘배(둡둡) · lMl얀</strong>님</span>
          </span>`
        : '');

    const rightSwitcher = isReaper
      ? `<span class="cond-chip is-on" style="border-color:#fb7185; color:#fecdd3;">링크 대상 · 강타 1개에 5슬롯 장착</span>`
      : (isLord
        ? `<div style="display:inline-flex; align-items:center; gap:4px; background:#090e1a; padding:3px; border-radius:8px; border:1px solid #334155;">
            <button type="button" onclick="setTrait4thSkillOverride('auto')" class="seg-pill-btn ${trait4thSkillOverride==='auto'?'active':''}" style="padding:4px 8px; font-size:11px;">자동 (${rec.has4thInInv ? rec.hr4 + ' 우세' : rec.hr3 + ' 우세'})</button>
            <button type="button" onclick="setTrait4thSkillOverride('3rd')" class="seg-pill-btn ${trait4thSkillOverride==='3rd'?'active':''}" style="padding:4px 8px; font-size:11px;">${rec.hr3}</button>
            <button type="button" onclick="setTrait4thSkillOverride('4th')" class="seg-pill-btn ${trait4thSkillOverride==='4th'?'active':''}" style="padding:4px 8px; font-size:11px;">${rec.hr4}</button>
          </div>`
        : `<div style="display:inline-flex; align-items:center; gap:4px; background:#090e1a; padding:3px; border-radius:8px; border:1px solid #334155;">
            <button type="button" onclick="setTrait4thSkillOverride('auto')" class="seg-pill-btn ${trait4thSkillOverride==='auto'?'active':''}" style="padding:4px 8px; font-size:11px;">자동 (${rec.has4thInInv ? rec.sk4 + ' 우세' : rec.sk3 + ' 우세'})</button>
            <button type="button" onclick="setTrait4thSkillOverride('3rd')" class="seg-pill-btn ${trait4thSkillOverride==='3rd'?'active':''}" style="padding:4px 8px; font-size:11px;">${rec.sk3}</button>
            <button type="button" onclick="setTrait4thSkillOverride('4th')" class="seg-pill-btn ${trait4thSkillOverride==='4th'?'active':''}" style="padding:4px 8px; font-size:11px;">${rec.sk4}</button>
          </div>`);

    const reaperSpeedAlertHtml = isReaper
      ? `<div id="t4_reaper_speed_alert" class="t4-speed-cyan-alert" style="display:${clampedLv >= 55 ? 'block' : 'none'};">${getReaper4thSpeedAlertHtml(clampedLv)}</div>`
      : '';

    const lord3rdSyncBannerHtml = isLord
      ? `<div id="t4_lord_3rd_sync_banner" style="margin-bottom:14px; padding:11px 14px; border-radius:12px; border:2px solid ${(lord3rdSyncAlertMsg||lord2ndSyncAlertMsg)?'#facc15':'#c084fc'}; background:${(lord3rdSyncAlertMsg||lord2ndSyncAlertMsg)?'linear-gradient(135deg, rgba(245,158,11,0.26) 0%, #1c1026 100%)':'linear-gradient(135deg, rgba(168,85,247,0.2) 0%, #161026 100%)'}; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">${buildLord4thSyncBannerInnerHtml(clampedLv, rec.rec3rdPreset)}</div>`
      : '';

    const mage3AwkToggleHtml = (!isReaper && !isLord)
      ? `<div class="grid-2" style="gap:10px; margin-bottom:12px;">
          <label id="t4_cond_box_3awk" class="cond-toggle-row" style="padding:10px 13px; border-color:${trait4thMainSkill3Awk?'#10b981':'#334155'}; background:${trait4thMainSkill3Awk?'linear-gradient(90deg, rgba(16,185,129,0.16) 0%, #0f172a 100%)':'#0b1120'};">
            <input type="checkbox" class="neon-toggle-input" ${trait4thMainSkill3Awk?'checked':''} onchange="toggleTrait4thMain3Awk(this.checked)">
            <div style="flex:1;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong style="color:#f8fafc; font-size:12.5px;">주력 스킬 (${rec.mainSk}) 3각성↑</strong>
                <span id="t4_cond_badge_3awk" class="grade-badge" style="background:${trait4thMainSkill3Awk?'#059669':'#1e293b'}; color:${trait4thMainSkill3Awk?'#fff':'#94a3b8'};">${trait4thMainSkill3Awk?'ON · 각성의 증명':'OFF · 한계돌파/고양II'}</span>
              </div>
              <div style="font-size:11px; color:#94a3b8; margin-top:2px;">Lv.5~34 추천 분기 기준</div>
            </div>
            <div class="neon-toggle-right"><span class="neon-toggle-track"><span class="neon-toggle-thumb"></span></span></div>
          </label>
          <div style="background:${rec.hasEx?'linear-gradient(90deg, rgba(168,85,247,0.18) 0%, #0f172a 100%)':'#0b1120'}; border:1.5px solid ${rec.hasEx?'#c084fc':'#334155'}; border-radius:11px; padding:10px 13px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <div>
              <strong style="color:#f8fafc; font-size:12.5px;">신스킬 [${rec.debSkEx}] 보유 여부</strong>
              <div style="font-size:11px; color:#94a3b8; margin-top:2px;">스킬 인벤토리 자동 연동 · 보유 시 포효/불벼락류 대체</div>
            </div>
            <div style="display:inline-flex; gap:3px; background:#090e1a; padding:3px; border-radius:8px; border:1px solid #334155;">
              <button type="button" onclick="setTrait4thExSkillMode('auto')" class="seg-pill-btn ${trait4thExSkillMode==='auto'?'active':''}" style="padding:4px 7px; font-size:11px;">자동(${has4thExSkillAuto(guideElem)?'보유':'미보유'})</button>
              <button type="button" onclick="setTrait4thExSkillMode('on')" class="seg-pill-btn ${trait4thExSkillMode==='on'?'active':''}" style="padding:4px 7px; font-size:11px;">보유 ON</button>
              <button type="button" onclick="setTrait4thExSkillMode('off')" class="seg-pill-btn ${trait4thExSkillMode==='off'?'active':''}" style="padding:4px 7px; font-size:11px;">미보유</button>
            </div>
          </div>
        </div>
        <div style="background:rgba(56,189,248,0.10); border:1px solid rgba(56,189,248,0.4); border-left:4px solid #38bdf8; border-radius:10px; padding:10px 13px; margin-bottom:14px; font-size:12px; color:#e2e8f0; line-height:1.6;">
          <div>• <strong style="color:#7dd3fc;">[링크 스킬 배치 안내]</strong> 아크메이지는 <strong>1번 메인딜(${rec.mainSk})</strong>과 <strong>2번 오버드라이브</strong>를 제외한 나머지 슬롯은 어차피 링크 버프 효과만 받는 용도이므로, 낙인 속성 조건만 맞으면 어떤 장착 스킬에 연결해도 무방합니다.</div>
          <div>• <strong style="color:#fde047;">[75렙 낙인 + 45렙 낙인을 같이 쓰는 이유]</strong> 75렙 상위 낙인(열상·과부하·공포의 낙인)을 2개 장착하면 기본 모스피(+20,000%)가 <strong>합연산</strong>으로 들어가 효율이 떨어지므로, 75렙 상위 낙인은 1개만 쓰고 <strong>45렙 하위 낙인(+5,000%)을 함께 껴서 독립 곱연산</strong>으로 챙기는 것이 훨씬 강합니다!</div>
        </div>`
      : '';

    const reaperTargetBarHtml = isReaper
      ? `<div class="trait4-reaper-target-bar">
          <div style="display:flex; align-items:center; gap:10px;">
            <div class="trait4-icon-box" style="width:42px; height:42px; border-color:#38bdf8; background:radial-gradient(circle, rgba(56,189,248,0.35), #082f49);">${getTrait4ReaperSvg('rp_eternal_hit')}</div>
            <div>
              <div style="font-size:11px; color:#94a3b8; font-weight:700;">링크 대상 (강타 전용)</div>
              <strong id="t4_reaper_strike_stage" style="font-size:13.5px; color:#7dd3fc;">${rec.isImmortalStrike ? '불멸 등급 강타 (5,000,000,000% · 4타)' : (rec.isEternalStrike ? '영원 등급 강타 (240,000,000% · 4타)' : '강타 26단계 (고대 대낫 3)')}</strong>
            </div>
          </div>
          <span style="font-size:11.5px; color:#fde68a; font-weight:800;">아래 해금된 슬롯에 링크를 순서대로 장착하세요</span>
        </div>`
      : '';

    const dbCount = isReaper ? TRAIT_4TH_REAPER_LINKS_DB.length : (isLord ? TRAIT_4TH_LORD_LINKS_DB.length : TRAIT_4TH_LINKS_DB.length);
    const boardStyleExtra = isLord ? 'background:radial-gradient(circle at 20% 20%, #2e1065 0%, #140826 70%, #090612 100%); border-color:#a855f7;' : '';
    const lock4 = getTraitLockInfo(4);

    return `${stepTabs}${buildTraitJobLockBannerHtml(4)}<div class="${lock4.isVeiled ? 'v17-job-locked-veil' : ''}"><div class="stage-build-card" style="border-left-color:${isReaper ? '#f43f5e' : (isLord ? '#a855f7' : '#facc15')};">
      <div class="stage-build-header">
        <span class="stage-build-title">4차 전직 (${jMeta.c4}) 소울 링크 레벨별 자동 추천</span>
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
          ${creditBadge}
          <span class="grade-badge ${isReaper ? 'grade-mythic' : (isLord ? 'grade-unique' : 'grade-legend')}">Lv.0 ~ Lv.85 (최대 5슬롯)</span>
        </div>
      </div>

      ${jobElemSwitchBar}

      <div style="background:#131d33; padding:14px 16px; border-radius:12px; border:1.5px solid #334155; margin-bottom:14px;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:8px;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="color:#fde047; font-size:14px; font-weight:900; white-space:nowrap;">4차 레벨</span>
            <div style="display:inline-flex; align-items:center; gap:6px; background:#090e1a; border:1.5px solid #475569; border-radius:10px; padding:3px 6px; flex-shrink:0;">
              <button type="button" onclick="stepTrait4thLevel(-1)" style="min-width:36px; height:30px; background:#1e293b; border:1px solid #64748b; color:#fff; border-radius:7px; font-size:13px; font-weight:900; cursor:pointer;">-1</button>
              <span id="t4_cur_lv_text" style="color:#38bdf8; font-size:17px; font-weight:900; min-width:64px; text-align:center; font-variant-numeric:tabular-nums; white-space:nowrap;">Lv.${clampedLv}</span>
              <button type="button" onclick="stepTrait4thLevel(1)" style="min-width:36px; height:30px; background:#1e293b; border:1px solid #64748b; color:#fff; border-radius:7px; font-size:13px; font-weight:900; cursor:pointer;">+1</button>
            </div>
            <span id="t4_slot_cnt_chip" class="cond-chip is-on" style="color:#fde047;">해금 슬롯 ${rec.unlockedSlots} / 5칸</span>
          </div>
          ${rightSwitcher}
        </div>

        <input type="range" id="trait4_lv_slider" class="trait2-range-slider" min="0" max="85" value="${clampedLv}" oninput="changeTrait4thLevel(this.value);">
        <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(54px, 1fr)); gap:5px;">${quickBtns}</div>
      </div>

      ${reaperSpeedAlertHtml}
      ${lord3rdSyncBannerHtml}
      ${(!isReaper && !isLord) ? `<div id="t4_mage_3rd_sync_banner" style="margin-bottom:14px; padding:11px 14px; border-radius:12px; border:1.5px solid #38bdf8; background:linear-gradient(135deg, rgba(14,165,233,0.16) 0%, #0f172a 100%); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">${buildMage4th3rdSyncBannerHtml(clampedLv)}</div>` : ''}
      ${mage3AwkToggleHtml}

      <div class="trait4-link-board ${isReaper ? 'reaper-theme' : ''}" style="${boardStyleExtra}">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid ${isReaper ? 'rgba(244,63,94,0.35)' : (isLord ? 'rgba(168,85,247,0.4)' : 'rgba(217,119,6,0.35)')};">
          <strong id="t4_board_title_text" style="font-size:14.5px; color:#fef08a;">${isReaper ? `그림리퍼 강타 소울 링크 추천 (Lv.${clampedLv} · ${rec.isImmortalStrike ? '불멸 등급 강타' : (rec.isEternalStrike ? '영원 등급 강타' : '강타 26단계')})` : (isLord ? `소울이터 영웅 소울 링크 추천 (Lv.${clampedLv} · 주력 영웅: ${rec.mainHr})` : `소울 링크 추천 배치 (Lv.${clampedLv} · 주력기: ${rec.mainSk})`)}</strong>
          <span style="font-size:11px; color:#fdba74;">해금 구간: Lv.5 / Lv.20 / Lv.40 / Lv.60 / Lv.80</span>
        </div>
        ${reaperTargetBarHtml}
        <div class="trait4-slot-grid" id="t4_slot_grid_wrap">${slotCardsHtml}</div>
        <div class="build-tip-box" id="t4_tip_text_wrap" style="margin-top:12px; border-color:${isReaper ? '#be123c' : (isLord ? '#9333ea' : '#92400e')}; background:rgba(15,23,42,0.88);">
          <span class="mini-tag" style="background:${isReaper ? '#be123c' : (isLord ? '#7e22ce' : '#b45309')}; color:#fef08a; margin-right:6px;">${rec.isEstimated ? '이론 계산' : '핵심 해설'}</span>${rec.tip}
        </div>
      </div>

      <div class="accordion-item" id="acc_all_4th_links" style="margin-top:14px;">
        <div class="accordion-header" onclick="toggleNewbieAccordion('acc_all_4th_links')">
          <div class="accordion-left"><span class="accordion-toggle-icon">▶</span><span class="accordion-title-text" style="font-size:13.5px;">[${jMeta.c4}] 4차 소울 링크 전체 효과 도감 펼치기 (Lv.0 ~ Lv.85)</span></div>
          <span class="accordion-count-badge">${dbCount}종</span>
        </div>
        <div class="accordion-content"><div class="grid-2" id="t4_all_links_grid" style="gap:8px;">${allLinksHtml}</div></div>
      </div>
    </div></div>`;
  }

  function renderTraitGuideFull(container) {
    const jMeta = JOB_NAMES_FULL[guideJob];
    const mkLockMini = (s) => {
      const li = getTraitLockInfo(s);
      return li.isLocked ? `<span class="mini-tag" style="background:#7f1d1d; color:#fecdd3; font-size:9.5px; padding:1px 5px; margin-left:3px;">${shkIco('lock','is-muted')}1차 ${li.reqLv}</span>` : '';
    };
    const stepTabs = `<div style="background:#131d33; border:1.5px solid #475569; border-radius:14px; padding:10px 12px; margin-bottom:16px;">
      <div class="radio-pill-group">
        ${[
          { s:1, label:`1차 특성 (${jMeta.c1})` },
          { s:2, label:`2차 특성 (${jMeta.c2})` },
          { s:3, label:`3차 특화 (${jMeta.c3})` },
          { s:4, label:`4차 링크 (${jMeta.c4})` }
        ].map(it => `<div class="radio-pill tier-step-${it.s} ${currentTraitTabStep===it.s?'selected':''}" onclick="changeTraitTabStep(${it.s})" style="display:flex; align-items:center; justify-content:center; gap:7px; padding:10px 8px; font-size:13px; font-weight:800;">${UI_SVG.roman(it.s, 22)}<span>${it.label}</span>${mkLockMini(it.s)}</div>`).join('')}
      </div>
    </div>`;

    if (currentTraitTabStep === 0) {
      container.innerHTML = `<div class="grid-2" style="gap:12px;">
        <div class="hub-card" onclick="changeTraitTabStep(1)" style="border:2px solid #34d399; background:linear-gradient(145deg, rgba(16,185,129,0.2) 0%, #16223b 100%);"><div class="hub-card-left"><div class="hub-card-icon" style="border-color:#6ee7b7;">${UI_SVG.roman(1, 30)}</div><div><span class="hub-card-title">1차 전직 특성 자동 추천</span><span class="hub-card-desc">Lv.1 ~ Lv.150 · 18등급 최적 5슬롯</span></div></div><div class="hub-card-arrow">➔</div></div>
        <div class="hub-card" onclick="changeTraitTabStep(2)" style="border:2px solid #c084fc; background:linear-gradient(145deg, rgba(168,85,247,0.22) 0%, #16223b 100%);"><div class="hub-card-left"><div class="hub-card-icon" style="border-color:#d8b4fe;">${UI_SVG.roman(2, 30)}</div><div><span class="hub-card-title">2차 전직 특성 (표식 · 크리티컬) ${mkLockMini(2)}</span><span class="hub-card-desc">Lv.1 ~ Lv.180 · Global DP</span></div></div><div class="hub-card-arrow">➔</div></div>
        <div class="hub-card" onclick="changeTraitTabStep(3)" style="border:2px solid #fb7185; background:linear-gradient(145deg, rgba(244,63,94,0.22) 0%, #16223b 100%);"><div class="hub-card-left"><div class="hub-card-icon" style="border-color:#fda4af;">${UI_SVG.roman(3, 30)}</div><div><span class="hub-card-title">3차 전직 특화 트리 추천표 ${mkLockMini(3)}</span><span class="hub-card-desc">Lv.0 ~ Lv.60 · 직업/속성/콘텐츠별 특화</span></div></div><div class="hub-card-arrow">➔</div></div>
        <div class="hub-card" onclick="changeTraitTabStep(4)" style="border:2px solid #fbbf24; background:linear-gradient(145deg, rgba(245,158,11,0.22) 0%, #16223b 100%);"><div class="hub-card-left"><div class="hub-card-icon" style="border-color:#fde047;">${UI_SVG.roman(4, 30)}</div><div><span class="hub-card-title">4차 전직 소울 링크 도우미 ${mkLockMini(4)}</span><span class="hub-card-desc">Lv.0 ~ Lv.85 · 슈프림 · 그림리퍼 · 소울이터 전원 오픈!</span></div></div><div class="hub-card-arrow">➔</div></div>
      </div>`;
      return;
    }

    if (currentTraitTabStep === 4) {
      container.innerHTML = renderTrait4thSection(stepTabs, jMeta);
      return;
    }

    if (currentTraitTabStep === 2) {
      const isReaper = (guideJob === 'reaper');
      const isLord = (guideJob === 'lord');
      const jobPrefix = isReaper ? '리퍼' : (guideJob === 'mage' ? '미스틱' : '팬텀');
      if (guideJob === 'mage' && currentTrait2ndLv >= 90 && !trait2Job1Lv80 && !trait2Lv80ManualOff) {
        trait2Job1Lv80 = true;
        showTrait2AutoToast('2차 Lv.90 이상 감지! [1차 Lv.80+ 표식확률 3/5 다이어트] 옵션이 자동 활성화되었습니다.');
      }
      const quickBtns = [10,20,30,35,40,45,50,60,70,80,90,100,111,120,130,140,150,160,170,180].map(q => `<button type="button" class="t2-quick-lv-btn" data-lv="${q}" onclick="changeTrait2ndLevel(${q})" style="padding:5px 4px; font-size:11.5px; font-weight:800; border-radius:6px; cursor:pointer; border:1.5px solid #334155; background:#0f172a; color:#cbd5e1;">Lv.${q}</button>`).join('');

      const t2BorderCol = isReaper ? '#fb7185' : (isLord ? '#c084fc' : '#38bdf8');
      const isLord4th70UI = isLord && (currentTrait4thLv >= 70);
      const t2StatusTxt = isReaper
        ? '리퍼 전용 트리 (표식확률 1·2번 칸 [5-5] 40% 고정)'
        : (isLord
          ? (isLord4th70UI ? `팬텀 4차 Lv.${currentTrait4thLv} 연동 (한계초월 ➔ 표식확률 1번 칸 [5-0-0] 다이어트!)` : '팬텀 전용 트리 (4차 Lv.70 전: 표식확률 [5-5-3] 49% 고정)')
          : '미스틱 전용 트리 (1차 Lv.80+ 달성 시 표식확률 [3-0] 19% 다이어트)');

      const t2JobSwitchHtml = `
        <div style="background:#0b1120; padding:10px 12px; border-radius:11px; border:1.5px solid ${t2BorderCol}; margin-bottom:12px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:7px;">
            <label style="margin:0; color:#e2e8f0; font-size:12px; font-weight:800;">내 직업 선택 (사신 [5-5] · 아크메이지 [3-0] · 다크로드 [5-5-3] 직업별 표식 확률 분리 최적화!)</label>
            <span style="font-size:11px; color:${t2BorderCol}; font-weight:800;">${t2StatusTxt}</span>
          </div>
          <div class="radio-pill-group">
            <div class="radio-pill job-pill-btn job-switch-reaper ${guideJob==='reaper'?'selected':''}" onclick="selectGuideJob('reaper')" style="padding:8px 10px; font-size:13px;">
              <img src="images/reaper.png" alt="사신" onerror="this.style.display='none';"><span>사신 (리퍼 · 5-5 고정)</span>
            </div>
            <div class="radio-pill job-pill-btn job-switch-mage ${guideJob==='mage'?'selected':''}" onclick="selectGuideJob('mage')" style="padding:8px 10px; font-size:13px;">
              <img src="images/mystic.png" alt="아크메이지" onerror="this.style.display='none';"><span>아크메이지 (미스틱 · 3-0)</span>
            </div>
            <div class="radio-pill job-pill-btn job-switch-lord ${guideJob==='lord'?'selected':''}" onclick="selectGuideJob('lord')" style="padding:8px 10px; font-size:13px;">
              <img src="images/overload.png" alt="오버로드" onerror="this.style.display='none';"><span>다크로드 (팬텀 · 5-5-3 고정)</span>
            </div>
          </div>
        </div>`;

      const rightCondBoxHtml = isReaper
        ? `<div style="background:linear-gradient(90deg, rgba(225,29,72,0.22) 0%, #0f172a 100%); border:1.5px solid #fb7185; border-radius:10px; padding:10px 13px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong style="color:#fecdd3; font-size:13px;">사신 전용 표식 확률 고정</strong>
                <span class="grade-badge grade-mythic">1·2번 칸 [5 / 5] 고정</span>
              </div>
              <div style="font-size:11px; color:#e2e8f0; margin-top:2px;">사신은 리퍼 표식이 늦게 차므로 1줄 2번째 칸까지 총 10렙(40%)을 고정 투자합니다.</div>
            </div>
          </div>`
        : (isLord
          ? `<div style="background:linear-gradient(90deg, rgba(168,85,247,0.24) 0%, #0f172a 100%); border:1.5px solid #c084fc; border-radius:10px; padding:10px 13px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <div>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <strong style="color:#f3e8ff; font-size:13px;">${isLord4th70UI ? '다크로드 4차 Lv.70+ 한계초월 연동' : '다크로드 전용 표식 확률 [5-5-3] 고정'}</strong>
                  <span class="grade-badge grade-unique">${isLord4th70UI ? '1번 칸 [5 / 0 / 0] 다이어트!' : '1·2·3번 칸 [5 / 5 / 3] 고정'}</span>
                </div>
                <div style="font-size:11px; color:#e2e8f0; margin-top:2px;">${isLord4th70UI ? '4차 Lv.70+ [한계 초월] 적용으로 스택이 10초 안에 차므로 <strong>첫 칸 5/5만 투자</strong>하고 남는 TP를 전부 2줄 피해량에 올인합니다!' : '4차 Lv.70 미만 구간은 스택이 느리므로 표식 확률을 <strong>5 / 5 / 3 (총 49%)</strong>으로 고정합니다. (4차 Lv.70 달성 시 자동 5/0/0 전환)'}</div>
              </div>
            </div>`
          : `<label id="t2_cond_box_lv80" class="cond-toggle-row" style="padding:10px 13px; border-color:${trait2Job1Lv80?'#38bdf8':'#334155'}; background:${trait2Job1Lv80?'linear-gradient(90deg, rgba(56,189,248,0.16) 0%, #0f172a 100%)':'#0b1120'};">
              <input type="checkbox" id="t2_chk_job1_lv80" class="neon-toggle-input" ${trait2Job1Lv80?'checked':''} onchange="toggleTrait2Job1Lv80(this.checked)">
              <div style="flex:1;">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <strong style="color:#f8fafc; font-size:13px;">1차 Lv.80+ 버프 달성</strong>
                  <span id="t2_cond_badge_lv80" class="grade-badge" style="background:${trait2Job1Lv80?'#0284c7':'#1e293b'}; color:${trait2Job1Lv80?'#fff':'#94a3b8'};">${trait2Job1Lv80?'ON · 표식확률 3/5':'OFF'}</span>
                </div>
                <div style="font-size:11px; color:#94a3b8; margin-top:2px;">표식 초고속 충전 ➔ 확률 3/5만 찍고 크피 올인 (2차 Lv.90 자동 ON)</div>
              </div>
              <div class="neon-toggle-right"><span class="neon-toggle-track"><span class="neon-toggle-thumb"></span></span></div>
            </label>`);

      const lock2 = getTraitLockInfo(2);
      container.innerHTML = `${stepTabs}${buildTraitJobLockBannerHtml(2)}<div class="${lock2.isVeiled ? 'v17-job-locked-veil' : ''}"><div class="stage-build-card" style="border-left-color:${isReaper?'#f43f5e':'#eab308'};">
        <div class="stage-build-header"><span class="stage-build-title">2차 전직 특성 (${jobPrefix} 표식 · ${jobPrefix} 크리티컬 트리)</span><span class="grade-badge ${isReaper?'grade-mythic':'grade-legend'}">Lv.1 ~ Lv.180 (Global DP)</span></div>

        ${t2JobSwitchHtml}

        <div class="grid-2" style="gap:10px; margin-bottom:14px;">
          <label id="t2_cond_box_seal" class="cond-toggle-row" style="padding:10px 13px; border-color:${trait2SealAwk65?'#10b981':'#334155'}; background:${trait2SealAwk65?'linear-gradient(90deg, rgba(16,185,129,0.16) 0%, #0f172a 100%)':'#0b1120'};">
            <input type="checkbox" class="neon-toggle-input" ${trait2SealAwk65?'checked':''} onchange="toggleTrait2SealAwk(this.checked)">
            <div style="flex:1;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong style="color:#f8fafc; font-size:13px;">1차 Lv.65 [각성기 봉인]</strong>
                <span id="t2_cond_badge_seal" class="grade-badge" style="background:${trait2SealAwk65?'#059669':'#1e293b'}; color:${trait2SealAwk65?'#fff':'#94a3b8'};">${trait2SealAwk65?'ON · 5P 절약':'OFF'}</span>
              </div>
              <div style="font-size:11px; color:#94a3b8; margin-top:2px;">크리 4줄 1번 칸(5P) 제외 후 딜 노드 투자</div>
            </div>
            <div class="neon-toggle-right"><span class="neon-toggle-track"><span class="neon-toggle-thumb"></span></span></div>
          </label>
          ${rightCondBoxHtml}
        </div>

        <div style="background:#131d33; padding:14px 16px; border-radius:12px; border:1.5px solid #334155; margin-bottom:16px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:8px;">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <span style="color:#fde047; font-size:14px; font-weight:900; white-space:nowrap;">2차 레벨</span>
              <div style="display:inline-flex; align-items:center; gap:6px; background:#090e1a; border:1.5px solid #475569; border-radius:10px; padding:3px 6px; flex-shrink:0;">
                <button type="button" onclick="stepTrait2ndLevel(-1)" style="min-width:36px; height:30px; background:#1e293b; border:1px solid #64748b; color:#fff; border-radius:7px; font-size:13px; font-weight:900; cursor:pointer;">-1</button>
                <span id="t2_cur_lv_text" style="color:#38bdf8; font-size:17px; font-weight:900; min-width:66px; text-align:center; font-variant-numeric:tabular-nums; white-space:nowrap;">Lv.${currentTrait2ndLv}</span>
                <button type="button" onclick="stepTrait2ndLevel(1)" style="min-width:36px; height:30px; background:#1e293b; border:1px solid #64748b; color:#fff; border-radius:7px; font-size:13px; font-weight:900; cursor:pointer;">+1</button>
              </div>
              <span id="t2_per_lv_tp" class="cond-chip is-on" style="color:#6ee7b7; border-color:rgba(16,185,129,0.4);"></span>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; font-size:12px; font-weight:800;">
              <span style="background:#0f172a; padding:4px 10px; border-radius:7px; border:1px solid #475569;">총 TP <strong id="t2_total_tp" style="color:#fde047;">0P</strong></span>
              <span style="background:#0f172a; padding:4px 10px; border-radius:7px; border:1px solid #475569; color:#34d399;">사용 <strong id="t2_used_tp">0P</strong> <small style="color:#cbd5e1;">(잔여 <strong id="t2_rem_tp" style="color:#fff;">0P</strong>)</small></span>
            </div>
          </div>
          <input type="range" id="trait2_lv_slider" class="trait2-range-slider" min="1" max="180" value="${currentTrait2ndLv}" oninput="changeTrait2ndLevel(this.value);">
          <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(54px, 1fr)); gap:5px;">${quickBtns}</div>
          <div id="t2_mult_summary_bar" style="margin-top:12px; padding-top:10px; border-top:1px dashed #334155; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:6px; font-size:12px;"></div>
        </div>

        <div id="t2_lv120_warning_banner" style="display:${currentTrait2ndLv>=120?'block':'none'}; background:rgba(239,68,68,0.14); border:1.5px solid #ef4444; border-radius:10px; padding:10px 14px; margin-bottom:14px; font-size:12px; color:#e2e8f0;">
          <span class="mini-tag" style="background:#dc2626; color:#fff; margin-right:6px;">안내</span><strong style="color:#fca5a5;">Lv.120+ 실측 Global DP:</strong> 탑팀x라온님 제공 실측치 기반 전역 최적화입니다. 변경 전 기존 세팅을 스크린샷 백업 후 수련동굴 비석으로 비교해 보세요.
        </div>

        <div id="t2_board_main_wrap" class="trait2-ingame-board ${isReaper?'reaper-theme':''}">
          <div class="trait2-top-bar">
            <div style="display:flex; gap:8px; width:100%; max-width:360px;">
              <button type="button" id="t2_btn_mark" class="trait2-subtab-btn" onclick="switchTrait2ndSubTab('mark')">${jobPrefix} 표식 트리</button>
              <button type="button" id="t2_btn_crit" class="trait2-subtab-btn" onclick="switchTrait2ndSubTab('crit')">${jobPrefix} 크리티컬 트리</button>
            </div>
            <span style="font-size:11.5px; color:${isReaper?'#fecdd3':'#fde047'}; font-weight:700;">노드 클릭 시 하단/상단에 상세 수치 표시</span>
          </div>
          <div class="trait2-tree-scroll" id="t2_tree_rows_container"></div>
        </div>
      </div></div>`;
      updateTrait2ndBoardOnly();
      return;
    }
    

    if (currentTraitTabStep === 3) {
      const lv3Btns = [{lv:0,l:"Lv.0"},{lv:10,l:"Lv.10"},{lv:15,l:"Lv.15"},{lv:20,l:"Lv.20"},{lv:30,l:"Lv.30"},{lv:40,l:"Lv.40"},{lv:50,l:"Lv.50"},{lv:55,l:"Lv.55 (+3스택)"},{lv:60,l:"Lv.60"}].map(it => `<button type="button" onclick="changeTrait3rdLevel(${it.lv})" style="padding:8px 5px; font-size:11.5px; font-weight:800; border-radius:8px; cursor:pointer; border:1.5px solid ${currentTrait3rdLv===it.lv?'#f43f5e':'#334155'}; background:${currentTrait3rdLv===it.lv?'#e11d48':'#0f172a'}; color:#fff;">${it.l}</button>`).join('');
      const u10 = currentTrait3rdLv >= 10, u20 = currentTrait3rdLv >= 20, u30 = currentTrait3rdLv >= 30, u40 = currentTrait3rdLv >= 40, u50 = currentTrait3rdLv >= 50, u55 = currentTrait3rdLv >= 55, u60 = currentTrait3rdLv >= 60;
      const lord4thPreset = getLord3rdSpecPresetBy4thLv(currentTrait4thLv);
      const isLord1333 = (guideJob === 'lord' && lord4thPreset === '1333');
      // 아크메이지(슈프림): 3차 속성 자체를 [화염]으로 설정해 지옥불베기로 스택 수급 -> 전 속성 1-3-3-(주속성)-3-1 고정!
      const isMageNeed2333 = false;
      const isMage1333 = (guideJob === 'mage' && currentTrait3rdLv >= 15);

      const lordModeHtml = guideJob === 'lord'
        ? `<div style="background:linear-gradient(135deg, ${isLord1333 ? 'rgba(245,158,11,0.22)' : 'rgba(168,85,247,0.22)'} 0%, #161026 100%); border:2px solid ${isLord1333 ? '#facc15' : '#c084fc'}; border-radius:14px; padding:12px 15px; margin-bottom:14px; font-size:12.5px; color:#f3e8ff; line-height:1.6;">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
 <strong style="font-size:13.5px; color:#fde047;">[4차 소울이터 Lv.${currentTrait4thLv} 자동 연동] 현재 추천: ${isLord1333 ? '1 - 3 - 3 - (주속성) - 3 (각성증폭 고점!)': '3 - 3 - 3 - (주속성) - 3 (스택 안정 국룰!)'}</strong>
              <button type="button" onclick="changeTraitTabStep(4)" style="background:#4c1d95; border:1px solid #d8b4fe; color:#fff; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:7px; cursor:pointer;">4차 링크에서 레벨 조정 ➔</button>
            </div>
            • <strong>자동 전환 기준:</strong> 4차 Lv.45~80 (Lv.65 주기전환 · Lv.70+ 신영웅 한계초월 난사) 및 Lv.35~39는 <strong style="color:#fde047;">1-3-3-(주속성)-3 (50스택 고점 운영)</strong>, Lv.0~34 · Lv.40~44만 <strong style="color:#d8b4fe;">3-3-3-3</strong>으로 자동 연동됩니다! (실측: lMl얀님)
          </div>`
        : '';

      // ★ 인게임 3차 [속성 버프] 추천 UI 카드 (4차 Lv.65 미만: 본인 주속성 유지 / 아크메이지 4차 Lv.65↑: 화염 추천!)
      const rec3Elem = getRecommended3rdBuffElem();
      const isMageFireSwitch = (guideJob === 'mage' && currentTrait4thLv >= 65 && guideElem !== 'fire');
      if (guideElem === 'fire') mage3rdElemSyncAlertMsg = '';
      const elemMeta3 = {
        fire:  { kr:'화염' },
        light: { kr:'번개' },
        dark:  { kr:'어둠' }
      };
      const em = elemMeta3[rec3Elem] || elemMeta3.fire;
      const myEmKr = (elemMeta3[guideElem] || elemMeta3.fire).kr;
      const triggerSkillWord = guideJob === 'reaper' ? '강타' : (guideJob === 'lord' ? '영웅 스킬' : '스킬');

      const rec3ElemCardHtml = `
        <div class="t3-elem-buff-card ${isMageFireSwitch ? 'is-switch-fire' : ''}">
          <div class="t3-elem-buff-head">
            <strong class="t3-elem-buff-title">속성 버프 추천 (인게임 3차 상단 UI)</strong>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span class="t3-elem-status-pill ${isMageFireSwitch ? 'is-fire-alert' : ''}">
                ${guideJob === 'mage'
                  ? (currentTrait4thLv >= 65 ? `4차 Lv.${currentTrait4thLv} (65+ 화염 전환!)` : `4차 Lv.${currentTrait4thLv} (65 미만 · 주속성 유지)`)
                  : `내 주속성 (${myEmKr}) 유지`}
              </span>
              ${guideJob === 'mage' ? `<button type="button" class="t3-elem-jump-btn" onclick="mage3rdElemSyncAlertMsg=''; changeTraitTabStep(4);">4차 Lv 변경 ➔</button>` : ''}
            </div>
          </div>
 ${mage3rdElemSyncAlertMsg && guideJob === 'mage'&& guideElem !== 'fire'? `<div class="t3-elem-buff-alert"><span>${mage3rdElemSyncAlertMsg}</span><button type="button"class="t3-elem-alert-ok"onclick="mage3rdElemSyncAlertMsg=''; renderBuildGuideContent();">확인</button></div>`: ''}
          <div style="display:flex; align-items:center; gap:13px; flex-wrap:wrap;">
            <div class="t3-elem-buff-icon is-${rec3Elem}">
              ${getNeonElemSvg(rec3Elem, 40, true)}
              <span class="t3-elem-buff-icon-lbl">${em.kr} 추천</span>
            </div>
            <div style="flex:1; min-width:220px;">
              <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:8px;">
                ${['fire', 'light', 'dark'].map(k => {
                  const m = elemMeta3[k];
                  const isRec = (k === rec3Elem);
                  const isMy = (k === guideElem);
                  return `<div class="t3-elem-buff-pill is-${k} ${isRec ? 'is-rec' : ''}">
                    ${getNeonElemSvg(k, 20, false)}<span>${m.kr}${isRec ? ' ★추천' : (isMy && isMageFireSwitch ? ' (내 주속성)' : '')}</span>
                  </div>`;
                }).join('')}
              </div>
              <div class="t3-elem-buff-desc">
                <strong class="t3-elem-accent-${rec3Elem}">${em.kr} 속성</strong> ${triggerSkillWord} 공격 시 일정 확률로 속성 버프 획득
                <div class="t3-elem-buff-sub ${isMageFireSwitch ? 'is-warn' : ''}">
                  ${isMageFireSwitch
                    ? `★ 4차 Lv.${currentTrait4thLv} [주기 전환] 사용 중에는 주력기 쿨 1초 고정으로 스택이 느리므로, <strong>지옥불베기(화염)</strong>로 스택을 채우기 위해 <strong>3차 속성 버프만 [화염]</strong>으로 변경하세요! (※ 아래 Lv.30 변환 · Lv.60은 <strong>${myEmKr}</strong> 그대로 유지)`
                    : (guideJob === 'mage' && guideElem !== 'fire'
                      ? `• 현재 4차 Lv.${currentTrait4thLv} (65 미만)이므로 <strong>본인 주속성 [${myEmKr}]</strong>을 그대로 유지하세요! (추후 <strong>4차 Lv.65</strong> 달성 시 자동으로 <strong>[화염]</strong> 전환 알림이 표시됩니다)`
                      : `• 3차 속성 버프는 <strong>본인 주속성 [${myEmKr}]</strong> 그대로 사용하시면 됩니다.`)}
                </div>
              </div>
            </div>
          </div>
        </div>`;

      const mageModeHtml = guideJob === 'mage'
        ? `<div style="background:linear-gradient(135deg, rgba(16,185,129,0.18) 0%, #0f172a 100%); border:1.5px solid #34d399; border-radius:13px; padding:11px 14px; margin-bottom:14px; font-size:12px; color:#e2e8f0; line-height:1.55;">
            <strong style="font-size:12.5px; color:#6ee7b7;">• 아크메이지 3차 특화 요약:</strong> 특화 트리는 전 속성 <strong>[1-3-3-(주속성)-3-1]</strong> · Lv.50 <strong>1번 고정</strong>입니다. (4차 Lv.65부터는 위쪽 <strong>속성 버프 UI만 [화염]</strong>으로 전환 · 4차 메인딜 <strong>[주기 전환 (1초)]</strong> 고정)
          </div>`
        : '';

      const lock3 = getTraitLockInfo(3);
      container.innerHTML = `${stepTabs}${buildTraitJobLockBannerHtml(3)}<div class="${lock3.isVeiled ? 'v17-job-locked-veil' : ''}"><div class="stage-build-card" style="border-left-color:#f43f5e;">
 <div class="stage-build-header"><span class="stage-build-title">3차 전직 (${jMeta.c3}) 레벨별 특화 트리 추천표 (Lv.0~60)</span><span class="grade-badge grade-legend">주력 채택 / 비교 선택</span></div>
        ${rec3ElemCardHtml}${lordModeHtml}${mageModeHtml}
        <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(78px, 1fr)); gap:6px; margin-bottom:14px;">${lv3Btns}</div>
        <div style="overflow-x:auto;"><table class="spec-3rd-table"><tbody>
          <tr>
            <td style="width:70px; font-weight:900; color:#fde047; text-align:center;">Lv.0</td>
            <td class="spec-3rd-cell ${(guideJob==='reaper'||isLord1333||isMage1333)?'recommended':''}">속성 버프 최대 중첩 +30${guideJob==='reaper'?'<br><small style="color:#fde68a;">(사신 국룰 1번)</small>':(isLord1333?'<br><small style="color:#fde68a;">★닼로 4차 각증 연동 (1-3-3-3)</small>':(isMage1333?'<br><small style="color:#fde68a;">★앜메 국룰 1번 (1-3-3-주속성-3-1)</small>':''))}</td>
            <td class="spec-3rd-cell ${isMageNeed2333?'recommended':((guideJob==='reaper'||guideJob==='lord')?'compare-pick':'')}">속성 버프 획득 확률 +50%${isMageNeed2333?'<br><small style="color:#fde68a;">★옵션1(주기전환·55미만) 필수!</small>':((guideJob==='reaper'||guideJob==='lord')?'<br><small style="color:#bae6fd;">(스택 느릴 때 비석 비교)</small>':'')}</td>
            <td class="spec-3rd-cell ${((guideJob==='lord'&&!isLord1333)||(guideJob==='mage'&&currentTrait3rdLv<15))?'recommended':((guideJob==='lord'&&isLord1333)?'compare-pick':'')}">속성 버프 중첩당 피해량 +75%${(guideJob==='lord'&&!isLord1333)?'<br><small style="color:#fde68a;">★닼로 4차 연동 (3-3-3-3)</small>':''}</td>
          </tr>
          <tr class="${u10?'':'spec-3rd-row-locked'}">
            <td style="font-weight:900; color:${u10?'#fde047':'#64748b'}; text-align:center;">Lv.10</td>
            <td class="spec-3rd-cell ${u10&&guideJob==='reaper'?'recommended':''}">모든 ${guideJob==='reaper'?'강타':(guideJob==='mage'?'스킬':'영웅스킬')} 피해 +200%${guideJob==='reaper'?'<br><small style="color:#fde68a;">(1·2번 중 선택)</small>':''}</td>
            <td class="spec-3rd-cell ${u10&&guideJob==='reaper'?'recommended':''}">${guideJob==='reaper'?'스킬 1% ➔ 강타 5% 전환<br><small style="color:#fde68a;">(1·2번 중 선택)</small>':'강타 1% ➔ 주력 5% 전환'}</td>
            <td class="spec-3rd-cell ${u10&&guideJob!=='reaper'?'recommended':''}">${guideJob==='lord'?'스킬 1% ➔ 영웅스킬 5% 전환<br><small style="color:#fde68a;">(닼로 국룰 3번)</small>':'영웅스킬 1% ➔ 주력 5% 전환'}</td>
          </tr>
          <tr class="${u20?'':'spec-3rd-row-locked'}">
            <td style="font-weight:900; color:${u20?'#fde047':'#64748b'}; text-align:center;">Lv.20</td>
            <td class="spec-3rd-cell">모든 피해량 +150%</td>
            <td class="spec-3rd-cell ${u20&&guideJob==='lord'?'compare-pick':''}">최대 중첩 50% 이상 시 모피증 +200%${guideJob==='lord'?'<br><small style="color:#bae6fd;">(단기전/쟁탈전 비교)</small>':''}</td>
            <td class="spec-3rd-cell ${u20?'recommended':''}">최대 중첩 시 모피증 +400%${guideJob==='lord'?'<br><small style="color:#fde68a;">(닼로 국룰 3번)</small>':''}</td>
          </tr>
          <tr class="${u30?'':'spec-3rd-row-locked'}">
            <td style="font-weight:900; color:${u30?'#fde047':'#64748b'}; text-align:center;">Lv.30</td>
            <td class="spec-3rd-cell ${u30&&guideElem==='fire'?'recommended':''}">번개·어둠 1% ➔ 화염 5% 전환</td>
            <td class="spec-3rd-cell ${u30&&guideElem==='light'?'recommended':''}">화염·어둠 1% ➔ 번개 5% 전환</td>
            <td class="spec-3rd-cell ${u30&&guideElem==='dark'?'recommended':''}">화염·번개 1% ➔ 어둠 5% 전환</td>
          </tr>
          <tr class="${u40?'':'spec-3rd-row-locked'}">
            <td style="font-weight:900; color:${u40?'#fde047':'#64748b'}; text-align:center;">Lv.40</td>
            <td class="spec-3rd-cell ${u40&&guideJob==='lord'?'compare-pick':''}">획득 확률 +20% / 증폭 +250%${guideJob==='lord'?'<br><small style="color:#bae6fd;">(스택 부족 시 비교)</small>':''}</td>
            <td class="spec-3rd-cell ${u40?'compare-pick':''}">획득 확률 -20% / 증폭 +1,000%<br><small style="color:#bae6fd;">(3번과 비석 비교)</small></td>
            <td class="spec-3rd-cell ${u40?'recommended':''}">최대 중첩 -30 / 증폭 +1,500%${guideJob==='reaper'?'<br><small style="color:#fde68a;">(사신 국룰 3번)</small>':(guideJob==='lord'?'<br><small style="color:#fde68a;">★닼로 국룰 3번 (70스택 압축!)</small>':'<br><small style="color:#fde68a;">★앜메 국룰 3번 (스택 압축+고점!)</small>')}</td>
          </tr>
          <tr class="${u50?'':'spec-3rd-row-locked'}">
            <td style="font-weight:900; color:${u50?'#fde047':'#64748b'}; text-align:center;">Lv.50</td>
            <td class="spec-3rd-cell ${u50?'recommended':''}">최대 중첩 +70% · 중첩당 피해 +1,500% (곱)<br><small style="color:#fde68a;">★풀스택 27.2배! (아크메이지 1번 무조건 고정)</small></td>
            <td class="spec-3rd-cell">속성 버프 획득 시 +1개 추가 획득<br><small style="color:#94a3b8;">(스택 2배속 · 딜배율 1배)</small></td>
            <td class="spec-3rd-cell ${u50&&guideJob!=='mage'?'compare-pick':''}">최대 중첩 시 모든 피해량 +2,000% (곱)<br><small style="color:#bae6fd;">${guideJob==='mage'?'(아크메이지는 1번 고정)':'21배 · 연나래 단기전 비석 비교!'}</small></td>
          </tr>
          <tr class="${u60?'':'spec-3rd-row-locked'}">
            <td style="font-weight:900; color:${u60?'#fde047':'#64748b'}; text-align:center;">Lv.60</td>
            <td class="spec-3rd-cell ${u60&&guideElem==='fire'?'recommended':''}">최대 중첩 시 화염 속성 피해 +10,000% (곱)</td>
            <td class="spec-3rd-cell ${u60&&guideElem==='light'?'recommended':''}">최대 중첩 시 번개 속성 피해 +10,000% (곱)</td>
            <td class="spec-3rd-cell ${u60&&guideElem==='dark'?'recommended':''}">최대 중첩 시 어둠 속성 피해 +10,000% (곱)</td>
          </tr>
        </tbody></table></div>
        <div class="build-tip-box" style="margin-top:12px; border-color:#38bdf8;">
          <span class="mini-tag" style="background:#0284c7; color:#fff; margin-right:6px;">Lv.50 · Lv.60 신규 특화 해설</span><br>
          • <strong>아우렐 사용 시 (즉시 100% 최대 중첩):</strong> 예열이 0초이므로 <strong>Lv.50 1번(1.7×16 = 27.2배)</strong>이 3번(21배)보다 <strong>+29.5% 압도적 고정 종결!</strong><br>
          • <strong>연나래(최종 종결 수호신) / 4차 전용 수호신 사용 시:</strong> 기본은 <strong>1번(27.2배)</strong>이 최강이지만, 최대 중첩 요구량이 +70% 늘어나 <strong>Lv.60(최대 중첩 시 101배)</strong> 발동이 늦어지는 단기전(10초 보스)이나 스택이 느린 다크로드에서는 <strong>3번(21배 · 빠른 풀스택)</strong>과 <strong>[Lv.40 3번(-30) + Lv.50 1번(119스택)]</strong>을 수련동굴 비석에서 꼭 비교해 선택하세요!
        </div>
        ${guideJob === 'mage' ? `<div class="build-tip-box" style="margin-top:12px; border-color:#f97316;">
          <span class="mini-tag" style="background:#ea580c; color:#fff; margin-right:6px;">아크메이지 3차 속성 실전 팁</span><br>
          • <strong>4차 Lv.65 미만:</strong> 3차 속성 버프는 <strong>본인 주속성 그대로 유지</strong>합니다.<br>
          • <strong>4차 Lv.65 이상 ([주기 전환] 장착):</strong> 주력기 쿨타임이 1초로 고정되어 스택이 늦어지므로, 번개·어둠 아크메이지도 <strong>지옥불베기(화염)</strong>로 스택을 채우기 위해 <strong>상단 3차 [속성 버프]만 [화염]</strong>으로 변경하세요!<br>
          • <strong>주의:</strong> 위 표의 <strong>Lv.30 [속성 변환]</strong>과 <strong>Lv.60 [속성 피해 +10,000%]</strong>는 화염으로 바꾸지 말고 <strong>본인 주속성 그대로 유지</strong>하세요!
        </div>` : ''}
        ${guideJob === 'reaper' ? `<div class="build-tip-box" style="margin-top:12px; border-color:#f43f5e;">
          <span class="mini-tag" style="background:#e11d48; color:#fff; margin-right:6px;">사신 3차 국룰 해설</span><br>
          • <strong>Lv.0:</strong> 기본은 <strong>1번(최대 중첩 +30)</strong>이 국룰이지만, <strong>표식(속성 버프)이 늦게 쌓이거나 수호신이 아우렐이 아니라면 2번(획득 확률 +50%)</strong>으로 변경하세요.<br>
          • <strong>Lv.10:</strong> <strong>1번(강타 피해 +200%)</strong>과 <strong>2번(스킬 1% ➔ 강타 5% 전환)</strong> 중 내 스펙에서 더 높은 쪽을 선택합니다.<br>
          • <strong>Lv.40:</strong> <strong>3번(최대 중첩 -30 / 증폭 +1,500%)</strong>이 국룰이지만, 반드시 <strong>2번(획득 확률 -20% / 증폭 +1,000%)</strong>과 수련동굴 비석에서 비교해 보세요!
        </div>` : ''}
      </div></div>`;
      return;
    }

    // 1차 전직 특성 (Step 1)
    const lvBtns = [1,5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,105,110,115,120,125,130,135,140,145,150].map(q => `<button type="button" onclick="changeTrait1stLevel(${q})" style="padding:6px 4px; font-size:12px; font-weight:800; border-radius:8px; cursor:pointer; border:1.5px solid ${currentTrait1stLv===q?'#38bdf8':'#334155'}; background:${currentTrait1stLv===q?'#0284c7':'#0f172a'}; color:${currentTrait1stLv===q?'#fff':'#cbd5e1'};">Lv.${q}</button>`).join('');
    let boardHtml = '';
    if (guideJob !== 'reaper' && currentTrait1stLv < 60) {
 boardHtml = `<div style="background:rgba(225,29,72,0.16); border:2px solid #f43f5e; border-radius:14px; padding:24px; text-align:center; margin:14px 0;"><div style="font-size:32px; margin-bottom:8px;"></div><h3 style="color:#fda4af; margin-bottom:8px;">1차 전직 Lv.60 이전은 [사신] 육성을 강력 권장합니다!</h3><div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:12px;"><button type="button"onclick="selectGuideJob('reaper')"style="background:#e11d48; border:none; color:#fff; padding:9px 16px; border-radius:9px; font-weight:800; cursor:pointer;">사신 Lv.${currentTrait1stLv} 보기</button><button type="button"onclick="changeTrait1stLevel(60)"style="background:#0284c7; border:none; color:#fff; padding:9px 16px; border-radius:9px; font-weight:800; cursor:pointer;">${jMeta.c1} Lv.60 바로 보기</button></div></div>`;
    } else {
      const rec = getRecommended1stTraits(guideJob, currentTrait1stLv, traitUseOvergrowth);
      const slotsHtml = [1, 20, 40, 60, 80].map((reqLv, i) => {
        if (currentTrait1stLv < reqLv) return `<div class="trait-slot-box locked"><div style="font-size:22px;">${shkIco('lock','is-muted is-solo')}</div><div style="font-size:13.5px; font-weight:900; color:#f87171;">Lv.${reqLv} 해금 슬롯</div></div>`;
        const t = rec.activeTraits[i];
        if (!t) return `<div class="trait-slot-box locked"><div style="font-size:13px; color:#94a3b8;">빈 슬롯</div></div>`;
        const overHint = (!traitUseOvergrowth && (t.id === 'mg_skill_buff' || t.id === 'ld_hero_buff'))
 ? `<div style="margin-top:6px; font-size:11px; font-weight:800; color:#6ee7b7; background:rgba(16,185,129,0.18); border:1px solid #34d399; border-radius:6px; padding:4px 7px;">엘리시아+과성장 룬 사용 중이라면 위쪽 토글을 ON으로 켜주세요!</div>`
          : '';
        return `<div class="trait-slot-box ${t.tierMeta.cls}"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;"><span style="font-size:11px; font-weight:800;">슬롯 ${i + 1} (Lv.${t.unlockLv})</span><span class="trait-tier-badge ${t.tierMeta.cls}">${t.tierMeta.kr} 등급</span></div><div style="font-size:15px; font-weight:900; color:#ffffff; margin-bottom:6px;">${t.name}</div><div style="font-size:12px; color:#fde047; background:rgba(0,0,0,0.45); padding:7px 9px; border-radius:8px; font-weight:700;">${t.desc}</div>${overHint}</div>`;
      }).join('');
 boardHtml = `<div class="trait-slots-stage"><div style="text-align:center; font-size:13px; color:#cbd5e1; margin-bottom:12px;"><strong>1차 전직 Lv.${currentTrait1stLv}</strong>기준 (${rec.slotCount} / 5칸) 최적 세팅</div><div class="trait-5slots-grid">${slotsHtml}</div></div>
 ${rec.subTraits.length ? `<div style="margin-top:10px; background:#0f172a; border:1px solid #334155; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1;"><strong>차순위 대체 가능:</strong>${rec.subTraits.map(st =>`<span class="trait-tier-badge ${st.tierMeta.cls}"style="margin:0 4px;">${st.tierMeta.kr}</span><strong>${st.name} (Lv.${st.unlockLv})</strong>`).join('/ ')}</div>`: ''}
 ${rec.notRecommended.length ? `<div style="margin-top:10px; background:rgba(239,68,68,0.1); border:1px solid #ef4444; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#fca5a5;"><strong>사용 비추천:</strong><br>${rec.notRecommended.map(nr =>`• <strong>[${nr.trait.name}]</strong>: ${nr.reason}`).join('<br>')}</div>`: ''}`;
    }

 const extraSw = (guideJob !== 'reaper'? `<div onclick="toggleTraitOvergrowth(!traitUseOvergrowth)"style="background:${traitUseOvergrowth?'rgba(16,185,129,0.18)':'#0f172a'}; padding:11px 14px; border-radius:12px; border:2px solid ${traitUseOvergrowth?'#10b981':'#334155'}; margin-bottom:10px; cursor:pointer; font-size:13.5px; font-weight:800; color:#fff; display:flex; justify-content:space-between;"><span>[엘리시아 + 과성장 룬] 사용 여부</span><span class="grade-badge"style="background:${traitUseOvergrowth?'#059669':'#334155'}; color:#fff;">${traitUseOvergrowth?'ON':'OFF'}</span></div>`: '')
      + (guideJob === 'mage' ? `<div style="display:flex; gap:8px; margin-bottom:12px;"><button type="button" onclick="toggleReaperAncientCount(false)" style="flex:1; padding:8px; border-radius:8px; font-weight:800; cursor:pointer; border:1.5px solid ${!reaperHas3Ancient?'#38bdf8':'#475569'}; background:${!reaperHas3Ancient?'#0284c7':'#0f172a'}; color:#fff;">2고패 이하 (전투지휘+변환)</button><button type="button" onclick="toggleReaperAncientCount(true)" style="flex:1; padding:8px; border-radius:8px; font-weight:800; cursor:pointer; border:1.5px solid ${reaperHas3Ancient?'#06b6d4':'#475569'}; background:${reaperHas3Ancient?'#0891b2':'#0f172a'}; color:#fff;">3고패 이상 (스킬버프 추가)</button></div>` : '');

    const dbList = TRAIT_1ST_DB[guideJob] || [];
    const allRows = dbList.map(tDef => {
      const cur = getUnlockedTraitAtLevel(tDef, currentTrait1stLv);
      return `<div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:11px 13px; margin-bottom:8px;"><div style="display:flex; justify-content:space-between; flex-wrap:wrap; margin-bottom:5px;"><strong style="color:#fff;">${tDef.name}</strong>${cur ? `<span class="trait-tier-badge ${cur.tierMeta.cls}">Lv.${cur.unlockLv} (${cur.tierMeta.kr})</span>` : `<span class="grade-badge" style="background:#334155;color:#94a3b8;">${shkIco('lock','is-muted')}Lv.${tDef.lvs[0]}</span>`}</div><div style="font-size:12px; color:#fde047;">${cur ? cur.desc : tDef.descFn(tDef.vals[0], tDef.lvs[0], 0, tDef)}</div></div>`;
    }).join('');

    container.innerHTML = `${stepTabs}<div class="stage-build-card" style="border-left-color:${jMeta.color};">
 <div class="stage-build-header"><span class="stage-build-title">1차 전직 (${jMeta.c1}) 레벨별 최적 특성 자동 추천기</span><span class="grade-badge grade-ancient">Lv.1 ~ Lv.150</span></div>
      ${extraSw}
 <div style="background:#131d33; padding:12px 14px; border-radius:10px; border:1px solid #334155; margin-bottom:14px;"><label style="color:#38bdf8; margin-bottom:8px;">내 1차 전직 레벨 선택</label><div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(60px, 1fr)); gap:6px;">${lvBtns}</div></div>
      ${boardHtml}
 <div class="accordion-item"id="acc_all_1st_traits"style="margin-top:16px;"><div class="accordion-header"onclick="toggleNewbieAccordion('acc_all_1st_traits')"><div class="accordion-left"><span class="accordion-toggle-icon">▶</span><span class="accordion-title-text"style="font-size:14px;">[${jMeta.c1}] 1차 전직 특성 전체 도감 펼치기</span></div><span class="accordion-count-badge">${dbList.length}종</span></div><div class="accordion-content">${allRows}</div></div>
    </div>`;
  }

  // =========================================================================
  // [SECTION 16] 사신 ➔ 아크메이지 전환 판정기 (Beta · 유니온+소울커넥트 다각도 연동)
  // =========================================================================
  let transCheckState = { is3rdJob: false, anc1_frenzy: false, anc2_pierce: false, anc3_elem: false };
  try { const sv = localStorage.getItem('shk_trans_beta_state'); if (sv) transCheckState = { ...transCheckState, ...JSON.parse(sv) }; } catch (e) {}
  function saveTransCheckState() { try { localStorage.setItem('shk_trans_beta_state', JSON.stringify(transCheckState)); } catch (e) {} }
  function openTransitionCheckerBeta() { openSpecialGuideDetail('transition_beta'); }
  function openTransitionCheckerFromHub() {
    currentMainMode = 'helpers';
    openSpecialGuideDetail('transition_beta');
    currentGuideOrigin = 'helpers';
    document.getElementById("floating_back_text").innerText = "도우미 모음으로 돌아가기";
  }
  function sync3rdJobFromLevels() {
    const lv1 = parseInt(document.getElementById('jc1_cur_lv')?.value || '1', 10) || 1;
    const lv3 = parseInt(document.getElementById('jc3_cur_lv')?.value || '0', 10) || 0;
    const lv4 = parseInt(document.getElementById('jc4_cur_lv')?.value || '0', 10) || 0;
    const achieved = (lv3 >= 1 || lv4 >= 1 || lv1 >= 70);
    if (transCheckState.is3rdJob !== achieved) {
      transCheckState.is3rdJob = achieved;
      saveTransCheckState();
    }
  }

  function toggleTransCheckItem(key) {
    transCheckState[key] = !transCheckState[key];
    saveTransCheckState();

    // ★ 3차 전직 달성 토글 <-> 인벤토리 · 계산기 · 특성 · 소울커넥트 양방향 동기화!
    if (key === 'is3rdJob') {
      const jc1 = document.getElementById('jc1_cur_lv');
      const jc3 = document.getElementById('jc3_cur_lv');
      const m1  = document.getElementById('minv_job1_lv');
      const m3  = document.getElementById('minv_job3_lv');
      const scJ = document.getElementById('sc_sel_joblv');

      if (transCheckState.is3rdJob) {
        if (jc3 && (parseInt(jc3.value, 10) || 0) < 1) jc3.value = '1';
        if (m3  && (parseInt(m3.value, 10)  || 0) < 1) m3.value  = '1';
        if (currentTrait3rdLv < 1) currentTrait3rdLv = 1;
        if (jc1 && (parseInt(jc1.value, 10) || 1) < 70) { jc1.value = '70'; if (m1) m1.value = '70'; currentTrait1stLv = 70; }
        if (scJ) scJ.value = '3';
        if (typeof mcardCondState !== 'undefined') mcardCondState.jobTier = 3;
      } else {
        if (jc3) jc3.value = '0';
        if (m3)  m3.value  = '0';
        currentTrait3rdLv = 0;
        if (jc1 && (parseInt(jc1.value, 10) || 1) >= 70) { jc1.value = '65'; if (m1) m1.value = '65'; currentTrait1stLv = 65; }
        if (scJ && scJ.value === '3') scJ.value = '2';
        if (typeof mcardCondState !== 'undefined' && mcardCondState.jobTier >= 3) mcardCondState.jobTier = 2;
      }
      calculateAllGrowthCalcs();
      calculateBestConnectLoadout();
      if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
    }

    renderBuildGuideContent();
    triggerAutoSave();
  }
  function changeTransCheckElem(eKey) { syncAllElems(eKey); renderBuildGuideContent(); }
  function jumpToUnionForMageSetup() { switchMainMode('helpers'); openDeepCalculator('tab-union'); }
  function jumpToSoulConnectForMageSetup() { switchMainMode('helpers'); openDeepCalculator('tab-connect'); }

  function simulateSoulConnectForJob(targetJob, targetElem) {
    const prevJ = currentConnectJob, prevE = currentConnectElem;
    currentConnectJob = targetJob; currentConnectElem = targetElem;
    const allInst = [];
    ownedCoresMap.forEach((cnt, key) => {
      const [tier, cid] = key.split('__'), cDef = CORE_TYPES_DB.find(c => c.id === cid);
      if (cDef) for (let i = 0; i < cnt; i++) allInst.push({ uid:`${key}__${i}`, tier, core:cDef });
    });
    const pool = [];
    for (let num = 1; num <= 6; num++) {
      const inG = allInst.filter(x => x.core.num === num).sort((a, b) => getSingleInstanceScore(b) - getSingleInstanceScore(a));
      const top = inG.slice(0, 2);
      const bv = inG.find(x => getEffectiveCoreStep(x.core, x.tier) > 0 && !x.core.isHyperRate && !x.core.isHyperDmg);
      if (bv && !top.includes(bv)) top.push(bv);
      const bh = inG.find(x => x.core.isHyperRate || x.core.isHyperDmg);
      if (bh && !top.includes(bh)) top.push(bh);
      pool.push(...top);
    }
    const K = Math.min(currentConnectStageSlots || 6, pool.length);
    let bestCombo = [], bestEval = { totalLog10: 0 };
    if (K > 0) {
      let bestLog = -1;
      (function dfs(si, pk) {
        if (pk.length === K) { const ev = evaluateConnectCombo(pk); if (ev.totalLog10 > bestLog) { bestLog = ev.totalLog10; bestCombo = [...pk]; bestEval = ev; } return; }
        for (let i = si; i <= pool.length - (K - pk.length); i++) { pk.push(pool[i]); dfs(i + 1, pk); pk.pop(); }
      })(0, []);
    }
    bestCombo.sort((a, b) => a.core.num - b.core.num);
    const tierRk = { ancient:5, mythic:4, legend:3, unique:2, advanced:1 };
    const res = {
      totalOwnedCount: allInst.length, bestCombo, totalLog10: bestEval.totalLog10,
      jobValidCores: bestCombo.filter(x => x.core.jobReq === targetJob && getEffectiveCoreStep(x.core, x.tier) > 0),
      ownedJobSpecificAll: allInst.filter(x => x.core.jobReq === targetJob).sort((a, b) => tierRk[b.tier] - tierRk[a.tier]),
      ownedCore4Level: allInst.filter(x => x.core.id === 'c4_level' && getEffectiveCoreStep(x.core, x.tier) > 0).sort((a, b) => tierRk[b.tier] - tierRk[a.tier])
    };
    currentConnectJob = prevJ; currentConnectElem = prevE;
    return res;
  }

  function evaluateComboAsJob(combo, targetJob, targetElem) {
    const pJ = currentConnectJob, pE = currentConnectElem;
    currentConnectJob = targetJob; currentConnectElem = targetElem;
    const ev = evaluateConnectCombo(combo || []);
    currentConnectJob = pJ; currentConnectElem = pE;
    return ev;
  }

  function buildTransitionCheckerHtml() {
    const elemKr = guideElem === 'fire' ? '화염' : (guideElem === 'light' ? '번개' : '어둠');
    const mage3rdSkillName = guideElem === 'fire' ? '플레어 필라' : (guideElem === 'light' ? '볼트 스파이럴' : '블랙 베일');
    const mage4thSkillName = guideElem === 'fire' ? '블레이즈 이럽션' : (guideElem === 'light' ? '플라즈마 이럽션' : '어비스 이럽션');
    const elemAnc = guideElem === 'fire' ? { name:'불길의 지배', img:'elem_fire' } : (guideElem === 'light' ? { name:'천둥의 진노', img:'elem_light' } : { name:'그림자 동화', img:'elem_dark' });

    const rSkill = getUnionSpecByName('skill', '썬더 오빗'), rHero = getUnionSpecByName('hero', '셀렌');
    const mMain3 = getUnionSpecByName('skill', mage3rdSkillName);
    const mMain4 = getUnionSpecByName('skill', mage4thSkillName);

    // ★ 3차 주력기(플레어 필라류) vs 4차 신스킬(이럽션류) 중 더 강력한 스킬 자동 채택! (동급 시 4차 신스킬 우선)
    const scoreSkillSpec = (sp, is4th) => !sp.owned ? -1 : (sp.awk * 100 + sp.brk * 5 + (is4th ? 15 : 0));
    const use4thMain = mMain4.owned && scoreSkillSpec(mMain4, true) >= scoreSkillSpec(mMain3, false);
    const mMain = use4thMain ? mMain4 : mMain3;
    const altMain = use4thMain ? mMain3 : mMain4;
    const mainRoleLabel = use4thMain ? `4차 주력기(${elemKr})` : `3차 주력기(${elemKr})`;
    const altInfoStr = altMain.owned
      ? `함께 보유: ${altMain.name} (${altMain.brk}돌·${altMain.awk}각)`
      : `3차(${mage3rdSkillName}) 또는 4차(${mage4thSkillName}) 중 택1`;

    const mSub = getUnionSpecByName('skill', '지옥불베기');
    const mHero = getUnionSpecByName('hero', '카엔'), cOver = getUnionSpecByName('skill', '오버드라이브');

    const missing = [];
 if (!transCheckState.is3rdJob) missing.push("<strong>[3차 전직 미달성]</strong>3차 전직 달성 후 전환하세요.");
 if (!transCheckState.anc1_frenzy) missing.push("<strong>[1순위 고패 미완성]</strong>[마력광란]이 없습니다.");
 if (!transCheckState.anc2_pierce) missing.push("<strong>[2순위 고패 미완성]</strong>[근원관통]이 없습니다.");
 if (!transCheckState.anc3_elem) missing.push(`<strong>[3순위 고패 미완성]</strong>[${elemAnc.name}]이 없습니다.`);

    // 4차 신스킬은 계수 우위로 9돌파+동각성부터 바로 인정, 3차 주력기는 기존 10돌파 기준 유지
    const reqBrkMain = use4thMain ? 9 : 10;
    const mMainStrictOk = mMain.owned && mMain.brk >= reqBrkMain && (mMain.awk > rSkill.awk || (use4thMain && mMain.awk >= rSkill.awk) || (mMain.awk === 3 && rSkill.awk === 3));
    const mMainOk = mMainStrictOk || (mMain.owned && mMain.brk >= reqBrkMain && mMain.awk === rSkill.awk && mMain.awk >= 1 && mSub.awk > 0);
 if (!mMainOk) missing.push(`<strong>[${mage3rdSkillName} / ${mage4thSkillName} 조건 미달]</strong>둘 중 하나가 사신 썬더 오빗(${rSkill.awk}각) 이상 각성 및 ${reqBrkMain}돌파가 필요합니다.`);

    const mSubOk = mSub.owned && mSub.brk >= 9 && mSub.awk >= 1;
 if (!mSubOk) missing.push(`<strong>[지옥불베기 부족]</strong>최소 9돌파 & 1각성 이상 필요합니다.`);

    const rTotAwk = rSkill.awk + rHero.awk, mTotAwk = mMain.awk + mSub.awk + mHero.awk;
    const totAwkOk = (mTotAwk > rTotAwk && mMain.awk >= rSkill.awk) || (use4thMain && mTotAwk >= rTotAwk && mMain.awk >= 1) || (mMain.awk === 3 && mSub.awk === 3 && mHero.awk === 3);

    const mHeroStrictOk = mHero.owned && mHero.brk >= 9 && mHero.awk >= 1 && (mHero.awk >= rHero.awk || mHero.awk === 3);
    const mHeroOk = mHeroStrictOk || (mHero.owned && mHero.brk >= 9 && mHero.awk >= 1 && totAwkOk);
 if (!mHeroOk) missing.push(`<strong>[카엔 부족]</strong>카엔(${mHero.brk}돌·${mHero.awk}각)을 셀렌(${rHero.awk}각) 이상으로 육성하세요.`);
 if (!totAwkOk) missing.push(`<strong>[총 각성 합 미달]</strong>사신(${rTotAwk}각)보다 아크메이지(${mTotAwk}각) 총 각성이 더 높아야 합니다.`);

    const scReaper = simulateSoulConnectForJob('reaper', guideElem), scMage = simulateSoulConnectForJob('mage', guideElem);
    const sameAsMage = evaluateComboAsJob(scReaper.bestCombo, 'mage', guideElem);
    const deactCores = scReaper.bestCombo.filter(x => x.core.jobReq === 'reaper');
    const keepDropRatio = Math.pow(10, Math.abs(sameAsMage.totalLog10 - scReaper.totalLog10));
    const swapDiff = scMage.totalLog10 - scReaper.totalLog10, swapRatio = Math.pow(10, Math.abs(swapDiff));
    let scPassed = false, scCol = '#ef4444', scTitle = '', scLines = [];

    if (scMage.totalOwnedCount === 0) {
 scTitle = "소울 인벤토리 미입력";
      scLines.push("• <strong>[소울커넥트 도우미]</strong>에서 보유 소울을 클릭해 주세요!");
 missing.push("<strong>[소울커넥트 미입력]</strong>보유 소울을 먼저 등록해 주세요.");
    } else {
      scLines.push(deactCores.length === 0 ? "• ① 현재 소울 그대로 전환 시 딜 손실 0%!" : `• ① 현재 소울 그대로 전환 시 사신 전용 코어 비활성화로 약 <strong>${formatKoreanNumber(Math.round(keepDropRatio))}배 하락</strong>.`);
      const hasRep = scMage.jobValidCores.length > 0 || scMage.ownedJobSpecificAll.length > 0 || scMage.ownedCore4Level.length > 0;
      if (deactCores.length > 0 && !hasRep) {
 scTitle = `전환 불가 — 아크메이지 대체 소울 미보유`;
 missing.push(`<strong>[소울커넥트 대체 소울 부재]</strong>인벤토리에 아크메이지 유효 소울이 없어 약 ${formatKoreanNumber(Math.round(swapRatio))}배 하락합니다.`);
      } else if (swapDiff >= -2.40) {
        scPassed = true; scCol = swapDiff >= -0.05 ? '#10b981' : '#f59e0b';
 scTitle = swapDiff >= -0.05 ? `소울커넥트 전환 가능 (동급 또는 ${formatKoreanNumber(Math.round(swapRatio))}배 우위!)`: `전환 가능 (배율 약 ${formatKoreanNumber(Math.round(swapRatio))}배 차이는 앜메 계수로 극복)`;
      } else {
 scTitle = `전환 보류 — 사신 소울 배율이 약 ${formatKoreanNumber(Math.round(swapRatio))}배 더 높음`;
 missing.push(`<strong>[소울커넥트 배율 격차 과다]</strong>아크메이지 유효 소울을 더 확보한 뒤 전환하세요.`);
      }
    }

    const isOverallPass = (missing.length === 0);
    const cOverStrictOk = cOver.owned && cOver.brk >= 9;

    const getUnitStatus = (strictOk, looseOk) => {
      if (strictOk) return 'ok';
      if (isOverallPass || looseOk) return 'warn';
      return 'fail';
    };

    const ancCard = (stateKey, title, imgKey) => {
      const checked = transCheckState[stateKey];
      return `<div onclick="toggleTransCheckItem('${stateKey}')" style="cursor:pointer; background:${checked?'linear-gradient(135deg, rgba(16,185,129,0.16) 0%, #131d33 100%)':'#131d33'}; border:2px solid ${checked?'#10b981':'#ef4444'}; border-radius:12px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px; transition:all 0.2s;">
        <div style="display:flex; align-items:center; gap:9px; min-width:0;">
          <div style="width:38px; height:38px; border-radius:8px; overflow:hidden; border:1.5px solid ${checked?'#10b981':'#475569'}; background:#0f172a; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
 <img src="images/${imgKey}.jpg"alt="${title}"style="width:100%; height:100%; object-fit:cover; display:block;"onerror="this.onerror=null; this.src='images/${imgKey}.png'; this.onerror=function(){this.parentElement.innerHTML='';};">
          </div>
          <div style="min-width:0;">
            <strong style="color:#fff; font-size:13.5px; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${title}</strong>
            <span style="font-size:10.5px; font-weight:800; color:${checked?'#6ee7b7':'#94a3b8'};">${checked?'보유 중 (ON)':'미보유 (OFF)'}</span>
          </div>
        </div>
        <span class="mini-toggle-track ${checked?'is-on':''}"><span class="mini-toggle-thumb"></span></span>
      </div>`;
    };

    const unitCard = (u, role, status, sub) => {
      const borderColor = status === 'ok' ? '#10b981' : (status === 'warn' ? '#f59e0b' : '#ef4444');
      const badgeBg     = status === 'ok' ? '#059669' : (status === 'warn' ? '#d97706' : '#e11d48');
 const badgeText = status === 'ok'? '충족': (status === 'warn'? '전환 가능': '미달');
      const imgHtml = u.img
 ? `<img src="${u.img}"alt="${u.name || role}"style="width:100%; height:100%; object-fit:cover; display:block;"onerror="this.onerror=null; this.src='${u.img.replace('.png','.PNG')}'; this.onerror=function(){this.parentElement.innerHTML='';};">`
 : `<span></span>`;
      const warnMsgHtml = status === 'warn'
        ? `<div style="margin-top:6px; background:rgba(245,158,11,0.16); border:1px solid rgba(245,158,11,0.45); border-radius:6px; padding:4px 7px; font-size:10.5px; font-weight:800; color:#fde047; line-height:1.35;">미달이지만 앜메로 넘어가도 상관없음</div>`
        : '';

      return `<div style="background:${status==='warn'?'linear-gradient(145deg, rgba(245,158,11,0.12) 0%, #131d33 100%)':'#131d33'}; border:2px solid ${borderColor}; border-radius:12px; padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:11px; color:#94a3b8; font-weight:700;">${role}</span>
            <span style="background:${badgeBg}; color:#fff; font-size:10.5px; font-weight:900; padding:2px 7px; border-radius:5px; white-space:nowrap;">${badgeText}</span>
          </div>
          <div style="display:flex; align-items:center; gap:9px; margin-bottom:6px;">
            <div class="icon-clean-wrap" style="width:40px; height:40px; border-radius:9px; border:1.5px solid ${borderColor}; background:#0f172a; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
              ${u.awk > 0 ? `<div class="icon-stars-top is-awk">${getAwkStarHtml(u.awk)}</div>` : (u.brk > 0 ? `<div class="icon-stars-top">${getBreakStarHtml(u.brk)}</div>` : '')}
              ${imgHtml}
            </div>
            <div style="min-width:0;">
              <div style="font-size:14px; font-weight:900; color:#fff; line-height:1.25;">${u.name || role}</div>
              <div style="font-size:11.5px; color:#e2e8f0; margin-top:2px;">${u.owned ? `Lv.${u.lv} · <strong style="color:#fde047;">${u.brk}돌</strong> · <strong style="color:#f0abfc;">${u.awk}각</strong>` : '<span style="color:#f87171;">유니온 미등록</span>'}</div>
            </div>
          </div>
          <div style="font-size:11px; color:#94a3b8; line-height:1.4;">${sub}</div>
        </div>
        ${warnMsgHtml}
      </div>`;
    };

    return `
      <div style="background:#0b1120; padding:12px 16px; border-radius:14px; border:2px solid #475569; margin-bottom:14px;">
 <label style="color:#fbbf24; margin-bottom:8px;">내 주속성 선택</label>
        <div class="radio-pill-group">
          <div class="radio-pill job-pill-btn elem-switch-fire ${guideElem==='fire'?'selected':''}" onclick="changeTransCheckElem('fire')"><span class="elem-orb orb-fire"></span><span>화염</span></div>
          <div class="radio-pill job-pill-btn elem-switch-light ${guideElem==='light'?'selected':''}" onclick="changeTransCheckElem('light')"><span class="elem-orb orb-light"></span><span>번개</span></div>
          <div class="radio-pill job-pill-btn elem-switch-dark ${guideElem==='dark'?'selected':''}" onclick="changeTransCheckElem('dark')"><span class="elem-orb orb-dark"></span><span>어둠</span></div>
        </div>
      </div>
      <div onclick="toggleTransCheckItem('is3rdJob')" style="cursor:pointer; padding:13px 16px; border-radius:12px; border:2px solid ${transCheckState.is3rdJob?'#10b981':'#ef4444'}; background:${transCheckState.is3rdJob?'linear-gradient(90deg, rgba(16,185,129,0.18) 0%, #0f172a 100%)':'linear-gradient(90deg, rgba(239,68,68,0.24) 0%, #1c0b12 100%)'}; box-shadow:${transCheckState.is3rdJob?'none':'0 0 16px rgba(239,68,68,0.38)'}; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; transition:all 0.2s;">
        <div>
          <div style="font-size:14.5px; font-weight:900; color:${transCheckState.is3rdJob?'#ffffff':'#fecdd3'};">
            1. 3차 전직 달성 여부
            <span class="mini-tag" style="background:#172554; border:1px solid #38bdf8; color:#7dd3fc; margin-left:4px;">인벤토리·특성 양방향 연동</span>
          </div>
          <div style="font-size:12px; color:${transCheckState.is3rdJob?'#cbd5e1':'#fda4af'}; margin-top:2px;">
 ${transCheckState.is3rdJob ? '인벤토리·특성의 1/3/4차 레벨과 자동 연동 중입니다. (클릭 시 변경)': '현재 3차 전직 미달성(OFF) 상태입니다! 3차 전직을 하셨다면 이 박스를 클릭해 ON으로 켜주세요.'}
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-shrink:0;">
 <span style="padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:900; background:${transCheckState.is3rdJob?'rgba(16,185,129,0.22)':'#dc2626'}; color:${transCheckState.is3rdJob?'#6ee7b7':'#ffffff'}; border:1px solid ${transCheckState.is3rdJob?'#10b981':'#fca5a5'};">${transCheckState.is3rdJob?'ON · 달성 완료':'OFF · 미달 (클릭!)'}</span>
          <span class="neon-toggle-track ${transCheckState.is3rdJob?'is-on':''}"><span class="neon-toggle-thumb"></span></span>
        </div>
      </div>
      <div style="background:#0f172a; border:1.5px solid #334155; border-radius:14px; padding:14px; margin-bottom:14px;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <strong style="font-size:13.5px; color:#fff;">2. 아크메이지 필수 3고패 보유 여부</strong>
          <span style="font-size:11px; color:#fde047; font-weight:700;">보유한 고대 패시브의 스위치를 켜주세요 (클릭 시 ON/OFF)</span>
        </div>
        <div class="grid-3" style="gap:10px;">
          ${ancCard('anc1_frenzy', '마력광란', 'frenzy')}
          ${ancCard('anc2_pierce', '근원관통', 'pierce')}
          ${ancCard('anc3_elem', elemAnc.name, elemAnc.img)}
        </div>
      </div>
      <div style="background:#0f172a; border:1.5px solid #334155; border-radius:14px; padding:14px; margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
 <strong style="color:#fff;">3. 유니온 연동 스킬·영웅 비교 (사신 ${rTotAwk}각 VS 앜메 ${mTotAwk}각 · 3차/4차 주스킬 자동 인식)</strong>
 <button type="button"onclick="jumpToUnionForMageSetup()"style="background:#4338ca; border:1px solid #818cf8; color:#fff; padding:6px 12px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">유니온 입력하러 가기 ➔</button>
        </div>
        <div class="grid-4">
          ${unitCard(mMain, mainRoleLabel, getUnitStatus(mMainStrictOk, mMainOk), `썬더오빗(${rSkill.awk}각) ${use4thMain?'이상':'초과'} 필요<br><span style="color:#7dd3fc;">${altInfoStr}</span>`)}
          ${unitCard(mSub,  '전용 버프', getUnitStatus(mSubOk, mSubOk), '9돌 & 1각 이상')}
          ${unitCard(mHero, '전용 영웅', getUnitStatus(mHeroStrictOk, mHeroOk), `셀렌(${rHero.awk}각) 이상 권장`)}
          ${unitCard(cOver, '공용 버프', getUnitStatus(cOverStrictOk, false), '9돌~3각 권장')}
        </div>
      </div>
      <div style="background:#0f172a; border:1.5px solid #a855f7; border-radius:14px; padding:14px; margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
 <strong style="color:#fff;">4. 소울커넥트 다각도 분석 (보유 ${scMage.totalOwnedCount}개)</strong>
 <button type="button"onclick="jumpToSoulConnectForMageSetup()"style="background:#7e22ce; border:1px solid #c084fc; color:#fff; padding:6px 12px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">소울 입력하러 가기 ➔</button>
        </div>
        <div style="background:#131d33; border:2px solid ${scCol}; border-radius:10px; padding:11px 14px;">
          <strong style="color:${scPassed?'#34d399':'#fca5a5'}; display:block; margin-bottom:4px;">${scTitle}</strong>
          <div style="font-size:12.5px; color:#e2e8f0; line-height:1.6;">${scLines.join('<br>')}</div>
        </div>
      </div>
      ${isOverallPass
 ? `<div style="background:linear-gradient(135deg, #064e3b 0%, #022c22 100%); border:2px solid #10b981; border-radius:14px; padding:20px; text-align:center;"><div style="font-size:26px;"></div><div style="font-size:18px; font-weight:900; color:#34d399; margin:6px 0;">모든 조건 충족! 지금 바로 [아크메이지]로 갈아타셔도 좋습니다!</div><p style="font-size:13px; color:#d1fae5;">주력 스킬 <strong>[${mMain.name}]</strong>1번 슬롯 배치 + 대낫 강타를 <strong>[강타 27단계 (고대 대낫 2)]</strong>로 변경하고 전환하세요!</p></div>`
 : `<div style="background:linear-gradient(135deg, #450a0a 0%, #1e1b4b 100%); border:2px solid #ef4444; border-radius:14px; padding:16px;"><div style="font-size:16.5px; font-weight:900; color:#fca5a5; margin-bottom:8px;">아직은 [사신]으로 조금 더 플레이하세요!</div><div style="background:rgba(15,23,42,0.9); border:1px solid #dc2626; border-radius:10px; padding:12px; font-size:12.5px; color:#fff; line-height:1.75;">${missing.join('<br>')}</div></div>`}`;
  }

  // =========================================================================
  // [SECTION 16.5] 심연장비 인챈트 기댓값 계산기 & 인게임 미니게임 시뮬레이터
  // =========================================================================
  const ENCHANT_GRADE_TABLE = [
    { minPts: 70, grade: 'UR',  atkPct: 2000000000, color: '#f43f5e', bg: 'linear-gradient(135deg,#e11d48,#881337)' },
    { minPts: 65, grade: 'SSR', atkPct: 100000000,  color: '#fb923c', bg: 'linear-gradient(135deg,#ea580c,#7c2d12)' },
    { minPts: 60, grade: 'SR',  atkPct: 7000000,    color: '#facc15', bg: 'linear-gradient(135deg,#ca8a04,#713f12)' },
    { minPts: 55, grade: 'SSS', atkPct: 700000,     color: '#c084fc', bg: 'linear-gradient(135deg,#9333ea,#581c87)' },
    { minPts: 50, grade: 'SS',  atkPct: 160000,     color: '#38bdf8', bg: 'linear-gradient(135deg,#0284c7,#1e3a8a)' },
    { minPts: 45, grade: 'SS',  atkPct: 80000,      color: '#38bdf8', bg: 'linear-gradient(135deg,#0284c7,#1e3a8a)' },
    { minPts: 40, grade: 'S',   atkPct: 26000,      color: '#4ade80', bg: 'linear-gradient(135deg,#16a34a,#064e3b)' },
    { minPts: 35, grade: 'S',   atkPct: 8000,       color: '#4ade80', bg: 'linear-gradient(135deg,#16a34a,#064e3b)' },
    { minPts: 30, grade: 'A',   atkPct: 4000,       color: '#60a5fa', bg: '#1e3a8a' },
    { minPts: 25, grade: 'A',   atkPct: 1400,       color: '#60a5fa', bg: '#1e3a8a' },
    { minPts: 20, grade: 'B',   atkPct: 800,        color: '#a78bfa', bg: '#3b0764' },
    { minPts: 15, grade: 'B',   atkPct: 400,        color: '#a78bfa', bg: '#3b0764' },
    { minPts: 10, grade: 'C',   atkPct: 200,        color: '#cbd5e1', bg: '#334155' },
    { minPts: 5,  grade: 'C',   atkPct: 100,        color: '#cbd5e1', bg: '#334155' },
    { minPts: 0,  grade: 'D',   atkPct: 0,          color: '#94a3b8', bg: '#1e293b' }
  ];

  const ENCHANT_AMP_RATES = [
    { val: -50, prob: 0.10 }, { val: -30, prob: 0.10 }, { val: -10, prob: 0.10 },
    { val: 10,  prob: 0.12 }, { val: 20,  prob: 0.12 }, { val: 30,  prob: 0.11 },
    { val: 40,  prob: 0.10 }, { val: 50,  prob: 0.09 }, { val: 60,  prob: 0.06 },
    { val: 70,  prob: 0.055 }, { val: 80, prob: 0.02 }, { val: 90,  prob: 0.015 },
    { val: 100, prob: 0.01 }
  ];

  const ENCHANT_SCROLL_META = {
    70: { prob: 0.70, pts: 2, cost: 1000,  name: '70% 스크롤', cls: 'success-70' },
    40: { prob: 0.40, pts: 3, cost: 2500,  name: '40% 스크롤', cls: 'success-40' },
    15: { prob: 0.15, pts: 5, cost: 10000, name: '15% 스크롤', cls: 'success-15' }
  };

  function getEnchantGradeInfo(finalPts) {
    for (const row of ENCHANT_GRADE_TABLE) {
      if (finalPts >= row.minPts) return row;
    }
    return ENCHANT_GRADE_TABLE[ENCHANT_GRADE_TABLE.length - 1];
  }

  function getAmpCumulativeProb(targetAmp) {
    if (targetAmp <= 0) return 1;
    let sum = 0;
    ENCHANT_AMP_RATES.forEach(r => { if (r.val >= targetAmp) sum += r.prob; });
    return sum;
  }

  function calculateEnchantExpected() {
    const resBox = document.getElementById('ench_calc_result_box');
    if (!resBox) return;

    const targetFinalPts = parseInt(document.getElementById('ench_calc_target_pts')?.value || '70', 10);
    const scrollKey = parseInt(document.getElementById('ench_calc_scroll_type')?.value || '15', 10);
    const stratVal = document.getElementById('ench_calc_use_reg')?.value || 'cut3';

    const curSucc = Math.max(0, Math.min(7, parseInt(document.getElementById('ench_cur_succ_cnt')?.value || '0', 10) || 0));
    const curBase = Math.max(0, Math.min(35, parseInt(document.getElementById('ench_cur_base_pts')?.value || '0', 10) || 0));
    const curFail = Math.max(0, Math.min(7 - curSucc, parseInt(document.getElementById('ench_cur_fail_cnt')?.value || '0', 10) || 0));
    const curAmp  = parseInt(document.getElementById('ench_cur_amp_pct')?.value || '0', 10) || 0;

    const holdFrag = Math.max(0, parseInt(document.getElementById('ench_hold_frag')?.value || '0', 10) || 0);
    const holdReg  = Math.max(0, parseInt(document.getElementById('ench_hold_reg')?.value || '0', 10) || 0);
    const holdAmp  = Math.max(0, parseInt(document.getElementById('ench_hold_amp')?.value || '0', 10) || 0);
    const dungeonFrag = Math.max(1, parseInt(document.getElementById('ench_dungeon_frag')?.value || '1000', 10) || 1000);

    const sc = ENCHANT_SCROLL_META[scrollKey] || ENCHANT_SCROLL_META[15];
    const remainSlots = Math.max(0, 7 - curSucc);
    const maxPossibleBase = curBase + remainSlots * sc.pts;
    const maxPossibleFinal = Math.floor(maxPossibleBase * 2.0);
    const targetGradeInfo = getEnchantGradeInfo(targetFinalPts);

    if (maxPossibleFinal < targetFinalPts) {
      resBox.innerHTML = `<div class="result-dashboard" style="border-color:#ef4444;">
 <div class="res-label"style="color:#fca5a5;">선택한 스크롤(${sc.name}, 칸당 +${sc.pts}점)로는 목표 점수(${targetFinalPts}점) 달성이 불가능합니다!</div>
        <div style="font-size:14px; color:#e2e8f0; margin-top:6px;">남은 ${remainSlots}칸을 모두 성공해도 기본 최대 <strong>${maxPossibleBase}점</strong> (증폭 +100% 시 최대 <strong>${maxPossibleFinal}점</strong>)입니다. 더 높은 등급의 스크롤(15% 또는 40%)을 선택해 주세요.</div>
      </div>`;
      return;
    }

    // 목표 최종 점수를 달성하기 위해 필요한 최소 증폭률(10% 단위) 역산
    const validAmps = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    let reqAmp = 100;
    for (const a of validAmps) {
      if (Math.floor(maxPossibleBase * (1 + a / 100)) >= targetFinalPts) { reqAmp = a; break; }
    }

    // 조기 포기 초기화 컷(k개↑) 정밀 DP 계산 헬퍼
    const calcEarlyStopReset = (targetK, pVal) => {
      const memo = {};
      const dp = (step, succ) => {
        const key = step + '_' + succ;
        if (memo[key]) return memo[key];
        const rem = 7 - step;
        if (succ + rem < targetK) return (memo[key] = [0, 0, 0]);
        if (step === 7) return (memo[key] = [1, 0, succ]);
        const s = dp(step + 1, succ + 1);
        const f = dp(step + 1, succ);
        return (memo[key] = [
          pVal * s[0] + (1 - pVal) * f[0],
          1 + pVal * s[1] + (1 - pVal) * f[1],
          pVal * s[2] + (1 - pVal) * f[2]
        ]);
      };
      const [probPass, expAttRun, expSuccPass] = dp(0, 0);
      const condSucc = expSuccPass / probPass;
      const remFill = 7 - condSucc;
      const totalAtt = (expAttRun / probPass) + (remFill / pVal);
      const totalWhite = remFill / pVal;
      return { totalAtt, totalWhite, probPass };
    };

    const isFreshStart = (curSucc === 0 && curFail === 0);
    let expAttempts = 0, expFragments = 0, expRegScrolls = 0;
    let stratNote = '';

    if (stratVal.startsWith('cut') && isFreshStart) {
      const targetK = parseInt(stratVal.replace('cut', ''), 10) || 3;
      const r = calcEarlyStopReset(targetK, sc.prob);
      expAttempts = r.totalAtt;
      expFragments = expAttempts * sc.cost;
      expRegScrolls = r.totalWhite;
      stratNote = `${targetK}개↑ 조기포기 (1판 ${(r.probPass * 100).toFixed(2)}%)`;
    } else if (stratVal !== '0') {
      expAttempts = remainSlots * (1 / sc.prob);
      expFragments = expAttempts * sc.cost;
      expRegScrolls = curFail + remainSlots * ((1 - sc.prob) / sc.prob);
      stratNote = (curFail > 0 || curSucc > 0)
        ? `현재 실패 ${curFail}칸 + 예상 실패 ${(expRegScrolls - curFail).toFixed(1)}회`
        : '초기화 없이 처음부터 회귀 직진';
    } else {
      const fullResetAtt = 7 / Math.pow(sc.prob, 7);
      if (remainSlots === 0) {
        expAttempts = 0;
      } else if (curFail > 0) {
        expAttempts = fullResetAtt;
      } else {
        expAttempts = remainSlots + (1 - Math.pow(sc.prob, remainSlots)) * fullResetAtt;
      }
      expFragments = expAttempts * sc.cost;
      expRegScrolls = 0;
      stratNote = '무회귀 초기화 반복';
    }

    const ampCumProb = getAmpCumulativeProb(reqAmp);
    const expAmpScrolls = (curAmp >= reqAmp || reqAmp <= 0) ? 0 : (1 / ampCumProb);

    const netFrag = Math.max(0, Math.round(expFragments) - holdFrag);
    const netReg  = Math.max(0, Math.ceil(expRegScrolls) - holdReg);
    const netAmp  = Math.max(0, Math.ceil(expAmpScrolls) - holdAmp);

    const dungeonRunsByFrag = Math.ceil(netFrag / dungeonFrag);
    const dungeonRunsByReg  = netReg * 100;  // 흰색 드롭 1% 고정
    const dungeonRunsByAmp  = netAmp * 40;   // 보라 드롭 2.5% 고정

    resBox.innerHTML = `<div class="result-dashboard">
      <div class="res-label">[${targetGradeInfo.grade} 등급 · ${targetFinalPts}점 (+${formatKoreanNumber(targetGradeInfo.atkPct)}%)] 달성 평균 기댓값</div>
      <div class="res-value" style="color:${targetGradeInfo.color};">스크롤 조각 약 ${formatKoreanNumber(netFrag)}개</div>
      <div style="font-size:13.5px; color:#cbd5e1; margin-bottom:14px;">
        권장 세팅 목표: <strong>기본 인챈트 ${maxPossibleBase}점</strong> (${sc.name} ${remainSlots}칸 성공) × <strong>점수 증폭 +${reqAmp}% 이상</strong> (등장 확률 ${(ampCumProb * 100).toFixed(1)}%)
      </div>
      <div class="grid-3" style="text-align:center;">
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #fbbf24; border-radius:12px; padding:12px;">
 <div style="font-size:12px; color:#fde68a; font-weight:800;">총 필요 스크롤 조각 (보유 차감)</div>
          <div style="font-size:21px; font-weight:900; color:#fde047; margin:4px 0;">${netFrag.toLocaleString()}개</div>
          <div style="font-size:11.5px; color:#94a3b8;">평균 강화 시도: 약 ${expAttempts.toFixed(1)}회 (던전 ${dungeonRunsByFrag.toLocaleString()}소탕)</div>
        </div>
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #e2e8f0; border-radius:12px; padding:12px;">
 <div style="font-size:12px; color:#f8fafc; font-weight:800;">필요 회귀 스크롤 (흰색·실패복구)</div>
          <div style="font-size:21px; font-weight:900; color:#ffffff; margin:4px 0;">약 ${expRegScrolls.toFixed(1)}개 <small style="font-size:13px; color:#94a3b8;">(부족 ${netReg}개)</small></div>
          <div style="font-size:11.5px; color:#94a3b8;">${stratNote} · 흰색 1% 기준 ${dungeonRunsByReg.toLocaleString()}소탕</div>
        </div>
        <div style="background:rgba(15,23,42,0.85); border:1.5px solid #c084fc; border-radius:12px; padding:12px;">
 <div style="font-size:12px; color:#e9d5ff; font-weight:800;">필요 증폭 스크롤 (보라·+${reqAmp}% 목표)</div>
          <div style="font-size:21px; font-weight:900; color:#d8b4fe; margin:4px 0;">약 ${expAmpScrolls.toFixed(1)}개 <small style="font-size:13px; color:#94a3b8;">(부족 ${netAmp}개)</small></div>
          <div style="font-size:11.5px; color:#94a3b8;">+${reqAmp}% 이상 확률 ${(ampCumProb * 100).toFixed(1)}% · 보라 2.5% 기준 ${dungeonRunsByAmp.toLocaleString()}소탕</div>
        </div>
      </div>
    </div>`;
  }

  // ==================== 심연장비 인챈트 인게임 미니게임 시뮬레이터 상태 & 로직 ====================
  const ENCH_PARTS_LIST = ['상의', '하의', '신발', '반지', '목걸이', '엠블렘'];
  let enchSimCurPartIdx = 0;
  let enchSimMode = 'enhance'; // 'enhance' | 'amp'
  let enchSimSelectedScroll = 15; // 70 | 40 | 15 | 'reg'
  let enchSimSpent = { frag: 0, reg: 0, amp: 0 };
  let enchSimPartData = ENCH_PARTS_LIST.map(() => ({
    slots: [null, null, null, null, null, null, null], // { status:'success'|'fail', type:70|40|15, pts:2|3|5 }
    ampPct: 0
  }));

  function initEnchantSystemUI() {
    calculateEnchantExpected();
    renderEnchantReferenceTables();
    renderEnchantSimulatorAll();
  }

  function renderEnchantReferenceTables() {
    const box = document.getElementById('ench_reference_tables_box');
    if (!box || box.innerHTML.trim() !== '') return;
    const gradeRows = [...ENCHANT_GRADE_TABLE].reverse().map(r => `
      <tr>
        <td><span class="ench-grade-pill" style="background:${r.bg}; color:#fff;">${r.grade}</span></td>
        <td style="font-weight:800; color:#fde047;">${r.minPts}점 이상</td>
        <td style="font-weight:800; color:#38bdf8;">+${formatKoreanNumber(r.atkPct)}% <small style="color:#64748b;">(${r.atkPct.toLocaleString()}%)</small></td>
      </tr>`).join('');

    const ampRows = ENCHANT_AMP_RATES.map(r => {
      const cum = (getAmpCumulativeProb(r.val) * 100).toFixed(1);
      return `<tr>
        <td style="font-weight:800; color:${r.val > 0 ? '#c084fc' : '#f87171'};">${r.val > 0 ? '+' + r.val : r.val}%</td>
        <td>${(r.prob * 100).toFixed(1)}%</td>
        <td style="color:#fde047; font-weight:700;">${r.val > 0 ? cum + '% (평균 ' + (1 / getAmpCumulativeProb(r.val)).toFixed(1) + '회)' : '-'}</td>
      </tr>`;
    }).join('');

    box.innerHTML = `
      <div class="custom-table-container"><table class="custom-table" style="font-size:12.5px;"><thead><tr><th>등급</th><th>최종 점수</th><th>부위 인챈트 공격력(%)</th></tr></thead><tbody>${gradeRows}</tbody></table></div>
      <div class="custom-table-container"><table class="custom-table" style="font-size:12.5px;"><thead><tr><th>증폭 수치</th><th>단일 등장 확률</th><th>해당 수치 이상 누적 확률</th></tr></thead><tbody>${ampRows}</tbody></table></div>
    `;
  }

  function selectEnchantSimPart(idx) {
    enchSimCurPartIdx = idx;
    renderEnchantSimulatorAll();
  }

  function switchEnchantSimMode(mode) {
    enchSimMode = mode;
    renderEnchantSimulatorAll();
  }

  function selectEnchantSimScroll(scType) {
    enchSimSelectedScroll = scType;
    renderEnchantSimulatorAll();
  }

  function useEnchantScrollInSim() {
    const pData = enchSimPartData[enchSimCurPartIdx];
    const msgEl = document.getElementById('ench_sim_action_msg');

    if (enchSimMode === 'enhance') {
      if (enchSimSelectedScroll === 'reg') {
        const failIdx = pData.slots.findIndex(s => s && s.status === 'fail');
        if (failIdx === -1) {
 if (msgEl) { msgEl.style.color = '#f87171'; msgEl.innerText = '복구할 실패(실패) 슬롯이 없습니다!'; }
          return;
        }
        pData.slots[failIdx] = null;
        enchSimSpent.reg++;
 if (msgEl) { msgEl.style.color = '#6ee7b7'; msgEl.innerText = `회귀 스크롤 사용! ${failIdx + 1}번 슬롯의 실패 기록을 복구했습니다.`; }
        renderEnchantSimulatorAll();
        return;
      }

      const emptyIdx = pData.slots.findIndex(s => s === null);
      if (emptyIdx === -1) {
 if (msgEl) { msgEl.style.color = '#f87171'; msgEl.innerText = '7칸을 모두 시도했습니다! [회귀 스크롤]로 실패를 복구하거나 [초기화]하세요.'; }
        return;
      }

      const sc = ENCHANT_SCROLL_META[enchSimSelectedScroll] || ENCHANT_SCROLL_META[15];
      enchSimSpent.frag += sc.cost;
      const isSucc = Math.random() < sc.prob;
      if (isSucc) {
        pData.slots[emptyIdx] = { status: 'success', type: enchSimSelectedScroll, pts: sc.pts };
 if (msgEl) { msgEl.style.color = '#4ade80'; msgEl.innerText = `[${sc.name}] 강화 성공! (${emptyIdx + 1}번 슬롯 +${sc.pts}점 획득!)`; }
      } else {
        pData.slots[emptyIdx] = { status: 'fail', type: enchSimSelectedScroll, pts: 0 };
 if (msgEl) { msgEl.style.color = '#f87171'; msgEl.innerText = `[${sc.name}] 강화 실패... (${emptyIdx + 1}번 슬롯 실패 표시 — 클릭 시 회귀 복구)`; }
      }
      renderEnchantSimulatorAll();
    } else {
      // 증폭 스크롤 굴리기
      enchSimSpent.amp++;
      const r = Math.random();
      let acc = 0, rolledVal = -50;
      for (const item of ENCHANT_AMP_RATES) {
        acc += item.prob;
        if (r <= acc) { rolledVal = item.val; break; }
      }
      if (rolledVal > pData.ampPct) {
        const old = pData.ampPct;
        pData.ampPct = rolledVal;
 if (msgEl) { msgEl.style.color = '#c084fc'; msgEl.innerText = `증폭 대성공! 점수 증폭률이 +${old}% ➔ +${rolledVal}%로 상승했습니다!`; }
      } else {
 if (msgEl) { msgEl.style.color = '#94a3b8'; msgEl.innerText = `증폭 결과 [${rolledVal >0 ? '+'+ rolledVal : rolledVal}%] — 기존(+${pData.ampPct}%) 이하라 적용되지 않고 기존 수치가 유지됩니다.`; }
      }
      renderEnchantSimulatorAll();
    }
  }

  function recoverFailedSlotByClick(slotIdx) {
    const pData = enchSimPartData[enchSimCurPartIdx];
    if (!pData.slots[slotIdx] || pData.slots[slotIdx].status !== 'fail') return;
    pData.slots[slotIdx] = null;
    enchSimSpent.reg++;
    const msgEl = document.getElementById('ench_sim_action_msg');
 if (msgEl) { msgEl.style.color = '#6ee7b7'; msgEl.innerText = `회귀 스크롤 1개 사용! 클릭한 ${slotIdx + 1}번 실패(실패) 슬롯을 즉시 복구했습니다.`; }
    renderEnchantSimulatorAll();
  }

  function autoCompleteEnchant35() {
    const pData = enchSimPartData[enchSimCurPartIdx];
    const sc = ENCHANT_SCROLL_META[15];
    let tries = 0, regressions = 0;
    for (let i = 0; i < 7; i++) {
      if (pData.slots[i] && pData.slots[i].status === 'success' && pData.slots[i].pts === 5) continue;
      if (pData.slots[i] && pData.slots[i].status === 'fail') { pData.slots[i] = null; regressions++; enchSimSpent.reg++; }
      while (true) {
        tries++;
        enchSimSpent.frag += sc.cost;
        if (Math.random() < sc.prob) {
          pData.slots[i] = { status: 'success', type: 15, pts: 5 };
          break;
        } else {
          regressions++;
          enchSimSpent.reg++;
        }
      }
    }
    const msgEl = document.getElementById('ench_sim_action_msg');
    if (msgEl) {
      msgEl.style.color = '#fde047';
 msgEl.innerText = `35점 만점 달성 완료! (이번 자동완성에서 15% 스크롤 ${tries}회 · 회귀 스크롤 ${regressions}개 소모)`;
    }
    renderEnchantSimulatorAll();
  }

  function autoRollEnchantAmpUntil(targetAmp) {
    const pData = enchSimPartData[enchSimCurPartIdx];
    const msgEl = document.getElementById('ench_sim_action_msg');
    if (pData.ampPct >= targetAmp) {
      if (msgEl) { msgEl.style.color = '#fde047'; msgEl.innerText = `이미 +${pData.ampPct}%로 목표(+${targetAmp}%) 이상입니다!`; }
      return;
    }
    let rolls = 0;
    while (pData.ampPct < targetAmp && rolls < 2000) {
      rolls++;
      enchSimSpent.amp++;
      const r = Math.random();
      let acc = 0, rolledVal = -50;
      for (const item of ENCHANT_AMP_RATES) {
        acc += item.prob;
        if (r <= acc) { rolledVal = item.val; break; }
      }
      if (rolledVal > pData.ampPct) pData.ampPct = rolledVal;
    }
    if (msgEl) {
      msgEl.style.color = '#c084fc';
 msgEl.innerText = `증폭 스크롤 ${rolls}개 연속 사용 ➔ 최종 증폭률 [+${pData.ampPct}%] 달성!`;
    }
    renderEnchantSimulatorAll();
  }

  function resetEnchantSimCurrentPart() {
    enchSimPartData[enchSimCurPartIdx] = { slots: [null, null, null, null, null, null, null], ampPct: 0 };
    const msgEl = document.getElementById('ench_sim_action_msg');
 if (msgEl) { msgEl.style.color = '#fca5a5'; msgEl.innerText = `[${ENCH_PARTS_LIST[enchSimCurPartIdx]}] 프리셋의 강화와 증폭이 모두 초기화되었습니다.`; }
    renderEnchantSimulatorAll();
  }

  function resetEnchantSimSpentCounter() {
    enchSimSpent = { frag: 0, reg: 0, amp: 0 };
    renderEnchantSimulatorAll();
  }

  function renderEnchantSimulatorAll() {
    const pData = enchSimPartData[enchSimCurPartIdx];
    const partName = ENCH_PARTS_LIST[enchSimCurPartIdx];

    // 1. 부위 탭
    const tabsEl = document.getElementById('ench_sim_part_tabs');
    if (tabsEl) {
      tabsEl.innerHTML = ENCH_PARTS_LIST.map((name, idx) => {
        const pd = enchSimPartData[idx];
        const bPts = pd.slots.reduce((a, s) => a + (s ? s.pts : 0), 0);
        const fPts = Math.floor(bPts * (1 + pd.ampPct / 100));
        const gInfo = getEnchantGradeInfo(fPts);
        return `<button type="button" class="ench-part-btn ${idx === enchSimCurPartIdx ? 'active' : ''}" onclick="selectEnchantSimPart(${idx})">
          <div>${name} <span style="color:#4ade80;">+30</span></div>
          <div style="font-size:10px; color:${fPts > 0 ? gInfo.color : '#64748b'}; margin-top:2px;">${gInfo.grade} (${fPts}점)</div>
        </button>`;
      }).join('');
    }

    // 2. 7칸 슬롯
    const slotsEl = document.getElementById('ench_sim_7slots');
    if (slotsEl) {
      slotsEl.innerHTML = pData.slots.map((s, idx) => {
 if (!s) return `<div class="ench-slot-cell"><span style="font-size:18px; opacity:0.35;"></span><span style="font-size:9.5px; color:#64748b;">${idx + 1}번</span></div>`;
        if (s.status === 'fail') {
 return `<div class="ench-slot-cell failed"onclick="recoverFailedSlotByClick(${idx})"title="클릭 시 회귀 스크롤 1개를 사용해 즉시 복구합니다!"><span style="font-size:18px;"></span><span style="font-size:9px; color:#fecdd3;">클릭복구</span></div>`;
        }
 return `<div class="ench-slot-cell success-${s.type}"><span style="font-size:14px;">${s.type}%</span><span style="font-size:10.5px; margin-top:2px;">+${s.pts}점</span></div>`;
      }).join('');
    }

    const ampDisp = document.getElementById('ench_sim_amp_display');
    if (ampDisp) ampDisp.innerText = `+${pData.ampPct}%`;

    // 3. 모드 버튼 & 컨트롤 영역
    const btnEnh = document.getElementById('ench_sim_mode_enh');
    const btnAmp = document.getElementById('ench_sim_mode_amp');
    if (btnEnh && btnAmp) {
      const isEnh = (enchSimMode === 'enhance');
      btnEnh.style.background = isEnh ? '#1d4ed8' : '#162033';
      btnEnh.style.borderColor = isEnh ? '#60a5fa' : '#334155';
      btnEnh.style.color = isEnh ? '#ffffff' : '#94a3b8';
      btnAmp.style.background = !isEnh ? '#7e22ce' : '#162033';
      btnAmp.style.borderColor = !isEnh ? '#c084fc' : '#334155';
      btnAmp.style.color = !isEnh ? '#ffffff' : '#94a3b8';
    }

    const ctrlArea = document.getElementById('ench_sim_control_area');
    if (ctrlArea) {
      if (enchSimMode === 'enhance') {
        const curSc = ENCHANT_SCROLL_META[enchSimSelectedScroll];
        const costTxt = enchSimSelectedScroll === 'reg' ? '회귀 스크롤 1개' : `스크롤 조각 ${(curSc?.cost || 10000).toLocaleString()}개`;
        ctrlArea.innerHTML = `
          <div class="ench-scroll-picker">
            <div class="ench-scroll-card ${enchSimSelectedScroll===70?'selected':''}" onclick="selectEnchantSimScroll(70)">
 <div style="font-size:18px;"></div><div style="font-size:12.5px; font-weight:900; color:#86efac;">70%</div><div style="font-size:10px; color:#cbd5e1;">+2점 · 1,000조각</div>
            </div>
            <div class="ench-scroll-card ${enchSimSelectedScroll===40?'selected':''}" onclick="selectEnchantSimScroll(40)">
 <div style="font-size:18px;"></div><div style="font-size:12.5px; font-weight:900; color:#7dd3fc;">40%</div><div style="font-size:10px; color:#cbd5e1;">+3점 · 2,500조각</div>
            </div>
            <div class="ench-scroll-card ${enchSimSelectedScroll===15?'selected':''}" onclick="selectEnchantSimScroll(15)">
 <div style="font-size:18px;"></div><div style="font-size:12.5px; font-weight:900; color:#fde047;">15%</div><div style="font-size:10px; color:#cbd5e1;">+5점 · 1만조각</div>
            </div>
            <div class="ench-scroll-card ${enchSimSelectedScroll==='reg'?'selected':''}" onclick="selectEnchantSimScroll('reg')">
 <div style="font-size:18px;"></div><div style="font-size:12px; font-weight:900; color:#ffffff;">회귀</div><div style="font-size:10px; color:#fca5a5;">실패() 복구</div>
            </div>
          </div>
          <button type="button" onclick="useEnchantScrollInSim()" style="width:100%; background:linear-gradient(135deg, #f59e0b 0%, #b45309 100%); border:1.5px solid #fef08a; color:#ffffff; font-weight:900; font-size:14px; padding:11px; border-radius:10px; cursor:pointer; box-shadow:0 4px 14px rgba(245,158,11,0.4);">
            스크롤 사용 (${costTxt})
          </button>`;
      } else {
        ctrlArea.innerHTML = `
          <div style="background:#162033; border:1px solid #475569; border-radius:10px; padding:10px; margin:10px 0; font-size:12px; color:#e2e8f0; text-align:center;">
 <strong>증폭 스크롤:</strong>-50% ~ +100% 중 무작위 등장<br>
            <span style="color:#c084fc; font-size:11px;">(현재 +${pData.ampPct}%보다 낮게 나오면 실패 처리되어 기존 최고 증폭률이 유지됩니다!)</span>
          </div>
          <button type="button" onclick="useEnchantScrollInSim()" style="width:100%; background:linear-gradient(135deg, #9333ea 0%, #581c87 100%); border:1.5px solid #e9d5ff; color:#ffffff; font-weight:900; font-size:14px; padding:10px; border-radius:10px; cursor:pointer; margin-bottom:8px; box-shadow:0 4px 14px rgba(147,51,234,0.45);">
 증폭 스크롤 1회 사용
          </button>
          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px;">
 <button type="button"onclick="autoRollEnchantAmpUntil(60)"style="background:#1e293b; border:1px solid #a855f7; color:#e9d5ff; font-size:11px; font-weight:800; padding:6px 4px; border-radius:7px; cursor:pointer;">+60% (SSS)</button>
 <button type="button"onclick="autoRollEnchantAmpUntil(80)"style="background:#1e293b; border:1px solid #38bdf8; color:#bae6fd; font-size:11px; font-weight:800; padding:6px 4px; border-radius:7px; cursor:pointer;">+80% (SR)</button>
 <button type="button"onclick="autoRollEnchantAmpUntil(90)"style="background:#1e293b; border:1px solid #e879f9; color:#f5d0fe; font-size:11px; font-weight:800; padding:6px 4px; border-radius:7px; cursor:pointer;">+90% (SSR)</button>
 <button type="button"onclick="autoRollEnchantAmpUntil(100)"style="background:#3b0764; border:1px solid #fde047; color:#fef08a; font-size:11px; font-weight:900; padding:6px 4px; border-radius:7px; cursor:pointer;">+100% (UR)</button>
          </div>`;
      }
    }

    // 4. 우측 인챈트 정보 업데이트
    const basePts = pData.slots.reduce((a, s) => a + (s ? s.pts : 0), 0);
    const finalPts = Math.floor(basePts * (1 + pData.ampPct / 100));
    const gInfo = getEnchantGradeInfo(finalPts);

    const elBase = document.getElementById('ench_sim_info_base');
    const elAmp  = document.getElementById('ench_sim_info_amp');
    const elFin  = document.getElementById('ench_sim_info_final');
    const elStat = document.getElementById('ench_sim_info_stat');
    if (elBase) elBase.innerText = `${basePts}점 / 35점`;
    if (elAmp)  elAmp.innerText  = `+${pData.ampPct}%`;
    if (elFin)  elFin.innerHTML  = `<span class="ench-grade-pill" style="background:${gInfo.bg}; color:#fff; margin-right:6px;">${gInfo.grade}</span><strong style="color:#fde047; font-size:16px;">${finalPts}점</strong>`;
    if (elStat) elStat.innerText = `${partName} 인챈트 공격력(%) +${formatKoreanNumber(gInfo.atkPct)}%`;

    // 5. 누적 소모 재화 트래커
    const spFrag = document.getElementById('ench_sim_spent_frag');
    const spReg  = document.getElementById('ench_sim_spent_reg');
    const spAmp  = document.getElementById('ench_sim_spent_amp');
    if (spFrag) spFrag.innerText = `${formatKoreanNumber(enchSimSpent.frag)}개 (${enchSimSpent.frag.toLocaleString()})`;
    if (spReg)  spReg.innerText  = `${enchSimSpent.reg.toLocaleString()}개`;
    if (spAmp)  spAmp.innerText  = `${enchSimSpent.amp.toLocaleString()}개`;
  }
