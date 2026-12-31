  // ==================== [v.17.1.0] 공용 미니멀 SVG 아이콘 팩 (OS 이모지 대체) ====================
  const SHK_SVG_PATHS = {
    search: '<circle cx="11" cy="11" r="7"/><line x1="16.65" y1="16.65" x2="21" y2="21"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.4-2"/>',
    warn: '<path d="M10.3 3.8L1.8 18.5a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><line x1="12" y1="10.5" x2="12" y2="16.5"/><circle cx="12" cy="7.5" r="0.9" fill="currentColor"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    crown: '<path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z"/>',
    shield: '<path d="M12 3l8 3.5V12c0 4.8-3.4 8.3-8 9.5-4.6-1.2-8-4.7-8-9.5V6.5L12 3z"/>',
    sword: '<path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    flame: '<path d="M12 2.5C12 2.5 6.5 8 6.5 13.5a5.5 5.5 0 0 0 11 0c0-2.5-1.2-4.6-2.8-6.2 0 2.2-1.4 3.4-2.7 3.4.8-2.3.7-5.2 0-8.2z"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.2" y1="4.2" x2="6" y2="6"/><line x1="18" y1="18" x2="19.8" y2="19.8"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.2" y1="19.8" x2="6" y2="18"/><line x1="18" y1="6" x2="19.8" y2="4.2"/>',
    star: '<polygon points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.5 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6 12 2.5"/>',
    sparkle: '<path d="M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5z"/>',
    gem: '<polygon points="6 4 18 4 22 10 12 21 2 10 6 4"/><line x1="2" y1="10" x2="22" y2="10"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l2.5-2.5a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5L4 13a5 5 0 0 0 7 7l1.5-1.5"/>',
    scroll: '<path d="M6 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><line x1="8" y1="8" x2="15" y2="8"/><line x1="8" y1="12" x2="15" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
    bag: '<path d="M6 7h12l1.2 13a2 2 0 0 1-2 2H6.8a2 2 0 0 1-2-2L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    orbit: '<circle cx="12" cy="12" r="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-24 12 12)"/>',
    temple: '<polygon points="12 3 3 8 21 8 12 3"/><line x1="5" y1="11" x2="5" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="19" y1="11" x2="19" y2="18"/><line x1="3" y1="20" x2="21" y2="20"/>',
    circle: '<circle cx="12" cy="12" r="7.5"/>',
    dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/>',
    mobile: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M11 12l9-9"/><path d="M17 6l3 3"/><path d="M14.5 8.5l2.5 2.5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>',
    scale: '<line x1="12" y1="3" x2="12" y2="20"/><line x1="5" y1="7" x2="19" y2="7"/><path d="M5 7l-2.5 6h5L5 7z"/><path d="M19 7l-2.5 6h5L19 7z"/><line x1="8" y1="20" x2="16" y2="20"/>',
    clock: '<circle cx="12" cy="12" r="9.5"/><polyline points="12 6.5 12 12 16 14"/>',
    layers: '<polygon points="12 3 2 8.5 12 14 22 8.5 12 3"/><polyline points="2 13 12 18.5 22 13"/>'
  };
  window.shkIco = function (key, cls = '') {
    const p = SHK_SVG_PATHS[key] || SHK_SVG_PATHS.info;
    const c = ('shk-ico ' + (cls || '')).trim();
    return `<span class="${c}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span>`;
  };
  window.shkAttrIcon = function (sym) {
    if (!sym) return '';
    if (sym === '🔥') return window.shkIco('flame', 'is-fire is-solo');
    if (sym === '⚡') return window.shkIco('bolt', 'is-light is-solo');
    if (sym === '🌑') return window.shkIco('moon', 'is-dark is-solo');
    if (sym === '⚪') return window.shkIco('circle', 'is-muted is-solo');
    if (sym === '👑') return window.shkIco('crown', 'is-gold is-solo');
    if (sym === '🛡️' || sym === '🛡') return window.shkIco('shield', 'is-accent is-solo');
    return '';
  };

// =========================================================================
  // [SECTION 1] 전역 상태 · 숫자 포맷 · 시즌 테마 · 후원 팝오버
  // =========================================================================
  let currentMainMode = 'community'; // 'helpers' | 'guides' | 'calcs'
  // ==================== 프리미엄 커스텀 SVG 아이콘 팩 (로마숫자 I~V · 스킬 · 영웅) ====================
  const UI_SVG = {
    roman(step, size = 22) {
      const cfg = {
        1: { txt: 'I',   stroke: '#6ee7b7', fill: 'rgba(16,185,129,0.28)',  glow: 'rgba(52,211,153,0.75)' },
        2: { txt: 'II',  stroke: '#d8b4fe', fill: 'rgba(147,51,234,0.32)',  glow: 'rgba(192,132,252,0.8)' },
        3: { txt: 'III', stroke: '#fda4af', fill: 'rgba(225,29,72,0.34)',   glow: 'rgba(251,113,133,0.85)' },
        4: { txt: 'IV',  stroke: '#fef08a', fill: 'rgba(245,158,11,0.36)',  glow: 'rgba(250,204,21,0.9)' },
        5: { txt: 'V',   stroke: '#f5d0fe', fill: 'rgba(217,70,239,0.36)',  glow: 'rgba(232,121,249,0.9)' }
      }[step] || { txt: 'I', stroke: '#7dd3fc', fill: 'rgba(56,189,248,0.25)', glow: 'rgba(56,189,248,0.7)' };
      const fs = cfg.txt.length >= 3 ? 10.5 : (cfg.txt.length === 2 ? 12 : 13.5);
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0; filter:drop-shadow(0 0 5px ${cfg.glow});">
        <polygon points="14,1.5 26.5,14 14,26.5 1.5,14" fill="${cfg.fill}" stroke="${cfg.stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="14,4.8 23.2,14 14,23.2 4.8,14" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.9"/>
        <text x="14" y="14.5" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif" font-size="${fs}" font-weight="900" letter-spacing="-0.4">${cfg.txt}</text>
      </svg>`;
    },
    skill(size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0; filter:drop-shadow(0 0 5px rgba(251,191,36,0.85));">
        <circle cx="14" cy="14" r="12" fill="rgba(245,158,11,0.22)" stroke="#fde047" stroke-width="1.5" stroke-dasharray="3 2"/>
        <path d="M16.2 3.5L7.8 14.8H13.5L11.6 24.5L20.5 12.6H14.8L16.2 3.5Z" fill="#fef08a" stroke="#ffffff" stroke-width="1.1" stroke-linejoin="round"/>
      </svg>`;
    },
    hero(size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" style="flex-shrink:0; filter:drop-shadow(0 0 5px rgba(244,114,182,0.85));">
        <path d="M4.5 9.5L9.5 13.5L14 5L18.5 13.5L23.5 9.5L21.5 21H6.5L4.5 9.5Z" fill="rgba(236,72,153,0.34)" stroke="#f9a8d4" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="6.5" y="21.5" width="15" height="2.6" rx="1.2" fill="#fce7f3"/>
        <polygon points="14,11 16,15 14,19 12,15" fill="#ffffff"/>
      </svg>`;
    },
    imgIcon(src, fallbackSrc = '', size = 22) {
      return `<img src="${src}" alt="" style="width:${size}px; height:${size}px; border-radius:5px; object-fit:contain; flex-shrink:0;" onerror="this.onerror=null; ${fallbackSrc ? `this.src='${fallbackSrc}';` : `this.style.display='none';`}">`;
    }
  };
  let currentActiveGuideKey = 'equip';
  let currentGuideOrigin = 'guides'; // 'guides' | 'helpers' (전직 특성 도우미 진입 경로 추적)

  function calcResIcon(file, size = 18) {
    const jpgFile = file.replace(/\.png$/i, '.jpg');
    const resFile = file.startsWith('res_') ? file : ('res_' + file);
    return `<img src="images/${file}" alt="" style="width:${size}px; height:${size}px; vertical-align:-3.5px; margin-right:4px; border-radius:4px; object-fit:contain; display:inline-block;" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${resFile}';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/${jpgFile}';}else if(this.dataset.f==2){this.dataset.f=3;this.src='images/${file.replace(/\.png$/i,'.PNG')}';}else{this.onerror=null;this.style.display='none';}">`;
  }

  // 1~5돌 노란별 / 6~10돌 파란별 (몬스터 카드 · 5고패 공용)
  function getBreakStarHtml(brk) {
    const b = Math.max(0, Math.min(10, parseInt(brk, 10) || 0));
    if (b <= 0) return '';
    if (b <= 5) return `<span style="color:#facc15;">${'★'.repeat(b)}</span>`;
    const blue = b - 5, yellow = 10 - b;
    return `<span style="color:#38bdf8;">${'★'.repeat(blue)}</span><span style="color:#facc15;">${'★'.repeat(yellow)}</span>`;
  }

  // 1~3각성 보라별 (스킬 · 영웅 · 패시브 공용)
  function getAwkStarHtml(awk) {
    const a = Math.max(0, Math.min(3, parseInt(awk, 10) || 0));
    return a > 0 ? `<span style="color:#f0abfc;">${'★'.repeat(a)}</span>` : '';
  }
  
  function formatKoreanNumber(num) {
    if (!isFinite(num) || num <= 0) return "0";
    if (num < 10000) return Math.round(num).toLocaleString();
    const units = ["", "만", "억", "조", "경", "해", "자", "양"];
    let unitIdx = Math.floor(Math.log10(num) / 4);
    if (unitIdx >= units.length) unitIdx = units.length - 1;
    const topUnitVal = Math.pow(10000, unitIdx);
    const highPart = Math.floor(num / topUnitVal);
    const rem = num - (highPart * topUnitVal);
    const lowPart = Math.floor(rem / Math.pow(10000, unitIdx - 1));
    if (lowPart > 0) {
      return `${highPart.toLocaleString()}${units[unitIdx]} ${lowPart.toLocaleString()}${units[unitIdx - 1]}`;
    }
    return `${highPart.toLocaleString()}${units[unitIdx]}`;
  }

  function toggleNewbieAccordion(accId) {
    const el = document.getElementById(accId);
    if (el) el.classList.toggle("active");
  }

  function isMobileDonationEnv() {
    const ua = navigator.userAgent || '';
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isIPadOS = (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return isMobileUA || isIPadOS;
  }

  function donWrapToggleMobile(e) {
    if (e) e.stopPropagation();
    const donWrap = document.getElementById('header_donation_widget');
    if (donWrap) donWrap.classList.toggle('open-mobile');
  }

  let dimPopTimer = null;
  function triggerDimMascot(e) {
    if (e) e.stopPropagation();
    const el = document.getElementById('dim_easter_egg');
    if (!el) return;
    if (dimPopTimer) { clearTimeout(dimPopTimer); dimPopTimer = null; }
    const isNowPopped = el.classList.toggle('popped');
    if (isNowPopped) {
      dimPopTimer = setTimeout(() => { el.classList.remove('popped'); }, 2800);
    }
  }

  function handleDonationBtnClick(e) {
    if (e) e.stopPropagation();
    const donWrap = document.getElementById('header_donation_widget');
    if (!isMobileDonationEnv()) {
      if (e) e.preventDefault();
 alert('카카오페이 송금은 모바일(스마트폰) 환경에서 지원됩니다.\n스마트폰으로 접속하신 뒤 노란색 카카오페이 버튼을 눌러주세요!');
    } else if (donWrap) {
      donWrap.classList.remove('open-mobile');
    }
  }

  function openTossQrModal(e) {
    if (e) e.stopPropagation();
    const donWrap = document.getElementById('header_donation_widget');
    if (donWrap) donWrap.classList.remove('open-mobile');
    const modal = document.getElementById('toss_qr_modal_overlay');
    if (modal) modal.style.display = 'flex';
  }

  function closeTossQrModal() {
    const modal = document.getElementById('toss_qr_modal_overlay');
    if (modal) modal.style.display = 'none';
  }

  function getAutoSeasonByMonth() {
    const month = new Date().getMonth() + 1;
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 10) return 'autumn';
    return 'winter';
  }

  function setSeasonTheme(season) {
    const cur = season || getAutoSeasonByMonth();
    const headerSnowBox = document.querySelector('header .snow-container');
    const headerEl = document.querySelector('header');
    if (!headerSnowBox || !headerEl) return;

    const leftPositions = [6, 15, 25, 36, 47, 58, 69, 80, 90];
    const themes = {
      winter: { border: 'rgba(125, 211, 252, 0.45)', syms: ['❄', '•', '❅', '•', '❄', '•', '❆', '•', '❅'], op: 0.7 },
      spring: { border: 'rgba(244, 114, 182, 0.45)', syms: ['🌸', '💮', '🌸', '•', '🌸', '💮', '🌸', '•', '🌸'], op: 0.75 },
      autumn: { border: 'rgba(251, 146, 60, 0.45)',  syms: ['🍂', '🍁', '🍂', '🍃', '🍁', '🍂', '🍁', '🍃', '🍂'], op: 0.75 },
      summer: { border: 'rgba(56, 189, 248, 0.55)',  syms: ['✨', '•', '☀️', '•', '✨', '•', '🫧', '•', '✨'], op: 0.65 }
    };
    const cfg = themes[cur] || themes.winter;
    headerEl.style.borderColor = cfg.border;

    headerSnowBox.innerHTML = leftPositions.map((left, i) => {
      const size = (i % 2 === 0) ? 15 : 10;
      const dur = (5.5 + (i % 4) * 0.8).toFixed(1);
      const delay = (i * 0.5).toFixed(1);
      return `<span class="snowflake" style="left:${left}%; font-size:${size}px; opacity:${cfg.op}; animation-duration:${dur}s; animation-delay:${delay}s;">${cfg.syms[i]}</span>`;
    }).join('');
  }

  // =========================================================================
  // [SECTION 2] 사용법 모달 & 메인 탭·뷰 내비게이션
  // =========================================================================
  const HELP_GUIDE_DATA = {
    'tab-growth-calc': {
 title: '전직 · 드래곤 · 수호신 재화 계산기 사용법',
      html: `<ol>
        <li>상단 탭에서 <strong>[1차 전직 / 2차 전직 / 3차 전직 / 드래곤 육성 / 수호신 재화]</strong> 중 원하는 항목을 선택하세요.</li>
        <li><strong>1차 전직</strong>은 시련의 탑+보물던전 1, <strong>2차 전직</strong>은 극한의 탑+보물던전 2, <strong>3차 전직</strong>은 절망의 탑 기준으로 필요 열쇠를 계산합니다.</li>
        <li><strong>수호신 재화</strong>에서는 라디오 버튼으로 <strong>[① 돌파 증표 / ② 잠재 강화석(증표 환산 포함) / ③ 강화서 레벨업]</strong>을 전환하며 소탕권과 보물던전 2 열쇠 요구량을 확인할 수 있습니다.</li>
      </ol>`
    },
    'tab-refine': {
 title: '영원 장비 연마 계산기 사용법',
      html: `<ol>
        <li><strong>영원 대낫 / 오브 / 장식</strong> 부위와 <strong>현재/목표 연마 단계</strong>를 선택하세요.</li>
        <li><strong>하락 방지</strong>를 켜거나 끄면 마르코프 연쇄 공식으로 평균 시도 횟수와 예상 영원의 돌(또는 블루 다이아)을 계산합니다.</li>
      </ol>`
    },
    'tab-orb': {
 title: '영원 장비 옵션 변환 계산기 사용법',
      html: `<ol>
        <li>상단에서 <strong>영원 대낫</strong> 또는 <strong>영원 오브</strong>를 선택하세요.</li>
        <li>현재 장비 등급과 1·2옵션 목표 등급(SSS~D)을 설정하면 동시 달성 확률과 <strong>필요 심연정수 기댓값(1회당 2개)</strong> 및 실질 곱연산 배율을 산출합니다.</li>
      </ol>`
    },
    'tab-passive-break': {
      title: '고대 패시브 돌파 · 각성 재화 & 배율 계산기 사용법',
      html: `<ol>
        <li>계산할 <strong>고대 패시브 종류</strong>와 <strong>현재 ➔ 목표 단계(0돌 ~ 3각성)</strong>를 선택하세요.</li>
        <li>필요한 <strong>고대의 돌</strong>(돌파 41.5만 + 각성 8만/15만/30만)과 던전 열쇠, 그리고 <strong>실제 상승 배율</strong>이 즉시 계산됩니다.</li>
      </ol>`
    },
    'tab-passive-mult': {
      title: '고대 패시브 돌파 · 각성 총배율표 안내',
      html: `<ol>
        <li>0돌(Lv.20)부터 3각(Lv.180)까지 레벨·돌파·각성이 모두 반영된 <strong>최종 배율</strong>을 비교할 수 있습니다.</li>
        <li>상단 토글로 <strong>원소창조 10돌 디버프(×8배)</strong>와 <strong>영원 연마 / 고대의 기억 조건</strong>을 자유롭게 켜고 끌 수 있습니다.</li>
      </ol>`
    },
    'tab-passive-step': {
      title: '구간별 상승배율 & 가성비 비교표 안내',
      html: `<ol>
        <li><strong>10돌➔1각 / 1각➔2각 / 2각➔3각</strong> 및 <strong>0➔3➔6➔9➔10돌</strong> 구간별 실질 상승 배율을 비교합니다.</li>
        <li>각 셀 아래의 <strong>[10만 돌당 ×N.NN배]</strong> 수치가 높을수록 같은 고대의 돌로 더 크게 강해지는 최우선 구간입니다.</li>
      </ol>`
    },
    'tab-passive': {
 title: '고대 패시브 계산기 사용법',
      html: `<ol>
        <li>상단의 <strong>직업 추천 버튼(아크메이지/대사신/팬텀)</strong>을 누르면 필수 1~3순위 고패가 자동 선택됩니다.</li>
        <li>아래 재료 목록에서 이미 완성한 패시브는 우측 <strong>[이미 보유 / 제외]</strong>를 체크하시면 총 필요 각성석에서 즉시 차감됩니다.</li>
      </ol>`
    },
    'tab-synergy': {
 title: '각성 시너지 점수 계산기 사용법',
      html: `<ol>
        <li>미사용 신화(10만 개당 +15점), 전설, 특급의 <strong>1각 할 개수</strong>를 입력하세요.</li>
        <li>현재 내 시너지 총점수를 입력하면 1각 적용 후 <strong>최종 시너지 총점수</strong>와 <strong>시너지 공격력(%) 상승치</strong>를 비교해 줍니다.</li>
      </ol>`
    },
    'tab-ability': {
 title: '가호 & 원혼 어빌리티 계산기 사용법',
      html: `<ol>
        <li><strong>별 / 달 / 해 / 유성의 가호</strong> 중 하나를 선택하고 현재 잠근 고대 옵공증 칸 수를 고르세요.</li>
        <li><strong>다음 1칸 달성 기댓값</strong>과 <strong>7칸(원혼 6칸) 올 고대 완성 총 누적 기댓값</strong>을 동시에 확인할 수 있습니다.</li>
      </ol>`
    },
    'tab-connect': {
 title: '소울커넥트 코어 선택 도우미 사용법',
      html: `<ol>
        <li>맨 위에서 <strong>현재 스테이지 진행도(2~6슬롯)</strong>와 <strong>내 직업·주속성</strong>을 선택하세요.</li>
        <li>보유 중인 코어를 모두 클릭하고(2개 보유 시 우측 상단 <strong>[+중복]</strong> 클릭), 도우미가 계산하는 최고 배율 조합을 시계방향 1~6번 슬롯에서 확인하세요.</li>
      </ol>`
    },
    'tab-enchant': {
 title: '심연장비 인챈트 계산기 & 시뮬레이터 사용법',
      html: `<ol>
        <li>상단 계산기에서 <strong>목표 등급(UR 70점 ~ A 25점)</strong>과 주력 강화 스크롤(15%/40%/70%), 현재 진행 상태를 입력하면 <strong>필요 스크롤 조각 · 회귀 스크롤(흰색) · 증폭 스크롤(보라) 기댓값</strong>을 계산합니다.</li>
        <li>하단 미니게임에서 실제 확률로 7칸 강화·회귀 복구(실패한 칸 직접 클릭 가능)·증폭을 미리 체험해 보세요!</li>
      </ol>`
    },
    'tab-btrait': {
      title: '기본 특성(CP) 세팅 도우미 v.1.0.0 사용법',
      html: `<ol>
        <li><strong>캐릭터 레벨(최소 10,000)</strong>과 <strong>3차 전직 Lv.10 / Lv.30 달성 여부</strong>를 설정하면 기본·스킬·영웅 3개 트리에 CP가 자동 배분됩니다.</li>
        <li><strong>하늘색 테두리 노드</strong>는 필수 특성을 모두 찍고 남는 포인트로 투자하는 <strong>[모든 피해량 (80➔60➔40➔25P 순번)]</strong> 구간입니다.</li>
        <li>25P에 찍은 뒤 15P가 더 모여 40P가 되면 초기화해서 40P 노드에 찍는 방식이 최고 효율입니다.</li>
      </ol>`
    },
    'tab-mcard': {
      title: '몬스터 카드 세팅 도우미 v.1.0.0 사용법',
      html: `<ol>
        <li>보유 중인 카드(상급~신화 24종)에 <strong>돌파 수(0~10)</strong>를 입력하면 총 몬스터 카드 점수가 자동 합산됩니다.</li>
        <li>각 카드 하단의 <strong>5종 시너지 아이콘(지휘·노련·공포·치명·진화)</strong> 중 해금된 시너지를 클릭해 켜두세요. (하나만 해금되어도 중복 장착 가능 원리가 자동 반영됩니다!)</li>
        <li>직업·속성·나리타 3각·하크확 조건에 맞춰 최고 배율 3장 + 최적 시너지 조합이 즉시 추천됩니다.</li>
      </ol>`
    },
    'tab-passive-helper': {
      title: '패시브 5슬롯 세팅 도우미 (v.1.0.0) 사용법',
      html: `<ol>
        <li>보유 중인 <strong>고대 패시브(1~5순위)</strong>를 체크하고 돌파·각성 단계를 선택하면 최적 5슬롯 배치가 자동 추천됩니다.</li>
        <li>현재 도달 스테이지에 따라 <strong>고대룡의 둥지(300-1 / 310-1)</strong> 열쇠 효율 알림이 함께 표시됩니다.</li>
      </ol>`
    },
    'tab-guardian-book': {
      title: '수호신 도감 계산 도우미 (v.1.0.0) 사용법',
      html: `<ol>
        <li>하단 14종 수호신 카드에서 <strong>현재 돌파 · 보유 수호신 개수 · 레벨 · 잠재</strong>와 <strong>목표 수치</strong>를 입력하세요.</li>
        <li>상단 도감 보드에서 각 수호신의 <strong>달성도(%)</strong>와 <strong>100%까지 남은 필요 재화</strong>를 한눈에 확인할 수 있습니다.</li>
        <li>최상단 대시보드에 14종 전체 목표 달성에 필요한 <strong>수호신 구매 수 · 수호신의 증표 · 잠재 강화석 · 강화서 · 열쇠</strong>가 자동 합산됩니다.</li>
      </ol>`
    },
    'tab-deck': {
 title: '스킬 & 영웅 자동 추천 도우미 사용법',
      html: `<ol>
        <li><strong>유니온 · 통합 인벤토리</strong>에 입력된 내 보유 스킬·영웅의 돌파·각성 스펙이 그대로 자동 연동됩니다.</li>
        <li>상단에서 <strong>직업 · 주속성 · 전직 단계</strong>를 고르면 인게임과 동일하게 스킬·영웅 슬롯 수가 자동 증감합니다(3차 Lv.35+ 추가 슬롯 포함).</li>
 <li><strong>화상 · 감전 · 혼돈</strong>3종 상태이상 충족 여부와 <strong>[현재 차수 최고 종결 목표 비교]</strong>및 육성 우선순위를 한눈에 확인하세요!</li>
      </ol>`
    },
    'tab-union': {
 title: '유니온 세팅 도우미 v.1.1.0 사용법',
      html: `<ol>
 <li>좌측 탭에서 <strong>[스킬]</strong>또는 <strong>[영웅]</strong>을 선택하고 상단에서 현재 스테이지 진행도를 클릭해 잠금을 해제하세요.</li>
        <li>아래 아코디언에서 돌파 숫자(0~10)를 연속 입력(Auto-Tab)하거나 <strong>[1각 / 2각 / 3각]</strong> 버튼을 클릭하면 특수칸(5➔1 역순)과 일반칸(구간 컷 스왑)이 자동 최적화됩니다.</li>
      </ol>`
    },
    'equip': {
 title: '장비 소환 기댓값 계산기 사용법',
      html: `<ol>
        <li><strong>영원 대낫 / 오브 / 장식</strong>과 <strong>소환 레벨</strong>, <strong>목표 고대 등급</strong>을 선택하세요.</li>
        <li>아래 27슬롯 인벤토리에 보유 개수를 입력하면 4:1 및 2:1 합성 공식으로 자동 합산해 부족한 뽑기 횟수와 다이아를 계산합니다.</li>
      </ol>`
    },
    'passive': {
 title: '패시브 소환 기댓값 계산기 사용법',
      html: `<ol>
        <li>소환 레벨을 고르고 목표 패시브 카드와 보유 장수를 입력하세요. (동일 등급 내 등장 확률은 모두 동일합니다)</li>
      </ol>`
    },
    'skill': {
 title: '스킬 소환 기댓값 계산기 사용법',
      html: `<ol>
        <li>목표 스킬 카드와 보유 장수를 입력하면 <strong>픽업(0.1%+15장) vs 상시(통상)</strong> 소모 다이아를 비교해 줍니다.</li>
      </ol>`
    },
    'hero': {
 title: '영웅 소환 기댓값 계산기 사용법',
      html: `<ol>
        <li>목표 영웅 카드와 보유 장수를 입력하면 픽업 vs 통상 필요 블루 다이아(1회 500다이아)를 비교해 줍니다.</li>
      </ol>`
    },
    'spirit': {
 title: '정령 소환 기댓값 계산기 사용법',
      html: `<ol>
        <li>목표 정령 카드와 보유 장수를 입력하면 10돌파(70장)까지 필요한 정령석 기댓값을 비교해 줍니다.</li>
      </ol>`
    },
    'stage-diag': {
      title: '내 세팅 진단 & 스테이지 돌파 예측기 사용법',
      html: `<ol>
        <li><strong>현재 막힌 스테이지</strong>와 <strong>목표 스테이지</strong>를 입력하면 보스 체력(1-1~1810-50) 기준 필요 배율과 방어력·방치보상 차이를 계산합니다.</li>
        <li>하단 스위치에서 <strong>내 현재 룬 / 소울 / 1~4차 특성</strong>을 클릭해 실제 착용 중인 세팅을 입력하세요. (<strong>[추천 세팅 그대로 복사]</strong> 후 다른 칸만 바꾸면 5초 만에 입력됩니다.)</li>
        <li>추천 세팅과 다른 항목이 있으면 <strong>변경사항 감지 알림</strong>과 함께 <strong>몇 배 강해지고 몇 스테이지까지 돌파할지</strong> 자동 계산됩니다.</li>
      </ol>`
    },
    'rune': {
      title: '룬 & 마법석 도우미 v.2.0.0 사용법',
      html: `<ol>
        <li><strong>내 직업·주속성</strong> 및 캐릭터 스펙 조건(엘리시아/오버드라이브/솔라리스/출혈/마법석 조건 등)을 설정하세요.</li>
        <li><strong>[고대 / 영원 / 불멸 룬]</strong>과 <strong>[마법석 64종]</strong>에서 보유 항목을 체크하면 10칸 룬+마법석 동시 최적 배치와 동일 배율 대체 룬이 자동 계산됩니다.</li>
      </ol>`
    }
  };

  function setFloatingGuideContext(key, labelText) {
    currentActiveGuideKey = key;
    const txtEl = document.getElementById('floating_guide_text');
    if (txtEl) txtEl.innerText = labelText + ' 사용법';
  }

  function openHelpModal() {
    const info = HELP_GUIDE_DATA[currentActiveGuideKey] || HELP_GUIDE_DATA['equip'];
    document.getElementById('help_modal_title').innerText = info.title;
    const kakaoBannerHtml = `
      <div style="margin-top: 18px; padding-top: 14px; border-top: 1px dashed #334155;">
        <div style="font-size: 13.5px; font-weight: 800; color: #fbbf24; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
          <img src="images/kakaotalk.png" alt="카카오톡" class="kakao-icon-img" style="width:18px; height:18px;" onerror="this.onerror=null; this.src='kakaotalk.png';">
          <span>소헌키 추천 오픈채팅방 바로가기</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <a href="https://open.kakao.com/o/gUIl1N4h" target="_blank" rel="noopener noreferrer" style="background: #1e293b; border: 1.5px solid #6366f1; padding: 10px 14px; border-radius: 10px; text-decoration: none; display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <img src="images/kakaotalk.png" alt="카카오톡" class="kakao-icon-img" onerror="this.onerror=null; this.src='kakaotalk.png';">
              <div><div style="font-size: 13.5px; font-weight: 800; color: #f8fafc;">소울 헌터 키우기 정보 소통 공유방</div><div style="font-size: 11.5px; color: #cbd5e1;">정보 소통 굇수들이 모인 심화 공략방!</div></div>
            </div>
            <span style="font-size: 12px; font-weight: 800; color: #a5b4fc; background: rgba(99, 102, 241, 0.15); padding: 4px 8px; border-radius: 6px;">입장하기 ➔</span>
          </a>
          <a href="https://open.kakao.com/o/gVV38UUi" target="_blank" rel="noopener noreferrer" style="background: #1e293b; border: 1.5px solid #475569; padding: 10px 14px; border-radius: 10px; text-decoration: none; display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <img src="images/kakaotalk.png" alt="카카오톡" class="kakao-icon-img" onerror="this.onerror=null; this.src='kakaotalk.png';">
              <div><div style="font-size: 13.5px; font-weight: 800; color: #f8fafc;">소헌키 친목방</div><div style="font-size: 11.5px; color: #94a3b8;">정보도 얻고 자유롭게 친목도 나누고 싶다면?</div></div>
            </div>
            <span style="font-size: 12px; font-weight: 800; color: #38bdf8; background: rgba(56, 189, 248, 0.12); padding: 4px 8px; border-radius: 6px;">입장하기 ➔</span>
          </a>
        </div>
      </div>
    `;
    document.getElementById('help_modal_body').innerHTML = info.html + kakaoBannerHtml;
    document.getElementById('help_modal_overlay').style.display = 'flex';
  }

  function closeHelpModal() {
    const helpOverlay = document.getElementById('help_modal_overlay');
    if (helpOverlay) {
      helpOverlay.style.display = 'none';
      helpOverlay.querySelector('.help-modal-box')?.classList.remove('is-howto-glow');
    }
    if (_ssReturnToScannerAfterHelp) {
      _ssReturnToScannerAfterHelp = false;
      const scModal = document.getElementById('ss_scanner_modal_overlay');
      if (scModal) scModal.style.display = 'flex';
    }
  }

  function switchMainMode(mode) {
    currentMainMode = mode;
    const deepContainer = document.getElementById("mode_deep_container");
    const newbieContainer = document.getElementById("mode_newbie_container");
    const guidesContainer = document.getElementById("mode_guides_container");

    document.getElementById("btn_mode_community")?.classList.toggle("active", mode === 'community');
    document.getElementById("btn_mode_helpers")?.classList.toggle("active", mode === 'helpers');
    document.getElementById("btn_mode_guides")?.classList.toggle("active", mode === 'guides');
    document.getElementById("btn_mode_calcs")?.classList.toggle("active", mode === 'calcs');
    document.getElementById("btn_mode_encyclopedia")?.classList.toggle("active", mode === 'encyclopedia');
    const encyEl = document.getElementById("mode_encyclopedia_container");
    if (encyEl) encyEl.style.display = "none";
    const commEl = document.getElementById("mode_community_container");
    if (commEl) commEl.style.display = "none";

    const deepHub = document.getElementById("deep_hub_view");
    const deepSections = deepHub ? Array.from(deepHub.children).filter(el => el.classList.contains("hub-section")) : [];

    document.getElementById("floating_back_btn").style.display = "none";
    document.getElementById("floating_guide_btn").style.display = (mode === 'guides') ? "none" : "flex";

    document.getElementById("deep_calc_view").style.display = "none";
    document.getElementById("newbie_calc_view").style.display = "none";
    document.getElementById("newbie_rune_view").style.display = "none";
    document.getElementById("guides_detail_view").style.display = "none";

    if (typeof restoreInlineScannerToBody === 'function') restoreInlineScannerToBody();
    const mcEl = document.getElementById("mode_mychar_container");
    if (mcEl) mcEl.style.display = "none";
    const sdEl = document.getElementById("mode_stage_diag_container");
    if (sdEl) sdEl.style.display = "none";
    document.getElementById("v17_nav_inventory")?.classList.remove("active");
    document.getElementById("stage_diag_entry_btn")?.classList.remove("active");

    if (mode === 'helpers') {
      guidesContainer.style.display = "none";
      deepContainer.style.display = "block";
      newbieContainer.style.display = "none";
      deepHub.style.display = "block";
      deepSections.forEach(sec => {
        sec.style.display = (sec.id === 'helper_icons_accordion_section') ? "block" : "none";
      });
    } else if (mode === 'guides') {
      deepContainer.style.display = "none";
      newbieContainer.style.display = "none";
      guidesContainer.style.display = "block";
      document.getElementById("guides_hub_view").style.display = "block";
    } else if (mode === 'calcs') {
      guidesContainer.style.display = "none";
      deepContainer.style.display = "block";
      newbieContainer.style.display = "none";
      deepHub.style.display = "block";
      deepSections.forEach(sec => {
        sec.style.display = (sec.id === 'calc_icons_hub_section') ? "block" : "none";
      });
    } else if (mode === 'encyclopedia') {
      guidesContainer.style.display = "none";
      deepContainer.style.display = "none";
      newbieContainer.style.display = "none";
      if (encyEl) encyEl.style.display = "block";
      openEncyclopediaHub();
    } else if (mode === 'community') {
      guidesContainer.style.display = "none";
      deepContainer.style.display = "none";
      newbieContainer.style.display = "none";
      if (commEl) commEl.style.display = "block";
      if (typeof window.openCommunityHub === 'function') window.openCommunityHub();
    }
  }
    

  function resetToHome() {
    switchMainMode('community');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDeepCalculator(calcTabId, skipScroll = false) {
    const _ec = document.getElementById("mode_encyclopedia_container"); if (_ec) _ec.style.display = "none";
    const _cm = document.getElementById("mode_community_container"); if (_cm) _cm.style.display = "none";
    const _sd = document.getElementById("mode_stage_diag_container"); if (_sd) _sd.style.display = "none";
    if (calcTabId !== 'tab-connect' && calcTabId !== 'tab-union' && calcTabId !== 'tab-mcard' && calcTabId !== 'tab-btrait' && calcTabId !== 'tab-deck' && calcTabId !== 'tab-guardian-book' && calcTabId !== 'tab-passive-helper') currentMainMode = 'calcs';
    
    document.getElementById("mode_newbie_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "none";
    document.getElementById("mode_deep_container").style.display = "block";
    document.getElementById("deep_hub_view").style.display = "none";
    document.getElementById("deep_calc_view").style.display = "block";

    const floatBtn = document.getElementById("floating_back_btn");
    floatBtn.style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "flex";
    document.getElementById("floating_back_text").innerText =
      (calcTabId === 'tab-connect' || calcTabId === 'tab-union' || calcTabId === 'tab-mcard' || calcTabId === 'tab-btrait' || calcTabId === 'tab-deck' || calcTabId === 'tab-guardian-book' || calcTabId === 'tab-passive-helper') ? "도우미 모음으로 돌아가기" : "계산기 메뉴로 돌아가기";

    const labelMap = {
      'tab-growth-calc': '전직·드래곤·수호신',
      'tab-refine': '연마 계산기',
      'tab-orb': '옵션 변환기',
      'tab-passive-break': '고패 돌파·각성 계산기',
      'tab-passive-mult': '고패 총배율표',
      'tab-passive-step': '고패 구간별 상승표',
      'tab-passive': '고대 패시브',
      'tab-synergy': '각성 시너지',
      'tab-ability': '어빌리티',
      'tab-enchant': '심연장비 인챈트',
      'tab-connect': '소울커넥트 도우미',
      'tab-mcard': '몬스터 카드 도우미',
      'tab-btrait': '기본 특성 도우미',
      'tab-deck': '스킬·영웅 도우미',
      'tab-passive-helper': '패시브 5슬롯 도우미',
      'tab-guardian-book': '수호신 도감 도우미',
      'tab-union': '유니온 도우미'
    };
    setFloatingGuideContext(calcTabId, labelMap[calcTabId] || '계산기');

    // 통합 계산기 그룹 상단 라디오 바 렌더링 (영원무기 2종 / 고패·시너지·배율표 5종)
    const groupBar = document.getElementById('calc_group_radio_bar');
    if (groupBar) {
      if (calcTabId === 'tab-refine' || calcTabId === 'tab-orb') {
        groupBar.style.display = 'block';
        groupBar.innerHTML = `
          <div style="font-size:12px; font-weight:800; color:#67e8f9; margin-bottom:8px;">영원무기 기댓값 계산기 선택 (클릭 시 즉시 전환)</div>
          <div class="radio-pill-group">
            <div class="radio-pill tier-step-1 ${calcTabId==='tab-refine'?'selected':''}" onclick="openDeepCalculator('tab-refine', true)" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px 12px; font-size:14px;">${UI_SVG.imgIcon('images/elem_buffing.png','images/scythe.png',24)}<span>영원 장비 연마 (Lv.0~20)</span></div>
            <div class="radio-pill tier-step-2 ${calcTabId==='tab-orb'?'selected':''}" onclick="openDeepCalculator('tab-orb', true)" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px 12px; font-size:14px;">${UI_SVG.imgIcon('images/elem_option.png','images/orb.png',24)}<span>영원 장비 옵션 변환 (심연정수)</span></div>
          </div>`;
      } else if (['tab-passive-break', 'tab-passive', 'tab-synergy', 'tab-passive-mult', 'tab-passive-step'].includes(calcTabId)) {
        groupBar.style.display = 'block';
        groupBar.innerHTML = `
          <div style="font-size:12px; font-weight:800; color:#d8b4fe; margin-bottom:8px;">고대 패시브 · 각성석 · 배율표 선택 (클릭 시 즉시 전환)</div>
          <div class="radio-pill-group">
            <div class="radio-pill tier-step-1 ${calcTabId==='tab-passive-break'?'selected':''}" onclick="openDeepCalculator('tab-passive-break', true)" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 8px; font-size:12.5px;">
              <img src="images/ancient_stone.png" alt="고대의 돌" style="width:22px; height:22px; border-radius:4px; object-fit:contain; flex-shrink:0;" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/res_ancient_stone.png';}else if(this.dataset.f==1){this.dataset.f=2;this.src='images/ancient_stone.jpg';}else if(this.dataset.f==2){this.dataset.f=3;this.src='images/ancient_stone.PNG';}else{this.onerror=null;this.src='images/ancient_passive.png';}">
              <span>돌파·각성 재화</span>
            </div>
            <div class="radio-pill tier-step-2 ${calcTabId==='tab-passive'?'selected':''}" onclick="openDeepCalculator('tab-passive', true)" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 8px; font-size:12.5px;">${UI_SVG.imgIcon('images/ancient_passive.png','images/frenzy.jpg',20)}<span>고패 제작</span></div>
            <div class="radio-pill tier-step-3 ${calcTabId==='tab-synergy'?'selected':''}" onclick="openDeepCalculator('tab-synergy', true)" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 8px; font-size:12.5px;">${UI_SVG.imgIcon('images/synergy.png','images/command.jpg',20)}<span>시너지 점수</span></div>
            <div class="radio-pill tier-step-4 ${calcTabId==='tab-passive-mult'?'selected':''}" onclick="openDeepCalculator('tab-passive-mult', true)" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 8px; font-size:12.5px;">
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;">
                <defs><linearGradient id="apTabMultG" x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="0.55" stop-color="#2563eb"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient></defs>
                <rect x="3" y="4" width="22" height="20" rx="4.5" fill="url(#apTabMultG)" stroke="#bae6fd" stroke-width="1.5"/>
                <path d="M3 10.5H25" stroke="#7dd3fc" stroke-width="1.2"/>
                <line x1="11" y1="10.5" x2="11" y2="24" stroke="#7dd3fc" stroke-width="1.1" stroke-opacity="0.8"/>
                <circle cx="7" cy="7.3" r="1.2" fill="#fde047"/>
                <line x1="10.5" y1="7.3" x2="21.5" y2="7.3" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="14" y1="14.5" x2="21.5" y2="14.5" stroke="#fef08a" stroke-width="1.7" stroke-linecap="round"/>
                <line x1="14" y1="19.5" x2="21.5" y2="19.5" stroke="#6ee7b7" stroke-width="1.7" stroke-linecap="round"/>
                <path d="M6 13.8L8.4 16.2M8.4 13.8L6 16.2M6 18.6L8.4 21M8.4 18.6L6 21" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
              </svg>
              <span>고패 총배율표</span>
            </div>
            <div class="radio-pill tier-step-5 ${calcTabId==='tab-passive-step'?'selected':''}" onclick="openDeepCalculator('tab-passive-step', true)" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 8px; font-size:12.5px;">
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;">
                <rect x="4" y="17.5" width="4.8" height="6.5" rx="1.4" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1"/>
                <rect x="11.5" y="13" width="4.8" height="11" rx="1.4" fill="#c084fc" stroke="#4c1d95" stroke-width="1"/>
                <rect x="19" y="8" width="5" height="16" rx="1.4" fill="#fde047" stroke="#92400e" stroke-width="1"/>
                <path d="M4.5 13L11.5 8.5L15 10.5L22.5 3.5" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18 3.5H23V8.5" stroke="#fde047" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>구간별 상승표</span>
            </div>
          </div>`;
      } else {
        groupBar.style.display = 'none';
      }
    }

    document.querySelectorAll('#deep_calc_view .tab-content').forEach(el => el.style.display = 'none');
    const target = document.getElementById(calcTabId);
    if (target) target.style.display = 'block';

    if (calcTabId === 'tab-connect') {
      renderConnectAccordions();
      calculateBestConnectLoadout();
      maybeOpenHelperCondModal('connect');
    } else if (calcTabId === 'tab-union') {
      switchUnionType(currentUnionType || 'skill');
    }
    else if (calcTabId === 'tab-enchant') { initEnchantSystemUI(); }
    else if (calcTabId === 'tab-mcard') { renderMcardAll(); maybeOpenHelperCondModal('mcard'); }
    else if (calcTabId === 'tab-btrait') { renderBasicTraitAll(); maybeOpenHelperCondModal('btrait'); }
    else if (calcTabId === 'tab-deck') { renderDeckHelperAll(); maybeOpenHelperCondModal('deck'); }
    else if (calcTabId === 'tab-guardian-book') { renderGuardianBookAll(); }
    else if (calcTabId === 'tab-passive-helper' && typeof renderPassiveHelperAll === 'function') { renderPassiveHelperAll(); }
    else if (calcTabId === 'tab-refine') { initRefSimUI(); }
    else if (calcTabId === 'tab-passive-break') { calculateAncientPassiveBreak(); }
    else if (calcTabId === 'tab-passive-mult' || calcTabId === 'tab-passive-step') { renderAncientPassiveMultTables(); }
  }

  function handleFloatingBack() {

    if (document.getElementById("mode_encyclopedia_container")?.style.display === "block" && document.getElementById("ency_detail_view")?.style.display === "block") {
      openEncyclopediaHub();
      return;
    }

    if (document.getElementById("mode_stage_diag_container")?.style.display === "block") {
      switchMainMode(currentMainMode);
      return;
    }
    // 1) 전직 특성 도우미 상세(1~3차)에서 뒤로가기 -> 1~4차 차수 선택 허브로 복귀
    if (currentGuideType === 'trait' && currentTraitTabStep !== 0 && document.getElementById("guides_detail_view")?.style.display === "block") {
      changeTraitTabStep(0);
      return;
    }
    // 2) 전직 특성 1~4차 허브에서 뒤로가기 -> 도우미 모음으로 복귀
    if (currentGuideType === 'trait' && currentGuideOrigin === 'helpers' && document.getElementById("guides_detail_view")?.style.display === "block") {
      switchMainMode('helpers');
      return;
    }
    // 3) 각성 우선순위 세부 화면에서 뒤로가기 -> 각성 우선순위 허브(1.~3.)로 복귀
    if (currentGuideType === 'awakening_order' && awkSubView !== 'hub' && document.getElementById("guides_detail_view")?.style.display === "block") {
      openAwkSubView('hub');
      return;
    }
    // 4) 각성 우선순위 허브에서 뒤로가기 -> 진입 경로(helpers)로 복귀
    if (currentGuideType === 'awakening_order' && currentGuideOrigin === 'helpers' && document.getElementById("guides_detail_view")?.style.display === "block") {
      switchMainMode('helpers');
      return;
    }
    // 5) 전환 판정기에서 뒤로가기 -> 도우미 모음으로 복귀
    if (currentGuideType === 'transition_beta' && currentGuideOrigin === 'helpers' && document.getElementById("guides_detail_view")?.style.display === "block") {
      switchMainMode('helpers');
      return;
    }
    switchMainMode(currentMainMode);
  }

  // =========================================================================
  // [SECTION 3] 로컬 자동 저장 · 3슬롯 멀티 프리셋 · 통합 인벤토리 & 스펙 코드
  // =========================================================================
  const STORAGE_KEY = 'shk_calc_v300_state';
  const UNION_STORAGE_KEY_FINAL = 'sh_calc_union_saved_v380';
  const ALL_CALC_INPUTS_STORAGE_KEY = 'sh_calc_all_resource_inputs_v393';
  const MASTER_INV_STORAGE_KEY = 'sh_master_inventory_v394';
  const SLOT_META_KEY = 'shk_v400_slot_meta';
  const SLOT_DATA_PREFIX = 'shk_v400_slot_data_';

  let isRestoringState = false;
  let isUnionStorageReady = false;
  let saveDebounceTimer = null;
  let masterEquipRefine = { scythe: 15, orb: 15, accessory: 15 };
  const INITIAL_DOM_DEFAULTS = {};

  window.shkSlotMeta = {
    activeSlot: 1,
    names: { 1: '본계정', 2: '부계정', 3: '3계정' }
  };

  const SAVED_CALC_FIELD_IDS = [
    'jc1_cur_lv', 'jc1_tar_lv', 'jc1_hold_ess', 'jc1_tower_reward', 'jc1_treas_reward',
    'jc2_cur_lv', 'jc2_tar_lv', 'jc2_hold_ess', 'jc2_tower_reward', 'jc2_treas_reward',
    'jc3_cur_lv', 'jc3_tar_lv', 'jc3_hold_ess', 'jc3_tower_reward', 'jc3_treas_reward',
    'jc4_cur_lv', 'jc4_tar_lv', 'jc4_hold_ess', 'jc4_tower_reward',
    'drg_cur_lv', 'drg_tar_lv', 'drg_hold_soul', 'drg_key_reward', 'drg_treas3_reward', 'drg_inc_promo', 'drg_already_promoted_cur',
    'grd_brk_cur', 'grd_brk_tar', 'grd_brk_hold_token',
    'grd_pot_cur', 'grd_pot_tar', 'grd_pot_hold_stone', 'grd_pot_hold_token',
    'grd_scr_cur', 'grd_scr_tar', 'grd_scr_hold', 'grd_scr_custom_per_lv',
    'grd_dungeon_reward', 'grd_treas2_reward',
    'ref_cur_lv', 'ref_tar_lv', 'ref_safe_mode',
    'orb_tier', 'orb_target_grade1', 'orb_target_grade2',
    'gaho_locked', 'wonhon_locked',
    'apb_passive_type', 'apb_cur_brk', 'apb_tar_brk', 'apb_unit_cnt', 'apb_hold_stone', 'apb_nest_reward', 'apb_treas3_reward',
    'p_war_gain', 'p_event_gain', 'p_daily_gain', 'p_current_holding',
    'syn_mythic_p', 'syn_mythic_s', 'syn_mythic_h', 'syn_legend_all', 'syn_unique_all', 'syn_cur_points',
    'sum_common_level', 'sum_item_holding', 'sum_item_target'
  ];

  function recordInitialDomDefaults() {
    if (Object.keys(INITIAL_DOM_DEFAULTS).length > 0) return;
    document.querySelectorAll('input[id], select[id]').forEach(el => {
      if (['global_omni_input', 'rune_search_input', 'union_search_input', 'master_spec_code_textarea'].includes(el.id)) return;
      INITIAL_DOM_DEFAULTS[el.id] = (el.type === 'checkbox') ? el.defaultChecked : el.value;
    });
  }

  function resetDomInputsToInitial() {
    Object.entries(INITIAL_DOM_DEFAULTS).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'checkbox') el.checked = Boolean(val);
      else el.value = val;
    });
  }

  function loadSlotMeta() {
    try {
      const raw = localStorage.getItem(SLOT_META_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.activeSlot) window.shkSlotMeta.activeSlot = parseInt(parsed.activeSlot, 10) || 1;
      if (parsed && parsed.names) {
        window.shkSlotMeta.names[1] = parsed.names[1] || '본계정';
        window.shkSlotMeta.names[2] = parsed.names[2] || '부계정';
        window.shkSlotMeta.names[3] = parsed.names[3] || '3계정';
      }
    } catch (e) {}
  }

  function saveSlotMeta() {
    try { localStorage.setItem(SLOT_META_KEY, JSON.stringify(window.shkSlotMeta)); } catch (e) {}
  }

  function updateAllSlotUI() {
    const cur = window.shkSlotMeta.activeSlot || 1;
    [1, 2, 3].forEach(n => {
      const name = window.shkSlotMeta.names[n] || `슬롯 ${n}`;
      const fBtn = document.getElementById(`float_slot_btn_${n}`);
      if (fBtn) { fBtn.classList.toggle('active', n === cur); fBtn.innerText = `${n}. ${name}`; }
      const bBtn = document.getElementById(`banner_slot_btn_${n}`);
      if (bBtn) { bBtn.classList.toggle('active', n === cur); bBtn.innerText = `${n}. ${name}`; }
      const mBtn = document.getElementById(`modal_slot_btn_${n}`);
      if (mBtn) {
        mBtn.classList.toggle('active', n === cur);
        mBtn.textContent = '';
        const tag = document.createElement('span');
        tag.style.color = '#fde047';
        tag.textContent = `#${n} `;
        mBtn.appendChild(tag);
        mBtn.appendChild(document.createTextNode(String(name).slice(0, 12)));
      }
    });
    const activeBadge = document.getElementById('modal_active_slot_label');
    if (activeBadge) activeBadge.innerText = `현재 선택: #${cur} ${window.shkSlotMeta.names[cur]}`;
  }

  function syncActiveSlotStorage() {
    try {
      const s = window.shkSlotMeta.activeSlot || 1;
      const snap = {
        s300: localStorage.getItem(STORAGE_KEY) || null,
        union: localStorage.getItem(UNION_STORAGE_KEY_FINAL) || null,
        calc: localStorage.getItem(ALL_CALC_INPUTS_STORAGE_KEY) || null,
        minv: localStorage.getItem(MASTER_INV_STORAGE_KEY) || null,
        gems: localStorage.getItem(SC_GEMS_STORAGE_KEY) || null
      };
      localStorage.setItem(SLOT_DATA_PREFIX + s, JSON.stringify(snap));
    } catch (e) {}
  }

  let _hasPendingAutoSave = false;

  function triggerAutoSave() {
    if (isRestoringState) return;
    _hasPendingAutoSave = true;
    if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => {
      saveDebounceTimer = null;
      _hasPendingAutoSave = false;
      if (window.requestIdleCallback) requestIdleCallback(() => saveUserSettings(false), { timeout: 1500 });
      else saveUserSettings(false);
    }, 1200);
  }

  window.addEventListener('pagehide', () => {
    if (_hasPendingAutoSave && !isRestoringState) {
      _hasPendingAutoSave = false;
      saveUserSettings(false);
    }
  });

  function saveUnionDataToLocal(forceEmpty = false) {
    if (!isUnionStorageReady && !forceEmpty) return;
    try {
      const skillCnt = Object.keys((unionUserSpecs && unionUserSpecs.skill) || {}).length;
      const heroCnt = Object.keys((unionUserSpecs && unionUserSpecs.hero) || {}).length;
      if (!forceEmpty && skillCnt === 0 && heroCnt === 0) {
        const existingRaw = localStorage.getItem(UNION_STORAGE_KEY_FINAL);
        if (existingRaw) {
          const ex = JSON.parse(existingRaw);
          const exCnt = Object.keys(ex?.unionUserSpecs?.skill || {}).length + Object.keys(ex?.unionUserSpecs?.hero || {}).length;
          if (exCnt > 1) return;
        }
      }
      localStorage.setItem(UNION_STORAGE_KEY_FINAL, JSON.stringify({
        unionUserSpecs: unionUserSpecs || { skill: {}, hero: {} },
        currentUnionStageIdx: typeof currentUnionStageIdx === 'number' ? currentUnionStageIdx : 0,
        currentUnionType: currentUnionType || 'skill'
      }));
    } catch (e) {}
  }

  function saveAllResourceCalcInputs() {
    if (isRestoringState) return;
    try {
      const data = {
        currentGrowthSubTab,
        currentGuardianMode,
        currentRefineEquip,
        currentRefineRes,
        currentGahoType,
        fields: {}
      };
      SAVED_CALC_FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        data.fields[id] = (el.type === 'checkbox') ? el.checked : el.value;
      });
      localStorage.setItem(ALL_CALC_INPUTS_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function saveMasterInvExtraState() {
    try {
      localStorage.setItem(MASTER_INV_STORAGE_KEY, JSON.stringify({ masterEquipRefine }));
    } catch (e) {}
  }

  function saveUserSettings(isManual) {
    if (isRestoringState) return;
    try {
      saveUnionDataToLocal(false);
      saveAllResourceCalcInputs();
      saveMasterInvExtraState();
      saveSoulGemsToLocal();

      const inputsData = {};
      document.querySelectorAll('input[id], select[id]').forEach(el => {
        if (['rune_search_input', 'union_search_input', 'global_omni_input', 'trait2_lv_slider', 'trait4_lv_slider', 'ui_tog_solaris9', 'ui_tog_bleed'].includes(el.id)) return;
        if (el.id.startsWith('eq_inv_') || el.id.startsWith('u_brk_') || el.id.startsWith('sc_gem_add_') || el.id.startsWith('minv_') || el.id.startsWith('diag_') || el.id.startsWith('shk_') || el.id.startsWith('fb_') || el.id.startsWith('comm_') || el.id.startsWith('gb_') || el.id.startsWith('ss_')) return;
        inputsData[el.id] = (el.type === 'checkbox') ? el.checked : el.value;
      });

      const state = {
        selectedAncients: Array.from(selectedAncients),
        excludedMaterials: Array.from(excludedMaterials),
        ownedRunes: Array.from(ownedRunes),
        currentRuneJob,
        currentRuneElem,
        ownedCoresEntries: Array.from(ownedCoresMap.entries()),
        currentConnectStageSlots,
        currentConnectJob,
        currentConnectElem,
        selectedEquipType,
        equipInventories,
        inputs: inputsData,
        unionUserSpecs,
        trait2SealAwk65,
        trait2Job1Lv80,
        currentUnionStageIdx,
        stageDiagState,
        mcardUserSpecs,
        mcardCondState,
        transCheckState,
        basicTraitState,
        guardianBookSpecs,
        guardianBookMeta,
        msEnabled: (typeof msEnabled !== 'undefined') ? msEnabled : true,
        msOwnedMap: (typeof msOwnedMap !== 'undefined') ? msOwnedMap : {},
        msCondState: (typeof msCondState !== 'undefined') ? msCondState : null,
        deckHelperPref: (typeof deckHelperPref !== 'undefined') ? deckHelperPref : null,
        extraCondFlags: {
          traitUseOvergrowth: typeof traitUseOvergrowth !== 'undefined' ? Boolean(traitUseOvergrowth) : false,
          reaperHas3Ancient: typeof reaperHas3Ancient !== 'undefined' ? Boolean(reaperHas3Ancient) : false,
          hasElemCreate10: typeof hasElemCreate10 !== 'undefined' ? Boolean(hasElemCreate10) : false,
          trait4thMainSkill3Awk: typeof trait4thMainSkill3Awk !== 'undefined' ? Boolean(trait4thMainSkill3Awk) : true,
          mage4th80Mode: typeof mage4th80Mode !== 'undefined' ? mage4th80Mode : 'fate2',
          trait4thExSkillMode: typeof trait4thExSkillMode !== 'undefined' ? trait4thExSkillMode : 'auto'
        }
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      syncActiveSlotStorage();

      const widget = document.getElementById('floating_save_widget');
      const statusRow = document.getElementById('save_status_indicator');
      const timeLabel = document.getElementById('save_time_label');
      const miniTxt = document.getElementById('drawer_mini_status');
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

      if (statusRow) {
        statusRow.classList.add('active');
 statusRow.firstElementChild.innerText = isManual ? '수동 저장 완료!': '자동 저장됨';
      }
      if (timeLabel) timeLabel.innerText = timeStr;
      if (miniTxt) {
        miniTxt.style.color = '#fde047';
        setTimeout(() => { miniTxt.style.color = '#34d399'; }, 600);
      }
      if (widget && isManual) {
        widget.classList.add('saved-flash');
        setTimeout(() => widget.classList.remove('saved-flash'), 700);
      }
      updateAllSlotUI();
      if (typeof window.shkNotifyCloudDirty === 'function') window.shkNotifyCloudDirty(isManual);
    } catch (e) {}
  }

  function loadUserSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      isRestoringState = true;
      const state = JSON.parse(raw);

      if (state.selectedAncients) selectedAncients = new Set(state.selectedAncients);
      if (state.excludedMaterials) excludedMaterials = new Set(state.excludedMaterials);
      if (state.ownedRunes) ownedRunes = new Set(state.ownedRunes);
      if (state.currentRuneJob) currentRuneJob = currentConnectJob = guideJob = state.currentRuneJob;
      if (state.currentRuneElem) currentRuneElem = currentConnectElem = guideElem = state.currentRuneElem;
      if (state.ownedCoresEntries) ownedCoresMap = new Map(state.ownedCoresEntries);
      if (state.currentConnectStageSlots) currentConnectStageSlots = state.currentConnectStageSlots;
      if (state.equipInventories) equipInventories = state.equipInventories;
      if (state.selectedEquipType) selectedEquipType = state.selectedEquipType;
      if (state.unionUserSpecs) unionUserSpecs = state.unionUserSpecs;
      if (state.currentUnionStageIdx !== undefined) currentUnionStageIdx = state.currentUnionStageIdx;
      // loadUserSettings() 안의 state 복원 블록 내부에 추가:
      if (typeof state.trait2SealAwk65 === 'boolean') trait2SealAwk65 = state.trait2SealAwk65;
      if (typeof state.trait2Job1Lv80 === 'boolean') trait2Job1Lv80 = state.trait2Job1Lv80;
      if (state.stageDiagState) stageDiagState = mergeDefaultStageDiagState(state.stageDiagState);
      if (state.mcardUserSpecs) mcardUserSpecs = state.mcardUserSpecs;
      if (state.mcardCondState) mcardCondState = { ...mcardCondState, ...state.mcardCondState };
      if (state.transCheckState) transCheckState = { ...transCheckState, ...state.transCheckState };
      if (state.basicTraitState) { basicTraitState = { ...basicTraitState, ...state.basicTraitState }; const btInp = document.getElementById('bt_char_lv_input'); if (btInp) btInp.value = String(basicTraitState.lv); }
      if (state.guardianBookSpecs) guardianBookSpecs = state.guardianBookSpecs;
      if (state.guardianBookMeta) guardianBookMeta = { ...guardianBookMeta, ...state.guardianBookMeta };
      if (typeof state.msEnabled === 'boolean' && typeof msEnabled !== 'undefined') msEnabled = state.msEnabled;
      if (state.msOwnedMap && typeof msOwnedMap !== 'undefined') msOwnedMap = { ...state.msOwnedMap };
      if (state.msCondState && typeof msCondState !== 'undefined') msCondState = { ...createDefaultMsCondState(), ...state.msCondState };
      if (state.deckHelperPref && typeof deckHelperPref !== 'undefined') {
        deckHelperPref = { ...deckHelperPref, ...state.deckHelperPref, showCompare: false, showRoadmap: false };
      }
      if (state.extraCondFlags) {
        const ef = state.extraCondFlags;
        if (typeof ef.traitUseOvergrowth === 'boolean' && typeof traitUseOvergrowth !== 'undefined') traitUseOvergrowth = ef.traitUseOvergrowth;
        if (typeof ef.reaperHas3Ancient === 'boolean' && typeof reaperHas3Ancient !== 'undefined') reaperHas3Ancient = ef.reaperHas3Ancient;
        if (typeof ef.hasElemCreate10 === 'boolean' && typeof hasElemCreate10 !== 'undefined') hasElemCreate10 = ef.hasElemCreate10;
        if (typeof ef.trait4thMainSkill3Awk === 'boolean' && typeof trait4thMainSkill3Awk !== 'undefined') trait4thMainSkill3Awk = ef.trait4thMainSkill3Awk;
        if (ef.mage4th80Mode && typeof mage4th80Mode !== 'undefined') mage4th80Mode = ef.mage4th80Mode;
        if (ef.trait4thExSkillMode && typeof trait4thExSkillMode !== 'undefined') trait4thExSkillMode = ef.trait4thExSkillMode;
      }

      if (state.inputs) {
        Object.keys(state.inputs).forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;
          if (id === 'rune_cond_solaris9' || id === 'rune_cond_bleed') {
            const val = state.inputs[id];
            el.value = (val === true || val === '1' || val === 1) ? '1' : '0';
          } else if (el.type === 'checkbox') {
            el.checked = Boolean(state.inputs[id]);
          } else {
            el.value = state.inputs[id];
          }
        });
      }
    } catch (e) {
    } finally {
      restorePinnedLayoutsFromLocal();
      isRestoringState = false;
    }
  }

  function loadUnionDataFromLocal() {
    try {
      const raw = localStorage.getItem(UNION_STORAGE_KEY_FINAL);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.unionUserSpecs) {
          unionUserSpecs = {
            skill: parsed.unionUserSpecs.skill || {},
            hero: parsed.unionUserSpecs.hero || {}
          };
          if (typeof parsed.currentUnionStageIdx === 'number') {
            currentUnionStageIdx = parsed.currentUnionStageIdx;
          }
        }
      }
    } catch (e) {}
    isUnionStorageReady = true;
  }

  function loadAllResourceCalcInputs() {
    try {
      const raw = localStorage.getItem(ALL_CALC_INPUTS_STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data) return;
      isRestoringState = true;
      if (data.fields) {
        Object.keys(data.fields).forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;
          if (el.type === 'checkbox') el.checked = Boolean(data.fields[id]);
          else el.value = data.fields[id];
        });
      }
      if (data.currentRefineEquip) currentRefineEquip = data.currentRefineEquip;
      if (data.currentRefineRes) currentRefineRes = data.currentRefineRes;
      if (data.currentGahoType) currentGahoType = data.currentGahoType;
      if (data.currentGuardianMode) currentGuardianMode = data.currentGuardianMode;
      if (data.currentGrowthSubTab) currentGrowthSubTab = data.currentGrowthSubTab;
    } catch (e) {
    } finally {
      isRestoringState = false;
    }
  }

  function loadMasterInvExtraState() {
    try {
      const raw = localStorage.getItem(MASTER_INV_STORAGE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d && d.masterEquipRefine) masterEquipRefine = d.masterEquipRefine;
    } catch (e) {}
  }

  function syncTraitLevelsFromInputs() {
    const l1 = parseInt(document.getElementById('jc1_cur_lv')?.value, 10);
    const l2 = parseInt(document.getElementById('jc2_cur_lv')?.value, 10);
    const l3 = parseInt(document.getElementById('jc3_cur_lv')?.value, 10);
    const l4 = parseInt(document.getElementById('jc4_cur_lv')?.value, 10);
    if (!isNaN(l1)) currentTrait1stLv = Math.max(1, Math.min(150, l1));
    if (!isNaN(l2)) currentTrait2ndLv = Math.max(1, Math.min(180, l2));
    if (!isNaN(l3)) currentTrait3rdLv = Math.max(0, Math.min(60, l3));
    if (!isNaN(l4)) currentTrait4thLv = Math.max(0, Math.min(85, l4));
  }

  function refreshAllActiveViews() {
    syncTraitLevelsFromInputs();
    ['reaper', 'mage', 'lord'].forEach(j => {
      document.getElementById('rune_job_' + j)?.classList.toggle('selected', j === currentRuneJob);
      document.getElementById('sc_job_' + j)?.classList.toggle('selected', j === currentConnectJob);
      document.getElementById('g_job_' + j)?.classList.toggle('selected', j === guideJob);
    });
    ['fire', 'light', 'dark'].forEach(e => {
      document.getElementById('rune_elem_' + e)?.classList.toggle('selected', e === currentRuneElem);
      document.getElementById('sc_elem_' + e)?.classList.toggle('selected', e === currentConnectElem);
      document.getElementById('g_elem_' + e)?.classList.toggle('selected', e === guideElem);
    });
    [2, 3, 4, 5, 6].forEach(s => {
      document.getElementById('sc_stage_' + s)?.classList.toggle('selected', s === currentConnectStageSlots);
    });

    selectRefineEquip(currentRefineEquip, true);
    selectRefineResource(currentRefineRes, true);
    selectGahoType(currentGahoType);
    renderAncientCards();
    calculateAncientPassiveBreak();
    calculateAncientCost();
    calculateSynergyDetailed();
    calculateOrbExpected();
    renderEquipRateTable();
    calculateWonhon();
    switchGuardianMode(currentGuardianMode, true);
    calculateAllGrowthCalcs();

    if (document.getElementById('newbie_rune_view')?.style.display !== 'none') renderRuneHelperAccordions();
    calculateBestRuneLoadout();
    if (document.getElementById('tab-connect')?.style.display !== 'none') renderConnectAccordions();
    calculateBestConnectLoadout();
    if (document.getElementById('tab-union')?.style.display !== 'none') renderUnionAll();
    if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
    if (document.getElementById('tab-mcard')?.style.display !== 'none' && typeof renderMcardAll === 'function') renderMcardAll();
    if (document.getElementById('tab-btrait')?.style.display !== 'none' && typeof renderBasicTraitAll === 'function') renderBasicTraitAll();
    if (document.getElementById('tab-deck')?.style.display !== 'none' && typeof renderDeckHelperAll === 'function') renderDeckHelperAll();
      if (document.getElementById('tab-passive-helper')?.style.display !== 'none' && typeof renderPassiveHelperAll === 'function') renderPassiveHelperAll();
    if (document.getElementById('tab-guardian-book')?.style.display !== 'none' && typeof renderGuardianBookAll === 'function') renderGuardianBookAll();
    if (document.getElementById('guides_detail_view')?.style.display !== 'none') renderBuildGuideContent();
    if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
    if (document.getElementById('mode_stage_diag_container')?.style.display === 'block') renderStageDiagAll();
}

  function clearMemoryStateForEmptySlot(skipRender = false) {
    if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(UNION_STORAGE_KEY_FINAL);
    localStorage.removeItem(ALL_CALC_INPUTS_STORAGE_KEY);
    localStorage.removeItem(MASTER_INV_STORAGE_KEY);
    localStorage.removeItem(SC_GEMS_STORAGE_KEY);
    ownedSoulGems = [];

    resetAllHelperDiffBaselines();
    resetDomInputsToInitial();
    selectedAncients.clear();
    excludedMaterials.clear();
    ownedRunes.clear();
    ownedCoresMap.clear();
    equipInventories = { scythe: {}, orb: {}, accessory: {} };
    unionUserSpecs = { skill: {}, hero: {} };
    currentUnionStageIdx = 0;
    masterEquipRefine = { scythe: 15, orb: 15, accessory: 15 };
    currentRuneJob = currentConnectJob = guideJob = 'reaper';
    currentRuneElem = currentConnectElem = guideElem = 'fire';
    currentConnectStageSlots = 6;
    trait2SealAwk65 = true;
    stageDiagState = createDefaultStageDiagState();
    mcardUserSpecs = {};
    mcardCondState = { narita3: false, hcrit: false, idealSyn: false, jobTier: 3, chap: 800, scoreOverride: '' };
    transCheckState = { is3rdJob: false, anc1_frenzy: false, anc2_pierce: false, anc3_elem: false };
    basicTraitState = { lv: 25000, subTab: 'basic', job3Lv10: true, job3Lv30: true };
    guardianBookSpecs = {};
    guardianBookMeta = { hideDone: false, holdToken: 0, holdStone: 0, holdScroll: 0, dungeonRew: 3000, treas2Rew: 5000 };
    if (typeof msOwnedMap !== 'undefined') { msEnabled = true; msOwnedMap = {}; msCondState = createDefaultMsCondState(); }

    if (!skipRender) refreshAllActiveViews();
  }

  function applySnapshotToLiveApp(snapshot) {
    const hasData = snapshot && (snapshot.s300 || snapshot.union || snapshot.calc || snapshot.minv || snapshot.gems);
    clearMemoryStateForEmptySlot(Boolean(hasData));
    if (hasData) {
      isRestoringState = true;
      try {
        if (snapshot.s300) { localStorage.setItem(STORAGE_KEY, snapshot.s300); loadUserSettings(); }
        if (snapshot.union) { localStorage.setItem(UNION_STORAGE_KEY_FINAL, snapshot.union); loadUnionDataFromLocal(); }
        if (snapshot.calc) { localStorage.setItem(ALL_CALC_INPUTS_STORAGE_KEY, snapshot.calc); loadAllResourceCalcInputs(); }
        if (snapshot.minv) { localStorage.setItem(MASTER_INV_STORAGE_KEY, snapshot.minv); loadMasterInvExtraState(); }
        if (snapshot.gems) {
        localStorage.setItem(SC_GEMS_STORAGE_KEY, snapshot.gems);
        try { ownedSoulGems = JSON.parse(snapshot.gems) || []; } catch (e) { ownedSoulGems = []; }
        }
      } finally {
        isRestoringState = false;
      }
      refreshAllActiveViews();
    }
    updateAllSlotUI();
  }

  function switchAccountSlot(slotNum) {
    const target = parseInt(slotNum, 10);
    if (![1, 2, 3].includes(target) || target === window.shkSlotMeta.activeSlot) return;

    if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }
    saveUserSettings(false);

    window.shkSlotMeta.activeSlot = target;
    saveSlotMeta();

    let targetSnap = null;
    try {
      const raw = localStorage.getItem(SLOT_DATA_PREFIX + target);
      if (raw) targetSnap = JSON.parse(raw);
    } catch (e) {}

    applySnapshotToLiveApp(targetSnap);

    const widget = document.getElementById('floating_save_widget');
    const ind = document.getElementById('save_status_indicator');
    if (widget) {
      widget.classList.add('saved-flash');
      setTimeout(() => widget.classList.remove('saved-flash'), 700);
    }
    if (ind) {
      const sName = window.shkSlotMeta.names[target] || `슬롯 ${target}`;
      ind.innerHTML = `<span>${shkIco('check','is-ok')}[${sName}] 전환됨</span><span style="font-size:10px; font-weight:normal;">슬롯 ${target}</span>`;
    }
  }

  function renameActiveAccountSlot() {
    const cur = window.shkSlotMeta.activeSlot || 1;
    const curName = window.shkSlotMeta.names[cur] || `슬롯 ${cur}`;
 const newName = prompt(`[${cur}번 슬롯]의 새 이름을 입력하세요 (최대 12자, 예: 본계정, 부계정, 사신부계):`, curName);
    if (newName === null) return;
    window.shkSlotMeta.names[cur] = newName.trim().slice(0, 12) || `슬롯 ${cur}`;
    saveSlotMeta();
    updateAllSlotUI();
    if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
  }

  function resetAllSavedSettings() {
    const cur = window.shkSlotMeta.activeSlot || 1;
    const sName = window.shkSlotMeta.names[cur] || `슬롯 ${cur}`;
 if (!confirm(`현재 선택된 [#${cur} ${sName}] 슬롯의 모든 저장 데이터를 초기화하시겠습니까?\n(다른 슬롯의 데이터는 안전하게 유지됩니다)`)) return;
    localStorage.removeItem(SLOT_DATA_PREFIX + cur);
    localStorage.removeItem(getPinnedLayoutKey());
    clearMemoryStateForEmptySlot(false);
 alert(`[#${cur} ${sName}] 슬롯이 초기화되었습니다.`);
  }

  // ==================== 통합 인벤토리 모달 & 스펙 코드 (SHK-V1 / SHK-ALL) ====================
  function initMasterInventorySelects() {
    const fillRefineSel = (id, defVal) => {
      const el = document.getElementById(id);
      if (!el) return;
      let h = `<option value="-1">미보유 (영원 제작 전)</option>`;
      for (let i = 0; i <= 20; i++) h += `<option value="${i}" ${i === defVal ? 'selected' : ''}>Lv.${i} 연마</option>`;
      el.innerHTML = h;
    };
    fillRefineSel('minv_ref_scythe', masterEquipRefine.scythe ?? 15);
    fillRefineSel('minv_ref_orb', masterEquipRefine.orb ?? 15);
    fillRefineSel('minv_ref_acc', masterEquipRefine.accessory ?? 15);

    const uStgSel = document.getElementById('minv_union_stage');
    if (uStgSel && typeof UNION_STAGE_MILESTONES !== 'undefined') {
      uStgSel.innerHTML = UNION_STAGE_MILESTONES.map(m => `<option value="${m.idx}">${m.label} (${m.sub})</option>`).join('');
    }
    const gBrkSel = document.getElementById('minv_grd_brk');
    if (gBrkSel) {
      let bh = '';
      for (let i = 0; i <= 10; i++) bh += `<option value="${i}">${i}돌파 (Max Lv.${20 + i * 10})</option>`;
      gBrkSel.innerHTML = bh;
    }
    const gPotSel = document.getElementById('minv_grd_pot');
    if (gPotSel) {
      let ph = '';
      for (let lv = 0; lv <= 100; lv += 5) ph += `<option value="${lv}">잠재 Lv.${lv}</option>`;
      gPotSel.innerHTML = ph;
    }
  }

  function syncUnionToRuneConditions() {
    if (typeof getUnionSpecByName !== 'function') return;
    const elisia = getUnionSpecByName('hero', '엘리시아');
    const over   = getUnionSpecByName('skill', '오버드라이브');
    const solar  = getUnionSpecByName('hero', '솔라리스');
    const wave   = getUnionSpecByName('skill', '크림슨 웨이브');

    const elSel = document.getElementById('rune_elisia_awk');
    if (elSel && elisia.found && elisia.owned) elSel.value = String(elisia.awk);
    const ovSel = document.getElementById('rune_overdrive_awk');
    if (ovSel && over.found && over.owned) ovSel.value = String(over.awk);
    const solSel = document.getElementById('rune_cond_solaris9');
    if (solSel && solar.found && solar.owned) solSel.value = solar.brk >= 9 ? '1' : '0';
    const wavSel = document.getElementById('rune_cond_bleed');
    if (wavSel && wave.found && wave.owned) wavSel.value = '1';
    const narita = getUnionSpecByName('hero', '나리타');
    if (narita && narita.found && narita.owned && typeof mcardCondState !== 'undefined') mcardCondState.narita3 = (narita.awk >= 3);
  }

  function syncSoulConnectJobLv() {
    const lv4 = parseInt(document.getElementById('jc4_cur_lv')?.value || '0', 10);
    const lv3 = parseInt(document.getElementById('jc3_cur_lv')?.value || '0', 10);
    const lv2 = parseInt(document.getElementById('jc2_cur_lv')?.value || '0', 10);
    const lv1 = parseInt(document.getElementById('jc1_cur_lv')?.value || '0', 10);
    const scJobLvEl = document.getElementById('sc_sel_joblv');
    if (scJobLvEl) {
      if (lv4 > 0 || lv3 > 1) scJobLvEl.value = '3';
      else if (lv2 > 1) scJobLvEl.value = '2';
      else if (lv1 >= 1) scJobLvEl.value = '1';
    }
    if (typeof mcardCondState !== 'undefined') mcardCondState.jobTier = lv3 >= 1 ? 3 : (lv2 >= 1 ? 2 : (lv1 >= 1 ? 1 : 0));
    if (typeof sync3rdJobFromLevels === 'function') sync3rdJobFromLevels();
    if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
    calculateBestConnectLoadout();
  }

  function onRuneJobLvChanged(val) {
    const v = parseInt(val, 10);
    const jc1 = document.getElementById('jc1_cur_lv');
    const mJob1 = document.getElementById('minv_job1_lv');
    if (v >= 80 && jc1 && parseInt(jc1.value, 10) < 80) {
      jc1.value = '80'; if (mJob1) mJob1.value = '80';
    } else if (v === 60 && jc1 && parseInt(jc1.value, 10) < 60) {
      jc1.value = '60'; if (mJob1) mJob1.value = '60';
    }
    calculateBestRuneLoadout();
    calculateAllGrowthCalcs();
    triggerAutoSave();
  }

  function onRuneWeapRefineSelectChange() {
    const s = parseInt(document.getElementById('rc_ref_scythe_lv')?.value ?? '15', 10);
    const o = parseInt(document.getElementById('rc_ref_orb_lv')?.value ?? '15', 10);
    const a = parseInt(document.getElementById('rc_ref_acc_lv')?.value ?? '15', 10);
    masterEquipRefine = { scythe: s, orb: o, accessory: a };
    saveMasterInvExtraState();

    const sumRef = Math.max(0, s) + Math.max(0, o) + Math.max(0, a);
    const refStateEl = document.getElementById('rc_refine_state');
    if (refStateEl) refStateEl.value = sumRef >= 35 ? 'all' : '15only';

    calculateBestRuneLoadout();
    triggerAutoSave();
  }

  function onMasterInvRefineChange() {
    const sLv = parseInt(document.getElementById('minv_ref_scythe')?.value ?? '15', 10);
    const oLv = parseInt(document.getElementById('minv_ref_orb')?.value ?? '15', 10);
    const aLv = parseInt(document.getElementById('minv_ref_acc')?.value ?? '15', 10);
    masterEquipRefine = { scythe: sLv, orb: oLv, accessory: aLv };
    saveMasterInvExtraState();

    const mapToBucket = (lv) => lv < 0 ? '-1' : (lv >= 15 ? '15' : (lv >= 10 ? '10' : '0'));
    const rS = document.getElementById('rc_ref_scythe_lv');
    const rO = document.getElementById('rc_ref_orb_lv');
    const rA = document.getElementById('rc_ref_acc_lv');
    if (rS) rS.value = mapToBucket(sLv);
    if (rO) rO.value = mapToBucket(oLv);
    if (rA) rA.value = mapToBucket(aLv);

    const sumRef = Math.max(0, sLv) + Math.max(0, oLv) + Math.max(0, aLv);
    const refStateEl = document.getElementById('rc_refine_state');
    if (refStateEl) refStateEl.value = sumRef >= 35 ? 'all' : '15only';

    const curRefLv = Math.max(0, masterEquipRefine[currentRefineEquip] ?? 10);
    const refCurSel = document.getElementById('ref_cur_lv');
    const refTarSel = document.getElementById('ref_tar_lv');
    if (refCurSel) refCurSel.value = String(curRefLv);
    if (refTarSel && parseInt(refTarSel.value, 10) <= curRefLv) {
      refTarSel.value = String(Math.min(20, curRefLv + 1));
    }

    calculateRefineExpected();
    calculateBestRuneLoadout();
    refreshMasterInventoryModalUI();
    triggerAutoSave();
  }

  function onMasterInvFieldChange(fieldType, val) {
    if (val === '' || val === null || val === undefined) return;
    if (fieldType === 'job') syncAllJobs(val);
    else if (fieldType === 'elem') syncAllElems(val);
    else if (fieldType === 'unionStage') {
      const idx = parseInt(val, 10);
      if (!isNaN(idx)) syncAllStagesFromUnionIdx(idx);
    } else if (fieldType === 'charLv') {
      const lv = Math.max(1, Math.min(50000, parseInt(val, 10) || 1));
      window.shkCharLv = lv;
      if (typeof basicTraitState !== 'undefined') {
        basicTraitState.lv = Math.max(10000, lv);
        const btInp = document.getElementById('bt_char_lv_input');
        if (btInp) btInp.value = String(basicTraitState.lv);
      }
      const rcChar = document.getElementById('rc_char_lv');
      if (rcChar) rcChar.value = lv >= 25000 ? '25000' : (lv >= 24000 ? '24000' : (lv >= 22000 ? '22000' : '0'));
      if (typeof renderPassiveHelperAll === 'function') renderPassiveHelperAll();
    } else if (fieldType === 'job1Lv') {
      const lv = Math.max(1, Math.min(150, parseInt(val, 10) || 1));
      const jc1Cur = document.getElementById('jc1_cur_lv');
      if (jc1Cur) jc1Cur.value = String(lv);
      const rcJobLv = document.getElementById('rc_job_lv');
      if (rcJobLv) rcJobLv.value = lv >= 80 ? '80' : (lv >= 60 ? '60' : '0');
      currentTrait1stLv = lv;
      syncSoulConnectJobLv();
    } else if (fieldType === 'job2Lv') {
      const lv = Math.max(1, Math.min(180, parseInt(val, 10) || 1));
      const jc2Cur = document.getElementById('jc2_cur_lv');
      if (jc2Cur) jc2Cur.value = String(lv);
      currentTrait2ndLv = lv;
      syncSoulConnectJobLv();
    } else if (fieldType === 'job3Lv') {
      const lv = Math.max(0, Math.min(60, parseInt(val, 10) || 0));
      const jc3Cur = document.getElementById('jc3_cur_lv');
      if (jc3Cur) jc3Cur.value = String(lv);
      currentTrait3rdLv = lv;
      syncSoulConnectJobLv();
    } else if (fieldType === 'job4Lv') {
      const prevLv4 = currentTrait4thLv;
      const lv = Math.max(0, Math.min(85, parseInt(val, 10) || 0));
      const jc4Cur = document.getElementById('jc4_cur_lv');
      if (jc4Cur) jc4Cur.value = String(lv);
      currentTrait4thLv = lv;
      syncSoulConnectJobLv();
      if (typeof handleTrait4thCrossAlerts === 'function') handleTrait4thCrossAlerts(prevLv4, lv);
    } else if (fieldType === 'drgLv') {
      const lv = Math.max(1, Math.min(100, parseInt(val, 10) || 1));
      const drgCur = document.getElementById('drg_cur_lv');
      if (drgCur) drgCur.value = String(lv);
    } else if (fieldType === 'grdBrk') {
      const b = Math.max(0, Math.min(10, parseInt(val, 10) || 0));
      const gCur = document.getElementById('grd_brk_cur');
      if (gCur) gCur.value = String(b);
    } else if (fieldType === 'grdPot') {
      const p = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
      const pCur = document.getElementById('grd_pot_cur');
      if (pCur) pCur.value = String(p);
    }

    calculateAllGrowthCalcs();
    calculateBestRuneLoadout();
    if (document.getElementById('guides_detail_view')?.style.display !== 'none') renderBuildGuideContent();
    refreshMasterInventoryModalUI();
    triggerAutoSave();
  }

  // ==================== 통합 인벤토리 모달 비주얼 컨트롤 (라디오 · 토글 · 스테퍼) ====================
  function setMinvRefineVal(eqKey, val) {
    const idMap = { scythe: 'minv_ref_scythe', orb: 'minv_ref_orb', accessory: 'minv_ref_acc' };
    const clamped = val < 0 ? -1 : Math.max(0, Math.min(20, val));
    const el = document.getElementById(idMap[eqKey]);
    if (el) el.value = String(clamped);
    onMasterInvRefineChange();
  }

  function toggleMinvRefineOwned(eqKey, isOwned) {
    setMinvRefineVal(eqKey, isOwned ? Math.max(0, masterEquipRefine[eqKey] < 0 ? 10 : masterEquipRefine[eqKey]) : -1);
  }

  function stepMinvRefine(eqKey, delta) {
    const cur = masterEquipRefine[eqKey] ?? 15;
    if (cur < 0) return;
    setMinvRefineVal(eqKey, Math.max(0, Math.min(20, cur + delta)));
  }

  function stepMinvNumField(inputId, fieldType, delta, minV, maxV) {
    const inp = document.getElementById(inputId);
    if (!inp) return;
    const next = Math.max(minV, Math.min(maxV, (parseInt(inp.value, 10) || minV) + delta));
    inp.value = String(next);
    onMasterInvFieldChange(fieldType, next);
  }

  function setMinvGuardianBrk(val) {
    const el = document.getElementById('minv_grd_brk');
    if (el) el.value = String(val);
    onMasterInvFieldChange('grdBrk', val);
  }

  function setMinvGuardianPot(lv) {
    const clamped = Math.max(0, Math.min(100, Math.round(lv / 5) * 5));
    const el = document.getElementById('minv_grd_pot');
    if (el) el.value = String(clamped);
    onMasterInvFieldChange('grdPot', clamped);
  }

  function stepMinvGuardianPot(delta) {
    const cur = parseInt(document.getElementById('minv_grd_pot')?.value || '0', 10) || 0;
    setMinvGuardianPot(cur + delta);
  }

  function syncMasterInvVisualControls() {
    if (typeof syncMasterInvStageVisual === 'function') syncMasterInvStageVisual();
    // 1. 직업 / 주속성 라디오
    const curJob = currentRuneJob || 'reaper';
    const curElem = currentRuneElem || 'fire';
    ['reaper', 'mage', 'lord'].forEach(j => document.getElementById('minv_pill_job_' + j)?.classList.toggle('selected', j === curJob));
    ['fire', 'light', 'dark'].forEach(e => document.getElementById('minv_pill_elem_' + e)?.classList.toggle('selected', e === curElem));

    // 2. 유니온 해금 스테이지 9칸 라디오
    const stgWrap = document.getElementById('minv_union_stage_pills');
    if (stgWrap && typeof UNION_STAGE_MILESTONES !== 'undefined') {
      const curIdx = currentUnionStageIdx || 0;
      stgWrap.innerHTML = UNION_STAGE_MILESTONES.map(m =>
        `<button type="button" class="minv-stage-pill ${m.idx === curIdx ? 'active' : ''}" onclick="onMasterInvFieldChange('unionStage', ${m.idx})">${m.label.replace(' 이상', '+')}<br><span style="font-size:9.5px; opacity:0.8;">${m.sub}</span></button>`
      ).join('');
    }

    // 3. 영원 장비 3종 연마 카드 (보유 ON/OFF 토글 + 스테퍼 + 컷 칩)
    const refWrap = document.getElementById('minv_refine_cards_wrap');
    if (refWrap) {
      const eqDefs = [
        { k: 'scythe',    name: '영원 대낫', img: 'images/scythe.png' },
        { k: 'orb',       name: '영원 오브', img: 'images/orb.png' },
        { k: 'accessory', name: '영원 장식', img: 'images/accessory.png' }
      ];
      refWrap.innerHTML = eqDefs.map(eq => {
        const lv = masterEquipRefine[eq.k] ?? 15;
        const owned = lv >= 0;
        const cuts = [0, 10, 15, 18].map(c =>
          `<button type="button" class="minv-cut-chip ${owned && lv === c ? 'active' : ''}" onclick="setMinvRefineVal('${eq.k}', ${c})">${c}강</button>`
        ).join('');
        return `<div class="minv-refine-card ${owned ? 'is-owned' : 'is-unowned'}">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
            <div style="display:flex; align-items:center; gap:7px; min-width:0;">
              <img src="${eq.img}" alt="${eq.name}" style="width:26px; height:26px; border-radius:6px; object-fit:contain; background:#090e1a; padding:2px; border:1px solid #334155;" onerror="this.style.display='none';">
              <strong style="font-size:12.5px; color:#f8fafc; white-space:nowrap;">${eq.name}</strong>
            </div>
            <label style="margin:0; cursor:pointer; display:inline-flex; align-items:center; gap:5px;" title="보유 여부 ON/OFF">
              <input type="checkbox" id="minv_tog_ref_${eq.k}" class="neon-toggle-input" ${owned ? 'checked' : ''} onchange="toggleMinvRefineOwned('${eq.k}', this.checked)">
              <span class="mini-toggle-track ${owned ? 'is-on' : ''}" style="width:36px; height:20px;"><span class="mini-toggle-thumb" style="width:14px; height:14px; ${owned ? 'transform:translateX(15px); background:#fff;' : ''}"></span></span>
            </label>
          </div>
          <div class="minv-refine-controls" style="display:flex; flex-direction:column; gap:6px;">
            <div class="minv-stepper-row">
              <button type="button" class="minv-step-btn" onclick="stepMinvRefine('${eq.k}', -1)">-</button>
              <span class="minv-step-val">${owned ? `Lv.${lv}` : '미보유'}</span>
              <button type="button" class="minv-step-btn" onclick="stepMinvRefine('${eq.k}', 1)">+</button>
            </div>
            <div class="minv-quick-cuts">${cuts}</div>
          </div>
        </div>`;
      }).join('');
    }

    // 4. 수호신 돌파 0~10 세그먼트 바
    const brkWrap = document.getElementById('minv_grd_brk_pills');
    const curBrk = parseInt(document.getElementById('minv_grd_brk')?.value || '0', 10) || 0;
    const brkBadge = document.getElementById('minv_grd_brk_badge');
    if (brkBadge) brkBadge.innerText = `${curBrk}돌파 · Max Lv.${20 + curBrk * 10}`;
    if (brkWrap) {
      let bh = '';
      for (let i = 0; i <= 10; i++) {
        bh += `<button type="button" class="minv-brk-chip ${i === curBrk ? 'active' : ''}" onclick="setMinvGuardianBrk(${i})">${i}</button>`;
      }
      brkWrap.innerHTML = bh;
    }

    // 5. 수호신 잠재능력 스테퍼 + 빠른 컷
    const curPot = parseInt(document.getElementById('minv_grd_pot')?.value || '0', 10) || 0;
    const potValEl = document.getElementById('minv_grd_pot_val');
    if (potValEl) potValEl.innerText = `Lv.${curPot}`;
    const potQuick = document.getElementById('minv_grd_pot_quick');
    if (potQuick) {
      potQuick.innerHTML = [0, 25, 50, 75, 100].map(lv =>
        `<button type="button" class="minv-cut-chip ${curPot === lv ? 'active' : ''}" onclick="setMinvGuardianPot(${lv})" style="padding:4px 8px;">${lv}</button>`
      ).join('');
    }
  }

  function refreshMasterInventoryModalUI() {
    syncUnionToRuneConditions();
    const activeEl = document.activeElement;
    const activeVal = activeEl ? activeEl.value : null;

    const jobEl = document.getElementById('minv_job');
    const elemEl = document.getElementById('minv_elem');
    if (jobEl && activeEl !== jobEl) jobEl.value = currentRuneJob || 'reaper';
    if (elemEl && activeEl !== elemEl) elemEl.value = currentRuneElem || 'fire';

    const uStgEl = document.getElementById('minv_union_stage');
    if (uStgEl && activeEl !== uStgEl) uStgEl.value = String(currentUnionStageIdx || 0);

    if (document.getElementById('minv_ref_scythe')) document.getElementById('minv_ref_scythe').value = String(masterEquipRefine.scythe ?? 15);
    if (document.getElementById('minv_ref_orb')) document.getElementById('minv_ref_orb').value = String(masterEquipRefine.orb ?? 15);
    if (document.getElementById('minv_ref_acc')) document.getElementById('minv_ref_acc').value = String(masterEquipRefine.accessory ?? 15);

    const sumRef = Math.max(0, masterEquipRefine.scythe) + Math.max(0, masterEquipRefine.orb) + Math.max(0, masterEquipRefine.accessory);
    const ownedCnt = [masterEquipRefine.scythe, masterEquipRefine.orb, masterEquipRefine.accessory].filter(v => v >= 0).length;
    const refBadge = document.getElementById('minv_refine_synergy_badge');
    if (refBadge) {
      refBadge.innerHTML = `현재 영원 무기 <strong>${ownedCnt}종 보유</strong> | 연마 총합: <strong style="color:#fde047;">${sumRef}강</strong> ${sumRef >= 35 ? '(완벽 추구 조건 (달성))' : '(완벽 추구 35강 미달)'}`;
    }

    const charLvEl = document.getElementById('minv_char_lv');
    if (charLvEl && activeEl !== charLvEl) {
      const curCharLv = window.shkCharLv || (typeof basicTraitState !== 'undefined' ? basicTraitState.lv : 25000) || 25000;
      charLvEl.value = String(curCharLv);
    }

    const syncPairs = [
      ['jc1_cur_lv', 'minv_job1_lv'], ['jc2_cur_lv', 'minv_job2_lv'],
      ['jc3_cur_lv', 'minv_job3_lv'], ['jc4_cur_lv', 'minv_job4_lv'],
      ['drg_cur_lv', 'minv_drg_lv'], ['grd_brk_cur', 'minv_grd_brk'], ['grd_pot_cur', 'minv_grd_pot']
    ];
    syncPairs.forEach(([src, dst]) => {
      const s = document.getElementById(src);
      const d = document.getElementById(dst);
      if (s && d && activeEl !== d) d.value = s.value;
    });

    if (activeEl && activeEl.id && activeEl.id.startsWith('minv_') && activeEl.tagName === 'INPUT') {
      activeEl.value = activeVal;
    }

    const runeCnt = ownedRunes.size;
    const msCnt = (typeof msOwnedMap !== 'undefined' && msOwnedMap) ? Object.keys(msOwnedMap).length : 0;
    let coreCnt = 0;
    ownedCoresMap.forEach(v => coreCnt += v);
    let uSkillCnt = 0, uHeroCnt = 0;
    Object.values(unionUserSpecs.skill || {}).forEach(s => { if (s && s.owned) uSkillCnt++; });
    Object.values(unionUserSpecs.hero || {}).forEach(s => { if (s && s.owned) uHeroCnt++; });

    const j1 = document.getElementById('jc1_cur_lv')?.value || 1;
    const j2 = document.getElementById('jc2_cur_lv')?.value || 1;
    const j3 = document.getElementById('jc3_cur_lv')?.value || 1;
    const j4 = document.getElementById('jc4_cur_lv')?.value || 0;
    const dr = document.getElementById('drg_cur_lv')?.value || 1;

    const cardsBox = document.getElementById('minv_collection_summary_cards');
    if (cardsBox) {
      cardsBox.innerHTML = `
        <div onclick="closeMasterInventoryModal(); switchMainMode('helpers'); openDeepCalculator('tab-union');" style="background:#131d33; border:1.5px solid #c084fc; border-radius:10px; padding:10px 12px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
          <div><div style="font-size:13px; font-weight:900; color:#f3e8ff;">${shkIco('temple','is-accent')}유니온 스킬·영웅 도감</div><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">보유 스킬 <strong style="color:#38bdf8;">${uSkillCnt}종</strong> · 영웅 <strong style="color:#fda4af;">${uHeroCnt}종</strong> 등록됨</div></div>
          <span style="color:#c084fc; font-weight:900; font-size:12px;">편집 ➔</span>
        </div>
        <div onclick="closeMasterInventoryModal(); switchMainMode('helpers'); openRuneHelperView();" style="background:#131d33; border:1.5px solid #f43f5e; border-radius:10px; padding:10px 12px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
          <div><div style="font-size:13px; font-weight:900; color:#ffe4e6;">보유 룬 · 마법석 도감</div><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">룬 <strong style="color:#fde047;">${runeCnt}개</strong> · 마법석 <strong style="color:#c084fc;">${msCnt}종</strong> 보유 체크됨</div></div>
          <span style="color:#fb7185; font-weight:900; font-size:12px;">편집 ➔</span>
        </div>
        <div onclick="closeMasterInventoryModal(); switchMainMode('helpers'); openDeepCalculator('tab-connect');" style="background:#131d33; border:1.5px solid #38bdf8; border-radius:10px; padding:10px 12px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
          <div><div style="font-size:13px; font-weight:900; color:#e0f2fe;">${shkIco('orbit','is-accent')}소울커넥트 보유 코어 도감</div><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">총 <strong style="color:#34d399;">${coreCnt}개</strong> 코어 보유 체크됨</div></div>
          <span style="color:#38bdf8; font-weight:900; font-size:12px;">편집 ➔</span>
        </div>
        <div onclick="closeMasterInventoryModal(); openGrowthResourceCalculator('job1');" style="background:#131d33; border:1.5px solid #10b981; border-radius:10px; padding:10px 12px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
          <div><div style="font-size:13px; font-weight:900; color:#d1fae5;">${shkIco('sword','is-ok')}전직 · 드래곤 · 수호신 계산기</div><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">1차 Lv.${j1} · 2차 Lv.${j2} · 3차 Lv.${j3} · 4차 Lv.${j4} · 용 Lv.${dr}</div></div>
          <span style="color:#34d399; font-weight:900; font-size:12px;">이동 ➔</span>
        </div>
        <div onclick="closeMasterInventoryModal(); switchMainMode('helpers'); openDeepCalculator('tab-mcard');" style="grid-column:1/-1; background:#131d33; border:1.5px solid #fb923c; border-radius:10px; padding:10px 12px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
          <div><div style="font-size:13px; font-weight:900; color:#ffedd5;">${shkIco('layers','is-warn')}몬스터 카드 보유 도감 (상급~신화 24종)</div><div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">보유 <strong style="color:#fde047;">${Object.keys(mcardUserSpecs || {}).length}종</strong> · 자동 합산 카드 점수 <strong style="color:#6ee7b7;">${getMcardAutoTotalScore()}점</strong></div></div>
          <span style="color:#fb923c; font-weight:900; font-size:12px;">편집 ➔</span>
        </div>
      `;
    }
    if (currentMasterInvTab !== 'summary') renderMasterInvInlineEditor();
    syncMasterInvVisualControls();
    updateAllSlotUI();
  }

  let _currentMyCharSubTab = 'inv';

  function restoreInlineScannerToBody() {
    const sc = document.getElementById('ss_scanner_modal_overlay');
    const host = document.getElementById('v17_mychar_panel_scanner');
    if (sc && sc.classList.contains('v17-inline-scanner-mode')) {
      sc.classList.remove('v17-inline-scanner-mode');
      sc.style.display = 'none';
      document.body.appendChild(sc);
    }
    if (host) host.style.display = 'none';
    document.getElementById('v17_nav_scanner')?.classList.remove('active');
  }

  function openScreenshotScannerTab(mode = 'skill') {
    openMyCharUnifiedWorkspace('scanner');
    const sc = document.getElementById('ss_scanner_modal_overlay');
    const host = document.getElementById('v17_mychar_panel_scanner');
    if (sc && host) {
      host.style.display = 'block';
      host.appendChild(sc);
      sc.classList.add('v17-inline-scanner-mode');
      sc.style.display = 'block';
      if (typeof switchScannerMode === 'function') switchScannerMode(mode || 'skill');
    }
    document.getElementById('v17_nav_scanner')?.classList.add('active');
    document.getElementById('stage_diag_entry_btn')?.classList.remove('active');
  }

  function openMyCharUnifiedWorkspace(subTab = 'inv') {
    if (typeof window.toggleV17MobileDrawer === 'function') window.toggleV17MobileDrawer(false);
    ['mode_deep_container', 'mode_newbie_container', 'mode_guides_container', 'mode_encyclopedia_container', 'mode_community_container'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    const mcEl = document.getElementById('mode_mychar_container');
    if (mcEl) mcEl.style.display = 'block';

    ['btn_mode_community', 'btn_mode_helpers', 'btn_mode_guides', 'btn_mode_calcs', 'btn_mode_encyclopedia'].forEach(id => {
      document.getElementById(id)?.classList.remove('active');
    });
    document.getElementById('v17_home_banner')?.classList.add('is-hidden-view');
    switchMyCharSubTab(subTab);
  }

  window.switchInvSubSection = function(secKey = 'basic') {
    const valid = ['basic', 'growth', 'account'].includes(secKey) ? secKey : 'basic';
    ['basic', 'growth', 'account'].forEach(k => {
      const pane = document.getElementById(`v17_inv_pane_${k}`);
      if (pane) pane.style.display = (k === valid) ? 'block' : 'none';
      document.getElementById(`v17_inv_sec_btn_${k}`)?.classList.toggle('active', k === valid);
    });
  };

  function switchMyCharSubTab(subTab = 'inv') {
    const validTab = ['inv', 'diag', 'compare', 'scanner'].includes(subTab) ? subTab : 'inv';
    _currentMyCharSubTab = validTab;
    const isScanner = (validTab === 'scanner');
    const isInv     = (validTab === 'inv');
    const isDiag    = (validTab === 'diag');
    const isCompare = (validTab === 'compare');

    if (!isScanner) restoreInlineScannerToBody();

    const pInv     = document.getElementById('v17_mychar_panel_inv');
    const pDiag    = document.getElementById('v17_mychar_panel_diag');
    const sdEl     = document.getElementById('mode_stage_diag_container');
    const predCard = document.getElementById('v17_diag_predict_anchor');
    const cmpCard  = document.getElementById('v17_diag_compare_anchor');

    if (pInv)     pInv.style.display     = isInv ? 'block' : 'none';
    if (pDiag)    pDiag.style.display    = (isDiag || isCompare) ? 'block' : 'none';
    if (sdEl)     sdEl.style.display     = (isDiag || isCompare) ? 'block' : 'none';
    if (predCard) predCard.style.display = isDiag ? 'block' : 'none';
    if (cmpCard)  cmpCard.style.display  = isCompare ? 'block' : 'none';

    ['inv', 'diag', 'compare', 'scanner'].forEach(k => {
      document.getElementById(`v17_mychar_tab_${k}`)?.classList.toggle('active', k === validTab);
    });
    document.getElementById('stage_diag_entry_btn')?.classList.toggle('active', !isScanner);
    document.getElementById('v17_nav_scanner')?.classList.toggle('active', isScanner);
    document.querySelectorAll('.v17-bnav-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-v17tab') === 'inventory');
    });

    document.getElementById('floating_back_btn').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (isInv) {
      const invHost = document.getElementById('master_inv_modal_overlay');
      if (invHost) invHost.style.display = 'block';
      refreshMasterInventoryModalUI();
    } else if (isDiag || isCompare) {
      if (typeof stageDiagState !== 'undefined') {
        const cIn = document.getElementById('diag_cur_chap'), sIn = document.getElementById('diag_cur_sub');
        const tcIn = document.getElementById('diag_tar_chap'), tsIn = document.getElementById('diag_tar_sub');
        if (cIn) cIn.value = stageDiagState.curC;
        if (sIn) sIn.value = stageDiagState.curS;
        if (tcIn) tcIn.value = stageDiagState.tarC;
        if (tsIn) tsIn.value = stageDiagState.tarS;
      }
      if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
    }
  }

  function openMasterInventoryModal() {
    openMyCharUnifiedWorkspace('inv');
  }

  function closeMasterInventoryModal() {
    // 인라인 통합 워크스페이스 전환(v.17.0.0)으로 모달 닫기 시 홈(게시판)으로 복귀
    if (typeof switchMainMode === 'function') switchMainMode('community');
  }

  let currentMasterInvTab = 'summary';
  let minvUnitGrade = 'mythic';
  let minvRuneTier = 'immortal';
  let minvRunePart = 'armor';
  let minvCoreTier = 'ancient';
  let minvCoreGroup = 1;

  function switchMasterInvTab(tab) {
    currentMasterInvTab = tab;
    document.querySelectorAll('#minv_collection_tabs .minv-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-mtab') === tab);
    });
    const sumBox = document.getElementById('minv_collection_summary_cards');
    const edBox = document.getElementById('minv_inline_editor_body');
    if (tab === 'summary') {
      if (sumBox) sumBox.style.display = 'grid';
      if (edBox) edBox.style.display = 'none';
      refreshMasterInventoryModalUI();
    } else {
      if (sumBox) sumBox.style.display = 'none';
      if (edBox) edBox.style.display = 'block';
      renderMasterInvInlineEditor();
    }
  }

  function setMinvUnitQuickSpec(type, uid, grade, brk, awk) {
    if (!unionUserSpecs[type]) unionUserSpecs[type] = {};
    const prev = unionUserSpecs[type][uid];
    if (brk === -1 || (prev && prev.owned && prev.brk === brk && prev.awk === awk)) {
      delete unionUserSpecs[type][uid];
    } else {
      unionUserSpecs[type][uid] = { owned: true, grade, lv: calcAutoUnionLevel(brk, awk), brk, awk };
    }
    saveUnionDataToLocal(true);
    syncUnionToRuneConditions();
    calculateBestRuneLoadout();
    if (document.getElementById('tab-union')?.style.display !== 'none') renderUnionAll();
    if (currentGuideType === 'transition_beta' && document.getElementById('guides_detail_view')?.style.display !== 'none') renderBuildGuideContent();
    triggerAutoSave();
    renderMasterInvInlineEditor();
  }

  function toggleMinvRune(runeId) {
    toggleRuneOwned(runeId);
    renderMasterInvInlineEditor();
  }

  function toggleMinvCore(tier, coreId) {
    toggleCoreOwned(tier, coreId);
    renderMasterInvInlineEditor();
  }

  function renderMasterInvInlineEditor() {
    const edBox = document.getElementById('minv_inline_editor_body');
    if (!edBox) return;

    if (currentMasterInvTab === 'skill' || currentMasterInvTab === 'hero') {
      const type = currentMasterInvTab;
      const catalog = getUnionCatalog(type).filter(u => u.grade === minvUnitGrade);
      const q = (document.getElementById('minv_unit_search')?.value || '').trim().toLowerCase();
      const filtered = q ? catalog.filter(u => u.name.toLowerCase().includes(q)) : catalog;

      const gradePills = ['mythic', 'legend', 'unique'].map(g => `
        <div class="radio-pill ${minvUnitGrade===g?'selected':''}" onclick="minvUnitGrade='${g}'; renderMasterInvInlineEditor();" style="padding:5px 8px; font-size:11.5px;">${getGradeKrName(g)}</div>`).join('');

      const rows = filtered.map(u => {
        const sp = (unionUserSpecs[type] || {})[u.uid];
        const isOwned = Boolean(sp && sp.owned);
        const curLabel = isOwned ? `${sp.brk}돌${sp.awk > 0 ? '·' + sp.awk + '각' : ''}` : '미보유';
        const mkBtn = (label, b, a) => {
          const act = isOwned && sp.brk === b && sp.awk === a;
          return `<button type="button" onclick="setMinvUnitQuickSpec('${type}','${u.uid}','${u.grade}',${b},${a})" style="padding:3px 4px; font-size:10.5px; font-weight:800; border-radius:5px; cursor:pointer; border:1px solid ${act?'#fde047':'#475569'}; background:${act?'#0284c7':'#0f172a'}; color:${act?'#fff':'#cbd5e1'};">${label}</button>`;
        };
        return `<div class="minv-mini-card ${isOwned ? 'owned' : ''}">
          <div style="display:flex; align-items:center; gap:6px;">
            ${u.img ? `<img src="${u.img}" style="width:26px;height:26px;border-radius:6px;object-fit:cover;flex-shrink:0;" onerror="this.style.display='none';">` : ''}
            <div style="min-width:0; flex:1;"><div style="font-size:12px; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${ssGetCleanUnitName(u.name)}</div><div style="font-size:10px; color:${isOwned?'#fde047':'#64748b'}; font-weight:800;">${curLabel}</div></div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:3px;">
            ${mkBtn('9돌',9,0)}${mkBtn('10돌',10,0)}${mkBtn('1각',10,1)}${mkBtn('2각',10,2)}${mkBtn('3각',10,3)}
          </div>
        </div>`;
      }).join('');

      edBox.innerHTML = `
        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:8px;">
          <div class="radio-pill-group" style="flex:1; min-width:160px;">${gradePills}</div>
          <input type="text" id="minv_unit_search" value="${q}" placeholder="이름 검색..." oninput="renderMasterInvInlineEditor()" style="flex:1; min-width:120px; padding:6px 10px; font-size:12px;">
          <button type="button" onclick="clearMasterInvCurrentTab(false)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; font-size:11.5px; font-weight:800; padding:6px 10px; border-radius:7px; cursor:pointer; white-space:nowrap;">전체 비우기</button>
        </div>
        <div class="minv-inline-scroll"><div class="minv-unit-row">${rows}</div></div>`;
        
        if (q || document.activeElement?.id === 'minv_unit_search') {
        const sInp = document.getElementById('minv_unit_search');
        if (sInp) { sInp.focus(); sInp.setSelectionRange(q.length, q.length); }
      }
      return;   
    }

    if (currentMasterInvTab === 'rune') {
      const tiers = [{k:'ancient',l:'고대'},{k:'eternal',l:'영원'},{k:'immortal',l:'불멸'}];
      const parts = [{k:'armor',l:'방어구'},{k:'ring',l:'반지'},{k:'neck',l:'목걸이'},{k:'emblem',l:'엠블렘'},{k:'abyss',l:'심연장식'},{k:'weapon',l:'무기'}];
      const list = RUNE_DB.filter(r => r.tier === minvRuneTier && r.part === minvRunePart);
      edBox.innerHTML = `
        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:7px;">
          <div class="radio-pill-group" style="flex:1; min-width:190px;">${tiers.map(t => `<div class="radio-pill ${minvRuneTier===t.k?'selected':''}" onclick="minvRuneTier='${t.k}'; renderMasterInvInlineEditor();" style="padding:6px; font-size:12px;">${t.l} 룬</div>`).join('')}</div>
          <button type="button" onclick="clearMasterInvCurrentTab(true)" style="background:#1e293b; border:1px solid #f87171; color:#fca5a5; font-size:11px; font-weight:800; padding:6px 8px; border-radius:7px; cursor:pointer; white-space:nowrap;">현재 등급 비우기</button>
          <button type="button" onclick="clearMasterInvCurrentTab(false)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; font-size:11px; font-weight:800; padding:6px 8px; border-radius:7px; cursor:pointer; white-space:nowrap;">전체 비우기</button>
        </div>
        <div class="part-radio-bar-6" style="margin-bottom:8px; padding:5px;">${parts.map(p => `<button type="button" class="part-radio-btn ${minvRunePart===p.k?'active':''}" onclick="minvRunePart='${p.k}'; renderMasterInvInlineEditor();" style="padding:6px 3px; font-size:11px;">${p.l}</button>`).join('')}</div>
        <div class="minv-inline-scroll"><div class="item-compact-grid">${list.map(r => `<div class="item-select-box ${ownedRunes.has(r.id)?'selected':''}" onclick="toggleMinvRune('${r.id}')" style="min-height:54px; padding:7px;"><div class="item-box-name" style="margin-top:0; font-size:12px;">${r.name}</div><div class="item-box-sub" style="font-size:10px;">${r.desc.split('(')[0]}</div></div>`).join('')}</div></div>`;
      return;
    }

    if (currentMasterInvTab === 'core') {
      const tiers = [{k:'ancient',l:'고대'},{k:'mythic',l:'신화'},{k:'legend',l:'전설'},{k:'unique',l:'특급'},{k:'advanced',l:'상급'}];
      const list = CORE_TYPES_DB.filter(c => c.num === minvCoreGroup);
      edBox.innerHTML = `
        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:7px;">
          <div class="radio-pill-group" style="flex:1; min-width:210px;">${tiers.map(t => `<div class="radio-pill ${minvCoreTier===t.k?'selected':''}" onclick="minvCoreTier='${t.k}'; renderMasterInvInlineEditor();" style="padding:6px; font-size:12px;">${t.l}</div>`).join('')}</div>
          <button type="button" onclick="clearMasterInvCurrentTab(true)" style="background:#1e293b; border:1px solid #f87171; color:#fca5a5; font-size:11px; font-weight:800; padding:6px 8px; border-radius:7px; cursor:pointer; white-space:nowrap;">현재 등급 비우기</button>
          <button type="button" onclick="clearMasterInvCurrentTab(false)" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; font-size:11px; font-weight:800; padding:6px 8px; border-radius:7px; cursor:pointer; white-space:nowrap;">전체 비우기</button>
        </div>
        <div class="part-radio-bar-6" style="margin-bottom:8px; padding:5px;">${[1,2,3,4,5,6].map(n => `<button type="button" class="part-radio-btn ${minvCoreGroup===n?'active':''}" onclick="minvCoreGroup=${n}; renderMasterInvInlineEditor();" style="padding:6px 3px; font-size:11px;">코어 ${n}</button>`).join('')}</div>
        <div class="minv-inline-scroll"><div class="item-compact-grid">${list.map(c => {
          const cnt = ownedCoresMap.get(`${minvCoreTier}__${c.id}`) || 0;
          return `<div class="item-select-box ${cnt>0?'selected':''}" onclick="toggleMinvCore('${minvCoreTier}','${c.id}')" style="min-height:58px; padding:8px;">
            <div class="item-box-badges">${cnt>0?`<span onclick="addCoreDuplicate(event,'${minvCoreTier}','${c.id}'); renderMasterInvInlineEditor();" class="mini-tag" style="background:${cnt>=2?'#e11d48':'#334155'};color:#fff;">${cnt>=2?'2개':'+중복'}</span>`:''}</div>
            <div class="item-box-name" style="margin-top:6px; font-size:12px;">${c.name}</div>
            <div class="item-box-sub" style="font-size:10px;">${getCoreThemeSummary(c, minvCoreTier)}</div>
          </div>`;
        }).join('')}</div></div>`;
    }

    if (currentMasterInvTab === 'mcard') { renderMasterInvMcardEditor(edBox); return; }
    if (['spirit', 'passive', 'magicstone', 'guardian'].includes(currentMasterInvTab)) {
      if (typeof window.renderV17InvExtraTab === 'function') {
        window.renderV17InvExtraTab(currentMasterInvTab, edBox);
      }
      return;
    }
  }

  function clearMasterSpecCodeBox() {
    const area = document.getElementById('master_spec_code_textarea');
    const msgEl = document.getElementById('master_code_status_msg');
    if (area) { area.value = ''; area.focus(); }
    if (msgEl) msgEl.innerText = '';
    onMasterSpecTextareaInput('');
  }

  function onMasterSpecTextareaInput(val) {
    const btn = document.getElementById('btn_apply_master_code');
    if (!btn) return;
    const hasCode = /SHK-(?:ALL3|ALL2|ALL|V2|V1)-/.test(val || '');
    if (hasCode) {
      btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      btn.style.borderColor = '#6ee7b7';
      btn.style.color = '#ffffff';
      btn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.45)';
      btn.innerText = 'STEP 2. 코드 입력 확인됨! 여기를 눌러 바로 적용하기';
    } else {
      btn.style.background = '#1e293b';
      btn.style.borderColor = '#64748b';
      btn.style.color = '#cbd5e1';
      btn.style.boxShadow = 'none';
      btn.innerText = 'STEP 2. 위 칸에 코드를 붙여넣은 뒤 여기를 눌러 불러오기';
    }
  }

  function copyTextToClipboardSafe(text, onDone) {
    const area = document.getElementById('master_spec_code_textarea');
    if (area) area.value = text;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => onDone(true)).catch(() => {
        try {
          if (area) { area.focus(); area.select(); area.setSelectionRange(0, text.length); document.execCommand('copy'); }
          onDone(true);
        } catch (e) { onDone(false); }
      });
    } else {
      try {
        if (area) { area.focus(); area.select(); area.setSelectionRange(0, text.length); document.execCommand('copy'); }
        onDone(true);
      } catch (e) { onDone(false); }
    }
  }

  // 구버전(SHK-V1 / SHK-ALL2 / SHK-ALL) 호환용 Base64 인코더/디코더
  function encodeCompactPayload(obj) {
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
      .replace(/\+/g, '.').replace(/\//g, '_').replace(/=+$/, '');
    return b64.match(/.{1,6}/g)?.join('-') || b64;
  }

  function decodeCompactPayload(tokenStr) {
    let b64 = tokenStr.replace(/[\s\-\u2013\u2014\u2212\u200B\uFEFF]/g, '').replace(/\./g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    return JSON.parse(decodeURIComponent(escape(atob(b64))));
  }

  // 신버전(SHK-V2 / SHK-ALL3) 12-bit LZW 동기 초압축 인코더/디코더 (기존 대비 약 68% 단축 · 무손실)
  function encodeLzwPayload(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (!bytes.length) return '';
    const dict = new Map();
    for (let i = 0; i < 256; i++) dict.set(String.fromCharCode(i), i);
    let nextCode = 256;
    const codes = [];
    let w = String.fromCharCode(bytes[0]);
    for (let i = 1; i < bytes.length; i++) {
      const c = String.fromCharCode(bytes[i]);
      const wc = w + c;
      if (dict.has(wc)) {
        w = wc;
      } else {
        codes.push(dict.get(w));
        if (nextCode < 4095) dict.set(wc, nextCode++);
        w = c;
      }
    }
    codes.push(dict.get(w));

    let bin = '';
    for (let i = 0; i < codes.length; i += 2) {
      const c1 = codes[i];
      const c2 = (i + 1 < codes.length) ? codes[i + 1] : 4095;
      bin += String.fromCharCode((c1 >> 4) & 255, ((c1 & 15) << 4) | ((c2 >> 8) & 15), c2 & 255);
    }
    return btoa(bin).replace(/\+/g, '.').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeLzwPayload(tokenStr) {
    let b64 = String(tokenStr || '').replace(/[\s\-\u2013\u2014\u2212\u200B\uFEFF]/g, '').replace(/\./g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const codes = [];
    for (let i = 0; i + 2 < bin.length; i += 3) {
      const b0 = bin.charCodeAt(i), b1 = bin.charCodeAt(i + 1), b2 = bin.charCodeAt(i + 2);
      codes.push((b0 << 4) | (b1 >> 4));
      const c2 = ((b1 & 15) << 8) | b2;
      if (c2 !== 4095) codes.push(c2);
    }
    if (!codes.length) return null;
    const dict = [];
    for (let i = 0; i < 256; i++) dict.push(String.fromCharCode(i));
    let w = dict[codes[0]];
    let outStr = w;
    for (let i = 1; i < codes.length; i++) {
      const k = codes[i];
      const entry = (k < dict.length) ? dict[k] : (k === dict.length ? w + w.charAt(0) : null);
      if (entry === null) throw new Error('Invalid LZW code');
      outStr += entry;
      if (dict.length < 4095) dict.push(w + entry.charAt(0));
      w = entry;
    }
    const bytes = new Uint8Array(outStr.length);
    for (let i = 0; i < outStr.length; i++) bytes[i] = outStr.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  // 스냅샷 1개를 초압축 객체로 변환
  function buildCompactSlotFromSnap(snap, slotName) {
    if (!snap || (!snap.s300 && !snap.union && !snap.calc && !snap.minv && !snap.gems)) return null;
    const s300 = snap.s300 ? JSON.parse(snap.s300) : {};
    const uObj = snap.union ? JSON.parse(snap.union) : {};
    const cObj = snap.calc ? JSON.parse(snap.calc) : {};
    const mObj = snap.minv ? JSON.parse(snap.minv) : {};

    const runeIdxMap = new Map();
    RUNE_DB.forEach((r, idx) => runeIdxMap.set(r.id, idx));
    const runeIndices = (s300.ownedRunes || []).map(id => runeIdxMap.get(id)).filter(i => i !== undefined);

    const uFromUnion = uObj.unionUserSpecs;
    const hasUnionObjData = uFromUnion && (Object.keys(uFromUnion.skill || {}).length > 0 || Object.keys(uFromUnion.hero || {}).length > 0);
    const uSpecs = hasUnionObjData ? uFromUnion : (s300.unionUserSpecs || { skill: {}, hero: {} });
    const compactU = { s: [], h: [] };
    Object.entries(uSpecs.skill || {}).forEach(([uid, sp]) => {
      if (sp && sp.owned) compactU.s.push([uid.replace('skill_', ''), sp.lv, sp.brk, sp.awk]);
    });
    Object.entries(uSpecs.hero || {}).forEach(([uid, sp]) => {
      if (sp && sp.owned) compactU.h.push([uid.replace('hero_', ''), sp.lv, sp.brk, sp.awk]);
    });

    const mergedInputs = { ...(s300.inputs || {}), ...(cObj.fields || {}) };
    const diffInputs = {};
    Object.entries(mergedInputs).forEach(([k, v]) => {
      if (INITIAL_DOM_DEFAULTS[k] === undefined || String(INITIAL_DOM_DEFAULTS[k]) !== String(v)) {
        diffInputs[k] = v;
      }
    });

    const eqTrim = {};
    ['scythe', 'orb', 'accessory'].forEach(k => {
      const sub = (s300.equipInventories || {})[k];
      if (sub && Object.keys(sub).length > 0) eqTrim[k] = sub;
    });

    const rfObj = mObj.masterEquipRefine || { scythe: 15, orb: 15, accessory: 15 };
    const gMap = { ancient:'a', mythic:'m', legend:'l', unique:'u', advanced:'d' };
    const gArr = snap.gems ? JSON.parse(snap.gems) : [];
    const compactGems = gArr.map(g => [gMap[g.tier] || 'a', g.chain, g.pt, g.atk || 0, g.amp || 0]);

    const compactDiag = (typeof packStageDiagForCode === 'function') ? packStageDiagForCode(s300.stageDiagState, runeIdxMap) : null;
    return {
      dg: compactDiag,
      mc: s300.mcardUserSpecs || {},
      mcc: s300.mcardCondState || null,
      tc: s300.transCheckState || null,
      bt: s300.basicTraitState || null,
      gb: s300.guardianBookSpecs || null,
      gbm: s300.guardianBookMeta || null,
      ms: (typeof packMagicStonesForCode === 'function') ? packMagicStonesForCode(s300.msOwnedMap, s300.msCondState, s300.msEnabled ?? true) : null,
      dkp: s300.deckHelperPref || null,
      ecf: s300.extraCondFlags || null,
      t2f: [s300.trait2SealAwk65 ?? true, s300.trait2Job1Lv80 ?? false],
      gm: compactGems,
      sn: slotName || '계정',
      j: s300.currentRuneJob || 'reaper',
      e: s300.currentRuneElem || 'fire',
      us: uObj.currentUnionStageIdx ?? s300.currentUnionStageIdx ?? 0,
      cs: s300.currentConnectStageSlots ?? 6,
      rf: [rfObj.scythe ?? 15, rfObj.orb ?? 15, rfObj.accessory ?? 15],
      r: runeIndices,
      c: s300.ownedCoresEntries || [],
      u: compactU,
      eq: eqTrim,
      sa: s300.selectedAncients || [],
      em: s300.excludedMaterials || [],
      f: diffInputs,
      cm: [cObj.currentGrowthSubTab || 'job1', cObj.currentGuardianMode || 'break', cObj.currentRefineEquip || 'scythe', cObj.currentRefineRes || 'stone', cObj.currentGahoType || 'star']
    };
  }

  // 초압축 객체 1개를 로컬 저장용 스냅샷으로 복원
  function expandCompactSlotToSnap(cs) {
    if (!cs) return null;
    const ownedRunesArr = (cs.r || []).map(idx => RUNE_DB[idx]?.id).filter(Boolean);
    const unionSpecsObj = { skill: {}, hero: {} };
    ((cs.u && cs.u.s) || []).forEach(([shortUid, lv, brk, awk]) => {
      unionSpecsObj.skill[`skill_${shortUid}`] = { owned: true, grade: shortUid.split('_')[0] || 'mythic', lv, brk, awk };
    });
    ((cs.u && cs.u.h) || []).forEach(([shortUid, lv, brk, awk]) => {
      unionSpecsObj.hero[`hero_${shortUid}`] = { owned: true, grade: shortUid.split('_')[0] || 'mythic', lv, brk, awk };
    });

    const fullInputs = { ...INITIAL_DOM_DEFAULTS, ...(cs.f || {}) };
    const rfArr = Array.isArray(cs.rf) ? cs.rf : [15, 15, 15];
    const cm = Array.isArray(cs.cm) ? cs.cm : ['job1', 'break', 'scythe', 'stone', 'star'];

    const s300 = {
      selectedAncients: cs.sa || [],
      excludedMaterials: cs.em || [],
      ownedRunes: ownedRunesArr,
      currentRuneJob: cs.j || 'reaper',
      currentRuneElem: cs.e || 'fire',
      ownedCoresEntries: cs.c || [],
      currentConnectStageSlots: cs.cs ?? 6,
      currentConnectJob: cs.j || 'reaper',
      currentConnectElem: cs.e || 'fire',
      selectedEquipType: 'scythe',
      equipInventories: { scythe: {}, orb: {}, accessory: {}, ...(cs.eq || {}) },
      inputs: fullInputs,
      unionUserSpecs: unionSpecsObj,
      currentUnionStageIdx: cs.us ?? 0,
      trait2SealAwk65: Array.isArray(cs.t2f) ? Boolean(cs.t2f[0]) : true,
      trait2Job1Lv80: Array.isArray(cs.t2f) ? Boolean(cs.t2f[1]) : false,
      stageDiagState: (typeof unpackStageDiagFromCode === 'function' && cs.dg) ? unpackStageDiagFromCode(cs.dg) : createDefaultStageDiagState(),
      mcardUserSpecs: cs.mc || {},
      mcardCondState: cs.mcc || { narita3: false, hcrit: false, idealSyn: false, jobTier: 3, chap: 800, scoreOverride: '' },
      transCheckState: cs.tc || { is3rdJob: false, anc1_frenzy: false, anc2_pierce: false, anc3_elem: false },
      basicTraitState: cs.bt || { lv: 25000, subTab: 'basic', job3Lv10: true, job3Lv30: true },
      guardianBookSpecs: cs.gb || {},
      guardianBookMeta: cs.gbm || { hideDone: false, holdToken: 0, holdStone: 0, holdScroll: 0, dungeonRew: 3000, treas2Rew: 5000 },
      deckHelperPref: cs.dkp || null,
      extraCondFlags: cs.ecf || null,
      ...(() => {
        if (typeof unpackMagicStonesFromCode === 'function' && cs.ms) {
          const u = unpackMagicStonesFromCode(cs.ms);
          return { msEnabled: u.enabled, msOwnedMap: u.owned, msCondState: u.cond };
        }
        return {};
      })()
    };
    const union = {
      unionUserSpecs: unionSpecsObj,
      currentUnionStageIdx: cs.us ?? 0,
      currentUnionType: 'skill'
    };
    const calcFields = {};
    SAVED_CALC_FIELD_IDS.forEach(id => { if (fullInputs[id] !== undefined) calcFields[id] = fullInputs[id]; });
    const calc = {
      currentGrowthSubTab: cm[0],
      currentGuardianMode: cm[1],
      currentRefineEquip: cm[2],
      currentRefineRes: cm[3],
      currentGahoType: cm[4],
      fields: calcFields
    };
    const minv = {
      masterEquipRefine: { scythe: rfArr[0] ?? 15, orb: rfArr[1] ?? 15, accessory: rfArr[2] ?? 15 }
    };
    const gRev = { a:'ancient', m:'mythic', l:'legend', u:'unique', d:'advanced' };
    const expGems = (cs.gm || []).map((x, i) => ({
      id: `gem_imp_${Date.now()}_${i}`, tier: gRev[x[0]] || 'ancient', chain: x[1], pt: x[2], atk: x[3] || 0, amp: x[4] || 0
    }));
    return {
      s300: JSON.stringify(s300),
      union: JSON.stringify(union),
      calc: JSON.stringify(calc),
      minv: JSON.stringify(minv),
      gems: JSON.stringify(expGems)
    };
  }

  function generateReadableMasterSpecCode() {
    try {
      saveUserSettings(false);
      const curSlot = window.shkSlotMeta.activeSlot || 1;
      const slotName = window.shkSlotMeta.names[curSlot] || `슬롯 ${curSlot}`;
      const snap = JSON.parse(localStorage.getItem(SLOT_DATA_PREFIX + curSlot) || 'null');
      const compact = buildCompactSlotFromSnap(snap, slotName);
      if (!compact) return '';
      const payload = { v: 2, ...compact };
      const blocks = encodeLzwPayload(payload);
      const jobKr = payload.j === 'reaper' ? '사신' : (payload.j === 'mage' ? '아크메이지' : '팬텀');
      const elemKr = payload.e === 'fire' ? '화염' : (payload.e === 'light' ? '번개' : '어둠');
      return `[소헌키스펙:${slotName}/${jobKr}/${elemKr}/룬${payload.r.length}/소울${payload.c.length}/유니온${payload.u.s.length + payload.u.h.length}]\nSHK-V2-${blocks}`;
    } catch (e) {
      return '코드 생성 중 오류가 발생했습니다.';
    }
  }

  let globalCopyToastTimer = null;
  function showGlobalCopyToast(title, subText = '') {
    let el = document.getElementById('global_copy_toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'global_copy_toast';
      document.body.appendChild(el);
    }
    el.textContent = '';
    const titleDiv = document.createElement('div');
    titleDiv.style.cssText = 'font-size:14px; font-weight:900; color:#6ee7b7;';
    titleDiv.textContent = String(title || '');
    el.appendChild(titleDiv);
    if (subText) {
      const subDiv = document.createElement('div');
      subDiv.style.cssText = 'font-size:11.5px; color:#cbd5e1; margin-top:3px;';
      subDiv.textContent = String(subText);
      el.appendChild(subDiv);
    }
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    if (globalCopyToastTimer) clearTimeout(globalCopyToastTimer);
    globalCopyToastTimer = setTimeout(() => { el.classList.remove('show'); }, 2400);
  }

  function copyMasterSpecCode() {
    const msgEl = document.getElementById('master_code_status_msg');
    const code = generateReadableMasterSpecCode();
    copyTextToClipboardSafe(code, ok => {
      if (ok) {
        showGlobalCopyToast('복사 완료되었습니다!', '초압축 저장 코드(SHK-V2) · 카톡/메모장에 붙여넣어 보관하세요.');
      }
      if (msgEl) {
        msgEl.style.color = ok ? '#34d399' : '#fbbf24';
        msgEl.innerText = ok
 ? `현재 슬롯 초압축 저장 코드가 복사되었습니다! (${code.length.toLocaleString()}자)`
 : '자동 복사가 차단되었습니다. 위 입력창을 길게 눌러 전체 복사해 주세요.';
      }
    });
  }

  // Firebase 클라우드 동기화 전용: 3슬롯 초압축 코드(SHK-ALL3) 무음 추출/복원 헬퍼 (SHK-ALL2 하위호환)
  window.shkExportAllSlotsCode = function() {
    try {
      if (localStorage.getItem(STORAGE_KEY)) syncActiveSlotStorage();
      const compactSlots = {};
      [1, 2, 3].forEach(n => {
        const snap = JSON.parse(localStorage.getItem(SLOT_DATA_PREFIX + n) || 'null');
        compactSlots[n] = buildCompactSlotFromSnap(snap, window.shkSlotMeta.names[n]);
      });
      const allPayload = {
        v: 'ALL3',
        a: window.shkSlotMeta.activeSlot || 1,
        n: window.shkSlotMeta.names,
        s: compactSlots
      };
      return `SHK-ALL3-${encodeLzwPayload(allPayload)}`;
    } catch (e) {
      return '';
    }
  };

  window.shkHasMeaningfulLocalData = function() {
    try {
      if (localStorage.getItem(STORAGE_KEY)) syncActiveSlotStorage();
      return [1, 2, 3].some(n => {
        const snap = JSON.parse(localStorage.getItem(SLOT_DATA_PREFIX + n) || 'null');
        if (!snap || !snap.s300) return false;
        const s = JSON.parse(snap.s300);
        const hasUnion = s.unionUserSpecs && (Object.keys(s.unionUserSpecs.skill || {}).length > 0 || Object.keys(s.unionUserSpecs.hero || {}).length > 0);
        return (s.ownedRunes?.length > 0) || (s.ownedCoresEntries?.length > 0) || hasUnion || Object.keys(s.mcardUserSpecs || {}).length > 0;
      });
    } catch (e) {
      return false;
    }
  };

  window.shkImportAllSlotsCodeSilent = function(rawCode, skipLiveRefresh = false) {
    try {
      const m = String(rawCode || '').match(/(SHK-(?:ALL3|ALL2)-)([A-Za-z0-9._\-\s]+)/);
      if (!m) return false;
      const decoded = (m[1] === 'SHK-ALL3-') ? decodeLzwPayload(m[2]) : decodeCompactPayload(m[2]);
      if (!decoded || !decoded.s) return false;
      window.shkSlotMeta.activeSlot = decoded.a || 1;
      if (decoded.n) window.shkSlotMeta.names = { ...window.shkSlotMeta.names, ...decoded.n };
      saveSlotMeta();
      const expandedSnaps = {};
      [1, 2, 3].forEach(n => {
        const snap = expandCompactSlotToSnap(decoded.s[n]);
        expandedSnaps[n] = snap;
        if (snap) localStorage.setItem(SLOT_DATA_PREFIX + n, JSON.stringify(snap));
        else localStorage.removeItem(SLOT_DATA_PREFIX + n);
      });
      const activeSnap = expandedSnaps[window.shkSlotMeta.activeSlot] || null;
      if (skipLiveRefresh) {
        // 리로드 직전에는 메모리 재렌더링(자동저장 유발) 없이 localStorage 5키만 깨끗하게 덮어쓰기
        if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }
        _hasPendingAutoSave = false;
        const keyPairs = [
          [STORAGE_KEY, activeSnap?.s300],
          [UNION_STORAGE_KEY_FINAL, activeSnap?.union],
          [ALL_CALC_INPUTS_STORAGE_KEY, activeSnap?.calc],
          [MASTER_INV_STORAGE_KEY, activeSnap?.minv],
          [SC_GEMS_STORAGE_KEY, activeSnap?.gems]
        ];
        keyPairs.forEach(([k, v]) => {
          if (v) localStorage.setItem(k, v);
          else localStorage.removeItem(k);
        });
      } else {
        applySnapshotToLiveApp(activeSnap);
      }
      return true;
    } catch (e) {
      return false;
    }
  };

  function copyAllSlotsBackupCode() {
    try {
      saveUserSettings(false);
      const compactSlots = {};
      [1, 2, 3].forEach(n => {
        const snap = JSON.parse(localStorage.getItem(SLOT_DATA_PREFIX + n) || 'null');
        compactSlots[n] = buildCompactSlotFromSnap(snap, window.shkSlotMeta.names[n]);
      });
      const allPayload = {
        v: 'ALL3',
        a: window.shkSlotMeta.activeSlot || 1,
        n: window.shkSlotMeta.names,
        s: compactSlots
      };
      const blocks = encodeLzwPayload(allPayload);
      const fullCode = `[소헌키3슬롯통합백업:${window.shkSlotMeta.names[1]}/${window.shkSlotMeta.names[2]}/${window.shkSlotMeta.names[3]}]\nSHK-ALL3-${blocks}`;

      const msg = document.getElementById('master_code_status_msg');
      copyTextToClipboardSafe(fullCode, ok => {
        if (ok) {
          showGlobalCopyToast('3슬롯 전체 초압축 코드 복사 완료!', '시뮬레이터 전용 통합 저장 코드(SHK-ALL3) · 카톡/메모장에 보관하세요.');
        }
        if (msg) {
          msg.style.color = ok ? '#34d399' : '#fbbf24';
          msg.innerText = ok
 ? `3슬롯 전체 초압축 코드(SHK-ALL3) 복사 완료! (${fullCode.length.toLocaleString()}자 · 기존 대비 약 68% 단축)`
 : '자동 복사가 차단되었습니다. 위 입력창을 길게 눌러 전체 복사해 주세요.';
        }
      });
    } catch (e) {
      alert('통합 코드 생성 중 오류가 발생했습니다.');
    }
  }

  function applyMasterSpecCodeFromInput() {
    const area = document.getElementById('master_spec_code_textarea');
    const msg = document.getElementById('master_code_status_msg');
    if (!area || !area.value.trim()) {
 if (msg) { msg.style.color = '#f87171'; msg.innerText = '먼저 위 입력창에 저장 코드(SHK-V2 / SHK-ALL3 / 구버전)를 붙여넣어 주세요.'; }
      return;
    }

    const cleaned = area.value.replace(/[\u200B\uFEFF]/g, '');
    const allMatches = Array.from(cleaned.matchAll(/(SHK-(?:ALL3|ALL2|ALL|V2|V1)-)([A-Za-z0-9._\-\u2013\u2014\u2212\s]+)/g));
    if (allMatches.length === 0) {
 if (msg) { msg.style.color = '#f87171'; msg.innerText = '인게임 아이디(UID)·닉네임은 불러올 수 없습니다! 이 툴에서 [코드 복사] 버튼으로 발급받은 저장 코드를 붙여넣어 주세요.'; }
      return;
    }

    const allTypeMatches = allMatches.filter(m => ['SHK-ALL3-', 'SHK-ALL2-', 'SHK-ALL-'].includes(m[1]));
    const picked = allTypeMatches.length > 0 ? allTypeMatches[allTypeMatches.length - 1] : allMatches[allMatches.length - 1];
    const prefix = picked[1];
    const tokenBody = picked[2];

    if (prefix === 'SHK-ALL3-' || prefix === 'SHK-ALL2-' || prefix === 'SHK-ALL-') {
 if (!confirm('[3슬롯 전체 통합 코드]를 감지했습니다!\n불러오면 현재 기기의 1·2·3번 슬롯 이름과 모든 기록이 새 코드의 데이터로 덮어씌워진 뒤 자동 저장됩니다.\n\n계속 진행하시겠습니까?')) return;
      try {
        const decoded = (prefix === 'SHK-ALL3-') ? decodeLzwPayload(tokenBody) : decodeCompactPayload(tokenBody);
        if ((prefix === 'SHK-ALL3-' || prefix === 'SHK-ALL2-') && decoded && decoded.s) {
          window.shkSlotMeta.activeSlot = decoded.a || 1;
          if (decoded.n) window.shkSlotMeta.names = { ...window.shkSlotMeta.names, ...decoded.n };
          saveSlotMeta();
          const expandedSnaps = {};
          [1, 2, 3].forEach(n => {
            const snap = expandCompactSlotToSnap(decoded.s[n]);
            expandedSnaps[n] = snap;
            if (snap) localStorage.setItem(SLOT_DATA_PREFIX + n, JSON.stringify(snap));
            else localStorage.removeItem(SLOT_DATA_PREFIX + n);
          });
          applySnapshotToLiveApp(expandedSnaps[window.shkSlotMeta.activeSlot] || null);
        } else if (decoded && decoded.slots) {
          window.shkSlotMeta.activeSlot = decoded.activeSlot || 1;
          if (decoded.names) window.shkSlotMeta.names = { ...window.shkSlotMeta.names, ...decoded.names };
          saveSlotMeta();
          [1, 2, 3].forEach(n => {
            if (decoded.slots[n]) localStorage.setItem(SLOT_DATA_PREFIX + n, JSON.stringify(decoded.slots[n]));
            else localStorage.removeItem(SLOT_DATA_PREFIX + n);
          });
          applySnapshotToLiveApp(decoded.slots[window.shkSlotMeta.activeSlot] || null);
        } else {
          throw new Error('Invalid ALL code');
        }
        area.value = '';
 if (msg) { msg.style.color = '#34d399'; msg.innerText = '1·2·3번 전체 슬롯 이름과 스펙을 모두 성공적으로 불러왔습니다!'; }
 alert('1·2·3번 슬롯 전체 데이터와 슬롯 이름이 모두 복원되었습니다!');
      } catch (err) {
 if (msg) { msg.style.color = '#f87171'; msg.innerText = '코드가 손상되었거나 뒷부분이 잘렸습니다. 끝까지 복사했는지 확인해 주세요!'; }
      }
      return;
    }

    // 단일 슬롯 코드 (SHK-V2- / SHK-V1-)
    const curSlot = window.shkSlotMeta.activeSlot || 1;
    const curName = window.shkSlotMeta.names[curSlot] || `슬롯 ${curSlot}`;
 if (!confirm(`스펙 코드를 불러오면 현재 선택된 [#${curSlot} ${curName}] 슬롯의 기존 기록이 사라지고 새 코드의 데이터로 덮어씌워진 뒤 자동 저장됩니다.\n\n계속 진행하시겠습니까?`)) return;

    try {
      const payload = (prefix === 'SHK-V2-') ? decodeLzwPayload(tokenBody) : decodeCompactPayload(tokenBody);
      if (!payload || (payload.v !== 1 && payload.v !== 2)) throw new Error('Invalid code');

      if (payload.sn && typeof payload.sn === 'string') {
        window.shkSlotMeta.names[curSlot] = payload.sn.trim().slice(0, 12);
        saveSlotMeta();
      }

      if (payload.f) {
        const snap = expandCompactSlotToSnap(payload);
        if (snap) localStorage.setItem(SLOT_DATA_PREFIX + curSlot, JSON.stringify(snap));
        applySnapshotToLiveApp(snap);
      } else {
        if (payload.j) syncAllJobs(payload.j);
        if (payload.e) syncAllElems(payload.e);
        if (payload.cs !== undefined) syncAllStagesFromConnectSlots(payload.cs);
        if (Array.isArray(payload.rf)) {
          masterEquipRefine = { scythe: payload.rf[0] ?? 15, orb: payload.rf[1] ?? 15, accessory: payload.rf[2] ?? 15 };
          saveMasterInvExtraState();
        }
        if (Array.isArray(payload.r)) {
          ownedRunes.clear();
          payload.r.forEach(idx => { if (RUNE_DB[idx]) ownedRunes.add(RUNE_DB[idx].id); });
        }
        if (Array.isArray(payload.c)) {
          ownedCoresMap.clear();
          payload.c.forEach(([k, cnt]) => ownedCoresMap.set(k, cnt));
        }
        if (payload.u) {
          unionUserSpecs = { skill: {}, hero: {} };
          (payload.u.s || []).forEach(([shortUid, lv, brk, awk]) => { unionUserSpecs.skill[`skill_${shortUid}`] = { owned: true, grade: shortUid.split('_')[0] || 'mythic', lv, brk, awk }; });
          (payload.u.h || []).forEach(([shortUid, lv, brk, awk]) => { unionUserSpecs.hero[`hero_${shortUid}`] = { owned: true, grade: shortUid.split('_')[0] || 'mythic', lv, brk, awk }; });
          if (payload.us !== undefined) currentUnionStageIdx = payload.us;
          saveUnionDataToLocal(true);
        }
        if (payload.eq) equipInventories = payload.eq;
        if (payload.inp && payload.inp.fields) {
          localStorage.setItem(ALL_CALC_INPUTS_STORAGE_KEY, JSON.stringify(payload.inp));
          loadAllResourceCalcInputs();
        }
        onMasterInvRefineChange();
        refreshAllActiveViews();
        saveUserSettings(false);
        refreshMasterInventoryModalUI();
      }
      area.value = '';
      if (msg) {
        msg.style.color = '#34d399';
 msg.innerText = `[#${curSlot} ${window.shkSlotMeta.names[curSlot]}] 슬롯에 스펙 코드가 완벽히 적용 및 자동 저장되었습니다!`;
      }
    } catch (e) {
 if (msg) { msg.style.color = '#f87171'; msg.innerText = '스펙 코드가 올바르지 않거나 일부 글자가 누락되었습니다. 전체 코드를 다시 복사해 주세요.'; }
    }
  }

  // [v.17.0.0] 레거시 플로팅 저장 서랍 제거 -> 상단바 계정 슬롯 팝오버로 통합 (하위호환 빈 스텁 유지)
  function initEdgeDrawerWidget() {}

  // ==================== 전 영역 직업 · 주속성 · 스테이지 양방향 동기화 ====================
  let _isSyncingProfile = false;
  let _isSyncingStage = false;

  function syncAllJobs(job) {
    if (_isSyncingProfile) return;
    const normJob = (job === 'am') ? 'mage' : ((job === 'phantom') ? 'lord' : job);
    _isSyncingProfile = true;
    try {
      currentRuneJob = currentConnectJob = guideJob = normJob;
      ['reaper', 'mage', 'lord'].forEach(j => {
        document.getElementById('rune_job_' + j)?.classList.toggle('selected', j === normJob);
        document.getElementById('sc_job_' + j)?.classList.toggle('selected', j === normJob);
        document.getElementById('g_job_' + j)?.classList.toggle('selected', j === normJob);
      });
      const minvJob = document.getElementById('minv_job');
      if (minvJob) minvJob.value = normJob;

      if (selectedAncients.size > 0) {
        ['frenzy', 'strike_master', 'command'].forEach(id => selectedAncients.delete(id));
        selectedAncients.add(normJob === 'mage' ? 'frenzy' : (normJob === 'reaper' ? 'strike_master' : 'command'));
        renderAncientCards();
        calculateAncientCost();
      }
      updateJobHeaderAndTabs();
      if (document.getElementById('guides_detail_view')?.style.display !== 'none') renderBuildGuideContent();
      if (document.getElementById('newbie_rune_view')?.style.display !== 'none') renderRuneHelperAccordions();
      calculateBestRuneLoadout();
      if (document.getElementById('tab-connect')?.style.display !== 'none') renderConnectAccordions();
      calculateBestConnectLoadout();
      if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
      if (document.getElementById('tab-mcard')?.style.display !== 'none' && typeof renderMcardAll === 'function') renderMcardAll();
      if (document.getElementById('tab-btrait')?.style.display !== 'none' && typeof renderBasicTraitAll === 'function') renderBasicTraitAll();
      if (document.getElementById('tab-deck')?.style.display !== 'none' && typeof renderDeckHelperAll === 'function') renderDeckHelperAll();
      if (document.getElementById('tab-passive-helper')?.style.display !== 'none' && typeof renderPassiveHelperAll === 'function') renderPassiveHelperAll();
      if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
      if (document.getElementById('mode_stage_diag_container')?.style.display === 'block') renderStageDiagAll();
      triggerAutoSave();
    } finally { _isSyncingProfile = false; }
  }

  function syncAllElems(elem) {
    if (_isSyncingProfile) return;
    _isSyncingProfile = true;
    try {
      currentRuneElem = currentConnectElem = guideElem = elem;
      ['fire', 'light', 'dark'].forEach(e => {
        document.getElementById('rune_elem_' + e)?.classList.toggle('selected', e === elem);
        document.getElementById('sc_elem_' + e)?.classList.toggle('selected', e === elem);
        document.getElementById('g_elem_' + e)?.classList.toggle('selected', e === elem);
      });
      const minvElem = document.getElementById('minv_elem');
      if (minvElem) minvElem.value = elem;

      if (selectedAncients.size > 0) {
        ['elem_fire', 'elem_light', 'elem_dark'].forEach(id => selectedAncients.delete(id));
        selectedAncients.add('elem_' + elem);
        renderAncientCards();
        calculateAncientCost();
      }
      updateJobHeaderAndTabs();
      if (document.getElementById('guides_detail_view')?.style.display !== 'none') renderBuildGuideContent();
      if (document.getElementById('newbie_rune_view')?.style.display !== 'none') renderRuneHelperAccordions();
      calculateBestRuneLoadout();
      if (document.getElementById('tab-connect')?.style.display !== 'none') renderConnectAccordions();
      calculateBestConnectLoadout();
      if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
      if (document.getElementById('tab-mcard')?.style.display !== 'none' && typeof renderMcardAll === 'function') renderMcardAll();
      if (document.getElementById('tab-btrait')?.style.display !== 'none' && typeof renderBasicTraitAll === 'function') renderBasicTraitAll();
      if (document.getElementById('tab-deck')?.style.display !== 'none' && typeof renderDeckHelperAll === 'function') renderDeckHelperAll();
      if (document.getElementById('tab-passive-helper')?.style.display !== 'none' && typeof renderPassiveHelperAll === 'function') renderPassiveHelperAll();
      if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
      if (document.getElementById('mode_stage_diag_container')?.style.display === 'block') renderStageDiagAll();
      triggerAutoSave();
    } finally { _isSyncingProfile = false; }
  }

  function selectRuneJob(job) { syncAllJobs(job); }
  function selectConnectJob(job) { syncAllJobs(job); }
  function selectGuideJob(job) { syncAllJobs(job); }
  function selectRuneElem(elem) { syncAllElems(elem); }
  function selectConnectElem(elem) { syncAllElems(elem); }
  function selectGuideElem(elem) { syncAllElems(elem); }

  function syncAllStagesFromUnionIdx(idx) {
    if (_isSyncingStage) return;
    _isSyncingStage = true;
    try {
      currentUnionStageIdx = idx;
      renderUnionStageButtons();
      calculateAndRenderUnionBoard();
      const uSel = document.getElementById('minv_union_stage');
      if (uSel) uSel.value = String(idx);

      let scSlots = 2;
      if (idx <= 3) scSlots = 2;
      else if (idx <= 5) scSlots = 3;
      else if (idx <= 7) scSlots = 4;
      else scSlots = (currentConnectStageSlots >= 5) ? currentConnectStageSlots : 6;

      currentConnectStageSlots = scSlots;
      [2, 3, 4, 5, 6].forEach(s => document.getElementById('sc_stage_' + s)?.classList.toggle('selected', s === scSlots));

      const scStageCond = document.getElementById('sc_sel_stage');
      if (scStageCond) scStageCond.value = idx >= 5 ? '3' : (idx >= 2 ? '2' : '1');

      if (document.getElementById('tab-connect')?.style.display !== 'none') renderConnectAccordions();
      calculateBestConnectLoadout();
      triggerAutoSave();
    } finally { _isSyncingStage = false; }
  }

  function syncAllStagesFromConnectSlots(clickedSlots) {
    if (_isSyncingStage) return;
    _isSyncingStage = true;
    try {
      const slots = (clickedSlots > 2 && currentConnectStageSlots === clickedSlots) ? 2 : clickedSlots;
      currentConnectStageSlots = slots;
      [2, 3, 4, 5, 6].forEach(s => document.getElementById('sc_stage_' + s)?.classList.toggle('selected', s === slots));

      let targetUnionIdx = currentUnionStageIdx || 0;
      if (slots === 2 && targetUnionIdx > 3) targetUnionIdx = 3;
      else if (slots === 3 && (targetUnionIdx < 4 || targetUnionIdx > 5)) targetUnionIdx = 4;
      else if (slots === 4 && (targetUnionIdx < 6 || targetUnionIdx > 7)) targetUnionIdx = 6;
      else if (slots >= 5 && targetUnionIdx < 8) targetUnionIdx = 8;

      if (targetUnionIdx !== currentUnionStageIdx) {
        currentUnionStageIdx = targetUnionIdx;
        renderUnionStageButtons();
        calculateAndRenderUnionBoard();
      }
      const uSel = document.getElementById('minv_union_stage');
      if (uSel) uSel.value = String(currentUnionStageIdx);

      const scStageCond = document.getElementById('sc_sel_stage');
      if (scStageCond) scStageCond.value = slots >= 4 ? '3' : (slots === 3 ? '2' : '1');

      if (document.getElementById('tab-connect')?.style.display !== 'none') renderConnectAccordions();
      calculateBestConnectLoadout();
      triggerAutoSave();
    } finally { _isSyncingStage = false; }
  }

  function selectUnionStageIdx(idx) { syncAllStagesFromUnionIdx(idx); }
  function selectConnectStage(slots) { syncAllStagesFromConnectSlots(slots); }

  // ==================== 전 도우미 공통 [현재 등급 비우기 / 전체 비우기] 핸들러 ====================
  function clearCurrentTierRunes() {
    const tier = document.getElementById('rtab_eternal')?.classList.contains('active-eternal')
      ? 'eternal'
      : (document.getElementById('rtab_immortal')?.classList.contains('active-immortal') ? 'immortal' : 'ancient');
    const tierKr = { ancient: '고대', eternal: '영원', immortal: '불멸' }[tier] || tier;
    const targets = RUNE_DB.filter(r => r.tier === tier && ownedRunes.has(r.id));
    if (!targets.length) return;
    if (!confirm(`[${tierKr} 등급 룬] 보유 선택 ${targets.length}개를 모두 비우시겠습니까?`)) return;
    targets.forEach(r => ownedRunes.delete(r.id));
    if (typeof renderRuneHelperAccordions === 'function') renderRuneHelperAccordions();
    if (typeof calculateBestRuneLoadout === 'function') calculateBestRuneLoadout();
    if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
    triggerAutoSave();
    showGlobalCopyToast(`${tierKr} 등급 룬 비우기 완료`, `${targets.length}개 선택이 해제되었습니다.`);
  }

  function clearCurrentTierCores() {
    const tiers = ['ancient', 'mythic', 'legend', 'unique', 'advanced'];
    const tier = tiers.find(t => document.getElementById('sctab_' + t)?.classList.contains('active-' + t)) || 'ancient';
    const tierKr = { ancient: '고대', mythic: '신화', legend: '전설', unique: '특급', advanced: '상급' }[tier] || tier;
    const prefix = tier + '__';
    const keys = [];
    ownedCoresMap.forEach((cnt, k) => { if (k.startsWith(prefix) && cnt > 0) keys.push(k); });
    if (!keys.length) return;
    if (!confirm(`[${tierKr} 코어] 보유 선택 ${keys.length}종을 모두 비우시겠습니까?`)) return;
    keys.forEach(k => ownedCoresMap.delete(k));
    if (typeof syncAncientCoresToRuneHelper === 'function') syncAncientCoresToRuneHelper();
    if (typeof renderConnectAccordions === 'function') renderConnectAccordions();
    if (typeof calculateBestConnectLoadout === 'function') calculateBestConnectLoadout();
    if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
    triggerAutoSave();
    showGlobalCopyToast(`${tierKr} 코어 비우기 완료`, `${keys.length}종 선택이 해제되었습니다.`);
  }

  function clearDeckQuickRosterTab() {
    const tp = (typeof deckHelperPref !== 'undefined' && deckHelperPref.quickTab === 'hero') ? 'hero' : 'skill';
    const tpKr = tp === 'hero' ? '영웅' : '스킬';
    const cnt = Object.values((unionUserSpecs && unionUserSpecs[tp]) || {}).filter(v => v && v.owned).length;
    if (!cnt) return;
    if (!confirm(`보유 중인 [${tpKr}] ${cnt}종을 모두 비우시겠습니까?\n(유니온 · 통합 인벤토리에도 함께 반영됩니다)`)) return;
    if (!unionUserSpecs) unionUserSpecs = { skill: {}, hero: {} };
    unionUserSpecs[tp] = {};
    saveUnionDataToLocal(true);
    syncUnionToRuneConditions();
    calculateBestRuneLoadout();
    if (typeof renderDeckHelperAll === 'function') renderDeckHelperAll();
    if (document.getElementById('tab-union')?.style.display !== 'none' && typeof renderUnionAll === 'function') renderUnionAll();
    if (document.getElementById('master_inv_modal_overlay')?.style.display === 'flex') refreshMasterInventoryModalUI();
    triggerAutoSave();
    showGlobalCopyToast(`${tpKr} 도감 전체 비우기 완료`, `${cnt}종 등록이 초기화되었습니다.`);
  }

  function clearMasterInvCurrentTab(onlyCurrentTier = false) {
    if (currentMasterInvTab === 'skill' || currentMasterInvTab === 'hero') {
      const tp = currentMasterInvTab;
      const tpKr = tp === 'hero' ? '영웅' : '스킬';
      const cnt = Object.values((unionUserSpecs && unionUserSpecs[tp]) || {}).filter(v => v && v.owned).length;
      if (!cnt) return;
      if (!confirm(`통합 인벤토리의 [${tpKr}] ${cnt}종을 모두 비우시겠습니까?`)) return;
      unionUserSpecs[tp] = {};
      saveUnionDataToLocal(true);
      syncUnionToRuneConditions();
      refreshAllActiveViews();
      triggerAutoSave();
      renderMasterInvInlineEditor();
      return;
    }
    if (currentMasterInvTab === 'rune') {
      if (onlyCurrentTier) {
        const tierKr = { ancient: '고대', eternal: '영원', immortal: '불멸' }[minvRuneTier] || minvRuneTier;
        const targets = RUNE_DB.filter(r => r.tier === minvRuneTier && ownedRunes.has(r.id));
        if (!targets.length) return;
        if (!confirm(`[${tierKr} 등급 룬] ${targets.length}개를 모두 비우시겠습니까?`)) return;
        targets.forEach(r => ownedRunes.delete(r.id));
      } else {
        if (!ownedRunes.size) return;
        if (!confirm(`보유 중인 전체 룬 ${ownedRunes.size}개를 모두 비우시겠습니까?`)) return;
        ownedRunes.clear();
      }
      if (typeof renderRuneHelperAccordions === 'function') renderRuneHelperAccordions();
      calculateBestRuneLoadout();
      triggerAutoSave();
      renderMasterInvInlineEditor();
      return;
    }
    if (currentMasterInvTab === 'core') {
      if (onlyCurrentTier) {
        const tierKr = { ancient: '고대', mythic: '신화', legend: '전설', unique: '특급', advanced: '상급' }[minvCoreTier] || minvCoreTier;
        const prefix = minvCoreTier + '__';
        const keys = [];
        ownedCoresMap.forEach((cnt, k) => { if (k.startsWith(prefix) && cnt > 0) keys.push(k); });
        if (!keys.length) return;
        if (!confirm(`[${tierKr} 코어] ${keys.length}종을 모두 비우시겠습니까?`)) return;
        keys.forEach(k => ownedCoresMap.delete(k));
      } else {
        if (!ownedCoresMap.size) return;
        if (!confirm(`보유 중인 전체 코어를 모두 비우시겠습니까?`)) return;
        ownedCoresMap.clear();
      }
      if (typeof syncAncientCoresToRuneHelper === 'function') syncAncientCoresToRuneHelper();
      if (typeof renderConnectAccordions === 'function') renderConnectAccordions();
      calculateBestConnectLoadout();
      triggerAutoSave();
      renderMasterInvInlineEditor();
    }
  }

  function clearAllStageDiagInputs() {
    if (typeof stageDiagState === 'undefined' || typeof createDefaultStageDiagState !== 'function') return;
    if (!confirm('진단실에 입력된 내 현재 세팅(룬·마법석 · 소울 · 1~4차 특성 · 몬스터 카드 · 스킬·영웅 · 유니온)을 모두 비우시겠습니까?\n(현재/목표 스테이지는 유지됩니다)')) return;
    const def = createDefaultStageDiagState();
    stageDiagState.runes = def.runes;
    stageDiagState.cores = def.cores;
    stageDiagState.trait1 = def.trait1;
    stageDiagState.trait2Initialized = false;
    stageDiagState.trait2 = def.trait2;
    stageDiagState.trait3Elem = def.trait3Elem;
    stageDiagState.trait3 = def.trait3;
    stageDiagState.trait4 = def.trait4;
    stageDiagState.mcards = def.mcards;
    stageDiagState.runeMs = def.runeMs;
    stageDiagState.deck = def.deck;
    stageDiagState.union = def.union;
    if (typeof window.clearV17DiagExtraInputs === 'function') window.clearV17DiagExtraInputs();
    if (typeof renderStageDiagAll === 'function') renderStageDiagAll();
    triggerAutoSave();
    showGlobalCopyToast('진단실 입력 전체 비우기 완료', '현재 장착 세팅 입력칸이 모두 초기화되었습니다.');
  }

  // ==================== version.json 단일 연동 (배너·푸터 자동 표시 + 중앙 업데이트 팝업) ====================
  let shkBootedAppVer = "";

  function shkApplyAppVersionUI(ver) {
    const cleanVer = String(ver || "").trim().replace(/^v\.?/i, "");
    if (!cleanVer) return;
    document.querySelectorAll(".shk-app-version").forEach(el => {
      el.textContent = `v.${cleanVer}`;
    });
  }

  // 최초 렌더링 깜빡임 방지: 직전 저장 버전 즉시 반영
  try {
    const cachedVer = localStorage.getItem("shk_app_version");
    if (cachedVer) shkApplyAppVersionUI(cachedVer);
  } catch (e) {}

  window.shkShowUpdateCenterModal = function(latestVer) {
    if (document.getElementById("shk_update_center_modal")) return;

    const cleanVer = String(latestVer || "").trim().replace(/^v\.?/i, "");
    const ov = document.createElement("div");
    ov.id = "shk_update_center_modal";
    ov.style.cssText = [
      "position:fixed", "inset:0", "z-index:99999",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:18px", "background:rgba(2, 6, 23, 0.78)",
      "backdrop-filter:blur(5px)", "-webkit-backdrop-filter:blur(5px)"
    ].join(";");

    ov.innerHTML = `
      <div style="width:100%; max-width:350px; background:linear-gradient(165deg,#0f172a 0%,#172554 65%,#0b1120 100%); border:2px solid #38bdf8; border-radius:16px; padding:22px 20px; text-align:center; color:#f8fafc; box-shadow:0 22px 50px rgba(0,0,0,0.85), 0 0 24px rgba(56,189,248,0.35);">
        <div style="display:inline-block; background:rgba(56,189,248,0.2); border:1px solid #38bdf8; color:#7dd3fc; font-size:11px; font-weight:800; padding:3px 10px; border-radius:999px; margin-bottom:10px;">
          NEW UPDATE · v.${cleanVer}
        </div>
        <div style="font-size:17px; font-weight:900; color:#ffffff; margin-bottom:8px; word-break:keep-all;">
          새로운 버전이 업데이트되었습니다!
        </div>
        <div style="font-size:12.5px; color:#cbd5e1; line-height:1.55; margin-bottom:16px; word-break:keep-all;">
          최신 기능과 버그 수정 사항을 적용하려면<br>아래 버튼을 눌러 새로고침해 주세요.
        </div>
        <button type="button" id="shk_force_refresh_btn" onclick="shkForceHardRefresh('${cleanVer}')"
          style="width:100%; padding:12px 14px; border-radius:11px; border:1.5px solid #7dd3fc; background:linear-gradient(135deg,#0284c7 0%,#2563eb 100%); color:#ffffff; font-size:14px; font-weight:900; cursor:pointer; box-shadow:0 6px 18px rgba(37,99,235,0.45);">
          지금 업데이트 (강제 새로고침)
        </button>
      </div>`;

    document.body.appendChild(ov);
  };

  window.shkForceHardRefresh = async function(latestVer = "") {
    const btn = document.getElementById("shk_force_refresh_btn");
    if (btn) {
      btn.disabled = true;
      btn.innerText = "캐시 정리 및 새로고침 중...";
    }
    const cleanVer = String(latestVer || "").trim().replace(/^v\.?/i, "");
    try {
      if (cleanVer) localStorage.setItem("shk_app_version", cleanVer);
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
    } catch (e) {}

    const url = new URL(window.location.href);
    url.searchParams.set("v", cleanVer || String(Date.now()));
    url.searchParams.set("_r", String(Date.now()));
    window.location.replace(url.toString());
  };

  async function shkCheckRemoteVersion(isInitial = false) {
    try {
      const res = await fetch(`version.json?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const remoteVer = String(data && data.v || "").trim().replace(/^v\.?/i, "");
      if (!remoteVer) return;

      // 1) 상단 배너 & 하단 푸터 버전 자동 동기화
      shkApplyAppVersionUI(remoteVer);

      // 2) 업데이트 감지 (기존 저장 버전 또는 접속 당시 버전과 다르면 중앙 팝업)
      let savedVer = "";
      try { savedVer = String(localStorage.getItem("shk_app_version") || "").trim().replace(/^v\.?/i, ""); } catch (e) {}

      if (isInitial || !shkBootedAppVer) {
        shkBootedAppVer = savedVer || remoteVer;
        if (!savedVer) {
          try { localStorage.setItem("shk_app_version", remoteVer); } catch (e) {}
        } else if (savedVer !== remoteVer) {
          window.shkShowUpdateCenterModal(remoteVer);
        }
      } else if (remoteVer !== shkBootedAppVer) {
        window.shkShowUpdateCenterModal(remoteVer);
      }
    } catch (e) {}
  }

  // 최초 로드 즉시 동기화 · 탭 복귀 시 · 5분마다 자동 버전 체크
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", () => shkCheckRemoteVersion(true));
  } else {
    shkCheckRemoteVersion(true);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") shkCheckRemoteVersion(false);
  });
  setInterval(() => shkCheckRemoteVersion(false), 5 * 60 * 1000);

// =========================================================================
// [SECTION 27] v.17.0.0 App Shell Controller (PC/Mobile · Popovers · Sync)
// =========================================================================
(function () {
  const SIDEBAR_KEY = 'shk_v17_sidebar_collapsed';

  // ---- 1. Topbar Popover Manager (Slot / Theme / Donation) ----
  function closeAllV17Popovers(exceptId = '') {
    ['v17_slot_wrap', 'v17_theme_wrap'].forEach(id => {
      if (id !== exceptId) document.getElementById(id)?.classList.remove('is-open');
    });
    if (exceptId !== 'header_donation_widget') {
      document.getElementById('header_donation_widget')?.classList.remove('open-mobile');
    }
  }

  window.toggleV17Popover = function (wrapId, e) {
    if (e) e.stopPropagation();
    const el = document.getElementById(wrapId);
    if (!el) return;
    const willOpen = !el.classList.contains('is-open');
    closeAllV17Popovers(willOpen ? wrapId : '');
    el.classList.toggle('is-open', willOpen);
    if (willOpen && typeof window.toggleShkNotifDock === 'function') {
      window.toggleShkNotifDock(false);
    }
  };

  // ---- 2. PC Sidebar Collapse ----
  window.toggleV17SidebarCollapse = function () {
    const collapsed = document.documentElement.classList.toggle('v17-sidebar-collapsed');
    try { localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0'); } catch (e) {}
  };

  // ---- 3. Mobile Drawer & Search Overlay ----
  window.toggleV17MobileDrawer = function (forceOpen = null) {
    const drawer = document.getElementById('v17_mobile_drawer');
    const bg = document.getElementById('v17_drawer_backdrop');
    if (!drawer || !bg) return;
    const next = forceOpen === null ? !drawer.classList.contains('is-open') : Boolean(forceOpen);
    drawer.classList.toggle('is-open', next);
    bg.classList.toggle('is-open', next);
    if (next) {
      closeAllV17Popovers();
      syncV17MobileDrawerState();
    }
  };

  window.toggleV17MobileSearch = function (forceOpen = null) {
    const box = document.getElementById('v17_topbar_search_center');
    const btn = document.getElementById('v17_mobile_search_btn');
    if (!box) return;
    const next = forceOpen === null ? !box.classList.contains('is-mobile-open') : Boolean(forceOpen);
    box.classList.toggle('is-mobile-open', next);
    if (btn) btn.classList.toggle('is-active', next);
    if (next) {
      setTimeout(() => document.getElementById('global_omni_input')?.focus(), 40);
    }
  };

  // ---- 4. Special Thanks 명예의 전당 Modal ----
  window.openV17CreditsModal = function () {
    window.toggleV17MobileDrawer(false);
    closeAllV17Popovers();
    const ov = document.getElementById('v17_credits_modal');
    if (ov) ov.style.display = 'flex';
  };
  window.closeV17CreditsModal = function () {
    const ov = document.getElementById('v17_credits_modal');
    if (ov) ov.style.display = 'none';
  };


  // ---- 4-2. 통합 커피 응원 모달 (배너 · 모바일 드로어 공용) ----
  window.openV17DonationModal = function (e) {
    if (e) e.stopPropagation();
    window.toggleV17MobileDrawer(false);
    closeAllV17Popovers();
    if (typeof window.toggleShkNotifDock === 'function') window.toggleShkNotifDock(false);
    const ov = document.getElementById('v17_donation_modal');
    if (ov) ov.style.display = 'flex';
  };
  window.closeV17DonationModal = function () {
    const ov = document.getElementById('v17_donation_modal');
    if (ov) ov.style.display = 'none';
  };

  // ---- 5. Active Navigation & Home Banner Visibility Sync ----
  function syncV17NavState(activeKey) {
    // Home Banner: ONLY shown on Home/Community view so tools get 100% space
    const banner = document.getElementById('v17_home_banner');
    if (banner) {
      banner.classList.toggle('is-hidden-view', activeKey !== 'community');
    }

    // Diag sidebar button active toggle
    document.getElementById('stage_diag_entry_btn')?.classList.toggle('active', activeKey === 'diag');

    // Sync Mobile Bottom 5-Tab Bar
    document.querySelectorAll('.v17-bnav-btn[data-v17tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-v17tab') === activeKey);
    });

    // Close mobile search & drawer on navigation
    window.toggleV17MobileDrawer(false);
    window.toggleV17MobileSearch(false);
  }

  // ---- 6. Sync Slot Name & Theme Buttons across Topbar & Mobile Drawer ----
  function syncV17SlotMirror() {
    if (!window.shkSlotMeta) return;
    const cur = window.shkSlotMeta.activeSlot || 1;
    const curName = window.shkSlotMeta.names?.[cur] || `슬롯 ${cur}`;
    const topLbl = document.getElementById('v17_slot_trigger_label');
    if (topLbl) topLbl.textContent = `${cur}. ${curName}`;

    [1, 2, 3].forEach(n => {
      const mBtn = document.getElementById(`v17_mob_slot_${n}`);
      if (mBtn) {
        mBtn.classList.toggle('active', n === cur);
        mBtn.textContent = `${n}. ${window.shkSlotMeta.names?.[n] || '슬롯 ' + n}`;
      }
    });
  }

  function syncV17ThemeMirror() {
    const pref = (typeof currentThemePref !== 'undefined' && currentThemePref)
      ? currentThemePref
      : (localStorage.getItem('shk_theme_pref_v1') || 'auto');
    const isLight = document.documentElement.classList.contains('theme-light');

    // Update theme-color meta cleanly for PWA status bar
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f3f5f8' : '#0b0f17');

    ['auto', 'light', 'dark'].forEach(k => {
      document.getElementById(`v17_mob_theme_${k}`)?.classList.toggle('active', k === pref);
    });

    const sunIco = document.getElementById('v17_theme_ico_sun');
    const moonIco = document.getElementById('v17_theme_ico_moon');
    if (sunIco && moonIco) {
      sunIco.style.display = isLight ? 'block' : 'none';
      moonIco.style.display = isLight ? 'none' : 'block';
    }
  }

  function syncV17MobileDrawerState() {
    syncV17SlotMirror();
    syncV17ThemeMirror();
  }

  // ---- 7. Mirror Notification Unread Badge into Topbar Bell ----
  function initNotifBadgeMirror() {
    const syncBell = () => {
      const src = document.getElementById('shk_notif_unread_badge');
      const dst = document.getElementById('v17_notif_badge');
      if (!src || !dst) return;
      const visible = src.style.display !== 'none' && Number(src.textContent) !== 0 && src.textContent.trim() !== '';
      dst.style.display = visible ? 'inline-flex' : 'none';
      dst.textContent = src.textContent;
    };

    const obs = new MutationObserver(syncBell);
    const attach = () => {
      const src = document.getElementById('shk_notif_unread_badge');
      if (src) {
        obs.observe(src, { attributes: true, childList: true, characterData: true, subtree: true });
        syncBell();
        return true;
      }
      return false;
    };
    if (!attach()) {
      const bodyObs = new MutationObserver(() => {
        if (attach()) bodyObs.disconnect();
      });
      bodyObs.observe(document.body, { childList: true });
    }
  }

  // ---- 8. Non-destructive Function Hooks ----
  function wrapFn(name, afterFn) {
    if (typeof window[name] !== 'function') return;
    const orig = window[name];
    window[name] = function (...args) {
      const ret = orig.apply(this, args);
      try { afterFn(args, ret); } catch (e) {}
      return ret;
    };
  }

  function bootV17Shell() {
    // Restore collapsed sidebar preference on PC
    try {
      if (localStorage.getItem(SIDEBAR_KEY) === '1' && window.innerWidth >= 1024) {
        document.documentElement.classList.add('v17-sidebar-collapsed');
      }
    } catch (e) {}

    // Wrap navigation functions cleanly
    wrapFn('switchMainMode', ([mode]) => {
      syncV17NavState(mode || 'community');
    });
    wrapFn('openStageDiagView', () => {
      ['community', 'encyclopedia', 'helpers', 'guides', 'calcs'].forEach(m => {
        document.getElementById(`btn_mode_${m}`)?.classList.remove('active');
      });
      syncV17NavState('diag');
    });
    wrapFn('openDeepCalculator', () => {
      document.getElementById('v17_home_banner')?.classList.add('is-hidden-view');
    });
    wrapFn('openRuneHelperView', () => {
      document.getElementById('v17_home_banner')?.classList.add('is-hidden-view');
    });
    wrapFn('openNewbieCalculator', () => {
      document.getElementById('v17_home_banner')?.classList.add('is-hidden-view');
    });
    wrapFn('openSpecialGuideDetail', () => {
      document.getElementById('v17_home_banner')?.classList.add('is-hidden-view');
    });
    wrapFn('openCategoryGuideDirect', () => {
      document.getElementById('v17_home_banner')?.classList.add('is-hidden-view');
    });
    wrapFn('openEncyclopediaArticle', () => {
      syncV17NavState('encyclopedia');
    });
    wrapFn('updateAllSlotUI', () => {
      syncV17SlotMirror();
    });
    wrapFn('applySiteThemeMode', () => {
      syncV17ThemeMirror();
    });
    wrapFn('executeOmniItem', () => {
      window.toggleV17MobileSearch(false);
    });
    wrapFn('toggleShkNotifDock', () => {
      const dock = document.getElementById('shk_notif_dock');
      if (dock && dock.classList.contains('is-open')) closeAllV17Popovers();
    });

    // Global click-outside closes Topbar popovers
    document.addEventListener('click', e => {
      if (!e.target.closest('#v17_slot_wrap')) document.getElementById('v17_slot_wrap')?.classList.remove('is-open');
      if (!e.target.closest('#v17_theme_wrap')) document.getElementById('v17_theme_wrap')?.classList.remove('is-open');
      if (!e.target.closest('#v17_topbar_search_center') && !e.target.closest('#v17_mobile_search_btn')) {
        window.toggleV17MobileSearch(false);
      }
    });

    // Keyboard shortcuts: Cmd/Ctrl+K or '/' focuses search, Escape closes overlays
    document.addEventListener('keydown', e => {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (window.innerWidth < 1024) window.toggleV17MobileSearch(true);
        else document.getElementById('global_omni_input')?.focus();
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        if (window.innerWidth < 1024) window.toggleV17MobileSearch(true);
        else document.getElementById('global_omni_input')?.focus();
      } else if (e.key === 'Escape') {
        closeAllV17Popovers();
        window.toggleV17MobileDrawer(false);
        window.toggleV17MobileSearch(false);
        window.closeV17CreditsModal();
        window.closeV17DonationModal();
      }
    });

    // Special Thanks 8인 아바타 자동 로테이션 (3.5초 간격 · 호버/숨김 시 일시정지)
    function initV17ThanksAvatarRotation() {
      const chip = document.querySelector('#v17_home_banner .v17-thanks-chip');
      const stack = chip?.querySelector('.v17-avatar-stack');
      const items = stack ? Array.from(stack.querySelectorAll('.v17-avatar-item')) : [];
      if (!stack || !items.length) return;

      const THANKS_AVATARS = [
        { name: '북선생', quote: '룡은 하루에 하나만 준다', src: 'images/book.png', fb: 'images/book.jpg' },
        { name: '붉양', quote: '곱연산 & 합연산 개념 필수', src: 'images/yang.png', fb: 'images/yang.jpg' },
        { name: '쿠모링', quote: '급할수록 천천히', src: 'images/cumo.jpg', fb: 'images/cumo.png' },
        { name: '대홍단감자', quote: '다시 한다면 둠사 번앜 불닭', src: 'images/gamja.jpg', fb: 'images/gamja.png' },
        { name: '냐한춘배(둡둡)', quote: '닭은 귀족이다.', src: 'images/chunbae.jpg', fb: 'images/chunbae.png' },
        { name: 'lMl얀', quote: '낭만 닼로', src: 'images/yan.jpg', fb: 'images/yan.png' },
        { name: '영웅오키V', quote: '사신은 인내하라.', src: 'images/oki.png', fb: 'images/oki.jpg' },
        { name: '탑팀x라온', quote: '감기조심', src: 'images/raon_banner.jpeg', fb: 'images/raon_banner.jpg' }
      ];

      let offset = 0;
      let paused = false;
      stack.style.transition = 'opacity 0.25s ease';

      const applyAvatars = () => {
        items.forEach((item, idx) => {
          const p = THANKS_AVATARS[(offset + idx) % THANKS_AVATARS.length];
          const img = item.querySelector('img');
          item.setAttribute('data-bubble', `${p.name} · "${p.quote}"`);
          if (!img) return;
          img.onerror = function () {
            if (this.dataset.fbDone) {
              this.style.display = 'none';
              return;
            }
            this.dataset.fbDone = '1';
            this.src = p.fb;
          };
          img.dataset.fbDone = '';
          img.style.display = '';
          img.alt = p.name;
          img.src = p.src;
        });
      };

      chip.addEventListener('mouseenter', () => { paused = true; });
      chip.addEventListener('mouseleave', () => { paused = false; });

      applyAvatars();
      setInterval(() => {
        const banner = document.getElementById('v17_home_banner');
        if (paused || document.hidden || banner?.classList.contains('is-hidden-view')) return;
        stack.style.opacity = '0.2';
        setTimeout(() => {
          offset = (offset + items.length) % THANKS_AVATARS.length;
          applyAvatars();
          stack.style.opacity = '1';
        }, 240);
      }, 4000);
    }

    // 모든 도우미의 openScreenshotScanner() 호출도 팝업 대신 풀페이지 스캐너 탭으로 통합
    if (typeof window.openScreenshotScanner === 'function') {
      window._origOpenScreenshotScannerPopup = window.openScreenshotScanner;
      window.openScreenshotScanner = function (mode = 'skill') {
        openScreenshotScannerTab(mode);
      };
    }

    // Initial sync
    syncV17NavState(typeof currentMainMode !== 'undefined' ? currentMainMode : 'community');
    syncV17SlotMirror();
    syncV17ThemeMirror();
    initNotifBadgeMirror();
    initV17ThanksAvatarRotation();
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => setTimeout(bootV17Shell, 0));
  } else {
    setTimeout(bootV17Shell, 0);
  }
})();
