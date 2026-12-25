// =========================================================================
  // [SECTION 25] v.14.0.0 클라이언트 사이드 스크린샷 자동 스캐너 (서버비 0원)
  // =========================================================================
  const SS_SCANNER = {
    mode: 'skill', // 'skill' | 'hero' | 'rune' | 'core' | 'gem'
    files: [],     // [{ id, file, url }]
    opts: {
      mergeMode: true,      // true: 기존 보유에 병합 / false: 덮어쓰기
      unitAutoMode: true,   // true: 자동 위치 인식 / false: 수동 시작~끝 지정 (돌파·각성만 추출)
      useSeqOrder: true,    // 스킬·영웅 기본 정렬 시퀀스 보정
      manualStartIdx: 16,   // 수동 모드 시작 인덱스 (기본: 신화 1번)
      manualEndIdx: 49,     // 수동 모드 끝 인덱스 (기본: 마지막 신화)
      runeOwnedOnly: false, // 룬 사전 [보유 중인 룬만 표시] 체크 여부
      msScanSource: 'dict'  // 'dict': 마법석 도감(8×3 · 24칸) | 'inventory': 보유 인벤토리(4×2 · 8칸)
    },
    debugCanvases: [],
    results: null,
    ocrWorkerNum: null,
    ocrWorkerKor: null,
    unitTemplateCache: { skill: null, hero: null }
  };

  const SS_MODE_META = {
    skill: {
      title: '스킬 편성 창 스캔 (4열 × 2줄 총 8개 · 특급~신화 돌파/각성 자동 판별)',
      guide: '<strong>[편성 ▸ 스킬 ▸ ALL 탭]</strong>에서 <strong>위쪽이 잘리지 않게 상단에 맞춰 4×2(총 8개)가 온전히 보이도록</strong> 스크롤하며 촬영해 주세요. 하급·중급·상급은 자동 스킵되며, <strong>노랑(1~5돌)·파랑(6~10돌)·보라(1~3각)</strong> 별을 자동 인식합니다.'
    },
    hero: {
      title: '영웅 편성 창 스캔 (4열 × 2줄 총 8개 · 특급~신화 돌파/각성 자동 판별)',
      guide: '<strong>[편성 ▸ 영웅 ▸ ALL 탭]</strong>에서 <strong>위쪽이 잘리지 않게 상단에 맞춰 4×2(총 8개)가 온전히 보이도록</strong> 스크롤하며 촬영해 주세요. 하급·중급·상급은 자동 스킵되며 유니온·덱·룬 조건에 한 번에 반영됩니다.'
    },
    rune: {
      title: '룬 사전 스캔 (8열 · 고대/영원/불멸 · 자물쇠 자동 판별)',
      guide: '<strong>[심연장비 ▸ 룬 사전 ▸ ALL 탭]</strong>에서 <strong>위쪽 줄이 잘리지 않게 상단에 딱 맞춰</strong> 고대·영원·불멸 구간을 촬영해 주세요. 신화 이하 등급은 자동 SKIP 되며, <strong>자물쇠+밝기</strong>로 보유 여부를 판별합니다.'
    },
    core: {
      title: '코어 도감 스캔 (7열 · 상급~고대 5등급 · 무OCR 분석)',
      guide: '<strong>[소울커넥트 ▸ 코어 도감]</strong>에서 <strong>위쪽 줄이 잘리지 않게 상단에 딱 맞춰</strong> 스크롤하며 촬영해 주세요. 5등급 테두리 + 6색 구체로 즉시 식별하며, 2개 중복 보유 코어는 검수 화면에서 [+중복]을 눌러주세요.'
    },
    gem: {
      title: '소울커넥트 보유 보석 스캔 (2열 × 4줄 총 8개 · 숫자 고정밀 OCR)',
      guide: '<strong>[소울커넥트 ▸ 커넥트 ▸ 보석 탭]</strong>에서 <strong>위쪽이 잘리지 않게 상단에 맞춰 2×4(총 8개)가 보이도록</strong> 촬영해 주세요. 하급·중급은 자동 스킵되며, 동일 스펙 고대 보석 누락 방지를 위해 <strong>반드시 이전 스샷과 같은 보석이 겹치지 않게</strong> 촬영해 주세요! (불가피하게 겹친 보석은 검수 화면에서 ✕ 삭제)'
    },
    magicstone: {
      title: '마법석 보유 인벤토리 스캔 (4열 보유창 추천 · 8열 사전도 자동 감지)',
      guide: '<strong>[심연 장비 ▸ 마법석 ▸ ALL 탭]</strong>의 우측 4열 보유 리스트를 <strong>위쪽이 잘리지 않게</strong> 스크롤하며 촬영해 올려주세요. 등급·부위·이름을 자동 인식해 <strong>종류별 최고 등급</strong>만 깔끔하게 반영합니다.'
    }
  };

  // 인게임 ALL 탭 전체 순서(하급~신화) — 시퀀스 앵커 매칭용
  const SS_FULL_UNIT_SEQ = {
    skill: [
      { grade:'normal', attr:'⚡', name:'전류폭발' }, { grade:'normal', attr:'⚡', name:'천둥의 심판' },
      { grade:'middle', attr:'🔥', name:'화염참격' }, { grade:'middle', attr:'🔥', name:'불 회오리' },
      { grade:'advanced', attr:'⚡', name:'번개 회오리' }, { grade:'advanced', attr:'🌑', name:'어둠의 참격' }
    ],
    hero: [
      { grade:'normal', attr:'🔥', name:'카이' }, { grade:'normal', attr:'⚡', name:'샤모스' },
      { grade:'middle', attr:'🔥', name:'루시' }, { grade:'middle', attr:'⚡', name:'크리스' },
      { grade:'advanced', attr:'🔥', name:'칸나' }, { grade:'advanced', attr:'🌑', name:'단테' }
    ]
  };

  function getScannerFullUnitCatalog(type) {
    const low = SS_FULL_UNIT_SEQ[type].map((x, i) => ({ uid:`low_${type}_${i}`, cleanName:x.name, grade:x.grade, attr:x.attr, isLow:true, img:'' }));
    const allHi = getUnionCatalog(type).map(u => ({ ...u, cleanName: ssGetCleanUnitName(u.name), isLow:false }));
    // 인게임 편성창 실제 순서: 특급 -> 전설 -> 신화 (정순!)
    const hiOrdered = [
      ...allHi.filter(u => u.grade === 'unique'),
      ...allHi.filter(u => u.grade === 'legend'),
      ...allHi.filter(u => u.grade === 'mythic')
    ];
    return [...low, ...hiOrdered];
  }

  function openScreenshotScanner(mode = 'skill') {
    SS_SCANNER.mode = ['skill', 'hero', 'rune', 'core', 'gem', 'magicstone'].includes(mode) ? mode : 'skill';
    resetScannerToStep1(false);
    renderScannerModeHeader();
    document.getElementById('ss_scanner_modal_overlay').style.display = 'flex';
  }

  function closeScreenshotScanner() {
    document.getElementById('ss_scanner_modal_overlay').style.display = 'none';
  }

  function switchScannerMode(mode) {
    if (SS_SCANNER.mode === mode) return;
    SS_SCANNER.mode = mode;
    resetScannerToStep1(true);
    renderScannerModeHeader();
  }

  function toggleScannerOpt(key) {
    SS_SCANNER.opts[key] = !SS_SCANNER.opts[key];
    renderScannerModeHeader();
  }

  function onScannerManualRangeChange(which, val) {
    const idx = Math.max(0, parseInt(val, 10) || 0);
    if (which === 'start') {
      SS_SCANNER.opts.manualStartIdx = idx;
      if (SS_SCANNER.opts.manualEndIdx < idx) SS_SCANNER.opts.manualEndIdx = idx;
    } else {
      SS_SCANNER.opts.manualEndIdx = idx;
      if (SS_SCANNER.opts.manualStartIdx > idx) SS_SCANNER.opts.manualStartIdx = idx;
    }
    renderScannerModeHeader();
  }

  // ==================== 5종 스캔 모드별 촬영 예시 이미지 (png / jpg / jpeg 자동 감지) ====================
  const SS_EXAMPLE_IMG_META = {
    skill: { base: 'ss_example_skill', label: '스킬 편성 촬영 예시', cap: '위쪽이 잘리지 않게 상단에 맞춰 4×2(총 8개)가 온전히 뜨게 촬영해 주세요.' },
    hero:  { base: 'ss_example_hero',  label: '영웅 편성 촬영 예시', cap: '위쪽이 잘리지 않게 상단에 맞춰 4×2(총 8개)가 온전히 뜨게 촬영해 주세요.' },
    rune:  { base: 'ss_example_rune',  label: '룬 사전 촬영 예시',   cap: '위쪽이 잘리지 않게 상단 1줄에 딱 맞춰 촬영해 주세요. (신화 이하 자동 제외)' },
    core:  { base: 'ss_example_core',  label: '코어 도감 촬영 예시', cap: '위쪽이 잘리지 않게 상단 1줄에 딱 맞춰 스크롤하며 촬영해 주세요.' },
    gem:             { base: 'ss_example_gem',        label: '보유 보석 촬영 예시',       cap: '위쪽이 잘리지 않게 2×4(총 8개)가 이전 스샷과 겹치지 않도록 촬영해 주세요.' },
    magicstone:      { base: 'ss_example_magicstone', label: '마법석 인벤토리 촬영 예시', cap: '[심연 장비 ▸ 마법석 ▸ ALL 탭] 우측 4×2(8칸) 보유 리스트를 스크롤하며 촬영해 주세요.' },
    magicstone_dict: { base: 'ss_ex_ms_dict',         label: '마법석 도감(사전) 촬영 예시', cap: '[심연 장비 ▸ 마법석 사전 ▸ ALL 탭] 8열×3줄(24칸)이 위쪽 잘림 없이 보이게 촬영해 주세요.' }
  };

  function setMsScanSource(src) {
    SS_SCANNER.opts.msScanSource = (src === 'inventory') ? 'inventory' : 'dict';
    renderScannerModeHeader();
    if (typeof renderMsModalContent === 'function' && document.getElementById('rune_step3_panel_ms')) {
      renderMsModalContent();
    }
    if (typeof injectInlineScannerExamples === 'function') injectInlineScannerExamples();
  }

  function getActiveExampleKey(mode) {
    if (mode === 'magicstone' && SS_SCANNER.opts.msScanSource === 'dict') return 'magicstone_dict';
    return mode;
  }

  let _ssReturnToScannerAfterHelp = false;

  function handleSsExampleImgError(img, hideTargetSelector = '') {
    const base = img.dataset.base || '';
    const exts = ['png', 'jpg', 'jpeg', 'PNG', 'JPG', 'JPEG'];
    const nextIdx = parseInt(img.dataset.tryIdx || '1', 10);
    if (base && nextIdx < exts.length) {
      img.dataset.tryIdx = String(nextIdx + 1);
      img.src = `images/${base}.${exts[nextIdx]}`;
    } else {
      img.onerror = null;
      const target = hideTargetSelector ? img.closest(hideTargetSelector) : img.parentElement;
      if (target) target.style.display = 'none';
      else img.style.display = 'none';
    }
  }

  function buildSsExampleCardHtml(mode, isLarge = false) {
    const meta = SS_EXAMPLE_IMG_META[getActiveExampleKey(mode)];
    if (!meta) return '';
    if (isLarge) {
      return `<div class="ss-example-large-wrap" style="background:#090e1a; border:1.5px solid #38bdf8; border-radius:11px; padding:10px; margin-bottom:12px; text-align:center;">
        <div style="font-size:11.5px; font-weight:900; color:#7dd3fc; margin-bottom:7px;">${meta.label} (클릭 시 크게 보기)</div>
        <img src="images/${meta.base}.png" data-base="${meta.base}" data-try-idx="1" alt="${meta.label}"
             onclick="openSsExampleLightbox(this.src, '${meta.label}')"
             onerror="handleSsExampleImgError(this, '.ss-example-large-wrap')"
             style="max-width:100%; max-height:220px; border-radius:8px; object-fit:contain; display:block; margin:0 auto; cursor:zoom-in; border:1px solid #334155;">
        <div style="font-size:11px; color:#94a3b8; margin-top:6px;">${meta.cap}</div>
      </div>`;
    }
    return `<div class="ss-example-card" onclick="const im=this.querySelector('img'); if(im) openSsExampleLightbox(im.src, '${meta.label}');">
      <img src="images/${meta.base}.png" data-base="${meta.base}" data-try-idx="1" alt="${meta.label}"
           class="ss-example-thumb" onerror="handleSsExampleImgError(this, '.ss-example-card')">
      <div style="flex:1; min-width:0; line-height:1.4;">
        <div style="font-size:11.5px; font-weight:900; color:#7dd3fc;">${meta.label} <span style="font-size:10.5px; color:#fde047;">(클릭하여 확대)</span></div>
        <div style="font-size:11px; color:#94a3b8; margin-top:2px;">${meta.cap}</div>
      </div>
    </div>`;
  }

  function openSsExampleLightbox(imgSrc, titleText) {
    let lb = document.getElementById('ss_example_lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'ss_example_lightbox';
      lb.className = 'help-modal-overlay';
      lb.style.zIndex = '10045';
      lb.onclick = () => { lb.style.display = 'none'; };
      document.body.appendChild(lb);
    }
    lb.innerHTML = `<div class="help-modal-box is-howto-glow" style="max-width:92vw; width:auto; max-height:90vh; padding:14px; text-align:center;" onclick="event.stopPropagation()">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:10px;">
        <strong style="font-size:14px; color:#7dd3fc;">${titleText || '스크린샷 촬영 예시'}</strong>
        <button type="button" class="help-modal-close" onclick="document.getElementById('ss_example_lightbox').style.display='none'">✕</button>
      </div>
      <img src="${imgSrc}" alt="${titleText}" style="max-width:86vw; max-height:74vh; border-radius:9px; object-fit:contain; display:block; margin:0 auto; border:1px solid #475569;">
    </div>`;
    lb.style.display = 'flex';
  }

  // 도우미 인라인 스캔 바(룬 · 코어 · 유니온 · 덱 · 보석)에 예시 썸네일 & 글로우 [상세 사용법] 자동 주입
  function injectInlineScannerExamples() {
    const map = [
      { boxId: 'ss_inline_box_rune',  modeFn: () => 'rune' },
      { boxId: 'ss_inline_box_ms',    modeFn: () => 'magicstone' },
      { boxId: 'ss_inline_box_gem',   modeFn: () => 'gem' },
      { boxId: 'ss_inline_box_union', modeFn: () => (currentUnionType || 'skill') },
      { boxId: 'ss_inline_box_deck',  modeFn: () => (deckHelperPref?.quickTab || 'skill') }
    ];
    map.forEach(({ boxId, modeFn }) => {
      const box = document.getElementById(boxId);
      if (!box) return;
      const mode = modeFn();
      const meta = SS_EXAMPLE_IMG_META[getActiveExampleKey(mode)];
      if (!meta) return;
      let exRow = box.querySelector('.ss-inline-ex-row');
      if (!exRow) {
        exRow = document.createElement('div');
        exRow.className = 'ss-inline-ex-row';
        const statusEl = box.querySelector('.ss-inline-status');
        if (statusEl) box.insertBefore(exRow, statusEl);
        else box.appendChild(exRow);
      }
      exRow.innerHTML = `
        <div class="ss-inline-ex-media" style="display:flex; align-items:center; gap:9px; flex:1; min-width:180px;">
          <img src="images/${meta.base}.png" data-base="${meta.base}" data-try-idx="1" alt="${meta.label}"
               class="ss-inline-ex-thumb"
               onclick="openSsExampleLightbox(this.src, '${meta.label}')"
               onerror="handleSsExampleImgError(this, '.ss-inline-ex-media')">
          <div style="font-size:11px; color:#cbd5e1; line-height:1.35;">
            <strong style="color:#7dd3fc;">${meta.label}</strong> <span style="color:#fde047;">(터치 시 확대)</span><br>
            <span style="color:#94a3b8;">${meta.cap}</span>
          </div>
        </div>
        <button type="button" class="ss-howto-glow-btn" onclick="openScannerHowToModal('${mode}')">상세 사용법 보기</button>`;
    });
  }

  function openScannerHowToModal(mode) {
    const m = mode || SS_SCANNER.mode || 'skill';
    const isUnit = (m === 'skill' || m === 'hero');
    const tpKr = m === 'hero' ? '영웅' : '스킬';

    // 스캐너 모달이 이미 열려 있다면 잠시 숨기고, 닫을 때 스캐너로 자동 복귀!
    const scannerModal = document.getElementById('ss_scanner_modal_overlay');
    if (scannerModal && scannerModal.style.display === 'flex') {
      _ssReturnToScannerAfterHelp = true;
      scannerModal.style.display = 'none';
    } else {
      _ssReturnToScannerAfterHelp = false;
    }

    const helpOverlay = document.getElementById('help_modal_overlay');
    const helpBox = helpOverlay?.querySelector('.help-modal-box');
    if (helpBox) helpBox.classList.add('is-howto-glow');

    const titleMap = {
      skill: '[스킬 편성] 스크린샷 스캐너 상세 사용법 (BETA)',
      hero:  '[영웅 편성] 스크린샷 스캐너 상세 사용법 (BETA)',
      rune:  '[룬 사전] 스크린샷 스캐너 상세 사용법 (BETA)',
      core:  '[코어 도감] 스크린샷 스캐너 상세 사용법 (BETA)',
      gem:        '[보유 보석] 스크린샷 스캐너 상세 사용법 (BETA)',
      magicstone: '[마법석 인벤토리] 스크린샷 스캐너 상세 사용법 (BETA)'
    };
    document.getElementById('help_modal_title').innerText = titleMap[m] || '스크린샷 자동 스캐너 상세 사용법 (BETA)';

    const exampleHtml = buildSsExampleCardHtml(m, true);
    let guideHtml = '';
    if (isUnit) {
      guideHtml = `
        <div style="font-size:13px; line-height:1.68;">
          <p style="margin-bottom:8px;"><strong>1. 촬영 준비 (가장 중요)</strong></p>
          <ol>
            <li>인게임 <strong>[편성 ▸ ${tpKr} ▸ ALL 탭]</strong>을 열어 기본 정렬(하급 ➔ 특급 ➔ 전설 ➔ 신화 순) 상태로 둡니다.</li>
            <li><strong>위쪽 카드가 잘리지 않게 상단에 맞춰 4열 × 2줄 (총 8개)이 온전하게 보이도록</strong> 위에서 아래로 차례대로 촬영해 업로드하세요. (순서가 섞였다면 썸네일 하단 <strong>◀ / ▶</strong> 버튼으로 순서를 맞추세요)</li>
            <li>하급·중급·상급은 자동 제외되며, 각 카드 하단의 <strong>노란 별(1~5돌) · 파란 별(6~10돌) · 보라 별(1~3각)</strong>로 돌파·각성을 자동 판별합니다.</li>
          </ol>
          <p style="margin:10px 0 6px 0;"><strong>2. [자동 모드 ON] vs [수동 시작·끝 지정 OFF]</strong></p>
          <ul>
            <li><strong>자동 모드 ON (기본 추천):</strong> 스샷의 등급·속성·아이콘을 분석해 위치를 자동 인식합니다.</li>
            <li><strong>수동 모드 OFF:</strong> 시작 카드~끝 카드를 직접 지정하면 돌파·각성만 추출해 순서대로 1:1 매핑합니다.</li>
          </ul>
          <p style="margin:10px 0 6px 0;"><strong>3. 검수 화면 1초 보정</strong></p>
          <ul>
            <li>검수 화면 맨 위 <strong>[스샷별 #1, #2 첫 칸 맞춤]</strong>에서 1번 칸 이름만 맞추면 해당 스샷 전체 카드가 자동 정렬됩니다.</li>
          </ul>
        </div>`;
    } else if (m === 'rune') {
      guideHtml = `<div style="font-size:13px; line-height:1.68;"><ul>
        <li>인게임 <strong>[심연장비 ▸ 룬 사전 ▸ ALL 탭]</strong>에서 고대·영원·불멸 구간을 위에서 아래로 촬영해 올리세요.</li>
        <li>상단 <code>ALL</code> 탭과 우하단 <code>등급 선택</code> 박스가 함께 보이게 찍으면 8열 전체가 정확히 락온됩니다.</li>
        <li>[보유 중인 룬만 표시]를 켜고 찍으셨다면 스캐너 상단 토글을 ON으로 전환해 주세요.</li>
      </ul></div>`;
    } else if (m === 'core') {
      guideHtml = `<div style="font-size:13px; line-height:1.68;"><ul>
        <li>인게임 <strong>[소울커넥트 ▸ 코어 도감]</strong> 화면을 스크롤하며 찍어 올리세요.</li>
        <li>5등급 테두리 + 6색 구체로 OCR 없이 즉시 판별되며, 2개 중복 보유 코어는 검수 화면에서 <strong>[+중복]</strong>을 클릭해 표시하세요.</li>
      </ul></div>`;
    } else if (m === 'magicstone') {
      guideHtml = `<div style="font-size:13px; line-height:1.68;"><ul>
        <li>인게임 <strong>[심연 장비 ▸ 마법석 ▸ ALL 탭]</strong>에서 우측 <strong>4열 × 2줄 (총 8개)</strong>가 위쪽·아래쪽 이름까지 온전히 보이도록 촬영해 주세요.</li>
        <li>하단 한글 이름과 7등급 테두리·글로우 색상을 함께 분석해 <strong>종류별 최고 등급</strong>만 자동 반영합니다.</li>
      </ul></div>`;
    } else {
      guideHtml = `<div style="font-size:13px; line-height:1.68;"><ul>
        <li>인게임 <strong>[소울커넥트 ▸ 커넥트 ▸ 보석 탭]</strong>에서 <strong>위쪽이 잘리지 않게 상단에 맞춰 2열 × 4줄 (총 8칸)</strong>과 상단 흰색 <code>보석</code> 탭이 온전히 보이도록 촬영하세요.</li>
        <li>하급(갈색)·중급(초록)과 아래 5번째 잘린 줄은 자동으로 스킵됩니다.</li>
        <li>동일 옵션 고대 보석이 여러 개일 때 누락되는 것을 막기 위해 자동 겹침 제외를 적용하지 않습니다. <strong>이전 스샷과 같은 보석이 겹치지 않게 스크롤하여 촬영</strong>해 주세요. (맨 아래쪽 등 어쩔 수 없이 겹친 보석만 검수 화면에서 ✕ 삭제)</li>
      </ul></div>`;
    }

    const backBtnHtml = _ssReturnToScannerAfterHelp
      ? `<div style="margin-top:14px; padding-top:12px; border-top:1px dashed #334155;">
           <button type="button" class="ss-primary-btn" onclick="closeHelpModal()" style="padding:10px;">← 스캐너로 돌아가기</button>
         </div>`
      : '';

    document.getElementById('help_modal_body').innerHTML = exampleHtml + guideHtml + backBtnHtml;
    if (helpOverlay) helpOverlay.style.display = 'flex';
  }

  function renderScannerModeHeader() {
    document.querySelectorAll('#ss_mode_tabs_bar .ss-mode-tab').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-ssmode') === SS_SCANNER.mode);
    });
    const isUnit = (SS_SCANNER.mode === 'skill' || SS_SCANNER.mode === 'hero');
    const m = SS_MODE_META[SS_SCANNER.mode];
    const gBox = document.getElementById('ss_mode_guide_box');
    if (gBox && m) {
      gBox.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
          <div style="font-weight:900; color:#fde047;">${m.title}</div>
          <button type="button" class="ss-howto-glow-btn" onclick="openScannerHowToModal('${SS_SCANNER.mode}')">상세 사용법 보기</button>
        </div>
        <div>${m.guide}</div>
        ${buildSsExampleCardHtml(SS_SCANNER.mode, false)}`;
    }

    const optBox = document.getElementById('ss_mode_options_box');
    if (optBox) {
      const mkSw = (key, title, sub, isOn) => `
        <div class="ios-sw-row ${isOn ? 'is-on' : ''}" onclick="toggleScannerOpt('${key}')">
          <div class="ios-sw-label">${title}<small>${sub}</small></div>
          <div class="ios-sw-track"><div class="ios-sw-thumb"></div></div>
        </div>`;
      const parts = [
        mkSw('mergeMode', '기존 인벤토리에 추가 병합', SS_SCANNER.opts.mergeMode ? 'ON · 기존 기록 유지+업데이트' : 'OFF · 스캔 결과로 덮어쓰기', SS_SCANNER.opts.mergeMode)
      ];
      if (isUnit) {
        parts.push(mkSw('unitAutoMode', '위치 자동 인식 모드', SS_SCANNER.opts.unitAutoMode ? 'ON · 아이콘·순서 자동 인식' : 'OFF · 수동 시작~끝 지정 (돌파·각성만 스캔)', SS_SCANNER.opts.unitAutoMode));
      } else if (SS_SCANNER.mode === 'rune') {
        parts.push(mkSw('runeOwnedOnly', '보유 중인 룬만 표시 ON 촬영', SS_SCANNER.opts.runeOwnedOnly ? 'ON · 화면의 모든 룬을 보유로 인식' : 'OFF · 자물쇠/밝기로 자동 판별', SS_SCANNER.opts.runeOwnedOnly));
      } else if (SS_SCANNER.mode === 'magicstone') {
        const isDict = SS_SCANNER.opts.msScanSource === 'dict';
        parts.push(`
          <div style="grid-column:1/-1; display:grid; grid-template-columns:1fr 1fr; gap:6px; background:#090e1a; padding:4px; border-radius:10px; border:1px solid #334155;">
            <button type="button" class="seg-pill-btn ${isDict ? 'active' : ''}" onclick="setMsScanSource('dict')" style="padding:7px 6px; font-size:12px;">마법석 도감 스캔 (8×3 · 24칸 추천)</button>
            <button type="button" class="seg-pill-btn ${!isDict ? 'active' : ''}" onclick="setMsScanSource('inventory')" style="padding:7px 6px; font-size:12px;">마법석 인벤토리 스캔 (4×2 · 8칸)</button>
          </div>`);
      }
      optBox.innerHTML = parts.join('');
    }

    const manualBox = document.getElementById('ss_manual_range_box');
    if (manualBox) {
      if (isUnit && !SS_SCANNER.opts.unitAutoMode) {
        const fullCat = getScannerFullUnitCatalog(SS_SCANNER.mode);
        const maxIdx = fullCat.length - 1;
        if (SS_SCANNER.opts.manualEndIdx > maxIdx) SS_SCANNER.opts.manualEndIdx = maxIdx;
        if (SS_SCANNER.opts.manualStartIdx > maxIdx) SS_SCANNER.opts.manualStartIdx = Math.min(16, maxIdx);
        const sIdx = SS_SCANNER.opts.manualStartIdx;
        const eIdx = SS_SCANNER.opts.manualEndIdx;
        const optsHtml = (cur) => fullCat.map((u, i) => `<option value="${i}" ${cur === i ? 'selected' : ''}>${i % 4 === 0 ? '★ ' : ''}[${getGradeKrName(u.grade)}] ${u.cleanName}</option>`).join('');
        manualBox.style.display = 'block';
        manualBox.innerHTML = `
          <div style="background:rgba(14,165,233,0.12); border:1.5px solid #38bdf8; border-radius:11px; padding:11px 13px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
              <strong style="font-size:12.5px; color:#fde047;">수동 범위 지정 (위 ➔ 아래 순서대로 돌파·각성만 100% 매핑)</strong>
              <span class="cond-chip is-on">선택 구간: 총 ${Math.max(1, eIdx - sIdx + 1)}칸</span>
            </div>
            <div class="grid-2" style="gap:8px; margin-bottom:6px;">
              <div>
                <label style="font-size:11px; color:#7dd3fc;">시작 카드 (첫 스샷 맨 왼쪽 위)</label>
                <select onchange="onScannerManualRangeChange('start', this.value)" style="padding:7px 8px; font-size:12.5px; font-weight:800;">${optsHtml(sIdx)}</select>
              </div>
              <div>
                <label style="font-size:11px; color:#6ee7b7;">끝 카드 (마지막 스샷 맨 오른쪽 아래)</label>
                <select onchange="onScannerManualRangeChange('end', this.value)" style="padding:7px 8px; font-size:12.5px; font-weight:800;">${optsHtml(eIdx)}</select>
              </div>
            </div>
            <div style="font-size:11px; color:#cbd5e1; line-height:1.45;">
              • 여러 장을 올릴 때는 아래 썸네일 <strong>◀ / ▶</strong> 버튼으로 <strong>위에서 아래 순서(#1 ➔ #2 ➔ #3)</strong>를 꼭 맞춰주세요.<br>
              • 만약 스샷끼리 겹친 줄이 있다면 검수 화면 맨 위 <strong>[스샷별 첫 칸]</strong>에서 1클릭으로 맞출 수 있습니다.
            </div>
          </div>`;
      } else {
        manualBox.style.display = 'none';
      }
    }
  }

  function handleScannerFilesSelected(fileList) {
    if (!fileList || !fileList.length) return;
    Array.from(fileList).forEach(file => {
      if (!file.type || !file.type.startsWith('image/')) return;
      SS_SCANNER.files.push({ id: `ssf_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, file, url: URL.createObjectURL(file) });
    });
    const inp = document.getElementById('ss_file_input');
    if (inp) inp.value = '';
    renderScannerThumbs();
  }

  function removeScannerFile(fid) {
    const idx = SS_SCANNER.files.findIndex(x => x.id === fid);
    if (idx !== -1) {
      try { URL.revokeObjectURL(SS_SCANNER.files[idx].url); } catch (e) {}
      SS_SCANNER.files.splice(idx, 1);
    }
    renderScannerThumbs();
  }

  function clearScannerFiles() {
    SS_SCANNER.files.forEach(x => { try { URL.revokeObjectURL(x.url); } catch (e) {} });
    SS_SCANNER.files = [];
    renderScannerThumbs();
  }

  function moveScannerFile(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= SS_SCANNER.files.length) return;
    const tmp = SS_SCANNER.files[idx];
    SS_SCANNER.files[idx] = SS_SCANNER.files[target];
    SS_SCANNER.files[target] = tmp;
    renderScannerThumbs();
  }

  function renderScannerThumbs() {
    const wrap = document.getElementById('ss_thumbs_wrap');
    const btnStart = document.getElementById('ss_btn_start_scan');
    const btnClear = document.getElementById('ss_btn_clear_files');
    const cnt = SS_SCANNER.files.length;
    if (wrap) {
      wrap.style.display = cnt ? 'grid' : 'none';
      wrap.innerHTML = SS_SCANNER.files.map((it, i) => `
        <div class="ss-thumb-item">
          <img src="${it.url}" alt="스샷 ${i + 1}">
          <button type="button" class="ss-thumb-del" onclick="removeScannerFile('${it.id}')" title="제거">✕</button>
          <div style="position:absolute; bottom:3px; left:3px; right:3px; display:flex; align-items:center; justify-content:space-between; background:rgba(9,14,26,0.82); border-radius:6px; padding:2px 4px; font-size:10px; font-weight:900; color:#fff;">
            <button type="button" onclick="moveScannerFile(${i},-1)" ${i===0?'disabled':''} style="background:none; border:none; color:${i===0?'#475569':'#7dd3fc'}; font-weight:900; cursor:pointer; padding:0 4px;">◀</button>
            <span style="color:#fde047;">#${i + 1}</span>
            <button type="button" onclick="moveScannerFile(${i},1)" ${i===cnt-1?'disabled':''} style="background:none; border:none; color:${i===cnt-1?'#475569':'#7dd3fc'}; font-weight:900; cursor:pointer; padding:0 4px;">▶</button>
          </div>
        </div>`).join('');
    }
    if (btnClear) btnClear.style.display = cnt ? 'inline-block' : 'none';
    if (btnStart) {
      btnStart.disabled = (cnt === 0);
      btnStart.innerText = cnt ? `스캔 분석 시작 (${cnt}장 업로드됨)` : '스크린샷을 먼저 선택해 주세요';
    }
  }

  function resetScannerToStep1(clearFiles = false) {
    if (clearFiles) clearScannerFiles();
    SS_SCANNER.results = null;
    SS_SCANNER.debugCanvases = [];
    document.getElementById('ss_step1_upload').style.display = 'block';
    document.getElementById('ss_step2_progress').style.display = 'none';
    document.getElementById('ss_step3_review').style.display = 'none';
    document.getElementById('ss_debug_canvas_wrap').style.display = 'none';
    renderScannerThumbs();
  }

  function toggleScannerDebugCanvas() {
    const el = document.getElementById('ss_debug_canvas_wrap');
    if (el) el.style.display = (el.style.display === 'none') ? 'block' : 'none';
  }

  let _activeInlineStatusElId = null;

  function setScannerProgress(pct, title, detail) {
    const p = Math.max(0, Math.min(100, Math.round(pct)));
    const f = document.getElementById('ss_prog_fill'); if (f) f.style.width = p + '%';
    const tp = document.getElementById('ss_prog_pct'); if (tp) tp.innerText = p + '%';
    const tt = document.getElementById('ss_prog_title'); if (tt && title) tt.innerText = title;
    const td = document.getElementById('ss_prog_detail'); if (td && detail) td.innerText = detail;

    if (_activeInlineStatusElId) {
      const stEl = document.getElementById(_activeInlineStatusElId);
      if (stEl) {
        stEl.className = 'ss-inline-status is-scanning';
        stEl.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span>스캔 중입니다... (${title || '분석 중'})</span>
            <strong style="color:#fde047;">${p}%</strong>
          </div>
          <div class="ss-prog-bar" style="height:7px; margin:6px 0 0 0;"><div class="ss-prog-fill" style="width:${p}%;"></div></div>`;
      }
    }
  }

  // 각 도우미 인라인 업로드 바에서 파일 선택/드롭 시 즉시 스캔 -> '스캔 중입니다...' -> '완료되었습니다!'
  async function runInlineScreenshotScan(mode, fileList, statusElId) {
    if (!fileList || !fileList.length) return;
    const validFiles = Array.from(fileList).filter(f => f.type && f.type.startsWith('image/'));
    if (!validFiles.length) return;

    SS_SCANNER.mode = mode;
    clearScannerFiles();
    validFiles.forEach(file => {
      SS_SCANNER.files.push({ id: `ssf_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, file, url: URL.createObjectURL(file) });
    });

    _activeInlineStatusElId = statusElId;
    setScannerProgress(5, `${validFiles.length}장 불러오는 중`, '');

    try {
      const imgObjs = [];
      for (let i = 0; i < SS_SCANNER.files.length; i++) {
        imgObjs.push(await ssLoadImageToCanvas(SS_SCANNER.files[i].url, 2400));
      }

      let res = null;
      if (mode === 'core') res = await scanCoreImages(imgObjs);
      else if (mode === 'rune') res = await scanRuneImages(imgObjs);
      else if (mode === 'skill' || mode === 'hero') res = await scanUnitImages(imgObjs, mode);
      else if (mode === 'gem') res = await scanGemImages(imgObjs);
      else if (mode === 'magicstone') res = await scanMagicStoneImages(imgObjs);

      SS_SCANNER.results = res;
      SS_SCANNER.debugCanvases = res?.debugCanvases || [];
      _activeInlineStatusElId = null;

      const cnt = res?.items?.length || 0;
      const ownedCnt = (mode === 'rune' || mode === 'core') ? res.items.filter(x => x.owned).length : cnt;
      const stEl = document.getElementById(statusElId);
      if (stEl) {
        stEl.className = 'ss-inline-status is-done';
        stEl.innerHTML = `
          <span>스캔이 완료되었습니다! (인식 ${ownedCnt}건${(mode === 'rune' || mode === 'core') ? ` / 전체 ${cnt}칸` : ''})</span>
          <button type="button" class="ss-open-mini-btn" onclick="openScannerReviewDirect()" style="padding:5px 11px;">검수 및 적용하기 ➔</button>`;
      }
      showGlobalCopyToast('스캔이 완료되었습니다!', `총 ${ownedCnt}건 인식됨 · 검수 화면에서 확인 후 일괄 반영하세요.`);
      openScannerReviewDirect();
    } catch (err) {
      _activeInlineStatusElId = null;
      const stEl = document.getElementById(statusElId);
      if (stEl) {
        stEl.className = 'ss-inline-status';
        stEl.style.display = 'block';
        stEl.style.borderColor = '#ef4444';
        stEl.style.color = '#fca5a5';
        stEl.innerText = '스캔 중 오류가 발생했습니다: ' + (err?.message || err);
      }
    }
  }

  function openScannerReviewDirect() {
    renderScannerModeHeader();
    document.getElementById('ss_step1_upload').style.display = 'none';
    document.getElementById('ss_step2_progress').style.display = 'none';
    document.getElementById('ss_step3_review').style.display = 'block';
    document.getElementById('ss_scanner_modal_overlay').style.display = 'flex';
    renderScannerReviewStep();
  }

  // Ctrl+V 클립보드 이미지 붙여넣기 지원 (모달 열려 있을 때)
  document.addEventListener('paste', (e) => {
    const modal = document.getElementById('ss_scanner_modal_overlay');
    if (!modal || modal.style.display !== 'flex') return;
    const items = e.clipboardData?.items;
    if (!items) return;
    const imgs = [];
    for (const it of items) {
      if (it.type && it.type.startsWith('image/')) {
        const f = it.getAsFile();
        if (f) imgs.push(f);
      }
    }
    if (imgs.length) handleScannerFilesSelected(imgs);
  });

  // ==================== 공통 영상처리 (RGB->HSV, 자동 배경 학습, 주기적 격자 검출) ====================
  function ssRgbToHsv(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn), d = max - min;
    let h = 0;
    if (d > 1e-6) {
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
      else if (max === gn) h = ((bn - rn) / d + 2) * 60;
      else h = ((rn - gn) / d + 4) * 60;
    }
    return { h, s: max === 0 ? 0 : d / max, v: max };
  }

  // 아이폰(19.5:9)·갤럭시·아이패드(4:3) 좌우/상하 검은 레터박스 자동 제거
  function ssTrimLetterbox(imgObj) {
    const { data, w, h } = imgObj;
    const isDarkCol = (x) => {
      let dark = 0, tot = 0;
      const step = Math.max(2, Math.floor(h / 90));
      for (let y = 0; y < h; y += step) {
        const i = (y * w + x) * 4;
        if (Math.max(data[i], data[i + 1], data[i + 2]) < 18) dark++;
        tot++;
      }
      return (dark / Math.max(1, tot)) >= 0.94;
    };
    const isDarkRow = (y) => {
      let dark = 0, tot = 0;
      const step = Math.max(2, Math.floor(w / 90));
      for (let x = 0; x < w; x += step) {
        const i = (y * w + x) * 4;
        if (Math.max(data[i], data[i + 1], data[i + 2]) < 18) dark++;
        tot++;
      }
      return (dark / Math.max(1, tot)) >= 0.94;
    };
    let x1 = 0, x2 = w - 1, y1 = 0, y2 = h - 1;
    while (x1 < w * 0.25 && isDarkCol(x1)) x1++;
    while (x2 > w * 0.75 && isDarkCol(x2)) x2--;
    while (y1 < h * 0.15 && isDarkRow(y1)) y1++;
    while (y2 > h * 0.85 && isDarkRow(y2)) y2--;
    return { x1, y1, x2, y2, w: Math.max(1, x2 - x1 + 1), h: Math.max(1, y2 - y1 + 1) };
  }

  function ssLoadImageToCanvas(url, maxW = 1280) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.naturalWidth > maxW ? (maxW / img.naturalWidth) : 1;
        const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);
        resolve({ canvas: cv, ctx, w, h, data: ctx.getImageData(0, 0, w, h).data });
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  // ROI 내부의 가장 흔한 어두운 배경색(네이비)을 자동 추정
  function ssEstimateDarkBg(data, w, x1, y1, x2, y2) {
    const bins = new Map();
    for (let y = y1; y < y2; y += 3) {
      for (let x = x1; x < x2; x += 3) {
        const idx = (y * w + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        if (r > 70 || g > 85 || b > 125) continue;
        const key = `${r >> 3}_${g >> 3}_${b >> 3}`;
        bins.set(key, (bins.get(key) || 0) + 1);
      }
    }
    let bestKey = '3_5_10', bestCnt = -1;
    bins.forEach((c, k) => { if (c > bestCnt) { bestCnt = c; bestKey = k; } });
    const [rk, gk, bk] = bestKey.split('_').map(Number);
    return { r: (rk << 3) + 4, g: (gk << 3) + 4, b: (bk << 3) + 4 };
  }

  // 기종/비율 무관 N열 주기적 카드 격자 자동 검출기 (부분 크롭 이미지 자동 폴백 포함)
  function ssDetectPeriodicGrid(imgObj, cfg) {
    const first = ssDetectPeriodicGridCore(imgObj, cfg);
    if (first.cells.length >= cfg.nCols) return first;
    // 우측 ROI에서 카드가 부족하면 사용자가 리스트만 잘라서(크롭) 올린 것으로 간주하고 전체 영역 재탐색
    const full = ssDetectPeriodicGridCore(imgObj, { ...cfg, roiX1: 0.01, roiX2: 0.99, roiY1: 0.01, roiY2: 0.99 });
    return full.cells.length > first.cells.length ? full : first;
  }

  function ssDetectPeriodicGridCore(imgObj, cfg) {
    const { data, w, h } = imgObj;
    const x1 = Math.floor(w * cfg.roiX1), x2 = Math.floor(w * cfg.roiX2);
    const y1 = Math.floor(h * cfg.roiY1), y2 = Math.floor(h * cfg.roiY2);
    const bg = ssEstimateDarkBg(data, w, x1, y1, x2, y2);

    const isCardPx = (x, y) => {
      const i = (y * w + x) * 4;
      const dr = data[i] - bg.r, dg = data[i + 1] - bg.g, db = data[i + 2] - bg.b;
      return (dr * dr + dg * dg + db * db) > (cfg.bgDistSq || 780);
    };

    // 1. X축 비배경 투영
    const colProf = new Float32Array(w);
    const yStep = Math.max(1, Math.floor((y2 - y1) / 140));
    let ySamples = 0;
    for (let y = y1; y < y2; y += yStep) ySamples++;
    for (let x = x1; x < x2; x++) {
      let hit = 0;
      for (let y = y1; y < y2; y += yStep) if (isCardPx(x, y)) hit++;
      colProf[x] = hit / Math.max(1, ySamples);
    }

    // 카드가 존재하는 X 외곽 범위 찾기
    let bx1 = x1, bx2 = x2 - 1;
    while (bx1 < x2 && colProf[bx1] < 0.14) bx1++;
    while (bx2 > bx1 && colProf[bx2] < 0.14) bx2--;
    if (bx2 - bx1 < w * 0.18) return { cells: [], cols: [], rows: [], bg };

    // 2. N열(nCols) 주기 피팅: (xStart, stepX, cardW) 최적화
    const nCols = cfg.nCols;
    const spanW = bx2 - bx1 + 1;
    const estStep = spanW / nCols;
    let bestScore = -1e9, bestX0 = bx1, bestStepX = estStep, bestCardW = estStep * 0.88;

    const minStep = estStep * 0.88, maxStep = estStep * 1.06;
    const stepInc = Math.max(1, (maxStep - minStep) / 26);
    for (let st = minStep; st <= maxStep; st += stepInc) {
      const cw = st * (cfg.cardFillRatio || 0.87);
      const totalSpan = (nCols - 1) * st + cw;
      const minX0 = Math.max(x1, bx1 - Math.round(st * 0.12));
      const maxX0 = Math.min(x2 - totalSpan, bx2 - totalSpan + Math.round(st * 0.12));
      for (let sx = minX0; sx <= maxX0; sx += 2) {
        let inSum = 0, inCnt = 0, gapSum = 0, gapCnt = 0;
        for (let c = 0; c < nCols; c++) {
          const cx1 = Math.round(sx + c * st), cx2 = Math.round(cx1 + cw);
          for (let x = cx1 + 2; x < cx2 - 2; x += 2) { inSum += colProf[x]; inCnt++; }
          if (c < nCols - 1) {
            const gx1 = cx2, gx2 = Math.round(sx + (c + 1) * st);
            for (let x = gx1; x <= gx2; x++) { gapSum += colProf[x]; gapCnt++; }
          }
        }
        const sc = (inSum / Math.max(1, inCnt)) - (gapSum / Math.max(1, gapCnt)) * 1.45;
        if (sc > bestScore) { bestScore = sc; bestX0 = sx; bestStepX = st; bestCardW = cw; }
      }
    }

    // 각 열의 정밀 경계 보정
    const cols = [];
    for (let c = 0; c < nCols; c++) {
      let cx1 = Math.round(bestX0 + c * bestStepX);
      let cx2 = Math.round(cx1 + bestCardW);
      cols.push({ x: cx1, w: Math.max(10, cx2 - cx1) });
    }

    // 3. Y축 투영 (잡힌 열 내부만 검사)
    const rowProf = new Float32Array(h);
    const rowEdge = new Float32Array(h);
    for (let y = y1; y < y2; y++) {
      let hit = 0, tot = 0;
      for (const col of cols) {
        for (let x = col.x + 2; x < col.x + col.w - 2; x += 2) {
          if (isCardPx(x, y)) hit++;
          tot++;
        }
      }
      rowProf[y] = hit / Math.max(1, tot);
    }

    // 연속된 높은 구간 추출
    const rawRuns = [];
    const thresh = cfg.rowThresh || 0.24;
    let inRun = false, rStart = y1;
    for (let y = y1; y <= y2; y++) {
      const on = (y < y2) && (rowProf[y] >= thresh);
      if (on && !inRun) { inRun = true; rStart = y; }
      else if (!on && inRun) { inRun = false; rawRuns.push({ y1: rStart, y2: y - 1 }); }
    }

    // 얇은 노이즈 갭(텍스트·게이지 사이) 병합
    const maxGap = Math.max(3, Math.round(bestCardW * (cfg.mergeGapRatio || 0.08)));
    const merged = [];
    for (const r of rawRuns) {
      if (merged.length && (r.y1 - merged[merged.length - 1].y2) <= maxGap) {
        merged[merged.length - 1].y2 = r.y2;
      } else {
        merged.push({ ...r });
      }
    }

    // 정상 높이 범위의 행만 채택 (잘린 반쪽 카드 자동 제외!)
    const minH = bestCardW * (cfg.minH_ratio || 0.80);
    const maxH = bestCardW * (cfg.maxH_ratio || 1.55);
    const cardHFixed = cfg.squareCard ? Math.round(bestCardW * (cfg.squareAspect || 1.0)) : null;

    const rows = [];
    for (const r of merged) {
      const rh = r.y2 - r.y1 + 1;
      if (rh < minH) continue;
      if (rh > maxH) {
        // 2행 이상이 얇게 붙어버린 경우 주기 분할
        const estRowH = bestCardW * (cfg.estRowH_ratio || 1.25);
        const cnt = Math.max(2, Math.round(rh / estRowH));
        const subStep = rh / cnt;
        for (let k = 0; k < cnt; k++) {
          const sy = Math.round(r.y1 + k * subStep);
          const sh = cardHFixed || Math.round(subStep * 0.88);
          if (sy + sh <= y2 + 4) rows.push({ y: sy, h: sh, fullH: Math.round(subStep) });
        }
      } else {
        rows.push({ y: r.y1, h: cardHFixed ? Math.min(cardHFixed, rh) : rh, fullH: rh });
      }
    }

    // 4. 빈 셀 필터링 후 최종 셀 리스트 생성
    const cells = [];
    rows.forEach((row, rIdx) => {
      cols.forEach((col, cIdx) => {
        let hit = 0, tot = 0;
        for (let y = row.y + 3; y < row.y + row.h - 3; y += 3) {
          for (let x = col.x + 3; x < col.x + col.w - 3; x += 3) {
            if (isCardPx(x, y)) hit++;
            tot++;
          }
        }
        if (hit / Math.max(1, tot) >= (cfg.cellFillMin || 0.22)) {
          cells.push({ rIdx, cIdx, x: col.x, y: row.y, w: col.w, h: row.h, fullH: row.fullH });
        }
      });
    });
    return { cells, cols, rows, bg, cardW: bestCardW };
  }

  // 영역 내 평균/최대/백분위 색상 특징 추출
  function ssSampleRegionStats(data, w, x1, y1, x2, y2, step = 2) {
    let rSum = 0, gSum = 0, bSum = 0, cnt = 0;
    let brightCnt = 0, whiteCnt = 0;
    const lumArr = [];
    const hueHist = new Int32Array(36); // 10도 단위
    const sx1 = Math.max(0, Math.round(x1)), sy1 = Math.max(0, Math.round(y1));
    const sx2 = Math.min(w - 1, Math.round(x2)), sy2 = Math.round(y2);
    for (let y = sy1; y < sy2; y += step) {
      for (let x = sx1; x < sx2; x += step) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        rSum += r; gSum += g; bSum += b; cnt++;
        const mx = Math.max(r, g, b);
        lumArr.push(mx);
        if (mx > 205) brightCnt++;
        if (r > 205 && g > 205 && b > 205) whiteCnt++;
        const hsv = ssRgbToHsv(r, g, b);
        if (hsv.s > 0.25 && hsv.v > 0.16) {
          hueHist[Math.floor(hsv.h / 10) % 36]++;
        }
      }
    }
    if (!cnt) return { r:0, g:0, b:0, h:0, s:0, v:0, p90:0, whiteRatio:0, brightRatio:0, domH:0, satCnt:0 };
    lumArr.sort((a, b) => a - b);
    const p90 = lumArr[Math.min(lumArr.length - 1, Math.floor(lumArr.length * 0.92))];
    let bestBin = 0, bestBinVal = -1, satCnt = 0;
    for (let k = 0; k < 36; k++) { satCnt += hueHist[k]; if (hueHist[k] > bestBinVal) { bestBinVal = hueHist[k]; bestBin = k; } }
    const avgR = rSum / cnt, avgG = gSum / cnt, avgB = bSum / cnt;
    const avgHsv = ssRgbToHsv(avgR, avgG, avgB);
    return {
      r: avgR, g: avgG, b: avgB, h: avgHsv.h, s: avgHsv.s, v: avgHsv.v,
      p90, whiteRatio: whiteCnt / cnt, brightRatio: brightCnt / cnt,
      domH: bestBin * 10 + 5, satRatio: satCnt / cnt
    };
  }

  // 카드 테두리(상·좌·우 6% 띠) 색상 통계 추출
  function ssSampleBorderStats(data, w, cell) {
    const bw = Math.max(2, Math.round(cell.w * 0.065));
    const hueHist = new Int32Array(36);
    let rS = 0, gS = 0, bS = 0, cnt = 0, satCnt = 0;
    const addPx = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      rS += r; gS += g; bS += b; cnt++;
      const hsv = ssRgbToHsv(r, g, b);
      if (hsv.s > 0.22 && hsv.v > 0.16) { hueHist[Math.floor(hsv.h / 10) % 36]++; satCnt++; }
    };
    // 상단 테두리 (좌측 상단 속성 아이콘 회피: 25%~82%)
    for (let y = cell.y; y < cell.y + bw; y++)
      for (let x = Math.round(cell.x + cell.w * 0.25); x < Math.round(cell.x + cell.w * 0.82); x += 2) addPx(x, y);
    // 좌·우 테두리 (중단 25%~72%)
    for (let y = Math.round(cell.y + cell.h * 0.25); y < Math.round(cell.y + cell.h * 0.72); y += 2) {
      for (let x = cell.x; x < cell.x + bw; x++) addPx(x, y);
      for (let x = cell.x + cell.w - bw; x < cell.x + cell.w; x++) addPx(x, y);
    }
    let bestBin = 0, bestV = -1;
    for (let k = 0; k < 36; k++) if (hueHist[k] > bestV) { bestV = hueHist[k]; bestBin = k; }
    const avg = ssRgbToHsv(rS / Math.max(1, cnt), gS / Math.max(1, cnt), bS / Math.max(1, cnt));
    return { domH: bestBin * 10 + 5, avgH: avg.h, s: avg.s, v: avg.v, satRatio: satCnt / Math.max(1, cnt), r: rS / Math.max(1, cnt), g: gS / Math.max(1, cnt), b: bS / Math.max(1, cnt) };
  }

  // 디버그 오버레이 캔버스 생성
  function ssMakeDebugCanvas(imgObj, boxes) {
    const cv = document.createElement('canvas');
    const sc = Math.min(1, 520 / imgObj.w);
    cv.width = Math.round(imgObj.w * sc);
    cv.height = Math.round(imgObj.h * sc);
    const ctx = cv.getContext('2d');
    ctx.drawImage(imgObj.canvas, 0, 0, cv.width, cv.height);
    boxes.forEach(b => {
      ctx.strokeStyle = b.color || '#34d399';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x * sc, b.y * sc, b.w * sc, b.h * sc);
      if (b.label) {
        ctx.fillStyle = 'rgba(0,0,0,0.72)';
        ctx.fillRect(b.x * sc, b.y * sc, Math.min(b.w * sc, 56), 12);
        ctx.fillStyle = b.color || '#fde047';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText(b.label, b.x * sc + 2, b.y * sc + 9);
      }
    });
    return cv;
  }

  // ==================== Tesseract.js 지연 동적 로더 (보석/룬 OCR 시에만 로드) ====================
  function ssLoadTesseractScript() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error('OCR 엔진(Tesseract.js) 로드 실패'));
      document.head.appendChild(s);
    });
  }

  async function ssGetOcrWorker(lang = 'eng') {
    const T = await ssLoadTesseractScript();
    if (lang === 'eng') {
      if (!SS_SCANNER.ocrWorkerNum) {
        setScannerProgress(18, '경량 숫자 OCR 엔진 최초 1회 준비 중...', '브라우저에 캐싱되어 다음부터는 1초 만에 실행됩니다');
        const w = await T.createWorker('eng');
        await w.setParameters({ tessedit_char_whitelist: '0123456789,X', tessedit_pageseg_mode: '7' });
        SS_SCANNER.ocrWorkerNum = w;
      }
      return SS_SCANNER.ocrWorkerNum;
    } else {
      if (!SS_SCANNER.ocrWorkerKor) {
        setScannerProgress(18, '한글 룬 이름 OCR 엔진 최초 1회 준비 중...', '약 3~5초 소요 · 이후 자동 캐싱됩니다');
        const w = await T.createWorker('kor');
        await w.setParameters({ tessedit_pageseg_mode: '7' });
        SS_SCANNER.ocrWorkerKor = w;
      }
      return SS_SCANNER.ocrWorkerKor;
    }
  }

  // 흰색 텍스트 영역을 3배 확대 + 흑백 고대비 이진화 캔버스로 변환
  function ssCropTextForOcr(imgObj, rx, ry, rw, rh, scale = 3, whiteMin = 155) {
    const sx = Math.max(0, Math.round(rx)), sy = Math.max(0, Math.round(ry));
    const sw = Math.max(4, Math.min(imgObj.w - sx, Math.round(rw)));
    const sh = Math.max(4, Math.min(imgObj.h - sy, Math.round(rh)));
    const cv = document.createElement('canvas');
    cv.width = sw * scale + 16;
    cv.height = sh * scale + 16;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cv.width, cv.height);

    const tmp = document.createElement('canvas');
    tmp.width = sw; tmp.height = sh;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    tctx.drawImage(imgObj.canvas, sx, sy, sw, sh, 0, 0, sw, sh);
    const id = tctx.getImageData(0, 0, sw, sh);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114);
      const isTxt = lum >= whiteMin && Math.min(d[i], d[i + 1], d[i + 2]) >= whiteMin - 35;
      d[i] = d[i + 1] = d[i + 2] = isTxt ? 0 : 255;
      d[i + 3] = 255;
    }
    tctx.putImageData(id, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tmp, 8, 8, sw * scale, sh * scale);
    return cv;
  }

  function ssLevenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return dp[m][n];
  }

  // ==================== [모드 1] 코어 도감 스캐너 (무OCR · 7열 · 100종 시퀀스 정렬) ====================
  function ssClassifyCoreTier(b) {
    const h = b.domH;
    if (h >= 165 && h < 204) return 'ancient';
    if (h >= 204 && h < 252) return 'advanced';
    if (h >= 252 && h < 330) return 'unique';
    if (h >= 34 && h < 70)   return 'legend';
    return 'mythic';
  }

  function ssClassifyCoreGroup(c) {
    const h = c.domH;
    if (h >= 195 && h < 248) return 1; // 파랑
    if (h >= 22 && h < 70)   return 2; // 노랑/주황
    if (h >= 342 || h < 22)  return 3; // 빨강
    if (h >= 85 && h < 175)  return 4; // 초록
    if (h >= 295 && h < 342) return 5; // 핑크
    return 6;                          // 보라 (248~295)
  }

  async function scanCoreImages(imgObjs) {
    const tierOrder = ['advanced', 'unique', 'legend', 'mythic', 'ancient'];
    const fullSeq = [];
    tierOrder.forEach(tier => {
      CORE_TYPES_DB.forEach(c => fullSeq.push({ tier, core: c, key: `${tier}__${c.id}` }));
    }); // 총 100칸

    const foundMap = new Map(); // key -> { tier, core, owned, cnt }
    const debugCanvases = [];

    for (let fi = 0; fi < imgObjs.length; fi++) {
      setScannerProgress(15 + (fi / imgObjs.length) * 78, `코어 도감 분석 중 (${fi + 1}/${imgObjs.length}장)`, '7열 격자 + 5등급 프레임 + 6색 구체 시퀀스 매칭');
      const imgObj = imgObjs[fi];
      const grid = ssDetectPeriodicGrid(imgObj, {
        roiX1: 0.38, roiX2: 0.96, roiY1: 0.16, roiY2: 0.80,
        nCols: 7, cardFillRatio: 0.84, rowThresh: 0.22,
        minH_ratio: 0.85, maxH_ratio: 1.48, squareCard: true, squareAspect: 1.0, estRowH_ratio: 1.24
      });
      if (!grid.cells.length) continue;

      const obs = grid.cells.map(cell => {
        const border = ssSampleBorderStats(imgObj.data, imgObj.w, cell);
        const center = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.22, cell.y + cell.h * 0.22, cell.x + cell.w * 0.78, cell.y + cell.h * 0.78, 2);
        const tier = ssClassifyCoreTier(border);
        const group = ssClassifyCoreGroup(center);
        const owned = (center.p90 >= 188 && center.brightRatio >= 0.08) || center.whiteRatio >= 0.045;
        return { cell, tier, group, owned, p90: center.p90 };
      });

      // 7열 격자의 연속 시퀀스 오프셋(0..99) 매칭
      const gridIdxArr = obs.map(o => o.cell.rIdx * 7 + o.cell.cIdx);
      const maxGIdx = Math.max(...gridIdxArr);
      let bestOff = 0, bestSc = -1e9;
      for (let off = 0; off <= fullSeq.length - 1; off += 7) {
        let sc = 0, validCnt = 0;
        for (let k = 0; k < obs.length; k++) {
          const sIdx = off + gridIdxArr[k];
          if (sIdx >= fullSeq.length) { sc -= 3; continue; }
          validCnt++;
          const ref = fullSeq[sIdx];
          sc += (ref.tier === obs[k].tier) ? 3.0 : -1.8;
          sc += (ref.core.num === obs[k].group) ? 1.8 : -0.6;
        }
        if (validCnt > 0 && sc > bestSc) { bestSc = sc; bestOff = off; }
      }

      const dbgBoxes = [];
      obs.forEach((o, k) => {
        const sIdx = bestOff + gridIdxArr[k];
        if (sIdx < 0 || sIdx >= fullSeq.length) return;
        const ref = fullSeq[sIdx];
        const prev = foundMap.get(ref.key);
        foundMap.set(ref.key, {
          tier: ref.tier,
          core: ref.core,
          owned: prev ? (prev.owned || o.owned) : o.owned,
          cnt: (prev?.cnt || 0) >= 2 ? 2 : (o.owned ? 1 : 0)
        });
        dbgBoxes.push({
          ...o.cell,
          color: o.owned ? '#34d399' : '#64748b',
          label: `${CORE_TIER_META[ref.tier].kr[0]}${ref.core.num}${o.owned ? 'O' : 'X'}`
        });
      });
      debugCanvases.push(ssMakeDebugCanvas(imgObj, dbgBoxes));
    }

    return { type: 'core', items: Array.from(foundMap.values()), debugCanvases };
  }

  // ==================== [모드 2] 룬 사전 스캐너 (8열 · 프레임 등급색 + 자물쇠 + 앵커 OCR) ====================
  function ssClassifyRuneTier(border, botGlow) {
    const h = botGlow.satRatio > 0.25 ? botGlow.domH : border.domH;
    const hb = border.domH;
    if ((h >= 168 && h <= 212) || (hb >= 170 && hb <= 210)) return 'ancient';
    if ((h >= 95 && h <= 167) || (hb >= 95 && hb <= 167)) return 'eternal';
    // 신화(주황/다홍: H 14~42°, G가 B보다 뚜렷하게 높음)는 무조건 other(SKIP) 처리
    if ((hb >= 14 && hb <= 42 && border.g > border.b + 14) || (h >= 15 && h <= 42 && botGlow.g > botGlow.b + 14)) {
      return 'other';
    }
    if (h >= 320 || h <= 13 || hb >= 320 || hb <= 13) {
      if (botGlow.b >= botGlow.g - 6 || h >= 322 || hb >= 322 || (botGlow.r > 130 && botGlow.g < 78)) return 'immortal';
      return 'other';
    }
    return 'other';
  }

  // ★ [룬 사전] 8열 리스트 경계 랜드마크 검출: 좌상단 금색 [ALL] 탭 & 우하단 [등급 선택] 드롭다운
  function ssDetectRuneListBounds(imgObj, tb) {
    const { data, w, h } = imgObj;

    // 1. 금색 테두리 [ALL] 필터 탭 검출 (x: 34%~56%, y: 10%~30%)
    const ax1 = tb.x1 + Math.floor(tb.w * 0.34), ax2 = tb.x1 + Math.floor(tb.w * 0.56);
    const ay1 = tb.y1 + Math.floor(tb.h * 0.10), ay2 = tb.y1 + Math.floor(tb.h * 0.30);
    const isGoldPill = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      return r >= 165 && g >= 140 && b >= 75 && b <= 155 && (r - b) >= 35;
    };

    const yGoldCnt = new Int32Array(h);
    for (let y = ay1; y <= ay2; y++) {
      let c = 0;
      for (let x = ax1; x <= ax2; x += 2) if (isGoldPill(x, y)) c++;
      yGoldCnt[y] = c * 2;
    }

    const minGoldW = Math.round(tb.w * 0.035);
    let allLeft = -1, allBot = -1;
    let gTop = -1;
    for (let y = ay1; y <= ay2; y++) {
      if (yGoldCnt[y] >= minGoldW) { gTop = y; break; }
    }
    if (gTop !== -1) {
      let gBot = gTop;
      const maxPillH = Math.round(tb.h * 0.082);
      for (let y = gTop; y <= Math.min(ay2, gTop + maxPillH); y++) {
        if (yGoldCnt[y] >= minGoldW) gBot = y;
      }
      if (gBot - gTop >= Math.max(10, Math.round(tb.h * 0.024))) {
        allBot = gBot;
        let minGX = ax2;
        for (let y = gTop; y <= gBot; y += 2) {
          for (let x = ax1; x <= ax2; x++) {
            if (isGoldPill(x, y)) { if (x < minGX) minGX = x; break; }
          }
        }
        if (minGX < ax2 - 10) allLeft = minGX;
      }
    }

    // 2. 우하단 [등급 선택] 박스 우측 끝 & 상단선 검출 (x: 68%~96%, y: 78%~96%)
    const dx1 = tb.x1 + Math.floor(tb.w * 0.68), dx2 = tb.x1 + Math.floor(tb.w * 0.96);
    const dy1 = tb.y1 + Math.floor(tb.h * 0.78), dy2 = tb.y1 + Math.floor(tb.h * 0.96);
    const isDropBorder = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      return b >= r + 10 && b >= 95 && b <= 185 && g >= 72 && g <= 155 && r >= 52 && r <= 140;
    };
    const yDropCnt = new Int32Array(h);
    for (let y = dy1; y <= dy2; y++) {
      let c = 0;
      for (let x = dx1; x <= dx2; x += 2) if (isDropBorder(x, y)) c++;
      yDropCnt[y] = c * 2;
    }
    let dropTop = -1, dropRight = -1;
    const minDropW = Math.round(tb.w * 0.11);
    for (let y = dy1; y <= dy2; y++) {
      if (yDropCnt[y] >= minDropW) {
        dropTop = y;
        let rx = dx2;
        while (rx > dx1 && !isDropBorder(rx, y)) rx--;
        dropRight = rx;
        break;
      }
    }

    // 3. 우측 상단 모달 닫기 노란 X 버튼 보조 검증 (모달 우측 끝선)
    let modalXRight = -1;
    const xbx1 = tb.x1 + Math.floor(tb.w * 0.80), xbx2 = tb.x1 + Math.floor(tb.w * 0.94);
    const xby1 = tb.y1 + Math.floor(tb.h * 0.03), xby2 = tb.y1 + Math.floor(tb.h * 0.14);
    for (let x = xbx2; x >= xbx1; x--) {
      let hits = 0;
      for (let y = xby1; y <= xby2; y += 2) {
        const i = (y * w + x) * 4;
        if (data[i] >= 200 && data[i + 1] >= 165 && data[i + 2] <= 110) hits++;
      }
      if (hits >= 4) { modalXRight = x; break; }
    }

    const roiX1 = allLeft !== -1 ? Math.max(tb.x1, allLeft - 2) : (tb.x1 + Math.floor(tb.w * 0.405));
    let roiX2 = (dropRight !== -1 && dropRight > roiX1 + tb.w * 0.36) ? (dropRight + 2) : -1;
    if (roiX2 === -1 && modalXRight !== -1 && modalXRight > roiX1 + tb.w * 0.36) roiX2 = modalXRight + 4;
    if (roiX2 === -1) roiX2 = tb.x1 + Math.floor(tb.w * 0.908);

    const roiY1 = allBot !== -1 ? (allBot + 4) : (tb.y1 + Math.floor(tb.h * 0.225));
    const roiY2 = (dropTop !== -1 && dropTop > roiY1 + tb.h * 0.35) ? (dropTop - 10) : (tb.y1 + Math.floor(tb.h * 0.84));
    return { roiX1: roiX1 / w, roiX2: Math.min(w - 1, roiX2) / w, roiY1: roiY1 / h, roiY2: Math.min(h - 1, roiY2) / h };
  }

  async function scanRuneImages(imgObjs) {
    const foundMap = new Map();
    const debugCanvases = [];
    const korWorker = await ssGetOcrWorker('kor');

    // ★ 인게임 [룬 사전 ▸ ALL 탭] 실제 순서: 등급(고대 ➔ 영원 ➔ 불멸) > 부위(방어구 ➔ 반지 ➔ 목걸이 ➔ 엠블렘 ➔ 심연장식 ➔ 무기)
    const RUNE_TIER_ORDER = ['ancient', 'eternal', 'immortal'];
    const RUNE_PART_ORDER = ['armor', 'ring', 'neck', 'emblem', 'abyss', 'weapon'];
    const RUNE_SCAN_SEQ = [];
    RUNE_TIER_ORDER.forEach(t => {
      RUNE_PART_ORDER.forEach(p => {
        RUNE_DB.forEach(r => { if (r.tier === t && r.part === p) RUNE_SCAN_SEQ.push(r); });
      });
    });

    const runeNameClean = s => (s || '').replace(/[^가-힣A-Za-z0-9]/g, '').toLowerCase();
    const matchRuneNameInTier = (ocrTxt, tier) => {
      const q = runeNameClean(ocrTxt);
      if (!q) return null;
      const pool = RUNE_DB.filter(r => !tier || tier === 'other' || r.tier === tier);
      let best = null, bestScore = -1;
      for (const r of pool) {
        const rn = runeNameClean(r.name);
        if (rn === q) return { rune: r, score: 1.0 };
        const dist = ssLevenshtein(q, rn);
        const sim = 1 - dist / Math.max(q.length, rn.length);
        if (sim > bestScore) { bestScore = sim; best = r; }
      }
      return bestScore >= 0.40 ? { rune: best, score: bestScore } : null;
    };

    for (let fi = 0; fi < imgObjs.length; fi++) {
      setScannerProgress(22 + (fi / imgObjs.length) * 72, `룬 사전 고정밀 분석 중 (${fi + 1}/${imgObjs.length}장)`, '[ALL]·[등급선택] 8열 락온 + 6-앵커 한글 매칭');
      const imgObj = imgObjs[fi];
      const tb = ssTrimLetterbox(imgObj);
      const isFullLandscape = (tb.w / Math.max(1, tb.h)) >= 1.20;
      const rb = isFullLandscape
        ? ssDetectRuneListBounds(imgObj, tb)
        : { roiX1: 0.01, roiX2: 0.99, roiY1: 0.01, roiY2: 0.99 };

      const grid = ssDetectPeriodicGrid(imgObj, {
        roiX1: rb.roiX1, roiX2: rb.roiX2, roiY1: rb.roiY1, roiY2: rb.roiY2,
        nCols: 8, cardFillRatio: 0.86, rowThresh: 0.22,
        minH_ratio: 0.82, maxH_ratio: 1.52, squareCard: true, squareAspect: 1.0, estRowH_ratio: 1.26
      });
      if (!grid.cells.length) continue;

      const obs = grid.cells.map(cell => {
        const border = ssSampleBorderStats(imgObj.data, imgObj.w, cell);
        const botGlow = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.12, cell.y + cell.h * 0.72, cell.x + cell.w * 0.88, cell.y + cell.h * 0.93, 2);
        const center = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.34, cell.y + cell.h * 0.22, cell.x + cell.w * 0.66, cell.y + cell.h * 0.58, 1);
        const overall = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.1, cell.y + cell.h * 0.1, cell.x + cell.w * 0.9, cell.y + cell.h * 0.9, 2);
        const tier = ssClassifyRuneTier(border, botGlow);
        const isWeapRed = (center.r > 135 && center.r - center.b > 45 && center.r - center.g > 35);
        const isLocked = !SS_SCANNER.opts.runeOwnedOnly && (overall.v < 0.44 || (overall.v < 0.54 && center.whiteRatio > 0.045));
        return { cell, tier, isWeapRed, owned: !isLocked };
      });

      const dbgBoxes = [];
      if (SS_SCANNER.opts.runeOwnedOnly) {
        for (const o of obs) {
          if (o.tier === 'other') continue;
          const nameCv = ssCropTextForOcr(imgObj, o.cell.x - 4, o.cell.y + o.cell.h + 1, o.cell.w + 8, Math.round(o.cell.h * 0.30), 3, 145);
          const { data: { text } } = await korWorker.recognize(nameCv);
          const matched = matchRuneNameInTier(text, o.tier);
          if (matched) {
            foundMap.set(matched.rune.id, { rune: matched.rune, owned: true, conf: matched.score });
            dbgBoxes.push({ ...o.cell, color: '#34d399', label: matched.rune.name.slice(0, 4) });
          } else {
            dbgBoxes.push({ ...o.cell, color: '#f59e0b', label: '?' });
          }
        }
      } else {
        const validObs = obs.filter(o => o.tier !== 'other');
        // 최대 6개 앵커 고르게 분산 OCR (정확도 극대화)
        const anchorIndices = [];
        if (validObs.length > 0) {
          const sampleN = Math.min(6, validObs.length);
          for (let k = 0; k < sampleN; k++) {
            const idx = Math.round((k / Math.max(1, sampleN - 1)) * (validObs.length - 1));
            if (!anchorIndices.includes(idx)) anchorIndices.push(idx);
          }
        }
        const anchorMatches = [];
        for (const ai of anchorIndices) {
          const o = validObs[ai];
          const nameCv = ssCropTextForOcr(imgObj, o.cell.x - 4, o.cell.y + o.cell.h + 1, o.cell.w + 8, Math.round(o.cell.h * 0.30), 3, 145);
          const { data: { text } } = await korWorker.recognize(nameCv);
          const m = matchRuneNameInTier(text, o.tier);
          if (m) {
            const seqIdx = RUNE_SCAN_SEQ.findIndex(r => r.id === m.rune.id);
            if (seqIdx !== -1) anchorMatches.push({ gPos: o.cell.rIdx * 8 + o.cell.cIdx, seqIdx, score: m.score });
          }
        }

        const candOffsets = new Set();
        anchorMatches.forEach(a => candOffsets.add(a.seqIdx - a.gPos));
        // 앵커가 섞여도 전 구간(신화+고대 경계 -32 ~ 끝)을 함께 후보로 검증해 100% 최적 락온!
        for (let off = -32; off < RUNE_SCAN_SEQ.length; off++) candOffsets.add(off);

        let bestOff = 0, bestScore = -1e9;
        candOffsets.forEach(off => {
          let sc = 0;
          for (const o of obs) {
            const gPos = o.cell.rIdx * 8 + o.cell.cIdx;
            const seqIdx = off + gPos;
            if (seqIdx < 0) {
              // 고대 이전(신화 등급 이하) 영역: other(신화)이면 가산, 고대/영원이면 큰 감점!
              sc += (o.tier === 'other') ? 2.8 : -4.0;
              continue;
            }
            if (seqIdx >= RUNE_SCAN_SEQ.length) { sc -= 3.0; continue; }
            const r = RUNE_SCAN_SEQ[seqIdx];
            sc += (r.tier === o.tier) ? 3.4 : -3.2;
            if (r.part === 'weapon' && o.isWeapRed) sc += 2.6;
            if (r.part !== 'weapon' && o.isWeapRed) sc -= 1.2;
          }
          anchorMatches.forEach(a => { if (a.seqIdx - a.gPos === off) sc += 8.0 * a.score; });
          if (sc > bestScore) { bestScore = sc; bestOff = off; }
        });

        obs.forEach(o => {
          const seqIdx = bestOff + (o.cell.rIdx * 8 + o.cell.cIdx);
          // 고대 이전(신화 등급 등 seqIdx < 0) 또는 미지원 등급은 자동 SKIP!
          if (seqIdx < 0 || seqIdx >= RUNE_SCAN_SEQ.length || o.tier === 'other') {
            dbgBoxes.push({ ...o.cell, color: '#64748b', label: 'SKIP' });
            return;
          }
          const r = RUNE_SCAN_SEQ[seqIdx];
          const prev = foundMap.get(r.id);
          foundMap.set(r.id, { rune: r, owned: prev ? (prev.owned || o.owned) : o.owned, conf: 0.95 });
          dbgBoxes.push({ ...o.cell, color: o.owned ? '#34d399' : '#ef4444', label: `${r.name.slice(0, 3)}${o.owned ? 'O' : '🔒'}` });
        });
      }
      debugCanvases.push(ssMakeDebugCanvas(imgObj, dbgBoxes));
    }

    return { type: 'rune', items: Array.from(foundMap.values()), debugCanvases };
  }

  // ==================== [모드 3] 스킬 & 영웅 편성 창 스캐너 (편성 모달 락온 + 32x32 3중 아이콘 매칭 + 11-가설 별 판별) ====================
  function ssClassifyUnitGrade(b) {
    const h = b.domH;
    if (h >= 255 && h <= 332) return 'unique';
    if (h >= 36 && h <= 68 && b.v > 0.45) return 'legend';
    if ((h <= 32 || h >= 334) && b.s > 0.32 && b.v > 0.36) return 'mythic';
    if (h >= 190 && h <= 248) return 'advanced';
    if (h >= 85 && h <= 165)  return 'middle';
    return 'normal';
  }

  function ssClassifyUnitAttr(attrStat) {
    if (attrStat.satRatio < 0.14 || attrStat.s < 0.22) return '⚪';
    const h = attrStat.domH;
    if (h >= 185 && h <= 242) return '⚡';
    if (h >= 255 && h <= 325) return '🌑';
    if (h <= 32 || h >= 335)  return '🔥';
    return '⚪';
  }

  // ★ [편성] 우측 리스트 2대 랜드마크 직접 검출: 좌상단 금색 [ALL] 탭 & 우하단 파란 [자동 장착] 버튼
  function ssDetectUnitListBounds(imgObj, tb) {
    const { data, w, h } = imgObj;

    // 1. 베이지-골드 테두리 [ALL] 필터 탭 검출 (x: 50%~72%, y: 12%~30% · 신화 주황 테두리 b<75 완전 배제!)
    const ax1 = tb.x1 + Math.floor(tb.w * 0.50), ax2 = tb.x1 + Math.floor(tb.w * 0.72);
    const ay1 = tb.y1 + Math.floor(tb.h * 0.12), ay2 = tb.y1 + Math.floor(tb.h * 0.30);
    const isGoldPill = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      return r >= 165 && g >= 140 && b >= 75 && b <= 155 && (r - b) >= 35;
    };

    const yGoldCnt = new Int32Array(h);
    for (let y = ay1; y <= ay2; y++) {
      let c = 0;
      for (let x = ax1; x <= ax2; x += 2) if (isGoldPill(x, y)) c++;
      yGoldCnt[y] = c * 2;
    }

    const minGoldW = Math.round(tb.w * 0.042);
    const goldRows = [];
    for (let y = ay1; y <= ay2; y++) if (yGoldCnt[y] >= minGoldW) goldRows.push(y);

    let allLeft = -1, allBot = -1;
    if (goldRows.length >= 2) {
      const gTop = goldRows[0];
      let gBot = gTop;
      for (const y of goldRows) {
        if (y - gTop <= Math.round(tb.h * 0.074)) gBot = y;
      }
      if (gBot - gTop >= Math.max(10, Math.round(tb.h * 0.022))) {
        allBot = gBot;
        let minGX = ax2;
        for (let y = gTop; y <= gBot; y += 2) {
          for (let x = ax1; x <= ax2; x++) {
            if (isGoldPill(x, y)) { if (x < minGX) minGX = x; break; }
          }
        }
        if (minGX < ax2 - 10) allLeft = minGX;
      }
    }

    // 2. 우측 하단 파란색 [자동 장착] 버튼 검출 (x: 74%~98%, y: 66%~92%)
    const bx1 = tb.x1 + Math.floor(tb.w * 0.74), bx2 = tb.x1 + Math.floor(tb.w * 0.98);
    const by1 = tb.y1 + Math.floor(tb.h * 0.66), by2 = tb.y1 + Math.floor(tb.h * 0.92);
    const isAutoBlue = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      return b >= 158 && g >= 105 && r <= 125 && (b - r) >= 52 && (b - g) >= 12;
    };

    const yBlueCnt = new Int32Array(h);
    for (let y = by1; y <= by2; y++) {
      let c = 0;
      for (let x = bx1; x <= bx2; x += 2) if (isAutoBlue(x, y)) c++;
      yBlueCnt[y] = c * 2;
    }

    const minBtnW = Math.round(tb.w * 0.075);
    const minBtnH = Math.max(14, Math.round(tb.h * 0.032));
    let autoTop = -1, autoRight = -1, curS = -1;
    for (let y = by1; y <= by2 + 1; y++) {
      const on = (y <= by2) && (yBlueCnt[y] >= minBtnW);
      if (on && curS === -1) curS = y;
      else if (!on && curS !== -1) {
        if (y - curS >= minBtnH) {
          autoTop = curS;
          const midY = Math.round((curS + y - 1) * 0.5);
          let rx = bx2;
          while (rx > bx1 && !isAutoBlue(rx, midY)) rx--;
          autoRight = rx;
          break;
        }
        curS = -1;
      }
    }

    // 3. 최종 우측 4열 리스트 경계 확정 (안전 폴백 포함)
    const roiX1 = allLeft !== -1 ? Math.max(tb.x1, allLeft - 4) : (tb.x1 + Math.floor(tb.w * 0.555));
    const roiX2 = (autoRight !== -1 && autoRight > roiX1 + tb.w * 0.28)
      ? Math.min(w - 1, autoRight + 6)
      : Math.min(w - 1, tb.x1 + Math.floor(tb.w * 0.94));
    const roiY1 = allBot !== -1 ? Math.max(0, allBot + 5) : (tb.y1 + Math.floor(tb.h * 0.305));
    const roiY2 = (autoTop !== -1 && autoTop > roiY1 + tb.h * 0.28)
      ? Math.max(roiY1 + 40, autoTop - 8)
      : Math.min(h - 1, tb.y1 + Math.floor(tb.h * 0.735));

    return { roiX1, roiX2, roiY1, roiY2 };
  }

  // 모달 내부 우측 보유 리스트([ALL] 탭 아래 ~ [자동 장착] 버튼 위) 전용 4열 정사각형 검출기
  function ssDetectUnitSquareCells(imgObj, isCropFallback = false) {
    const { data, w, h } = imgObj;
    const tb = ssTrimLetterbox(imgObj);
    const isFullLandscape = !isCropFallback && (tb.w / Math.max(1, tb.h)) >= 1.20;

    let roiX1, roiX2, roiY1, roiY2;
    if (isFullLandscape) {
      const b = ssDetectUnitListBounds(imgObj, tb);
      roiX1 = b.roiX1; roiX2 = b.roiX2; roiY1 = b.roiY1; roiY2 = b.roiY2;
    } else {
      roiX1 = Math.floor(w * 0.01);
      roiX2 = Math.floor(w * 0.99);
      roiY1 = Math.floor(h * 0.01);
      roiY2 = Math.floor(h * 0.99);
    }

    const bg = ssEstimateDarkBg(data, w, roiX1, roiY1, roiX2, roiY2);

    const isPanelDark = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const dr = r - bg.r, dg = g - bg.g, db = b - bg.b;
      return (dr * dr + dg * dg + db * db) <= 720 && r < 52 && g < 68 && b < 115;
    };
    const isCardBright = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const dr = r - bg.r, dg = g - bg.g, db = b - bg.b;
      return (dr * dr + dg * dg + db * db) > 900;
    };

    // 1. 우측 리스트 내부 4열 X좌표 슬라이딩 매칭
    const roiW = roiX2 - roiX1 + 1;
    const colCard = new Float32Array(w);
    const colGap  = new Float32Array(w);
    const yStep = Math.max(2, Math.floor((roiY2 - roiY1) / 100));
    let ySamples = 0;
    for (let y = roiY1; y < roiY2; y += yStep) ySamples++;

    for (let x = roiX1; x <= roiX2; x++) {
      let cHit = 0, gHit = 0;
      for (let y = roiY1; y < roiY2; y += yStep) {
        if (isCardBright(x, y)) cHit++;
        else if (isPanelDark(x, y)) gHit++;
      }
      colCard[x] = cHit / Math.max(1, ySamples);
      colGap[x]  = gHit / Math.max(1, ySamples);
    }

    const minCW = Math.round(roiW * 0.195);
    const maxCW = Math.round(roiW * 0.242);
    const cwStep = Math.max(2, Math.round((maxCW - minCW) / 18));

    const avgArr = (arr, a, b) => {
      const sa = Math.max(roiX1, Math.round(a)), sb = Math.min(roiX2, Math.round(b));
      if (sb <= sa) return 0;
      let s = 0;
      for (let k = sa; k <= sb; k++) s += arr[k];
      return s / (sb - sa + 1);
    };

    let bestSc = -1e9, bestX0 = roiX1 + 4, bestCW = Math.round(roiW * 0.22), bestGapX = Math.max(4, Math.round(roiW * 0.02));
    for (let cw = minCW; cw <= maxCW; cw += cwStep) {
      for (const gr of [0.06, 0.085, 0.11, 0.14]) {
        const gx = Math.max(3, Math.round(cw * gr));
        const totalW = cw * 4 + gx * 3;
        if (totalW > roiW - 4) continue;
        for (let x0 = roiX1 + 2; x0 <= roiX2 - totalW - 2; x0 += 2) {
          let inCard = 0, inGap = 0;
          for (let c = 0; c < 4; c++) {
            const cx1 = x0 + c * (cw + gx);
            inCard += avgArr(colCard, cx1 + cw * 0.10, cx1 + cw * 0.90);
            if (c < 3) inGap += avgArr(colGap, cx1 + cw + 1, cx1 + cw + gx - 1);
          }
          const sc = (inCard / 4) * 1.65 + (inGap / 3) * 2.55;
          if (sc > bestSc) { bestSc = sc; bestX0 = x0; bestCW = cw; bestGapX = gx; }
        }
      }
    }

    if (bestSc < 1.0) {
      return isFullLandscape ? ssDetectUnitSquareCells(imgObj, true) : { cells: [], cols: [], cardW: 0 };
    }

    const cols = [0, 1, 2, 3].map(c => ({
      x: Math.round(bestX0 + c * (bestCW + bestGapX)),
      w: bestCW
    }));

    // 2. Y축 정밀 프로파일 (상단 틈 + 테두리 + 정사각형 몸체 + 하단 테두리 + 게이지 사이 틈)
    const rowBorder = new Float32Array(h);
    const rowFill   = new Float32Array(h);
    const rowGap    = new Float32Array(h);

    for (let y = Math.max(0, roiY1 - 6); y <= Math.min(h - 1, roiY2 + 6); y++) {
      let bHit = 0, fHit = 0, gHit = 0, tot = 0;
      for (const col of cols) {
        const xA = Math.round(col.x + col.w * 0.16), xB = Math.round(col.x + col.w * 0.84);
        for (let x = xA; x < xB; x += 2) {
          const i = (y * w + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          if (isCardBright(x, y)) {
            fHit++;
            if (mx >= 88 || (mx - mn) >= 34) bHit++;
          } else if (isPanelDark(x, y)) {
            gHit++;
          }
          tot++;
        }
      }
      rowBorder[y] = bHit / Math.max(1, tot);
      rowFill[y]   = fHit / Math.max(1, tot);
      rowGap[y]    = gHit / Math.max(1, tot);
    }

    const topScores = new Float32Array(h);
    const maxRy = roiY2 - Math.round(bestCW * 0.94);
    for (let y = roiY1; y <= maxRy; y++) {
      const aboveGap = (rowGap[Math.max(0, y - 2)] + rowGap[Math.max(0, y - 4)] + rowGap[Math.max(0, y - 5)]) / 3;
      const topEdge  = Math.max(rowBorder[y], rowBorder[y + 1], rowBorder[y + 2]);
      const midFill  = (rowFill[y + Math.round(bestCW * 0.25)] + rowFill[y + Math.round(bestCW * 0.50)] + rowFill[y + Math.round(bestCW * 0.72)]) / 3;

      let bestBot = 0;
      const bMin = y + Math.round(bestCW * 0.94), bMax = Math.min(h - 5, y + Math.round(bestCW * 1.07));
      for (let yb = bMin; yb <= bMax; yb++) {
        const bEdge = Math.max(rowBorder[yb], rowBorder[yb - 1]);
        const belowGap = (rowGap[yb + 2] + rowGap[yb + 3] + rowGap[yb + 4]) / 3;
        const scB = bEdge * 1.6 + belowGap * 1.6;
        if (scB > bestBot) bestBot = scB;
      }
      topScores[y] = aboveGap * 2.0 + topEdge * 2.0 + midFill * 1.8 + bestBot * 1.5;
    }

    const minRowDist = Math.round(bestCW * 1.24);
    const candYs = [];
    for (let y = roiY1 + 1; y <= maxRy; y++) {
      if (topScores[y] < 3.8) continue;
      if (topScores[y] >= topScores[y - 1] && topScores[y] >= topScores[y + 1] &&
          topScores[y] >= topScores[Math.max(0, y - 2)] && topScores[y] >= topScores[Math.min(h - 1, y + 2)]) {
        candYs.push({ y, sc: topScores[y] });
      }
    }
    candYs.sort((a, b) => b.sc - a.sc);
    const pickedYs = [];
    for (const c of candYs) {
      if (pickedYs.every(py => Math.abs(py - c.y) >= minRowDist)) pickedYs.push(c.y);
    }
    pickedYs.sort((a, b) => a - b);

    // 1번째 줄이 roiY1에 바짝 붙어 놓친 경우, 행 간격(estStepY ≈ 1.38*bestCW)으로 위쪽 1번째 줄 자동 복원
    if (pickedYs.length >= 1) {
      let estStepY = Math.round(bestCW * 1.38);
      if (pickedYs.length >= 2) estStepY = pickedYs[1] - pickedYs[0];
      const candTopY = pickedYs[0] - estStepY;
      if (candTopY >= roiY1 - 4 && candTopY < pickedYs[0] - minRowDist + 4) {
        // 해당 위치 주변 ±10px에서 가장 강한 상단 테두리 스냅 후 카드 내부가 채워져 있으면 1번째 줄로 복원
        let bestUpY = candTopY, bestUpSc = -1;
        for (let y = Math.max(roiY1, candTopY - 12); y <= Math.min(h - bestCW - 2, candTopY + 12); y++) {
          const fillAvg = (rowFill[y + Math.round(bestCW * 0.25)] + rowFill[y + Math.round(bestCW * 0.55)]) * 0.5;
          const sc = rowBorder[y] * 1.8 + fillAvg * 2.0;
          if (sc > bestUpSc) { bestUpSc = sc; bestUpY = y; }
        }
        if (bestUpSc >= 1.5 && rowFill[bestUpY + Math.round(bestCW * 0.45)] >= 0.45) {
          pickedYs.unshift(bestUpY);
        }
      }
    }

    if (!pickedYs.length) {
      return isFullLandscape ? ssDetectUnitSquareCells(imgObj, true) : { cells: [], cols: [], cardW: 0 };
    }

    // 3. 각 열 좌/우 프레임 미세 스냅 (±4px)
    const snappedCols = cols.map(col => {
      let lSum = 0, rSum = 0, cnt = 0;
      for (const ry of pickedYs) {
        const yA = ry + Math.round(bestCW * 0.25), yB = ry + Math.round(bestCW * 0.70);
        for (let y = yA; y <= yB; y += 4) {
          let lx = col.x;
          for (let x = Math.max(roiX1, col.x - 5); x < col.x + Math.round(col.w * 0.20); x++) {
            if (isCardBright(x, y)) { lx = x; break; }
          }
          let rx = col.x + col.w;
          for (let x = Math.min(roiX2, col.x + col.w + 5); x > col.x + Math.round(col.w * 0.80); x--) {
            if (isCardBright(x, y)) { rx = x; break; }
          }
          if (rx - lx >= bestCW * 0.88 && rx - lx <= bestCW * 1.12) {
            lSum += lx; rSum += rx; cnt++;
          }
        }
      }
      if (cnt >= 3) {
        const nx = Math.round(lSum / cnt);
        return { x: nx, w: Math.round(rSum / cnt) - nx };
      }
      return col;
    });
    const finalCardW = Math.round(snappedCols.reduce((a, c) => a + c.w, 0) / snappedCols.length);

    // 4. 하단 테두리 스냅 + 중앙 높이 통일
    const botHeights = [];
    const refinedRows = pickedYs.map(ry => {
      const bMin = ry + Math.round(finalCardW * 0.94), bMax = Math.min(h - 5, ry + Math.round(finalCardW * 1.07));
      let bestYb = ry + finalCardW, bestBSc = -1;
      for (let yb = bMin; yb <= bMax; yb++) {
        const scB = rowBorder[yb] * 1.8 + (rowGap[yb + 2] + rowGap[yb + 3]) * 1.4;
        if (scB > bestBSc) { bestBSc = scB; bestYb = yb; }
      }
      botHeights.push(bestYb - ry + 1);
      return { ry, yb: bestYb };
    });
    botHeights.sort((a, b) => a - b);
    const medCardH = Math.max(
      Math.round(finalCardW * 0.96),
      Math.min(Math.round(finalCardW * 1.06), botHeights[Math.floor(botHeights.length / 2)] || finalCardW)
    );

    const cells = [];
    refinedRows.forEach((row, rIdx) => {
      const exactY = Math.max(0, Math.round((row.ry + (row.yb - medCardH + 1)) * 0.5));
      if (exactY + medCardH > roiY2 + 8) return;
      snappedCols.forEach((col, cIdx) => {
        let hit = 0, tot = 0;
        for (let y = exactY + 5; y < exactY + medCardH - 5; y += 3) {
          for (let x = col.x + 5; x < col.x + col.w - 5; x += 3) {
            if (isCardBright(x, y)) hit++;
            tot++;
          }
        }
        if (hit / Math.max(1, tot) >= 0.30) {
          cells.push({ rIdx, cIdx, x: col.x, y: exactY, w: col.w, h: medCardH });
        }
      });
    });

    if (cells.length < 2 && isFullLandscape) return ssDetectUnitSquareCells(imgObj, true);
    return { cells, cols: snappedCols, cardW: finalCardW };
  }

  // ★ 돌파(0~10돌)·각성(1~3각) 11-가설 대칭 슬롯 판별기 (하단 게이지 바 완전 배제 + 0.80~0.96 별 띠 정밀 타격)
  function ssDetectUnitStars(imgObj, cell) {
    const { data, w, canvas } = imgObj;
    const borderSt = ssSampleBorderStats(data, w, cell);
    const frameH = borderSt.domH;

    const fx1 = Math.round(cell.x + cell.w * 0.20), fx2 = Math.round(cell.x + cell.w * 0.80);
    let innerBotY = Math.round(cell.y + cell.h * 0.965);
    const minBotClamp = Math.round(cell.y + cell.h * 0.935);
    for (let y = cell.y + cell.h - 1; y >= minBotClamp; y--) {
      let frameLike = 0, tot = 0;
      for (let x = fx1; x < fx2; x += 2) {
        const i = (y * w + x) * 4;
        const hsv = ssRgbToHsv(data[i], data[i + 1], data[i + 2]);
        const dH = Math.min(Math.abs(hsv.h - frameH), 360 - Math.abs(hsv.h - frameH));
        if (hsv.s >= 0.25 && hsv.v >= 0.28 && dH <= 20) frameLike++;
        tot++;
      }
      if (frameLike / Math.max(1, tot) >= 0.62) innerBotY = y - 1;
      else break;
    }

    const sy1 = Math.round(cell.y + cell.h * 0.795);
    const sy2 = Math.max(sy1 + 5, Math.min(Math.round(cell.y + cell.h * 0.965), innerBotY));
    const sx1 = Math.round(cell.x + cell.w * 0.08);
    const sx2 = Math.round(cell.x + cell.w * 0.92);
    const sw = Math.max(12, sx2 - sx1);
    const sh = Math.max(5, sy2 - sy1);

    const pGrid = new Uint8Array(sw * sh);
    const bGrid = new Uint8Array(sw * sh);
    const yGrid = new Uint8Array(sw * sh);
    const rowSum = new Int32Array(sh);

    for (let ry = 0; ry < sh; ry++) {
      const py = sy1 + ry;
      for (let rx = 0; rx < sw; rx++) {
        const px = sx1 + rx;
        const i = (py * w + px) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const hsv = ssRgbToHsv(r, g, b);
        const idx = ry * sw + rx;

        const isPurple = (
          hsv.h >= 266 && hsv.h <= 338 && hsv.v >= 0.48 &&
          ((hsv.s >= 0.30 && b >= 135 && r >= 110 && (b - g) >= 30) ||
           (hsv.s >= 0.15 && b >= 215 && r >= 195 && g < 215))
        );
        const isBlue = !isPurple && (
          hsv.h >= 180 && hsv.h <= 228 && hsv.v >= 0.58 &&
          ((hsv.s >= 0.38 && b >= 155 && g >= 100 && (b - r) >= 44) ||
           (hsv.s >= 0.18 && b >= 225 && g >= 210 && r < 200))
        );
        const isYellow = !isPurple && !isBlue && (
          hsv.h >= 36 && hsv.h <= 64 && hsv.v >= 0.68 &&
          ((hsv.s >= 0.42 && r >= 185 && g >= 142 && b <= 122 && (g / Math.max(1, r)) >= 0.70) ||
           (hsv.s >= 0.18 && r >= 230 && g >= 212 && b < 200))
        );

        if (isPurple) { pGrid[idx] = 1; rowSum[ry]++; }
        else if (isBlue) { bGrid[idx] = 1; rowSum[ry]++; }
        else if (isYellow) { yGrid[idx] = 1; rowSum[ry]++; }
      }
    }

    const bandH = Math.max(4, Math.min(sh, Math.round(cell.h * 0.105)));
    let bestBandY = Math.max(0, Math.floor((sh - bandH) / 2)), bestBandSum = -1;
    for (let y = 0; y <= sh - bandH; y++) {
      let s = 0;
      for (let k = 0; k < bandH; k++) s += rowSum[y + k];
      if (s > bestBandSum) { bestBandSum = s; bestBandY = y; }
    }

    const starCropUrl = ssCropThumbDataUrl(canvas, { x: sx1, y: sy1, w: sw, h: sh }, 110, 22);

    if (bestBandSum < Math.max(6, bandH * 1.0)) {
      return { brk: 0, awk: 0, starKind: 'none', starCropUrl };
    }

    const fillAt = (grid, xCenter, rad) => {
      const a = Math.max(0, Math.round(xCenter - rad));
      const b = Math.min(sw - 1, Math.round(xCenter + rad));
      let hit = 0, tot = 0;
      for (let ry = bestBandY; ry < bestBandY + bandH; ry++) {
        for (let rx = a; rx <= b; rx++) {
          if (grid[ry * sw + rx]) hit++;
          tot++;
        }
      }
      return hit / Math.max(1, tot);
    };

    const cxLocal = sw * 0.5;
    const pitchList = [sw * 0.165, sw * 0.182, sw * 0.198];

    // 1) 각성 보라별 (1~3각성) 가설 검정
    let bestAwk = 0, bestAwkScore = 0.08;
    for (const pitch of pitchList) {
      const rad = pitch * 0.43;
      for (let k = 1; k <= 3; k++) {
        let minP = 1, sumP = 0, sumOther = 0;
        for (let i = 0; i < k; i++) {
          const xc = cxLocal + (i - (k - 1) / 2) * pitch;
          const pf = fillAt(pGrid, xc, rad);
          const of = fillAt(bGrid, xc, rad) + fillAt(yGrid, xc, rad);
          if (pf < minP) minP = pf;
          sumP += pf;
          sumOther += of;
        }
        const outL = fillAt(pGrid, cxLocal - (k / 2 + 0.5) * pitch, rad);
        const outR = fillAt(pGrid, cxLocal + (k / 2 + 0.5) * pitch, rad);
        if (minP >= 0.12 && sumP > sumOther * 1.15) {
          const sc = (sumP - k * 0.12) - (outL + outR) * 0.90 - sumOther * 0.4;
          if (sc > bestAwkScore) { bestAwkScore = sc; bestAwk = k; }
        }
      }
    }
    if (bestAwk > 0) {
      return { brk: 10, awk: bestAwk, starKind: 'awk', starCropUrl };
    }

    // 2) 돌파 1~10돌 통합 11-가설 검정
    let bestBrk = 0, bestBrkScore = 0.05;
    for (const pitch of pitchList) {
      const rad = pitch * 0.43;
      for (let k = 1; k <= 5; k++) {
        let minY = 1, sumY = 0, sumB = 0;
        for (let i = 0; i < k; i++) {
          const xc = cxLocal + (i - (k - 1) / 2) * pitch;
          const yf = fillAt(yGrid, xc, rad);
          const bf = fillAt(bGrid, xc, rad);
          if (yf < minY) minY = yf;
          sumY += yf;
          sumB += bf;
        }
        const outL = fillAt(yGrid, cxLocal - (k / 2 + 0.5) * pitch, rad) + fillAt(bGrid, cxLocal - (k / 2 + 0.5) * pitch, rad);
        const outR = fillAt(yGrid, cxLocal + (k / 2 + 0.5) * pitch, rad) + fillAt(bGrid, cxLocal + (k / 2 + 0.5) * pitch, rad);
        if (minY >= 0.13) {
          const sc = (sumY - k * 0.13) - (outL + outR) * 0.85 - sumB * 0.65;
          if (sc > bestBrkScore) { bestBrkScore = sc; bestBrk = k; }
        }
      }

      const bSlots = [0, 1, 2, 3, 4].map(s => fillAt(bGrid, cxLocal + (s - 2) * pitch, rad));
      const ySlots = [0, 1, 2, 3, 4].map(s => fillAt(yGrid, cxLocal + (s - 2) * pitch, rad));

      for (let nBlue = 1; nBlue <= 5; nBlue++) {
        let valid = true, sc = 0, blueHits = 0;
        for (let s = 0; s < 5; s++) {
          if (s < nBlue) {
            if (bSlots[s] >= 0.11) blueHits++;
            else if (nBlue < 5 || bSlots[s] < 0.07) valid = false;
            sc += (bSlots[s] * 1.15 - ySlots[s] * 0.55 - 0.12);
          } else {
            if (ySlots[s] < 0.11) valid = false;
            sc += (ySlots[s] - bSlots[s] * 0.55 - 0.12);
          }
        }
        if (nBlue === 5 && blueHits >= 4 && bSlots[0] >= 0.11 && bSlots[4] >= 0.11) valid = true;
        if (valid && sc > bestBrkScore) { bestBrkScore = sc; bestBrk = 5 + nBlue; }
      }
    }

    return {
      brk: bestBrk,
      awk: 0,
      starKind: bestBrk >= 6 ? 'blue' : (bestBrk >= 1 ? 'yellow' : 'none'),
      starCropUrl
    };
  }

  // ★ 32×32 고해상도 순수 중앙 원형 일러스트 특징 추출 (속성/E배지/Lv. 완전 회피 + 3중 상관 벡터)
  function ssExtractIconFeature(source, sx, sy, sw, sh) {
    const N = 32;
    const cv = document.createElement('canvas');
    cv.width = N; cv.height = N;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, N, N);
    let data;
    try { data = ctx.getImageData(0, 0, N, N).data; } catch (e) { return null; }

    const rgbVec = new Float32Array(N * N * 3);
    const hist = new Float32Array(28);
    const blocks = new Float32Array(16 * 3); // 4×4 공간 블록 평균 색상
    const blockCnt = new Float32Array(16);
    let sum = 0;

    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = (y * N + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const p = (y * N + x) * 3;
        rgbVec[p] = r; rgbVec[p + 1] = g; rgbVec[p + 2] = b;
        sum += r + g + b;

        const bi = (Math.floor(y / 8) * 4) + Math.floor(x / 8);
        blocks[bi * 3] += r; blocks[bi * 3 + 1] += g; blocks[bi * 3 + 2] += b;
        blockCnt[bi]++;

        const hsv = ssRgbToHsv(r, g, b);
        if (hsv.s > 0.20 && hsv.v > 0.15) hist[Math.floor(hsv.h / 15) % 24] += 1;
        else hist[24 + Math.min(3, Math.floor(hsv.v * 4))] += 0.7;
      }
    }

    const normArr = (arr) => {
      let m = 0;
      for (let i = 0; i < arr.length; i++) m += arr[i];
      m /= arr.length;
      let n = 0;
      for (let i = 0; i < arr.length; i++) { arr[i] -= m; n += arr[i] * arr[i]; }
      n = Math.sqrt(n) || 1;
      for (let i = 0; i < arr.length; i++) arr[i] /= n;
    };
    for (let bi = 0; bi < 16; bi++) {
      const c = Math.max(1, blockCnt[bi]);
      blocks[bi * 3] /= c; blocks[bi * 3 + 1] /= c; blocks[bi * 3 + 2] /= c;
    }
    normArr(rgbVec);
    normArr(blocks);
    let nh = 0;
    for (let i = 0; i < hist.length; i++) nh += hist[i] * hist[i];
    nh = Math.sqrt(nh) || 1;
    for (let i = 0; i < hist.length; i++) hist[i] /= nh;

    return { rgbVec, blocks, hist };
  }

  function ssCompareIconFeat(f1, f2) {
    if (!f1 || !f2) return 0;
    let d1 = 0, d2 = 0, d3 = 0;
    for (let i = 0; i < f1.rgbVec.length; i++) d1 += f1.rgbVec[i] * f2.rgbVec[i];
    for (let i = 0; i < f1.blocks.length; i++) d2 += f1.blocks[i] * f2.blocks[i];
    for (let i = 0; i < f1.hist.length; i++) d3 += f1.hist[i] * f2.hist[i];
    return d1 * 0.45 + d2 * 0.30 + d3 * 0.25;
  }

  function ssCropThumbDataUrl(canvas, cell, targetW = 64, targetH = 64) {
    const cv = document.createElement('canvas');
    cv.width = targetW; cv.height = targetH;
    const ctx = cv.getContext('2d');
    ctx.drawImage(canvas, cell.x, cell.y, cell.w, cell.h, 0, 0, targetW, targetH);
    return cv.toDataURL('image/jpeg', 0.85);
  }

  async function ssLoadUnitTemplates(type) {
    if (SS_SCANNER.unitTemplateCache[type]) return SS_SCANNER.unitTemplateCache[type];
    const catalog = getScannerFullUnitCatalog(type);
    const map = new Map();
    const loadOne = (u) => new Promise(resolve => {
      if (!u.img) { resolve(); return; }
      const cands = [u.img, u.img.replace(/\.png$/i, '.jpg'), u.img.replace(/\.jpg$/i, '.png'), u.img.replace(/\.png$/i, '.PNG')];
      let tryIdx = 0;
      const attempt = () => {
        if (tryIdx >= cands.length) { resolve(); return; }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const w = img.naturalWidth, h = img.naturalHeight;
            // 중앙 원형 일러스트 영역만 크롭 (좌상단 속성 · 우상단 E배지 · 하단 Lv/별 완전 제외!)
            const feat = ssExtractIconFeature(img, w * 0.20, h * 0.14, w * 0.60, h * 0.52);
            if (feat) map.set(u.uid, feat);
          } catch (e) {}
          resolve();
        };
        img.onerror = () => { tryIdx++; attempt(); };
        img.src = cands[tryIdx];
      };
      attempt();
    });
    await Promise.all(catalog.map(loadOne));
    SS_SCANNER.unitTemplateCache[type] = map;
    return map;
  }

  async function scanUnitImages(imgObjs, type) {
    setScannerProgress(12, `${type === 'skill' ? '스킬' : '영웅'} 고해상도 아이콘 템플릿 로드 중...`, 'images/ 공식 아이콘 32×32 3중 특징 생성');
    const fullCat = getScannerFullUnitCatalog(type);
    const tplMap = await ssLoadUnitTemplates(type);
    const pageGroups = [];
    const debugCanvases = [];

    for (let fi = 0; fi < imgObjs.length; fi++) {
      setScannerProgress(20 + (fi / imgObjs.length) * 74, `${type === 'skill' ? '스킬' : '영웅'} 편성 창 정밀 분석 중 (${fi + 1}/${imgObjs.length}장)`, '모달 락온 + 전수 시퀀스 매칭 + 11-가설 대칭 별 판별');
      const imgObj = imgObjs[fi];
      const grid = ssDetectUnitSquareCells(imgObj, false);
      if (!grid.cells.length) continue;

      const obs = grid.cells.map(cell => {
        const border = ssSampleBorderStats(imgObj.data, imgObj.w, cell);
        const attrSt = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.02, cell.y + cell.h * 0.02, cell.x + cell.w * 0.22, cell.y + cell.h * 0.22, 1);
        const bodySt = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.20, cell.y + cell.h * 0.14, cell.x + cell.w * 0.80, cell.y + cell.h * 0.66, 2);
        const grade = ssClassifyUnitGrade(border);
        const attr = ssClassifyUnitAttr(attrSt);
        const starInfo = ssDetectUnitStars(imgObj, cell);
        const feat = ssExtractIconFeature(imgObj.canvas, cell.x + cell.w * 0.20, cell.y + cell.h * 0.14, cell.w * 0.60, cell.h * 0.52);
        const owned = bodySt.v >= 0.26;
        const cropUrl = ssCropThumbDataUrl(imgObj.canvas, cell, 64, 64);
        return { cell, gPos: cell.rIdx * 4 + cell.cIdx, grade, attr, starInfo, feat, owned, cropUrl };
      });

      const dbgBoxes = [];
      let bestOff = 0;
      if (!SS_SCANNER.opts.unitAutoMode) {
        const sIdx = Math.max(0, Math.min(fullCat.length - 1, SS_SCANNER.opts.manualStartIdx || 0));
        const eIdx = Math.max(sIdx, Math.min(fullCat.length - 1, SS_SCANNER.opts.manualEndIdx || (fullCat.length - 1)));
        const maxGPos = obs.length ? Math.max(...obs.map(o => o.gPos)) : 0;

        if (fi === 0) {
          bestOff = sIdx;
        } else if (fi === imgObjs.length - 1) {
          bestOff = Math.max(sIdx, eIdx - maxGPos);
        } else {
          let bestSc = -1e9;
          const prevEnd = (pageGroups[fi - 1]?.startOff || sIdx) + 4;
          for (let off = sIdx; off <= Math.max(sIdx, eIdx - maxGPos); off++) {
            let sc = -Math.abs(off - prevEnd) * 0.05;
            for (const o of obs) {
              const ref = fullCat[off + o.gPos];
              if (!ref) { sc -= 4; continue; }
              sc += (ref.grade === o.grade) ? 3.0 : -3.0;
              sc += (ref.attr === o.attr) ? 2.5 : -1.0;
              const tFeat = tplMap.get(ref.uid);
              if (tFeat && o.feat) sc += ssCompareIconFeat(tFeat, o.feat) * 9.0;
            }
            if (sc > bestSc) { bestSc = sc; bestOff = off; }
          }
        }
        obs.forEach(o => {
          const cIdx = bestOff + o.gPos;
          const ref = (cIdx <= eIdx) ? fullCat[cIdx] : null;
          if (!ref || ref.isLow || !o.owned) {
            dbgBoxes.push({ ...o.cell, color: '#64748b', label: ref?.isLow ? '하급SKIP' : '범위외' });
            return;
          }
          const tag = o.starInfo.awk > 0 ? `${o.starInfo.awk}각` : `${o.starInfo.brk}돌`;
          dbgBoxes.push({ ...o.cell, color: '#34d399', label: `${ref.cleanName.slice(0, 3)} ${tag}` });
        });
      } else {
        // ★ off += 1 전수 시퀀스 매칭 (1번 카드부터 마지막 카드까지 images/ 3중 특징 + 속성 + 등급 총합 최고점 락온!)
        let bestSc = -1e9;
        for (let off = 0; off < fullCat.length; off++) {
          let sc = (off % 4 === 0) ? 0.6 : 0; // 기본 4열 정렬 미세 가산
          for (const o of obs) {
            const cIdx = off + o.gPos;
            if (cIdx >= fullCat.length) { sc -= 6.0; continue; }
            const ref = fullCat[cIdx];
            sc += (ref.grade === o.grade) ? 3.2 : -3.5;
            sc += (ref.attr === o.attr) ? 2.8 : -1.2;
            const tFeat = tplMap.get(ref.uid);
            if (tFeat && o.feat) sc += ssCompareIconFeat(tFeat, o.feat) * 10.5;
          }
          if (sc > bestSc) { bestSc = sc; bestOff = off; }
        }
        obs.forEach(o => {
          const ref = fullCat[bestOff + o.gPos];
          if (!ref || ref.isLow || !o.owned) {
            dbgBoxes.push({ ...o.cell, color: '#64748b', label: ref?.isLow ? '하급SKIP' : '미보유' });
            return;
          }
          const tag = o.starInfo.awk > 0 ? `${o.starInfo.awk}각` : `${o.starInfo.brk}돌`;
          dbgBoxes.push({ ...o.cell, color: '#34d399', label: `${ref.cleanName.slice(0, 3)} ${tag}` });
        });
      }

      pageGroups.push({ pageIdx: fi, startOff: bestOff, obs, firstCropUrl: obs[0]?.cropUrl || '' });
      debugCanvases.push(ssMakeDebugCanvas(imgObj, dbgBoxes));
    }

    const resObj = { type, pageGroups, items: [], debugCanvases };
    ssRebuildUnitItemsFromPageGroups(resObj);
    return resObj;
  }

  function ssRebuildUnitItemsFromPageGroups(resObj) {
    const fullCat = getScannerFullUnitCatalog(resObj.type);
    const tplMap = SS_SCANNER.unitTemplateCache[resObj.type] || new Map();
    const map = new Map();
    (resObj.pageGroups || []).forEach(pg => {
      pg.obs.forEach(o => {
        if (!o.owned) return;
        const ref = fullCat[pg.startOff + o.gPos] || null;
        if (!ref || ref.isLow) return;
        const tf = tplMap.get(ref.uid);
        const conf = (tf && o.feat) ? ssCompareIconFeat(tf, o.feat) : 0.75;
        const prev = map.get(ref.uid);
        if (!prev || conf > prev.conf) {
          map.set(ref.uid, {
            unit: ref, brk: o.starInfo.brk, awk: o.starInfo.awk,
            conf, cropUrl: o.cropUrl, starCropUrl: o.starInfo.starCropUrl || ''
          });
        }
      });
    });
    resObj.items = Array.from(map.values());
  }

  function ssShiftUnitPageStart(pageIdx, newStartIdx) {
    const res = SS_SCANNER.results;
    if (!res || !res.pageGroups || !res.pageGroups[pageIdx]) return;
    res.pageGroups[pageIdx].startOff = Math.max(0, parseInt(newStartIdx, 10) || 0);
    ssRebuildUnitItemsFromPageGroups(res);
    renderScannerReviewStep();
  }

  // ==================== [모드 4] 소울커넥트 보유 보석 스캐너 ([보석]탭 기준 2×4 완벽 락온 + 3-Pass 다수결 OCR) ====================
  function ssClassifyGemTier(iconSt, hasAmpLine) {
    const h = iconSt.domH;
    if (h >= 86 && h <= 156 && iconSt.g > iconSt.b + 14 && iconSt.g > iconSt.r + 14) return 'skip_mid';
    if ((h >= 157 && h <= 208) || (iconSt.g >= 115 && iconSt.b >= 145 && iconSt.g > iconSt.r * 1.15)) return 'ancient';
    if (h >= 209 && h <= 252) return hasAmpLine ? 'ancient' : 'advanced';
    if (h >= 253 && h <= 322) return 'unique';
    if (h <= 25 || h >= 323) return 'mythic';
    if (h >= 26 && h <= 68) {
      return (iconSt.v >= 0.44 && iconSt.r >= 145) ? 'legend' : 'skip_low';
    }
    return hasAmpLine ? 'ancient' : 'skip_low';
  }

  // 카드 좌하단 내부에서 [초록 사슬 🔗]과 [노랑 P 🅿️] 원형 배지 중심을 정밀 탐색 (못 찾으면 고정 비율 폴백)
  function ssFindGemAnchorInCard(imgObj, cell) {
    const { data, w } = imgObj;
    const x1 = Math.max(0, Math.round(cell.x + cell.w * 0.01));
    const x2 = Math.min(w - 1, Math.round(cell.x + cell.w * 0.36));
    const y1 = Math.max(0, Math.round(cell.y + cell.h * 0.72));
    const y2 = Math.min(imgObj.h - 1, Math.round(cell.y + cell.h * 0.98));

    let gX = 0, gY = 0, gCnt = 0, gMinX = x2, gMaxX = x1;
    let yX = 0, yY = 0, yCnt = 0, yMinX = x2, yMaxX = x1;

    for (let y = y1; y <= y2; y++) {
      for (let x = x1; x <= x2; x++) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if (Math.max(r, g, b) < 75) continue;
        const hsv = ssRgbToHsv(r, g, b);
        if (x < cell.x + cell.w * 0.14 && hsv.h >= 82 && hsv.h <= 155 && hsv.s >= 0.28 && hsv.v >= 0.28 && g >= r + 16 && g >= b + 12) {
          gX += x; gY += y; gCnt++;
          if (x < gMinX) gMinX = x; if (x > gMaxX) gMaxX = x;
        } else if (x >= cell.x + cell.w * 0.14 && x <= cell.x + cell.w * 0.29 && hsv.h >= 28 && hsv.h <= 66 && hsv.s >= 0.34 && hsv.v >= 0.42 && r >= 130 && g >= 90 && (r - b) >= 52) {
          yX += x; yY += y; yCnt++;
          if (x < yMinX) yMinX = x; if (x > yMaxX) yMaxX = x;
        }
      }
    }

    const defCx = cell.x + cell.w * 0.068;
    const defPx = cell.x + cell.w * 0.214;
    const defAy = cell.y + cell.h * 0.855;
    const defR  = cell.w * 0.036;

    const cx = gCnt >= 12 ? (gX / gCnt) : defCx;
    const px = yCnt >= 12 ? (yX / yCnt) : defPx;
    const ay = (gCnt >= 12 && yCnt >= 12) ? ((gY / gCnt + yY / yCnt) * 0.5)
      : (yCnt >= 12 ? (yY / yCnt) : (gCnt >= 12 ? (gY / gCnt) : defAy));
    const rG = gCnt >= 12 ? Math.max(defR * 0.72, Math.min(defR * 1.25, (gMaxX - gMinX + 1) * 0.50)) : defR;
    const rY = yCnt >= 12 ? Math.max(defR * 0.72, Math.min(defR * 1.25, (yMaxX - yMinX + 1) * 0.50)) : defR;
    return { cx, px, ay, rG, rY, D: Math.max(cell.w * 0.12, px - cx) };
  }

  // ★ 우측 상단 순백색 [보석] 탭 버튼 100% 락온 -> [코어|보석] 2열 × 4줄 정밀 카드 검출 (1줄 누락·하단 밀림 0%!)
  function ssDetectGemCardsByAnchors(imgObj) {
    const { data, w, h } = imgObj;
    const tb = ssTrimLetterbox(imgObj);
    const isFullLandscape = (tb.w / Math.max(1, tb.h)) >= 1.20;

    if (isFullLandscape) {
      // 1. 우측 상단 순백색 [보석] 선택 탭 버튼 검출 (화면에서 유일한 밝은 백색 대형 사각형!)
      const tx1 = tb.x1 + Math.floor(tb.w * 0.72), tx2 = tb.x1 + Math.floor(tb.w * 0.98);
      const ty1 = tb.y1 + Math.floor(tb.h * 0.04), ty2 = tb.y1 + Math.floor(tb.h * 0.28);

      const isTabWhite = (x, y) => {
        const i = (y * w + x) * 4;
        return data[i] >= 198 && data[i + 1] >= 198 && data[i + 2] >= 210;
      };

      const yWhiteCnt = new Int32Array(h);
      for (let y = ty1; y <= ty2; y++) {
        let c = 0;
        for (let x = tx1; x <= tx2; x += 2) if (isTabWhite(x, y)) c++;
        yWhiteCnt[y] = c * 2;
      }

      // 가로 폭이 tb.w * 0.12 이상 연속으로 하얀 행 구간 찾기
      const minTabW = Math.round(tb.w * 0.12);
      let tabTop = -1, tabBot = -1, curS = -1;
      for (let y = ty1; y <= ty2 + 1; y++) {
        const on = (y <= ty2) && (yWhiteCnt[y] >= minTabW);
        if (on && curS === -1) curS = y;
        else if (!on && curS !== -1) {
          if (y - curS >= Math.max(12, Math.round(tb.h * 0.032))) {
            tabTop = curS; tabBot = y - 1; break;
          }
          curS = -1;
        }
      }

      if (tabTop !== -1 && tabBot > tabTop) {
        const midTabY = Math.round((tabTop + tabBot) * 0.5);
        let tabLeft = tx1, tabRight = tx2;
        while (tabLeft < tx2 && !isTabWhite(tabLeft, midTabY)) tabLeft++;
        while (tabRight > tabLeft && !isTabWhite(tabRight, midTabY)) tabRight--;
        const tabW = tabRight - tabLeft + 1;

        if (tabW >= tb.w * 0.12 && tabW <= tb.w * 0.24) {
          // 2. [보석] 탭 폭(tabW) 기준으로 2열 X좌표 확정 ([코어] 탭 = 1열, [보석] 탭 = 2열!)
          const colGapX = Math.max(4, Math.round(tabW * 0.036));
          const col2X = tabLeft;
          const col1X = Math.max(tb.x1, tabLeft - tabW - colGapX);
          const cardW = tabW;

          // 3. 하단 [장착] 회색 버튼 상단선 검출 (4줄 끝 ~1.90*cardW 이후부터, 10px 이상 연속된 두꺼운 버튼만 인정!)
          let panelBotY = Math.min(tb.y2, tabBot + Math.round(cardW * 2.15));
          const btnScanStart = tabBot + Math.round(cardW * 1.92);
          const btnScanEnd = Math.min(tb.y2, tabBot + Math.round(cardW * 2.75));
          let grayRun = 0;
          for (let y = btnScanStart; y <= btnScanEnd; y++) {
            let grayHit = 0, tot = 0;
            for (let x = Math.round(col2X + cardW * 0.25); x <= Math.round(col2X + cardW * 0.85); x += 2) {
              const i = (y * w + x) * 4;
              const r = data[i], g = data[i + 1], b = data[i + 2];
              if (r >= 95 && r <= 178 && g >= 100 && g <= 185 && b >= 110 && b <= 198 && Math.abs(r - b) < 35) grayHit++;
              tot++;
            }
            if (grayHit / Math.max(1, tot) >= 0.65) {
              grayRun++;
              if (grayRun >= 10) {
                panelBotY = (y - grayRun + 1) - Math.max(4, Math.round(cardW * 0.025));
                break;
              }
            } else {
              grayRun = 0;
            }
          }

          // 4. [보석] 탭 바로 아래 ~ panelBotY 구간에서 수평 카드 경계선 + 틈 4줄 주기 정밀 피팅!
          const listTopMin = tabBot + Math.max(4, Math.round(cardW * 0.04));
          const listBotMax = panelBotY;

          // 각 Y행에서 1열·2열 우측 내부(0.38~0.94)의 [밝은 파랑-회색 테두리선] 및 [어두운 행간 틈] 프로파일
          const rowBorder = new Float32Array(h);
          const rowDarkGap = new Float32Array(h);
          for (let y = listTopMin - 4; y <= Math.min(h - 1, listBotMax + 4); y++) {
            let bHit = 0, gHit = 0, tot = 0;
            for (const cx of [col1X, col2X]) {
              const xa = Math.round(cx + cardW * 0.38), xb = Math.round(cx + cardW * 0.94);
              for (let x = xa; x <= xb; x += 3) {
                const i = (y * w + x) * 4;
                const r = data[i], g = data[i + 1], b = data[i + 2];
                // 카드 테두리선(#3a587e 계열: b > r+20, b 90~165) vs 카드 사이 어두운 틈(b < 46)
                if (b >= r + 18 && b >= 85 && b <= 175 && g >= 58 && g <= 135) bHit++;
                if (r < 26 && g < 34 && b < 58) gHit++;
                tot++;
              }
            }
            rowBorder[y] = bHit / Math.max(1, tot);
            rowDarkGap[y] = gHit / Math.max(1, tot);
          }

          // 인게임 보석 카드 비율: cardH ≈ 0.444 * cardW, stepY ≈ 0.464 * cardW
          const minStepY = Math.round(cardW * 0.435);
          const maxStepY = Math.round(cardW * 0.495);
          let bestGridSc = -1e9, bestY0 = listTopMin + Math.round(cardW * 0.04), bestStepY = Math.round(cardW * 0.464), bestCardH = Math.round(cardW * 0.444);

          for (let stY = minStepY; stY <= maxStepY; stY += 1) {
            const cH = Math.max(10, stY - Math.max(3, Math.round(cardW * 0.018)));
            const y0Min = listTopMin;
            const y0Max = Math.min(listTopMin + Math.round(cardW * 0.22), listBotMax - stY * 3 - cH + 6);
            for (let y0 = y0Min; y0 <= y0Max; y0 += 1) {
              let sc = 0, rowsHit = 0;
              for (let k = 0; k < 4; k++) {
                const ry = y0 + k * stY;
                const yb = ry + cH - 1;
                if (yb > listBotMax + 4) break;
                rowsHit++;
                const topB = Math.max(rowBorder[ry], rowBorder[ry + 1]);
                const botB = Math.max(rowBorder[yb], rowBorder[yb - 1]);
                const gapAbove = (rowDarkGap[Math.max(0, ry - 2)] + rowDarkGap[Math.max(0, ry - 3)]) * 0.5;
                const gapBelow = (rowDarkGap[Math.min(h - 1, yb + 2)] + rowDarkGap[Math.min(h - 1, yb + 3)]) * 0.5;
                sc += topB * 2.2 + botB * 2.2 + gapAbove * 1.4 + gapBelow * 1.4;
              }
              if (rowsHit >= 3 && sc > bestGridSc) {
                bestGridSc = sc; bestY0 = y0; bestStepY = stY; bestCardH = cH;
              }
            }
          }

          // 5. 확정된 2열 × 온전한 행(보통 4줄 = 8칸) 카드 생성 (반쪽 잘린 5번째 줄 자동 제외!)
          const hasGemContent = (cx, cy, cw, ch) => {
            let bright = 0, dark = 0, tot = 0;
            const x1 = Math.round(cx + cw * 0.38), x2 = Math.round(cx + cw * 0.90);
            const y1 = Math.round(cy + ch * 0.08), y2 = Math.round(cy + ch * 0.48);
            for (let y = y1; y <= y2; y += 2) {
              for (let x = x1; x <= x2; x += 2) {
                const i = (y * w + x) * 4;
                if (data[i] > 140 && data[i + 1] > 140 && data[i + 2] > 140) bright++;
                else if (data[i] < 60 && data[i + 1] < 75 && data[i + 2] < 115) dark++;
                tot++;
              }
            }
            return (bright / Math.max(1, tot)) >= 0.03 && (dark / Math.max(1, tot)) >= 0.35;
          };

          const cells = [];
          for (let rIdx = 0; rIdx < 6; rIdx++) {
            const cy = bestY0 + rIdx * bestStepY;
            // 카드 전체(특히 하단 사슬/포인트 숫자 포함)가 [장착] 버튼 위쪽에 온전히 들어오는 줄만 채택!
            if (cy + bestCardH > listBotMax + 4) break;
            [col1X, col2X].forEach((cx, cIdx) => {
              const cell = { rIdx, cIdx, x: cx, y: cy, w: cardW, h: bestCardH };
              if (hasGemContent(cell.x, cell.y, cell.w, cell.h)) {
                cell.anchor = ssFindGemAnchorInCard(imgObj, cell);
                cells.push(cell);
              }
            });
          }
          if (cells.length >= 2) return cells;
        }
      }
    }

    // [폴백] 사용자가 보석 리스트만 잘라서(크롭해서) 올린 경우: 2열 주기 격자 검출
    const fallbackGrid = ssDetectPeriodicGridCore(imgObj, {
      roiX1: 0.01, roiX2: 0.99, roiY1: 0.01, roiY2: 0.99,
      nCols: 2, cardFillRatio: 0.92, rowThresh: 0.22,
      minH_ratio: 0.35, maxH_ratio: 0.65, estRowH_ratio: 0.46
    });
    return fallbackGrid.cells.map(c => ({ ...c, anchor: ssFindGemAnchorInCard(imgObj, c) }));
  }

  // 카드 우측 흰색 텍스트 줄 분리 (3줄=전설 이하 / 4줄=고대·신화)
  function ssSplitGemRightTextLines(imgObj, cell, cardBgLum) {
    const { data, w } = imgObj;
    const x1 = Math.max(0, Math.round(cell.x + cell.w * 0.37));
    const x2 = Math.min(w - 1, Math.round(cell.x + cell.w * 0.95));
    const y1 = Math.max(0, Math.round(cell.y + cell.h * 0.06));
    const y2 = Math.min(imgObj.h - 1, Math.round(cell.y + cell.h * 0.94));
    const rw = Math.max(1, x2 - x1);
    const thresh = Math.max(122, cardBgLum + 48);

    const rowCnt = new Int32Array(y2 - y1 + 1);
    const rowMinX = new Int32Array(y2 - y1 + 1).fill(x2);
    const rowMaxX = new Int32Array(y2 - y1 + 1).fill(x1);

    for (let y = y1; y <= y2; y++) {
      let c = 0;
      for (let x = x1; x <= x2; x++) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const lum = r * 0.299 + g * 0.587 + b * 0.114;
        if (lum >= thresh && (Math.max(r, g, b) - Math.min(r, g, b)) < 58) {
          c++;
          if (x < rowMinX[y - y1]) rowMinX[y - y1] = x;
          if (x > rowMaxX[y - y1]) rowMaxX[y - y1] = x;
        }
      }
      rowCnt[y - y1] = c;
    }

    const lines = [];
    let inRun = false, rStart = 0;
    for (let k = 0; k <= y2 - y1 + 1; k++) {
      const on = (k <= y2 - y1) && (rowCnt[k] >= 2);
      if (on && !inRun) { inRun = true; rStart = k; }
      else if (!on && inRun) {
        inRun = false;
        const rEnd = k - 1;
        if (rEnd - rStart + 1 >= 5) {
          let mnX = x2, mxX = x1;
          for (let t = rStart; t <= rEnd; t++) {
            if (rowMinX[t] < mnX) mnX = rowMinX[t];
            if (rowMaxX[t] > mxX) mxX = rowMaxX[t];
          }
          lines.push({
            y: Math.max(y1, y1 + rStart - 2),
            h: Math.min(y2 - (y1 + rStart - 2), (rEnd - rStart + 1) + 4),
            cyNorm: ((rStart + rEnd) * 0.5) / Math.max(1, y2 - y1),
            spanRatio: (mxX - mnX + 1) / rw
          });
        }
      }
    }

    const merged = [];
    for (const ln of lines) {
      const prev = merged[merged.length - 1];
      if (prev && (ln.y - (prev.y + prev.h)) <= 1) {
        const ny2 = Math.max(prev.y + prev.h, ln.y + ln.h);
        prev.h = ny2 - prev.y;
        prev.spanRatio = Math.max(prev.spanRatio, ln.spanRatio);
      } else {
        merged.push({ ...ln });
      }
    }
    return { lines: merged, x: x1, w: rw };
  }

  // 4배 확대 고대비 그레이스케일 반전 캔버스 (원형 배지 기하학적 소거 · 글자 획 손상 0%!)
  function ssBuildGrayscaleOcrCanvas(imgObj, rx, ry, rw, rh, cardBgLum = 40, loRatio = 0.44, circleMasks = null, scale = 4) {
    const sx = Math.max(0, Math.round(rx)), sy = Math.max(0, Math.round(ry));
    const sw = Math.max(4, Math.min(imgObj.w - sx, Math.round(rw)));
    const sh = Math.max(4, Math.min(imgObj.h - sy, Math.round(rh)));

    const tmp = document.createElement('canvas');
    tmp.width = sw; tmp.height = sh;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    tctx.drawImage(imgObj.canvas, sx, sy, sw, sh, 0, 0, sw, sh);
    const id = tctx.getImageData(0, 0, sw, sh);
    const d = id.data;

    let maxLum = 0;
    const lums = new Float32Array(sw * sh);
    const masked = new Uint8Array(sw * sh);

    for (let y = 0; y < sh; y++) {
      const gy = sy + y;
      for (let x = 0; x < sw; x++) {
        const gx = sx + x;
        const p = y * sw + x, i = p * 4;

        // 원형 배지 내부만 기하학적으로 정확히 소거 (숫자 왼쪽 획 보존!)
        let inCircle = false;
        if (circleMasks) {
          for (let m = 0; m < circleMasks.length; m++) {
            const cm = circleMasks[m];
            const dx = gx - cm.x, dy = gy - cm.y;
            if (dx * dx + dy * dy <= cm.r * cm.r) { inCircle = true; break; }
          }
        }
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        const sat = mx > 0 ? (mx - mn) / mx : 0;
        const lum = r * 0.299 + g * 0.587 + b * 0.114;
        lums[p] = lum;

        if (inCircle || (sat >= 0.42 && mx >= 95)) {
          masked[p] = 1;
        } else if (lum > maxLum) {
          maxLum = lum;
        }
      }
    }

    if (maxLum < cardBgLum + 42) return { canvas: null, hasInk: false, inkW: 0, inkH: 0 };

    const loCut = Math.min(maxLum - 22, Math.max(cardBgLum + 28, maxLum * loRatio));
    const hiCut = Math.max(loCut + 18, maxLum * 0.90);
    let minX = sw, maxX = -1, minY = sh, maxY = -1, inkPx = 0;

    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const p = y * sw + x, i = p * 4;
        let gray = 255;
        if (!masked[p] && lums[p] > loCut) {
          const t = Math.min(1, (lums[p] - loCut) / (hiCut - loCut));
          gray = Math.round(255 * (1 - t));
          if (gray < 145) {
            inkPx++;
            if (x < minX) minX = x; if (x > maxX) maxX = x;
            if (y < minY) minY = y; if (y > maxY) maxY = y;
          }
        }
        d[i] = d[i + 1] = d[i + 2] = gray;
        d[i + 3] = 255;
      }
    }

    if (inkPx < 5 || maxX < minX || maxY < minY) return { canvas: null, hasInk: false, inkW: 0, inkH: 0 };
    tctx.putImageData(id, 0, 0);

    const bx = Math.max(0, minX - 1), by = Math.max(0, minY - 1);
    const bw = Math.min(sw - bx, (maxX - minX + 1) + 2);
    const bh = Math.min(sh - by, (maxY - minY + 1) + 2);
    const pad = 32;
    const out = document.createElement('canvas');
    out.width = bw * scale + pad * 2;
    out.height = bh * scale + pad * 2;
    const octx = out.getContext('2d');
    octx.fillStyle = '#ffffff';
    octx.fillRect(0, 0, out.width, out.height);
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    octx.drawImage(tmp, bx, by, bw, bh, pad, pad, bw * scale, bh * scale);

    return { canvas: out, hasInk: true, inkW: maxX - minX + 1, inkH: maxY - minY + 1 };
  }

  // ★ 사슬(1~8) · 포인트(4~12) 3-Pass 다수결 투표 고정밀 인식 (7/6 -> 1 오독 원천 차단!)
  async function ssReadGemSmallNumber(imgObj, rx, ry, rw, rh, minV, maxV, cardBgLum, circleMasks, engWorker) {
    const parseVal = (raw) => {
      const clean = (raw || '').replace(/[^0-9]/g, '');
      if (!clean) return NaN;
      const n = parseInt(clean, 10);
      if (n >= minV && n <= maxV) return n;
      if (clean.length === 2) {
        const d2 = parseInt(clean[1], 10);
        if (d2 >= minV && d2 <= maxV) return d2;
        const d1 = parseInt(clean[0], 10);
        if (d1 >= minV && d1 <= maxV) return d1;
      }
      return NaN;
    };

    const votes = [];
    let lastPrep = null;
    const configs = [
      { lo: 0.35, psm: '8' },
      { lo: 0.46, psm: '8' },
      { lo: 0.55, psm: '10' }
    ];

    for (let ci = 0; ci < configs.length; ci++) {
      const cfg = configs[ci];
      const prep = ssBuildGrayscaleOcrCanvas(imgObj, rx, ry, rw, rh, cardBgLum, cfg.lo, circleMasks, 4);
      if (!prep.hasInk || !prep.canvas) continue;
      lastPrep = prep;
      if (!engWorker) continue;
      try {
        // 2자리(10~12) 후보면 PSM 10 대신 PSM 7 사용
        const usePsm = (cfg.psm === '10' && (prep.inkW / Math.max(1, prep.inkH)) >= 0.98) ? '7' : cfg.psm;
        await engWorker.setParameters({ tessedit_char_whitelist: '0123456789', tessedit_pageseg_mode: usePsm });
        const res = await engWorker.recognize(prep.canvas);
        const v = parseVal(res?.data?.text);
        if (!isNaN(v)) {
          // 1자리 폭이 충분히 넓은데 '1'로 오독된 경우 가중치 낮춤
          const wideCheck = (v === 1 && (prep.inkW / Math.max(1, prep.inkH)) > 0.62);
          votes.push({ v, conf: (res?.data?.confidence || 50) * (wideCheck ? 0.55 : 1.0) });
          // 앞 2회 결과가 일치하고 신뢰도가 높으면 3회차 생략(속도+정확도 동시 확보)
          if (votes.length === 2 && votes[0].v === votes[1].v && votes[0].conf >= 65) {
            return { val: votes[0].v, ok: true };
          }
        }
      } catch (e) {}
    }

    if (votes.length) {
      const scoreMap = new Map();
      votes.forEach(x => scoreMap.set(x.v, (scoreMap.get(x.v) || 0) + 100 + x.conf));
      let bestV = votes[0].v, bestS = -1;
      scoreMap.forEach((s, v) => { if (s > bestS) { bestS = s; bestV = v; } });
      return { val: bestV, ok: votes.length >= 2 || bestS >= 165 };
    }

    if (lastPrep && minV === 1 && (lastPrep.inkW / Math.max(1, lastPrep.inkH)) < 0.48) return { val: 1, ok: false };
    return { val: minV, ok: false };
  }

  // ★ 공% · 공증% 2-Pass 다수결 투표 고정밀 인식 (5,000 / 2,000 / 1,000 / 400 / 0 / X 정확 판별!)
  async function ssReadGemStatHybrid(imgObj, rx, ry, rw, rh, validValues, cardBgLum, engWorker) {
    const votes = [];
    for (const loRatio of [0.42, 0.56]) {
      const prep = ssBuildGrayscaleOcrCanvas(imgObj, rx, ry, rw, rh, cardBgLum, loRatio, null, 4);
      if (!prep.hasInk || !prep.canvas) continue;
      if (prep.inkW <= prep.inkH * 1.08) {
        votes.push({ v: 0, conf: 95 });
        continue;
      }
      if (!engWorker) continue;
      try {
        await engWorker.setParameters({ tessedit_char_whitelist: '0123456789,X', tessedit_pageseg_mode: '7' });
        const r = await engWorker.recognize(prep.canvas);
        const raw = (r?.data?.text || '').trim();
        if (/^[xX0]+$/.test(raw)) { votes.push({ v: 0, conf: 95 }); continue; }
        const hasComma = raw.includes(',');
        const clean = raw.replace(/[^0-9]/g, '');
        if (!clean) continue;
        let parsed = parseInt(clean, 10);
        if (validValues.includes(parsed)) {
          votes.push({ v: parsed, conf: r?.data?.confidence || 80 });
          if (votes.length === 2 && votes[0].v === votes[1].v) return parsed;
          continue;
        }
        if (hasComma && parsed < 1000 && validValues.includes(parsed * 10)) {
          votes.push({ v: parsed * 10, conf: 75 });
          continue;
        }
        let nearest = 0, bestDiff = 1e9;
        for (const vv of validValues) {
          if (vv === 0) continue;
          if (Math.abs(String(vv).length - clean.length) > 1) continue;
          const rel = Math.abs(vv - parsed) / vv;
          if (rel < 0.25 && rel < bestDiff) { bestDiff = rel; nearest = vv; }
        }
        if (nearest > 0) votes.push({ v: nearest, conf: 60 });
      } catch (e) {}
    }
    if (!votes.length) return 0;
    const scoreMap = new Map();
    votes.forEach(x => scoreMap.set(x.v, (scoreMap.get(x.v) || 0) + 100 + x.conf));
    let bestV = 0, bestS = -1;
    scoreMap.forEach((s, v) => { if (s > bestS) { bestS = s; bestV = v; } });
    return bestV;
  }

  async function scanGemImages(imgObjs) {
    const items = [];
    const debugCanvases = [];

    const VALID_GEM_ATK = [0, 10, 20, 40, 50, 80, 100, 160, 200, 250, 300, 400, 500, 800, 1000, 1600, 2000, 2500, 4000, 5000];
    const VALID_GEM_AMP = [0, 100, 200, 250, 400, 500, 800, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 10000];

    let engWorker = null;
    try { engWorker = await ssGetOcrWorker('eng'); } catch (e) { engWorker = null; }

    for (let fi = 0; fi < imgObjs.length; fi++) {
      setScannerProgress(16 + (fi / imgObjs.length) * 78, `보유 보석 고정밀 분석 중 (${fi + 1}/${imgObjs.length}장)`, '[보석]탭 기준 2×4 격자 락온 + 3-Pass 다수결 OCR');
      const imgObj = imgObjs[fi];
      const cells = ssDetectGemCardsByAnchors(imgObj);
      if (!cells.length) continue;

      const dbgBoxes = [];
      const rowMap = new Map(); // rIdx -> [gemObj, ...]

      for (const cell of cells) {
        const { cx, px, ay, rG, rY, D } = cell.anchor;

        const bgSample = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.40, cell.y + cell.h * 0.03, cell.x + cell.w * 0.92, cell.y + cell.h * 0.10, 2);
        const cardBgLum = Math.min(82, Math.max(18, bgSample.r * 0.3 + bgSample.g * 0.59 + bgSample.b * 0.11));

        const txtInfo = ssSplitGemRightTextLines(imgObj, cell, cardBgLum);
        const lines = txtInfo.lines;
        const ampLabelLine = lines.find(ln => ln.cyNorm >= 0.48 && ln.cyNorm <= 0.76 && ln.spanRatio >= 0.38);
        const hasAmpLine = Boolean(ampLabelLine) || lines.length >= 4;

        const iconSt = ssSampleRegionStats(
          imgObj.data, imgObj.w,
          cell.x + cell.w * 0.11, cell.y + cell.h * 0.22,
          cell.x + cell.w * 0.30, cell.y + cell.h * 0.62, 1
        );
        const tier = ssClassifyGemTier(iconSt, hasAmpLine);
        if (tier.startsWith('skip')) {
          dbgBoxes.push({ ...cell, color: '#64748b', label: '하/중SKIP' });
          continue;
        }

        const circleMasks = [
          { x: cx, y: ay, r: rG * 1.06 },
          { x: px, y: ay, r: rY * 1.06 }
        ];
        const cX1 = cx + rG * 0.85;
        const cW  = Math.max(12, (px - rY * 0.85) - cX1);
        const pX1 = px + rY * 0.85;
        const pW  = Math.max(14, Math.min(cell.x + cell.w * 0.375, px + D * 1.15) - pX1);
        const nY1 = ay - D * 0.36, nH = D * 0.72;

        const cRes = await ssReadGemSmallNumber(imgObj, cX1, nY1, cW, nH, 1, 8, cardBgLum, circleMasks, engWorker);
        const pRes = await ssReadGemSmallNumber(imgObj, pX1, nY1, pW, nH, 4, 12, cardBgLum, circleMasks, engWorker);

        let atkBox = { y: cell.y + cell.h * 0.26, h: cell.h * 0.22 };
        let ampBox = null;
        if (lines.length >= 4) {
          atkBox = lines[1];
          ampBox = lines[3];
        } else if (lines.length === 3) {
          atkBox = lines[1];
          ampBox = hasAmpLine ? lines[2] : null;
        } else if (lines.length === 2) {
          atkBox = lines[1];
        }

        const atk = await ssReadGemStatHybrid(imgObj, txtInfo.x, atkBox.y, txtInfo.w, atkBox.h, VALID_GEM_ATK, cardBgLum, engWorker);
        const amp = (hasAmpLine && ampBox)
          ? await ssReadGemStatHybrid(imgObj, txtInfo.x, ampBox.y, txtInfo.w, Math.min(ampBox.h, (cell.y + cell.h - 2) - ampBox.y), VALID_GEM_AMP, cardBgLum, engWorker)
          : 0;

        const finalAmp = (tier === 'ancient' || tier === 'mythic') ? amp : 0;
        const lowConf = (!cRes.ok || !pRes.ok);
        const tierShort = { ancient:'고대', mythic:'신화', legend:'전설', unique:'특급', advanced:'상급' }[tier] || tier;
        const cropUrl = ssCropThumbDataUrl(imgObj.canvas, cell, 190, 88);
        const gemObj = {
          id: `ssg_${Date.now()}_${fi}_${cell.rIdx}_${cell.cIdx}`,
          tier, chain: cRes.val, pt: pRes.val, atk, amp: finalAmp, lowConf, cropUrl,
          _cell: cell, _tierShort: tierShort
        };
        if (!rowMap.has(cell.rIdx)) rowMap.set(cell.rIdx, []);
        rowMap.get(cell.rIdx).push(gemObj);
      }

      const curRows = Array.from(rowMap.keys()).sort((a, b) => a - b).map(rk => rowMap.get(rk));

      curRows.forEach(rowArr => {
        rowArr.forEach(g => {
          const { _cell, _tierShort, ...cleanGem } = g;
          items.push(cleanGem);
          dbgBoxes.push({ ..._cell, color: g.lowConf ? '#f59e0b' : '#34d399', label: `${_tierShort} ${g.chain}/${g.pt}P` });
        });
      });

      debugCanvases.push(ssMakeDebugCanvas(imgObj, dbgBoxes));
    }

    return { type: 'gem', items, debugCanvases };
  }

  // ==================== 메인 실행 파이프라인 & 3단계 검수 UI ====================
  async function runScreenshotScannerPipeline() {
    if (!SS_SCANNER.files.length) return;
    document.getElementById('ss_step1_upload').style.display = 'none';
    document.getElementById('ss_step2_progress').style.display = 'block';
    document.getElementById('ss_step3_review').style.display = 'none';
    setScannerProgress(5, '업로드된 이미지 불러오는 중...', `총 ${SS_SCANNER.files.length}장`);

    try {
      const imgObjs = [];
      for (let i = 0; i < SS_SCANNER.files.length; i++) {
        imgObjs.push(await ssLoadImageToCanvas(SS_SCANNER.files[i].url, 2400));
      }

      let res = null;
      if (SS_SCANNER.mode === 'core') res = await scanCoreImages(imgObjs);
      else if (SS_SCANNER.mode === 'rune') res = await scanRuneImages(imgObjs);
      else if (SS_SCANNER.mode === 'skill' || SS_SCANNER.mode === 'hero') res = await scanUnitImages(imgObjs, SS_SCANNER.mode);
      else if (SS_SCANNER.mode === 'gem') res = await scanGemImages(imgObjs);
      else if (SS_SCANNER.mode === 'magicstone') res = await scanMagicStoneImages(imgObjs);

      SS_SCANNER.results = res;
      SS_SCANNER.debugCanvases = res?.debugCanvases || [];
      setScannerProgress(100, '분석 완료!', '검수 화면을 생성하고 있습니다');

      document.getElementById('ss_step2_progress').style.display = 'none';
      document.getElementById('ss_step3_review').style.display = 'block';
      renderScannerReviewStep();
      showGlobalCopyToast('스캔이 완료되었습니다!', '아래 검수 목록을 확인한 뒤 인벤토리에 일괄 반영해 주세요.');
    } catch (err) {
      alert('이미지 분석 중 오류가 발생했습니다: ' + (err?.message || err));
      resetScannerToStep1(false);
    }
  }

  function renderScannerReviewStep() {
    const res = SS_SCANNER.results;
    const body = document.getElementById('ss_review_body');
    const titleEl = document.getElementById('ss_rev_summary_title');
    const dbgRow = document.getElementById('ss_debug_preview_row');
    const dbgWrap = document.getElementById('ss_debug_canvas_wrap');
    if (dbgRow) {
      dbgRow.innerHTML = '';
      SS_SCANNER.debugCanvases.forEach(cv => dbgRow.appendChild(cv));
    }
    if (dbgWrap) {
      dbgWrap.style.display = SS_SCANNER.debugCanvases.length ? 'block' : 'none';
    }
    if (!res || !body) return;

    if (res.type === 'skill' || res.type === 'hero') {
      const tpKr = res.type === 'skill' ? '스킬' : '영웅';
      const catalog = getUnionCatalog(res.type);
      titleEl.innerText = `${tpKr} ${res.items.length}종 인식 완료 (1클릭 보정 가능)`;
      if (!res.items.length) {
        body.innerHTML = `<div style="padding:20px; text-align:center; color:#fca5a5;">인식된 특급~신화 ${tpKr}이 없습니다. [감지 격자 보기]를 확인하거나 [편성 ▸ ${tpKr} ▸ ALL 탭] 화면인지 확인해 주세요.</div>`;
        return;
      }

      const fullCat = getScannerFullUnitCatalog(res.type);
      const pageShiftHtml = (SS_SCANNER.opts.useSeqOrder && res.pageGroups && res.pageGroups.length)
        ? `<div style="background:#0b1120; border:1.5px solid #38bdf8; border-radius:10px; padding:9px 12px; margin-bottom:10px;">
            <div style="font-size:11.5px; font-weight:900; color:#7dd3fc; margin-bottom:6px;">스샷별 1번 칸(맨 좌측 상단) 시작 위치 맞춤 — 1개만 맞추면 해당 스샷 전체 카드가 자동 정렬됩니다</div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${res.pageGroups.map((pg, pi) => `
                <div style="display:inline-flex; align-items:center; gap:6px; background:#131d33; border:1px solid #334155; border-radius:8px; padding:4px 8px;">
                  ${pg.firstCropUrl ? `<img src="${pg.firstCropUrl}" style="width:28px; height:28px; border-radius:5px; object-fit:cover; border:1px solid #fde047;">` : ''}
                  <span style="font-size:11px; font-weight:900; color:#fde047; white-space:nowrap;">스샷 #${pi + 1} 첫 칸:</span>
                  <select onchange="ssShiftUnitPageStart(${pi}, this.value)" style="width:auto; max-width:170px; padding:3px 6px; font-size:11.5px; font-weight:800;">
                    ${fullCat.map((u, ci) => `<option value="${ci}" ${pg.startOff === ci ? 'selected' : ''}>${ci % 4 === 0 ? '★ ' : ''}[${getGradeKrName(u.grade)}] ${u.cleanName}</option>`).join('')}
                  </select>
                </div>`).join('')}
            </div>
          </div>`
        : '';

      body.innerHTML = `${pageShiftHtml}<div class="ss-review-grid">${res.items.map((it, idx) => {
        const opts = catalog.map(c => `<option value="${c.uid}" ${c.uid === it.unit.uid ? 'selected' : ''}>[${getGradeKrName(c.grade)}] ${ssGetCleanUnitName(c.name)}</option>`).join('');
        const warn = it.conf < 0.45;
        return `<div class="ss-rev-card ${warn ? 'is-warn' : ''}">
          <div style="display:flex; align-items:center; gap:7px;">
            ${it.cropUrl ? `<img src="${it.cropUrl}" class="ss-crop-mini" alt="원본">` : ''}
            <select onchange="ssEditUnitResult(${idx},'uid',this.value)" style="flex:1; min-width:0; padding:4px 6px; font-size:12px; font-weight:800;">${opts}</select>
            <button type="button" onclick="ssRemoveResultItem(${idx})" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; border-radius:6px; padding:4px 7px; font-size:11px; font-weight:900; cursor:pointer;">✕</button>
          </div>
          ${it.starCropUrl ? `<img src="${it.starCropUrl}" class="ss-crop-star" alt="별 스캔 영역" title="실제 별 판별에 사용된 크롭 영역">` : ''}
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px;">
            <select onchange="ssEditUnitResult(${idx},'brk',this.value)" style="padding:4px; font-size:11.5px; font-weight:800; color:#fde047;">
              ${Array.from({ length: 11 }, (_, b) => `<option value="${b}" ${it.brk === b ? 'selected' : ''}>${b}돌파</option>`).join('')}
            </select>
            <select onchange="ssEditUnitResult(${idx},'awk',this.value)" style="padding:4px; font-size:11.5px; font-weight:800; color:#f0abfc;">
              ${[0, 1, 2, 3].map(a => `<option value="${a}" ${it.awk === a ? 'selected' : ''}>${a === 0 ? '미각성' : a + '각성'}</option>`).join('')}
            </select>
          </div>
        </div>`;
      }).join('')}</div>`;
      return;
    }

    if (res.type === 'rune') {
      const ownedCnt = res.items.filter(x => x.owned).length;
      titleEl.innerText = `룬 ${res.items.length}칸 스캔 완료 (보유 ${ownedCnt}개 · 미보유 ${res.items.length - ownedCnt}개)`;
      body.innerHTML = `<div style="display:flex; flex-wrap:wrap; gap:6px; max-height:360px; overflow-y:auto; padding:4px;">${res.items.map((it, idx) => `
        <div class="ss-rev-chip ${it.owned ? `is-on t-${it.rune.tier}` : ''}" onclick="ssToggleRuneResult(${idx})">
          <span class="grade-badge ${getRuneTierBadgeClass(it.rune.tier)}" style="font-size:9.5px; padding:1px 5px;">${getRuneTierKr(it.rune.tier)}</span>
          <span>${it.rune.name}</span>
          <span style="font-size:10px; color:${it.owned ? '#34d399' : '#ef4444'};">${it.owned ? '보유' : '잠김'}</span>
        </div>`).join('')}</div>`;
      return;
    }

    if (res.type === 'core') {
      const ownedCnt = res.items.filter(x => x.owned).length;
      titleEl.innerText = `코어 도감 ${res.items.length}칸 분석 완료 (보유 ${ownedCnt}개 · 클릭하여 보유/중복 보정)`;
      body.innerHTML = `<div style="display:flex; flex-wrap:wrap; gap:6px; max-height:360px; overflow-y:auto; padding:4px;">${res.items.map((it, idx) => `
        <div class="ss-rev-chip ${it.owned ? `is-on t-${it.tier}` : ''}" onclick="ssToggleCoreResult(${idx})">
          <span class="grade-badge ${CORE_TIER_META[it.tier].badge}" style="font-size:9.5px; padding:1px 5px;">${CORE_TIER_META[it.tier].kr}</span>
          <span>${it.core.name}</span>
          ${it.owned ? `<span onclick="event.stopPropagation(); ssCycleCoreDup(${idx});" class="mini-tag" style="background:${it.cnt >= 2 ? '#e11d48' : '#334155'}; color:#fff;">${it.cnt >= 2 ? '2개' : '+중복'}</span>` : '<span style="font-size:10px; color:#64748b;">미보유</span>'}
        </div>`).join('')}</div>`;
      return;
    }

    if (res.type === 'magicstone') {
      titleEl.innerText = `보유 마법석 ${res.items.length}종 인식 완료 (클릭하여 이름·최고 등급 보정 가능)`;
      if (!res.items.length) {
        body.innerHTML = `<div style="padding:20px; text-align:center; color:#fca5a5;">인식된 마법석이 없습니다. [심연 장비 ▸ 마법석 ▸ ALL 탭] 화면인지 확인해 주세요.</div>`;
        return;
      }
      const partKr = { armor:'방어구', ring:'반지', neck:'목걸이', emblem:'엠블렘', abyss:'심연장식', weapon:'무기' };
      body.innerHTML = `<div class="ss-review-grid">${res.items.map((it, idx) => {
        const msOpts = MAGIC_STONE_DB.map(m => `<option value="${m.id}" ${m.id === it.ms.id ? 'selected' : ''}>[${partKr[m.part]}] ${m.name}</option>`).join('');
        const tPool = it.ms.kind === 'common' ? MS_TIER_ORDER : ['unique', 'legend', 'mythic', 'ancient'];
        const tOpts = tPool.map(t => `<option value="${t}" ${t === it.tier ? 'selected' : ''}>${MS_TIER_META[t].kr}</option>`).join('');
        return `<div class="ss-rev-card ${it.conf < 0.55 ? 'is-warn' : ''}">
          <div style="display:flex; align-items:center; gap:7px;">
            ${it.cropUrl ? `<img src="${it.cropUrl}" class="ss-crop-mini" alt="마법석">` : ''}
            <select onchange="ssEditMsResult(${idx},'id',this.value)" style="flex:1; min-width:0; padding:4px 6px; font-size:12px; font-weight:800;">${msOpts}</select>
            <button type="button" onclick="ssRemoveResultItem(${idx})" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; border-radius:6px; padding:4px 7px; font-size:11px; font-weight:900; cursor:pointer;">✕</button>
          </div>
          <select onchange="ssEditMsResult(${idx},'tier',this.value)" style="padding:5px; font-size:12px; font-weight:900; color:${MS_TIER_META[it.tier]?.color || '#fde047'};">${tOpts}</select>
        </div>`;
      }).join('')}</div>`;
      return;
    }

    if (res.type === 'gem') {
      const tierKr = { ancient:'고대', mythic:'신화', legend:'전설', unique:'특급', advanced:'상급' };
      titleEl.innerText = `보유 보석 ${res.items.length}개 추출 완료 (겹친 보석은 ✕ 삭제 · 노란 테두리는 숫자 확인 권장)`;
      if (!res.items.length) {
        body.innerHTML = `<div style="padding:20px; text-align:center; color:#fca5a5;">인식된 상급~고대 보석이 없습니다. [소울커넥트 ▸ 커넥트 ▸ 보석 탭] 화면인지 확인해 주세요.</div>`;
        return;
      }
      body.innerHTML = `<div class="ss-review-grid">${res.items.map((g, idx) => `
        <div class="ss-rev-card ${g.lowConf ? 'is-warn' : ''}">
          ${g.cropUrl ? `<img src="${g.cropUrl}" class="ss-crop-gem" alt="보석 원본">` : ''}
          <div style="display:flex; justify-content:space-between; align-items:center; gap:5px;">
            <select onchange="ssEditGemResult(${idx},'tier',this.value)" style="padding:4px; font-size:11.5px; font-weight:800;">
              ${Object.entries(tierKr).map(([k, l]) => `<option value="${k}" ${g.tier === k ? 'selected' : ''}>${l} 보석</option>`).join('')}
            </select>
            <button type="button" onclick="ssRemoveResultItem(${idx})" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; border-radius:6px; padding:3px 7px; font-size:11px; font-weight:900; cursor:pointer;">✕</button>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px;">
            <input type="number" min="1" max="8" value="${g.chain}" title="사슬" onchange="ssEditGemResult(${idx},'chain',this.value)" style="padding:4px; font-size:12px; font-weight:900; text-align:center; color:#6ee7b7;" placeholder="사슬">
            <input type="number" min="1" max="12" value="${g.pt}" title="포인트" onchange="ssEditGemResult(${idx},'pt',this.value)" style="padding:4px; font-size:12px; font-weight:900; text-align:center; color:#fde047;" placeholder="포인트">
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px;">
            <input type="number" min="0" value="${g.atk}" title="보석 공격력%" onchange="ssEditGemResult(${idx},'atk',this.value)" style="padding:4px; font-size:11.5px; text-align:center;" placeholder="공%">
            <input type="number" min="0" value="${g.amp}" title="보석 공증%" onchange="ssEditGemResult(${idx},'amp',this.value)" style="padding:4px; font-size:11.5px; text-align:center;" placeholder="공증%">
          </div>
        </div>`).join('')}</div>`;
    }
  }

  function ssRemoveResultItem(idx) {
    if (!SS_SCANNER.results) return;
    SS_SCANNER.results.items.splice(idx, 1);
    renderScannerReviewStep();
  }
  function ssEditUnitResult(idx, field, val) {
    const it = SS_SCANNER.results?.items[idx];
    if (!it) return;
    if (field === 'uid') {
      const u = getUnionCatalog(SS_SCANNER.results.type).find(x => x.uid === val);
      if (u) it.unit = { ...u, cleanName: ssGetCleanUnitName(u.name) };
    } else if (field === 'brk') {
      it.brk = Math.max(0, Math.min(10, parseInt(val, 10) || 0));
      if (it.brk < 10) it.awk = 0;
    } else if (field === 'awk') {
      it.awk = Math.max(0, Math.min(3, parseInt(val, 10) || 0));
      if (it.awk > 0) it.brk = 10;
    }
    renderScannerReviewStep();
  }
  function ssToggleRuneResult(idx) {
    const it = SS_SCANNER.results?.items[idx];
    if (!it) return;
    it.owned = !it.owned;
    renderScannerReviewStep();
  }
  function ssToggleCoreResult(idx) {
    const it = SS_SCANNER.results?.items[idx];
    if (!it) return;
    it.owned = !it.owned;
    it.cnt = it.owned ? 1 : 0;
    renderScannerReviewStep();
  }
  function ssCycleCoreDup(idx) {
    const it = SS_SCANNER.results?.items[idx];
    if (!it || !it.owned) return;
    it.cnt = (it.cnt >= 2) ? 1 : 2;
    renderScannerReviewStep();
  }
  function ssEditMsResult(idx, field, val) {
    const it = SS_SCANNER.results?.items[idx];
    if (!it) return;
    if (field === 'id') {
      const m = MAGIC_STONE_DB.find(x => x.id === val);
      if (m) {
        it.ms = m;
        if (m.kind === 'ded' && MS_TIER_RANK[it.tier] < MS_TIER_RANK.unique) it.tier = 'unique';
      }
    } else if (field === 'tier') {
      it.tier = val;
    }
    renderScannerReviewStep();
  }
  function ssEditGemResult(idx, field, val) {
    const g = SS_SCANNER.results?.items[idx];
    if (!g) return;
    if (field === 'tier') g.tier = val;
    else if (field === 'chain') g.chain = Math.max(1, Math.min(8, parseInt(val, 10) || 1));
    else if (field === 'pt') g.pt = Math.max(1, Math.min(12, parseInt(val, 10) || 1));
    else if (field === 'atk') g.atk = Math.max(0, parseInt(val, 10) || 0);
    else if (field === 'amp') g.amp = Math.max(0, parseInt(val, 10) || 0);
    g.lowConf = false;
  }

  // 검수 완료된 결과를 내 인벤토리 & 전 도우미에 일괄 반영
  function applyScannerResultsToInventory() {
    const res = SS_SCANNER.results;
    if (!res) return;
    const isMerge = SS_SCANNER.opts.mergeMode;
    let appliedCnt = 0;

    if (res.type === 'skill' || res.type === 'hero') {
      const tp = res.type;
      if (!isMerge) unionUserSpecs[tp] = {};
      if (!unionUserSpecs[tp]) unionUserSpecs[tp] = {};
      res.items.forEach(it => {
        unionUserSpecs[tp][it.unit.uid] = {
          owned: true,
          grade: it.unit.grade,
          lv: calcAutoUnionLevel(it.brk, it.awk),
          brk: it.brk,
          awk: it.awk
        };
        appliedCnt++;
      });
      saveUnionDataToLocal(true);
      syncUnionToRuneConditions();
      refreshAllActiveViews();
      triggerAutoSave();
      closeScreenshotScanner();
      showGlobalCopyToast(`스샷 스캔 반영 완료 (${tp === 'skill' ? '스킬' : '영웅'} ${appliedCnt}종)!`, '유니온 · 스킬/영웅 추천 · 전환 판정기 · 룬 조건에 즉시 연동되었습니다.');
      return;
    }

    if (res.type === 'rune') {
      if (!isMerge) ownedRunes.clear();
      res.items.forEach(it => {
        if (it.owned) { ownedRunes.add(it.rune.id); appliedCnt++; }
        else if (!SS_SCANNER.opts.runeOwnedOnly) ownedRunes.delete(it.rune.id);
      });
      renderRuneHelperAccordions();
      calculateBestRuneLoadout();
      if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
      triggerAutoSave();
      closeScreenshotScanner();
      showGlobalCopyToast(`룬 사전 스캔 반영 완료 (보유 ${appliedCnt}개)!`, '룬 착용 도우미 10칸 추천 배치도가 자동 갱신되었습니다.');
      return;
    }

    if (res.type === 'core') {
      if (!isMerge) ownedCoresMap.clear();
      res.items.forEach(it => {
        const key = `${it.tier}__${it.core.id}`;
        if (it.owned) {
          const prevCnt = ownedCoresMap.get(key) || 0;
          ownedCoresMap.set(key, Math.max(prevCnt, it.cnt || 1));
          appliedCnt++;
        } else {
          ownedCoresMap.delete(key);
        }
      });
      syncAncientCoresToRuneHelper();
      renderConnectAccordions();
      calculateBestConnectLoadout();
      if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
      triggerAutoSave();
      closeScreenshotScanner();
      showGlobalCopyToast(`코어 도감 스캔 반영 완료 (보유 ${appliedCnt}개)!`, '소울커넥트 최고 배율 배치도가 자동 갱신되었습니다.');
      return;
    }

    if (res.type === 'magicstone') {
      if (!isMerge) msOwnedMap = {};
      res.items.forEach(it => {
        const prev = msOwnedMap[it.ms.id];
        if (!prev || MS_TIER_RANK[it.tier] > MS_TIER_RANK[prev]) {
          msOwnedMap[it.ms.id] = it.tier;
        }
        appliedCnt++;
      });
      msEnabled = true;
      if (typeof renderMsModalContent === 'function') renderMsModalContent(true);
      calculateBestRuneLoadout();
      triggerAutoSave();
      closeScreenshotScanner();
      showGlobalCopyToast(`보유 마법석 ${appliedCnt}종 스캔 반영 완료!`, '불멸 룬 + 마법석 10칸 최적 배치도가 자동 갱신되었습니다.');
      return;
    }

    if (res.type === 'gem') {
      const added = res.items.map((g, i) => ({
        id: `gem_ss_${Date.now()}_${i}`,
        tier: g.tier, chain: g.chain, pt: g.pt, atk: g.atk || 0, amp: g.amp || 0
      }));
      ownedSoulGems = isMerge ? [...ownedSoulGems, ...added] : added;
      appliedCnt = added.length;
      saveSoulGemsToLocal();
      calculateBestConnectLoadout();
      renderSoulGemInventoryList();
      triggerAutoSave();
      closeScreenshotScanner();
      showGlobalCopyToast(`보유 보석 ${appliedCnt}개 스캔 반영 완료!`, '24칸 자동 배분 및 보석 합연산 스탯이 즉시 반영되었습니다.');
    }
  }

  let hasBooted = false;
  function initAllOnStartup() {
    if (hasBooted) return;
    hasBooted = true;

    initThemeModeUI();
    setSeasonTheme(getAutoSeasonByMonth());
    initSynergyReferenceTable();
    initRefineSelects();
    initGrowthCalcSelects();
    initAncientPassiveBreakTable();
    initMasterInventorySelects();
    recordInitialDomDefaults();

    loadSlotMeta();
    loadUserSettings();
    loadUnionDataFromLocal();
    loadAllResourceCalcInputs();
    loadMasterInvExtraState();

    refreshAllActiveViews();
    updateAllSlotUI();
    initEdgeDrawerWidget();

    if (!localStorage.getItem(SLOT_DATA_PREFIX + window.shkSlotMeta.activeSlot)) {
      syncActiveSlotStorage();
    }
    switchMainMode('community');
    initPwaInstallPrompt();
    initMobileSwipeBackGesture();
    initSmartFloatingDrawers();
    initModalScrollLockObserver();
    injectInlineScannerExamples();
  }

  // 모든 팝업 모달(.help-modal-overlay) 열림 상태를 자동 감시해 뒷배경(body) 모바일 스크롤 밀림 100% 차단!
  function initModalScrollLockObserver() {
    const observed = new WeakSet();
    const syncLock = () => {
      const anyOpen = Array.from(document.querySelectorAll('.help-modal-overlay'))
        .some(el => el.style.display === 'flex' || el.style.display === 'block');
      document.documentElement.classList.toggle('shk-modal-open', anyOpen);
    };
    const styleObs = new MutationObserver(syncLock);
    const attachAll = () => {
      document.querySelectorAll('.help-modal-overlay').forEach(el => {
        if (observed.has(el)) return;
        observed.add(el);
        styleObs.observe(el, { attributes: true, attributeFilter: ['style'] });
      });
      syncLock();
    };
    const bodyObs = new MutationObserver(attachAll);
    bodyObs.observe(document.body, { childList: true });
    attachAll();
  }

  // ==================== 단일 version.json 기반 자동 업데이트 알림 ====================
  let _shkLoadedSiteVer = '';
  let _shkUpdateBannerShown = false;

  async function checkShkSiteVersion() {
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const latestV = String(data?.v || '').trim();
      if (!latestV) return;

      if (!_shkLoadedSiteVer) {
        _shkLoadedSiteVer = latestV;
        return;
      }
      if (latestV !== _shkLoadedSiteVer && !_shkUpdateBannerShown) {
        _shkUpdateBannerShown = true;
        showShkUpdateBanner(latestV);
      }
    } catch (e) {}
  }

  function showShkUpdateBanner(newVer) {
    let el = document.getElementById('shk_update_toast_bar');
    if (!el) {
      el = document.createElement('div');
      el.id = 'shk_update_toast_bar';
      el.className = 'shk-update-banner';
      document.body.appendChild(el);
    }
    el.innerHTML = `
      <div class="shk-update-banner-txt">
        <strong>새 버전 (v.${newVer}) 업데이트 완료!</strong>
        <span>최신 패치 반영을 위해 새로고침해 주세요.</span>
      </div>
      <div style="display:flex; gap:6px; flex-shrink:0;">
        <button type="button" class="shk-update-reload-btn" onclick="applyShkSiteUpdate('${newVer}')">지금 새로고침</button>
        <button type="button" class="shk-update-close-btn" onclick="document.getElementById('shk_update_toast_bar')?.remove()">✕</button>
      </div>`;
  }

  window.applyShkSiteUpdate = async function(newVer) {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.update().catch(() => {})));
      }
    } catch (e) {}
    const url = new URL(location.href);
    url.searchParams.set('v', newVer || String(Date.now()));
    location.replace(url.toString());
  };

  function initShkVersionWatcher() {
    checkShkSiteVersion();
    setInterval(() => {
      if (document.visibilityState === 'visible') checkShkSiteVersion();
    }, 3 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkShkSiteVersion();
    });
  }

  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => { initAllOnStartup(); initShkVersionWatcher(); });
  else { initAllOnStartup(); initShkVersionWatcher(); }
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('./sw.js').catch(() => {}); }