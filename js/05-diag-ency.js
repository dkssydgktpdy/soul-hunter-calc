// =========================================================================
  // [SECTION 17] 구글 스타일 통합 검색 & 단일 클린 초기화
  // =========================================================================
  const GLOBAL_SEARCH_INDEX = [
    { title:"인게임 스크린샷 자동 스캐너 (v.1.0.0 · 스킬·영웅·룬·마법석·코어·보석)", cat:"스샷 자동입력", badge:"grade-ancient", keywords:"스크린샷 스샷 스캔 자동입력 OCR 사진 업로드 스킬 영웅 룬 마법석 코어 보석 인벤토리", action:()=>{ openScreenshotScanner('skill'); } },
 { title:"스킬 & 영웅 자동 추천 도우미 v.2.0.0 (유니온·상태이상·종결비교)", cat:"세팅 도우미", badge:"grade-eternal", keywords:"스킬 영웅 추천 덱 편성 자동추천 상태이상 화상 감전 혼돈 루비 세리아 케인 엘리시아 솔라리스 과성장", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-deck'); } },
 { title:"기본 특성(CP) 세팅 도우미 v.1.0.0 (기본 · 스킬 · 영웅 자동 배분)", cat:"세팅 도우미", badge:"grade-ancient", keywords:"기본특성 CP 특성 포인트 25 40 60 80 모든피해량 성장특성 사신 아크메이지 다크로드", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-btrait'); } },
 { title:"패시브 5슬롯 세팅 도우미 v.1.0.0 (0~5고패 · 300-1/310-1 알림)", cat:"세팅 도우미", badge:"grade-ancient", keywords:"패시브 5슬롯 도우미 고패 고대패시브 300-1 310-1 고대룡의둥지 강타의대가 마력광란 전투통솔 근원관통 원소창조 고대의기억", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-passive-helper'); } },
 { title:"수호신 도감 계산 도우미 v.1.0.0 (14종 달성도 & 목표 재화)", cat:"세팅 도우미", badge:"grade-eternal", keywords:"수호신 도감 백화린 적운영 녹티스 녹티아 카이온 오멘 카르미나 루시엘 아자엘 아우렐 녹티엘 세라핀 카밀라 연나래 달성도 증표 잠재 강화서", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-guardian-book'); } },
 { title:"몬스터 카드 세팅 도우미 v.1.0.0 (24종 & 시너지 최적화)", cat:"세팅 도우미", badge:"grade-legend", keywords:"몬스터카드 몬카 드라카르고 티그론 루파르그 카엘루스 아르고스 바르칸 프리기온 라스카 나크티스 절망의기사 시너지 공포 치명 진화 노련 지휘", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-mcard'); } },
 { title:"영원 장비 연마 실전 미니게임 시뮬레이터 (0~20강)", cat:"확률 계산기", badge:"grade-ancient", keywords:"연마 미니게임 영원 대낫 오브 장식 강화 시뮬레이터 하락방지", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-refine'); } },
    { title:"[종합 공략] 보물던전 1·2·3차 재화 사용처 총정리", cat:"종합 공략", badge:"grade-eternal", keywords:"보물던전 보던 1차 2차 사용처 속성강화 수호신 정령 드래곤문양 블루다이아", action:()=>{ openEncyclopediaArticle('ency_treasure_usage'); } },
    { title:"[종합 공략] 상점 & 이벤트 교환소 구매 우선순위 (HOT 필수)", cat:"종합 공략", badge:"grade-legend", keywords:"상점 이벤트 교환소 각성석 HOT 무기교환권 종언의탑 마일리지 고대주화 심연교환소", action:()=>{ openEncyclopediaArticle('ency_shop_priority'); } },
    { title:"[종합 공략] 수호신 돌파 · 도감작(3/6/9/10) · 잠재 10단위 공략", cat:"종합 공략", badge:"grade-eternal", keywords:"수호신 도감작 잠재능력 백화린 적운영 녹티스 녹티아 카이온 오멘 카르미나 루시엘 미라", action:()=>{ openEncyclopediaArticle('ency_guardian'); } },
    { title:"[종합 공략] 드래곤 문양 공략 (일반 vs 2배 확률 & 리세마라)", cat:"종합 공략", badge:"grade-mythic", keywords:"드래곤 문양 일반강화 재료2배 확률 9단계 10단계 화염 대지 바람 번개 어둠 숲 광명", action:()=>{ openEncyclopediaArticle('ency_dragon_glyph'); } },
    { title:"[종합 공략] 몬스터 카드 장착 & 시너지 완벽 공략", cat:"종합 공략", badge:"grade-unique", keywords:"몬스터 카드 드라카르고 루파르그 티그론 카엘루스 바르칸 프리기온 라스카 나크티스 시너지 공포 진화 치명", action:()=>{ openEncyclopediaArticle('ency_monster_card'); } },
    { title:"[종합 공략] 심연 장비 · 슬롯 +30강 · 각성 · 심연 장식 4종", cat:"종합 공략", badge:"grade-ancient", keywords:"심연장비 유니크옵션 타속성 슬롯강화 30강 각성 심연장식 해 달 별 숲 룬합성", action:()=>{ openEncyclopediaArticle('ency_abyss_equip'); } },
    { title:"[종합 공략] 일반 장비 · 문장 · 장비 증폭(+10강) & 재련", cat:"종합 공략", badge:"grade-advanced", keywords:"장비 대낫 강타 문장 증폭 10강 5배 재련 초월 어빌리티", action:()=>{ openEncyclopediaArticle('ency_equip_basic'); } },
    { title:"[종합 공략] 던전 소탕 & 열쇠 존버 타이밍 (1차·2차·수호신)", cat:"종합 공략", badge:"grade-legend", keywords:"뉴비 던전 소탕 열쇠 존버 시련의탑 극한의탑 보물던전 수호신던전", action:()=>{ openEncyclopediaArticle('ency_dungeon_sweep'); } },
    { title:"[종합 공략] 캐릭터 성장 기초 (훈련 · 특성 CP · 속성 · 가호)", cat:"종합 공략", badge:"grade-eternal", keywords:"성장 공략 훈련 특성 CP 속성강화 가호 어빌리티 VIP 멤버십", action:()=>{ openEncyclopediaArticle('ency_growth_basic'); } },
    { title:"[종합 공략] 뉴비 초반 직업 · 블루다이아 · 픽업 기초", cat:"종합 공략", badge:"grade-ancient", keywords:"뉴비 초반 사신 직변 블루다이아 픽업 공용 직업 속성", action:()=>{ openEncyclopediaArticle('ency_newbie_start'); } },
    { title:"내 세팅 진단 & 스테이지 돌파 예측기 (1-1~1810-50)", cat:"진단 시뮬레이터", badge:"grade-eternal", keywords:"스테이지 보스 체력 방어력 돌파 몇배 세팅 비교 내세팅 고칠게 룬 소울 특성 예측", action:()=>{ openStageDiagView(); } },
 { title:"룬 & 마법석 도우미 v.2.0.0 (10칸 + 마법석 64종 통합)", cat:"세팅 도우미", badge:"grade-immortal", keywords:"룬 마법석 통합 도우미 64종 방어구 반지 목걸이 엠블렘 심연장식 무기 천상 명황 과성장 마녀 토테미즘", action:()=>{ switchMainMode('helpers'); openRuneHelperView(); } },
 { title:"소울커넥트 코어 선택 도우미 v.1.4.0", cat:"세팅 도우미", badge:"grade-ancient", keywords:"소울커넥트 코어 보석 하크확 하크피 도감 승급전 보스전 32P 28P", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-connect'); } },
 { title:"유니온 세팅 도우미 v.1.1.0 (스킬·영웅)", cat:"세팅 도우미", badge:"grade-unique", keywords:"유니온 스킬유니온 영웅유니온 특수슬롯 일반슬롯 보라칸 500점 2000점 시너지", action:()=>{ switchMainMode('helpers'); openDeepCalculator('tab-union'); } },
 { title:"1차 전직 특성 자동 추천 도우미 (Lv.1~150)", cat:"세팅 도우미", badge:"grade-ancient", keywords:"1차 전직 특성 도우미 강화강타 각성기봉인 강타타수감소 버프효과", action:()=>{ switchMainMode('helpers'); openTraitHelperFromHub(); changeTraitTabStep(1); } },
 { title:"2차 전직 특성 표식 & 크리티컬 트리 도우미 (Lv.1~180)", cat:"세팅 도우미", badge:"grade-legend", keywords:"2차 전직 특성 도우미 표식 크리티컬 2차저주 포인트 TP", action:()=>{ switchMainMode('helpers'); openTraitHelperFromHub(); changeTraitTabStep(2); } },
 { title:"3차 전직 특화 트리 도우미 (Lv.0~40)", cat:"세팅 도우미", badge:"grade-mythic", keywords:"3차 전직 특화 도우미 속성버프 중첩 전환", action:()=>{ switchMainMode('helpers'); openTraitHelperFromHub(); changeTraitTabStep(3); } },
 { title:"4차 전직 소울 링크 도우미 (슈프림 · 그림리퍼 · 소울이터)", cat:"세팅 도우미", badge:"grade-legend", keywords:"4차 전직 소울링크 슈프림 그림리퍼 소울이터 아크메이지 사신 다크로드 오버로드 백운귀 운명전환 초가속 영원한일격 사신의수확 연쇄강타 주기전환 한계초월 각성증폭", action:()=>{ switchMainMode('helpers'); openTraitHelperFromHub(); changeTraitTabStep(4); } },
 { title:"5,000렙 뉴비 극초반 스킬 & 영웅 추천 빌드", cat:"세팅 가이드", badge:"grade-legend", keywords:"뉴비 극초반 5000렙 입문 전투태세 집중모드 오로라 나찰 바토리", action:()=>{ switchMainMode('guides'); openSpecialGuideDetail('early'); } },
 { title:"각성 우선순위 & 0~5고패 패시브 도우미 v.1.2.0", cat:"세팅 도우미", badge:"grade-ancient", keywords:"각성 우선순위 고대패시브 고패 슬롯 교체표 3각 순위 5고패 원소창조 고대의기억", action:()=>{ openAwakeningHelperFromHub(); } },
 { title:"사신 ➔ 아크메이지(미스틱) 전환 가이드", cat:"세팅 가이드", badge:"grade-ancient", keywords:"사신 아크메이지 미스틱 제네시스 직변 전환 타이밍", action:()=>{ switchMainMode('guides'); openSpecialGuideDetail('transition'); } },
 { title:"내가 사신에서 아크메이지로 갈아탈 수 있을까? (v.1.0.0)", cat:"세팅 도우미", badge:"grade-eternal", keywords:"사신 아크메이지 갈아탈 전환 진단 판정기 유니온 소울커넥트", action:()=>{ openTransitionCheckerFromHub(); } },
 { title:"직업·속성별 스킬 & 영웅 종합 공략 (1차~4차)", cat:"세팅 가이드", badge:"grade-legend", keywords:"스킬 영웅 종합 공략 세팅 사신 아크메이지 오버로드 다크로드 오버드라이브 플레어필라 볼트스파이럴 블랙베일 블레이즈이럽션 플라즈마이럽션 어비스이럽션 화련 청운 자월 셀렌 나리타 엘리시아 솔라리스 카엔 카엘 백운귀", action:()=>{ switchMainMode('guides'); openCategoryGuideDirect('job_build'); } },
 { title:"속성별 정령 5단계 세팅 가이드", cat:"세팅 가이드", badge:"grade-eternal", keywords:"정령 세팅 피라 루미아 녹시아 홍련 라이자 릴리스 아인 헤라 베스타 라바나", action:()=>{ switchMainMode('guides'); openCategoryGuideDirect('spirit'); } },
 { title:"1·2·3·4차 전직 재화(정수·열쇠) 계산기 (종언의 탑 포함)", cat:"확률 계산기", badge:"grade-ancient", keywords:"1차 2차 3차 4차 전직 재화 시련의정수 극한의정수 절망의정수 종언의정수 종언의탑 보물던전 열쇠", action:()=>{ openGrowthResourceCalculator('job4'); } },
 { title:"드래곤 육성 & 승급 재화(열쇠) 계산기", cat:"확률 계산기", badge:"grade-legend", keywords:"드래곤 영혼 승급 20레벨 40레벨 60레벨 80레벨 드래곤던전 열쇠", action:()=>{ openGrowthResourceCalculator('dragon'); } },
 { title:"수호신 돌파 · 잠재능력 · 강화서 재화 계산기", cat:"확률 계산기", badge:"grade-eternal", keywords:"수호신 돌파 증표 잠재강화석 등불 강화서 레벨업 수호신의던전 소탕권 보물던전2", action:()=>{ openGrowthResourceCalculator('guardian'); } },
 { title:"영원 장비 연마 기댓값 & 재화 계산기", cat:"확률 계산기", badge:"grade-ancient", keywords:"영원 장비 연마 대낫 오브 장식 영원의돌 하락방지 마르코프", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-refine'); } },
 { title:"영원 장비 옵션 변환 (심연정수) 계산기", cat:"확률 계산기", badge:"grade-mythic", keywords:"영원 장비 옵션 변환 심연정수 SSS SS 대낫 오브", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-orb'); } },
 { title:"고대 패시브 돌파 · 각성 재화 & 배율 계산기 (0돌~3각 · 고대의 돌)", cat:"확률 계산기", badge:"grade-ancient", keywords:"고대 패시브 돌파 각성 고대의돌 8만 15만 30만 고대룡의둥지 보물던전3 945000 5고패", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-passive-break'); } },
 { title:"고대 패시브 돌파 · 각성 총배율표 (0돌 20렙 ~ 3각 180렙)", cat:"확률 계산기", badge:"grade-legend", keywords:"고대 패시브 배율표 마력광란 전투통솔 강타의대가 불길의지배 근원관통 원소창조 고대의기억", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-passive-mult'); } },
 { title:"고대 패시브 구간별 상승배율 & 가성비 비교표 (1각·2각·3각 점프)", cat:"확률 계산기", badge:"grade-mythic", keywords:"고패 각성 배율 1각 2각 3각 몇배 가성비 상승배율 비교표", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-passive-step'); } },
 { title:"고대 패시브 제작 & 각성석 파밍 계산기", cat:"확률 계산기", badge:"grade-unique", keywords:"고대 패시브 계산기 강타의대가 마력광란 전투통솔 근원관통 불길의지배", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-passive'); } },
 { title:"각성 시너지 점수 & 공격력(%) 계산기", cat:"확률 계산기", badge:"grade-legend", keywords:"각성 시너지 점수 계산기 1각 600점 공격력", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-synergy'); } },
 { title:"가호(별·달·해·유성) & 원혼 어빌리티 주사위 계산기", cat:"확률 계산기", badge:"grade-eternal", keywords:"가호 별의가호 달의가호 해의가호 유성의가호 원혼 어빌리티 옵션주사위 옵공증", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-ability'); } },
 { title:"장비 소환 & 27슬롯 인벤토리 자동 합성 계산기", cat:"확률 계산기", badge:"grade-ancient", keywords:"장비 소환 뽑기 대낫 오브 장식 고대 1등급 합성", action:()=>{ switchMainMode('calcs'); openNewbieCalculator('equip'); } },
 { title:"패시브 / 스킬 / 영웅 / 정령 소환 기댓값 계산기", cat:"확률 계산기", badge:"grade-mythic", keywords:"소환 확률 픽업 통상 다이아 정령석 10돌파 70개", action:()=>{ switchMainMode('calcs'); openNewbieCalculator('skill'); } },
 { title:"심연장비 인챈트 기댓값 계산기 & 실전 미니게임 시뮬레이터", cat:"확률 계산기", badge:"grade-advanced", keywords:"심연장비 인챈트 강화 회귀 증폭 스크롤 조각 UR SSR SR 70점 인챈트던전", action:()=>{ switchMainMode('calcs'); openDeepCalculator('tab-enchant'); } },
 { title:"모바일 앱(홈 화면 바로가기) 설치 방법 안내", cat:"세팅 도우미", badge:"grade-ancient", keywords:"앱 설치 홈화면 바로가기 아이폰 갤럭시 사파리 크롬 PWA", action:()=>{ openPwaInstallModal(true); } }
  ];

  let omniActiveIdx = -1, omniFilteredList = [];
  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function highlightOmniMatch(text, q) { return q ? text.replace(new RegExp(`(${escapeRegExp(q)})`, 'gi'), `<span class="omni-hl">$1</span>`) : text; }

  function onGlobalOmniInput(val) {
    const q = val.trim(), clearBtn = document.getElementById('global_omni_clear'), dd = document.getElementById('global_omni_dropdown');
    if (clearBtn) clearBtn.style.display = q ? 'flex' : 'none';
    if (!q) { if (dd) dd.style.display = 'none'; omniFilteredList = []; omniActiveIdx = -1; return; }
    const lq = q.toLowerCase();
    omniFilteredList = GLOBAL_SEARCH_INDEX.filter(it => it.title.toLowerCase().includes(lq) || it.cat.toLowerCase().includes(lq) || it.keywords.toLowerCase().includes(lq));
    omniActiveIdx = omniFilteredList.length ? 0 : -1;
    renderGlobalOmniDropdown(q);
  }

  function renderGlobalOmniDropdown(q) {
    const dd = document.getElementById('global_omni_dropdown');
    if (!dd) return;
    dd.innerHTML = omniFilteredList.length === 0
      ? `<div style="padding:14px; text-align:center; color:#94a3b8; font-size:13px;">검색 결과가 없습니다.</div>`
      : omniFilteredList.map((it, idx) => `<div class="omni-item ${idx===omniActiveIdx?'active-item':''}" onclick="executeOmniItem(${idx})" onmouseenter="omniActiveIdx=${idx}"><div><div style="font-size:14px; font-weight:800; color:#f8fafc;">${highlightOmniMatch(it.title, q)}</div></div><span class="grade-badge ${it.badge}" style="white-space:nowrap; font-size:11px;">${it.cat} ➔</span></div>`).join('');
    dd.style.display = 'block';
  }

  function executeOmniItem(idx) {
    const it = omniFilteredList[idx];
    if (!it) return;
    document.getElementById('global_omni_dropdown').style.display = 'none';
    it.action();
  }

  function onGlobalOmniKeyDown(e) {
    const dd = document.getElementById('global_omni_dropdown');
    if (!dd || dd.style.display === 'none' || !omniFilteredList.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); omniActiveIdx = (omniActiveIdx + 1) % omniFilteredList.length; renderGlobalOmniDropdown(e.target.value.trim()); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); omniActiveIdx = (omniActiveIdx - 1 + omniFilteredList.length) % omniFilteredList.length; renderGlobalOmniDropdown(e.target.value.trim()); }
    else if (e.key === 'Enter') { e.preventDefault(); if (omniActiveIdx >= 0) executeOmniItem(omniActiveIdx); }
    else if (e.key === 'Escape') dd.style.display = 'none';
  }

  function clearGlobalOmniSearch() {
    const inp = document.getElementById('global_omni_input');
    if (inp) { inp.value = ''; onGlobalOmniInput(''); inp.focus(); }
  }

  document.addEventListener('click', e => {
    const wrap = document.getElementById('global_omni_search_wrap'), dd = document.getElementById('global_omni_dropdown');
    if (wrap && dd && !wrap.contains(e.target)) dd.style.display = 'none';
    const don = document.getElementById('header_donation_widget');
    if (don && !don.contains(e.target)) don.classList.remove('open-mobile');
  });

  // ==================== 모바일 기종 자동 인식 & 홈 화면 웹앱(PWA) 설치 유도 ====================
  const PWA_HIDE_STORAGE_KEY = 'shk_pwa_prompt_dismissed_v1';
  let deferredPwaPrompt = null;
  let currentPwaTab = 'android';

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
    if (document.getElementById('pwa_install_modal_overlay')?.style.display === 'flex') {
      switchPwaGuideTab(currentPwaTab);
    }
  });

  function detectUserDeviceForPwa() {
    const ua = navigator.userAgent || '';
    const isIPadOS = (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || isIPadOS;
    const isAndroid = /Android/i.test(ua);
    const isKakao = /KAKAOTALK/i.test(ua);
    const isSamsung = /SamsungBrowser/i.test(ua);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    return { isIOS, isAndroid, isKakao, isSamsung, isStandalone };
  }

  function triggerNativePwaInstall() {
    if (!deferredPwaPrompt) return;
    deferredPwaPrompt.prompt();
    deferredPwaPrompt.userChoice.then(() => {
      deferredPwaPrompt = null;
      closePwaInstallModal(true);
    });
  }

  function openAndroidChromeFromKakao() {
    const targetUrl = window.location.href.replace(/^https?:\/\//i, '');
    window.location.href = `intent://${targetUrl}#Intent;scheme=https;package=com.android.chrome;end`;
  }

  function switchPwaGuideTab(tab) {
    currentPwaTab = tab;
    const btnAnd = document.getElementById('pwa_tab_btn_android');
    const btnIos = document.getElementById('pwa_tab_btn_ios');
    if (btnAnd) {
      const act = (tab === 'android');
      btnAnd.style.background = act ? 'linear-gradient(135deg, #059669 0%, #047857 100%)' : 'transparent';
      btnAnd.style.borderColor = act ? '#6ee7b7' : 'transparent';
      btnAnd.style.color = act ? '#ffffff' : '#94a3b8';
    }
    if (btnIos) {
      const act = (tab === 'ios');
      btnIos.style.background = act ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' : 'transparent';
      btnIos.style.borderColor = act ? '#93c5fd' : 'transparent';
      btnIos.style.color = act ? '#ffffff' : '#94a3b8';
    }

    const body = document.getElementById('pwa_guide_dynamic_body');
    if (!body) return;
    const dev = detectUserDeviceForPwa();

    if (tab === 'ios') {
      const kakaoWarn = (dev.isIOS && dev.isKakao)
        ? `<div style="background:rgba(245,158,11,0.16); border:1.5px solid #fbbf24; border-radius:9px; padding:9px 11px; margin-bottom:10px; font-size:12px; color:#fef08a;">
            ${shkIco('warn','is-warn')}<strong>현재 카카오톡 내부 브라우저입니다!</strong><br>
            우측 하단 <strong>[⋯]</strong> 또는 공유 버튼을 눌러 <strong>[Safari로 열기]</strong>를 먼저 실행해 주세요.
          </div>`
        : '';
      body.innerHTML = `
        ${kakaoWarn}
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:flex-start; gap:10px;">
            <span style="background:#2563eb; color:#fff; font-weight:900; font-size:11.5px; padding:2px 8px; border-radius:6px; flex-shrink:0;">1단계</span>
            <div><strong>Safari(사파리)</strong> 브라우저 하단 중앙의 <strong style="color:#7dd3fc;">[공유]</strong> 아이콘
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="vertical-align:text-bottom; margin:0 2px;"><path d="M12 3V15M12 3L8 7M12 3L16 7" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V12" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>
              을 터치하세요.</div>
          </div>
          <div style="display:flex; align-items:flex-start; gap:10px;">
            <span style="background:#2563eb; color:#fff; font-weight:900; font-size:11.5px; padding:2px 8px; border-radius:6px; flex-shrink:0;">2단계</span>
            <div>메뉴를 살짝 위로 올려 <strong style="color:#fde047;">[홈 화면에 추가 +]</strong>를 누르고 우측 상단 <strong>[추가]</strong>를 누르면 완료!</div>
          </div>
        </div>
      `;
    } else {
      const kakaoBtn = (dev.isAndroid && dev.isKakao)
        ? `<div style="background:rgba(245,158,11,0.15); border:1.5px solid #fbbf24; border-radius:10px; padding:10px 12px; margin-bottom:10px; font-size:12px; color:#fef08a;">
            ${shkIco('warn','is-warn')}<strong>카카오톡 내부 브라우저에서는 홈 화면 추가가 제한됩니다.</strong> 아래 버튼을 누르면 크롬으로 즉시 열립니다!
 <button type="button"onclick="openAndroidChromeFromKakao()"style="width:100%; margin-top:8px; background:linear-gradient(135deg, #f59e0b 0%, #d97706 100%); border:1px solid #fef08a; color:#fff; font-weight:900; font-size:12.5px; padding:8px 10px; border-radius:8px; cursor:pointer;">크롬(Chrome)으로 바로 열기 ➔</button>
          </div>`
        : '';
      const oneClickBtn = deferredPwaPrompt
 ? `<button type="button"onclick="triggerNativePwaInstall()"style="width:100%; margin-bottom:12px; background:linear-gradient(135deg, #10b981 0%, #059669 100%); border:1.5px solid #a7f3d0; color:#ffffff; font-weight:900; font-size:13.5px; padding:11px 14px; border-radius:10px; cursor:pointer; box-shadow:0 4px 15px rgba(16,185,129,0.45);">원클릭으로 홈 화면에 앱 설치하기</button>`
        : '';
      body.innerHTML = `
        ${kakaoBtn}
        ${oneClickBtn}
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:flex-start; gap:10px;">
            <span style="background:#059669; color:#fff; font-weight:900; font-size:11.5px; padding:2px 8px; border-radius:6px; flex-shrink:0;">크롬</span>
            <div>우측 상단 메뉴 <strong style="color:#fde047;">[⋮]</strong> 터치 ➔ <strong style="color:#6ee7b7;">[홈 화면에 추가]</strong> 또는 <strong style="color:#6ee7b7;">[앱 설치]</strong> 선택!</div>
          </div>
          <div style="display:flex; align-items:flex-start; gap:10px;">
            <span style="background:#7c3aed; color:#fff; font-weight:900; font-size:11.5px; padding:2px 8px; border-radius:6px; flex-shrink:0;">삼성인터넷</span>
            <div>우측 하단 메뉴 <strong style="color:#fde047;">[≡]</strong> 터치 ➔ <strong style="color:#d8b4fe;">[현재 페이지 추가]</strong> ➔ <strong>[홈 화면]</strong> 선택!</div>
          </div>
        </div>
      `;
    }
  }

  function openPwaInstallModal(forceOpen = false) {
    const dev = detectUserDeviceForPwa();
    if (!dev.isIOS && !dev.isAndroid) return;
    if (!forceOpen) {
      if (dev.isStandalone) return;
      try {
        if (localStorage.getItem(PWA_HIDE_STORAGE_KEY) === '1') return;
        if (sessionStorage.getItem('shk_pwa_session_closed') === '1') return;
      } catch (e) {}
    }

    const badge = document.getElementById('pwa_detected_device_badge');
    if (dev.isIOS) {
 if (badge) badge.innerText = '아이폰 / iPad 맞춤 안내';
      switchPwaGuideTab('ios');
    } else if (dev.isAndroid) {
 if (badge) badge.innerText = '갤럭시 / Android 맞춤 안내';
      switchPwaGuideTab('android');
    } else {
 if (badge) badge.innerText = '모바일 홈 화면 웹앱 안내';
      switchPwaGuideTab('android');
    }

    const modal = document.getElementById('pwa_install_modal_overlay');
    if (modal) modal.style.display = 'flex';
  }

  function closePwaInstallModal(neverShowAgain = false) {
    try {
      if (neverShowAgain) localStorage.setItem(PWA_HIDE_STORAGE_KEY, '1');
      sessionStorage.setItem('shk_pwa_session_closed', '1');
    } catch (e) {}
    const modal = document.getElementById('pwa_install_modal_overlay');
    if (modal) modal.style.display = 'none';
  }

  function initPwaInstallPrompt() {
    setTimeout(() => openPwaInstallModal(false), 600);
  }

  // ==================== 단일 클린 부팅 초기화 (중복 실행·덧씌우기 0%) ====================
 // ==================== 모바일 아이폰식 왼쪽➔오른쪽 스와이프 뒤로가기 제스처 ====================
  function initMobileSwipeBackGesture() {
    const ind = document.getElementById('ios_swipe_back_indicator');
    let tracking = false, startX = 0, startY = 0, lastDx = 0;

    function getTopOpenModalCloseFn() {
      const modals = [
        ['ss_example_lightbox',              () => { const lb = document.getElementById('ss_example_lightbox'); if (lb) lb.style.display = 'none'; }],
        ['helper_cond_guide_modal_overlay',  () => closeHelperCondGuideModal(false)],
        ['ss_scanner_modal_overlay',         () => closeScreenshotScanner()],
        ['ms_inv_modal_overlay',             () => { if (typeof closeMsInventoryModal === 'function') closeMsInventoryModal(); }],
        ['awk_1st_warn_modal_overlay',       () => closeAwk1stWarnModal()],
        ['pwa_install_modal_overlay',        () => closePwaInstallModal(false)],
        ['diag_picker_modal_overlay',        () => closeDiagPickerModal()],
        ['sc_gem_modal_overlay',             () => closeScGemModal()],
        ['sc_cond_modal_overlay',            () => closeScCondModal()],
        ['rune_cond_modal_overlay',          () => closeRuneCondModal()],
        ['master_inv_modal_overlay',         () => closeMasterInventoryModal()],
        ['toss_qr_modal_overlay',            () => closeTossQrModal()],
        ['help_modal_overlay',               () => closeHelpModal()]
      ];
      for (const [id, fn] of modals) {
        const el = document.getElementById(id);
        if (el && el.style.display === 'flex') return fn;
      }
      return null;
    }

    function canSwipeBackNow() {
      if (getTopOpenModalCloseFn()) return true;
      const backBtn = document.getElementById('floating_back_btn');
      return Boolean(backBtn && backBtn.style.display !== 'none');
    }

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      // 화면 좌측 끝 38px 이내에서 시작 & 슬라이더/좌측 서랍 위젯은 제외
      if (t.clientX > 38) return;
      if (e.target.closest('input[type="range"], #floating_save_widget')) return;
      if (!canSwipeBackNow()) return;
      tracking = true;
      startX = t.clientX;
      startY = t.clientY;
      lastDx = 0;
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!tracking || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = Math.abs(t.clientY - startY);
      if (dy > 48 && dx < dy * 1.4) {
        tracking = false;
        if (ind) { ind.style.transform = 'translate(-110%, -50%)'; ind.classList.remove('ready'); }
        return;
      }
      if (dx > 8 && ind) {
        lastDx = dx;
        const pct = Math.min(1, dx / 75);
        ind.style.transition = 'none';
        ind.style.transform = `translate(${Math.round(-110 + pct * 110)}%, -50%)`;
        ind.classList.toggle('ready', dx >= 68);
      }
    }, { passive: true });

    document.addEventListener('touchend', () => {
      if (!tracking) return;
      tracking = false;
      if (ind) {
        ind.style.transition = 'transform 0.18s ease, border-color 0.15s, background 0.15s';
        ind.style.transform = 'translate(-110%, -50%)';
        ind.classList.remove('ready');
      }
      if (lastDx >= 68) {
        const closeModalFn = getTopOpenModalCloseFn();
        if (closeModalFn) closeModalFn();
        else handleFloatingBack();
      }
      lastDx = 0;
    }, { passive: true });

    document.addEventListener('touchcancel', () => {
      tracking = false; lastDx = 0;
      if (ind) { ind.style.transform = 'translate(-110%, -50%)'; ind.classList.remove('ready'); }
    }, { passive: true });
  }

  // =========================================================================
  // [SECTION 18] 스테이지 보스 체력/방어력 스케일링(1-1~1810-50) & 내 세팅 비교 진단 엔진
  // =========================================================================
  function createDefaultStageDiagState() {
    return {
      curC: 800, curS: 1, tarC: 850, tarS: 1,
      activeTab: 'rune',      // 'rune' | 'core' | 'trait' | 'mcard' | 'deck' | 'union'
      activeTraitStep: 2,     // 1 | 2 | 3 | 4
      activeTrait2Sub: 'mark',// 'mark' | 'crit'
      runes: {
        armor_top: null, armor_mid: null, armor_bot: null, abyss: null,
        ring: null, neck: null, emblem: null,
        weap_1: null, weap_2: null, weap_3: null
      },
      runeMs: {
        armor_top: null, armor_mid: null, armor_bot: null, abyss: null,
        ring: null, neck: null, emblem: null,
        weap_1: null, weap_2: null, weap_3: null
      },
      cores: [null, null, null, null, null, null],
      trait1: [null, null, null, null, null],
      trait2Initialized: false,
      trait2: {
        markRoot: 0, critRoot: 0,
        mark: { r1:[0,0,0,0,0,0], r2:new Array(18).fill(0), r3:[0,0,0,0,0,0], r4:[0,0,0,0] },
        crit: { r1:[0,0,0,0,0,0], r2:new Array(18).fill(0), r3:[0,0,0,0,0,0], r4:[0,0,0,0] }
      },
      trait3Elem: null,
      trait3: [null, null, null, null, null, null, null],
      trait4: [null, null, null, null, null],
      mcards: [null, null, null],
      deck: {
        skills: [null, null, null, null, null, null, null],
        heroes: [null, null, null, null, null, null]
      },
      union: {
        activeType: 'skill',
        skill: Array.from({ length: 5 }, () => [null, null, null, null, null]),
        hero:  Array.from({ length: 5 }, () => [null, null, null, null, null])
      }
    };
  }

  function mergeDefaultStageDiagState(saved) {
    const def = createDefaultStageDiagState();
    if (!saved || typeof saved !== 'object') return def;
    const norm5x5 = (mat) => Array.from({ length: 5 }, (_, r) => {
      const row = Array.isArray(mat?.[r]) ? mat[r] : [];
      return Array.from({ length: 5 }, (__, c) => row[c] || null);
    });
    return {
      ...def, ...saved,
      runes:  { ...def.runes,  ...(saved.runes  || {}) },
      runeMs: { ...def.runeMs, ...(saved.runeMs || {}) },
      cores:  Array.isArray(saved.cores)  ? saved.cores.slice(0, 6).concat(Array(6).fill(null)).slice(0, 6) : def.cores,
      trait1: Array.isArray(saved.trait1) ? saved.trait1.slice(0, 5).concat(Array(5).fill(null)).slice(0, 5) : def.trait1,
      trait2: saved.trait2 ? {
        markRoot: saved.trait2.markRoot || 0,
        critRoot: saved.trait2.critRoot || 0,
        mark: {
          r1: (saved.trait2.mark?.r1 || def.trait2.mark.r1).slice(0, 6),
          r2: (saved.trait2.mark?.r2 || def.trait2.mark.r2).slice(0, 18),
          r3: (saved.trait2.mark?.r3 || def.trait2.mark.r3).slice(0, 6),
          r4: (saved.trait2.mark?.r4 || def.trait2.mark.r4).slice(0, 4)
        },
        crit: {
          r1: (saved.trait2.crit?.r1 || def.trait2.crit.r1).slice(0, 6),
          r2: (saved.trait2.crit?.r2 || def.trait2.crit.r2).slice(0, 18),
          r3: (saved.trait2.crit?.r3 || def.trait2.crit.r3).slice(0, 6),
          r4: (saved.trait2.crit?.r4 || def.trait2.crit.r4).slice(0, 4)
        }
      } : def.trait2,
      trait3Elem: ['fire', 'light', 'dark'].includes(saved.trait3Elem) ? saved.trait3Elem : null,
      trait3: Array.isArray(saved.trait3) ? saved.trait3.slice(0, 7).concat(Array(7).fill(null)).slice(0, 7) : def.trait3,
      trait4: Array.isArray(saved.trait4) ? saved.trait4.slice(0, 5).concat(Array(5).fill(null)).slice(0, 5) : def.trait4,
      mcards: Array.isArray(saved.mcards) ? saved.mcards.slice(0, 3).concat([null, null, null]).slice(0, 3) : def.mcards,
      deck: {
        skills: Array.isArray(saved.deck?.skills) ? saved.deck.skills.slice(0, 7).concat(Array(7).fill(null)).slice(0, 7) : def.deck.skills,
        heroes: Array.isArray(saved.deck?.heroes) ? saved.deck.heroes.slice(0, 6).concat(Array(6).fill(null)).slice(0, 6) : def.deck.heroes
      },
      union: {
        activeType: saved.union?.activeType === 'hero' ? 'hero' : 'skill',
        skill: norm5x5(saved.union?.skill),
        hero:  norm5x5(saved.union?.hero)
      }
    };
  }

  let stageDiagState = createDefaultStageDiagState();

  // ---- A. 1-1 ~ 1810-50 보스 체력(log10_abs) · 몬스터 방어력 · 방치 보상 수학 엔진 ----
  const STAGE_HP_UNITS_LOW = [
    "", "만", "억", "조", "경", "해", "자", "양", "구", "간",
    "정", "재", "극", "항", "아", "나", "불", "무", "대",
    "겁", "업", "금", "V", "W", "X", "Y", "Z"
  ];

  // 1-1 ~ 20-1 극초반 비선형 실측 앵커 (S = 50*(c-1)+s, log10_abs)
  const EARLY_STAGE_ANCHORS = [
    [1,   1.000000],  // 1-1: 10
    [30,  7.036549],  // 1-30: 1087만 8000
    [50,  8.757396],  // 1-50: 5억 7200만
    [51,  8.974880],  // 2-1: 9억 4380만
    [97,  11.044521], // 2-47: 1107억 9510만
    [101, 11.145252], // 3-1: 1397억 1784만
    [164, 13.863302], // 4-14: 72조 9965억
    [202, 15.321748], // 5-2: 2097조 7214억
    [258, 17.252042], // 6-8: 17경 8666조
    [327, 19.622018], // 7-27: 4188경 1077조
    [471, 25.311396], // 10-21: 20자 4831해
    [508, 28.820261], // 11-8: 6양 6109자
    [547, 29.944464], // 11-47: 87양 9963자
    [570, 30.847232], // 12-20: 703양 4477자
    [617, 32.141763], // 13-17: 1구 3860양
    [667, 33.674766], // 14-17: 47구 2896양
    [698, 34.578337], // 14-48: 378구 7359양
    [770, 36.597936], // 16-20: 3간 9622구
    [815, 37.615275], // 17-15: 41간 2359구
    [951, 41.116950]  // 20-1: 1차 장기안정구간 접속점
  ];

  function getUnitSymbolByIndex(idx) {
    if (idx < 0) return "";
    if (idx < STAGE_HP_UNITS_LOW.length) return STAGE_HP_UNITS_LOW[idx];
    const rel = idx - 27;
    const c1 = String.fromCharCode(65 + Math.floor(rel / 26));
    const c2 = String.fromCharCode(65 + (rel % 26));
    return c1 + c2;
  }

  function formatStageHpFromLog10(log10Abs) {
    if (!isFinite(log10Abs) || log10Abs <= 0) return "1";
    const unitIdx = Math.floor(log10Abs / 4);
    const rem = log10Abs - unitIdx * 4;
    const val = Math.pow(10, rem);
    if (unitIdx === 0) return Math.round(val).toLocaleString();
    const hi = Math.floor(val);
    const lo = Math.floor((val - hi) * 10000);
    const uHi = getUnitSymbolByIndex(unitIdx);
    const uLo = getUnitSymbolByIndex(unitIdx - 1);
    return lo > 0 ? `${hi}${uHi} ${lo}${uLo}` : `${hi}${uHi}`;
  }

  function formatDeltaMultiplierText(deltaLog10) {
    if (!isFinite(deltaLog10) || Math.abs(deltaLog10) < 0.0005) return "1.00배 (동일)";
    const absD = Math.abs(deltaLog10);
    const signTxt = deltaLog10 > 0 ? "" : "1 / ";
    if (absD < 4) return `${signTxt}${Math.pow(10, absD).toFixed(2)}배`;
    if (absD < 16) return `${signTxt}약 ${formatKoreanNumber(Math.pow(10, absD))}배`;
    const exp = Math.floor(absD);
    const mant = Math.pow(10, absD - exp).toFixed(2);
    return `${signTxt}약 ${mant} × 10^${exp}배`;
  }

  function getIntraChapterLog10(s, chapMult) {
    const st = Math.max(1, Math.min(50, s));
    let baseMult4559 = 1;
    if (st === 50) {
      baseMult4559 = 4.9609;
    } else {
      const block = Math.floor((st - 1) / 10);
      const rem = (st - 1) % 10;
      const base = Math.pow(1.3322, block);
      if (rem <= 4) baseMult4559 = base * Math.pow(1.0170, rem);
      else if (rem <= 8) baseMult4559 = base * Math.pow(1.0170, 4) * Math.pow(1.0343, rem - 4);
      else baseMult4559 = base * 1.4500;
    }
    const logBase = Math.log10(baseMult4559);
    if (Math.abs(chapMult - 4.55918) < 0.001) return logBase;
    if (Math.abs(chapMult - 5.94311) < 0.001 && st === 50) return Math.log10(6.561);
    return logBase * (Math.log10(chapMult) / Math.log10(4.55918));
  }

  function getStageBossLog10HP(c, s) {
    const chap = Math.max(1, Math.min(1810, parseInt(c, 10) || 1));
    const sub = Math.max(1, Math.min(50, parseInt(s, 10) || 1));
    if (chap < 20) {
      const S = 50 * (chap - 1) + sub;
      for (let i = 0; i < EARLY_STAGE_ANCHORS.length - 1; i++) {
        const [s1, l1] = EARLY_STAGE_ANCHORS[i];
        const [s2, l2] = EARLY_STAGE_ANCHORS[i + 1];
        if (S >= s1 && S <= s2) {
          return l1 + ((S - s1) / (s2 - s1)) * (l2 - l1);
        }
      }
      return 1.0;
    }
    if (chap <= 324) {
      return 93.82790 + (chap - 100) * Math.log10(4.55918) + getIntraChapterLog10(sub, 4.55918);
    }
    if (chap <= 569) {
      return 343.921898 + (chap - 500) * Math.log10(3.81895) + getIntraChapterLog10(sub, 3.81895);
    }
    if (chap <= 600) {
      return 392.400296 + (chap - 580) * Math.log10(5.94311) + getIntraChapterLog10(sub, 5.94311);
    }
    if (chap <= 713) {
      return 409.977497 + (chap - 603) * Math.log10(4.55918) + getIntraChapterLog10(sub, 4.55918);
    }
    if (chap <= 1550) {
      const cEff = chap + (sub - 1) / 50;
      const linFactor = Math.max(1.0, 3.142 * (cEff - 713.5));
      return 409.977497 + Math.log10(linFactor) + (chap - 603) * Math.log10(4.55918) + getIntraChapterLog10(sub, 4.55918);
    }
    // 1551~1750 / 1751~1810 실측 변곡점 2구간 반영 (1810-50 실측: 28 KP 7317 KO)
    const base1550 = 409.977497 + Math.log10(3.142 * (1550 - 713.5)) + (1550 - 603) * Math.log10(4.55918);
    if (chap <= 1750) {
      return base1550 + (chap - 1550) * 0.6598035 + getIntraChapterLog10(sub, 4.568814);
    }
    const base1750 = base1550 + 200 * 0.6598035;
    return base1750 + (chap - 1750) * 0.6573271 + getIntraChapterLog10(sub, 4.542837);
  }

  function getStageMonsterDef(c, s) {
    const chap = Math.max(1, Math.min(1810, parseInt(c, 10) || 1));
    const sub = Math.max(1, Math.min(50, parseInt(s, 10) || 1));
    if (chap <= 10) return 144 + 6 * (50 * (chap - 1) + sub);

    const calcOffset = (st, D) => {
      const unit = D / 90;
      if (st === 50) return 95 * unit;
      const block = Math.floor((st - 1) / 10);
      const rem = (st - 1) % 10;
      if (rem <= 4) return (block * 17 + rem) * unit;
      if (rem <= 8) return (block * 17 + 4 + (rem - 4) * 2) * unit;
      return (block * 17 + 22) * unit;
    };

    let base = 0, D = 900;
    if (chap <= 13)      { D = 900;   base = 900 * chap + 437; }
    else if (chap <= 24) { D = 1350;  base = 1350 * chap - 5838; }
    else if (chap <= 48) { D = 1800;  base = 1800 * chap - 17113; }
    else if (chap <= 73) { D = 7650;  base = 7650 * chap - 298788; }
    else if (chap <= 102){ D = 9000;  base = 9000 * chap - 397973; }
    else if (chap <= 191){ D = 18000; base = 18000 * chap - 1323473; }
    else                 { D = 63000; base = 63000 * chap - 9920972; }
    return Math.round(base + calcOffset(sub, D));
  }

  function getStageIdleRewards(c, s = 1) {
    const chap = Math.max(1, Math.min(1810, parseInt(c, 10) || 1));
    const sub  = Math.max(1, Math.min(50, parseInt(s, 10) || 1));
    const cs   = chap + sub / 50;
    return {
      r1: Math.round(81 + 9 * cs),
      r2: Math.round(400 + 5 * cs),
      r3: Math.floor(375 + 2.5 * cs),
      r4: Math.round(400 + 1.25 * cs)
    };
  }
  // 현재 막힌 스테이지 + Δlog10 ➔ 예상 도달 스테이지 역산 (10스테이지 경계 보스 컷 반영)
  function predictStageFromDeltaLog10(startC, startS, deltaLog10) {
    const curLog = getStageBossLog10HP(startC, startS);
    if (!isFinite(deltaLog10) || deltaLog10 <= 0.0005) {
      return { c: startC, s: startS, chGain: 0, capped: false, targetLog: curLog };
    }
    const targetLog = curLog + deltaLog10;
    if (targetLog >= getStageBossLog10HP(1810, 50)) {
      const chGain = (1810 + 49 / 50) - (startC + (startS - 1) / 50);
      return { c: 1810, s: 50, chGain, capped: true, targetLog };
    }

    // 이진 탐색으로 챕터 보스(-50)를 돌파할 수 있는 마지막 챕터 탐색
    let lo = startC, hi = 1810, passChap = startC - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (getStageBossLog10HP(mid, 50) <= targetLog) { passChap = mid; lo = mid + 1; }
      else hi = mid - 1;
    }

    let bestC = Math.max(startC, passChap + 1);
    if (bestC > 1810) return { c: 1810, s: 50, chGain: 1810 - startC, capped: true, targetLog };

    let bestS = (bestC === startC) ? startS : 1;
    const scanStart = (bestC === startC) ? startS : 1;
    for (let s = scanStart; s <= 50; s++) {
      if (getStageBossLog10HP(bestC, s) <= targetLog) bestS = s;
      else break;
    }
    const chGain = Math.max(0, (bestC + (bestS - 1) / 50) - (startC + (startS - 1) / 50));
    return { c: bestC, s: bestS, chGain, capped: false, targetLog };
  }

  // ---- B. 내 현재 룬 / 소울 / 2차 특성 배율 정밀 평가 + 1·3·4차 불일치 감지 ----
  const DIAG_T2_META = {
    row1: [
      { reqLv:1, max:5, cost:1, cls:"t2c-brown", maxVal:15 }, { reqLv:10, max:5, cost:1, cls:"t2c-green", maxVal:15 },
      { reqLv:20, max:5, cost:1, cls:"t2c-blue", maxVal:15 }, { reqLv:30, max:5, cost:1, cls:"t2c-purple", maxVal:15 },
      { reqLv:40, max:5, cost:2, cls:"t2c-yellow", maxVal:15 }, { reqLv:50, max:5, cost:3, cls:"t2c-orange", maxVal:15 }
    ],
    mark2: [
      { reqLv:1, max:5, cost:1, cls:"t2c-brown", maxVal:10 }, { reqLv:10, max:5, cost:1, cls:"t2c-green", maxVal:20 },
      { reqLv:20, max:5, cost:1, cls:"t2c-blue", maxVal:30 }, { reqLv:30, max:5, cost:1, cls:"t2c-purple", maxVal:50 },
      { reqLv:40, max:5, cost:2, cls:"t2c-yellow", maxVal:100 }, { reqLv:50, max:5, cost:3, cls:"t2c-orange", maxVal:200 },
      { reqLv:60, max:5, cost:3, cls:"t2c-cyan", maxVal:350 }, { reqLv:70, max:10, cost:5, cls:"t2c-mint", maxVal:1000 },
      { reqLv:80, max:10, cost:7, cls:"t2c-pink", maxVal:1400 }, { reqLv:90, max:10, cost:10, cls:"t2c-purple", maxVal:2000 },
      { reqLv:100, max:10, cost:10, cls:"t2c-sky-silv", maxVal:2800 }, { reqLv:110, max:10, cost:10, cls:"t2c-blu-silv", maxVal:4000 },
      { reqLv:120, max:10, cost:10, cls:"t2c-silver1", maxVal:6000 }, { reqLv:130, max:10, cost:15, cls:"t2c-silver2", maxVal:9000 },
      { reqLv:140, max:10, cost:15, cls:"t2c-emerald1", maxVal:13500 }, { reqLv:150, max:10, cost:15, cls:"t2c-emerald2", maxVal:20250 },
      { reqLv:160, max:10, cost:15, cls:"t2c-crimson1", maxVal:30380 }, { reqLv:170, max:10, cost:15, cls:"t2c-crimson2", maxVal:45570 }
    ],
    crit2: [
      { reqLv:1, max:5, cost:1, cls:"t2c-brown", maxVal:50 }, { reqLv:10, max:5, cost:1, cls:"t2c-green", maxVal:100 },
      { reqLv:20, max:5, cost:1, cls:"t2c-blue", maxVal:150 }, { reqLv:30, max:5, cost:1, cls:"t2c-purple", maxVal:200 },
      { reqLv:40, max:5, cost:2, cls:"t2c-yellow", maxVal:350 }, { reqLv:50, max:5, cost:3, cls:"t2c-orange", maxVal:750 },
      { reqLv:60, max:5, cost:3, cls:"t2c-cyan", maxVal:3500 }, { reqLv:70, max:10, cost:5, cls:"t2c-mint", maxVal:18000 },
      { reqLv:80, max:10, cost:7, cls:"t2c-pink", maxVal:70000 }, { reqLv:90, max:10, cost:10, cls:"t2c-purple", maxVal:300000 },
      { reqLv:100, max:10, cost:10, cls:"t2c-sky-silv", maxVal:1200000 }, { reqLv:110, max:10, cost:10, cls:"t2c-blu-silv", maxVal:3000000 },
      { reqLv:120, max:10, cost:10, cls:"t2c-silver1", maxVal:7500000 }, { reqLv:130, max:10, cost:15, cls:"t2c-silver2", maxVal:18800000 },
      { reqLv:140, max:10, cost:15, cls:"t2c-emerald1", maxVal:47000000 }, { reqLv:150, max:10, cost:15, cls:"t2c-emerald2", maxVal:117500000 },
      { reqLv:160, max:10, cost:15, cls:"t2c-crimson1", maxVal:293800000 }, { reqLv:170, max:10, cost:15, cls:"t2c-crimson2", maxVal:734500000 }
    ],
    mark3: [
      { reqLv:10, max:1, cost:2, cls:"t2c-green", maxVal:1 }, { reqLv:30, max:1, cost:2, cls:"t2c-purple", maxVal:1 },
      { reqLv:45, max:1, cost:10, cls:"t2c-yellow", maxVal:2 }, { reqLv:60, max:1, cost:10, cls:"t2c-cyan", maxVal:2 },
      { reqLv:80, max:1, cost:20, cls:"t2c-pink", maxVal:3 }, { reqLv:100, max:1, cost:20, cls:"t2c-sky-silv", maxVal:3 }
    ],
    crit3: [
      { reqLv:10, max:1, cost:2, cls:"t2c-green", maxVal:100 }, { reqLv:30, max:1, cost:2, cls:"t2c-purple", maxVal:300 },
      { reqLv:45, max:1, cost:10, cls:"t2c-yellow", maxVal:1000 }, { reqLv:60, max:1, cost:10, cls:"t2c-cyan", maxVal:4500 },
      { reqLv:80, max:1, cost:20, cls:"t2c-pink", maxVal:13000 }, { reqLv:100, max:1, cost:20, cls:"t2c-sky-silv", maxVal:40000 }
    ],
    r4: [
      { reqLv:1, max:1, cost:5, cls:"t2c-blue" }, { reqLv:40, max:1, cost:10, cls:"t2c-yellow" },
      { reqLv:60, max:1, cost:20, cls:"t2c-cyan" }, { reqLv:90, max:1, cost:30, cls:"t2c-pink" }
    ]
  };

  function evaluateUserCustomRunes() {
    if (typeof evaluateFixedRunesAndMs === 'function') {
      return evaluateFixedRunesAndMs(stageDiagState.runes || {}, stageDiagState.runeMs || {});
    }
    return { hasInput: false, hasMsInput: false, log10: 0, filledCnt: 0 };
  }

  function evaluateUserCustomDeck() {
    if (typeof getDeckResolvedContext !== 'function' || typeof evaluateCustomDeckLoadout !== 'function' || typeof solveOptimalDeck !== 'function') {
      return { hasInput: false, deltaLog: 0, userEval: { hasInput: false, totalLog10: 0 }, recEval: { totalLog10: 0, skills: [], heroes: [], ownedCnt: { skill: 0, hero: 0 } }, ctx: null };
    }
    const ctx = getDeckResolvedContext();
    const userEval = evaluateCustomDeckLoadout(stageDiagState.deck?.skills || [], stageDiagState.deck?.heroes || [], ctx);
    const recEval  = solveOptimalDeck(ctx, false, typeof DECK_DIFF_STATE !== 'undefined' ? DECK_DIFF_STATE.prev : null);
    const hasRec   = (recEval.ownedCnt.skill > 0 || recEval.ownedCnt.hero > 0) && recEval.totalLog10 > 0;
    const deltaLog = (userEval.hasInput && hasRec) ? (recEval.totalLog10 - userEval.totalLog10) : 0;
    return { hasInput: userEval.hasInput, userEval, recEval, deltaLog, ctx };
  }

  function evaluateUserCustomUnionType(type) {
    const milestone = UNION_STAGE_MILESTONES[currentUnionStageIdx] || UNION_STAGE_MILESTONES[0];
    const unlockedRows = type === 'skill' ? milestone.skillRows : milestone.heroRows;
    const mat = (stageDiagState.union && stageDiagState.union[type]) || Array.from({ length: 5 }, () => [null, null, null, null, null]);
    const catMap = new Map(getUnionCatalog(type).map(u => [u.uid, u]));
    const specs = (unionUserSpecs && unionUserSpecs[type]) || {};

    let filledCnt = 0, totalMult = 1;
    const rowsData = [];
    for (let r = 0; r < 5; r++) {
      const unlocked = (r + 1) <= unlockedRows;
      const rowUids = mat[r] || [null, null, null, null, null];
      const resolveCell = (uid) => {
        if (!uid) return null;
        const base = catMap.get(uid);
        if (!base) return null;
        const sp = specs[uid];
        const owned = Boolean(sp && (sp.owned || Number(sp.awk) > 0 || (sp.brk !== undefined && sp.brk !== '' && Number(sp.brk) >= 0)));
        const awk = owned ? Math.min(3, Math.max(0, parseInt(sp.awk, 10) || 0)) : 0;
        const brk = owned ? (awk > 0 ? 10 : Math.min(10, Math.max(0, parseInt(sp.brk, 10) || 0))) : 0;
        const lv  = owned ? calcAutoUnionLevel(brk, awk) : 0;
        const score = owned ? getUnionUnitScore(base.grade, lv, brk, awk) : 0;
        return { ...base, owned, lv, brk, awk, score };
      };
      const normalSlots = [0, 1, 2, 3].map(c => resolveCell(rowUids[c]));
      const specialSlot = resolveCell(rowUids[4]);
      if (unlocked) {
        filledCnt += normalSlots.filter(Boolean).length + (specialSlot ? 1 : 0);
      }
      const normalSum = normalSlots.reduce((acc, u) => acc + (u ? u.score : 0), 0);
      const specialScore = specialSlot ? specialSlot.score : 0;
      const normalPct = unlocked ? getUnionNormalSynergyPct(normalSum) : 0;
      const specialPct = unlocked ? getUnionSpecialSynergyPct(r + 1, specialScore) : 0;
      const rowMult = (1 + normalPct / 100) * (1 + specialPct / 100);
      if (unlocked) totalMult *= rowMult;
      rowsData.push({ rowNum: r + 1, unlocked, normalSlots, specialSlot, normalSum, specialScore, normalPct, specialPct, rowMult });
    }
    return { hasInput: filledCnt > 0, filledCnt, unlockedRows, rowsData, totalMult, log10: Math.log10(Math.max(1, totalMult)) };
  }

  function evaluateUserCustomUnion() {
    const userSkill = evaluateUserCustomUnionType('skill');
    const userHero  = evaluateUserCustomUnionType('hero');
    const recSkill  = computeOptimalUnionForType('skill');
    const recHero   = computeOptimalUnionForType('hero');
    const recSkLog  = Math.log10(Math.max(1, recSkill.totalMult || 1));
    const recHrLog  = Math.log10(Math.max(1, recHero.totalMult || 1));
    const skillDeltaLog = (userSkill.hasInput && recSkLog > 0) ? (recSkLog - userSkill.log10) : 0;
    const heroDeltaLog  = (userHero.hasInput  && recHrLog > 0) ? (recHrLog - userHero.log10)  : 0;
    return {
      hasInput: userSkill.hasInput || userHero.hasInput,
      userSkill, userHero, recSkill, recHero,
      skillDeltaLog, heroDeltaLog,
      deltaLog: skillDeltaLog + heroDeltaLog
    };
  }

  function evaluateUserCustomCores() {
    const activeSlots = stageDiagState.cores.slice(0, currentConnectStageSlots);
    const combo = [];
    activeSlots.forEach((slot, i) => {
      if (!slot || !slot.coreId) return;
      const coreDef = CORE_TYPES_DB.find(c => c.id === slot.coreId);
      if (coreDef) combo.push({ uid: `diag_${i}`, tier: slot.tier, core: coreDef });
    });
    if (combo.length === 0) return { hasInput: false, log10: 0, filledCnt: 0 };
    const ev = evaluateConnectCombo(combo);
    return { hasInput: true, log10: ev.totalLog10, filledCnt: combo.length, groupMults: ev.groupMults };
  }

  function evaluateUserCustomTrait2() {
    if (!stageDiagState.trait2Initialized) return { hasInput: false, log10: 0, usedTP: 0 };
    const t = stageDiagState.trait2;
    let usedTP = (t.markRoot ? 1 : 0) + (t.critRoot ? 1 : 0);
    const sumCost = (arr, meta) => arr.forEach((c, i) => { if (meta[i]) usedTP += c * meta[i].cost; });
    sumCost(t.mark.r1, DIAG_T2_META.row1); sumCost(t.mark.r2, DIAG_T2_META.mark2);
    sumCost(t.mark.r3, DIAG_T2_META.mark3); sumCost(t.mark.r4, DIAG_T2_META.r4);
    sumCost(t.crit.r1, DIAG_T2_META.row1); sumCost(t.crit.r2, DIAG_T2_META.crit2);
    sumCost(t.crit.r3, DIAG_T2_META.crit3); sumCost(t.crit.r4, DIAG_T2_META.r4);

    const maxStacks = t.mark.r4[1] > 0 ? 250 : 50;
    const markPerStackPct = (t.markRoot ? 10 : 0) + t.mark.r2.reduce((a, c, i) => a + (DIAG_T2_META.mark2[i].maxVal / DIAG_T2_META.mark2[i].max) * c, 0);
    const totalMarkMult = t.markRoot ? (1 + (markPerStackPct * maxStacks) / 100) * (t.mark.r4[2] ? 11 : 1) * (t.mark.r4[3] ? 16 : 1) : 1;
    const critDmgPct = 100 + t.crit.r2.reduce((a, c, i) => a + (DIAG_T2_META.crit2[i].maxVal / DIAG_T2_META.crit2[i].max) * c, 0);
    const totalCritMult = t.critRoot ? (1 + critDmgPct / 100) * (t.crit.r4[3] ? 21 : 1) : 1;
    const curseBasePct = (t.critRoot ? 100 : 0) + t.crit.r3.reduce((a, c, i) => a + (c ? DIAG_T2_META.crit3[i].maxVal : 0), 0);
    const totalCurseMult = t.critRoot ? (1 + curseBasePct / 100) * (t.crit.r4[1] ? 8 : 1) * (t.crit.r4[2] ? (1 + 6 * maxStacks / 100) : 1) : 1;

    const log10 = Math.log10(Math.max(1, totalMarkMult)) + Math.log10(Math.max(1, totalCritMult)) + Math.log10(Math.max(1, totalCurseMult));
    return { hasInput: true, log10, usedTP, totalMarkMult, totalCritMult, totalCurseMult };
  }

  function getRecommended3rdSpecPicks() {
    const isLOther = guideJob === 'lord' && currentLord3rdMode === 'other';
    const lordP = getLord3rdSpecPresetBy4thLv(currentTrait4thLv);
    const elemIdx = guideElem === 'fire' ? 0 : (guideElem === 'light' ? 1 : 2);
    const r0 = guideJob === 'reaper'
      ? [0, 1]
      : (guideJob === 'mage'
        ? (currentTrait3rdLv >= 15 ? [0] : [2])
        : (lordP === '1333' ? [0] : [2]));
    const r1 = guideJob === 'reaper' ? [0, 1] : [2];
    const r2 = (guideJob !== 'lord' || isLOther) ? [2] : [1];
    const r3 = [elemIdx];
    const r4 = guideJob === 'lord' ? [2, 1, 0] : [2, 1];
    const r5 = guideJob === 'mage' ? [0] : [0, 2];
    const r6 = [elemIdx];
    return [r0, r1, r2, r3, r4, r5, r6];
  }

  function computeFullDiagnosisReport() {
    const recRune = window._latestBestRuneEval || { log10: 0, combinedLog10: 0, hasMs: false, slots: {}, msSlots: {} };
    const recCore = window._latestBestConnectEval || { log10: 0, slots: [] };
    const sim2 = simulate2ndJobTree(currentTrait2ndLv);
    const recT2Log = Math.log10(Math.max(1, sim2.totalMarkMult)) + Math.log10(Math.max(1, sim2.totalCritMult)) + Math.log10(Math.max(1, sim2.totalCurseMult));

    const userRune = evaluateUserCustomRunes();
    const userCore = evaluateUserCustomCores();
    const userT2   = evaluateUserCustomTrait2();
    const recMcard = window._latestBestMcardEval || { log10: 0, cards: [] };
    const userMcard = evaluateUserCustomMcards();
    const deckRep  = evaluateUserCustomDeck();
    const unionRep = evaluateUserCustomUnion();

    const useRuneMsCmp = Boolean(userRune.hasMsInput || (typeof isMsActiveNow === 'function' && isMsActiveNow() && recRune.hasMs));
    const targetRecRuneLog = useRuneMsCmp ? (recRune.combinedLog10 ?? recRune.log10 ?? 0) : (recRune.log10 ?? 0);
    const runeDeltaLog  = (userRune.hasInput  && targetRecRuneLog > 0) ? (targetRecRuneLog - userRune.log10) : 0;
    const coreDeltaLog  = (userCore.hasInput  && recCore.log10 > 0)    ? (recCore.log10 - userCore.log10)    : 0;
    const t2DeltaLog    = userT2.hasInput ? (recT2Log - userT2.log10) : 0;
    const mcardDeltaLog = (userMcard.hasInput && recMcard.log10 > 0)   ? (recMcard.log10 - userMcard.log10)  : 0;
    const deckDeltaLog  = deckRep.deltaLog  || 0;
    const unionDeltaLog = unionRep.deltaLog || 0;

    // 1차·3차·4차 불일치 검사
    const validT1JobIds = new Set((TRAIT_1ST_DB[guideJob] || []).map(t => t.id));
    const t1Filled = stageDiagState.trait1.filter(id => id && validT1JobIds.has(id));
    const recT1Ids = new Set(getRecommended1stTraits(guideJob, currentTrait1stLv, traitUseOvergrowth).activeTraits.map(t => t.id));
    const t1Diff = t1Filled.length > 0 && (t1Filled.length !== recT1Ids.size || t1Filled.some(id => !recT1Ids.has(id)));

    const recT3 = getRecommended3rdSpecPicks();
    const recT3Elem = (typeof getRecommended3rdBuffElem === 'function') ? getRecommended3rdBuffElem() : guideElem;
    const t3ElemDiff = Boolean(stageDiagState.trait3Elem && stageDiagState.trait3Elem !== recT3Elem);
    const unlockT3Lvs = [0, 10, 20, 30, 40, 50, 60];
    let t3FilledCnt = stageDiagState.trait3Elem ? 1 : 0, t3DiffCnt = t3ElemDiff ? 1 : 0;
    stageDiagState.trait3.forEach((p, idx) => {
      if (currentTrait3rdLv < unlockT3Lvs[idx] || p === null) return;
      t3FilledCnt++;
      if (!recT3[idx].includes(p)) t3DiffCnt++;
    });

    const validT4Db = guideJob === 'reaper' ? TRAIT_4TH_REAPER_LINKS_DB : (guideJob === 'lord' ? TRAIT_4TH_LORD_LINKS_DB : TRAIT_4TH_LINKS_DB);
    const validT4JobIds = new Set(validT4Db.map(lk => lk.id));
    const t4Filled = stageDiagState.trait4.filter(x => x && x.linkId && validT4JobIds.has(x.linkId));
    let t4Diff = false;
    if (t4Filled.length > 0) {
      if (guideJob === 'reaper') {
        const rec4 = getRecommended4thReaperLinks(currentTrait4thLv, guideElem);
        const rec4Ids = new Set(rec4.slots.map(s => s.linkId));
        t4Diff = t4Filled.length !== rec4Ids.size || t4Filled.some(x => !rec4Ids.has(x.linkId));
      } else if (guideJob === 'lord') {
        const rec4 = getRecommended4thLordLinks(currentTrait4thLv, guideElem);
        const rec4Pairs = new Set(rec4.slots.map(s => `${s.hero}__${s.linkId}`));
        t4Diff = t4Filled.length !== rec4Pairs.size || t4Filled.some(x => !x.skill || !rec4Pairs.has(`${x.skill}__${x.linkId}`));
      } else {
        const rec4 = getRecommended4thLinks(currentTrait4thLv, guideElem);
        const rec4Pairs = new Set(rec4.slots.map(s => `${s.skill}__${s.linkId}`));
        t4Diff = t4Filled.length !== rec4Pairs.size || t4Filled.some(x => !x.skill || !rec4Pairs.has(`${x.skill}__${x.linkId}`));
      }
    }

    const totalGainLog = Math.max(0, runeDeltaLog) + Math.max(0, coreDeltaLog) + Math.max(0, t2DeltaLog)
      + Math.max(0, mcardDeltaLog) + Math.max(0, deckDeltaLog) + Math.max(0, unionDeltaLog);

    const changes = [];
    if (runeDeltaLog > 0.002)  changes.push({ key:'rune',   label: useRuneMsCmp ? '룬 · 마법석 10칸' : '룬 10칸 세팅', deltaLog: runeDeltaLog,  goto: () => { switchMainMode('helpers'); openRuneHelperView(); }, btnText:'룬 & 마법석 도우미로 이동' });
    if (coreDeltaLog > 0.002)  changes.push({ key:'core',   label:'소울커넥트 코어', deltaLog: coreDeltaLog,  goto: () => { switchMainMode('helpers'); openDeepCalculator('tab-connect'); }, btnText:'소울커넥트 도우미로 이동' });
    if (t2DeltaLog > 0.002)    changes.push({ key:'trait2', label:'2차 전직 특성',   deltaLog: t2DeltaLog,    goto: () => { openTraitHelperFromHub(); changeTraitTabStep(2); }, btnText:'2차 특성 도우미로 이동' });
    if (t1Diff)                changes.push({ key:'trait1', label:'1차 전직 특성',   deltaLog: null,          goto: () => { openTraitHelperFromHub(); changeTraitTabStep(1); }, btnText:'1차 특성 도우미로 이동' });
    if (t3DiffCnt > 0)         changes.push({ key:'trait3', label: t3ElemDiff ? `3차 속성 버프·특화 (${t3DiffCnt}건)` : `3차 특화 (${t3DiffCnt}줄)`, deltaLog: null, goto: () => { openTraitHelperFromHub(); changeTraitTabStep(3); }, btnText:'3차 특화 도우미로 이동' });
    if (t4Diff)                changes.push({ key:'trait4', label:'4차 소울 링크',   deltaLog: null,          goto: () => { openTraitHelperFromHub(); changeTraitTabStep(4); }, btnText:'4차 소울 링크 도우미로 이동' });
    if (mcardDeltaLog > 0.002) changes.push({ key:'mcard',  label:'몬스터 카드 3장', deltaLog: mcardDeltaLog, goto: () => { switchMainMode('helpers'); openDeepCalculator('tab-mcard'); }, btnText:'몬스터 카드 도우미로 이동' });
    if (deckDeltaLog > 0.002)  changes.push({ key:'deck',   label:'스킬 · 영웅 덱',  deltaLog: deckDeltaLog,  goto: () => { switchMainMode('helpers'); openDeepCalculator('tab-deck'); }, btnText:'스킬·영웅 도우미로 이동' });
    if (unionDeltaLog > 0.002) changes.push({ key:'union',  label:'유니온 배치',     deltaLog: unionDeltaLog, goto: () => { switchMainMode('helpers'); openDeepCalculator('tab-union'); }, btnText:'유니온 도우미로 이동' });

    const extraRep = (typeof window.calcV17DiagExtraReport === 'function')
      ? window.calcV17DiagExtraReport()
      : { passive: { hasInput: false, isDiff: false }, spirit: { hasInput: false, isDiff: false }, btrait: { hasInput: false, isDiff: false }, extraChanges: [] };
    if (Array.isArray(extraRep.extraChanges)) extraRep.extraChanges.forEach(c => changes.push(c));

    return {
      userRune, recRune, runeDeltaLog, useRuneMsCmp, targetRecRuneLog,
      userCore, recCore, coreDeltaLog,
      userT2, recT2Log, t2DeltaLog, sim2,
      t1Diff, t1FilledCnt: t1Filled.length,
      t3DiffCnt, t3FilledCnt, t3ElemDiff, recT3Elem,
      t4Diff, t4FilledCnt: t4Filled.length,
      userMcard, recMcard, mcardDeltaLog,
      deckRep, deckDeltaLog,
      unionRep, unionDeltaLog,
      extraRep,
      totalGainLog, changes
    };
  }

  const DIAG_RED_DOT_MAP = {
  rune:    { main: 'helpers', cardSel: '[onclick*="openRuneHelperView"]', short: '룬·마법석' },
  core:    { main: 'helpers', cardSel: '[onclick*="tab-connect"]',        short: '소울커넥트' },
  trait1:  { main: 'helpers', cardSel: '[onclick*="openTraitHelperFromHub"]', short: '1차 특성' },
  trait2:  { main: 'helpers', cardSel: '[onclick*="openTraitHelperFromHub"]', short: '2차 특성' },
  trait3:  { main: 'helpers', cardSel: '[onclick*="openTraitHelperFromHub"]', short: '3차 특화' },
  trait4:  { main: 'helpers', cardSel: '[onclick*="openTraitHelperFromHub"]', short: '4차 링크' },
  mcard:   { main: 'helpers', cardSel: '[onclick*="tab-mcard"]',          short: '몬스터카드' },
  deck:    { main: 'helpers', cardSel: '[onclick*="tab-deck"]',           short: '스킬·영웅' },
  union:   { main: 'helpers', cardSel: '[onclick*="tab-union"]',          short: '유니온' },
  passive: { main: 'helpers', cardSel: '[onclick*="tab-passive-helper"]', short: '패시브' },
  btrait:  { main: 'helpers', cardSel: '[onclick*="tab-btrait"]',         short: '기본특성' },
  spirit:  { main: 'guides',  cardSel: '[onclick*="\'spirit\'"]',         short: '정령' }
};

function getDiagRedDotCheckSvg() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polyline points="20 6 9 17 4 12"/></svg>`;
}

window.shkGetDiagChanges = function() {
  try {
    return computeFullDiagnosisReport().changes || [];
  } catch (e) {
    return [];
  }
};

window.shkGetDiagAlertCount = function() {
  return window.shkGetDiagChanges().length;
};

// 알람 · 인벤토리 · 진단실 어디서든 해당 도우미로 바로 이동
window.shkGotoDiagChange = function(key) {
  const rep = computeFullDiagnosisReport();
  const ch = rep.changes.find(c => c.key === key);
  if (!ch || typeof ch.goto !== 'function') return;

  if (typeof window.toggleShkNotifDock === 'function') window.toggleShkNotifDock(false);
  if (typeof restoreInlineScannerToBody === 'function') restoreInlineScannerToBody();
  const mcEl = document.getElementById('mode_mychar_container');
  if (mcEl) mcEl.style.display = 'none';
  const sdEl = document.getElementById('mode_stage_diag_container');
  if (sdEl) sdEl.style.display = 'none';

  ch.goto();
  setTimeout(() => {
    refreshActiveHelperDiagSyncBar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 50);
};

// 항목별 원클릭 [인게임 적용 완료 (알림 끄기)] — 해당 도우미 · 알람 · 인벤토리 어디서나 동작
window.confirmSingleDiagChange = function(key) {
  const meta = DIAG_RED_DOT_MAP[key];
  let synced = false;

  if (key === 'rune') {
    if (window._latestBestRuneEval?.slots) {
      stageDiagState.runes = { ...stageDiagState.runes, ...window._latestBestRuneEval.slots };
      if (window._latestBestRuneEval.msSlots) {
        const nextMs = {};
        Object.keys(stageDiagState.runes).forEach(k => {
          const m = window._latestBestRuneEval.msSlots[k];
          nextMs[k] = m ? { id: m.id, tier: m.tier } : null;
        });
        stageDiagState.runeMs = nextMs;
      }
      if (typeof pinHelperBenchmark === 'function') pinHelperBenchmark('rune', true);
      synced = true;
    }
  } else if (key === 'core') {
    if (window._latestBestConnectEval?.slots) {
      stageDiagState.cores = window._latestBestConnectEval.slots.map(x => x ? { ...x } : null);
      if (typeof pinHelperBenchmark === 'function') pinHelperBenchmark('connect', true);
      synced = true;
    }
  } else if (key === 'trait1') {
    copyRecTrait1ToDiag(); synced = true;
  } else if (key === 'trait2') {
    copyRecTrait2ToDiag(); synced = true;
  } else if (key === 'trait3') {
    copyRecTrait3ToDiag(); synced = true;
  } else if (key === 'trait4') {
    copyRecTrait4ToDiag(); synced = true;
  } else if (key === 'mcard') {
    if (window._latestBestMcardEval?.cards) {
      stageDiagState.mcards = [0, 1, 2].map(i =>
        window._latestBestMcardEval.cards[i]
          ? { cardId: window._latestBestMcardEval.cards[i].cardId, syns: [...window._latestBestMcardEval.cards[i].syns] }
          : null
      );
      if (typeof pinHelperBenchmark === 'function') pinHelperBenchmark('mcard', true);
      synced = true;
    }
  } else if (key === 'deck') {
    copyRecDeckToDiag(true);
    if (typeof pinHelperBenchmark === 'function') pinHelperBenchmark('deck', true);
    synced = true;
  } else if (key === 'union') {
    copyRecUnionToDiag('both', true);
    if (typeof pinHelperBenchmark === 'function') pinHelperBenchmark('union', true);
    synced = true;
  } else if (key === 'passive') {
    if (typeof window.copyRecPassiveToDiag === 'function') { window.copyRecPassiveToDiag(); synced = true; }
  } else if (key === 'spirit') {
    if (typeof window.copyRecSpiritToDiag === 'function') { window.copyRecSpiritToDiag(); synced = true; }
  } else if (key === 'btrait') {
    if (window.v17DiagExtraState) {
      window.v17DiagExtraState.btraitCheck = { coreDone: true, elemDone: true, surplusOrder: true };
      try { localStorage.setItem('shk_diag_extra_v17', JSON.stringify(window.v17DiagExtraState)); } catch (e) {}
      synced = true;
    }
  }

  if (synced) {
    renderStageDiagAll();
    updateStageDiagEntryBadge();
    triggerAutoSave();
    if (typeof showGlobalCopyToast === 'function') {
      showGlobalCopyToast(`[${meta?.short || '세팅'}] 적용 확인 완료`, '진단 기록이 최신 추천으로 동기화되어 레드닷이 해제되었습니다.');
    }
  }
};

function upsertNavRedBadge(btnEl, count, tooltip) {
  if (!btnEl) return;
  let badge = btnEl.querySelector('.shk-nav-red-badge');
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'v17-nav-badge shk-nav-red-badge';
    btnEl.appendChild(badge);
  }
  if (count > 0) {
    badge.style.display = 'inline-flex';
    badge.classList.add('is-alert');
    badge.innerText = `${count}`;
    btnEl.classList.add('has-alert');
    if (tooltip) btnEl.title = tooltip;
  } else {
    badge.style.display = 'none';
    badge.classList.remove('is-alert');
    badge.innerText = '';
    btnEl.classList.remove('has-alert');
  }
}

function upsertDotOnEl(el, show, countText = '') {
  if (!el) return;
  let dot = el.querySelector('.shk-mini-red-dot');
  if (!dot) {
    dot = document.createElement('span');
    dot.className = 'shk-mini-red-dot';
    el.appendChild(dot);
  }
  dot.style.display = show ? 'inline-flex' : 'none';
  if (countText) {
    dot.classList.add('is-count');
    dot.innerText = countText;
  } else {
    dot.classList.remove('is-count');
    dot.innerText = '';
  }
}

// 현재 열린 도우미/가이드 최상단에 [인게임 적용 완료 · 알림 끄기] 공용 바 자동 표시
function refreshActiveHelperDiagSyncBar(repArg = null) {
  const rep = repArg || computeFullDiagnosisReport();
  const changes = rep.changes || [];
  const byKey = new Map(changes.map(c => [c.key, c]));

  const buildBarHtml = (matchedChanges, isMultiTraitHub = false) => {
    if (!matchedChanges.length) return '';
    const rows = matchedChanges.map(ch => {
      const gainStr = ch.deltaLog ? ` · <strong>${formatDeltaMultiplierText(ch.deltaLog)} 상승</strong>` : '';
      const goStepBtn = (isMultiTraitHub && /^trait([1-4])$/.test(ch.key))
        ? `<button type="button" class="shk-hdiag-jump-btn" onclick="changeTraitTabStep(${ch.key.slice(-1)})">${ch.key.slice(-1)}차 보기 →</button>`
        : '';
      return `
        <div class="shk-hdiag-row">
          <div class="shk-hdiag-info">
            <span class="shk-red-dot-pulse"></span>
            <span class="shk-hdiag-title">${ch.label} 변경 추천${gainStr}</span>
            <span class="shk-hdiag-sub">인게임에 반영하셨다면 우측 확인 버튼으로 알림을 끄세요.</span>
          </div>
          <div class="shk-hdiag-btns">
            ${goStepBtn}
            <button type="button" class="shk-hdiag-diag-btn" onclick="openMyCharUnifiedWorkspace('diag')">진단실 비교</button>
            <button type="button" class="shk-hdiag-ok-btn" onclick="confirmSingleDiagChange('${ch.key}')">${getDiagRedDotCheckSvg()}<span>적용 완료 (알림 끄기)</span></button>
          </div>
        </div>`;
    }).join('');
    return `<div class="shk-helper-diag-bar">${rows}</div>`;
  };

  const renderHost = (hostId, parentEl, insertBeforeEl, html) => {
    let host = document.getElementById(hostId);
    if (!html) {
      if (host) { host.innerHTML = ''; host.style.display = 'none'; }
      return;
    }
    if (!parentEl) return;
    if (!host) {
      host = document.createElement('div');
      host.id = hostId;
      if (insertBeforeEl && insertBeforeEl.parentNode === parentEl) {
        parentEl.insertBefore(host, insertBeforeEl);
      } else {
        parentEl.prepend(host);
      }
    }
    host.style.display = 'block';
    host.innerHTML = html;
  };

  // 1) 일반 도우미 (#deep_calc_view): 소울·덱·유니온·몬카·패시브·기본특성
  const deepView = document.getElementById('deep_calc_view');
  const deepVisible = deepView && deepView.style.display !== 'none' && document.getElementById('mode_deep_container')?.style.display !== 'none';
  let deepMatched = [];
  if (deepVisible) {
    const tabKeyMap = {
      'tab-connect': 'core',
      'tab-deck': 'deck',
      'tab-union': 'union',
      'tab-mcard': 'mcard',
      'tab-passive-helper': 'passive',
      'tab-btrait': 'btrait'
    };
    Object.entries(tabKeyMap).forEach(([tabId, cKey]) => {
      const el = document.getElementById(tabId);
      if (el && el.style.display !== 'none' && byKey.has(cKey)) deepMatched.push(byKey.get(cKey));
    });
  }
  renderHost('shk_hdiag_host_deep', deepView, deepView?.firstChild, buildBarHtml(deepMatched));

  // 2) 룬 & 마법석 도우미 (#newbie_rune_view)
  const runeView = document.getElementById('newbie_rune_view');
  const runeVisible = runeView && runeView.style.display !== 'none' && document.getElementById('mode_newbie_container')?.style.display !== 'none';
  renderHost('shk_hdiag_host_rune', runeView, runeView?.firstChild, buildBarHtml(runeVisible && byKey.has('rune') ? [byKey.get('rune')] : []));

  // 3) 1~4차 전직 특성 도우미 & 정령 가이드 (#guides_detail_view)
  const guidesView = document.getElementById('guides_detail_view');
  const guidesVisible = guidesView && guidesView.style.display !== 'none' && document.getElementById('mode_guides_container')?.style.display !== 'none';
  const dynBody = document.getElementById('guide_dynamic_body');
  let guideMatched = [];
  let isTraitHub = false;
  if (guidesVisible && typeof currentGuideType !== 'undefined') {
    if (currentGuideType === 'trait') {
      const step = typeof currentTraitTabStep === 'number' ? currentTraitTabStep : 0;
      if (step >= 1 && step <= 4) {
        const k = `trait${step}`;
        if (byKey.has(k)) guideMatched.push(byKey.get(k));
      } else {
        isTraitHub = true;
        ['trait1', 'trait2', 'trait3', 'trait4'].forEach(k => { if (byKey.has(k)) guideMatched.push(byKey.get(k)); });
      }
    } else if (currentGuideType === 'spirit') {
      if (byKey.has('spirit')) guideMatched.push(byKey.get('spirit'));
    }
  }
  renderHost('shk_hdiag_host_guide', dynBody?.parentElement, dynBody, buildBarHtml(guideMatched, isTraitHub));

  // 4) 01. 통합 인벤토리 최상단 슬림 변경 요약 바
  const invPanel = document.getElementById('v17_mychar_panel_inv');
  const invSummaryHtml = changes.length ? `
    <div class="shk-inv-diag-strip">
      <div class="shk-inv-diag-left">
        <span class="shk-red-dot-pulse"></span>
        <strong>세팅 변경 추천 ${changes.length}건</strong>
        <div class="shk-inv-diag-chips">
          ${changes.map(ch => `
            <span class="shk-inv-diag-chip">
              <button type="button" class="shk-inv-chip-go" onclick="shkGotoDiagChange('${ch.key}')">${ch.label} 이동 →</button>
              <button type="button" class="shk-inv-chip-ok" onclick="confirmSingleDiagChange('${ch.key}')" title="적용 완료(알림 끄기)">✓</button>
            </span>`).join('')}
        </div>
      </div>
      <div style="display:flex; gap:6px; flex-shrink:0;">
        <button type="button" class="shk-hdiag-diag-btn" onclick="switchMyCharSubTab('diag')">상세 비교</button>
        <button type="button" class="shk-hdiag-ok-btn" onclick="applyAllRecommendationsToDiag()">${getDiagRedDotCheckSvg()}<span>전체 확인</span></button>
      </div>
    </div>` : '';
  renderHost('shk_hdiag_host_inv', invPanel, invPanel?.firstChild, invSummaryHtml);

  // 5) 1~4차 특성 서브 버튼(허브 카드·상단 탭) & 9탭 수동 장착 비교 서브 탭 개별 레드닷 동기화
  syncSubButtonRedDots(byKey);
}

function syncSubButtonRedDots(byKey) {
  // (1) 1~4차 전직 특성 도우미: 상단 4개 라디오 탭 & 차수 선택 허브 4개 카드
  const guideBody = document.getElementById('guide_dynamic_body');
  if (guideBody && typeof currentGuideType !== 'undefined' && currentGuideType === 'trait') {
    [1, 2, 3, 4].forEach(step => {
      const ch = byKey.get(`trait${step}`);
      const hasDiff = Boolean(ch);

      // 상단 1~4차 서브 탭 버튼 (.radio-pill.tier-step-1~4)
      const pill = guideBody.querySelector(`.radio-pill.tier-step-${step}`);
      if (pill) {
        pill.classList.toggle('has-sub-reddot', hasDiff);
        upsertDotOnEl(pill, hasDiff);
      }

      // 차수 선택 허브 4개 카드 (.hub-card)
      const card = guideBody.querySelector(`.hub-card[onclick*="changeTraitTabStep(${step})"]`);
      if (card) {
        card.classList.toggle('has-sub-reddot', hasDiff);
        card.querySelector('.shk-sub-red-badge')?.remove();
        if (hasDiff) {
          const titleEl = card.querySelector('.hub-card-title');
          if (titleEl) {
            const b = document.createElement('span');
            b.className = 'shk-sub-red-badge';
            const txt = (ch.deltaLog && typeof formatDeltaMultiplierText === 'function')
              ? `변경 · ${formatDeltaMultiplierText(ch.deltaLog)}`
              : '변경 추천';
            b.innerHTML = `<i class="shk-red-dot-pulse"></i><span>${txt}</span>`;
            titleEl.appendChild(b);
          }
        }
      }
    });
  }

  // (2) 내 캐릭터 · 진단 > 03. 9탭 수동 장착 비교: 9개 서브 탭 버튼 (#diag_sw_*)
  const diagTabMap = [
    { id: 'diag_sw_rune',    keys: ['rune'] },
    { id: 'diag_sw_core',    keys: ['core'] },
    { id: 'diag_sw_trait',   keys: ['trait1', 'trait2', 'trait3', 'trait4'] },
    { id: 'diag_sw_mcard',   keys: ['mcard'] },
    { id: 'diag_sw_deck',    keys: ['deck'] },
    { id: 'diag_sw_union',   keys: ['union'] },
    { id: 'diag_sw_passive', keys: ['passive'] },
    { id: 'diag_sw_spirit',  keys: ['spirit'] },
    { id: 'diag_sw_btrait',  keys: ['btrait'] }
  ];
  diagTabMap.forEach(({ id, keys }) => {
    const btnEl = document.getElementById(id);
    if (!btnEl) return;
    const hitCnt = keys.filter(k => byKey.has(k)).length;
    btnEl.classList.toggle('has-sub-reddot', hitCnt > 0);
    upsertDotOnEl(btnEl, hitCnt > 0, hitCnt > 1 ? String(hitCnt) : '');
  });
}

function updateStageDiagEntryBadge() {
  const rep = computeFullDiagnosisReport();
  const changes = rep.changes || [];
  const totalCnt = changes.length;

  // 1) 사이드바 [내 캐릭터 · 진단]
  const btn = document.getElementById('stage_diag_entry_btn');
  const badge = document.getElementById('diag_entry_badge');
  if (btn && badge) {
    if (totalCnt > 0) {
      btn.classList.add('has-alert');
      badge.classList.add('is-alert');
      const pred = predictStageFromDeltaLog10(stageDiagState.curC, stageDiagState.curS, rep.totalGainLog);
      const gainTxt = rep.totalGainLog > 0.002 ? ` · +${pred.chGain.toFixed(1)}챕터` : '';
      badge.style.display = 'inline-flex';
      badge.innerText = `${totalCnt}`;
      btn.title = `내 캐릭터 · 진단 (변경 추천 ${totalCnt}건${gainTxt})`;
    } else {
      btn.classList.remove('has-alert');
      badge.classList.remove('is-alert');
      badge.style.display = 'none';
      badge.innerText = '';
      btn.title = '내 캐릭터 · 인벤토리 · 세팅 진단실 통합';
    }
  }

  // 2) 사이드바 [세팅 도우미] · [직업별 가이드] 레드닷 카운트
  const helperChanges = changes.filter(c => (DIAG_RED_DOT_MAP[c.key]?.main || 'helpers') === 'helpers');
  const guideChanges = changes.filter(c => DIAG_RED_DOT_MAP[c.key]?.main === 'guides');
  upsertNavRedBadge(document.getElementById('btn_mode_helpers'), helperChanges.length, helperChanges.length ? `세팅 도우미 (변경 추천 ${helperChanges.length}건)` : '세팅 도우미 모음');
  upsertNavRedBadge(document.getElementById('btn_mode_guides'), guideChanges.length, guideChanges.length ? `직업별 가이드 (변경 추천 ${guideChanges.length}건)` : '직업별 세팅 가이드');

  // 3) 모바일 하단 탭 + 내 캐릭터 서브탭(02·03) 레드닷
  upsertDotOnEl(document.querySelector('.v17-bnav-btn[data-v17tab="inventory"]'), totalCnt > 0, totalCnt > 0 ? String(totalCnt) : '');
  upsertDotOnEl(document.querySelector('.v17-bnav-btn[data-v17tab="helpers"]'), helperChanges.length > 0, helperChanges.length > 0 ? String(helperChanges.length) : '');
  upsertDotOnEl(document.querySelector('.v17-bnav-btn[data-v17tab="guides"]'), guideChanges.length > 0, guideChanges.length > 0 ? String(guideChanges.length) : '');
  upsertDotOnEl(document.getElementById('v17_mychar_tab_diag'), totalCnt > 0, totalCnt > 0 ? String(totalCnt) : '');
  upsertDotOnEl(document.getElementById('v17_mychar_tab_compare'), totalCnt > 0);

  // 4) [세팅 도우미] & [직업별 가이드] 허브 개별 카드에 게임 스타일 레드닷 배지 부착
  document.querySelectorAll('#helper_icons_accordion_section .min-hub-row, #guides_hub_view .min-hub-row').forEach(row => {
    row.classList.remove('has-diag-reddot');
    row.querySelector('.shk-hub-red-badge')?.remove();
  });

  const cardGroupMap = new Map();
  changes.forEach(ch => {
    const info = DIAG_RED_DOT_MAP[ch.key];
    if (!info || !info.cardSel) return;
    const scope = info.main === 'guides' ? '#guides_hub_view' : '#helper_icons_accordion_section';
    const row = document.querySelector(`${scope} .min-hub-row${info.cardSel}`);
    if (!row) return;
    if (!cardGroupMap.has(row)) cardGroupMap.set(row, []);
    cardGroupMap.get(row).push(ch);
  });

  cardGroupMap.forEach((list, row) => {
    row.classList.add('has-diag-reddot');
    const titleLine = row.querySelector('.min-hub-title-line');
    if (!titleLine) return;
    const badgeEl = document.createElement('span');
    badgeEl.className = 'shk-hub-red-badge';
    const labelTxt = list.length === 1
      ? (list[0].deltaLog ? `변경 · ${formatDeltaMultiplierText(list[0].deltaLog)}` : `${DIAG_RED_DOT_MAP[list[0].key]?.short || '변경'} 추천`)
      : `${list.length}건 변경 추천`;
    badgeEl.innerHTML = `<i class="shk-red-dot-pulse"></i><span>${labelTxt}</span>`;
    titleLine.appendChild(badgeEl);
  });

  // 5) 현재 열린 도우미 상단 확인 바 & 상단 종 알람 동기화
  refreshActiveHelperDiagSyncBar(rep);
  if (typeof window.shkRefreshNotifPanel === 'function') window.shkRefreshNotifPanel();
}

// 도우미/가이드/특성 탭 이동 시 상단 확인 바 자동 갱신 훅
(function initDiagRedDotNavHooks() {
  const hook = (fnName) => {
    if (typeof window[fnName] !== 'function' || window[fnName]._shkDiagHooked) return;
    const orig = window[fnName];
    const wrapped = function(...args) {
      const ret = orig.apply(this, args);
      try { refreshActiveHelperDiagSyncBar(); } catch (e) {}
      return ret;
    };
    wrapped._shkDiagHooked = true;
    window[fnName] = wrapped;
  };
  const run = () => {
    ['openDeepCalculator', 'openRuneHelperView', 'openTraitHelperFromHub', 'changeTraitTabStep', 'openCategoryGuideDirect', 'renderBuildGuideContent', 'switchMainMode', 'switchMyCharSubTab', 'switchStageDiagTab'].forEach(hook);
    try { updateStageDiagEntryBadge(); } catch (e) {}
  };
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => setTimeout(run, 250));
  else setTimeout(run, 250);
})();

  // ---- C. 진단실 뷰 제어 & 대시보드 렌더링 ----
  function openStageDiagView() {
    if (typeof openMyCharUnifiedWorkspace === 'function') {
      openMyCharUnifiedWorkspace('diag');
      return;
    }
    const _ec = document.getElementById("mode_encyclopedia_container"); if (_ec) _ec.style.display = "none";
    document.getElementById('mode_deep_container').style.display = 'none';
    document.getElementById('mode_newbie_container').style.display = 'none';
    document.getElementById('mode_guides_container').style.display = 'none';
    document.getElementById('mode_stage_diag_container').style.display = 'block';
    renderStageDiagAll();
  }

  // ---- 인벤토리 <-> 진단실 <-> 유니온·소울 해금 구간 100% 양방향 스테이지 동기화 ----
  function syncMasterInvStageVisual() {
    const activeEl = document.activeElement;
    const mc = document.getElementById('minv_cur_chap');
    const ms = document.getElementById('minv_cur_sub');
    if (mc && activeEl !== mc) mc.value = String(stageDiagState.curC);
    if (ms && activeEl !== ms) ms.value = String(stageDiagState.curS);
    const hpEl = document.getElementById('minv_stage_hp_preview');
    if (hpEl) {
      const logHp = getStageBossLog10HP(stageDiagState.curC, stageDiagState.curS);
      const def = getStageMonsterDef(stageDiagState.curC, stageDiagState.curS);
      hpEl.innerText = `체력 ${formatStageHpFromLog10(logHp)} · 방어 ${def.toLocaleString()}`;
    }
  }

  function syncStageEverywhere(chap, sub, source) {
    const c = Math.max(1, Math.min(1810, parseInt(chap, 10) || 1));
    const s = Math.max(1, Math.min(50, parseInt(sub, 10) || 1));
    stageDiagState.curC = c;
    stageDiagState.curS = s;
    if (typeof mcardCondState !== 'undefined') mcardCondState.chap = c;
    if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();

    // 1) 상대방 입력창 동기화 (현재 타이핑 중인 칸은 건드리지 않음)
    if (source !== 'diag') {
      const dc = document.getElementById('diag_cur_chap'), ds = document.getElementById('diag_cur_sub');
      if (dc && document.activeElement !== dc) dc.value = String(c);
      if (ds && document.activeElement !== ds) ds.value = String(s);
    }
    syncMasterInvStageVisual();

    // 2) 챕터 기준 유니온 해금 스테이지 & 소울커넥트 슬롯 자동 동기화
    const targetUnionIdx = c >= 480 ? 8 : (c >= 440 ? 7 : (c >= 400 ? 6 : (c >= 360 ? 5 : (c >= 320 ? 4 : (c >= 280 ? 3 : (c >= 240 ? 2 : (c >= 200 ? 1 : 0)))))));
    const targetScSlots = c >= 800 ? 6 : (c >= 500 ? 5 : (c >= 400 ? 4 : (c >= 300 ? 3 : 2)));
    const slotsChanged = (currentConnectStageSlots !== targetScSlots);

    if (currentUnionStageIdx !== targetUnionIdx) {
      currentUnionStageIdx = targetUnionIdx;
      const uSel = document.getElementById('minv_union_stage');
      if (uSel) uSel.value = String(targetUnionIdx);
      renderUnionStageButtons();
      calculateAndRenderUnionBoard();
    }
    if (slotsChanged) {
      currentConnectStageSlots = targetScSlots;
      [2, 3, 4, 5, 6].forEach(n => document.getElementById('sc_stage_' + n)?.classList.toggle('selected', n === targetScSlots));
    }
    const scStgCond = document.getElementById('sc_sel_stage');
    if (scStgCond) scStgCond.value = c >= 350 ? '3' : (c >= 300 ? '2' : (c >= 250 ? '1' : '0'));
    if (slotsChanged) calculateBestConnectLoadout();

    if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') {
      syncMasterInvVisualControls();
    }
    if (document.getElementById('mode_stage_diag_container')?.style.display === 'block') {
      renderStageDiagDashboard();
      if (slotsChanged) renderStageDiagBody();
    }
    updateStageDiagEntryBadge();
    triggerAutoSave();
  }

  function clampStageInputEl(el, maxVal) {
    if (!el) return '';
    const raw = (el.value || '').trim();
    if (raw === '') return '';
    const num = parseInt(raw, 10);
    if (isNaN(num)) return '';
    if (num > maxVal) {
      el.value = String(maxVal);
      return String(maxVal);
    }
    if (num < 1) {
      el.value = '1';
      return '1';
    }
    return String(num);
  }

  let _shkStageInputDebounce = null;

  function onMasterInvStageInput() {
    const rawC = clampStageInputEl(document.getElementById('minv_cur_chap'), 1810);
    const rawS = clampStageInputEl(document.getElementById('minv_cur_sub'), 50);
    if (rawC === '' || rawS === '') return;
    stageDiagState.curC = parseInt(rawC, 10);
    stageDiagState.curS = parseInt(rawS, 10);
    syncMasterInvStageVisual();
    if (_shkStageInputDebounce) clearTimeout(_shkStageInputDebounce);
    _shkStageInputDebounce = setTimeout(() => {
      _shkStageInputDebounce = null;
      syncStageEverywhere(stageDiagState.curC, stageDiagState.curS, 'minv');
      if (document.getElementById('tab-passive-helper')?.style.display !== 'none' && typeof renderPassiveHelperAll === 'function') renderPassiveHelperAll();
    }, 220);
  }

  function stepMinvStage(deltaChap) {
    const nextC = Math.max(1, Math.min(1810, stageDiagState.curC + deltaChap));
    syncStageEverywhere(nextC, stageDiagState.curS, 'step');
    if (document.getElementById('tab-passive-helper')?.style.display !== 'none' && typeof renderPassiveHelperAll === 'function') renderPassiveHelperAll();
  }

  function onStageDiagInputChange() {
    const rawC  = clampStageInputEl(document.getElementById('diag_cur_chap'), 1810);
    const rawS  = clampStageInputEl(document.getElementById('diag_cur_sub'), 50);
    const rawTC = clampStageInputEl(document.getElementById('diag_tar_chap'), 1810);
    const rawTS = clampStageInputEl(document.getElementById('diag_tar_sub'), 50);
    if (rawTC !== '') stageDiagState.tarC = parseInt(rawTC, 10);
    if (rawTS !== '') stageDiagState.tarS = parseInt(rawTS, 10);
    if (rawC !== '' && rawS !== '') {
      stageDiagState.curC = parseInt(rawC, 10);
      stageDiagState.curS = parseInt(rawS, 10);
      const prevEl = document.getElementById('diag_cur_hp_preview');
      if (prevEl) {
        const logHp = getStageBossLog10HP(stageDiagState.curC, stageDiagState.curS);
        const def = getStageMonsterDef(stageDiagState.curC, stageDiagState.curS);
        prevEl.innerText = `체력 ${formatStageHpFromLog10(logHp)} · 방어 ${def.toLocaleString()}`;
      }
    }
    if (_shkStageInputDebounce) clearTimeout(_shkStageInputDebounce);
    _shkStageInputDebounce = setTimeout(() => {
      _shkStageInputDebounce = null;
      if (rawC !== '' && rawS !== '') {
        syncStageEverywhere(stageDiagState.curC, stageDiagState.curS, 'diag');
      } else {
        renderStageDiagDashboard();
        triggerAutoSave();
      }
    }, 200);
  }

  function setDiagTargetOffset(addChap) {
    const nextC = Math.min(1810, stageDiagState.curC + addChap);
    stageDiagState.tarC = nextC;
    stageDiagState.tarS = 1;
    const tc = document.getElementById('diag_tar_chap'), ts = document.getElementById('diag_tar_sub');
    if (tc) tc.value = nextC;
    if (ts) ts.value = 1;
    renderStageDiagDashboard();
    triggerAutoSave();
  }

  // ---- 스펙 코드(SHK-V1 / SHK-ALL2) 초압축 직렬화 / 복원 ----
  function packStageDiagForCode(st, runeIdxMap) {
    if (!st) return null;
    const out = { cs: [st.curC || 800, st.curS || 1, st.tarC || 850, st.tarS || 1] };
    const rKeys = ['armor_top','armor_mid','armor_bot','abyss','ring','neck','emblem','weap_1','weap_2','weap_3'];
    const rArr = rKeys.map(k => (st.runes && st.runes[k] && runeIdxMap.has(st.runes[k])) ? runeIdxMap.get(st.runes[k]) : -1);
    if (rArr.some(v => v >= 0)) out.rn = rArr;

    if (st.runeMs && typeof MAGIC_STONE_DB !== 'undefined') {
      const msIdxMap = new Map(MAGIC_STONE_DB.map((m, i) => [m.id, i]));
      const tShort = { normal:'0', middle:'1', advanced:'2', unique:'3', legend:'4', mythic:'5', ancient:'6' };
      const rmsArr = rKeys.map(k => {
        const m = st.runeMs[k];
        return (m && m.id && msIdxMap.has(m.id) && tShort[m.tier]) ? `${msIdxMap.get(m.id)}:${tShort[m.tier]}` : null;
      });
      if (rmsArr.some(Boolean)) out.rms = rmsArr;
    }

    const tMap = { ancient:'a', mythic:'m', legend:'l', unique:'u', advanced:'d' };
    if (Array.isArray(st.cores) && st.cores.some(Boolean)) {
      out.cr = st.cores.slice(0, 6).map(x => x ? [tMap[x.tier] || 'a', x.coreId] : null);
    }
    if (Array.isArray(st.trait1) && st.trait1.some(Boolean)) out.t1 = st.trait1.slice(0, 5);
    if (st.trait2Initialized && st.trait2) {
      const t = st.trait2;
      out.t2 = [t.markRoot||0, t.critRoot||0, t.mark.r1, t.mark.r2, t.mark.r3, t.mark.r4, t.crit.r1, t.crit.r2, t.crit.r3, t.crit.r4];
    }
    if (st.trait3Elem) out.t3e = st.trait3Elem;
    if (Array.isArray(st.trait3) && st.trait3.some(v => v !== null && v !== undefined)) out.t3 = st.trait3.slice(0, 7);
    if (Array.isArray(st.trait4) && st.trait4.some(x => x && x.linkId)) out.t4 = st.trait4.slice(0, 5).map(x => x && x.linkId ? (x.skill ? [x.linkId, x.skill] : x.linkId) : null);
    if (Array.isArray(st.mcards) && st.mcards.some(x => x && x.cardId)) out.mc = st.mcards.slice(0, 3);

    const shortSk = u => u ? String(u).replace(/^skill_/, '') : null;
    const shortHr = u => u ? String(u).replace(/^hero_/, '')  : null;
    if (st.deck && ((st.deck.skills || []).some(Boolean) || (st.deck.heroes || []).some(Boolean))) {
      out.dk = { s: (st.deck.skills || []).slice(0, 7).map(shortSk), h: (st.deck.heroes || []).slice(0, 6).map(shortHr) };
    }
    if (st.union && ((st.union.skill || []).some(r => (r || []).some(Boolean)) || (st.union.hero || []).some(r => (r || []).some(Boolean)))) {
      out.un = {
        s: (st.union.skill || []).slice(0, 5).map(r => (r || []).slice(0, 5).map(shortSk)),
        h: (st.union.hero  || []).slice(0, 5).map(r => (r || []).slice(0, 5).map(shortHr))
      };
    }
    return out;
  }

  function unpackStageDiagFromCode(dg) {
    const st = createDefaultStageDiagState();
    if (!dg || typeof dg !== 'object') return st;
    if (Array.isArray(dg.cs)) {
      st.curC = dg.cs[0] || 800; st.curS = dg.cs[1] || 1;
      st.tarC = dg.cs[2] || 850; st.tarS = dg.cs[3] || 1;
    }
    const rKeys = ['armor_top','armor_mid','armor_bot','abyss','ring','neck','emblem','weap_1','weap_2','weap_3'];
    if (Array.isArray(dg.rn)) {
      rKeys.forEach((k, i) => { const idx = dg.rn[i]; st.runes[k] = (idx >= 0 && RUNE_DB[idx]) ? RUNE_DB[idx].id : null; });
    }
    if (Array.isArray(dg.rms) && typeof MAGIC_STONE_DB !== 'undefined') {
      const tRev = { '0':'normal', '1':'middle', '2':'advanced', '3':'unique', '4':'legend', '5':'mythic', '6':'ancient' };
      rKeys.forEach((k, i) => {
        const tok = dg.rms[i];
        if (!tok) return;
        const [iStr, tStr] = String(tok).split(':');
        const m = MAGIC_STONE_DB[parseInt(iStr, 10)];
        if (m && tRev[tStr]) st.runeMs[k] = { id: m.id, tier: tRev[tStr] };
      });
    }
    if (Array.isArray(dg.cr)) {
      const tRev = { a:'ancient', m:'mythic', l:'legend', u:'unique', d:'advanced' };
      st.cores = dg.cr.slice(0, 6).map(x => x ? { tier: tRev[x[0]] || 'ancient', coreId: x[1] } : null);
    }
    if (Array.isArray(dg.t1)) st.trait1 = dg.t1.slice(0, 5);
    if (Array.isArray(dg.t2) && dg.t2.length >= 10) {
      st.trait2Initialized = true;
      st.trait2 = {
        markRoot: dg.t2[0] || 0, critRoot: dg.t2[1] || 0,
        mark: { r1: dg.t2[2], r2: dg.t2[3], r3: dg.t2[4], r4: dg.t2[5] },
        crit: { r1: dg.t2[6], r2: dg.t2[7], r3: dg.t2[8], r4: dg.t2[9] }
      };
    }
    if (typeof dg.t3e === 'string') st.trait3Elem = dg.t3e;
    if (Array.isArray(dg.t3)) st.trait3 = dg.t3.slice(0, 7);
    if (Array.isArray(dg.t4)) st.trait4 = dg.t4.slice(0, 5).map(v => !v ? null : (Array.isArray(v) ? { linkId: v[0], skill: v[1] || null } : { linkId: v, skill: null }));
    if (Array.isArray(dg.mc)) st.mcards = dg.mc.slice(0, 3);
    const fullSk = s => s ? (String(s).startsWith('skill_') ? s : `skill_${s}`) : null;
    const fullHr = s => s ? (String(s).startsWith('hero_')  ? s : `hero_${s}`)  : null;
    if (dg.dk) {
      st.deck = {
        skills: (dg.dk.s || []).slice(0, 7).map(fullSk),
        heroes: (dg.dk.h || []).slice(0, 6).map(fullHr)
      };
    }
    if (dg.un) {
      st.union = {
        activeType: 'skill',
        skill: (dg.un.s || []).slice(0, 5).map(r => (r || []).slice(0, 5).map(fullSk)),
        hero:  (dg.un.h || []).slice(0, 5).map(r => (r || []).slice(0, 5).map(fullHr))
      };
    }
    return mergeDefaultStageDiagState(st);
  }

  const DIAG_ALL_TAB_KEYS = ['rune', 'core', 'trait', 'mcard', 'deck', 'union', 'passive', 'spirit', 'btrait'];

  function switchStageDiagTab(tab) {
    stageDiagState.activeTab = tab;
    DIAG_ALL_TAB_KEYS.forEach(k => document.getElementById('diag_sw_' + k)?.classList.toggle('active', k === tab));
    renderStageDiagBody();
    triggerAutoSave();
  }

  function switchStageDiagTraitStep(step) {
    stageDiagState.activeTraitStep = step;
    renderStageDiagBody();
    triggerAutoSave();
  }

  function renderStageDiagAll() {
    DIAG_ALL_TAB_KEYS.forEach(k => document.getElementById('diag_sw_' + k)?.classList.toggle('active', k === stageDiagState.activeTab));
    renderStageDiagDashboard();
    renderStageDiagBody();
    updateStageDiagEntryBadge();
  }

  function renderStageDiagDashboard() {
    const { curC, curS, tarC, tarS } = stageDiagState;
    const curLog = getStageBossLog10HP(curC, curS);
    const tarLog = getStageBossLog10HP(tarC, tarS);
    const curDef = getStageMonsterDef(curC, curS);
    const tarDef = getStageMonsterDef(tarC, tarS);
    const curRew = getStageIdleRewards(curC, curS);
    const tarRew = getStageIdleRewards(tarC, tarS);
    const diffLog = tarLog - curLog;

    const prevEl = document.getElementById('diag_cur_hp_preview');
    if (prevEl) prevEl.innerText = `체력 ${formatStageHpFromLog10(curLog)} · 방어 ${curDef.toLocaleString()}`;

    // 좌측 카드: 목표 스테이지 필요 배율
    const targetCard = document.getElementById('diag_target_result_card');
    if (targetCard) {
      const bossTip = (tarC >= 20 && tarS % 10 === 0)
        ? `<div style="font-size:11px; color:#fde047; background:rgba(250,204,21,0.1); border:1px solid rgba(250,204,21,0.35); border-radius:7px; padding:5px 8px;">경계 역전 팁: ${tarC}-${tarS} 보스보다 다음 단계(${tarS===50?`${tarC+1}-1`:`${tarC}-${tarS+1}`})가 체력이 약 8.1% 더 낮습니다.</div>`
        : '';
      targetCard.innerHTML = `
        <div>
          <div style="font-size:12px; font-weight:800; color:#7dd3fc;">목표 스테이지까지 필요 배율 (${curC}-${curS} ➔ ${tarC}-${tarS})</div>
          <div style="font-size:26px; font-weight:900; color:#38bdf8; margin:4px 0;">${diffLog >= 0 ? formatDeltaMultiplierText(diffLog) : '이미 목표 돌파 상태'}</div>
          ${diffLog > 0 ? `<div style="font-size:12px; color:#fde047; font-weight:800;">단위 환산: 약 ${(diffLog / 4).toFixed(2)} 단위(문자) 상승 필요 (Δlog10 = +${diffLog.toFixed(2)})</div>` : ''}
        </div>
        <div style="background:#090e1a; border:1px solid #26334a; border-radius:9px; padding:9px 11px; font-size:12px; color:#cbd5e1; line-height:1.65;">
          <div>• 보스 체력: <strong style="color:#ffffff;">${formatStageHpFromLog10(curLog)}</strong> ➔ <strong style="color:#7dd3fc;">${formatStageHpFromLog10(tarLog)}</strong></div>
          <div>• 몬스터 방어력: <strong>${curDef.toLocaleString()}</strong> ➔ <strong style="color:#fda4af;">${tarDef.toLocaleString()}</strong> (${tarDef - curDef >= 0 ? '+' : ''}${(tarDef - curDef).toLocaleString()})</div>
          <div>• 방치 보상(/h · /m): 1번 ${curRew.r1.toLocaleString()}➔<strong style="color:#6ee7b7;">${tarRew.r1.toLocaleString()}/h</strong> · 2번 ${curRew.r2.toLocaleString()}➔<strong style="color:#6ee7b7;">${tarRew.r2.toLocaleString()}/m</strong></div>
        </div>
        ${bossTip}`;
    }

    // 우측 카드: 추천 세팅 변경 시 예상 도달 스테이지
    const rep = computeFullDiagnosisReport();
    const predCard = document.getElementById('diag_predict_result_card');
    if (predCard) {
      predCard.classList.toggle('has-change', rep.changes.length > 0);
      const anyNumericInput = rep.userRune.hasInput || rep.userCore.hasInput || rep.userT2.hasInput || rep.userMcard.hasInput || rep.deckRep.hasInput || rep.unionRep.hasInput;
      const pred = predictStageFromDeltaLog10(curC, curS, rep.totalGainLog);
      const predDef = getStageMonsterDef(pred.c, pred.s);
      const defDiff = predDef - curDef;

      let breakdownLines = [];
      if (rep.deckRep.hasInput)  breakdownLines.push(`• 스킬 · 영웅: <strong style="color:${rep.deckDeltaLog>0.002?'#fde047':'#34d399'};">${rep.deckDeltaLog>0.002 ? formatDeltaMultiplierText(rep.deckDeltaLog) + ' 상승' : '현재 추천과 동일(최적)'}</strong>`);
      if (rep.unionRep.hasInput) breakdownLines.push(`• 유니온 배치: <strong style="color:${rep.unionDeltaLog>0.002?'#fde047':'#34d399'};">${rep.unionDeltaLog>0.002 ? formatDeltaMultiplierText(rep.unionDeltaLog) + ' 상승' : '현재 추천과 동일(최적)'}</strong>`);
      if (rep.userRune.hasInput) breakdownLines.push(`• ${rep.useRuneMsCmp ? '룬 · 마법석 10칸' : '룬 10칸'}: <strong style="color:${rep.runeDeltaLog>0.002?'#fde047':'#34d399'};">${rep.runeDeltaLog>0.002 ? formatDeltaMultiplierText(rep.runeDeltaLog) + ' 상승' : '현재 추천과 동일(최적)'}</strong>`);
      if (rep.userCore.hasInput) breakdownLines.push(`• 소울 6칸: <strong style="color:${rep.coreDeltaLog>0.002?'#fde047':'#34d399'};">${rep.coreDeltaLog>0.002 ? formatDeltaMultiplierText(rep.coreDeltaLog) + ' 상승' : '현재 추천과 동일(최적)'}</strong>`);
      if (rep.userT2.hasInput)   breakdownLines.push(`• 2차 특성: <strong style="color:${rep.t2DeltaLog>0.002?'#fde047':'#34d399'};">${rep.t2DeltaLog>0.002 ? formatDeltaMultiplierText(rep.t2DeltaLog) + ' 상승' : '현재 추천과 동일(최적)'}</strong>`);
      if (rep.t1Diff || rep.t3DiffCnt > 0 || rep.t4Diff) {
        const extraNames = [rep.t1Diff ? '1차 특성' : '', rep.t3DiffCnt > 0 ? '3차 특화' : '', rep.t4Diff ? '4차 링크' : ''].filter(Boolean).join(' · ');
        breakdownLines.push(`• 추가 최적화 가능: <strong style="color:#fb7185;">${extraNames} 변경 시 추가 돌파 가능</strong>`);
      }
      if (rep.userMcard.hasInput) breakdownLines.push(`• 몬스터 카드: <strong style="color:${rep.mcardDeltaLog>0.002?'#fde047':'#34d399'};">${rep.mcardDeltaLog>0.002 ? formatDeltaMultiplierText(rep.mcardDeltaLog) + ' 상승' : '현재 추천과 동일(최적)'}</strong>`);

      predCard.innerHTML = !anyNumericInput
        ? `<div>
            <div style="font-size:12px; font-weight:800; color:#6ee7b7;">추천 세팅으로 변경 시 예상 도달 스테이지</div>
            <div style="font-size:21px; font-weight:900; color:#94a3b8; margin:8px 0;">아래에서 현재 착용 세팅을 입력하세요</div>
            <div style="font-size:12px; color:#cbd5e1; line-height:1.6;">아래 스위치에서 <strong>내 현재 룬·마법석 / 소울 / 특성 / 몬카 / 스킬·영웅 / 유니온</strong>을 입력하면, 시뮬레이터 추천 세팅 대비 <strong>몇 배 강해지고 몇 스테이지까지 뚫을 수 있는지</strong> 즉시 계산됩니다.</div>
          </div>`
        : `<div>
            <div style="font-size:12px; font-weight:800; color:#6ee7b7;">추천 세팅 변경 시 총 상승 배율 &amp; 예상 도달</div>
            <div style="font-size:25px; font-weight:900; color:#fde047; margin:4px 0;">
              ${curC}-${curS} ➔ <span style="color:#34d399;">${pred.c}-${pred.s}${pred.capped ? ' (최종)' : ''}</span>
              <span style="font-size:14px; color:#ffffff;">(+${pred.chGain.toFixed(1)} 챕터)</span>
            </div>
            <div style="font-size:12.5px; color:#a7f3d0; font-weight:800;">
              총 상승 배율: ${rep.totalGainLog > 0.002 ? formatDeltaMultiplierText(rep.totalGainLog) : '1.00배 (이미 최적 세팅!)'}
            </div>
          </div>
          <div style="background:#090e1a; border:1px solid #26334a; border-radius:9px; padding:9px 11px; font-size:12px; color:#e2e8f0; line-height:1.65;">
            ${breakdownLines.join('<br>')}
          </div>
          ${defDiff > 0 ? `<div style="font-size:11px; color:#fda4af;">방어력 보정 참고: 도달 구간 몬스터 방어력이 +${defDiff.toLocaleString()} 상승하므로 방어 관통이 부족하면 실제 도달은 1~3챕터 낮아질 수 있습니다.</div>` : ''}`;
    }

    // 탭 미니 배지 갱신
    const setTabBadge = (id, hasInput, isDiff) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!hasInput) { el.style.background = '#334155'; el.style.color = '#cbd5e1'; el.innerText = '미입력'; }
      else if (isDiff) { el.style.background = '#e11d48'; el.style.color = '#ffffff'; el.innerText = '변경추천'; }
      else { el.style.background = '#059669'; el.style.color = '#ffffff'; el.innerText = '최적'; }
    };
    setTabBadge('diag_tab_badge_rune', rep.userRune.hasInput, rep.runeDeltaLog > 0.002);
    setTabBadge('diag_tab_badge_core', rep.userCore.hasInput, rep.coreDeltaLog > 0.002);
    const anyTraitIn = rep.userT2.hasInput || rep.t1FilledCnt > 0 || rep.t3FilledCnt > 0 || rep.t4FilledCnt > 0;
    const anyTraitDiff = rep.t2DeltaLog > 0.002 || rep.t1Diff || rep.t3DiffCnt > 0 || rep.t4Diff;
    setTabBadge('diag_tab_badge_trait', anyTraitIn, anyTraitDiff);
    setTabBadge('diag_tab_badge_mcard',   rep.userMcard.hasInput, rep.mcardDeltaLog > 0.002);
    setTabBadge('diag_tab_badge_deck',    rep.deckRep.hasInput,   rep.deckDeltaLog  > 0.002);
    setTabBadge('diag_tab_badge_union',   rep.unionRep.hasInput,  rep.unionDeltaLog > 0.002);
    setTabBadge('diag_tab_badge_passive', rep.extraRep?.passive?.hasInput, rep.extraRep?.passive?.isDiff);
    setTabBadge('diag_tab_badge_spirit',  rep.extraRep?.spirit?.hasInput,  rep.extraRep?.spirit?.isDiff);
    setTabBadge('diag_tab_badge_btrait',  rep.extraRep?.btrait?.hasInput,  rep.extraRep?.btrait?.isDiff);

    // 종합 변경사항 감지 & 도우미 유도 배너
    const alertWrap = document.getElementById('diag_master_alert_wrap');
    if (alertWrap) {
      if (rep.changes.length === 0) {
        alertWrap.innerHTML = anyTraitIn || rep.userRune.hasInput || rep.userCore.hasInput || rep.userMcard.hasInput || rep.deckRep.hasInput || rep.unionRep.hasInput
          ? `<div class="diag-alert-banner all-good"><strong style="font-size:13.5px; color:#6ee7b7;">입력하신 모든 항목이 현재 시뮬레이터 추천 세팅과 일치합니다.</strong></div>`
          : '';
      } else {
        const btns = rep.changes.map((ch, idx) => `<button type="button" class="diag-goto-btn" onclick="executeDiagGoto(${idx})">${ch.label}${ch.deltaLog ? ` (${formatDeltaMultiplierText(ch.deltaLog)})` : ''} — ${ch.btnText} ➔</button>`).join('');
        window._diagGotoActions = rep.changes.map(c => c.goto);
        alertWrap.innerHTML = `<div class="diag-alert-banner">
          <div style="flex:1; min-width:240px;">
            <div style="font-size:14px; font-weight:900; color:#fde047;">시뮬레이터 추천 변경사항 발생 (${rep.changes.length}건 감지)</div>
            <div style="font-size:12px; color:#e2e8f0; margin-top:2px;">도우미로 이동해 추천 배치를 확인하거나, 인게임에 이미 적용하셨다면 우측 <strong>[인게임 적용 완료]</strong>를 눌러 알림을 종료하세요.</div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:7px; align-items:center;">
            ${btns}
            <button type="button" class="bench-confirm-btn has-change" onclick="applyAllRecommendationsToDiag()">${getConfirmCheckSvg()}<span>세팅 적용 확인 (전체 알림 끄기)</span></button>
          </div>
        </div>`;
      }
    }
  }

  function syncRecDeckToDiagIfInputted() {
    if (!stageDiagState?.deck) return;
    if (!(stageDiagState.deck.skills || []).some(Boolean) && !(stageDiagState.deck.heroes || []).some(Boolean)) return;
    copyRecDeckToDiag(true);
  }

  function syncRecUnionToDiagIfInputted() {
    if (!stageDiagState?.union) return;
    const hasSk = (stageDiagState.union.skill || []).some(r => (r || []).some(Boolean));
    const hasHr = (stageDiagState.union.hero  || []).some(r => (r || []).some(Boolean));
    if (hasSk) copyRecUnionToDiag('skill', true);
    if (hasHr) copyRecUnionToDiag('hero', true);
  }

  function applyAllRecommendationsToDiag() {
    if (window._latestBestRuneEval?.slots && Object.values(stageDiagState.runes || {}).some(Boolean)) {
      stageDiagState.runes = { ...stageDiagState.runes, ...window._latestBestRuneEval.slots };
      if (window._latestBestRuneEval.msSlots) {
        const nextMs = {};
        Object.keys(stageDiagState.runes).forEach(k => {
          const m = window._latestBestRuneEval.msSlots[k];
          nextMs[k] = m ? { id: m.id, tier: m.tier } : null;
        });
        stageDiagState.runeMs = nextMs;
      }
      pinHelperBenchmark('rune', true);
    }
    if (window._latestBestConnectEval?.slots && (stageDiagState.cores || []).some(Boolean)) {
      stageDiagState.cores = window._latestBestConnectEval.slots.map(x => x ? { ...x } : null);
      pinHelperBenchmark('connect', true);
    }
    if (stageDiagState.trait2Initialized) copyRecTrait2ToDiag();
    if ((stageDiagState.trait1 || []).some(Boolean)) copyRecTrait1ToDiag();
    if (stageDiagState.trait3Elem || (stageDiagState.trait3 || []).some(v => v !== null && v !== undefined)) copyRecTrait3ToDiag();
    if ((stageDiagState.trait4 || []).some(x => x && x.linkId)) copyRecTrait4ToDiag();
    if (window._latestBestMcardEval?.cards && (stageDiagState.mcards || []).some(x => x && x.cardId)) {
      stageDiagState.mcards = [0, 1, 2].map(i => window._latestBestMcardEval.cards[i] ? { cardId: window._latestBestMcardEval.cards[i].cardId, syns: [...window._latestBestMcardEval.cards[i].syns] } : null);
      pinHelperBenchmark('mcard', true);
    }
    if ((stageDiagState.deck?.skills || []).some(Boolean) || (stageDiagState.deck?.heroes || []).some(Boolean)) {
      syncRecDeckToDiagIfInputted();
      pinHelperBenchmark('deck', true);
    }
    if ((stageDiagState.union?.skill || []).some(r => (r || []).some(Boolean)) || (stageDiagState.union?.hero || []).some(r => (r || []).some(Boolean))) {
      syncRecUnionToDiagIfInputted();
      pinHelperBenchmark('union', true);
    }
    if (typeof window.applyV17DiagExtraRecs === 'function') window.applyV17DiagExtraRecs();
    renderStageDiagAll();
    updateStageDiagEntryBadge();
    triggerAutoSave();
 showGlobalCopyToast('진단실 전체 세팅 동기화 완료!', '현재 시뮬레이터 추천 세팅으로 내 진단 기록이 업데이트되어 알림이 종료되었습니다.');
  }

  function executeDiagGoto(idx) {
    if (window._diagGotoActions && window._diagGotoActions[idx]) {
      window._diagGotoActions[idx]();
      setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60);
    }
  }

  // ---- D. 하단 3대 스위치 탭 렌더링 (룬 / 소울 / 1~4차 특성) ----
  function copyRecRunesToDiag() {
    const rec = window._latestBestRuneEval;
    if (!rec?.slots || !Object.values(rec.slots).some(Boolean)) {
      alert('먼저 [룬 & 마법석 도우미]에서 보유 중인 룬을 선택해 주세요.');
      return;
    }
    stageDiagState.runes = { ...stageDiagState.runes, ...rec.slots };
    const nextMs = createDefaultStageDiagState().runeMs;
    if (rec.msSlots) {
      Object.keys(nextMs).forEach(k => {
        const m = rec.msSlots[k];
        nextMs[k] = m ? { id: m.id, tier: m.tier } : null;
      });
    }
    stageDiagState.runeMs = nextMs;
    renderStageDiagAll();
    triggerAutoSave();
  }
  function clearDiagRunes() {
    stageDiagState.runes  = createDefaultStageDiagState().runes;
    stageDiagState.runeMs = createDefaultStageDiagState().runeMs;
    renderStageDiagAll();
    triggerAutoSave();
  }

  function copyRecCoresToDiag() {
    const rec = window._latestBestConnectEval?.slots;
    if (!rec || !rec.some(Boolean)) {
      alert('먼저 [소울커넥트 도우미]에서 보유 중인 코어를 선택해 주세요.');
      return;
    }
    stageDiagState.cores = rec.map(x => x ? { ...x } : null);
    renderStageDiagAll();
    triggerAutoSave();
  }
  function clearDiagCores() {
    stageDiagState.cores = [null, null, null, null, null, null];
    renderStageDiagAll();
    triggerAutoSave();
  }

  function copyRecTrait1ToDiag() {
    const rec = getRecommended1stTraits(guideJob, currentTrait1stLv, traitUseOvergrowth).activeTraits;
    stageDiagState.trait1 = [0, 1, 2, 3, 4].map(i => rec[i]?.id || null);
    renderStageDiagAll();
    triggerAutoSave();
  }
  function clearDiagTrait1() { stageDiagState.trait1 = [null, null, null, null, null]; renderStageDiagAll(); triggerAutoSave(); }

  function copyRecTrait2ToDiag() {
    const sim = simulate2ndJobTree(currentTrait2ndLv);
    stageDiagState.trait2Initialized = true;
    stageDiagState.trait2 = {
      markRoot: sim.markRoot.cur,
      critRoot: sim.critRoot.cur,
      mark: { r1: sim.mark.r1.map(n => n.cur), r2: sim.mark.r2.map(n => n.cur), r3: sim.mark.r3.map(n => n.cur), r4: sim.mark.r4.map(n => n.cur) },
      crit: { r1: sim.crit.r1.map(n => n.cur), r2: sim.crit.r2.map(n => n.cur), r3: sim.crit.r3.map(n => n.cur), r4: sim.crit.r4.map(n => n.cur) }
    };
    renderStageDiagAll();
    triggerAutoSave();
  }
  function clearDiagTrait2() {
    stageDiagState.trait2Initialized = false;
    stageDiagState.trait2 = createDefaultStageDiagState().trait2;
    renderStageDiagAll();
    triggerAutoSave();
  }

  function copyRecTrait3ToDiag() {
    const rec = getRecommended3rdSpecPicks();
    const uLvs = [0, 10, 20, 30, 40, 50, 60];
    stageDiagState.trait3Elem = (typeof getRecommended3rdBuffElem === 'function') ? getRecommended3rdBuffElem() : guideElem;
    stageDiagState.trait3 = uLvs.map((lv, i) => currentTrait3rdLv >= lv ? rec[i][0] : null);
    renderStageDiagAll();
    triggerAutoSave();
  }
  function clearDiagTrait3() { stageDiagState.trait3Elem = null; stageDiagState.trait3 = [null, null, null, null, null, null, null]; renderStageDiagAll(); triggerAutoSave(); }

  function copyRecTrait4ToDiag() {
    const rec = guideJob === 'reaper'
      ? getRecommended4thReaperLinks(currentTrait4thLv, guideElem)
      : (guideJob === 'lord' ? getRecommended4thLordLinks(currentTrait4thLv, guideElem) : getRecommended4thLinks(currentTrait4thLv, guideElem));
    stageDiagState.trait4 = [0, 1, 2, 3, 4].map(i => rec.slots[i] ? { skill: rec.slots[i].skill || rec.slots[i].hero || null, linkId: rec.slots[i].linkId } : null);
    renderStageDiagAll();
    triggerAutoSave();
  }
  function clearDiagTrait4() { stageDiagState.trait4 = [null, null, null, null, null]; renderStageDiagAll(); triggerAutoSave(); }

  function renderStageDiagBody() {
    const body = document.getElementById('diag_tab_dynamic_body');
    if (!body) return;
    const rep = computeFullDiagnosisReport();

    // 신규 3탭 (7. 패시브 5칸 · 8. 정령 4칸 · 9. 기본 특성 CP)
    if (['passive', 'spirit', 'btrait'].includes(stageDiagState.activeTab)) {
      if (typeof window.renderV17DiagExtraTab === 'function') {
        window.renderV17DiagExtraTab(stageDiagState.activeTab, body, rep);
      }
      return;
    }
    // 1. 내 현재 룬 (10칸)
    if (stageDiagState.activeTab === 'mcard') { renderStageDiagMcardTab(body, rep); return; }
    if (stageDiagState.activeTab === 'deck')  { renderStageDiagDeckTab(body, rep);  return; }
    if (stageDiagState.activeTab === 'union') { renderStageDiagUnionTab(body, rep); return; }
    if (stageDiagState.activeTab === 'rune') {
      const recSlots   = rep.recRune.slots || {};
      const recMsSlots = rep.recRune.msSlots || {};
      const recArmorSet = new Set([recSlots.armor_top, recSlots.armor_mid, recSlots.armor_bot].filter(Boolean));
      const recWeapSet  = new Set([recSlots.weap_1, recSlots.weap_2, recSlots.weap_3].filter(Boolean));
      const isRuneDifferent = rep.runeDeltaLog > 0.002;

      const mkRuneSlot = (slotKey, partKey, label) => {
        const rid = stageDiagState.runes[slotKey];
        const r = rid ? RUNE_DB.find(x => x.id === rid) : null;
        const curMs = (r && r.tier === 'immortal') ? (stageDiagState.runeMs?.[slotKey] || null) : null;
        const msObj = (curMs && typeof MS_BY_ID !== 'undefined') ? MS_BY_ID.get(curMs.id) : null;
        const recMs = recMsSlots[slotKey] || null;
        const recMsObj = (recMs && typeof MS_BY_ID !== 'undefined') ? MS_BY_ID.get(recMs.id) : null;

        let isRuneMis = false;
        if (rep.userRune.hasInput && isRuneDifferent && recSlots[slotKey]) {
          if (partKey === 'armor' && (!r || !r.slotPos)) isRuneMis = !recArmorSet.has(rid);
          else if (partKey === 'weapon') isRuneMis = !recWeapSet.has(rid);
          else isRuneMis = (recSlots[slotKey] !== rid);
        }
        const isMsMis = Boolean(rep.userRune.hasInput && isRuneDifferent && rep.useRuneMsCmp && !isRuneMis && recMs && (!curMs || curMs.id !== recMs.id || curMs.tier !== recMs.tier));
        const isMis = isRuneMis || isMsMis;
        const recName = recSlots[slotKey] ? RUNE_DB.find(x => x.id === recSlots[slotKey])?.name : '';

        if (!r) {
          return `<div class="rune-slot-block diag-slot-clickable ${isMis?'diag-slot-mismatch':''}" onclick="openDiagRunePicker('${slotKey}','${partKey}','${label}')">
            <div class="rune-slot-part-tag"><span>${label}</span><span style="color:#38bdf8;">클릭 선택</span></div>
            <div class="rune-slot-name" style="color:#64748b; font-size:12.5px;">+ 장착 룬 선택</div>
            <div class="rune-slot-stat" style="color:#475569;">${isMis && recName ? `추천: ${recName}` : '-'}</div>
          </div>`;
        }

        let msPillHtml = '';
        if (r.tier === 'immortal') {
          if (msObj && curMs) {
            const tm = MS_TIER_META[curMs.tier] || MS_TIER_META.unique;
            msPillHtml = `<div class="diag-ms-mini-pill mst-${curMs.tier} ${isMsMis ? 'is-ms-diff' : ''}">◆ ${tm.kr} ${msObj.name}${isMsMis && recMsObj ? ` ➔ ${MS_TIER_META[recMs.tier]?.short || ''}:${recMsObj.name}` : ''}</div>`;
          } else {
            msPillHtml = `<div class="diag-ms-mini-pill is-empty-ms ${isMsMis ? 'is-ms-diff' : ''}">${isMsMis && recMsObj ? `추천 마법석: ${MS_TIER_META[recMs.tier]?.kr || ''} ${recMsObj.name}` : '+ 마법석 미장착'}</div>`;
          }
        }

        return `<div class="rune-slot-block tier-${r.tier} diag-slot-clickable ${isMis?'diag-slot-mismatch':''}" onclick="openDiagRunePicker('${slotKey}','${partKey}','${label}')">
          <div class="rune-slot-part-tag"><span>${label}</span><span class="grade-badge ${getRuneTierBadgeClass(r.tier)}" style="font-size:9.5px; padding:1px 5px;">${getRuneTierKr(r.tier)}</span></div>
          <div class="rune-slot-name">${r.name}</div>
          <div class="rune-slot-stat">${isRuneMis && recName ? `<span style="color:#fda4af;">추천: ${recName}</span>` : r.desc.split(/\s*\(/)[0]}</div>
          ${msPillHtml}
        </div>`;
      };

      const statusBanner = !rep.userRune.hasInput
        ? `<div style="background:#0f172a; border:1px dashed #475569; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">각 부위 슬롯을 클릭해 현재 인게임에서 착용 중인 룬을 선택하거나, 우측 상단 <strong>[추천 세팅 그대로 복사]</strong> 후 다르게 낀 1~2칸만 바꿔보세요.</div>`
        : (rep.targetRecRuneLog <= 0
          ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13px;">아직 [룬 &amp; 마법석 도우미]에 보유 중인 룬이 선택되어 있지 않습니다.</strong><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">보유 룬을 먼저 체크해야 추천 세팅과 배율 비교가 가능합니다.</div></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openRuneHelperView();">보유 룬 체크하러 가기 ➔</button></div>`
          : (rep.runeDeltaLog > 0.002
            ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">룬 추천 변경사항 발생 — 추천 룬으로 변경 시 ${formatDeltaMultiplierText(rep.runeDeltaLog)} 강해집니다!</strong><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">빨간 테두리 슬롯이 현재 추천 세팅과 다른 부위입니다.</div></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openRuneHelperView();">룬 &amp; 마법석 도우미에서 상세 보기 ➔</button></div>`
            : (rep.runeDeltaLog < -0.002
              ? `<div class="diag-alert-banner" style="border-color:#38bdf8; border-left-color:#38bdf8;"><div><strong style="color:#7dd3fc; font-size:13px;">현재 장착 룬이 [룬 &amp; 마법석 도우미]에 체크된 보유 룬 추천보다 높습니다.</strong><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">착용 중인 상위 룬을 [룬 &amp; 마법석 도우미] 보유 목록에도 체크해 주세요.</div></div><button type="button" class="diag-goto-btn" style="background:#0284c7; border-color:#7dd3fc;" onclick="switchMainMode('helpers'); openRuneHelperView();">보유 룬 확인 ➔</button></div>`
              : `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 장착 중인 룬 세팅이 보유 룬 기준 최고 배율(최적)입니다.</strong></div>`)));

      body.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:13px; color:#cbd5e1; font-weight:700;">슬롯 클릭 시 해당 부위 룬 + (불멸 룬은 마법석까지) 선택창이 열립니다.</span>
          <div style="display:flex; gap:6px;">
            <button type="button" onclick="copyRecRunesToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">추천 세팅 그대로 복사</button>
            <button type="button" onclick="clearDiagRunes()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:6px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">비우기</button>
          </div>
        </div>
        ${statusBanner}
        <div class="rune-equip-stage" style="margin-top:0;">
          <div class="rune-stage-upper">
            <div class="rune-col-left">
              ${mkRuneSlot('armor_top', 'armor', '상의')}
              ${mkRuneSlot('armor_mid', 'armor', '하의')}
              ${mkRuneSlot('armor_bot', 'armor', '신발')}
            </div>
            <div class="rune-col-center">
              <div class="sd-char-box"><img src="images/char.png" alt="캐릭터" onerror="handleSdCharError(this)"></div>
              <div style="width:100%; max-width:220px;">${mkRuneSlot('abyss', 'abyss', '심연장식')}</div>
            </div>
            <div class="rune-col-right">
              ${mkRuneSlot('ring', 'ring', '반지')}
              ${mkRuneSlot('neck', 'neck', '목걸이')}
              ${mkRuneSlot('emblem', 'emblem', '엠블렘')}
            </div>
          </div>
          <div class="rune-weapon-bar">
            <div style="font-size:12px; font-weight:800; color:#cbd5e1; text-align:center;">무기 룬 슬롯 (클릭 선택)</div>
            <div class="rune-weapon-grid">
              ${mkRuneSlot('weap_1', 'weapon', '무기 1')}
              ${mkRuneSlot('weap_2', 'weapon', '무기 2')}
              ${mkRuneSlot('weap_3', 'weapon', '무기 3')}
            </div>
          </div>
        </div>`;
      return;
    }

    // 2. 내 현재 소울커넥트 (6칸)
    if (stageDiagState.activeTab === 'core') {
      const mkCoreSlot = (sNum) => {
        const idx = sNum - 1;
        if (sNum > currentConnectStageSlots) {
          return `<div class="connect-slot-card locked-slot"><div style="font-size:11px; color:#64748b; font-weight:800;">${sNum}번 슬롯 (미개방)</div><div style="text-align:center; font-size:12px; color:#64748b; margin:10px 0;">스테이지 해금 필요</div></div>`;
        }
        const cur = stageDiagState.cores[idx];
        const coreDef = cur ? CORE_TYPES_DB.find(c => c.id === cur.coreId) : null;
        if (!coreDef) {
          return `<div class="connect-slot-card diag-slot-clickable" onclick="openDiagCorePicker(${idx})">
            <div style="display:flex; justify-content:space-between; font-size:11px; color:#94a3b8; font-weight:800;"><span>${sNum}번 슬롯</span><span style="color:#38bdf8;">클릭 선택</span></div>
            <div style="text-align:center; font-size:13px; font-weight:800; color:#64748b; margin:14px 0;">+ 현재 장착 코어 선택</div>
          </div>`;
        }
        const tMeta = CORE_TIER_META[cur.tier];
        return `<div class="connect-slot-card tier-${cur.tier} diag-slot-clickable" onclick="openDiagCorePicker(${idx})">
          <div style="display:flex; justify-content:space-between; align-items:center;"><span style="font-size:11px; font-weight:800; color:#94a3b8;">${sNum}번 슬롯</span><span class="grade-badge ${tMeta.badge}" style="font-size:10px; padding:1px 6px;">${tMeta.kr} ${tMeta.maxP}P</span></div>
          <div style="display:flex; align-items:center; gap:9px; margin:7px 0;">
            <div class="core-hex-badge core-color-${coreDef.num}">코어${coreDef.num}</div>
            <div style="text-align:left;"><div style="font-size:14px; font-weight:900; color:#fff;">${coreDef.name}</div><div style="font-size:11px; color:${isCoreValidForUser(coreDef)?'#34d399':'#f87171'}; font-weight:700;">${isCoreValidForUser(coreDef)?'유효 발동':'잡코어(깡공증)'}</div></div>
          </div>
          <div style="font-size:10.5px; color:#fde047; background:rgba(0,0,0,0.45); padding:4px 7px; border-radius:6px; text-align:center;">${getCoreThemeSummary(coreDef, cur.tier)}</div>
        </div>`;
      };

      const coreBanner = !rep.userCore.hasInput
        ? `<div style="background:#0f172a; border:1px dashed #475569; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">1~6번 슬롯을 클릭해 현재 장착 중인 코어를 선택하거나 <strong>[추천 세팅 그대로 복사]</strong> 후 변경된 칸만 수정하세요.</div>`
        : (rep.recCore.log10 <= 0
          ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13px;">아직 [소울커넥트 도우미]에 보유 중인 코어가 선택되어 있지 않습니다.</strong><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">보유 코어를 먼저 체크해야 추천 세팅과 배율 비교가 가능합니다.</div></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-connect');">보유 코어 체크하러 가기 ➔</button></div>`
          : (rep.coreDeltaLog > 0.002
            ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">소울커넥트 추천 변경사항 발생 — 추천 코어로 변경 시 ${formatDeltaMultiplierText(rep.coreDeltaLog)} 강해집니다!</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-connect');">소울커넥트 도우미로 이동 ➔</button></div>`
            : (rep.coreDeltaLog < -0.002
              ? `<div class="diag-alert-banner" style="border-color:#38bdf8; border-left-color:#38bdf8;"><div><strong style="color:#7dd3fc; font-size:13px;">현재 장착 코어가 [소울커넥트 도우미] 보유 목록 추천보다 높습니다.</strong><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">착용 중인 상위 코어를 [소울커넥트 도우미]에도 체크해 주세요.</div></div><button type="button" class="diag-goto-btn" style="background:#0284c7; border-color:#7dd3fc;" onclick="switchMainMode('helpers'); openDeepCalculator('tab-connect');">보유 코어 확인 ➔</button></div>`
              : `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 장착 중인 소울커넥트 코어가 보유 코어 기준 최고 배율(최적)입니다.</strong></div>`)));

      body.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:13px; color:#cbd5e1; font-weight:700;">해금 슬롯 (${currentConnectStageSlots}/6칸) · 슬롯 클릭 시 등급/코어 선택창이 열립니다.</span>
          <div style="display:flex; gap:6px;">
            <button type="button" onclick="copyRecCoresToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">추천 세팅 그대로 복사</button>
            <button type="button" onclick="clearDiagCores()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:6px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">비우기</button>
          </div>
        </div>
        ${coreBanner}
        <div class="connect-hex-stage" style="margin-top:0;">
          <div class="connect-hex-row">${mkCoreSlot(6)}${mkCoreSlot(1)}</div>
          <div class="connect-hex-row mid-row">
            ${mkCoreSlot(5)}
            <div class="connect-center-emblem"><img src="images/core_main.png" alt="" onerror="this.style.display='none';"></div>
            ${mkCoreSlot(2)}
          </div>
          <div class="connect-hex-row">${mkCoreSlot(4)}${mkCoreSlot(3)}</div>
        </div>`;
      return;
    }

    // 3. 내 현재 특성 (직업/주속성 양방향 스위치 + 1·2·3·4차 서브 스위치 + 인라인 레벨 조절)
    const jMeta = JOB_NAMES_FULL[guideJob];
    const tStep = stageDiagState.activeTraitStep;
    const jobElemBar = `
      <div class="grid-2" style="gap:10px; margin-bottom:12px;">
        <div style="background:#090e1a; padding:9px 11px; border-radius:10px; border:1px solid #26334a;">
          <label style="color:#94a3b8; font-size:11.5px; margin-bottom:6px;">내 직업 선택 (전체 양방향 연동)</label>
          <div class="radio-pill-group">
            <div class="radio-pill job-pill-btn job-switch-reaper ${guideJob==='reaper'?'selected':''}" onclick="selectGuideJob('reaper')" style="padding:7px 6px; font-size:12px;">
              <img src="images/reaper.png" alt="사신" onerror="this.style.display='none';"><span>사신</span>
            </div>
            <div class="radio-pill job-pill-btn job-switch-mage ${guideJob==='mage'?'selected':''}" onclick="selectGuideJob('mage')" style="padding:7px 6px; font-size:12px;">
              <img src="images/mystic.png" alt="아크메이지" onerror="this.style.display='none';"><span>아크메이지</span>
            </div>
            <div class="radio-pill job-pill-btn job-switch-lord ${guideJob==='lord'?'selected':''}" onclick="selectGuideJob('lord')" style="padding:7px 6px; font-size:12px;">
              <img src="images/overload.png" alt="오버로드" onerror="this.style.display='none';"><span>오버로드</span>
            </div>
          </div>
        </div>
        <div style="background:#090e1a; padding:9px 11px; border-radius:10px; border:1px solid #26334a;">
          <label style="color:#94a3b8; font-size:11.5px; margin-bottom:6px;">내 주속성 선택 (전체 양방향 연동)</label>
          <div class="radio-pill-group">
            <div class="radio-pill job-pill-btn elem-switch-fire ${guideElem==='fire'?'selected':''}" onclick="selectGuideElem('fire')" style="padding:7px 6px; font-size:12px;">
              <span class="elem-orb orb-fire" style="width:14px; height:14px;"></span><span>화염</span>
            </div>
            <div class="radio-pill job-pill-btn elem-switch-light ${guideElem==='light'?'selected':''}" onclick="selectGuideElem('light')" style="padding:7px 6px; font-size:12px;">
              <span class="elem-orb orb-light" style="width:14px; height:14px;"></span><span>번개</span>
            </div>
            <div class="radio-pill job-pill-btn elem-switch-dark ${guideElem==='dark'?'selected':''}" onclick="selectGuideElem('dark')" style="padding:7px 6px; font-size:12px;">
              <span class="elem-orb orb-dark" style="width:14px; height:14px;"></span><span>어둠</span>
            </div>
          </div>
        </div>
      </div>`;

    const subTabs = `${jobElemBar}<div class="diag-subtab-bar">
      ${[
        { s:1, l:`1차 특성 (Lv.${currentTrait1stLv})`, diff: rep.t1Diff },
        { s:2, l:`2차 트리 (Lv.${currentTrait2ndLv})`, diff: rep.t2DeltaLog > 0.002 },
        { s:3, l:`3차 특화 (Lv.${currentTrait3rdLv})`, diff: rep.t3DiffCnt > 0 },
        { s:4, l:`4차 링크 (Lv.${currentTrait4thLv})`, diff: rep.t4Diff }
      ].map(it => `<button type="button" class="diag-subtab-btn ${tStep===it.s?'active':''}" onclick="switchStageDiagTraitStep(${it.s})">
        ${UI_SVG.roman(it.s, 18)}<span>${it.l}</span>
        ${it.diff ? `<span class="mini-tag" style="background:#e11d48; color:#fff;">변경</span>` : ''}
      </button>`).join('')}
    </div>`;

    const mkLvInlineCtrl = (step, curVal, minV, maxV, stepAmt) => `
      <div style="display:inline-flex; align-items:center; gap:5px; background:#090e1a; border:1px solid #334155; border-radius:8px; padding:3px 6px;">
        <span style="font-size:11px; color:#94a3b8; font-weight:800;">${step}차 Lv</span>
        <button type="button" class="minv-step-btn" style="width:24px; height:24px; font-size:12px;" onclick="setDiagTraitLv(${step}, ${curVal - stepAmt})">-</button>
        <input type="number" min="${minV}" max="${maxV}" value="${curVal}" onchange="setDiagTraitLv(${step}, this.value)" style="width:52px; padding:2px 4px; text-align:center; font-size:13px; font-weight:900; color:#fde047; background:#131d33; border:1px solid #475569;">
        <button type="button" class="minv-step-btn" style="width:24px; height:24px; font-size:12px;" onclick="setDiagTraitLv(${step}, ${curVal + stepAmt})">+</button>
      </div>`;

    if (tStep === 1) {
      const rec1 = getRecommended1stTraits(guideJob, currentTrait1stLv, traitUseOvergrowth);
      const recIds = new Set(rec1.activeTraits.map(t => t.id));
      const slotsHtml = [1, 20, 40, 60, 80].map((reqLv, i) => {
        if (currentTrait1stLv < reqLv) return `<div class="trait-slot-box locked"><div style="font-size:13px; font-weight:900; color:#f87171;">Lv.${reqLv} 해금 슬롯</div></div>`;
        const tid = stageDiagState.trait1[i];
        const tDef = tid ? (TRAIT_1ST_DB[guideJob] || []).find(x => x.id === tid) : null;
        const tObj = tDef ? getUnlockedTraitAtLevel(tDef, currentTrait1stLv) : null;
        if (!tObj) {
          return `<div class="trait-slot-box diag-slot-clickable" style="border:1.5px dashed #475569; background:#0f172a; justify-content:center; align-items:center;" onclick="openDiagTrait1Picker(${i})">
            <div style="font-size:12px; color:#38bdf8; font-weight:800;">슬롯 ${i + 1} · 클릭하여 선택</div>
          </div>`;
        }
        const isMis = !recIds.has(tObj.id);
        return `<div class="trait-slot-box ${tObj.tierMeta.cls} diag-slot-clickable ${isMis?'diag-slot-mismatch':''}" onclick="openDiagTrait1Picker(${i})">
          <div style="display:flex; justify-content:space-between; align-items:center;"><span style="font-size:11px; font-weight:800;">슬롯 ${i + 1}</span><span class="trait-tier-badge ${tObj.tierMeta.cls}">${tObj.tierMeta.kr}</span></div>
          <div style="font-size:14px; font-weight:900; color:#fff; margin:5px 0;">${tObj.name}</div>
          <div style="font-size:11.5px; color:#fde047; background:rgba(0,0,0,0.45); padding:6px 8px; border-radius:7px;">${tObj.desc}</div>
        </div>`;
      }).join('');

      const b1 = rep.t1Diff
        ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">1차 특성 추천 변경사항 발생!</strong><div style="font-size:11.5px; color:#cbd5e1;">추천 조합: ${rec1.activeTraits.map(t => t.name).join(' · ')}</div></div><button type="button" class="diag-goto-btn" onclick="openTraitHelperFromHub(); changeTraitTabStep(1);">1차 특성 도우미로 이동 ➔</button></div>`
        : (rep.t1FilledCnt > 0 ? `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 1차 특성이 추천 세팅과 일치합니다.</strong></div>` : '');

      body.innerHTML = `${subTabs}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${mkLvInlineCtrl(1, currentTrait1stLv, 1, 150, 5)}
            <span style="font-size:12px; color:#cbd5e1;">[${jMeta.c1}] 슬롯을 클릭해 장착 특성을 선택하세요.</span>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" onclick="copyRecTrait1ToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">추천 그대로 복사</button>
            <button type="button" onclick="clearDiagTrait1()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">비우기</button>
          </div>
        </div>
        ${b1}
        <div class="trait-slots-stage" style="margin-top:0;"><div class="trait-5slots-grid">${slotsHtml}</div></div>`;
      return;
    }

    if (tStep === 2) {
      const lv = currentTrait2ndLv;
      const totalTP = get2ndJobTotalTP(lv);
      const userT2 = rep.userT2;
      const remTP = totalTP - userT2.usedTP;
      const isMark = stageDiagState.activeTrait2Sub === 'mark';
      const t2 = stageDiagState.trait2;
      const activeTree = isMark ? t2.mark : t2.crit;
      const activeRootCur = isMark ? t2.markRoot : t2.critRoot;

      const buildDiagT2Row = (arr, meta, rIdx, label) => `<div style="margin-bottom:12px;">
        <div style="font-size:11.5px; font-weight:800; color:#fdba74; margin-bottom:5px; position:sticky; left:0;">${label}</div>
        <div class="trait2-row">${meta.map((m, ci) => {
          const unlocked = lv >= m.reqLv;
          const cur = arr[ci] || 0;
          const hl = (ci > 0 && rIdx !== 4) ? 'has-line' : '';
          if (!unlocked) return `<div class="trait2-node locked-node ${hl}">${getTrait2NodeSvg(isMark, rIdx, ci, true)}<span class="trait2-node-lv" style="color:#f87171;">Lv.${m.reqLv}</span></div>`;
          return `<div class="trait2-node ${m.cls} ${hl} ${cur===0?'uninvested':''}" onclick="clickDiagT2Node('${isMark?'mark':'crit'}','r${rIdx}',${ci},1)" oncontextmenu="event.preventDefault(); clickDiagT2Node('${isMark?'mark':'crit'}','r${rIdx}',${ci},-1)" title="좌클릭 +1 / 우클릭 -1 (요구 TP: ${m.cost}P)">
            <span class="trait2-node-cost">${m.cost}P</span>
            ${getTrait2NodeSvg(isMark, rIdx, ci, false)}
            <span class="trait2-node-lv">${cur}/${m.max}</span>
          </div>`;
        }).join('')}</div></div>`;

      const b2 = !userT2.hasInput
        ? `<div style="background:#0f172a; border:1px dashed #475569; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">노드를 <strong>좌클릭(+1) / 우클릭(-1)</strong>하여 내가 현재 찍은 2차 트리를 입력하면 추천 트리 대비 <strong>정확한 배율 상승치</strong>가 상단 스테이지 돌파 예측에 자동 합산됩니다!</div>`
        : (rep.t2DeltaLog > 0.002
          ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">2차 특성 추천 변경사항 발생 — 추천 트리 적용 시 ${formatDeltaMultiplierText(rep.t2DeltaLog)} 강해집니다!</strong></div><button type="button" class="diag-goto-btn" onclick="openTraitHelperFromHub(); changeTraitTabStep(2);">2차 특성 도우미로 이동 ➔</button></div>`
          : `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 2차 특성 트리가 추천 배율과 동급 이상(최적)입니다.</strong></div>`);

      body.innerHTML = `${subTabs}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; font-size:12px; font-weight:800;">
            ${mkLvInlineCtrl(2, lv, 1, 180, 5)}
            <span class="cond-chip is-on">총 TP: <strong style="color:#fde047;">${totalTP}P</strong></span>
            <span class="cond-chip ${remTP<0?'is-warn':'is-on'}">사용 ${userT2.usedTP}P · 잔여 <strong style="color:${remTP<0?'#f87171':'#34d399'};">${remTP}P</strong></span>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" onclick="copyRecTrait2ToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">추천 트리 그대로 복사</button>
            <button type="button" onclick="clearDiagTrait2()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">초기화</button>
          </div>
        </div>
        ${b2}
        <div class="trait2-ingame-board ${guideJob==='reaper'?'reaper-theme':''}">
          <div class="trait2-top-bar">
            <div style="display:flex; gap:8px; width:100%; max-width:340px;">
              <button type="button" class="trait2-subtab-btn ${isMark?'active':''}" onclick="stageDiagState.activeTrait2Sub='mark'; renderStageDiagBody();">${guideJob==='reaper'?'리퍼':(guideJob==='mage'?'미스틱':'팬텀')} 표식 트리</button>
              <button type="button" class="trait2-subtab-btn ${!isMark?'active':''}" onclick="stageDiagState.activeTrait2Sub='crit'; renderStageDiagBody();">${guideJob==='reaper'?'리퍼':(guideJob==='mage'?'미스틱':'팬텀')} 크리티컬 트리</button>
            </div>
            <span style="font-size:11px; color:#fde047; font-weight:700;">노드 좌클릭: +1 (최대치에서 클릭 시 0) · 우클릭: -1</span>
          </div>
          <div class="trait2-tree-scroll">
            <div style="display:flex; align-items:flex-start; gap:18px; min-width:max-content;">
              <div class="trait2-root-col" style="display:flex; flex-direction:column; align-items:center; padding-top:86px;">
                <div class="trait2-node ${activeRootCur?'':'uninvested'}" onclick="clickDiagT2Root('${isMark?'mark':'crit'}')" style="width:64px; height:64px; background:linear-gradient(145deg,#facc15,#b45309); border:2.5px solid #fef08a;">
                  <span class="trait2-node-cost">1P</span>${getTrait2NodeSvg(isMark, 0, 0, false)}<span class="trait2-node-lv">${activeRootCur}/1</span>
                </div>
                <span style="font-size:10px; color:#fde047; font-weight:800; margin-top:5px;">${isMark?'표식 개방':'크리 개방'}</span>
              </div>
              <div style="flex:1;">
                ${buildDiagT2Row(activeTree.r1, DIAG_T2_META.row1, 1, isMark ? '1줄 · 표식 획득 확률' : '1줄 · 2차 크리티컬 확률')}
                ${buildDiagT2Row(activeTree.r2, isMark ? DIAG_T2_META.mark2 : DIAG_T2_META.crit2, 2, isMark ? '2줄 · 표식 1개당 피해량' : '2줄 · 2차 크리티컬 피해량')}
                ${buildDiagT2Row(activeTree.r3, isMark ? DIAG_T2_META.mark3 : DIAG_T2_META.crit3, 3, isMark ? '3줄 · 표식 추가 획득' : '3줄 · 2차 저주 받는 피해 증가')}
                ${buildDiagT2Row(activeTree.r4, DIAG_T2_META.r4, 4, isMark ? '4줄 · 3차 표식 증폭' : '4줄 · 3차 크리티컬 증폭')}
              </div>
            </div>
          </div>
        </div>`;
      return;
    }

    if (tStep === 3) {
      const rec3 = getRecommended3rdSpecPicks();
      const rows = [
        { lv:0,  cols:['속성 버프 최대 중첩 +30', '속성 버프 획득 확률 +50%', '속성 버프 중첩당 피해량 +75%'] },
        { lv:10, cols:[`모든 ${guideJob==='reaper'?'강타':(guideJob==='mage'?'스킬':'영웅스킬')} 피해 +200%`, guideJob==='reaper'?'스킬 1% ➔ 강타 5% 전환':'강타 1% ➔ 주력 5% 전환', guideJob==='lord'?'스킬 1% ➔ 영웅스킬 5% 전환':'영웅스킬 1% ➔ 주력 5% 전환'] },
        { lv:20, cols:['모든 피해량 +150%', '최대 중첩 50% 이상 시 모피증 +200%', '최대 중첩 시 모피증 +400%'] },
        { lv:30, cols:['번개·어둠 1% ➔ 화염 5% 전환', '화염·어둠 1% ➔ 번개 5% 전환', '화염·번개 1% ➔ 어둠 5% 전환'] },
        { lv:40, cols:['획득 확률 +20% / 증폭 +250%', '획득 확률 -20% / 증폭 +1,000%', '최대 중첩 -30 / 증폭 +1,500%'] },
        { lv:50, cols:['최대 중첩 +70% · 중첩당 피해 +1,500% (곱)', '속성 버프 획득 시 +1개 추가 획득', '최대 중첩 시 모든 피해량 +2,000% (곱)'] },
        { lv:60, cols:['최대 중첩 시 화염 속성 피해 +10,000% (곱)', '최대 중첩 시 번개 속성 피해 +10,000% (곱)', '최대 중첩 시 어둠 속성 피해 +10,000% (곱)'] }
      ];
      const rec3ElemDiag = rep.recT3Elem || guideElem;
      const elemKrMap = { fire:'화염', light:'번개', dark:'어둠' };
      const t3ElemPickerHtml = `
        <div class="diag-t3-elem-bar ${rep.t3ElemDiff ? 'is-diff' : ''}">
          <div style="font-size:12px; color:#e2e8f0;">
            <strong style="color:#fde047;">3차 속성 버프 선택</strong>
            <span style="color:#94a3b8; margin-left:6px;">(현재 추천: <strong style="color:#6ee7b7;">${elemKrMap[rec3ElemDiag]}</strong>${guideJob==='mage' ? ` · 4차 Lv.${currentTrait4thLv} 연동` : ''})</span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${[{k:'fire',l:'화염'},{k:'light',l:'번개'},{k:'dark',l:'어둠'}].map(it => {
              const isPick = stageDiagState.trait3Elem === it.k;
              const isRec = rec3ElemDiag === it.k;
              const cls = isPick ? (isRec ? 'is-pick-ok' : 'is-pick-bad') : '';
              const iconSvg = (typeof getNeonElemSvg === 'function') ? getNeonElemSvg(it.k, 17, false) : '';
              return `<button type="button" class="diag-t3-elem-btn ${cls}" onclick="setDiagT3Elem('${it.k}')">${iconSvg}<span>${it.l}${isPick ? (isRec ? ' ✓' : ' (변경)') : ''}</span></button>`;
            }).join('')}
          </div>
        </div>`;

      const b3 = rep.t3DiffCnt > 0
        ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">${rep.t3ElemDiff ? `3차 속성 버프(${elemKrMap[stageDiagState.trait3Elem]} ➔ ${elemKrMap[rec3ElemDiag]}) 및 ` : ''}3차 특화 변경사항 발생 (${rep.t3DiffCnt}건 감지)</strong></div><button type="button" class="diag-goto-btn" onclick="openTraitHelperFromHub(); changeTraitTabStep(3);">3차 특화 추천표 보기 ➔</button></div>`
        : (rep.t3FilledCnt > 0 ? `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 선택한 3차 속성 버프와 특화가 추천과 일치합니다.</strong></div>` : '');

      body.innerHTML = `${subTabs}
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${mkLvInlineCtrl(3, currentTrait3rdLv, 0, 60, 5)}
            <span style="font-size:12px; color:#cbd5e1;">[${jMeta.c3}] 현재 찍어둔 칸을 직접 클릭해 선택하세요.</span>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" onclick="copyRecTrait3ToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">추천 그대로 복사</button>
            <button type="button" onclick="clearDiagTrait3()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">비우기</button>
          </div>
        </div>
        ${b3}
        ${t3ElemPickerHtml}
        <div style="overflow-x:auto;"><table class="spec-3rd-table"><tbody>
          ${rows.map((r, rIdx) => {
            const unl = currentTrait3rdLv >= r.lv;
            const picked = stageDiagState.trait3[rIdx];
            return `<tr class="${unl?'':'spec-3rd-row-locked'}">
              <td style="width:66px; font-weight:900; color:${unl?'#fde047':'#64748b'}; text-align:center;">Lv.${r.lv}</td>
              ${r.cols.map((txt, cIdx) => {
                const isPick = unl && picked === cIdx;
                const isRec = rec3[rIdx].includes(cIdx);
                const cls = isPick ? (isRec ? 'user-picked' : 'user-mismatch') : '';
                return `<td class="spec-3rd-cell diag-t3-cell ${cls}" onclick="${unl ? `toggleDiagT3Pick(${rIdx},${cIdx})` : ''}">${txt}${isPick ? `<br><small style="color:${isRec?'#6ee7b7':'#fda4af'};">${isRec?'내 선택 (추천 일치)':'내 선택 (변경 권장)'}</small>` : ''}</td>`;
              }).join('')}
            </tr>`;
          }).join('')}
        </tbody></table></div>`;
      return;
    }

    const isReaper = guideJob === 'reaper';
    const isLord = guideJob === 'lord';
    const validT4Set = new Set((isReaper ? TRAIT_4TH_REAPER_LINKS_DB : (isLord ? TRAIT_4TH_LORD_LINKS_DB : TRAIT_4TH_LINKS_DB)).map(lk => lk.id));
    const rec4 = isReaper
      ? getRecommended4thReaperLinks(currentTrait4thLv, guideElem)
      : (isLord ? getRecommended4thLordLinks(currentTrait4thLv, guideElem) : getRecommended4thLinks(currentTrait4thLv, guideElem));
    const rec4Ids = new Set(rec4.slots.map(s => s.linkId));
    const rec4Pairs = new Set(rec4.slots.map(s => `${s.skill || s.hero}__${s.linkId}`));
    const unlockLvs = [5, 20, 40, 60, 80];

    const cards4 = [0, 1, 2, 3, 4].map(idx => {
      if (currentTrait4thLv < unlockLvs[idx]) {
        return `<div class="trait4-slot-card is-locked"><div style="font-size:12px; font-weight:900; color:#f87171;">슬롯 ${idx + 1}</div><div style="font-size:11px; color:#94a3b8;">4차 Lv.${unlockLvs[idx]} 해금</div></div>`;
      }
      const cur = stageDiagState.trait4[idx];
      if (!cur || !cur.linkId || !validT4Set.has(cur.linkId)) {
        return `<div class="trait4-slot-card diag-slot-clickable" style="align-items:center; justify-content:center; min-height:156px; border-style:dashed;" onclick="openDiagTrait4Picker(${idx})"><div style="font-size:12px; font-weight:800; color:#38bdf8; text-align:center;">슬롯 ${idx + 1}<br><span style="font-size:11px; color:#94a3b8;">${isReaper ? '클릭하여 링크 선택' : (isLord ? '클릭하여 영웅+링크 선택' : '클릭하여 스킬+링크 선택')}</span></div></div>`;
      }
      const lk = isReaper ? getTrait4ReaperLinkById(cur.linkId) : (isLord ? getTrait4LordLinkById(cur.linkId) : getTrait4LinkById(cur.linkId));
      const tm = getTraitTierMeta(lk.tier);

      if (isReaper) {
        const isMis = !rec4Ids.has(cur.linkId);
        return `<div class="trait4-slot-card t4-card-${lk.tier} diag-slot-clickable ${isMis?'diag-slot-mismatch':''}" onclick="openDiagTrait4Picker(${idx})">
          <div style="display:flex; justify-content:space-between; align-items:center;"><span style="font-size:10.5px; color:#fda4af; font-weight:800;">강타 슬롯 ${idx + 1}</span><span class="trait-tier-badge ${tm.cls}" style="font-size:9.5px; padding:1px 5px;">${tm.kr}</span></div>
          <div style="display:flex; flex-direction:column; align-items:center; gap:4px; padding:5px 0;">
            <div class="trait4-icon-box t4-box-${lk.tier}">${getTrait4ReaperSvg(lk.id)}</div>
            <strong style="font-size:12px; color:#fef08a; text-align:center;">${lk.name}</strong>
            ${isMis ? `<span class="mini-tag" style="background:#e11d48; color:#fff;">추천 변경 권장</span>` : ''}
          </div>
          <div class="trait4-link-desc">${lk.desc}</div>
        </div>`;
      }

      const unitName = cur.skill || (isLord ? '영웅 미선택' : '스킬 미선택');
      const unitFile = cur.skill ? (isLord ? HERO_ICON_MAP[cur.skill] : SKILL_ICON_MAP[cur.skill]) : null;
      const unitImg = unitFile
        ? `<img src="images/${unitFile}.png" alt="${unitName}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${unitFile}.jpg';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${unitFile}.PNG';}else{this.style.display='none';}">`
        : `<span style="font-size:10px; font-weight:900; color:#f87171;">${isLord?'영웅?':'스킬?'}</span>`;
      const isPairOk = Boolean(cur.skill && rec4Pairs.has(`${cur.skill}__${cur.linkId}`));
      const isLinkOnlyOk = !isPairOk && rec4Ids.has(cur.linkId);
      const misTag = !isPairOk
        ? `<span class="mini-tag" style="background:#e11d48; color:#fff;">${isLinkOnlyOk ? (isLord ? '연결 영웅 변경 권장' : '연결 스킬 변경 권장') : '추천 변경 권장'}</span>`
        : '';

      return `<div class="trait4-slot-card t4-card-${lk.tier} diag-slot-clickable ${!isPairOk?'diag-slot-mismatch':''}" onclick="openDiagTrait4Picker(${idx})">
        <div style="display:flex; justify-content:space-between; align-items:center;"><span style="font-size:10.5px; color:${isLord?'#d8b4fe':'#fdba74'}; font-weight:800;">${isLord?'영웅':'스킬'} 슬롯 ${idx + 1}</span><span class="trait-tier-badge ${tm.cls}" style="font-size:9.5px; padding:1px 5px;">${tm.kr}</span></div>
        <div class="trait4-link-pair">
          <div style="display:flex; flex-direction:column; align-items:center; gap:3px; min-width:52px;">
            <div class="trait4-icon-box" style="width:42px; height:42px; border-color:${cur.skill?(isLord?'#c084fc':'#fb923c'):'#ef4444'};">${unitImg}</div>
            <span style="font-size:10.5px; font-weight:800; color:${cur.skill?'#ffffff':'#fca5a5'}; text-align:center; line-height:1.15;">${unitName}</span>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0; margin-bottom:14px;">
            <path d="M9 12H15M8 8H6C3.8 8 2 9.8 2 12C2 14.2 3.8 16 6 16H8M16 8H18C20.2 8 22 9.8 22 12C22 14.2 20.2 16 18 16H16" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
          <div style="display:flex; flex-direction:column; align-items:center; gap:3px; min-width:52px;">
            <div class="trait4-icon-box t4-box-${lk.tier}" style="width:42px; height:42px;">${getTrait4LinkSvg(lk.id.replace('ld_', ''))}</div>
            <span style="font-size:10.5px; font-weight:900; color:#fef08a; text-align:center; line-height:1.15;">${lk.name}</span>
          </div>
        </div>
        ${misTag ? `<div style="text-align:center;">${misTag}</div>` : ''}
        <div class="trait4-link-desc">${lk.desc}</div>
      </div>`;
    }).join('');

    const b4 = currentTrait4thLv < 5
      ? `<div style="background:rgba(250,204,21,0.1); border:1px solid rgba(250,204,21,0.45); border-radius:10px; padding:9px 12px; margin-bottom:10px; font-size:12px; color:#fde047;">현재 4차 레벨이 Lv.${currentTrait4thLv}로 설정되어 슬롯이 잠겨 있습니다. 위 <strong>[4차 Lv]</strong> 입력칸에서 본인 4차 레벨(Lv.5~80)을 먼저 입력해 주세요!</div>`
      : (rep.t4Diff
        ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">4차 소울 링크 추천 변경사항 발생!</strong><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">${isReaper ? '장착된 강타 링크 중 추천과 다른 항목이 있습니다.' : (isLord ? '연결된 영웅 또는 소울 링크가 현재 추천 조합과 다릅니다.' : '연결된 스킬 또는 소울 링크가 현재 추천 조합과 다릅니다.')}</div></div><button type="button" class="diag-goto-btn" onclick="openTraitHelperFromHub(); changeTraitTabStep(4);">4차 소울 링크 도우미로 이동 ➔</button></div>`
        : (rep.t4FilledCnt > 0 ? `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 4차 소울 링크가 추천 조합과 일치합니다.</strong></div>` : ''));

    body.innerHTML = `${subTabs}
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          ${mkLvInlineCtrl(4, currentTrait4thLv, 0, 85, 5)}
          <span style="font-size:12px; color:#cbd5e1;">[${jMeta.c4}] ${isReaper ? '슬롯을 클릭해 장착 강타 링크를 선택하세요.' : (isLord ? '슬롯을 클릭해 연결할 [영웅 + 소울 링크]를 선택하세요.' : '슬롯을 클릭해 연결할 [스킬 + 소울 링크]를 선택하세요.')}</span>
        </div>
        <div style="display:flex; gap:6px;">
          <button type="button" onclick="copyRecTrait4ToDiag()" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">추천 그대로 복사</button>
          <button type="button" onclick="clearDiagTrait4()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">비우기</button>
        </div>
      </div>
      ${b4}
      <div class="trait4-link-board ${isReaper?'reaper-theme':''}" style="${isLord?'background:radial-gradient(circle at 20% 20%, #2e1065 0%, #140826 70%, #090612 100%); border-color:#a855f7;':''}"><div class="trait4-slot-grid">${cards4}</div></div>`;
  }

  function setDiagTraitLv(step, rawVal) {
    const val = parseInt(rawVal, 10);
    if (isNaN(val)) return;
    if (step === 1) {
      currentTrait1stLv = Math.max(1, Math.min(150, val));
      const el = document.getElementById('jc1_cur_lv'); if (el) el.value = String(currentTrait1stLv);
      const mv = document.getElementById('minv_job1_lv'); if (mv) mv.value = String(currentTrait1stLv);
    } else if (step === 2) {
      currentTrait2ndLv = Math.max(1, Math.min(180, val));
      const el = document.getElementById('jc2_cur_lv'); if (el) el.value = String(currentTrait2ndLv);
      const mv = document.getElementById('minv_job2_lv'); if (mv) mv.value = String(currentTrait2ndLv);
    } else if (step === 3) {
      currentTrait3rdLv = Math.max(0, Math.min(60, val));
      const el = document.getElementById('jc3_cur_lv'); if (el) el.value = String(currentTrait3rdLv);
      const mv = document.getElementById('minv_job3_lv'); if (mv) mv.value = String(currentTrait3rdLv);
    } else if (step === 4) {
      const prevLv4 = currentTrait4thLv;
      currentTrait4thLv = Math.max(0, Math.min(85, val));
      const el = document.getElementById('jc4_cur_lv'); if (el) el.value = String(currentTrait4thLv);
      const mv = document.getElementById('minv_job4_lv'); if (mv) mv.value = String(currentTrait4thLv);
      if (typeof handleTrait4thCrossAlerts === 'function') handleTrait4thCrossAlerts(prevLv4, currentTrait4thLv);
    }
    if (typeof syncSoulConnectJobLv === 'function') syncSoulConnectJobLv();
    renderStageDiagAll();
    triggerAutoSave();
  }

  function clickDiagT2Root(tab) {
    stageDiagState.trait2Initialized = true;
    const key = tab === 'mark' ? 'markRoot' : 'critRoot';
    stageDiagState.trait2[key] = stageDiagState.trait2[key] ? 0 : 1;
    renderStageDiagAll();
    triggerAutoSave();
  }

  function clickDiagT2Node(tab, rowKey, colIdx, delta) {
    stageDiagState.trait2Initialized = true;
    const meta = rowKey === 'r1' ? DIAG_T2_META.row1 : (rowKey === 'r2' ? (tab === 'mark' ? DIAG_T2_META.mark2 : DIAG_T2_META.crit2) : (rowKey === 'r3' ? (tab === 'mark' ? DIAG_T2_META.mark3 : DIAG_T2_META.crit3) : DIAG_T2_META.r4));
    const maxV = meta[colIdx]?.max || 1;
    const cur = stageDiagState.trait2[tab][rowKey][colIdx] || 0;
    const next = delta > 0 ? (cur >= maxV ? 0 : cur + 1) : Math.max(0, cur - 1);
    stageDiagState.trait2[tab][rowKey][colIdx] = next;
    renderStageDiagAll();
    triggerAutoSave();
  }

  function toggleDiagT3Pick(rIdx, cIdx) {
    stageDiagState.trait3[rIdx] = (stageDiagState.trait3[rIdx] === cIdx) ? null : cIdx;
    renderStageDiagAll();
    triggerAutoSave();
  }

  function setDiagT3Elem(elemKey) {
    stageDiagState.trait3Elem = (stageDiagState.trait3Elem === elemKey) ? null : elemKey;
    renderStageDiagAll();
    triggerAutoSave();
  }

  // ---- E. 공용 클릭 선택 팝업 모달 (룬 / 소울 / 1차 특성 / 4차 링크 · 검색창 지원) ----
  let diagPickerCtx = null;

  function closeDiagPickerModal() {
    document.getElementById('diag_picker_modal_overlay').style.display = 'none';
    diagPickerCtx = null;
  }

  function openDiagRunePicker(slotKey, partKey, label) {
    const curRid = stageDiagState.runes[slotKey] || null;
    const curMs  = stageDiagState.runeMs?.[slotKey] ? { ...stageDiagState.runeMs[slotKey] } : null;
    diagPickerCtx = { type: 'rune', slotKey, partKey, tierFilter: 'all', selectedRuneId: curRid, selectedMs: curMs };
    document.getElementById('diag_picker_title').innerText = `[${label}] 현재 장착 룬 · 마법석 선택`;
    document.getElementById('diag_picker_subtitle').innerText = '불멸 룬 선택 시 상단에서 장착 중인 마법석(전용·공용)과 등급도 함께 설정할 수 있습니다';
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
    setTimeout(() => inp?.focus(), 60);
  }

  function pickDiagRuneMsOption(msId, tier) {
    if (!diagPickerCtx || diagPickerCtx.type !== 'rune') return;
    if (!msId || !tier || (diagPickerCtx.selectedMs && diagPickerCtx.selectedMs.id === msId && diagPickerCtx.selectedMs.tier === tier)) {
      diagPickerCtx.selectedMs = null;
    } else {
      diagPickerCtx.selectedMs = { id: msId, tier };
    }
    renderDiagPickerList();
  }

  function applyDiagRuneAndMsPicker() {
    if (!diagPickerCtx || diagPickerCtx.type !== 'rune') return;
    const rid = diagPickerCtx.selectedRuneId || null;
    const r = rid ? RUNE_DB.find(x => x.id === rid) : null;
    stageDiagState.runes[diagPickerCtx.slotKey] = rid;
    if (!stageDiagState.runeMs) stageDiagState.runeMs = createDefaultStageDiagState().runeMs;
    stageDiagState.runeMs[diagPickerCtx.slotKey] = (r && r.tier === 'immortal' && diagPickerCtx.selectedMs)
      ? { id: diagPickerCtx.selectedMs.id, tier: diagPickerCtx.selectedMs.tier }
      : null;
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }

  function openDiagCorePicker(slotIdx) {
    diagPickerCtx = { type: 'core', slotIdx, tierFilter: 'ancient', groupFilter: 0 };
    document.getElementById('diag_picker_title').innerText = `[${slotIdx + 1}번 슬롯] 현재 장착 코어 선택`;
    document.getElementById('diag_picker_subtitle').innerText = '등급과 코어 번호를 선택하거나 이름으로 검색하세요';
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
    setTimeout(() => inp?.focus(), 60);
  }

  function openDiagTrait1Picker(slotIdx) {
    diagPickerCtx = { type: 'trait1', slotIdx };
    document.getElementById('diag_picker_title').innerText = `[1차 슬롯 ${slotIdx + 1}] 현재 장착 1차 특성 선택`;
    document.getElementById('diag_picker_subtitle').innerText = `현재 1차 Lv.${currentTrait1stLv}에서 해금된 특성 목록`;
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
  }

  function openDiagTrait4Picker(slotIdx) {
    const isReaper = (guideJob === 'reaper');
    const isLord = (guideJob === 'lord');
    const cur = stageDiagState.trait4[slotIdx] || {};
    diagPickerCtx = {
      type: 'trait4',
      slotIdx,
      selectedSkill: cur.skill || null,
      selectedLinkId: cur.linkId || null
    };
    document.getElementById('diag_picker_title').innerText = isReaper
      ? `[강타 슬롯 ${slotIdx + 1}] 현재 장착 4차 강타 링크 선택`
      : (isLord ? `[영웅 슬롯 ${slotIdx + 1}] 연결할 영웅 & 소울 링크 선택` : `[스킬 슬롯 ${slotIdx + 1}] 연결할 스킬 & 소울 링크 선택`);
    document.getElementById('diag_picker_subtitle').innerText = isReaper
      ? `현재 4차 Lv.${currentTrait4thLv}에서 해금된 그림리퍼 링크 목록`
      : `위에서 연결할 ${isLord ? '영웅' : '스킬'}을 먼저 고르고, 아래에서 소울 링크를 선택하세요 (4차 Lv.${currentTrait4thLv})`;
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
  }

  function renderDiagPickerList() {
    if (!diagPickerCtx) return;
    const ctrlEl = document.getElementById('diag_picker_controls');
    const wrapEl = document.getElementById('diag_picker_list_wrap');
    const q = (document.getElementById('diag_picker_search_input')?.value || '').trim().toLowerCase();

   if (diagPickerCtx.type === 'mcard') { renderDiagMcardPickerList(ctrlEl, wrapEl, q); return; }
    if (diagPickerCtx.type === 'deck')  { renderDiagDeckPickerList(ctrlEl, wrapEl, q);  return; }
    if (diagPickerCtx.type === 'union') { renderDiagUnionPickerList(ctrlEl, wrapEl, q); return; }

    if (diagPickerCtx.type === 'rune') {
      const tiers = [
        { k:'all',      l:'전체 등급', cls:'' },
        { k:'immortal', l:'불멸',     cls:'diag-tier-pill-immortal' },
        { k:'eternal',  l:'영원',     cls:'diag-tier-pill-eternal' },
        { k:'ancient',  l:'고대',     cls:'diag-tier-pill-ancient' }
      ];
      const selR = diagPickerCtx.selectedRuneId ? RUNE_DB.find(x => x.id === diagPickerCtx.selectedRuneId) : null;
      let msBoxHtml = '';
      if (selR && selR.tier === 'immortal' && typeof MAGIC_STONE_DB !== 'undefined') {
        const ded = MS_BY_RUNE_ID.get(selR.id);
        const commons = MAGIC_STONE_DB.filter(m => m.kind === 'common' && m.part === selR.part);
        const msPool = [...(ded ? [ded] : []), ...commons];
        const curMs = diagPickerCtx.selectedMs;
        const rowsHtml = msPool.map(ms => {
          const tList = ms.kind === 'common' ? MS_TIER_ORDER : ['unique', 'legend', 'mythic', 'ancient'];
          const ownedT = (msOwnedMap || {})[ms.id] || '';
          return `<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; background:#131d33; border:1px solid #2d3b54; border-radius:8px; padding:6px 8px;">
            <div style="font-size:11.5px; font-weight:800; color:#f8fafc;">${ms.name} ${ownedT ? `<span class="mini-tag" style="background:#059669; color:#fff;">보유:${MS_TIER_META[ownedT].kr}</span>` : ''}</div>
            <div style="display:flex; gap:3px; flex-wrap:wrap;">
              ${tList.map(t => {
                const act = curMs && curMs.id === ms.id && curMs.tier === t;
                return `<button type="button" class="ms-tier-btn mst-${t} ${act ? 'active' : ''}" onclick="pickDiagRuneMsOption('${ms.id}','${t}')" style="padding:3px 7px; font-size:10.5px;">${MS_TIER_META[t].kr}</button>`;
              }).join('')}
            </div>
          </div>`;
        }).join('');

        const curMsLabel = (curMs && MS_BY_ID.get(curMs.id)) ? `${MS_TIER_META[curMs.tier].kr} ${MS_BY_ID.get(curMs.id).name}` : '미장착';
        msBoxHtml = `<div style="background:#0b1120; border:1.5px solid #a855f7; border-radius:10px; padding:9px 11px; margin-bottom:9px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:7px;">
            <strong style="font-size:12px; color:#e9d5ff;">선택 불멸 룬: <span style="color:#fde047;">${selR.name}</span> · 마법석: <span style="color:#6ee7b7;">${curMsLabel}</span></strong>
            <div style="display:flex; gap:5px;">
              ${curMs ? `<button type="button" onclick="pickDiagRuneMsOption(null,null)" style="background:#1e293b; border:1px solid #64748b; color:#cbd5e1; padding:4px 8px; border-radius:7px; font-size:11px; font-weight:800; cursor:pointer;">마법석 해제</button>` : ''}
              <button type="button" onclick="applyDiagRuneAndMsPicker()" style="background:linear-gradient(135deg,#059669,#047857); border:1px solid #6ee7b7; color:#fff; padding:4px 11px; border-radius:7px; font-size:11.5px; font-weight:900; cursor:pointer;">장착 적용 ✓</button>
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:5px; max-height:145px; overflow-y:auto;">${rowsHtml}</div>
        </div>`;
      }

      ctrlEl.innerHTML = `${msBoxHtml}<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <div class="radio-pill-group" style="flex:1;">${tiers.map(t => `<div class="radio-pill ${t.cls} ${diagPickerCtx.tierFilter===t.k?'selected':''}" onclick="diagPickerCtx.tierFilter='${t.k}'; renderDiagPickerList();" style="padding:6px; font-size:12px;">${t.l}</div>`).join('')}</div>
        <button type="button" onclick="pickDiagRune(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">장착 해제</button>
      </div>`;

      const list = RUNE_DB.filter(r => r.part === diagPickerCtx.partKey && (diagPickerCtx.tierFilter === 'all' || r.tier === diagPickerCtx.tierFilter) && (!q || `${r.name} ${r.desc} ${r.cond}`.toLowerCase().includes(q)))
        .sort((a, b) => (ownedRunes.has(b.id) ? 1 : 0) - (ownedRunes.has(a.id) ? 1 : 0));

      wrapEl.innerHTML = `<div class="item-compact-grid">${list.map(r => {
        const isSel = diagPickerCtx.selectedRuneId === r.id;
        const isOwned = ownedRunes.has(r.id);
        return `<div class="item-select-box diag-rune-card tier-${r.tier} ${isSel?'selected':''}" onclick="pickDiagRune('${r.id}')">
          <div class="item-box-badges">
            ${isOwned ? `<span class="mini-tag" style="background:#059669; color:#fff;">보유</span>` : ''}
            <span class="grade-badge ${getRuneTierBadgeClass(r.tier)}" style="font-size:9px; padding:1px 4px;">${getRuneTierKr(r.tier)}</span>
          </div>
          <div class="item-box-name">${r.name}</div>
          <div class="item-box-sub">${r.desc.split('(')[0]}</div>
        </div>`;
      }).join('')}</div>`;
      return;
    }

    if (diagPickerCtx.type === 'core') {
      const tiers = [{ k:'ancient', l:'고대' }, { k:'mythic', l:'신화' }, { k:'legend', l:'전설' }, { k:'unique', l:'특급' }, { k:'advanced', l:'상급' }];
      ctrlEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:7px;">
          <div class="radio-pill-group" style="flex:1;">${tiers.map(t => `<div class="radio-pill ${diagPickerCtx.tierFilter===t.k?'selected':''}" onclick="diagPickerCtx.tierFilter='${t.k}'; renderDiagPickerList();" style="padding:6px 4px; font-size:12px;">${t.l}</div>`).join('')}</div>
          <button type="button" onclick="pickDiagCore(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:6px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">장착 해제</button>
        </div>
        <div class="radio-pill-group">${[{n:0,l:'전체'},{n:1,l:'코어1'},{n:2,l:'코어2'},{n:3,l:'코어3'},{n:4,l:'코어4'},{n:5,l:'코어5'},{n:6,l:'코어6'}].map(g => `<div class="radio-pill ${diagPickerCtx.groupFilter===g.n?'selected':''}" onclick="diagPickerCtx.groupFilter=${g.n}; renderDiagPickerList();" style="padding:5px 4px; font-size:11px; min-width:50px;">${g.l}</div>`).join('')}</div>`;

      const list = CORE_TYPES_DB.filter(c => (diagPickerCtx.groupFilter === 0 || c.num === diagPickerCtx.groupFilter) && (!q || `${c.name} ${c.unit} ${c.cond}`.toLowerCase().includes(q)));
      wrapEl.innerHTML = `<div class="item-compact-grid">${list.map(c => {
        const isOwned = (ownedCoresMap.get(`${diagPickerCtx.tierFilter}__${c.id}`) || 0) > 0;
        const cur = stageDiagState.cores[diagPickerCtx.slotIdx];
        const isSel = cur && cur.tier === diagPickerCtx.tierFilter && cur.coreId === c.id;
        return `<div class="item-select-box ${isSel?'selected':''}" onclick="pickDiagCore('${c.id}')">
          <div class="item-box-badges">${isOwned ? `<span class="mini-tag" style="background:#059669; color:#fff;">보유</span>` : ''}<span class="mini-tag" style="background:#334155; color:#fff;">코어${c.num}</span></div>
          <div class="item-box-name">${c.name}</div>
          <div class="item-box-sub">${getCoreThemeSummary(c, diagPickerCtx.tierFilter)}</div>
        </div>`;
      }).join('')}</div>`;
      return;
    }

    if (diagPickerCtx.type === 'trait1') {
      ctrlEl.innerHTML = `<button type="button" onclick="pickDiagTrait1(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">슬롯 비우기</button>`;
      const list = (TRAIT_1ST_DB[guideJob] || []).map(t => getUnlockedTraitAtLevel(t, currentTrait1stLv)).filter(Boolean)
        .filter(t => !q || `${t.name} ${t.desc}`.toLowerCase().includes(q));
      wrapEl.innerHTML = `<div class="grid-2" style="gap:8px;">${list.map(t => `<div class="item-select-box ${stageDiagState.trait1[diagPickerCtx.slotIdx]===t.id?'selected':''}" onclick="pickDiagTrait1('${t.id}')" style="min-height:64px;">
        <div class="item-box-badges"><span class="trait-tier-badge ${t.tierMeta.cls}" style="font-size:9px; padding:1px 5px;">${t.tierMeta.kr}</span></div>
        <div class="item-box-name">${t.name}</div>
        <div class="item-box-sub">${t.desc}</div>
      </div>`).join('')}</div>`;
      return;
    }

    if (diagPickerCtx.type === 'trait4') {
      const isReaper = (guideJob === 'reaper');
      const isLord = (guideJob === 'lord');
      const src = isReaper ? TRAIT_4TH_REAPER_LINKS_DB : (isLord ? TRAIT_4TH_LORD_LINKS_DB : TRAIT_4TH_LINKS_DB);
      const list = src.filter(lk => currentTrait4thLv >= lk.reqLv && (!q || `${lk.name} ${lk.desc}`.toLowerCase().includes(q)));

      if (isReaper) {
        ctrlEl.innerHTML = `<button type="button" onclick="pickDiagTrait4(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">슬롯 비우기</button>`;
        wrapEl.innerHTML = `<div class="grid-2" style="gap:8px;">${list.map(lk => {
          const tm = getTraitTierMeta(lk.tier);
          const cur = stageDiagState.trait4[diagPickerCtx.slotIdx];
          return `<div class="item-select-box ${cur && cur.linkId===lk.id?'selected':''}" onclick="pickDiagTrait4('${lk.id}')" style="min-height:64px;">
            <div class="item-box-badges"><span class="trait-tier-badge ${tm.cls}" style="font-size:9px; padding:1px 5px;">${tm.kr} · Lv.${lk.reqLv}</span></div>
            <div class="item-box-name">${lk.name}</div>
            <div class="item-box-sub">${lk.desc}</div>
          </div>`;
        }).join('')}</div>`;
        return;
      }

      const unitCandidates = isLord
        ? ['화련', '청운', '자월', '칼리아', '카이렌', '모르반', '백운귀', '나리타', '카엘', '솔라리스', '이그니스', '제논', '다미안', '엘리시아', '플레어', '프레이야', '엘리제']
        : ['블레이즈 이럽션', '플라즈마 이럽션', '어비스 이럽션', '플레어 필라', '볼트 스파이럴', '블랙 베일', '오버드라이브', '지옥불베기', '불벼락', '뇌전검무', '암흑붕괴', '불벼락(극)', '뇌전검무(극)', '암흑 붕괴(극)', '그림자 포효', '환영나비', '엘리멘탈 차지', '크림슨 웨이브', '심판의 인장', '원소돌파'];
      const iconMap = isLord ? HERO_ICON_MAP : SKILL_ICON_MAP;
      const unitBtnsHtml = unitCandidates.map(u => {
        const isSelU = diagPickerCtx.selectedSkill === u;
        const fk = iconMap[u];
        return `<button type="button" onclick="selectDiagTrait4Skill('${u}')" style="display:inline-flex; align-items:center; gap:5px; padding:5px 8px; border-radius:8px; font-size:11.5px; font-weight:800; cursor:pointer; border:1.5px solid ${isSelU?'#fde047':'#334155'}; background:${isSelU?'linear-gradient(135deg,#0284c7,#1d4ed8)':'#0f172a'}; color:${isSelU?'#ffffff':'#cbd5e1'};">
          ${fk ? `<img src="images/${fk}.png" alt="" style="width:20px; height:20px; border-radius:4px; object-fit:cover;" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${fk}.jpg';}else{this.style.display='none';}">` : ''}
          <span>${u}</span>
        </button>`;
      }).join('');

      const canApplyNow = Boolean(diagPickerCtx.selectedSkill && diagPickerCtx.selectedLinkId);
      ctrlEl.innerHTML = `
        <div style="background:#0b1120; border:1px solid #334155; border-radius:10px; padding:9px 10px; margin-bottom:8px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:7px;">
            <strong style="font-size:12px; color:#7dd3fc;">STEP 1. 연결할 ${isLord?'영웅':'스킬'} 선택 <span style="color:#fde047;">(${diagPickerCtx.selectedSkill || '미선택'})</span></strong>
            <div style="display:flex; gap:5px;">
              ${canApplyNow ? `<button type="button" onclick="confirmDiagTrait4Pair()" style="background:#059669; border:1px solid #6ee7b7; color:#fff; padding:4px 10px; border-radius:7px; font-size:11.5px; font-weight:900; cursor:pointer;">선택 조합 적용</button>` : ''}
              <button type="button" onclick="pickDiagTrait4(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:4px 9px; border-radius:7px; font-size:11.5px; font-weight:800; cursor:pointer;">슬롯 비우기</button>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:5px; max-height:112px; overflow-y:auto;">${unitBtnsHtml}</div>
        </div>
        <div style="font-size:12px; font-weight:800; color:#fde047;">STEP 2. 아래에서 소울 링크 클릭 (${isLord?'영웅':'스킬'} 선택 후 링크를 누르면 즉시 저장됩니다)</div>`;

      wrapEl.innerHTML = `<div class="grid-2" style="gap:8px;">${list.map(lk => {
        const tm = getTraitTierMeta(lk.tier);
        const isSelLk = diagPickerCtx.selectedLinkId === lk.id;
        return `<div class="item-select-box ${isSelLk?'selected':''}" onclick="pickDiagTrait4('${lk.id}')" style="min-height:64px;">
          <div class="item-box-badges"><span class="trait-tier-badge ${tm.cls}" style="font-size:9px; padding:1px 5px;">${tm.kr} · Lv.${lk.reqLv}</span></div>
          <div class="item-box-name">${lk.name}</div>
          <div class="item-box-sub">${lk.desc}</div>
        </div>`;
      }).join('')}</div>`;
    }
  }

  function pickDiagRune(runeId) {
    if (!diagPickerCtx) return;
    if (!runeId) {
      stageDiagState.runes[diagPickerCtx.slotKey] = null;
      if (stageDiagState.runeMs) stageDiagState.runeMs[diagPickerCtx.slotKey] = null;
      closeDiagPickerModal();
      renderStageDiagAll();
      triggerAutoSave();
      return;
    }
    const r = RUNE_DB.find(x => x.id === runeId);
    if (!r || r.tier !== 'immortal' || typeof MAGIC_STONE_DB === 'undefined') {
      stageDiagState.runes[diagPickerCtx.slotKey] = runeId;
      if (stageDiagState.runeMs) stageDiagState.runeMs[diagPickerCtx.slotKey] = null;
      closeDiagPickerModal();
      renderStageDiagAll();
      triggerAutoSave();
      return;
    }
    // 불멸 룬 클릭 시: 같은 룬을 한 번 더 누르거나 마법석 선택 후 [장착 적용]
    const prevRid = diagPickerCtx.selectedRuneId;
    if (prevRid === runeId) {
      applyDiagRuneAndMsPicker();
      return;
    }
    diagPickerCtx.selectedRuneId = runeId;
    // 이전 룬의 전용 마법석이었다면 새 룬에 맞게 초기화 (새 룬 전용 마법석을 보유 중이면 자동 프리필!)
    const curMsObj = diagPickerCtx.selectedMs ? MS_BY_ID.get(diagPickerCtx.selectedMs.id) : null;
    if (curMsObj && curMsObj.kind === 'ded' && curMsObj.runeId !== runeId) {
      diagPickerCtx.selectedMs = null;
    }
    if (!diagPickerCtx.selectedMs && prevRid !== runeId) {
      const ded = MS_BY_RUNE_ID.get(runeId);
      if (ded && msOwnedMap && msOwnedMap[ded.id]) {
        diagPickerCtx.selectedMs = { id: ded.id, tier: msOwnedMap[ded.id] };
      }
    }
    renderDiagPickerList();
  }
  function pickDiagCore(coreId) {
    if (!diagPickerCtx) return;
    stageDiagState.cores[diagPickerCtx.slotIdx] = coreId ? { tier: diagPickerCtx.tierFilter, coreId } : null;
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }
  function pickDiagTrait1(tid) {
    if (!diagPickerCtx) return;
    stageDiagState.trait1[diagPickerCtx.slotIdx] = tid;
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }
  function selectDiagTrait4Skill(skillName) {
    if (!diagPickerCtx) return;
    diagPickerCtx.selectedSkill = skillName;
    renderDiagPickerList();
  }

  function confirmDiagTrait4Pair() {
    if (!diagPickerCtx || !diagPickerCtx.selectedLinkId) return;
    stageDiagState.trait4[diagPickerCtx.slotIdx] = {
      skill: diagPickerCtx.selectedSkill || null,
      linkId: diagPickerCtx.selectedLinkId
    };
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }

  function pickDiagTrait4(linkId) {
    if (!diagPickerCtx) return;
    if (!linkId) {
      stageDiagState.trait4[diagPickerCtx.slotIdx] = null;
      closeDiagPickerModal();
      renderStageDiagAll();
      triggerAutoSave();
      return;
    }
    if (guideJob === 'reaper') {
      const conflictId = linkId === 'rp_immortal_hit' ? 'rp_eternal_hit' : (linkId === 'rp_eternal_hit' ? 'rp_immortal_hit' : null);
      if (conflictId) {
        stageDiagState.trait4 = stageDiagState.trait4.map((x, idx) =>
          (idx !== diagPickerCtx.slotIdx && x && x.linkId === conflictId) ? null : x
        );
      }
      stageDiagState.trait4[diagPickerCtx.slotIdx] = { skill: null, linkId };
      closeDiagPickerModal();
      renderStageDiagAll();
      triggerAutoSave();
      return;
    }
    // 아크메이지(슈프림): 스킬이 이미 선택되어 있으면 즉시 저장, 아직 안 골랐으면 링크만 먼저 선택 표시
    diagPickerCtx.selectedLinkId = linkId;
    if (diagPickerCtx.selectedSkill) {
      confirmDiagTrait4Pair();
    } else {
      renderDiagPickerList();
    }
  }

  // ---- F. 진단실 5번 탭: 내 현재 스킬 · 영웅 (3-3-1 + 2열) ----
  function copyRecDeckToDiag(silent = false) {
    const rep = evaluateUserCustomDeck();
    const rec = rep.recEval;
    if (!rec || (!rec.skills.some(Boolean) && !rec.heroes.some(Boolean))) {
      if (!silent) alert('먼저 [스킬 & 영웅 도우미] 또는 [유니온 도우미]에서 보유 스킬·영웅을 등록해 주세요.');
      return;
    }
    stageDiagState.deck = {
      skills: Array.from({ length: 7 }, (_, i) => rec.skills[i]?.uid || null),
      heroes: Array.from({ length: 6 }, (_, i) => rec.heroes[i]?.uid || null)
    };
    if (!silent) { renderStageDiagAll(); triggerAutoSave(); }
  }

  function clearDiagDeck() {
    stageDiagState.deck = createDefaultStageDiagState().deck;
    renderStageDiagAll();
    triggerAutoSave();
  }

  function openDiagDeckPicker(unitType, slotIdx) {
    const tpKr = unitType === 'skill' ? '스킬' : '영웅';
    diagPickerCtx = { type: 'deck', unitType, slotIdx, gradeFilter: 'all' };
    document.getElementById('diag_picker_title').innerText = `[${tpKr} ${slotIdx + 1}번 슬롯] 현재 장착 ${tpKr} 선택`;
    document.getElementById('diag_picker_subtitle').innerText = '유니온·인벤토리의 돌파·각성 스펙이 자동 반영됩니다';
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
    setTimeout(() => inp?.focus(), 60);
  }

  function pickDiagDeckUnit(uid) {
    if (!diagPickerCtx || diagPickerCtx.type !== 'deck') return;
    const key = diagPickerCtx.unitType === 'skill' ? 'skills' : 'heroes';
    const arr = stageDiagState.deck[key];
    if (uid) {
      const dupIdx = arr.indexOf(uid);
      if (dupIdx !== -1 && dupIdx !== diagPickerCtx.slotIdx) {
        arr[dupIdx] = arr[diagPickerCtx.slotIdx] || null;
      }
    }
    arr[diagPickerCtx.slotIdx] = uid || null;
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }

  function renderDiagDeckPickerList(ctrlEl, wrapEl, q) {
    const tp = diagPickerCtx.unitType;
    const key = tp === 'skill' ? 'skills' : 'heroes';
    const curArr = stageDiagState.deck[key] || [];
    const curUid = curArr[diagPickerCtx.slotIdx];
    const grades = [{ k:'all', l:'전체' }, { k:'mythic', l:'신화' }, { k:'legend', l:'전설' }, { k:'unique', l:'특급' }];

    ctrlEl.innerHTML = `<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
      <div class="radio-pill-group" style="flex:1;">${grades.map(g => `<div class="radio-pill ${diagPickerCtx.gradeFilter===g.k?'selected':''}" onclick="diagPickerCtx.gradeFilter='${g.k}'; renderDiagPickerList();" style="padding:6px; font-size:12px;">${g.l}</div>`).join('')}</div>
      <button type="button" onclick="pickDiagDeckUnit(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">장착 해제</button>
    </div>`;

    const list = getUnionCatalog(tp).map(u => {
      const sp = (unionUserSpecs[tp] || {})[u.uid];
      const owned = Boolean(sp && (sp.owned || Number(sp.awk) > 0 || (sp.brk !== undefined && sp.brk !== '' && Number(sp.brk) >= 0)));
      const awk = owned ? (parseInt(sp.awk, 10) || 0) : 0;
      const brk = owned ? (awk > 0 ? 10 : (parseInt(sp.brk, 10) || 0)) : 0;
      return { ...u, clean: ssGetCleanUnitName(u.name), owned, brk, awk };
    }).filter(u => (diagPickerCtx.gradeFilter === 'all' || u.grade === diagPickerCtx.gradeFilter) && (!q || u.clean.toLowerCase().includes(q)))
      .sort((a, b) => (b.owned - a.owned) || (b.awk - a.awk) || (b.brk - a.brk));

    wrapEl.innerHTML = `<div class="item-compact-grid">${list.map(u => {
      const isSel = curUid === u.uid;
      const inOther = !isSel && curArr.includes(u.uid);
      return `<div class="item-select-box ${isSel ? 'selected' : ''}" onclick="pickDiagDeckUnit('${u.uid}')">
        <div class="item-box-badges">
          ${inOther ? `<span class="mini-tag" style="background:#d97706; color:#fff;">장착중</span>` : ''}
          ${u.owned ? `<span class="mini-tag" style="background:#059669; color:#fff;">${u.brk}돌${u.awk>0?'·'+u.awk+'각':''}</span>` : `<span class="mini-tag" style="background:#334155; color:#94a3b8;">미보유</span>`}
        </div>
        <div style="display:flex; align-items:center; gap:6px; margin-top:12px;">
          ${u.img ? `<img src="${u.img}" alt="" style="width:28px; height:28px; border-radius:6px; object-fit:cover; flex-shrink:0;" onerror="this.style.display='none';">` : ''}
          <div style="min-width:0;">
            <div class="item-box-name" style="margin-top:0;">${u.clean}</div>
            <div class="item-box-sub">${getGradeKrName(u.grade)} ${shkAttrIcon(u.attr)}</div>
          </div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  function renderStageDiagDeckTab(body, rep) {
    const dk = rep.deckRep;
    const ctx = dk.ctx || getDeckResolvedContext();
    const skCount = ctx.slots.skill, hrCount = ctx.slots.hero;
    const recSkSet = new Set((dk.recEval.skills || []).filter(Boolean).map(x => x.uid));
    const recHrSet = new Set((dk.recEval.heroes || []).filter(Boolean).map(x => x.uid));
    const isDiff = dk.deltaLog > 0.002;
    const hasRec = dk.recEval.ownedCnt.skill > 0 || dk.recEval.ownedCnt.hero > 0;

    const banner = !dk.hasInput
      ? `<div style="background:#0f172a; border:1px dashed #475569; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">슬롯을 클릭해 현재 인게임에서 장착 중인 스킬·영웅을 선택하거나 <strong>[추천 세팅 그대로 복사]</strong> 후 다르게 낀 칸만 수정하세요.</div>`
      : (!hasRec
        ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13px;">먼저 [스킬 &amp; 영웅 도우미] 또는 [유니온 도우미]에 보유 스펙을 등록해 주세요.</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-deck');">스킬·영웅 도우미로 이동 ➔</button></div>`
        : (isDiff
          ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">스킬 · 영웅 추천 변경사항 발생 — 추천 조합 적용 시 ${formatDeltaMultiplierText(dk.deltaLog)} 강해집니다!</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-deck');">스킬·영웅 도우미로 이동 ➔</button></div>`
          : `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">현재 장착 중인 스킬·영웅 덱이 보유 스펙 기준 최고 배율(최적)입니다.</strong></div>`));

    const mkSlot = (u, idx, isSkill) => {
      const tp = isSkill ? 'skill' : 'hero';
      const recSet = isSkill ? recSkSet : recHrSet;
      const isMis = Boolean(dk.hasInput && isDiff && u && !recSet.has(u.uid));
      if (!u) {
        return `<div class="deck-slot-card is-empty diag-slot-clickable" onclick="openDiagDeckPicker('${tp}',${idx})">
          <span class="build-slot-tag" style="background:#334155; color:#cbd5e1;">${idx + 1}번</span>
          <div style="font-size:11.5px; color:#38bdf8; font-weight:800; margin-top:6px;">+ 클릭 선택</div>
        </div>`;
      }
      const fk = (isSkill ? SKILL_ICON_MAP : HERO_ICON_MAP)[u.cleanName];
      const imgSrc = u.img || (fk ? `images/${fk}.png` : '');
      const stars = u.awk > 0 ? `<div class="icon-stars-top is-awk">${getAwkStarHtml(u.awk)}</div>` : (u.brk > 0 ? `<div class="icon-stars-top">${getBreakStarHtml(u.brk)}</div>` : '');
      return `<div class="deck-slot-card diag-slot-clickable ${isMis ? 'diag-slot-mismatch' : ''}" onclick="openDiagDeckPicker('${tp}',${idx})">
        <span class="build-slot-tag" style="background:${isMis ? '#e11d48' : '#0284c7'}; color:#fff;">${idx + 1}번 · ${u.owned ? `${u.brk}돌${u.awk>0?'·'+u.awk+'각':''}` : '미등록'}</span>
        <div class="build-slot-thumb icon-clean-wrap" style="width:44px; height:44px; margin-bottom:4px;">
          ${stars}
          ${imgSrc ? `<img src="${imgSrc}" alt="${u.cleanName}" onerror="this.style.display='none';">` : `<div class="deck-thumb-fallback">${u.cleanName.slice(0,2)}</div>`}
        </div>
        <div class="build-slot-name" style="font-size:12.5px;">${u.cleanName}</div>
        ${isMis ? `<div style="font-size:10px; font-weight:800; color:#fda4af; margin-top:2px;">추천 교체 권장</div>` : ''}
      </div>`;
    };

    const st = dk.userEval.stInfo;
    const mkStChip = (lbl, arr, col) => `<span class="cond-chip ${arr.length?'is-on':'is-off'}" style="${arr.length?`border-color:${col};`:''}">${lbl}: <strong style="color:${arr.length?col:'#64748b'};">${arr.length ? arr.slice(0,2).join(', ') : '미부여'}</strong></span>`;
    const row1 = [0, 1, 2].map(i => mkSlot(dk.userEval.skills[i], i, true)).join('');
    const row2 = [3, 4, 5].filter(i => i < skCount).map(i => mkSlot(dk.userEval.skills[i], i, true)).join('');
    const row3 = skCount >= 7 ? `<div class="deck-skill-row-1">${mkSlot(dk.userEval.skills[6], 6, true)}</div>` : '';
    const heroCards = Array.from({ length: hrCount }, (_, i) => mkSlot(dk.userEval.heroes[i], i, false)).join('');

    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <span style="font-size:13px; color:#cbd5e1; font-weight:700;">현재 전직 기준 스킬 ${skCount}칸 · 영웅 ${hrCount}칸 (클릭하여 장착)</span>
        <div style="display:flex; gap:6px;">
          <button type="button" onclick="copyRecDeckToDiag(false)" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">추천 세팅 그대로 복사</button>
          <button type="button" onclick="clearDiagDeck()" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:6px 10px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">비우기</button>
        </div>
      </div>
      ${banner}
      <div class="deck-board-panel">
        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:11px; padding-bottom:9px; border-bottom:1px dashed #334155;">
          <strong style="font-size:11.5px; color:#fde047;">내 덱 상태이상 (${st.set.size}/3)</strong>
          ${mkStChip('화상', st.map.burn, '#fb923c')}
          ${mkStChip('감전', st.map.shock, '#38bdf8')}
          ${mkStChip('혼돈', st.map.chaos, '#c084fc')}
          ${dk.hasInput ? `<span style="margin-left:auto; font-size:12px; font-weight:800; color:#7dd3fc;">현재 덱 배율: ${formatLog10ShortMult(dk.userEval.totalLog10)}</span>` : ''}
        </div>
        <div class="deck-split-stage">
          <div>
            <div class="deck-col-head"><span class="deck-col-title">내 현재 스킬 (${skCount}슬롯)</span></div>
            <div class="deck-skill-rows">
              <div class="deck-skill-row-3">${row1}</div>
              ${row2 ? `<div class="deck-skill-row-3">${row2}</div>` : ''}
              ${row3}
            </div>
          </div>
          <div class="deck-split-vline"></div>
          <div>
            <div class="deck-col-head"><span class="deck-col-title">내 현재 영웅 (${hrCount}슬롯)</span></div>
            <div class="deck-hero-grid">${heroCards}</div>
          </div>
        </div>
      </div>`;
  }

  // ---- G. 진단실 6번 탭: 내 현재 유니온 (스킬 · 영웅 5줄 × 5칸) ----
  function switchDiagUnionType(type) {
    stageDiagState.union.activeType = (type === 'hero') ? 'hero' : 'skill';
    renderStageDiagBody();
    triggerAutoSave();
  }

  function copyRecUnionToDiag(targetType, silent = false) {
    const types = targetType === 'both' ? ['skill', 'hero'] : [targetType || stageDiagState.union.activeType || 'skill'];
    let copiedAny = false;
    types.forEach(tp => {
      const rec = computeOptimalUnionForType(tp);
      const hasAny = rec.rowsData.some(r => r.unlocked && (r.specialSlot || r.normalSlots.some(Boolean)));
      if (!hasAny) return;
      copiedAny = true;
      stageDiagState.union[tp] = rec.rowsData.map(r => r.unlocked
        ? [r.normalSlots[0]?.uid || null, r.normalSlots[1]?.uid || null, r.normalSlots[2]?.uid || null, r.normalSlots[3]?.uid || null, r.specialSlot?.uid || null]
        : [null, null, null, null, null]);
    });
    if (!copiedAny && !silent) {
      alert('먼저 [유니온 세팅 도우미]에서 보유 스킬·영웅 스펙을 등록해 주세요.');
      return;
    }
    if (!silent) { renderStageDiagAll(); triggerAutoSave(); }
  }

  function clearDiagUnion(targetType) {
    const tp = targetType || stageDiagState.union.activeType || 'skill';
    stageDiagState.union[tp] = Array.from({ length: 5 }, () => [null, null, null, null, null]);
    renderStageDiagAll();
    triggerAutoSave();
  }

  function openDiagUnionPicker(unitType, rowIdx, colIdx) {
    const tpKr = unitType === 'skill' ? '스킬' : '영웅';
    const slotTxt = colIdx === 4 ? `${rowIdx + 1}줄 특수(보라)` : `${rowIdx + 1}줄 일반 ${colIdx + 1}번`;
    diagPickerCtx = { type: 'union', unitType, rowIdx, colIdx, gradeFilter: 'all' };
    document.getElementById('diag_picker_title').innerText = `[${tpKr} 유니온 · ${slotTxt}] 현재 배치 선택`;
    document.getElementById('diag_picker_subtitle').innerText = '유니온 점수 높은 순 정렬 · 이미 다른 칸에 배치된 항목을 누르면 자동으로 위치가 이동합니다';
    const inp = document.getElementById('diag_picker_search_input');
    if (inp) inp.value = '';
    document.getElementById('diag_picker_search_wrap').style.display = 'block';
    renderDiagPickerList();
    document.getElementById('diag_picker_modal_overlay').style.display = 'flex';
    setTimeout(() => inp?.focus(), 60);
  }

  function pickDiagUnionUnit(uid) {
    if (!diagPickerCtx || diagPickerCtx.type !== 'union') return;
    const { unitType, rowIdx, colIdx } = diagPickerCtx;
    const mat = stageDiagState.union[unitType];
    const prevAtTarget = mat[rowIdx][colIdx] || null;
    if (uid) {
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if ((r !== rowIdx || c !== colIdx) && mat[r][c] === uid) {
            mat[r][c] = prevAtTarget;
          }
        }
      }
    }
    mat[rowIdx][colIdx] = uid || null;
    closeDiagPickerModal();
    renderStageDiagAll();
    triggerAutoSave();
  }

  function renderDiagUnionPickerList(ctrlEl, wrapEl, q) {
    const { unitType, rowIdx, colIdx } = diagPickerCtx;
    const mat = stageDiagState.union[unitType];
    const curUid = mat[rowIdx][colIdx];
    const placedPos = new Map();
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (mat[r][c]) placedPos.set(mat[r][c], c === 4 ? `${r+1}줄 특수` : `${r+1}줄 일반`);
      }
    }
    const grades = [{ k:'all', l:'전체' }, { k:'mythic', l:'신화' }, { k:'legend', l:'전설' }, { k:'unique', l:'특급' }];
    ctrlEl.innerHTML = `<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
      <div class="radio-pill-group" style="flex:1;">${grades.map(g => `<div class="radio-pill ${diagPickerCtx.gradeFilter===g.k?'selected':''}" onclick="diagPickerCtx.gradeFilter='${g.k}'; renderDiagPickerList();" style="padding:6px; font-size:12px;">${g.l}</div>`).join('')}</div>
      <button type="button" onclick="pickDiagUnionUnit(null)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; padding:6px 11px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">칸 비우기</button>
    </div>`;

    const list = getUnionCatalog(unitType).map(u => {
      const sp = (unionUserSpecs[unitType] || {})[u.uid];
      const owned = Boolean(sp && (sp.owned || Number(sp.awk) > 0 || (sp.brk !== undefined && sp.brk !== '' && Number(sp.brk) >= 0)));
      const awk = owned ? (parseInt(sp.awk, 10) || 0) : 0;
      const brk = owned ? (awk > 0 ? 10 : (parseInt(sp.brk, 10) || 0)) : 0;
      const lv = owned ? calcAutoUnionLevel(brk, awk) : 0;
      const score = owned ? getUnionUnitScore(u.grade, lv, brk, awk) : 0;
      return { ...u, clean: ssGetCleanUnitName(u.name), owned, brk, awk, score };
    }).filter(u => (diagPickerCtx.gradeFilter === 'all' || u.grade === diagPickerCtx.gradeFilter) && (!q || u.clean.toLowerCase().includes(q)))
      .sort((a, b) => (b.score - a.score) || (b.owned - a.owned));

    wrapEl.innerHTML = `<div class="item-compact-grid">${list.map(u => {
      const isSel = curUid === u.uid;
      const where = !isSel ? placedPos.get(u.uid) : '';
      return `<div class="item-select-box ${isSel ? 'selected' : ''}" onclick="pickDiagUnionUnit('${u.uid}')">
        <div class="item-box-badges">
          ${where ? `<span class="mini-tag" style="background:#d97706; color:#fff;">${where}</span>` : ''}
          <span class="mini-tag" style="background:${u.score>0?'#0284c7':'#334155'}; color:#fff;">${u.score}점</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px; margin-top:12px;">
          ${u.img ? `<img src="${u.img}" alt="" style="width:28px; height:28px; border-radius:6px; object-fit:cover; flex-shrink:0;" onerror="this.style.display='none';">` : ''}
          <div style="min-width:0;">
            <div class="item-box-name" style="margin-top:0;">${u.clean}</div>
            <div class="item-box-sub">${u.owned ? `${u.brk}돌${u.awk>0?'·'+u.awk+'각':''}` : '미보유'}</div>
          </div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  function renderStageDiagUnionTab(body, rep) {
    const ur = rep.unionRep;
    const tp = stageDiagState.union.activeType || 'skill';
    const userU = tp === 'skill' ? ur.userSkill : ur.userHero;
    const recU  = tp === 'skill' ? ur.recSkill  : ur.recHero;
    const unlockStages = tp === 'skill' ? UNION_SKILL_UNLOCK_STAGES : UNION_HERO_UNLOCK_STAGES;
    const fmtM = m => m >= 10000 ? `약 ${formatKoreanNumber(Math.round(m))}배` : `${m.toLocaleString(undefined, { maximumFractionDigits: 2 })}배`;

    
    const hasUnionRec = (ur.recSkill.totalMult > 1 || ur.recHero.totalMult > 1);
    const banner = !ur.hasInput
      ? `<div style="background:#0f172a; border:1px dashed #475569; border-radius:10px; padding:10px 14px; font-size:12.5px; color:#cbd5e1; margin-bottom:12px;">각 칸을 클릭해 현재 인게임 유니온 배치를 입력하거나 <strong>[스킬+영웅 전체 추천 복사]</strong> 후 다른 칸만 수정해 비교해 보세요.</div>`
      : (!hasUnionRec
        ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13px;">먼저 [유니온 세팅 도우미]에서 보유 스킬·영웅 스펙을 등록해 주세요.</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-union');">유니온 도우미로 이동 ➔</button></div>`
        : (ur.deltaLog > 0.002
          ? `<div class="diag-alert-banner"><div><strong style="color:#fde047; font-size:13.5px;">유니온 추천 변경사항 발생 — 추천 배치 적용 시 ${formatDeltaMultiplierText(ur.deltaLog)} 강해집니다!</strong></div><button type="button" class="diag-goto-btn" onclick="switchMainMode('helpers'); openDeepCalculator('tab-union');">유니온 도우미로 이동 ➔</button></div>`
          : `<div class="diag-alert-banner all-good"><strong style="color:#6ee7b7; font-size:13px;">입력하신 유니온 배치가 보유 스펙 기준 최고 효율(최적)입니다.</strong></div>`));
          
    const mkUnionCell = (u, rIdx, cIdx, isSp, unlocked) => {
      const clickAttr = unlocked ? `onclick="openDiagUnionPicker('${tp}',${rIdx},${cIdx})"` : '';
      if (!u) {
        return `<div class="union-slot-card ${isSp ? 'special-slot' : ''} ${unlocked ? 'diag-slot-clickable' : ''}" ${clickAttr}>
          <div style="flex:1; display:flex; align-items:center; justify-content:center; font-size:18px; color:${isSp ? '#f0abfc' : '#38bdf8'};">+</div>
          <div class="union-score-bar"><div class="union-score-fill" style="width:0%;"></div><div class="union-score-text">클릭</div></div>
        </div>`;
      }
      const pctW = Math.min(100, Math.round((u.score / u.maxScore) * 100));
      const stars = u.awk > 0 ? `<span style="color:#e879f9;">${'★'.repeat(u.awk)}</span>` : getBreakStarHtml(u.brk);
      return `<div class="union-slot-card ${isSp ? 'special-slot' : `tier-${u.grade}`} ${unlocked ? 'diag-slot-clickable' : ''}" ${clickAttr}>
        <div class="union-slot-thumb">
          <div class="union-slot-stars">${stars}</div>
          ${u.img ? `<img src="${u.img}" alt="" onerror="this.style.display='none';">` : ''}
          <span class="union-slot-lv">Lv.${u.lv}</span>
        </div>
        <div style="font-size:9.5px; font-weight:800; color:#e2e8f0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; margin-top:2px;">${ssGetCleanUnitName(u.name)}</div>
        <div class="union-score-bar"><div class="union-score-fill" style="width:${pctW}%;"></div><div class="union-score-text">${u.score}/${u.maxScore}</div></div>
      </div>`;
    };

    const rowsHtml = userU.rowsData.map((row, rIdx) => `
      <div class="union-row-box">
        <div class="union-row-num">${row.rowNum}</div>
        <div class="union-slots-group">
          ${row.normalSlots.map((u, ci) => mkUnionCell(u, rIdx, ci, false, row.unlocked)).join('')}
          <div class="union-divider"></div>
          ${mkUnionCell(row.specialSlot, rIdx, 4, true, row.unlocked)}
        </div>
        ${!row.unlocked ? `<div class="union-row-lock-overlay"><div style="font-size:18px;">${shkIco('lock','is-muted is-solo')}</div><div>스테이지 ${unlockStages[rIdx]} 해금</div></div>` : ''}
      </div>`).join('');

    const rightPanelHtml = `
      <div>
        <div style="font-size:11.5px; font-weight:900; color:#93c5fd; margin-bottom:6px; text-align:center; background:#172554; padding:5px; border-radius:6px;">현재 vs 추천 배율 (${tp==='skill'?'스킬':'영웅'})</div>
        <div style="background:#131d33; border:1px solid #334155; border-radius:9px; padding:8px 10px; font-size:12px; margin-bottom:8px; line-height:1.6;">
          <div>내 현재 배치: <strong style="color:#38bdf8;">${fmtM(userU.totalMult)}</strong></div>
          <div>도우미 추천: <strong style="color:#fde047;">${fmtM(recU.totalMult)}</strong></div>
        </div>
        <div class="union-syn-grid-2">${userU.rowsData.map((r, i) => {
          const recRow = recU.rowsData[i];
          return `<div class="union-syn-box" style="opacity:${r.unlocked?1:0.4};">
            <div style="font-size:10px; color:#93c5fd; font-weight:800;">${r.rowNum}줄 일반 · 특수</div>
            <div style="font-size:12px; font-weight:900; color:#38bdf8; margin:2px 0;">${r.normalPct}% / <span style="color:#fde047;">${r.specialPct}%</span></div>
            <div style="font-size:9.5px; color:#94a3b8;">추천 ${recRow ? `${recRow.normalPct}% / ${recRow.specialPct}%` : '-'}</div>
          </div>`;
        }).join('')}</div>
      </div>`;

    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="seg-pill-btn ${tp==='skill'?'active':''}" onclick="switchDiagUnionType('skill')" style="padding:6px 12px; font-size:12px;">스킬 유니온 (${ur.userSkill.unlockedRows}/5줄)</button>
          <button type="button" class="seg-pill-btn ${tp==='hero'?'active':''}" onclick="switchDiagUnionType('hero')" style="padding:6px 12px; font-size:12px;">영웅 유니온 (${ur.userHero.unlockedRows}/5줄)</button>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" onclick="copyRecUnionToDiag('${tp}', false)" style="background:#0284c7; border:1px solid #7dd3fc; color:#fff; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:800; cursor:pointer;">현재 탭 추천 복사</button>
          <button type="button" onclick="copyRecUnionToDiag('both', false)" style="background:#4f46e5; border:1px solid #a5b4fc; color:#fff; padding:6px 10px; border-radius:8px; font-size:11.5px; font-weight:800; cursor:pointer;">스킬+영웅 전체 복사</button>
          <button type="button" onclick="clearDiagUnion('${tp}')" style="background:#1e293b; border:1px solid #475569; color:#fca5a5; padding:6px 9px; border-radius:8px; font-size:11.5px; font-weight:800; cursor:pointer;">비우기</button>
        </div>
      </div>
      ${banner}
      <div class="union-ingame-window">
        <div class="union-ingame-body is-diag-union">
          <div class="union-center-rows">${rowsHtml}</div>
          <div class="union-right-synergy-panel">${rightPanelHtml}</div>
        </div>
      </div>`;
  }

  // =========================================================================
  // [SECTION 19] v.7.0.0 4번째 메인 탭 [종합 공략 백과] (3대 섹션 · 11편 · 유기적 연결)
  // =========================================================================
  const ENCY_SVG = {
    // 1. 초반 직업·블루다이아·픽업: 인게임 입체 블루 다이아 + 황금 스파크
    sprout: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esDiaL" x1="8" y1="4" x2="18" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#e0f2fe"/><stop offset="0.5" stop-color="#38bdf8"/><stop offset="1" stop-color="#0284c7"/></linearGradient>
        <linearGradient id="esDiaR" x1="18" y1="4" x2="28" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#7dd3fc"/><stop offset="0.5" stop-color="#0284c7"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient>
      </defs>
      <polygon points="18,3 28,15 18,33 8,15" fill="url(#esDiaR)" stroke="#0c4a6e" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="18,3 18,33 8,15" fill="url(#esDiaL)"/>
      <polygon points="18,3 23,15 18,21 13,15" fill="#bae6fd" fill-opacity="0.7"/>
      <path d="M28 5L29.2 8.2L32.5 9.5L29.2 10.8L28 14L26.8 10.8L23.5 9.5L26.8 8.2L28 5Z" fill="#fde047" stroke="#b45309" stroke-width="0.7"/>
    </svg>`,

    // 2. 던전 소탕 & 열쇠 존버: 인게임 황금 보스 던전 열쇠 + 에메랄드 보석
    key: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esKeyG" x1="5" y1="5" x2="31" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#fef08a"/><stop offset="0.5" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient>
      </defs>
      <circle cx="12.5" cy="12.5" r="7.5" fill="url(#esKeyG)" stroke="#78350f" stroke-width="1.5"/>
      <polygon points="12.5,8.5 16,12.5 12.5,16.5 9,12.5" fill="#34d399" stroke="#065f46" stroke-width="1.1"/>
      <path d="M18 18L30.5 30.5M24 24L28.5 19.5M27 27L31 23" stroke="url(#esKeyG)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 18L30.5 30.5M24 24L28.5 19.5M27 27L31 23" stroke="#78350f" stroke-width="1.1" stroke-linecap="round"/>
    </svg>`,

    // 3. 캐릭터 성장 기초 (훈련·속성·가호): 인게임 황금 별·달·해 가호 & 성장 아우라
    growth: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esGrowG" x1="6" y1="28" x2="30" y2="6" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="0.5" stop-color="#6366f1"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
      </defs>
      <circle cx="18" cy="18" r="13" fill="url(#esGrowG)" fill-opacity="0.18" stroke="url(#esGrowG)" stroke-width="1.8" stroke-dasharray="5 2.5"/>
      <path d="M18 5.5L25 14.5H20.5V29.5H15.5V14.5H11L18 5.5Z" fill="url(#esGrowG)" stroke="#1e3a8a" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="27,7 28.5,10 31.5,11 28.5,12 27,15 25.5,12 22.5,11 25.5,10" fill="#fde047" stroke="#b45309" stroke-width="0.8"/>
    </svg>`,

    // 4. 일반 장비 · 문장 · 증폭: 인게임 고대 대낫 & 화염 증폭 엠블렘
    sword: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esSwdG" x1="6" y1="5" x2="30" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="#e0f2fe"/><stop offset="0.45" stop-color="#38bdf8"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
      </defs>
      <path d="M27.5 5.5C16.5 4.5 8 10.5 6 21C11.5 15.5 17.5 13 24 13.5L27.5 5.5Z" fill="url(#esSwdG)" stroke="#0c4a6e" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="25.5" y1="7.5" x2="12" y2="31" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="25" y1="8" x2="12.5" y2="30.5" stroke="#e2e8f0" stroke-width="1.1" stroke-linecap="round"/>
      <polygon points="24,19 26.2,23.2 30.5,25 26.2,26.8 24,31 21.8,26.8 17.5,25 21.8,23.2" fill="#f59e0b" stroke="#78350f" stroke-width="1"/>
    </svg>`,

    // 5. 심연 장비 · 슬롯(+30강) · 심연 장식: 인게임 심연 퍼플-크림슨 코어 장식
    abyss: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esAbG" x1="5" y1="5" x2="31" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#f0abfc"/><stop offset="0.5" stop-color="#9333ea"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
      </defs>
      <polygon points="18,3 31,18 18,33 5,18" fill="url(#esAbG)" stroke="#3b0764" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="18,8.5 26,18 18,27.5 10,18" fill="#1e1b4b" stroke="#e879f9" stroke-width="1.2"/>
      <polygon points="18,12 22,18 18,24 14,18" fill="#f43f5e" stroke="#fef08a" stroke-width="1"/>
      <circle cx="18" cy="18" r="1.8" fill="#ffffff"/>
    </svg>`,

    // 6. 상점 & 이벤트 교환소 (HOT): 인게임 황금 보석 주머니 & HOT 리본
    shop: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esShopG" x1="7" y1="10" x2="29" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="0.55" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient>
      </defs>
      <path d="M13 8L15 13H21L23 8L18 10L13 8Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M11 13H25C29 17 30 23.5 27.5 28.5C25.5 31.5 10.5 31.5 8.5 28.5C6 23.5 7 17 11 13Z" fill="url(#esShopG)" stroke="#78350f" stroke-width="1.5"/>
      <rect x="12" y="12.2" width="12" height="3" rx="1.5" fill="#e11d48" stroke="#881337" stroke-width="1"/>
      <polygon points="18,17.5 21.5,22.5 18,27.5 14.5,22.5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.1"/>
    </svg>`,

    // 7. 심연장비 인챈트 공략: 4번 사진 인게임 은장 인챈트 스크롤 동일 적용
    scroll: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esScrP" x1="8" y1="7" x2="28" y2="29" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff"/><stop offset="0.55" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient>
        <linearGradient id="esScrR" x1="6" y1="4" x2="30" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#f8fafc"/><stop offset="0.5" stop-color="#64748b"/><stop offset="1" stop-color="#1e293b"/></linearGradient>
      </defs>
      <path d="M8 7L24 4.5C26 4.2 27.5 5.8 27.2 7.8L11.2 10.3C9.2 10.6 7.7 9 8 7Z" fill="url(#esScrR)" stroke="#1e293b" stroke-width="1.3"/>
      <path d="M10 9.5L26 7C27 12 25.5 19 27.5 26L11.5 28.5C9.5 21.5 11 14.5 10 9.5Z" fill="url(#esScrP)" stroke="#334155" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="18.5" cy="18" r="4.8" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="3 1.5"/>
      <path d="M18.5 14L20.2 16.8L23 18L20.2 19.2L18.5 22L16.8 19.2L14 18L16.8 16.8L18.5 14Z" fill="#6366f1"/>
      <path d="M9.5 27L25.5 24.5C27.5 24.2 29 25.8 28.7 27.8L12.7 30.3C10.7 30.6 9.2 29 9.5 27Z" fill="url(#esScrR)" stroke="#1e293b" stroke-width="1.3"/>
    </svg>`,

    // 8. 보물던전 1·2·3차 사용처: 인게임 입체 황금 보물상자 + 쏟아지는 빛줄기
    chest: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esChTop" x1="5" y1="8" x2="31" y2="18" gradientUnits="userSpaceOnUse"><stop stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient>
        <linearGradient id="esChBot" x1="5" y1="18" x2="31" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#d97706"/><stop offset="1" stop-color="#78350f"/></linearGradient>
      </defs>
      <path d="M6 15C6 10.5 10 8 18 8C26 8 30 10.5 30 15V18H6V15Z" fill="url(#esChTop)" stroke="#451a03" stroke-width="1.5"/>
      <rect x="6" y="18" width="24" height="12" rx="2.5" fill="url(#esChBot)" stroke="#451a03" stroke-width="1.5"/>
      <line x1="12" y1="9" x2="12" y2="30" stroke="#fef08a" stroke-width="2"/>
      <line x1="24" y1="9" x2="24" y2="30" stroke="#fef08a" stroke-width="2"/>
      <rect x="14.5" y="15.5" width="7" height="6.5" rx="1.5" fill="#fef08a" stroke="#78350f" stroke-width="1.3"/>
      <circle cx="18" cy="18.7" r="1.4" fill="#0284c7"/>
    </svg>`,

    // 9. 수호신 돌파 · 도감작 · 잠재: 인게임 수호신의 황금-에메랄드 성배 방패 엠블렘
    guardian: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esGrdG" x1="6" y1="4" x2="30" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#6ee7b7"/><stop offset="0.5" stop-color="#10b981"/><stop offset="1" stop-color="#065f46"/></linearGradient>
      </defs>
      <path d="M18 3.5L29 8.5V18.5C29 25.5 24 30 18 33C12 30 7 25.5 7 18.5V8.5L18 3.5Z" fill="url(#esGrdG)" stroke="#064e3b" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M18 7L25.5 10.5V18.2C25.5 23.2 22 26.8 18 29C14 26.8 10.5 23.2 10.5 18.2V10.5L18 7Z" fill="#064e3b" fill-opacity="0.45"/>
      <polygon points="18,10.5 22.5,18 18,25.5 13.5,18" fill="#fde047" stroke="#ffffff" stroke-width="1.1"/>
      <circle cx="18" cy="18" r="1.8" fill="#ffffff"/>
    </svg>`,

    // 10. 드래곤 문양 공략: 인게임 불타는 드래곤 코어 문양 엠블렘
    dragon: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esDrgG" x1="5" y1="4" x2="31" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#fde047"/><stop offset="0.45" stop-color="#f97316"/><stop offset="1" stop-color="#be123c"/></linearGradient>
      </defs>
      <path d="M18 3L22.5 10L30.5 7.5L27 15.5L33 21.5L24.5 24L18 33L11.5 24L3 21.5L9 15.5L5.5 7.5L13.5 10L18 3Z" fill="url(#esDrgG)" stroke="#7f1d1d" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M18 10C14.5 13.5 13 16.5 14 20.5C15.2 23 16.5 24.5 18 26C19.5 24.5 20.8 23 22 20.5C23 16.5 21.5 13.5 18 10Z" fill="#fef08a" stroke="#9a3412" stroke-width="1.1"/>
      <ellipse cx="18" cy="18.5" rx="1.6" ry="3.6" fill="#991b1b"/>
    </svg>`,

    // 11. 몬스터 카드 장착 & 시너지: 인게임 3장 부채꼴 신화 카드덱 동일 적용
    card: `<svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="esMcG" x1="11" y1="6" x2="25" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#fb923c"/><stop offset="0.5" stop-color="#e11d48"/><stop offset="1" stop-color="#881337"/></linearGradient>
      </defs>
      <rect x="5" y="8" width="14" height="20" rx="2.5" transform="rotate(-16 5 8)" fill="#a855f7" stroke="#4c1d95" stroke-width="1.3"/>
      <rect x="17" y="4" width="14" height="20" rx="2.5" transform="rotate(16 17 4)" fill="#38bdf8" stroke="#0369a1" stroke-width="1.3"/>
      <rect x="10.5" y="6" width="15" height="22" rx="3" fill="url(#esMcG)" stroke="#fef08a" stroke-width="1.5"/>
      <polygon points="18,11 22,17 18,23 14,17" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
      <circle cx="18" cy="17" r="1.5" fill="#be123c"/>
    </svg>`
  };

  const ENCY_SECTIONS = [
    {
      num: 'SECTION 01',
      title: '뉴비 필수 입문 & 성장 기초',
      badge: '입문 필독',
      color: '#34d399',
      items: [
        { key:'ency_newbie_start',  icon:ENCY_SVG.sprout, img:'images/ency_newbie.png',  tag:'직업·다이아', title:'초반 직업 · 블루다이아 · 픽업 기초', desc:'사신 시작➔3차 직변 조건, 장비 뽑기 금지, 픽업 3분류' },
        { key:'ency_dungeon_sweep', icon:ENCY_SVG.key,    img:'images/ency_dungeon.png', tag:'열쇠 존버',   title:'던전 소탕 & 열쇠 존버 타이밍', desc:'1차·2차·수호신·정령 단계별 소탕 및 열쇠 존버 정석' },
        { key:'ency_growth_basic',  icon:ENCY_SVG.growth, img:'images/ency_growth.png',  tag:'훈련·특성',   title:'캐릭터 성장 기초 (훈련·CP·속성·가호)', desc:'훈련 순위, 사신/앜메 CP 특성, 속성강화, 가호 어빌' }
      ]
    },
    {
      num: 'SECTION 02',
      title: '장비 · 심연장비 · 상점 & 이벤트 우선순위',
      badge: '재화·장비 정석',
      color: '#38bdf8',
      items: [
        { key:'ency_equip_basic',   icon:ENCY_SVG.sword,  img:'images/ency_equip.png',   tag:'대낫·증폭',   title:'일반 장비 · 문장 · 증폭(+10강) & 재련', desc:'대낫/강타 단계, 문장 200렙, 증폭 +10강 5배 점프' },
        { key:'ency_abyss_equip',   icon:ENCY_SVG.abyss,  img:'images/ency_abyss.png',   tag:'30강·장식',   title:'심연 장비 · 슬롯(+30강) · 각성 · 심연 장식', desc:'3차 30렙 후 타속성 역전, 1부위 30강 몰빵, 장식 4종' },
        { key:'ency_shop_priority', icon:ENCY_SVG.shop,   img:'images/ency_shop.png',    tag:'HOT·각성석',  title:'상점 & 이벤트 교환소 구매 우선순위', desc:'고대무기➔각성석 1순위➔보던1·2➔종언/인챈트 (HOT 필수)' },
        { key:'ency_abyss_enchant', icon:ENCY_SVG.scroll, img:'images/scroll.png',       tag:'인챈트 정석', title:'심연장비 인챈트 핵심 공략', desc:'프리셋 투트랙, 과금/무과금 15% 컷, 6부위 균등 주차' }
      ]
    },
    {
      num: 'SECTION 03',
      title: '심화 콘텐츠 공략 (보물던전 · 수호신 · 드래곤 문양 · 몬스터 카드)',
      badge: '중·후반 심화',
      color: '#c084fc',
      items: [
        { key:'ency_treasure_usage', icon:ENCY_SVG.chest,    img:'images/ency_treasure.png', tag:'보던 1·2차', title:'보물던전 1 · 2차 · 3차 재화 사용처 총정리', desc:'1차(80➔속성120➔90/블다) · 2차(90➔수호신➔정령➔문양)' },
        { key:'ency_guardian',       icon:ENCY_SVG.guardian, img:'images/ency_guardian.png', tag:'도감·잠재',  title:'수호신 돌파 · 도감작 · 잠재능력 공략', desc:'메인 10돌➔도감5종 3/6/9/10돌 & 잠재 10단위 균등' },
        { key:'ency_dragon_glyph',   icon:ENCY_SVG.dragon,   img:'images/ency_dragon.png',   tag:'일반 vs 2배',title:'드래곤 문양 공략 (확률·비용 & 리세 정석)', desc:'9단계 일반(-22.4%) vs 10단계 2배(-17.6%) & 4단계 리세' },
        { key:'ency_monster_card',   icon:ENCY_SVG.card,     img:'images/ency_card.png',     tag:'카드·시너지',title:'몬스터 카드 장착 & 시너지 완벽 공략', desc:'드라카르고 500점 고정, 치명 곱연산, 하크확별 27P 세팅' }
      ]
    }
  ];

  function openEncyclopediaHub() {
    document.getElementById('ency_detail_view').style.display = 'none';
    const hub = document.getElementById('ency_hub_view');
    if (!hub) return;
    hub.style.display = 'block';
    document.getElementById('floating_back_btn').style.display = 'none';

    hub.innerHTML = `<div class="min-hub-wrap">${ENCY_SECTIONS.map((sec, sIdx) => {
      const isNewbieSec = (sIdx === 0);
      return `
      <div class="min-hub-group">
        <div class="min-hub-group-head ${isNewbieSec ? 'is-newbie-head' : ''}">
          <span>${isNewbieSec ? '★ ' : ''}${sec.num} · ${sec.title}</span>
          <small>${sec.badge} · ${sec.items.length}편</small>
        </div>
        <div class="min-hub-list">
          ${sec.items.map((it, iIdx) => {
            const isStarItem = (isNewbieSec && iIdx === 0);
            return `
            <div class="min-hub-row ${isNewbieSec ? 'newbie-highlight' : ''}" onclick="openEncyclopediaArticle('${it.key}')">
              <div class="min-hub-left">
                <div class="min-hub-icon" style="border-color:${isNewbieSec ? '#f59e0b' : sec.color};">
                  ${it.icon}
                </div>
                <div class="min-hub-text">
                  <div class="min-hub-title-line">
                    ${isStarItem ? `<span class="newbie-star-pill">★ 뉴비 1순위</span>` : (isNewbieSec ? `<span class="newbie-star-pill" style="background:linear-gradient(135deg,#059669,#047857); border-color:#6ee7b7; box-shadow:none;">★ 입문필독</span>` : '')}
                    <span class="min-hub-title">${it.title}</span>
                    <span class="min-hub-ver">${it.tag}</span>
                  </div>
                  <div class="min-hub-desc">${it.desc}</div>
                </div>
              </div>
              <span class="min-hub-arrow">➔</span>
            </div>`;
          }).join('')}
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  function openEncyclopediaArticle(articleKey) {
    currentMainMode = 'encyclopedia';
    document.getElementById('btn_mode_helpers')?.classList.remove('active');
    document.getElementById('btn_mode_guides')?.classList.remove('active');
    document.getElementById('btn_mode_calcs')?.classList.remove('active');
    document.getElementById('btn_mode_encyclopedia')?.classList.add('active');

    document.getElementById('mode_deep_container').style.display = 'none';
    document.getElementById('mode_newbie_container').style.display = 'none';
    document.getElementById('mode_guides_container').style.display = 'none';
    const sd = document.getElementById('mode_stage_diag_container'); if (sd) sd.style.display = 'none';
    document.getElementById('mode_encyclopedia_container').style.display = 'block';

    document.getElementById('ency_hub_view').style.display = 'none';
    document.getElementById('ency_detail_view').style.display = 'block';
    document.getElementById('floating_back_btn').style.display = 'flex';
    document.getElementById('floating_guide_btn').style.display = 'none';
    document.getElementById('floating_back_text').innerText = '종합 공략 목록으로 돌아가기';

    const art = getEncyclopediaArticleData(articleKey);
    document.getElementById('ency_detail_title').innerText = art.title;
    document.getElementById('ency_detail_credit').innerText = art.credit;
    document.getElementById('ency_detail_subtitle').innerText = art.subtitle;
    document.getElementById('ency_detail_card').style.borderLeftColor = art.accent || '#34d399';
    const bodyEl = document.getElementById('ency_detail_body');
    bodyEl.innerHTML = art.html;
    if (articleKey === 'ency_treasure_usage') updateTreasure3EffSim();

    // 상단 자동 목차(TOC) 생성
    const tocEl = document.getElementById('ency_auto_toc');
    if (tocEl) {
      const headings = Array.from(bodyEl.querySelectorAll('.ency-block h3'));
      if (headings.length >= 2) {
        headings.forEach((h, idx) => { h.id = `ency_sec_${idx}`; });
        tocEl.innerHTML = `
          <div class="ency-toc-title"><span>목차 바로가기</span><span style="font-size:11px; color:var(--ink-3);">${headings.length}개 섹션</span></div>
          <div class="ency-toc-list">
            ${headings.map((h, idx) => `<button type="button" class="ency-toc-link" onclick="scrollToEncyHeading('ency_sec_${idx}', this)">${h.textContent.trim()}</button>`).join('')}
          </div>`;
        tocEl.style.display = 'block';
      } else {
        tocEl.style.display = 'none';
        tocEl.innerHTML = '';
      }
    }
  }

  function scrollToEncyHeading(id, btn) {
    const target = document.getElementById(id);
    if (!target) return;
    document.querySelectorAll('#ency_auto_toc .ency-toc-link').forEach(b => b.classList.remove('is-active'));
    if (btn) btn.classList.add('is-active');
    const y = target.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  function updateTreasure3EffSim() {
    const outEl = document.getElementById('t3_eff_sim_table_wrap');
    const tipEl = document.getElementById('t3_eff_sim_verdict');
    if (!outEl) return;

    const j3Rew = Math.max(1, parseInt(document.getElementById('t3sim_j3_rew')?.value || '8900', 10) || 8900);
    const apRew = Math.max(1, parseInt(document.getElementById('t3sim_ap_rew')?.value || '1919', 10) || 1919);
    const curJ3 = Math.max(40, Math.min(54, parseInt(document.getElementById('t3sim_cur_j3')?.value || '50', 10) || 50));

    const j3Tbl = (typeof JOB3_COST_TABLE !== 'undefined') ? JOB3_COST_TABLE : {
      40:500000, 41:600000, 42:700000, 43:800000, 44:900000,
      45:1050000, 46:1200000, 47:1350000, 48:1500000, 49:1650000,
      50:1850000, 51:2050000, 52:2250000, 53:2450000, 54:2650000
    };
    let needJ3 = 0;
    for (let lv = curJ3; lv < 55; lv++) needJ3 += (j3Tbl[lv] || 0);

    const k1Exact = 400000 / apRew,  k1 = Math.ceil(k1Exact);
    const k2Exact = 750000 / apRew,  k2 = Math.ceil(k2Exact);
    const k3Exact = 1500000 / apRew, k3 = Math.ceil(k3Exact);
    const kJ3Exact = needJ3 / j3Rew, kJ3 = Math.ceil(kJ3Exact);

    const eff1 = Math.pow(72.7,  100 / k1Exact);
    const eff2 = Math.pow(80.3,  100 / k2Exact);
    const eff3 = Math.pow(173.0, 100 / k3Exact);

    const fmtX = (v) => v >= 10000
      ? `약 ${formatKoreanNumber(Math.round(v))}배`
      : `×${v.toLocaleString(undefined, { maximumFractionDigits: v >= 100 ? 0 : 2 })}배`;

    const beat2 = Math.pow(80.3,  kJ3Exact / k2Exact);
    const beat3 = Math.pow(173.0, kJ3Exact / k3Exact);

    outEl.innerHTML = `<div class="custom-table-container" style="margin-top:0;">
      <table class="custom-table" style="font-size:12.5px;">
        <thead>
          <tr>
            <th style="text-align:left;">투자 구간</th>
            <th>필요 재화</th>
            <th>필요 보던3 열쇠</th>
            <th>구간 상승 배율</th>
            <th>열쇠 100개당 효율</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align:left; font-weight:900;">1순위 · 5고패 올 1각 (10돌➔1각)</td>
            <td>고대의 돌 40만</td>
            <td><strong style="color:#6ee7b7;">${k1.toLocaleString()}개</strong></td>
            <td style="color:#34d399; font-weight:900;">×72.7배</td>
            <td style="color:#fde047; font-weight:900;">${fmtX(eff1)} (압도적 1티어)</td>
          </tr>
          <tr>
            <td style="text-align:left; font-weight:900;">2순위 · 5고패 올 2각 (1각➔2각)</td>
            <td>고대의 돌 75만</td>
            <td><strong style="color:#7dd3fc;">${k2.toLocaleString()}개</strong></td>
            <td style="color:#38bdf8; font-weight:900;">×80.3배</td>
            <td style="color:#38bdf8; font-weight:900;">${fmtX(eff2)} (2티어)</td>
          </tr>
          <tr>
            <td style="text-align:left; font-weight:900;">3순위 · 5고패 올 3각 (2각➔3각)</td>
            <td>고대의 돌 150만</td>
            <td><strong style="color:#d8b4fe;">${k3.toLocaleString()}개</strong></td>
            <td style="color:#c084fc; font-weight:900;">×173.0배</td>
            <td style="color:#c084fc; font-weight:900;">${fmtX(eff3)} (3티어)</td>
          </tr>
          <tr>
            <td style="text-align:left; font-weight:900;">비교 · 3차 Lv.${curJ3} ➔ Lv.55</td>
            <td>절망의 정수 ${formatKoreanNumber(needJ3)}</td>
            <td><strong style="color:#fda4af;">${kJ3.toLocaleString()}개</strong></td>
            <td colspan="2" style="text-align:left; font-size:12px;">
              올 2각 역전 시 <strong style="color:#fde047;">${fmtX(beat2)}</strong> / 올 3각 역전 시 <strong style="color:#38bdf8;">${fmtX(beat3)}</strong> 이상 필요
            </td>
          </tr>
        </tbody>
      </table>
    </div>`;

    if (tipEl) {
      tipEl.innerHTML = `<strong>[내 스펙 기준 추천 결론 (3차 Lv.${curJ3} ➔ Lv.55 vs 5고패 각성)]</strong><br>
        1. <strong>5고패 올 1각(${k1.toLocaleString()}열쇠 · ×72.7배) ➔ 올 2각(${k2.toLocaleString()}열쇠 · ×80.3배)</strong>은 3차 Lv.55 대비 효율이 압도적이므로 예외 없이 최우선 투자하세요.<br>
        2. <strong>5고패 올 3각(${k3.toLocaleString()}열쇠 · ×173배) vs 3차 Lv.${curJ3}➔55(${kJ3.toLocaleString()}열쇠):</strong> 3차 Lv.55 구간 총 상승폭이 <strong>${fmtX(beat3)} 미만</strong>이라면 <strong>5고패 올 3각(근원관통·원소창조 ➔ 고대의 기억 마무리)</strong>을 먼저 끝내는 것이 유리합니다.`;
    }
  }

  function getEncyclopediaArticleData(key) {
    const fig = (src, cap) => `<div class="ency-fig"><img src="${src}" alt="${cap}" onerror="this.closest('.ency-fig').style.display='none';"><div class="ency-fig-cap">${cap}</div></div>`;
    const chip = (name, imgSrc, sub, borderCol = '#475569') => `<div class="ency-item-chip" style="border-color:${borderCol};"><img src="${imgSrc}" alt="${name}" onerror="this.onerror=null;this.src='${imgSrc.replace('.png','.jpg')}';this.onerror=function(){this.style.display='none';};"><div><div class="ency-item-chip-name">${name}</div><div class="ency-item-chip-sub">${sub}</div></div></div>`;
    const resIcon = (file, alt = '') => calcResIcon(file, 18);

    if (key === 'ency_newbie_start') return {
      title: '초반 직업 선택 · 블루다이아 사용처 · 픽업 기초',
      credit: '원문 데이터: 붉양님',
      subtitle: '소헌키를 처음 시작하는 뉴비가 재화를 낭비하지 않고 3차 전직까지 가장 빠르게 성장하는 정석 로드맵입니다.',
      accent: '#34d399',
      html: `
        <div class="ency-block" style="border-left-color:#34d399;">
          <h3>1. 초반 직업 선택 — 무조건 [사신]으로 시작!</h3>
          <ul class="ency-list">
            <li>초반에는 1순위 고대 패시브(<strong>강타의 대가</strong>) 제작 비용이 가장 저렴하고 강타 효율이 압도적인 <strong>사신</strong>으로 시작합니다.</li>
            <li><strong>1차 전직 Lv.70 달성 (3차 전직 오픈)</strong> 이후부터 아크메이지 / 다크로드 직변을 고려하세요. 직변 전 아래 2가지 조건이 필요합니다.
              <br>• ① <strong>내 주속성에 맞는 3차 메인 딜링기 10돌파</strong>
 <br>&nbsp;&nbsp;▸ <strong>아크메이지 3차 메인딜:</strong>${shkIco('flame','is-fire is-tight')}불 <strong>플레어 필라</strong>· ${shkIco('bolt','is-light is-tight')}번개 <strong>볼트 스파이럴</strong>· ${shkIco('moon','is-dark is-tight')}어둠 <strong>블랙 베일</strong>
 <br>&nbsp;&nbsp;▸ <strong>다크로드 3차 메인딜:</strong>${shkIco('flame','is-fire is-tight')}불 <strong>칼리아</strong>· ${shkIco('bolt','is-light is-tight')}번개 <strong>카이렌</strong>· ${shkIco('moon','is-dark is-tight')}어둠 <strong>모르반</strong>
              <br>• ② <strong>1차 전직 특성 조건 충족</strong> (보유 스킬 돌파 총합 &amp; 장착 스킬 레벨 총합 / 다크로드는 영웅 기준)
            </li>
          </ul>
          <div style="font-size:12px; font-weight:800; color:#7dd3fc; margin:10px 0 4px 0;">[사신 초반 핵심 &amp; 3차 아크메이지 속성별 메인딜]</div>
          <div class="ency-chip-row">
            ${chip('강타의 대가', 'images/strike_master.jpg', '사신 1순위 고패 (16.1만)', '#f43f5e')}
            ${chip('플레어 필라', 'images/flare_p.png', '화염 · 아크메이지 3차 메인딜', '#f97316')}
            ${chip('볼트 스파이럴', 'images/volt_sp.png', '번개 · 아크메이지 3차 메인딜', '#38bdf8')}
            ${chip('블랙 베일', 'images/black_v.png', '어둠 · 아크메이지 3차 메인딜', '#c084fc')}
          </div>
          <div style="font-size:12px; font-weight:800; color:#e9d5ff; margin:10px 0 4px 0;">[3차 다크로드(오버로드) 속성별 메인딜]</div>
          <div class="ency-chip-row">
            ${chip('칼리아', 'images/kalia.png', '화염 · 다크로드 3차 메인딜', '#f97316')}
            ${chip('카이렌', 'images/kairen.png', '번개 · 다크로드 3차 메인딜', '#38bdf8')}
            ${chip('모르반', 'images/morban.png', '어둠 · 다크로드 3차 메인딜', '#c084fc')}
          </div>
          <div class="ency-fig-stack">
            ${fig('images/newbie_guide1.png', '초반~중반 정석 직업: 사신 계열 (그림리퍼 / 강타 위주 육성)')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#f43f5e;">
          <h3>2. ${resIcon('res_blue_dia.png')}블루 다이아 사용처 (장비 뽑기 절대 금지!)</h3>
          <div class="ency-callout warn"><strong>${resIcon('res_blue_dia.png')}블루 다이아로 장비 뽑기는 절대 하지 마세요!</strong><br>영원 장비 업데이트 이후 <strong>이벤트 교환소</strong>와 <strong>드래곤 릴레이 상점</strong>에서 얻는 장비 소환권 효율이 압도적으로 높습니다. 블루 다이아는 오직 <strong>스킬 · 영웅 픽업 소환</strong>과 대형 이벤트 <strong>커스텀 픽업</strong>에만 투자하세요!</div>
          <div class="ency-fig-stack">
            ${fig('images/newbie_guide2.png', '예시 1) 스킬 픽업 소환 — 오버드라이브 · 지옥불베기 등 핵심 스킬 픽업 시 투자')}
            ${fig('images/newbie_guide3.png', '예시 2) 영웅 픽업 소환 — 셀렌 · 카엘 · 나리타 등 필수 영웅 픽업 시 투자')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>3. 스킬 &amp; 영웅 픽업 3분류 원리 (내 직업·속성만 저격!)</h3>
          <ul class="ency-list">
            <li>뽑아야 할 스킬·영웅은 <strong>① 전 직업 공용 / ② 내 직업 전용 / ③ 내 주속성 전용</strong> 3가지로 나뉩니다.</li>
            <li><strong>예시 — 화염(불) 아크메이지 기준:</strong><br>
              • <strong>공용:</strong> 오버드라이브 · 엘리멘탈 차지 · 나리타 · 엘리시아 · 솔라리스<br>
              • <strong>아크메이지 전용:</strong> 지옥불베기 · 카엔<br>
              • <strong>화염(불) 속성 전용:</strong> 불벼락 · 플레어 필라(3차) · 블레이즈 이럽션(4차) · 이그니스
            </li>
          </ul>
          <div class="ency-chip-row">
            ${chip('오버드라이브', 'images/overdrive.png', '전 직업 공용 1순위', '#fde047')}
            ${chip('엘리멘탈 차지', 'images/elem_ch.png', '전 직업 공용 버프', '#fde047')}
            ${chip('나리타', 'images/narita.png', '공용 3각 상시 501배', '#fde047')}
            ${chip('셀렌', 'images/selen.png', '사신 전용 핵심', '#fb7185')}
            ${chip('카엔', 'images/kaen.png', '아크메이지 전용', '#38bdf8')}
            ${chip('카엘', 'images/kael.png', '다크로드 전용', '#c084fc')}
          </div>
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 공략 &amp; 도우미 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_dungeon_sweep')">던전 소탕 &amp; 열쇠 존버 타이밍 ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_shop_priority')">상점 &amp; 이벤트 교환소 우선순위 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="openTransitionCheckerFromHub()">사신➔아크메이지 전환 판정기 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="switchMainMode('guides'); openCategoryGuideDirect('job_build');">직업·속성별 스킬/영웅 종합 공략 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_dungeon_sweep') return {
      title: '던전 소탕 & 열쇠 존버 타이밍 정석',
      credit: '원문 데이터: 붉양님',
      subtitle: '언제 열쇠를 털고 언제 존버해야 가장 효율적인지 1차·2차·수호신·정령 던전별 타이밍을 정리했습니다.',
      accent: '#fbbf24',
      html: `
        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>1. 시련의 탑 &amp; 보물던전 1 (1차 전직 재화)</h3>
          <ul class="ency-list">
            <li><strong>Lv.60까지:</strong> 10레벨 단위로 레벨업이 가능할 때 <strong>보물던전 1</strong>을 통해 수급하세요. (보물던전 소탕권 누적 효과에 공격력 곱연산이 있습니다!) 시련의 탑은 최대한 밀어두고 소탕합니다.</li>
            <li><strong>Lv.60 ~ Lv.70:</strong> 5레벨 단위로 레벨업 (<strong>Lv.65 각성기 봉인</strong> 해금 / <strong>Lv.70 3차 전직 패시브 칸 + 메인 딜링기</strong> 해금!).</li>
            <li><strong>Lv.70 달성 후:</strong> <strong>Lv.80 재화가 모일 때까지 열쇠 존버!</strong></li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/dungeon_guide_t1.png', '보물 던전 1 — 1차 Lv.80까지 시련의 정수 수급')}
            ${fig('images/dungeon_guide_t1_select.png', '보물 던전 1 소탕 보상 선택 (소탕권 누적 효과 곱연산!)')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#c084fc;">
          <h3>2. 극한의 탑 &amp; 보물던전 2 (2차 전직 재화)</h3>
          <ul class="ency-list">
            <li><strong>Lv.45까지:</strong> 재화가 가능할 때마다 바로바로 레벨업.</li>
            <li><strong>Lv.45 ~ Lv.65:</strong> 재화를 모아서 <strong>Lv.60</strong>에 한 번에 레벨업 ➔ <strong>Lv.65</strong> 달성 후에는 다음 신규 특성(<strong>Lv.90</strong>)이 열릴 때까지 <strong>열쇠 존버</strong> 후 나중에 소탕!</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/dungeon_guide_tower2.png', '극한의 탑 — 2차 전직 재화 기본 수급처')}
            ${fig('images/dungeon_guide_t2.png', '보물 던전 2 — 2차 Lv.90 이후 수호신·정령으로 전환')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#10b981;">
          <h3>3. 수호신 초반 육성 &amp; 가성비 정령 리더</h3>
          <ul class="ency-list">
            <li><strong>초반 수호신 루트:</strong> <strong>적운영 6돌</strong>(10돌 전 보스전 무한 유지) ➔ <strong>모든 수호신 3돌</strong>(도감 곱연산) ➔ <strong>적운영 잠재 20단계</strong> ➔ <strong>최종 수호신 6돌 + 잠재 20</strong> ➔ 조건 충족 후 <strong>최종 수호신 10돌</strong>!</li>
            <li><strong>초반 가성비 정령 리더:</strong> 화염(<code>플레미 ➔ 파이로</code>) · 번개(<code>볼트 ➔ 스파키</code>) · 어둠(<code>더스크 ➔ 크로노</code>). 플레미와 볼트는 레벨업 비용이 무료라 초반에 매우 편합니다.</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/guardian_guide_jeok.png', '초반 무한 유지용 핵심: 적운영 6돌파')}
            ${fig('images/guardian_guide_pot.png', '수호신 잠재능력 20단계 (도감 공격력 곱연산 효율 최고 구간)')}
          </div>
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 공략 &amp; 계산기 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_treasure_usage')">보물던전 1·2차 심화 사용처 총정리 ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_guardian')">수호신 도감작·잠재 심화 공략 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="openGrowthResourceCalculator('job1')">1~4차·드래곤·수호신 재화 계산기 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="switchMainMode('guides'); openCategoryGuideDirect('spirit');">정령 5단계 로드맵 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_growth_basic') return {
      title: '캐릭터 성장 기초 (훈련 · 속성 강화 · 어빌리티 · 가호)',
      credit: '원문 데이터: 붉양님 + 최신 어빌 메타 반영',
      subtitle: '성장 탭 4대 항목의 투자 순서와 속성·가호·원혼 어빌리티 종결 세팅 예시입니다.',
      accent: '#34d399',
      html: `
        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>1. 훈련 순위 &amp; 2. ${resIcon('res_elem_stone.png')}속성 강화 우선순위</h3>
          <ul class="ency-list">
            <li><strong>훈련 순위:</strong> <strong style="color:#fde047;">① 공격력 ➔ ② 방어도 무시 ➔ ③ 체력</strong> 순서로 올려 승급합니다.</li>
            <li><strong>${resIcon('res_elem_stone.png')}속성 강화 순위:</strong> <strong style="color:#7dd3fc;">① 내 주속성(증폭 포함) ➔ ② 모든 속성 피해 ➔ ③ 나머지 타 속성</strong> 순서로 투자합니다.</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/growth_guide_train.png', '훈련 우선순위: 1 공격력 ➔ 2 방어도 무시 ➔ 3 체력')}
            ${fig('images/growth_guide_elem_lv.png', '속성 강화 우선순위 (번개 예시: ① 번개 ➔ ② 모든 속성 ➔ ③ 나머지)')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#f97316;">
          <h3>3. 속성 어빌리티 &amp; ${resIcon('soul.png')}원혼 어빌리티 세팅</h3>
          <ul class="ency-list">
            <li><strong>속성 어빌리티:</strong> 기본 공격 시 확률형 스킬이 메인딜인 구조이므로, <strong>장비 어빌리티는 전부 옵션 공격력</strong>으로 맞추고 <strong>속성 어빌리티는 전부 신화 공격속도 증가(%)로 도배해 공속 100%</strong>를 맞춰주세요!</li>
            <li><strong>사신 4차 Lv.55+ (초가속 해금) 예외:</strong> 4차 사신 <strong>Lv.55 [초가속]</strong> 해금 이후부터는 공속 100% 초과분 1%당 강타 피해 +50% 곱연산이 적용되므로, <strong>장비·속성 어빌리티를 전부 공격속도로 변경</strong>합니다!</li>
            <li>${resIcon('soul.png')}<strong>원혼 강화 어빌리티:</strong> 최종 6칸 모두 <strong>고대 [원혼 옵션 공격력 증폭 500%]</strong>을 목표로 잠금하며 맞춥니다.</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/growth_guide_elem_abil.png', '속성 어빌리티: 신화 공격속도 증가(%) 7.5 올 도배로 공속 확보!')}
            ${fig('images/growth_guide_wonhon_abil.png', '원혼 강화 어빌리티: 고대 원혼 옵션 공격력 증폭(%) 500 목표')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#fde047;">
          <h3>4. ${resIcon('star.png')}${resIcon('moon.png')}${resIcon('sun.png')}${resIcon('shooting_star.png')}별 · 달 · 해 · 유성의 가호 &amp; 어빌리티 세팅</h3>
          <ul class="ency-list">
            <li>가호 조각은 방치 보상에서만 수급되므로 <strong>성장 멤버십(990 ${resIcon('res_red_dia.png')}레드다이아 · 별/달/해/유성 +100%)</strong> 구매 효율이 매우 높습니다.</li>
            <li>각 단계의 <strong>5번째 별·달 업그레이드</strong>에서 증폭 수치가 크게 오르므로 5번째 노드 돌파 체감이 매우 큽니다.</li>
            <li><strong>가호 어빌리티:</strong> ${resIcon('option_dice.png')}주사위 소모량이 매우 크므로 최소 3칸 개방 후 <strong>고대 [별/달 가호 옵션 공격력 증폭]</strong>을 1개씩 확보하고, 최종적으로는 <strong>7칸 전부 옵션 공격력 증폭</strong>으로 도배합니다!</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_membership.png', '성장 멤버십 (30일간 별·달·해·유성 조각 +100% 필수 효율!)')}
            ${fig('images/growth_guide_gaho_node.png', '별·달 가호 5번째 핵심 노드에서 증폭 대폭 상승!')}
          </div>
          <div class="ency-fig-grid-2">
            ${fig('images/growth_guide_star_abil.png', '별의 가호 어빌리티 종결: 고대 옵공증 500% 7줄')}
            ${fig('images/growth_guide_moon_abil.png', '달의 가호 어빌리티 종결: 고대 옵공증 1,000% 7줄')}
          </div>
          ${fig('images/growth_guide_gaho_main.png', '별의 가호 보유 효과 및 강화·어빌리티 화면')}
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 공략 &amp; 계산기 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_equip_basic')">일반 장비 어빌리티 &amp; 증폭 순서 ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_treasure_usage')">보물던전 1 속성강화 투자 시점 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="switchMainMode('calcs'); openDeepCalculator('tab-ability');">가호 &amp; 원혼 어빌리티 주사위 계산기 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_equip_basic') return {
      title: '일반 장비 · 문장 · 장비 증폭 순서 & 어빌리티 완벽 공략',
      credit: '원문 데이터: 붉양님 + 최신 증폭·어빌 메타 반영',
      subtitle: '대낫·강타 분리 장착, 장비/속성 어빌리티 역할 분담, 문장 200렙, 그리고 초반/영원무기 이후 장비 증폭 순서까지 총정리했습니다.',
      accent: '#38bdf8',
      html: `
        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>1. 대낫 &amp; 강타 분리 장착 (직업별 강타 단계 + 속성 필수!)</h3>
          <ul class="ency-list">
            <li><strong>무기(대낫)는 제일 높은 등급 장착(Equip)</strong>하되, <strong>강타는 직업 전용 단계</strong>를 따로 선택해야 합니다!
              <br>• <strong>사신:</strong> 신화3(22단계) ➔ <strong>고대3(26단계)</strong>
              <br>• <strong>아크메이지:</strong> 신화2(23단계) ➔ <strong>고대2(27단계 · 스킬피해 증폭 1,500%)</strong>
              <br>• <strong>다크로드:</strong> 신화1(24단계) ➔ <strong>고대1(28단계 · 영웅스킬피해 증폭 1,500%)</strong>
            </li>
            <li><strong>강타 속성 선택 필수:</strong> 강타 상세 창 하단에서 본인 주속성(화염/번개/어둠)을 반드시 맞춰주세요!</li>
            <li>${resIcon('res_trans_scroll.png')}<strong>초월 주문서:</strong> 신화 1등급부터 사용하는 것을 권장합니다.</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/equip_guide_scythe.png', '무기는 최고 등급 장착 + 강타는 사신(고3)/앜메(고2)/닼로(고1) 분리 장착!')}
            ${fig('images/equip_guide_strike_elem.png', '강타 정보 하단에서 반드시 본인 주속성(화염/번개/어둠) 선택!')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#f97316;">
          <h3>2. ${resIcon('option_dice.png')}장비 어빌리티 vs 속성 어빌리티 역할 분담 (중요!)</h3>
          <ul class="ency-list">
            <li><strong>장비류(대낫 · 오브 · 장식) 어빌리티:</strong> 전부 <strong>신화 [옵션 공격력(%)]</strong>으로 맞춥니다.</li>
            <li><strong>속성 어빌리티:</strong> 기본 공격 시 확률형 스킬이 메인딜인 구조이므로, <strong>속성 어빌리티는 전부 신화 [공격속도 증가(%)]로 도배해 공속 100%</strong>를 확보합니다!</li>
            <li><strong>4차 사신(그림리퍼) Lv.55+ 예외:</strong> 4차 사신 <strong>Lv.55 [초가속]</strong> 해금 이후부터는 공속 100% 초과분 1%당 강타 피해 +50% 곱연산이 터지므로 <strong>장비·속성 어빌리티를 전부 공격속도로 변경</strong>하세요!</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/equip_guide_weap_abil.png', '장비 어빌리티 정석: 신화 옵션 공격력(%) 120 올 도배')}
            ${fig('images/growth_guide_elem_abil.png', '속성 어빌리티 정석: 신화 공격속도 증가(%) 7.5 올 도배')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#c084fc;">
          <h3>3. 문장 (보스전 장비 — 200렙 보유효과 &amp; 어빌리티)</h3>
          <ul class="ency-list">
            <li>미장착 문장도 보유 효과에 <strong>강화석 획득량 증가</strong>가 있으므로 <strong>모든 문장을 Lv.200</strong>까지 찍어두세요! (풀초월은 장착 중인 최고 등급 문장만 진행)</li>
            <li><strong>문장 어빌리티:</strong> 첫 옵션은 무조건 <strong>고대 [옵션 공격력 증폭]</strong> 1줄 확보 ➔ ${resIcon('option_dice.png')}주사위 여유 시 최종적으로 <strong>고대 옵공증 2~3줄 + 고대 옵공 3~2줄</strong> 조합!</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/equip_guide_crest_list.png', '미사용 문장도 보유효과(강화석) 때문에 전원 Lv.200 필수!')}
            ${fig('images/equip_guide_crest_abil.png', '문장 어빌리티 종결 예시: 고대 옵공증 3줄 + 고대 옵공 2줄')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#facc15;">
          <h3>4. ${resIcon('res_equip_amp.png')}장비 증폭 투자 순서 (초반 vs 영원무기 이후) &amp; 5·10강 단위 법칙</h3>
          <div class="ency-callout gold">
            <strong>단계별 증폭 우선순위:</strong><br>
            • <strong style="color:#fef08a;">초반 (~15~20강, 영원무기 전):</strong> 대낫이 등급이 가장 빨리 오르고 효율이 좋아 <strong>① 대낫 ➔ ② 오브 ➔ ③ 장식 ➔ ④ 문장</strong> 순서!<br>
            • <strong style="color:#fda4af;">초반 이후 (15~20강 &amp; 영원무기 보유 시):</strong> <strong>① 오브 ➔ ② 장식 ➔ ③ 문장 ➔ ④ 대낫</strong> 순서로 전환!<br>
            • <strong>+5강 · +10강 단위 몰아 올리기:</strong> 특히 <code>+9➔+10 / +19➔+20 / +29➔+30</code>에서 약 <strong>5배 점프</strong>가 터지므로, <strong>5강 또는 10강 단위로 재화를 모아두었다가 한 번에 올리는 것</strong>이 최고 효율입니다!
          </div>
          ${fig('images/equip_guide_amp.png', '장비 증폭 순서 (노랑=초반 1대낫➔2오브➔3장식➔4문장 / 빨강=영원 이후 1오브➔2장식➔3문장➔4대낫)')}
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 공략 &amp; 계산기 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_abyss_equip')">심연 장비 · 슬롯 +23/+30강 공략 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="switchMainMode('calcs'); openNewbieCalculator('equip');">장비 소환 27슬롯 합성 계산기 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="switchMainMode('calcs'); openDeepCalculator('tab-refine');">영원무기 연마·옵션변환 계산기 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_abyss_equip') return {
      title: '심연 장비 · 슬롯 강화(+23➔+30) · 각성 · 심연 장식 공략',
      credit: '원문 데이터: 붉양님 + 인챈트 23강 우선 메타 반영',
      subtitle: '3차 Lv.30 이후 유니크 옵션 역전, 인챈트 해금을 위한 전 부위 23강 우선 전략, 그리고 심연 장식 4종 선별법입니다.',
      accent: '#a855f7',
      html: `
        <div class="ency-block" style="border-left-color:#f43f5e;">
          <h3>1. 심연 장비 유니크 옵션 우선순위 (절대 ➔ 기원 등급부터 필수 확인)</h3>
          <div class="grid-2" style="gap:10px; margin:8px 0 12px 0;">
            <div style="background:#0b1120; border:1px solid #334155; border-radius:10px; padding:12px 14px;">
              <strong style="color:#7dd3fc; font-size:14px;">3차 전직 Lv.30 이전</strong>
              <div style="font-size:13.5px; color:#e2e8f0; margin-top:6px; line-height:1.7;">1순위: <strong>주 속성 피해량</strong><br>2순위: 크리티컬 피해<br>3순위: 모든 속성 피해량 / 심연장비 공격력</div>
            </div>
            <div style="background:rgba(244,63,94,0.14); border:1.5px solid #fb7185; border-radius:10px; padding:12px 14px;">
              <strong style="color:#fde047; font-size:14px;">3차 전직 Lv.30 이후 (속성 전환 특화 해금!)</strong>
              <div style="font-size:13.5px; color:#ffffff; margin-top:6px; line-height:1.7;">1순위: <strong>크리티컬 피해</strong><br>2순위: <strong style="color:#fda4af;">타 속성 피해량 (×500% 전환!)</strong><br>3순위: 주 속성 피해량<br>4순위: 모든 속성 피해량 / 심연장비 공격력</div>
            </div>
          </div>
          ${fig('images/abyss_guide_opt.png', '절대 등급 심연장비 목걸이 예시 — 크리티컬 피해 + 속성 피해량 유니크 옵션')}
        </div>

        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>2. 슬롯 강화 순서 (인챈트 해금: 전 부위 +23강 최우선!) &amp; 각성</h3>
          <div class="ency-callout tip"><strong>[인챈트 반영 최신 순서]</strong><br>1단계: 엠블렘 ➔ 방어구 ➔ 반지 ➔ 목걸이 순으로 +15 ➔ +20 달성 후, <strong>심연장비 인챈트 해금을 위해 무조건 6부위 전부 [+23강]을 먼저 달성!</strong><br>2단계: 6부위 +23강 완료 후 <strong>엠블렘 +30강 몰빵</strong> ➔ 이후 나머지 부위도 <strong>하나씩 +30강 몰빵</strong>으로 완성합니다!</div>
          <ul class="ency-list">
            <li><strong>슬롯 각성 비교법:</strong> 방어구/반지/목걸이는 <strong>1번째 옵션</strong> 우선, <strong>엠블렘 · 영원 오브 · 영원 장식</strong>은 <strong>[1번째 옵션 × 2번째 옵션]</strong> 곱으로 비교합니다.</li>
            <li><strong>룬 합성 &amp; 연성:</strong> 촉매제는 1번 재료로 2번 강화 효과(연성 게이지는 1 증가). 영원 룬 출시 이후 연성 게이지는 <strong>랜덤권</strong>을 추천합니다.</li>
          </ul>
          ${fig('images/abyss_guide_slot.png', '심연장비 슬롯 강화 화면 — 전 부위 +23강(인챈트 해금) 후 엠블렘부터 1부위씩 +30강 몰빵!')}
        </div>

        <div class="ency-block" style="border-left-color:#10b981;">
          <h3>3. 심연 장식 4종 (해 / 달 / 별 / 숲 — 각각 독립 곱연산)</h3>
          <ul class="ency-list">
            <li>수치상 숲이 높아 보이지만 등급당 증가폭은 4부위 모두 같으며, <strong>장식 시너지</strong>를 받아야 하므로 <strong>4종 등급을 균일하게</strong> 맞추며 뽑습니다.</li>
            <li>최대한 <strong>4옵션 + 노란색(최상급 수치) 옵션</strong>을 노리세요.</li>
            <li><strong>신화 승급 시 1/2 컷 주의:</strong> 노란색 옵션부터는 신화로 넘어갈 때 능력치가 기존 장착 장식의 <strong>1/2 수준으로 떨어지면 시너지 대비 오히려 약해지므로 버리고 기존 유지</strong>하세요!</li>
          </ul>
          ${fig('images/abyss_guide_acc.png', '심연 장식 4종 (해/달/별/숲) — 균일 등급 + 4옵션 노란색 수치 + 장식 시너지 확보')}
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 공략 &amp; 도우미 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_abyss_enchant')">심연장비 인챈트 공략 보기 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="switchMainMode('helpers'); openRuneHelperView();">룬 &amp; 마법석 도우미 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="switchMainMode('calcs'); openDeepCalculator('tab-enchant');">심연장비 인챈트 계산기 &amp; 미니게임 ➔</button>
          </div>
        </div>`
    };

   if (key === 'ency_shop_priority') return {
      title: '상점 & 이벤트 교환소 구매 우선순위 (최신 메타 반영)',
      credit: '붉양님 원문 + 최신 교환소·패스 메타 반영',
      subtitle: '이벤트 교환소(HOT 필수), 필수 과금 패스 4종, 마일리지, 고대주화, 드래곤 릴레이, 심연 교환소까지 한눈에 정리했습니다.',
      accent: '#facc15',
      html: `
        <div class="ency-callout gold"><strong>[절대 원칙]</strong> 모든 이벤트 교환소에서 <strong style="color:#ffffff;">[HOT!] 배지가 떠 있는 상품은 가성비 효율이 압도적으로 높으므로 웬만하면 전부 구매</strong>하시는 것을 강력 추천합니다!</div>

        <div class="ency-block" style="border-left-color:#f43f5e;">
          <h3>1. 이벤트 교환소 구매 우선순위 (특별상점 우선 ➔ 일반상점)</h3>
          <ul class="ency-list">
            <li><strong>0순위 (고대 무기가 없는 뉴비 한정):</strong> 아직 고대 무기가 없다면 무조건 <strong>대낫 / 오브 / 장식 소환권(HOT!)</strong>부터 최우선 구매! (사신 고3 · 앜메 고2 · 닼로 고1 / 오브·장식 고4까지)</li>
            <li><strong>1순위 (전 구간 1위 · 무조건 전량 싹쓸이):</strong> ${resIcon('upgrade_stone.png')}<strong style="color:#fde047;">각성석(HOT!)</strong> 무조건 1순위로 싹 다 털어먹기!</li>
            <li><strong>2순위:</strong> ${resIcon('res_key_treasure1.png')}${resIcon('res_key_treasure2.png')}<strong style="color:#7dd3fc;">보물던전 1차 / 2차 소탕권(HOT!)</strong> 중 본인에게 부족한 쪽부터 우선 구매!</li>
            <li><strong>3순위 (필요에 따라 골라먹기):</strong> ${resIcon('res_key_job4.png')}<strong>종언의 탑 소탕권(4차)</strong> · ${resIcon('scroll.png')}<strong>심연장비 인챈트 재화</strong> · ${resIcon('eternity_stone.png')}<strong>영원의 돌</strong> · ${resIcon('essence.png')}<strong>심연정수</strong> · <strong>코스튬(코디)</strong> 및 소울·수호신·정령·드래곤 등 본인 스펙에 필요한 열쇠 순으로 마무리!</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_evt_weapon.png', '0순위 (고대무기 미보유 시): 대낫·오브·장식 소환권 HOT!')}
            ${fig('images/shop_guide_evt_stone.png', '1순위 (무조건 전량 구매): 각성석 100,000 HOT!')}
          </div>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_evt_treasure.png', '2순위: 보물던전 1차 · 2차 소탕권 HOT!')}
            ${fig('images/shop_guide_evt_etc.png', '3순위: 종언의 탑·인챈트·영원의돌·소울·수호신 등 알아서 필요한 것 골라먹기!')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#10b981;">
          <h3>2. 필수 ${resIcon('res_red_dia.png')}레드다이아 / 과금 패스 추천 (이계 패스 필수 승격!)</h3>
          <ul class="ency-list">
            <li><strong>필수 4종:</strong> ${resIcon('res_red_dia.png')}<strong>월간 레드 다이아 연금(1,500)</strong> · <strong>성장 멤버십(990)</strong> · <strong>영지 성장 패스(2,200)</strong> · <strong style="color:#6ee7b7;">이계 성장 패스</strong> (방치 보상으로 즉시 정찰 가능 개편으로 필수 승격!)</li>
            <li><strong>선택 과금:</strong> 여유 시 <strong>이벤트 패스(990)</strong> / <strong>아레나 패스</strong>(영구 적용, 선택 구매).</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_pension.png', '필수 ① 월간 레드 다이아 연금 (1,500 ➔ 2,200 레드다이아 + 15만 블다)')}
            ${fig('images/shop_guide_membership.png', '필수 ② 성장 멤버십 (990 · 별/달/해/유성 조각 +100%)')}
          </div>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_territory.png', '필수 ③ 영지 성장 패스 (성채 보상 4시간 감소 + 목재 쿠폰)')}
            ${fig('images/shop_guide_otherworld.png', '필수 ④ 이계 성장 패스 (정찰 2시간 감소 + 방치 보상으로 즉시 정찰 가능!)')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>3. 마일리지 · 고대 주화 · 드래곤 릴레이 · 심연 교환소</h3>
          <ul class="ency-list">
            <li><strong>마일리지 교환소:</strong> 패시브는 랜덤 소환권까지 구매 OK, <strong>스킬 · 영웅 · 정령은 무조건 [선택 소환권(신화)]만 구매!</strong></li>
            <li><strong>고대 문양 - 고대 주화 교환소:</strong> ${resIcon('res_abyss_flame.png')}<strong style="color:#fde047;">심연불꽃 방치 보상 쿠폰(2시간) 필수!</strong> 필요 시 전설/신화 룬 촉매제, 여유 시 골드·경험치 2시간 쿠폰도 가능.</li>
            <li><strong>드래곤 릴레이 상점:</strong> <strong>장비</strong>(고대1 미만 뉴비, 마지막 390 레드다이아 제외) · ${resIcon('res_key_treasure1.png')}<strong>보물1</strong> · ${resIcon('res_key_treasure2.png')}<strong>보물2</strong> 탭이 가성비 최고!</li>
            <li><strong>심연 교환소:</strong> <strong>정령 선택 소환권(신화)</strong> · <strong>영웅 선택 소환권(신화)</strong> · <strong>심연 카드</strong> 우선 구매! (시즌 주화 13만 미만이면 심연 카드 2~3개 먼저 챙긴 뒤 선택권 구매)</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_mileage.png', '마일리지: 스킬·영웅·정령은 무조건 [신화 선택 소환권]만 구매!')}
            ${fig('images/shop_guide_coin.png', '고대 주화 교환소: 심연불꽃 2시간 쿠폰 필수★ / 필요시 촉매제·골드·경험치')}
          </div>
          <div class="ency-fig-grid-2">
            ${fig('images/shop_guide_dragon.png', '드래곤 릴레이 상점: 장비★ · 보물1★ · 보물2★ 최우선 효율!')}
            ${fig('images/shop_guide_abyss.png', '심연 교환소: 심연 카드★ · 정령/영웅 신화 선택 소환권★ 우선!')}
          </div>
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 공략 &amp; 도우미 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_treasure_usage')">보물던전 1·2차 재화 사용처 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="openAwakeningHelperFromHub()">각성석 우선순위 &amp; 고패 도우미 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="openGrowthResourceCalculator('job4')">4차 종언의 탑 재화 계산기 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_abyss_enchant') return {
      title: '심연장비 인챈트 핵심 공략 (주차 · 15% 리세 · UR 진실)',
      credit: '작성: 29서버 겨울눈사람',
      subtitle: '프리셋 투트랙 운영부터 과금/무과금별 15% 초기화 컷, 6부위 균등 주차 순서까지 한눈에 정리했습니다.',
      accent: '#3b82f6',
      html: `
        <div class="ency-block" style="border-left-color:#34d399;">
          <h3>1. 프리셋 투트랙 운영 &amp; 절대 금지 사항</h3>
          <ul class="ency-list">
            <li><strong>프리셋 1 (임시 장착용):</strong> 회귀 스크롤(흰색) 없이 <strong>70% 스크롤</strong>로 6부위부터 둘둘 감아 B~A등급 6부위 곱연산을 먼저 챙기세요.</li>
            <li><strong>프리셋 2 (종결 본작):</strong> 프리셋 1을 낀 채로 <strong>15% 스크롤(+5점)</strong>만 작업해 35점 만점을 노립니다.</li>
            <li><strong>주의 1:</strong> 흰색(회귀)은 던전 전 구간 1% 고정 드롭이므로 70%·40%에 절대 사용 금지!</li>
            <li><strong>주의 2:</strong> 초기화 시 증폭까지 함께 날아가므로 반드시 <strong>7칸 강화를 끝낸 뒤 마지막에 증폭</strong>을 돌리세요.</li>
          </ul>
        </div>
        <div class="ency-block" style="border-left-color:#fde047;">
          <h3>2. 15% 7칸 연타 이후 초기화 vs 흰 스크롤 기준</h3>
          <ul class="ency-list">
            <li><strong>과금 유저 (조각 여유 O):</strong> 한 번에 15%를 7칸 다다다닥 눌러 <strong>2~3개 이상</strong> 성공했을 때만 흰 스크롤 투입 (미만 시 초기화).</li>
            <li><strong>무·소과금 유저 (조각 부족):</strong> 15%는 1회 1만 조각(7칸 7만 조각)으로 조각 자체도 부족하므로, <strong>1~2개</strong>가 떴다면 보유 조각과 흰 스크롤 개수를 보고 <strong>선택적으로 초기화할지 흰 스크롤로 올릴지</strong> 결정하세요.</li>
          </ul>
        </div>
        <div class="ency-block" style="border-left-color:#f43f5e;">
          <h3>3. 6부위 균등 주차 순서 (+70% 함정 주의)</h3>
          <ul class="ency-list">
            <li>1부위 UR 몰빵보다 6부위 곱연산 균등 육성이 수만 배 강합니다!</li>
            <li><strong>정석 로드맵:</strong> 6부위 B~A ➔ <strong>6부위 SSS(55점, 증폭+60%)</strong> ➔ <strong>6부위 SR(60점, 증폭+80%)</strong> ➔ <strong>6부위 SSR(65점, 증폭+90%)</strong> ➔ <strong>6부위 UR(70점, 증폭+100%)</strong>.</li>
            <li><strong>+70% 함정:</strong> 35 × 1.7 = 59.5점으로 SR(60점)에 0.5점 모자라 SSS에 머뭅니다!</li>
          </ul>
        </div>
        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">관련 계산기 &amp; 공략 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn is-calc" onclick="switchMainMode('calcs'); openDeepCalculator('tab-enchant');">심연장비 인챈트 계산기 &amp; 미니게임 체험 ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_abyss_equip')">심연 장비 23강 우선 &amp; 심연 장식 공략 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_treasure_usage') return {
      title: '보물던전 1 · 2 · 3차 재화 사용처 총정리',
      credit: '최신 심화 메타 가이드',
      subtitle: '열쇠를 어디에 쓰느냐에 따라 성장 속도가 크게 갈립니다. 보물던전 1차·2차의 단계별 완벽 투자 순서입니다.',
      accent: '#facc15',
      html: `
        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>1. ${resIcon('res_key_treasure1.png','보던1')}보물던전 1차 사용처 (1차 Lv.80 ➔ 속성 Lv.100~120 ➔ 1차 Lv.90 / 블다)</h3>
          <ul class="ency-list">
            <li><strong style="color:#7dd3fc;">[1단계 · 1차 Lv.80까지]</strong> 무조건 ${resIcon('res_ess_job1.png')}<strong>시련의 정수(1차 전직 재화)</strong>에 올인해서 1차 80레벨(5슬롯 + 버프 특성)을 최우선 달성합니다.</li>
            <li><strong style="color:#6ee7b7;">[2단계 · 속성 Lv.100~120까지]</strong> 1차 Lv.80 달성 후에는 ${resIcon('res_elem_stone.png')}<strong>속성석(속성 강화 재화)</strong>으로 바꿔먹으며 속성 레벨 <strong>100 ~ 120</strong>을 찍습니다.</li>
            <li><strong style="color:#fde047;">[3단계 · 이후 선택]</strong> 속성 돌파작을 다 끝낸 이후에는 ${resIcon('res_ess_job1.png')}<strong>1차 Lv.90</strong>까지 올리거나, ${resIcon('res_blue_dia.png')}<strong>블루 다이아</strong>는 <strong>과금러 한정(연마·픽업 급전용)</strong>으로만 제한적 추천합니다.</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/dungeon_guide_t1.png', '보물 던전 1 입장 화면')}
            ${fig('images/dungeon_guide_t1_select.png', '보물 던전 1 소탕 보상 선택: 시련의 정수 ➔ 속성석 ➔ (이후 90렙/블다)')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#c084fc;">
          <h3>2. ${resIcon('res_key_treasure2.png','보던2')}보물던전 2차 사용처 (2차 Lv.90 ➔ 수호신 올 6돌·잠재 10단위 ➔ 정령 ➔ 드래곤 문양)</h3>
          <ul class="ency-list">
            <li><strong style="color:#d8b4fe;">[1단계 · 2차 Lv.90까지]</strong> 초반에는 ${resIcon('res_ess_job2.png')}<strong>극한의 정수(2차 전직)</strong>로 Lv.90을 먼저 찍습니다. (Lv.90 ➔ Lv.110 구간은 2차 전직 탑 소탕권만으로도 충분히 달성 가능하므로 보던2 열쇠를 아낍니다!)</li>
            <li><strong style="color:#6ee7b7;">[2단계 · 수호신 재화 — 올 6돌 &amp; 잠재 10단위 균등 우선!]</strong> 2차 Lv.90 이후에는 ${resIcon('res_guardian_token.png')}<strong>수호신의 증표</strong>로 바꿔먹습니다.
              <br>• <strong>기본 우선순위:</strong> 내 메인 수호신 10돌 이후에는 도감 100%작을 미리 달리지 말고, <strong>전체 수호신 올 6돌 해금 + 잠재능력 10단위씩(10➔20➔30...) 균등 투자</strong>를 최우선으로 진행하세요!
              <br>• <strong>고대 도감 코어 획득 시 전환:</strong> 소울커넥트에서 <strong>[고대 코어3: 수호신 도감]</strong>이 나왔을 때 그 시점에 맞춰 <strong>수호신 5종 도감 100%작 (3종 최소 효율 ➔ 5종 MAX)</strong>을 집중 완성합니다. (상세 로드맵은 아래 수호신 공략 참고)
            </li>
            <li><strong style="color:#7dd3fc;">[3단계 · 정령 속성 시너지작]</strong> 수호신 기반 작업 이후에는 필요할 때 ${resIcon('res_spirit_stone.png')}<strong>정령석</strong>으로 바꿔먹고 <strong>정령 속성작</strong>을 맞춥니다! (4차 정령 리더는 <strong>속성 시너지 400점+</strong>, 제피라·라바나·모르나류는 <strong>300점+</strong> 필수!)</li>
            <li><strong style="color:#fda4af;">[4단계 · 엔드 스펙 마무리: 드래곤 문양]</strong> 위 항목들이 모두 끝난 엔드 스펙 구간에서 ${resIcon('res_dragon_glyph.png')}<strong>드래곤 문양 조각</strong>에 투자합니다. (투자 재화 대비 딜 상승폭이 크지 않으므로 엔드 스펙 마무리용으로 권장)</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/dungeon_guide_t2.png', '보물 던전 2 입장 화면')}
            ${fig('images/dungeon_guide_t2_select.png', '보물 던전 2 소탕 보상 선택: 극한의 정수(90) ➔ 수호신 ➔ 정령석 ➔ 드래곤 문양')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#f43f5e;">
          <h3>3. 보물던전 3차 사용처 (3차 Lv.40 ➔ 소울 적정선[36단+!] &amp; 열쇠 존버 ➔ 5고패 각성 ➔ 3차 Lv.55)</h3>
          <div class="ency-callout warn" style="margin-top:4px;">
            <strong>[보물던전 3 핵심 효율 컷!]</strong> <strong>소울 소탕권</strong>은 <code>1~35단계</code>에서 소탕당 <strong>2개</strong>, <strong style="color:#fde047;">36~89단계에서 3개</strong>씩 줍니다! 반드시 <strong>36단계 이상 달성 후</strong> 소울 소탕권에 투자하세요!<br>
            ※ ${resIcon('res_dragon_glyph.png')}<strong>드래곤 문양 조각</strong>은 보물던전 2에서 수급 가능하므로 <strong>보물던전 3에서는 선택하지 마세요!</strong>
          </div>
          <ul class="ency-list">
            <li><strong>보물던전 3 핵심 구성품:</strong> 절망의 정수 · 소울 소탕권 · ${resIcon('ancient_stone.png')}고대의 돌 · 드래곤의 영혼 · 몬스터 정수 <small style="color:#94a3b8;">(드래곤 문양 조각 제외)</small></li>
            <li><strong style="color:#fda4af;">[1단계 · 3차 Lv.40까지]</strong> 우선 <strong>절망의 정수</strong>를 선택해 3차 전직 Lv.40까지 빠르게 올립니다.</li>
            <li><strong style="color:#7dd3fc;">[2단계 · 유효 소울 확보 후 열쇠 존버]</strong> 3차 Lv.40 이후 36단계 이상에서 <strong>소울 소탕권(3개/회)</strong>에 투자합니다. 단, 6슬롯 완전 종결은 확률(운) 비중이 너무 커서 전부 올인하지 말고 <strong>유효 신화 · 유효 고대 코어가 어느 정도 모였다면 보던3 열쇠를 존버</strong>하는 것이 정석입니다.</li>
            <li><strong style="color:#c084fc;">[3단계 · 스킬·영웅 각성작 완료 + 5고패 제작 후]</strong> 5고대 패시브까지 갖춰졌다면 존버해 둔 열쇠를 ${resIcon('ancient_stone.png')}<strong>고대의 돌</strong>에 투자해 <strong>5고패 올 1각 ➔ 올 2각</strong>을 최우선으로 올린 뒤, 아래 심화 비교표에 따라 <strong>고패 올 3각 / 3차 Lv.55</strong>를 진행합니다.</li>
            <li><strong style="color:#fde047;">[필요 시 선택]</strong> <strong>드래곤의 영혼</strong>(승급 컷·마법석 [용기사] 조건 직전 부족분 보충)과 <strong>몬스터 정수</strong>(카드 필요 시)는 본인 상황에 맞춰 필요할 때만 유동적으로 선택하세요.</li>
          </ul>
        </div>

        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>4. [심화] 보물던전 3 엔드 효율 비교 (5고패 각성 vs 3차 전직 Lv.55)</h3>
          <div class="ency-callout tip" style="margin-top:4px;">
            <strong>[핵심 요약]</strong> 유효 신화·고대 소울 확보 후 열쇠를 존버해 두었다가, <strong>스킬·영웅 각성작 완료 + 5고대 패시브 제작</strong>이 끝난 시점에는 3차 Lv.55를 바로 달리기보다 <strong>5고패 올 1각 ➔ 올 2각</strong>을 먼저 끝내는 것이 열쇠 대비 효율이 압도적으로 높습니다. 아래 입력칸에 본인 보물던전 3 보상량을 넣으면 즉시 비교됩니다.
          </div>

          <div class="grid-3" style="gap:8px; background:#0b1120; border:1px solid #334155; border-radius:10px; padding:10px 12px; margin-bottom:12px;">
            <div>
              <label style="font-size:11.5px; color:#fda4af;">보던3 1회당 절망의 정수</label>
              <input type="number" id="t3sim_j3_rew" value="8900" min="1" step="100" oninput="updateTreasure3EffSim()" style="padding:6px 8px; font-size:13px; font-weight:800; color:#fde047;">
            </div>
            <div>
              <label style="font-size:11.5px; color:#67e8f9;">보던3 1회당 고대의 돌</label>
              <input type="number" id="t3sim_ap_rew" value="1919" min="1" step="50" oninput="updateTreasure3EffSim()" style="padding:6px 8px; font-size:13px; font-weight:800; color:#67e8f9;">
            </div>
            <div>
              <label style="font-size:11.5px; color:#cbd5e1;">현재 3차 전직 레벨 (40~54)</label>
              <input type="number" id="t3sim_cur_j3" value="50" min="40" max="54" oninput="updateTreasure3EffSim()" style="padding:6px 8px; font-size:13px; font-weight:800; color:#ffffff;">
            </div>
          </div>

          <div id="t3_eff_sim_table_wrap" style="margin-bottom:12px;"></div>
          <div id="t3_eff_sim_verdict" class="ency-callout gold" style="margin-bottom:0;"></div>
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">연계 심화 공략 &amp; 계산기 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_guardian')">수호신 도감작·잠재 최적화 공략 ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_dragon_glyph')">드래곤 문양 확률·리세 공략 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="switchMainMode('guides'); openCategoryGuideDirect('spirit');">정령 5단계 시너지 가이드 ➔</button>
            <button type="button" class="ency-jump-btn is-calc" onclick="openGrowthResourceCalculator('job2')">1~4차·수호신 재화 계산기 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_guardian') return {
      title: '수호신 돌파 · 도감작(3/6/9/10) · 잠재능력 완벽 공략',
      credit: '붉양님 데이터 + 도감·잠재 최적화 반영',
      subtitle: '직업별 최종 수호신 10돌·120렙 딜 비교표와 고대 코어3 도감작·잠재능력 10단위 균등 투자 정석입니다.',
      accent: '#10b981',
      html: `
        <div class="ency-block" style="border-left-color:#10b981;">
          <h3>1. ${resIcon('res_guardian_token.png')}수호신 올 6돌·잠재 10단위 균등 &amp; ${resIcon('res_guardian_pot.png')}고대 도감 코어(5종 100%) 투자 순서</h3>
          <div class="ency-callout gold" style="margin-top:4px;">
            <strong>[핵심 원칙] 올 6돌 + 잠재 10단위 균등이 최우선 ➔ 고대 도감 코어 획득 시 5종 100% 전환!</strong><br>
            소울커넥트 <strong>[고대 코어3: 수호신 도감]</strong>이 없는 상태에서 5종 10돌에 증표를 먼저 묶어두기보다, <strong>전원 올 6돌 해금 후 잠재능력을 10단위씩 골고루 올리는 것</strong>이 훨씬 효율적입니다. 추후 <strong>고대 도감 코어를 얻었을 때</strong> 5종 도감 100%(3종 16P ➔ 5종 20P MAX)로 전환하세요!
          </div>
          <ul class="ency-list">
            <li><strong style="color:#fde047;">[1단계] 내 직업 메인 수호신 10돌파 최우선:</strong> 10돌파 시 <strong>전투 시작 즉시 변신 + 영구 지속</strong>이 열립니다. (3차 공용: 아우렐 / 3차 전용: 카르미나·루시엘·아자엘 / 4차 전용: 녹티엘·세라핀·카밀라 / 4차 공용: 연나래)</li>
            <li><strong style="color:#6ee7b7;">[2단계 · 최우선] 전체 수호신 올 3돌 ➔ 올 6돌 해금 &amp; ${resIcon('res_guardian_pot.png')}잠재 10단위씩 균등 투자:</strong> 남은 모든 수호신을 먼저 <strong>올 6돌</strong>까지 올려 잠재능력 보유효과를 전부 연 뒤, 전원 잠재능력을 <strong>10단위씩(10➔20➔30...)</strong> 골고루 올립니다.</li>
            <li><strong style="color:#7dd3fc;">[3단계 · 코어 획득 시] [고대 코어3: 수호신 도감] 나오면 5종 도감 100% 완성:</strong> 고대 도감 코어를 획득한 시점부터 메인 포함 <strong>5종을 골라 10돌·Lv.100·잠재 100</strong>으로 집중 마감해 <strong>도감 100% 3종(최소 효율) ➔ 5종(MAX)</strong>을 채웁니다.</li>
            <li><strong style="color:#c084fc;">[4단계] 나머지 6돌 수호신 전원 ${resIcon('res_guardian_pot.png')}잠재능력 100 마스터 (10단위 균등!):</strong> 도감 5종 완료 후 남은 6돌 수호신들의 잠재능력을 <strong>10단위씩 골고루 전부 100</strong>까지 맞춥니다.</li>
            <li><strong style="color:#fda4af;">[5단계] 마지막으로 나머지 수호신 전원 10돌파(풀돌):</strong> 잠재 100 완료 후 ${resIcon('res_guardian_token.png')}증표로 남은 수호신들을 10돌파(풀돌)하는 것이 드는 재화 대비 효율이 제일 좋습니다!</li>
          </ul>
          <div class="ency-fig-grid-2">
            ${fig('images/guardian_guide_karmina.png', '수호신 올 6돌파 달성 시 전원 잠재능력(보유효과) 해금!')}
            ${fig('images/guardian_guide_pot.png', '전원 잠재 10단위씩 균등 투자 ➔ 고대 도감 코어 획득 시 5종 100%!')}
          </div>
        </div>

        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>2. 수호신별 10돌파 &amp; Lv.120 최종 피해량 비교표 (0➔10돌 총 525,500 증표)</h3>
          <div class="custom-table-container" style="margin-top:8px;">
            <table class="custom-table" style="font-size:13px;">
              <thead><tr><th>수호신</th><th>구분 / 전용</th><th>9돌파 추가</th><th>10돌파 추가</th><th>10돌+120렙 최종</th></tr></thead>
              <tbody>
                <tr><td><strong>백화린</strong></td><td>공용 (변신)</td><td>+10,000%</td><td>+45,000%</td><td><strong>61,500%</strong></td></tr>
                <tr><td><strong>적운영</strong></td><td>공용 (표식)</td><td>표식당 +40%</td><td>최대 400개</td><td>30,000% <small>(10돌 전 무한유지)</small></td></tr>
                <tr><td><strong>녹티스 / 녹티아 / 카이온</strong></td><td>사신 / 앜메 / 닼로</td><td>+30,000%</td><td>+145,000%</td><td style="color:#7dd3fc; font-weight:800;">181,500%</td></tr>
                <tr><td><strong>오멘</strong></td><td>3차 전직 공용</td><td>+90,000%</td><td>+435,000%</td><td style="color:#fde047; font-weight:900;">531,500%</td></tr>
                <tr><td><strong>카르미나 / 루시엘 / 아자엘</strong></td><td>3차 전용 (사신 / 앜메 / 닼로)</td><td>+150,000%</td><td>+1,200,000%</td><td style="color:#38bdf8; font-weight:800;">1,351,000% <small>(쿨감10%·공속/영공속50%)</small></td></tr>
                <tr><td><strong style="color:#fde047;">아우렐</strong></td><td>3차 공용 (버프 100% 즉발!)</td><td>3차버프 100%</td><td>+3,290,000%</td><td style="color:#fde047; font-weight:900;">3,295,950% (안정 종결)</td></tr>
                <tr><td><strong style="color:#f43f5e;">${shkIco('crown','is-gold')}연나래 (최종 종결)</strong></td><td>4차 공용 (공속+30% · 이속+80%)</td><td>4차25: +250만%</td><td>4차40: +300,000,000%</td><td style="color:#fde047; font-weight:900;">302,521,400% (4차전용 ×12.6배!)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="ency-callout tip" style="margin-top:12px;"><strong>정령 미라 6돌 시너지:</strong> 변신 수호신 확정으로 서포터 정령 <strong>[미라] 6돌(변신 중 모속피 +6,000% / 9돌 +10,000%)</strong> 효율이 매우 뛰어납니다!</div>
        </div>

        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">관련 계산기 &amp; 공략 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn is-calc" onclick="openGrowthResourceCalculator('guardian')">수호신 돌파·잠재·강화서 계산기 ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="switchMainMode('helpers'); openDeepCalculator('tab-connect');">소울커넥트 도우미 (코어3 도감) ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_treasure_usage')">보물던전 2차 수호신 투자 시점 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_dragon_glyph') return {
      title: '드래곤 문양 완벽 공략 (일반 vs 재료 2배 확률 · 실전 리세 정석)',
      credit: '데이터: 붉양님 · 냠냠이얌이에여님 · 풍란님',
      subtitle: '20회 시도 중 30칸(10단계) 달성 확률 비교, 문양 7종 비용표, 그리고 재화를 아끼는 실전 초기화 리세 노하우입니다.',
      accent: '#f43f5e',
      html: `
        <div class="ency-callout gold"><strong>[한눈에 보는 결론]</strong><br>• <strong>10단계(30칸) 종결 목표:</strong> 무조건 <strong style="color:#ffffff;">재료 2배 강화</strong>가 평균 <strong style="color:#6ee7b7;">17.6% 재화 절약</strong>! (일반 3.59% vs 2배 8.71% / 광명 기준 약 833만 절약)<br>• <strong>9단계(27~28칸) 임시 주차:</strong> <strong style="color:#7dd3fc;">일반 강화가 22.4% 더 저렴</strong>합니다! (처음 만들 땐 일반으로 9단계 주차 ➔ 이후 2배로 10단계 도전)</div>
        <div class="ency-block" style="border-left-color:#f43f5e;">
          <h3>1. 실전 초기화 리세마라 정석 4단계 (붉양님 + 풍란님 팁)</h3>
          <ul class="ency-list">
            <li><strong>STEP 1:</strong> 첫 번째 강화 시도 시 <strong>+2칸 또는 +3칸</strong>이 나올 때까지 초기화 반복!</li>
            <li><strong>STEP 2:</strong> +2/+3이 나온 뒤 추가로 3번 강화 진행 ➔ 도중 <strong>+2/+3이 뜨는 순간 [재료 2배]로 전환</strong>! (3번 내내 +1만 나오면 초기화)</li>
            <li><strong>STEP 3:</strong> 반절(5단계 · 15칸) 도달 시 <strong>남은 강화 횟수가 10회 미만이면 초기화</strong>, 10~11회 이상이면 <strong>재료 2배 유지 직진</strong>!</li>
            <li><strong>STEP 4:</strong> <code>남은 목표 칸 수 == 남은 강화 횟수</code>가 되면 <strong>2배 체크를 해제</strong>하고 마무리 (+1만 떠도 30칸 확정!).</li>
          </ul>
        </div>
        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>2. 문양 7종별 10단계(30칸) 평균 비용 비교표 (최소 8단계부터 곱연산 해금!)</h3>
          <div class="custom-table-container" style="margin-top:8px;">
            <table class="custom-table" style="font-size:12.5px;">
              <thead><tr><th>문양</th><th>일반 1판(20회)</th><th>2배 1판(20회)</th><th>일반 10단 평균(×27.9)</th><th>2배 10단 평균(×11.5)</th><th>2배 시 절약 재화</th></tr></thead>
              <tbody>
                <tr><td><strong>화염</strong></td><td>10,000</td><td>20,000</td><td>279,000</td><td style="color:#6ee7b7; font-weight:800;">230,000</td><td style="color:#fde047;">+49,000</td></tr>
                <tr><td><strong>대지</strong></td><td>70,000</td><td>140,000</td><td>1,953,000</td><td style="color:#6ee7b7; font-weight:800;">1,610,000</td><td style="color:#fde047;">+343,000</td></tr>
                <tr><td><strong>바람</strong></td><td>150,000</td><td>300,000</td><td>4,185,000</td><td style="color:#6ee7b7; font-weight:800;">3,450,000</td><td style="color:#fde047;">+735,000</td></tr>
                <tr><td><strong>번개</strong></td><td>500,000</td><td>1,000,000</td><td>13,950,000</td><td style="color:#6ee7b7; font-weight:800;">11,500,000</td><td style="color:#fde047;">+2,450,000</td></tr>
                <tr><td><strong>어둠</strong></td><td>1,500,000</td><td>3,000,000</td><td>41,850,000</td><td style="color:#6ee7b7; font-weight:800;">34,500,000</td><td style="color:#fde047;">+7,350,000</td></tr>
                <tr><td><strong>숲</strong></td><td>1,600,000</td><td>3,200,000</td><td>44,640,000</td><td style="color:#6ee7b7; font-weight:800;">36,800,000</td><td style="color:#fde047;">+7,840,000</td></tr>
                <tr><td><strong>광명</strong></td><td>1,700,000</td><td>3,400,000</td><td>47,430,000</td><td style="color:#6ee7b7; font-weight:800;">39,100,000</td><td style="color:#fde047; font-weight:900;">+8,330,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">관련 계산기 &amp; 공략 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn is-calc" onclick="openGrowthResourceCalculator('dragon')">드래곤 육성·승급 재화 계산기 ➔</button>
            <button type="button" class="ency-jump-btn" onclick="openEncyclopediaArticle('ency_treasure_usage')">보물던전 2차 드래곤 문양 투자 시점 ➔</button>
          </div>
        </div>`
    };

    if (key === 'ency_monster_card') return {
      title: '몬스터 카드 장착 & 시너지 완벽 공략',
      credit: '원문 데이터: 붉양님',
      subtitle: '카드 돌파 고정 규칙, 나리타 3각 & 500점 기준 3슬롯 조합, 그리고 치명 곱연산 시너지 종결 세팅입니다.',
      accent: '#c084fc',
      html: `
        <div class="ency-block" style="border-left-color:#c084fc;">
          <h3>1. 조건별 몬스터 카드 3장 장착 공식 (1돌=2돌 수치 500% 동일!)</h3>
          <ul class="ency-list">
            <li><strong>핵심 카드 풀:</strong> 직업 카드(아크메이지 <code>카엘루스</code> · 다크로드 <code>바르칸</code> · 사신 전용 카드) / 속성 카드(화염 <code>프리기온</code> · 번개 <code>라스카</code> · 어둠 <code>나크티스</code>) / 공용(<code>루파르그</code> 최종피해 500% · <code>티그론</code> 방무증폭 750% · <code>드라카르고</code> 500점당 카드공 +750%).</li>
            <li><strong>① 나리타 3각 O · 500점 미만:</strong> <code>[직업 카드] + [주속성 카드] + [루파르그]</code></li>
            <li><strong>② 나리타 3각 X · 500점 미만:</strong> <strong style="color:#fde047;">[티그론 고정]</strong> + <code>[직업 / 주속성 / 루파르그 중 2종]</code></li>
            <li><strong>③ 최종 종결 (나리타 3각 O · 500점 이상):</strong> <strong style="color:#6ee7b7;">[드라카르고 고정]</strong> + <code>[직업 / 주속성 / 루파르그 중 2종]</code></li>
          </ul>
          ${fig('images/guide_mcard_sample.png', '몬스터 카드 최종 시너지 조합 예시')}
        </div>
        <div class="ency-block" style="border-left-color:#38bdf8;">
          <h3>2. 몬스터 카드 시너지 6종 &amp; 최종 조합 (총 27포인트)</h3>
          <div class="custom-table-container" style="margin-top:8px;">
            <table class="custom-table" style="font-size:13px;">
              <thead><tr><th>시너지</th><th>효과</th><th>3셋</th><th>6셋</th><th>9셋</th><th>최종 배율</th><th>연산</th></tr></thead>
              <tbody>
                <tr><td><strong>지휘</strong></td><td>카드 공격력</td><td>1.50</td><td>1.00</td><td>2.50</td><td>5.0배</td><td>세트별 합연산</td></tr>
                <tr><td><strong>노련</strong></td><td>모든 피해량 증가</td><td>1.50</td><td>1.50</td><td>4.00</td><td>7.0배</td><td>세트별 합연산</td></tr>
                <tr><td><strong style="color:#c084fc;">공포</strong></td><td>카드 공격력 증폭</td><td>2.00</td><td>3.00</td><td>6.00</td><td style="color:#c084fc; font-weight:800;">11.0배</td><td>세트별 합연산</td></tr>
                <tr><td><strong style="color:#6ee7b7;">치명</strong></td><td>크피/슈크피/하크피</td><td>1.50</td><td>2.00</td><td>5.00</td><td style="color:#6ee7b7; font-weight:900;">15.0배</td><td style="color:#fde047; font-weight:900;">세트별 곱연산!</td></tr>
                <tr><td><strong style="color:#fb923c;">진화</strong></td><td>1/2/3차 모든피해량</td><td>2.50</td><td>3.00</td><td>10.50</td><td style="color:#fb923c; font-weight:900;">16.0배</td><td>세트별 합연산</td></tr>
              </tbody>
            </table>
          </div>
          <div class="ency-callout tip" style="margin-top:12px;">
            <strong>최종 시너지 추천:</strong><br>
            • <strong>소울커넥트 [하이퍼 크리티컬 확률] 코어 장착 시:</strong> <strong style="color:#fde047;">공포 9셋 + 진화 9셋 + 치명 9셋</strong><br>
            • <strong>하이퍼 크리티컬 확률 코어 미장착 시:</strong> <strong style="color:#7dd3fc;">노련 9셋 + 공포 9셋 + 진화 9셋 (1,232배 · 치명6+노련3 792배보다 1.56배 우위!)</strong><br>
            • <strong>시너지 변경 팁:</strong> 한 카드에 원하는 시너지가 하나라도 해금되어 있으면 중복으로 자유롭게 변경 가능합니다!
          </div>
        </div>
        <div class="ency-jump-bar">
          <strong style="font-size:13px; color:#94a3b8;">관련 도우미 바로가기</strong>
          <div class="ency-jump-btns">
            <button type="button" class="ency-jump-btn is-helper" onclick="switchMainMode('helpers'); openDeepCalculator('tab-connect');">소울커넥트 도우미 (하크확 확인) ➔</button>
            <button type="button" class="ency-jump-btn is-helper" onclick="openAwakeningHelperFromHub()">각성 우선순위 (나리타 3각 확인) ➔</button>
          </div>
        </div>`
    };

    return { title: '종합 공략', credit: '', subtitle: '', html: '' };
  }
