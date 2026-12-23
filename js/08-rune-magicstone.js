// =========================================================================
// [SECTION 26] 룬 마법석 시스템 (64종 DB · 10칸 동시 최적화 · 스샷 스캐너)
// =========================================================================
const MS_TIER_ORDER = ['normal', 'middle', 'advanced', 'unique', 'legend', 'mythic', 'ancient'];
const MS_TIER_RANK  = { normal: 1, middle: 2, advanced: 3, unique: 4, legend: 5, mythic: 6, ancient: 7 };
const MS_TIER_META  = {
  normal:   { kr: '하급', short: '하', cls: 'grade-normal',   color: '#b45309' },
  middle:   { kr: '중급', short: '중', cls: 'grade-middle',   color: '#22c55e' },
  advanced: { kr: '상급', short: '상', cls: 'grade-advanced', color: '#3b82f6' },
  unique:   { kr: '특급', short: '특', cls: 'grade-unique',   color: '#a855f7' },
  legend:   { kr: '전설', short: '전', cls: 'grade-legend',   color: '#eab308' },
  mythic:   { kr: '신화', short: '신', cls: 'grade-mythic',   color: '#f97316' },
  ancient:  { kr: '고대', short: '고', cls: 'grade-ancient',  color: '#06b6d4' }
};
const MS_COMMON_PCT = { normal: 10, middle: 40, advanced: 70, unique: 100, legend: 400, mythic: 1000, ancient: 2500 };

// 인게임 [마법석 사전] 64종 정확 순서 그대로 (방어구 18 · 반지 7 · 목걸이 7 · 엠블렘 6 · 심연장식 7 · 무기 19)
const MAGIC_STONE_DB = [
  // 1. 방어구 (18)
  { id:'ms_ar_common',        part:'armor',  kind:'common', name:'방어구(공용)',  desc:'방어구 마법석 공격력 증가(곱연산)' },
  { id:'ms_ar_fire',          part:'armor',  kind:'common', name:'화염(공용)',    elem:'fire',  desc:'화염 속성 피해량 증가(곱연산)' },
  { id:'ms_ar_light',         part:'armor',  kind:'common', name:'번개(공용)',    elem:'light', desc:'번개 속성 피해량 증가(곱연산)' },
  { id:'ms_ar_dark',          part:'armor',  kind:'common', name:'어둠(공용)',    elem:'dark',  desc:'어둠 속성 피해량 증가(곱연산)' },
  { id:'ms_ar_star',          part:'armor',  kind:'ded', runeId:'imm_ar_star', isHeavenSet:true, name:'천상의 빛:별', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, desc:'별·달·해 3세트 장착 시 별 공격력 증가(곱연산)' },
  { id:'ms_ar_moon',          part:'armor',  kind:'ded', runeId:'imm_ar_moon', isHeavenSet:true, name:'천상의 빛:달', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, desc:'별·달·해 3세트 장착 시 달 공격력 증가(곱연산)' },
  { id:'ms_ar_sun',           part:'armor',  kind:'ded', runeId:'imm_ar_sun',  isHeavenSet:true, name:'천상의 빛:해', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, desc:'별·달·해 3세트 장착 시 해 공격력 증가(곱연산)' },
  { id:'ms_ar_myeonghwang',   part:'armor',  kind:'ded', runeId:'imm_ar_myeonghwang', name:'명황', cond:'hellCount', base:{ unique:160, legend:600, mythic:3080, ancient:97500 }, add:{ unique:365, legend:1400, mythic:7185, ancient:227500 }, req:{ unique:50, legend:75, mythic:100, ancient:200 }, desc:'효율 증가 + 명계 정찰 50/75/100/200회↑ 추가' },
  { id:'ms_ar_mh_scythe',     part:'armor',  kind:'ded', runeId:'imm_ar_mh_scythe',   name:'명황의 낫',   vals:{ unique:370, legend:1460, mythic:7020, ancient:225000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 명황 미장착 시에도 발동' },
  { id:'ms_ar_mh_orb',        part:'armor',  kind:'ded', runeId:'imm_ar_mh_orb',      name:'명황의 오브', vals:{ unique:370, legend:1460, mythic:7020, ancient:225000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 명황 미장착 시에도 발동' },
  { id:'ms_ar_mh_auth',       part:'armor',  kind:'ded', runeId:'imm_ar_mh_auth',     name:'명황의 권세', vals:{ unique:370, legend:1460, mythic:7020, ancient:225000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 명황 미장착 시에도 발동' },
  { id:'ms_ar_moheom2',       part:'armor',  kind:'ded', runeId:'imm_ar_moheom2',     name:'모험가 II',   vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, desc:'효율 증가 · 고대 모험모드 모든 피해 무시' },
  { id:'ms_ar_yuhaeng',       part:'armor',  kind:'ded', runeId:'imm_ar_yuhaeng',     name:'유행',        vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, desc:'효율 증가 · 헤어 색상 변경' },
  { id:'ms_ar_junggwabujeok', part:'armor',  kind:'ded', runeId:'imm_ar_junggwabujeok', name:'중과부적', cond:'guildCnt', base:{ unique:130, legend:510, mythic:2565, ancient:78000 }, add:{ unique:300, legend:1195, mythic:5990, ancient:182000 }, req:{ unique:10, legend:15, mythic:20, ancient:20 }, desc:'효율 증가 + 길드원 10/15/20명↑ 추가' },
  { id:'ms_ar_gimyeon',       part:'armor',  kind:'ded', runeId:'imm_ar_gimyeon',     name:'기면증',      vals:{ unique:285, legend:1155, mythic:5790, ancient:180000 }, removePenaltyAt:'ancient', desc:'효율 증가 · 기절 0.8/0.6/0.4/0.1초 감소' },
  { id:'ms_ar_seongjwa2',     part:'armor',  kind:'ded', runeId:'imm_ar_seongjwa2',   name:'성좌 II', cond:'starGahoMs', base:{ unique:285, legend:450, mythic:2260, ancient:70000 }, add:{ unique:0, legend:1050, mythic:5265, ancient:164000 }, req:{ unique:0, legend:45, mythic:50, ancient:50 }, desc:'효율 증가 + 별의 가호 45/50단계↑ 추가' },
  { id:'ms_ar_retro',         part:'armor',  kind:'ded', runeId:'imm_ar_retro',       name:'레트로',      vals:{ unique:285, legend:1155, mythic:5790, ancient:180000 }, desc:'효율 증가 · 도트 무기 장착' },
  { id:'ms_ar_gakseong',      part:'armor',  kind:'ded', runeId:'imm_ar_gakseong',    name:'각성자', cond:'abyssMythic2', base:{ unique:250, legend:390, mythic:1950, ancient:58500 }, add:{ unique:0, legend:910, mythic:4550, ancient:136500 }, req:{ unique:0, legend:2, mythic:2, ancient:2 }, desc:'효율 증가 + 심연 각성 신화 2개↑ 추가' },

  // 2. 반지 (7)
  { id:'ms_rg_common',        part:'ring',   kind:'common', name:'반지(공용)',  desc:'반지 마법석 공격력 증가(곱연산)' },
  { id:'ms_rg_witch',         part:'ring',   kind:'ded', runeId:'imm_rg_witch',   name:'마녀의 반지', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 방무 고정 페널티 삭제' },
 { id:'ms_rg_daegi',         part:'ring',   kind:'ded', runeId:'imm_rg_daegi',   name:'대기만성', alwaysCond:true, base:{ unique:405, legend:1540, mythic:3080, ancient:97500 }, add:{ unique:0, legend:0, mythic:7185, ancient:227500 }, desc:'효율 증가 · 신화↑ 시작 시 최대중첩 + 추가효율 (★룬공증·모피증 2종 제곱 증폭!)' },
  { id:'ms_rg_geukyeom',      part:'ring',   kind:'ded', runeId:'imm_rg_geukyeom', name:'극염', vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, aurelAt:'mythic', desc:'효율 증가 · 신화↑ 시작 시 3차버프 100%' },
  { id:'ms_rg_geuknoe',       part:'ring',   kind:'ded', runeId:'imm_rg_geuknoe',  name:'극뇌', vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, aurelAt:'mythic', desc:'효율 증가 · 신화↑ 시작 시 3차버프 100%' },
  { id:'ms_rg_geukam',        part:'ring',   kind:'ded', runeId:'imm_rg_geukam',   name:'극암', vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, aurelAt:'mythic', desc:'효율 증가 · 신화↑ 시작 시 3차버프 100%' },
  { id:'ms_rg_mulyok',        part:'ring',   kind:'ded', runeId:'imm_rg_mulyok',   name:'물욕', cond:'treas1Stage', base:{ unique:250, legend:1000, mythic:1950, ancient:58500 }, add:{ unique:0, legend:0, mythic:4550, ancient:136500 }, req:{ unique:0, legend:0, mythic:150, ancient:300 }, desc:'효율 증가 + 보던1 150/300단↑ 추가' },

  // 3. 목걸이 (7)
  { id:'ms_nk_common',        part:'neck',   kind:'common', name:'목걸이(공용)', desc:'목걸이 마법석 공격력 증가(곱연산)' },
  { id:'ms_nk_witch',         part:'neck',   kind:'ded', runeId:'imm_nk_witch',      name:'마녀의 펜던트', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 방무 피해 고정 삭제' },
  { id:'ms_nk_yonggisa',      part:'neck',   kind:'ded', runeId:'imm_nk_yonggisa',   name:'용기사', cond:'drgPromo', base:{ unique:405, legend:1540, mythic:3080, ancient:97500 }, add:{ unique:0, legend:0, mythic:7185, ancient:227500 }, req:{ unique:0, legend:0, mythic:4, ancient:5 }, desc:'효율 증가 + 드래곤 승급 4/5단계↑ 추가' },
  { id:'ms_nk_geomap',        part:'neck',   kind:'ded', runeId:'imm_nk_geomap',     name:'검압', vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, desc:'검압 효율 증가' },
  { id:'ms_nk_yeongchang',    part:'neck',   kind:'ded', runeId:'imm_nk_yeongchang', name:'영창', vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, desc:'영창 효율 증가' },
  { id:'ms_nk_gunjip',        part:'neck',   kind:'ded', runeId:'imm_nk_gunjip',     name:'군집', vals:{ unique:330, legend:1310, mythic:6580, ancient:200000 }, desc:'군집 효율 증가' },
  { id:'ms_nk_tamyok',        part:'neck',   kind:'ded', runeId:'imm_nk_tamyok',     name:'탐욕', cond:'treas2Stage', base:{ unique:250, legend:1000, mythic:1950, ancient:58500 }, add:{ unique:0, legend:0, mythic:4550, ancient:136500 }, req:{ unique:0, legend:0, mythic:70, ancient:140 }, desc:'효율 증가 + 보던2 70/140단↑ 추가' },

  // 4. 엠블렘 (6)
  { id:'ms_em_common',        part:'emblem', kind:'common', name:'엠블렘(공용)', desc:'엠블렘 마법석 공격력 증가(곱연산)' },
  { id:'ms_em_day',           part:'emblem', kind:'ded', runeId:'imm_em_day',        name:'영원의 순환:낮', alwaysCond:true, base:{ unique:450, legend:1770, mythic:3765, ancient:117000 }, add:{ unique:0, legend:0, mythic:8780, ancient:273000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 지속 +5초(상시·페널티 삭제)' },
  { id:'ms_em_boseok',        part:'emblem', kind:'ded', runeId:'imm_em_boseok',     name:'보석학', cond:'ancGemMs', base:{ unique:175, legend:690, mythic:3765, ancient:117000 }, add:{ unique:410, legend:1610, mythic:8780, ancient:273000 }, req:{ unique:17, legend:19, mythic:21, ancient:24 }, desc:'효율 증가 + 고대 보석 17/19/21/24개↑ 추가' },
  { id:'ms_em_samsingi',      part:'emblem', kind:'ded', runeId:'imm_em_samsingi',   name:'삼신기', cond:'etWeapCnt', base:{ unique:405, legend:600, mythic:3080, ancient:97500 }, add:{ unique:0, legend:1400, mythic:7185, ancient:227500 }, req:{ unique:0, legend:2, mythic:3, ancient:3 }, desc:'효율 증가 + 영원 장비 2/3종↑ 추가' },
  { id:'ms_em_wonron',        part:'emblem', kind:'ded', runeId:'imm_em_wonron',     name:'원론', cond:'apBrkSum', base:{ unique:450, legend:1770, mythic:3765, ancient:117000 }, add:{ unique:0, legend:0, mythic:8780, ancient:273000 }, req:{ unique:0, legend:0, mythic:45, ancient:50 }, desc:'효율 증가 + 고패 돌파합 45/50↑ 추가' },
  { id:'ms_em_myeongseong',   part:'emblem', kind:'ded', runeId:'imm_em_myeongseong',name:'명성', cond:'titleTier', base:{ unique:130, legend:510, mythic:2565, ancient:78000 }, add:{ unique:300, legend:1195, mythic:5990, ancient:182000 }, req:{ unique:1, legend:2, mythic:3, ancient:4 }, desc:'효율 증가 + 불멸/천상/절대/기원 칭호 추가' },

  // 5. 심연장식 (7)
  { id:'ms_ab_common',        part:'abyss',  kind:'common', name:'심연장식(공용)', desc:'심연장식 마법석 공격력 증가(곱연산)' },
  { id:'ms_ab_night',         part:'abyss',  kind:'ded', runeId:'imm_ab_night',        name:'영원의 순환:밤', alwaysCond:true, base:{ unique:450, legend:1770, mythic:3765, ancient:117000 }, add:{ unique:0, legend:0, mythic:8780, ancient:273000 }, unlockSoloAt:'mythic', desc:'효율 증가 · 신화↑ 지속 +5초(상시·페널티 삭제)' },
  { id:'ms_ab_gaehwa',        part:'abyss',  kind:'ded', runeId:'imm_ab_gaehwa',       name:'개화', cond:'gaehwaDays', base:{ unique:160, legend:600, mythic:3080, ancient:97500 }, add:{ unique:365, legend:1400, mythic:7185, ancient:227500 }, req:{ unique:15, legend:20, mythic:25, ancient:30 }, desc:'효율 증가 + 출석 15/20/25/30일↑ 추가' },
  { id:'ms_ab_simyeondolpa',  part:'abyss',  kind:'ded', runeId:'imm_ab_simyeondolpa', name:'심연 돌파', cond:'abyssAllTier', base:{ unique:330, legend:510, mythic:2565, ancient:78000 }, add:{ unique:0, legend:1195, mythic:5990, ancient:182000 }, req:{ unique:0, legend:1, mythic:2, ancient:3 }, desc:'효율 증가 + 심연장식 올 영원/불멸/천상 추가' },
  { id:'ms_ab_geukhan',       part:'abyss',  kind:'ded', runeId:'imm_ab_geukhan',      name:'극한의 저력', cond:'apAwkSum', base:{ unique:450, legend:690, mythic:3765, ancient:117000 }, add:{ unique:0, legend:1610, mythic:8780, ancient:273000 }, req:{ unique:0, legend:8, mythic:10, ancient:15 }, desc:'효율 증가 + 고패 각성합 8/10/15↑ 추가' },
  { id:'ms_ab_jeoju2',        part:'abyss',  kind:'ded', runeId:'imm_ab_jeoju2',       name:'저주 II', cond:'crimsonAwk', base:{ unique:175, legend:690, mythic:3765, ancient:117000 }, add:{ unique:410, legend:1610, mythic:8780, ancient:273000 }, req:{ unique:1, legend:2, mythic:3, ancient:3 }, desc:'효율 증가 + 크림슨 웨이브 1/2/3각↑ 추가' },
  { id:'ms_ab_goldcard',      part:'abyss',  kind:'ded', runeId:'imm_ab_goldcard',     name:'골드 카드', cond:'mcardBrkSum', base:{ unique:110, legend:450, mythic:2260, ancient:70000 }, add:{ unique:260, legend:1050, mythic:5265, ancient:164000 }, req:{ unique:15, legend:20, mythic:26, ancient:30 }, desc:'효율 증가 + 장착 몬카 돌파합 15/20/26/30↑ 추가' },

  // 6. 무기 (19)
  { id:'ms_wp_common',        part:'weapon', kind:'common', name:'무기(공용)',  desc:'무기 마법석 공격력 증가(곱연산)' },
  { id:'ms_wp_strike',        part:'weapon', kind:'common', name:'강타(공용)',  jobType:'reaper', desc:'룬 강타 피해량 증가(곱연산)' },
  { id:'ms_wp_skill',         part:'weapon', kind:'common', name:'스킬(공용)',  jobType:'mage',   desc:'룬 스킬 피해량 증가(곱연산)' },
  { id:'ms_wp_hero',          part:'weapon', kind:'common', name:'영웅(공용)',  jobType:'lord',   desc:'룬 영웅 스킬 피해량 증가(곱연산)' },
  { id:'ms_wp_jaeryeon',      part:'weapon', kind:'ded', runeId:'imm_wp_jaeryeon',   name:'재련', vals:{ unique:250, legend:1000, mythic:5000, ancient:150000 }, desc:'재련 효율 증가' },
  { id:'ms_wp_bunsin',        part:'weapon', kind:'ded', runeId:'imm_wp_bunsin',     name:'분신', vals:{ unique:250, legend:1000, mythic:5000, ancient:150000 }, desc:'분신 효율 증가' },
  { id:'ms_wp_sunpung',       part:'weapon', kind:'ded', runeId:'imm_wp_sunpung',    name:'순풍', vals:{ unique:285, legend:1155, mythic:5790, ancient:180000 }, removePenaltyAt:'mythic', desc:'효율 증가 · 신화↑ 페널티 삭제' },
  { id:'ms_wp_jangjeon',      part:'weapon', kind:'ded', runeId:'imm_wp_jangjeon',   name:'장전', cond:'ancCoreMs', base:{ unique:285, legend:450, mythic:2260, ancient:70000 }, add:{ unique:0, legend:1050, mythic:5265, ancient:164000 }, req:{ unique:0, legend:4, mythic:5, ancient:6 }, desc:'효율 증가 + 고대 코어 4/5/6개↑ 추가' },
  { id:'ms_wp_gwajil',        part:'weapon', kind:'ded', runeId:'imm_wp_gwajil',     name:'과질량', cond:'hasEtScythe', base:{ unique:330, legend:1310, mythic:2565, ancient:78000 }, add:{ unique:0, legend:0, mythic:5990, ancient:182000 }, req:{ unique:0, legend:0, mythic:1, ancient:1 }, desc:'효율 증가 + 영원 대낫 장착 시 추가' },
  { id:'ms_wp_gwapohwa',      part:'weapon', kind:'ded', runeId:'imm_wp_gwapohwa',   name:'과포화', cond:'hasEtOrb',    base:{ unique:330, legend:1310, mythic:2565, ancient:78000 }, add:{ unique:0, legend:0, mythic:5990, ancient:182000 }, req:{ unique:0, legend:0, mythic:1, ancient:1 }, desc:'효율 증가 + 영원 오브 장착 시 추가' },
  { id:'ms_wp_gwasiyok',      part:'weapon', kind:'ded', runeId:'imm_wp_gwasiyok',   name:'과시욕', cond:'hasEtAcc',    base:{ unique:330, legend:1310, mythic:2565, ancient:78000 }, add:{ unique:0, legend:0, mythic:5990, ancient:182000 }, req:{ unique:0, legend:0, mythic:1, ancient:1 }, desc:'효율 증가 + 영원 장식 장착 시 추가' },
  { id:'ms_wp_ilgidang',      part:'weapon', kind:'ded', runeId:'imm_wp_ilgidang',   name:'일기당천', cond:'runeSoloStage', base:{ unique:450, legend:690, mythic:3765, ancient:117000 }, add:{ unique:0, legend:1610, mythic:8780, ancient:273000 }, req:{ unique:0, legend:200, mythic:250, ancient:300 }, desc:'효율 증가 + 룬던전 200/250/300단 1인 클리어 추가' },
  { id:'ms_wp_byeondeok',     part:'weapon', kind:'ded', runeId:'imm_wp_byeondeok',  name:'변덕', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, reaperBonus:{ unique:3.0, legend:7.0, mythic:24.0, ancient:100.0 }, desc:'효율 증가 · 특60%5배/전70%10배/신80%30배/고 항상100배!' },
  { id:'ms_wp_sujip',         part:'weapon', kind:'ded', runeId:'imm_wp_sujip',      name:'수집', cond:'immCollectMs', base:{ unique:110, legend:450, mythic:2260, ancient:70000 }, add:{ unique:260, legend:1050, mythic:5265, ancient:164000 }, req:{ unique:20, legend:40, mythic:60, ancient:80 }, desc:'효율 증가 + 불멸 룬 20/40/60/80종↑ 추가' },
  { id:'ms_wp_geuk_scythe',   part:'weapon', kind:'ded', runeId:'imm_wp_geuk_scythe',name:'극련:대낫', cond:'refScytheMs', base:{ unique:160, legend:600, mythic:3080, ancient:97500 }, add:{ unique:365, legend:1400, mythic:7185, ancient:227500 }, req:{ unique:15, legend:16, mythic:17, ancient:18 }, desc:'효율 증가 + 영원 대낫 15/16/17/18강↑ 추가' },
  { id:'ms_wp_geuk_orb',      part:'weapon', kind:'ded', runeId:'imm_wp_geuk_orb',   name:'극련:오브', cond:'refOrbMs',    base:{ unique:160, legend:600, mythic:3080, ancient:97500 }, add:{ unique:365, legend:1400, mythic:7185, ancient:227500 }, req:{ unique:15, legend:16, mythic:17, ancient:18 }, desc:'효율 증가 + 영원 오브 15/16/17/18강↑ 추가' },
  { id:'ms_wp_geuk_acc',      part:'weapon', kind:'ded', runeId:'imm_wp_geuk_acc',   name:'극련:장식', cond:'refAccMs',    base:{ unique:160, legend:600, mythic:3080, ancient:97500 }, add:{ unique:365, legend:1400, mythic:7185, ancient:227500 }, req:{ unique:15, legend:16, mythic:17, ancient:18 }, desc:'효율 증가 + 영원 장식 15/16/17/18강↑ 추가' },
  { id:'ms_wp_totem',         part:'weapon', kind:'ded', runeId:'imm_wp_totem',      name:'토테미즘', vals:{ unique:450, legend:1770, mythic:9650, ancient:300000 }, desc:'효율 증가 · 소환 대기 5/3/1초/즉시 소환' },
  { id:'ms_wp_wanbyeok',      part:'weapon', kind:'ded', runeId:'imm_wp_wanbyeok',   name:'완벽 추구', cond:'refSumMs', base:{ unique:175, legend:690, mythic:3765, ancient:117000 }, add:{ unique:410, legend:1610, mythic:8780, ancient:273000 }, req:{ unique:40, legend:45, mythic:50, ancient:55 }, desc:'효율 증가 + 영원 3종 연마합 40/45/50/55↑ 추가' }
];

const MS_BY_ID = new Map(MAGIC_STONE_DB.map(m => [m.id, m]));
const MS_BY_RUNE_ID = new Map(MAGIC_STONE_DB.filter(m => m.runeId).map(m => [m.runeId, m]));

function createDefaultMsCondState() {
  return {
    hellCount: 200,
    guildCnt: 20,
    starGahoMs: 50,
    abyssMythic2: 2,
    treas1Stage: 300,
    treas2Stage: 140,
    drgPromo: 4,
    ancGemMs: 21,
    ancCoreMs: 6,
    apBrkSum: 50,
    apAwkSum: 10,
    titleTier: 3,      // 0:미달, 1:불멸, 2:천상, 3:절대, 4:기원
    gaehwaDays: 30,
    abyssAllTier: 2,   // 0:미달, 1:올영원, 2:올불멸, 3:올천상
    crimsonAwk: 3,     // 0:미각성, 1:1각, 2:2각, 3:3각
    mcardBrkSum: 26,   // 0 / 15 / 20 / 26 / 30
    runeSoloStage: 250
  };
}

let msEnabled = true;
let msOwnedMap = {}; // { [msId]: 'normal'|'middle'|'advanced'|'unique'|'legend'|'mythic'|'ancient' }
let msCondState = createDefaultMsCondState();
let msModalTab = 'armor'; // 'armor'|'ring'|'neck'|'emblem'|'abyss'|'weapon'

function getResolvedMsCondContext() {
  const refS = (typeof masterEquipRefine !== 'undefined' && masterEquipRefine.scythe >= 0) ? masterEquipRefine.scythe : 0;
  const refO = (typeof masterEquipRefine !== 'undefined' && masterEquipRefine.orb >= 0) ? masterEquipRefine.orb : 0;
  const refA = (typeof masterEquipRefine !== 'undefined' && masterEquipRefine.accessory >= 0) ? masterEquipRefine.accessory : 0;
  const etWeapCnt = (typeof masterEquipRefine !== 'undefined')
    ? [masterEquipRefine.scythe, masterEquipRefine.orb, masterEquipRefine.accessory].filter(v => v >= 0).length
    : 3;

  // 불멸 룬 획득 종수 (보유 룬 체크 목록 실시간 연동)
  const immCollectMs = (typeof RUNE_DB !== 'undefined' && typeof ownedRunes !== 'undefined')
    ? RUNE_DB.filter(r => r.tier === 'immortal' && ownedRunes.has(r.id)).length : 0;

  return {
    ...createDefaultMsCondState(),
    ...msCondState,
    etWeapCnt,
    hasEtScythe: (typeof masterEquipRefine !== 'undefined' && masterEquipRefine.scythe >= 0) ? 1 : 0,
    hasEtOrb:    (typeof masterEquipRefine !== 'undefined' && masterEquipRefine.orb >= 0) ? 1 : 0,
    hasEtAcc:    (typeof masterEquipRefine !== 'undefined' && masterEquipRefine.accessory >= 0) ? 1 : 0,
    refScytheMs: refS,
    refOrbMs: refO,
    refAccMs: refA,
    refSumMs: refS + refO + refA,
    immCollectMs
  };
}

function getMagicStoneEffInfo(ms, tier, msCtx) {
  if (!ms || !tier || !MS_TIER_RANK[tier]) return null;
  if (ms.kind === 'common') {
    if (ms.elem && ms.elem !== currentRuneElem) return { mult: 1, effPct: 0, valid: false, condOk: false, label: '타속성 미적용' };
    if (ms.jobType && ms.jobType !== currentRuneJob) return { mult: 1, effPct: 0, valid: false, condOk: false, label: '타직업 미적용' };
    const pct = MS_COMMON_PCT[tier] || 0;
    return { mult: 1 + pct / 100, effPct: pct, valid: true, condOk: true, isCommon: true, label: `+${pct.toLocaleString()}% (×${(1 + pct / 100).toFixed(pct < 100 ? 1 : 0)}배)` };
  }

  if (MS_TIER_RANK[tier] < MS_TIER_RANK.unique) return null;
  let basePct = 0, addPct = 0, condOk = true, reqVal = 0;
  if (ms.vals) {
    basePct = ms.vals[tier] || 0;
  } else {
    basePct = (ms.base && ms.base[tier]) || 0;
    const rawAdd = (ms.add && ms.add[tier]) || 0;
    reqVal = (ms.req && ms.req[tier]) || 0;
    if (rawAdd > 0) {
      if (ms.alwaysCond) { addPct = rawAdd; condOk = true; }
      else if (ms.cond) {
        const curV = msCtx[ms.cond] ?? 0;
        condOk = (curV >= reqVal);
        if (condOk) addPct = rawAdd;
      }
    }
  }
  const totalPct = basePct + addPct;
  const mult = 1 + totalPct / 100;
  const unlockSolo = Boolean(ms.unlockSoloAt && MS_TIER_RANK[tier] >= MS_TIER_RANK[ms.unlockSoloAt]);
  const removePenalty = Boolean(ms.removePenaltyAt && MS_TIER_RANK[tier] >= MS_TIER_RANK[ms.removePenaltyAt]);
  const aurel100 = Boolean(ms.aurelAt && MS_TIER_RANK[tier] >= MS_TIER_RANK[ms.aurelAt]);
  const reaperByeondeokMult = (ms.reaperBonus && currentRuneJob === 'reaper') ? (ms.reaperBonus[tier] || 1) : 1;

  const extraTags = [];
  if (unlockSolo) {
    if (ms.id === 'ms_rg_witch' || ms.id === 'ms_nk_witch') extraTags.push('방무고정 삭제');
    else if (ms.id === 'ms_em_day' || ms.id === 'ms_ab_night') extraTags.push('지속+5초 상시');
    else extraTags.push('명황 없이 발동');
  }
  if (removePenalty) extraTags.push(ms.id === 'ms_ar_gimyeon' ? '기절 0.1초' : '페널티 삭제');
  if (aurel100) extraTags.push('시작 3차100%');
  if (ms.reaperBonus && currentRuneJob === 'reaper') extraTags.push(`강타×${reaperByeondeokMult}배`);
  if (ms.id === 'ms_rg_daegi') extraTags.push('옵션 2종 제곱 적용');

  return {
    mult, effPct: totalPct, basePct, addPct, valid: true, condOk, isCommon: false,
    unlockSolo, removePenalty, aurel100, reaperByeondeokMult, extraTags,
    label: `효율 +${formatKoreanNumber(totalPct)}% (×${formatKoreanNumber(Math.round(mult))}배)`
  };
}

function isMsActiveNow() {
  return Boolean(msEnabled && Object.keys(msOwnedMap || {}).length > 0);
}

// 특정 불멸 룬 1개에 장착 가능한 후보 마법석 리스트 (전용 1개 + 해당 부위 유효 공용들)
function getCandidateMagicStonesForRune(rune, msCtx) {
  if (!rune || rune.tier !== 'immortal' || !isMsActiveNow()) return [];
  const out = [];
  const ded = MS_BY_RUNE_ID.get(rune.id);
  if (ded && msOwnedMap[ded.id]) {
    const tier = msOwnedMap[ded.id];
    const info = getMagicStoneEffInfo(ded, tier, msCtx);
    if (info && info.valid) out.push({ ms: ded, tier, info });
  }
  MAGIC_STONE_DB.forEach(ms => {
    if (ms.kind !== 'common' || ms.part !== rune.part) return;
    const tier = msOwnedMap[ms.id];
    if (!tier) return;
    const info = getMagicStoneEffInfo(ms, tier, msCtx);
    if (info && info.valid && info.mult > 1) out.push({ ms, tier, info });
  });
  return out;
}

// 1슬롯 부위(반지/목걸이/엠블렘/심연장식)에서 특정 불멸 룬에 최적 마법석 1개 선택
function getBestSingleMsForRune(rune, msCtx, requireUnlockSolo = false) {
  const cands = getCandidateMagicStonesForRune(rune, msCtx);
  let best = null, bestMult = 1;
  for (const c of cands) {
    if (requireUnlockSolo && !c.info.unlockSolo) continue;
    const effMult = (rune && rune.id === 'imm_rg_daegi' && !c.info.isCommon)
      ? (((1 + 160 * c.info.mult) * (1 + 1000 * c.info.mult)) / 161161)
      : c.info.mult;
    if (effMult > bestMult) { bestMult = effMult; best = c; }
  }
  return best;
}

// ==================== 마법석 연동 10칸 동시 전역 최적화 엔진 ====================
function evaluateArmorComboWithMS(combo, allowGongmyeongPair, activeEmblemTier, neckJobPct, msCtx) {
  const validRunes = combo.filter(Boolean);
  if (!validRunes.length) return { mult: 1, msPicks: [null, null, null] };

  // 기본 3칸 유효성(중복/고정위치) 검사
  const nameSet = new Set();
  let kerberosCount = 0, topCnt = 0, midCnt = 0, botCnt = 0;
  for (const r of validRunes) {
    if (r.id === 'ete_ar_kerberos') kerberosCount++;
    else { if (nameSet.has(r.name)) return { mult: -1, msPicks: [null, null, null] }; nameSet.add(r.name); }
    let pos = r.slotPos === 'job_auto' ? (currentRuneJob === 'reaper' ? 'top' : (currentRuneJob === 'mage' ? 'mid' : 'bot')) : r.slotPos;
    if (pos === 'top') topCnt++; else if (pos === 'mid') midCnt++; else if (pos === 'bot') botCnt++;
  }
  if (topCnt > 1 || midCnt > 1 || botCnt > 1) return { mult: -1, msPicks: [null, null, null] };

  const slots = [combo[0] || null, combo[1] || null, combo[2] || null];
  const ids = new Set(validRunes.map(r => r.id));
  const ctx = getUserRuneSpecContext();

  // 각 슬롯별 후보 마법석 풀 생성 (null = 미장착 포함)
  const slotCands = slots.map(r => [null, ...getCandidateMagicStonesForRune(r, msCtx)]);

  // 천상의 빛 3세트 여부
  const isHeaven3 = ids.has('imm_ar_star') && ids.has('imm_ar_moon') && ids.has('imm_ar_sun');

  let bestScore = -1, bestPicks = [null, null, null];
  const usedIds = new Set();

  for (const c0 of slotCands[0]) {
    if (c0) usedIds.add(c0.ms.id);
    for (const c1 of slotCands[1]) {
      if (c1 && usedIds.has(c1.ms.id)) continue;
      if (c1) usedIds.add(c1.ms.id);
      for (const c2 of slotCands[2]) {
        if (c2 && usedIds.has(c2.ms.id)) continue;
        const picks = [c0, c1, c2];

        let totalMult = 1;
        if (isHeaven3) {
          // 천상의 빛 3세트 기본 배율 × 각 슬롯에 장착된 별/달/해(독립 곱연산) 및 공용 마법석(곱연산)
          const baseHeaven = evaluateArmorCombo(slots, allowGongmyeongPair, activeEmblemTier, neckJobPct);
          let msFactor = 1;
          picks.forEach(p => { if (p && p.info.mult > 1) msFactor *= p.info.mult; });
          totalMult = baseHeaven * msFactor;
        } else {
          // 개별 룬 효율 증가(전용) + 공용 곱연산 분리 적용
          const atkByTier = { ancient: 0, eternal: 0, immortal: 0 };
          let ancSpecialAtk = 0, jobSum = 0, dmgDealSum = 0, allDmgProd = 1, commonMsProd = 1;

          if (kerberosCount === 3) {
            totalMult = (activeEmblemTier === 'eternal') ? 105001 : 1000000001;
          } else {
            if (kerberosCount === 1) atkByTier.eternal += 15000;
            else if (kerberosCount === 2) atkByTier.eternal += 10000000;

            for (let i = 0; i < 3; i++) {
              const r = slots[i];
              if (!r || r.id === 'ete_ar_kerberos') continue;
              const p = picks[i];
              const isDed = Boolean(p && !p.info.isCommon && p.ms.runeId === r.id);
              const effM = isDed ? p.info.mult : 1;
              if (p && p.info.isCommon) commonMsProd *= p.info.mult;

              // 명황 무기 단독 발동 체크 (신화/고대 전용 마법석 장착 시 명황 룬 없이도 발동!)
              const effectiveSetIds = (isDed && p.info.unlockSolo && r.reqRune)
                ? new Set([...ids, r.reqRune]) : ids;

              // 기면증 고대(0.1초) 페널티 해제 예외 처리
              let effVal = 0;
              if (r.id === 'imm_ar_gimyeon' && isDed && p.info.removePenalty) {
                effVal = r.val;
              } else {
                effVal = getEffectiveRuneValue(r, effectiveSetIds);
              }
              if (effVal <= 0) continue;

              const scaledVal = effVal * effM;
              if (r.cat === 'atk') {
                atkByTier[r.tier] += scaledVal;
                if (r.pair && ids.has(r.pair)) {
                  if (r.id === 'ete_ar_gongmyeong' || r.id === 'ete_ar_gongjin') {
                    if (allowGongmyeongPair && r.pairBonus) atkByTier.eternal += r.pairBonus;
                  } else if (r.id === 'anc_ar_sangsaeng2' || r.id === 'anc_ar_sanggeuk2') {
                    if (r.pairBonus) ancSpecialAtk += r.pairBonus;
                  } else if (r.pairBonus) {
                    atkByTier[r.tier] += r.pairBonus;
                  }
                }
              } else if (r.cat === 'job') {
                jobSum += scaledVal;
              } else if (r.cat === 'dmg_deal') {
                let dv = scaledVal;
                if (r.id.includes('gyeokhwa') && !ownedRunes.has('ete_ab_jeoju') && !ownedRunes.has('imm_ab_jeoju2') && ctx.dragonStatus === 'none') dv = 0;
                dmgDealSum += dv;
              } else if (r.cat === 'all_dmg') {
                allDmgProd *= (1 + scaledVal / 100);
              }
            }

            const hasAncAmpEmblem = (!activeEmblemTier || activeEmblemTier === 'ancient');
            const effectiveAtkSum = activeEmblemTier === 'immortal'
              ? (atkByTier.immortal + atkByTier.eternal * 0.0005 + atkByTier.ancient * 0.00005)
              : (activeEmblemTier === 'eternal' ? (atkByTier.immortal + atkByTier.eternal + atkByTier.ancient * 0.01) : (atkByTier.immortal + atkByTier.eternal + atkByTier.ancient));
            const ancSpecialMult = ancSpecialAtk > 0
              ? (hasAncAmpEmblem ? ((1 + ancSpecialAtk / 100) * 10) : (activeEmblemTier === 'eternal' ? (1 + ancSpecialAtk / 1000) : 1))
              : 1;
            const eternalBonus = (ids.has('ete_ar_myeongwang') && atkByTier.immortal > 0) ? 1.5 : ((ids.has('ete_ar_myeongwang') && ids.has('imm_ar_myeonghwang')) ? 5.6 : 1);
            const effJobMult = neckJobPct > 0
              ? ((1 + (neckJobPct + jobSum) / 100) / (1 + neckJobPct / 100))
              : (1 + jobSum / 100);
            const costumeTieBreak = ids.has('imm_ar_yuhaeng') ? 0.9999 : 1.0;

            totalMult = (1 + effectiveAtkSum / 100) * ancSpecialMult * effJobMult * (1 + dmgDealSum / 100) * allDmgProd * eternalBonus * commonMsProd * costumeTieBreak;
          }
        }

        if (totalMult > bestScore) { bestScore = totalMult; bestPicks = picks; }
      }
      if (c1) usedIds.delete(c1.ms.id);
    }
    if (c0) usedIds.delete(c0.ms.id);
  }
  return { mult: Math.max(1, bestScore), msPicks: bestPicks };
}

function findBestArmor3WithMS(ownedArmor, allowGongmyeongPair, activeEmblemTier, neckJobPct, msCtx) {
  if (!ownedArmor.length) return { slots: [null, null, null], msSlots: [null, null, null], mult: 1 };
  let pool = ownedArmor;
  if (ownedArmor.length > 20) {
    const mustKeep = new Set(['imm_ar_star','imm_ar_moon','imm_ar_sun','imm_ar_myeonghwang','imm_ar_mh_scythe','imm_ar_mh_orb','imm_ar_mh_auth','ete_ar_gongmyeong','ete_ar_gongjin','ete_ar_myeongwang','ete_ar_kerberos','ete_ar_sangsaeng3','ete_ar_sanggeuk3','anc_ar_mem_top','anc_ar_mem_mid','anc_ar_mem_bot','anc_ar_sangsaeng2','anc_ar_sanggeuk2','imm_ar_yangnal','imm_ar_gyeokhwa','imm_ar_jeokeung']);
    const fullIds = new Set(ownedArmor.map(r => r.id));
    const topSet = new Set([
      ...ownedArmor.filter(r => r.cat === 'atk').sort((a, b) => getEffectiveRuneValue(b, fullIds) - getEffectiveRuneValue(a, fullIds)).slice(0, 6),
      ...ownedArmor.filter(r => r.cat === 'job').sort((a, b) => getEffectiveRuneValue(b, fullIds) - getEffectiveRuneValue(a, fullIds)).slice(0, 5),
      ...ownedArmor.filter(r => r.cat === 'dmg_deal' || r.cat === 'all_dmg')
    ]);
    // ★ 전용 마법석을 보유 중인 불멸 룬은 무조건 후보 풀에 유지!
    ownedArmor.forEach(r => {
      const ded = MS_BY_RUNE_ID.get(r.id);
      if (mustKeep.has(r.id) || (ded && msOwnedMap[ded.id])) topSet.add(r);
    });
    pool = Array.from(topSet);
  }

  let bestScore = -1, bestSlots = [null, null, null], bestMs = [null, null, null];
  const evalAndKeep = (rawCombo) => {
    const posCombo = assignArmorPositions(rawCombo);
    const ev = evaluateArmorComboWithMS(posCombo, allowGongmyeongPair, activeEmblemTier, neckJobPct, msCtx);
    if (ev.mult > bestScore) { bestScore = ev.mult; bestSlots = posCombo; bestMs = ev.msPicks; }
  };

  if (pool.length <= 3) {
    evalAndKeep(pool);
  } else {
    for (let i = 0; i < pool.length - 2; i++)
      for (let j = i + 1; j < pool.length - 1; j++)
        for (let k = j + 1; k < pool.length; k++)
          evalAndKeep([pool[i], pool[j], pool[k]]);
  }

  const ker = ownedArmor.find(r => r.id === 'ete_ar_kerberos');
  if (ker) {
    for (const third of pool) {
      if (third.id === 'ete_ar_kerberos') continue;
      evalAndKeep([
        { ...ker, name: '케르베로스 (1/2)', desc: '케르베로스 2세트 (영원룬공 +1,000만%)', cond: '케르베로스 2개 장착' },
        { ...ker, name: '케르베로스 (2/2)', desc: '케르베로스 2세트 (영원룬공 +1,000만%)', cond: '케르베로스 2개 장착' },
        third
      ]);
    }
    evalAndKeep([1, 2, 3].map(n => ({ ...ker, name: `케르베로스 (${n}/3)`, desc: '케르베로스 3세트 (총 1억 배)', cond: '상의·하의·신발' })));
  }

  return { slots: bestSlots, msSlots: bestMs, mult: Math.max(1, bestScore) };
}

function findBestRingAndNeckWithMS(ownedRings, ownedNecks, activeEmblemTier, msCtx) {
  const elisiaAwk = parseInt(document.getElementById('rune_elisia_awk')?.value ?? '-1', 10);
  const overdriveAwk = parseInt(document.getElementById('rune_overdrive_awk')?.value ?? '-1', 10);
  const hasSolaris9 = (document.getElementById('rune_cond_solaris9')?.value === '1');
  const isGrad = hasSolaris9 && (overdriveAwk >= 3 || overdriveAwk > elisiaAwk);

  const RUNE_AMP_IDS = new Set([
    'anc_rg_myeongjung','anc_rg_powi','anc_rg_junbi','anc_rg_somo',
    'ete_rg_somo','ete_rg_seongjwa','ete_rg_jeolje',
    'imm_rg_seongjwa','imm_rg_jeolje','imm_rg_mulyok',
    'anc_nk_apdo','anc_nk_geoin','anc_nk_soin',
    'ete_nk_apdo','ete_nk_geoin','ete_nk_soin','ete_nk_wolgwang','ete_nk_pokju','ete_nk_jiwon','ete_nk_wanryeok',
    'imm_nk_geoin','imm_nk_soin','imm_nk_wolgwang','imm_nk_wanryeok','imm_nk_tamyok'
  ]);

  let bestScore = -1, bestRing = null, bestNeck = null, bestRingMs = null, bestNeckMs = null;

  for (const r of (ownedRings.length ? ownedRings : [null])) {
    for (const n of (ownedNecks.length ? ownedNecks : [null])) {
      // ★ 마녀 반지 / 펜던트 신화·고대 마법석 보유 시 방무 고정 페널티 삭제 -> 단독 장착 허용!
      let rNeedSoloMs = false, nNeedSoloMs = false;
      if (r && r.pairReq && (!n || n.id !== r.pairReq)) {
        if (r.id === 'imm_rg_witch' && getBestSingleMsForRune(r, msCtx, true)) rNeedSoloMs = true;
        else continue;
      }
      if (n && n.pairReq && (!r || r.id !== n.pairReq)) {
        if (n.id === 'imm_nk_witch' && getBestSingleMsForRune(n, msCtx, true)) nNeedSoloMs = true;
        else continue;
      }

      const rMs = r ? getBestSingleMsForRune(r, msCtx, rNeedSoloMs) : null;
      const nMs = n ? getBestSingleMsForRune(n, msCtx, nNeedSoloMs) : null;

      let rMult = 1;
      if (r && (!r.elem || r.elem === currentRuneElem) && (!r.jobType || r.jobType === currentRuneJob)) {
        if (r.id === 'ete_rg_gwaseong') rMult = (elisiaAwk < 0 || isGrad) ? 1 : (6600690 * (1 + elisiaAwk * 0.2));
        else if (r.id === 'anc_rg_gwaseong') rMult = (elisiaAwk < 0 || isGrad) ? 1 : r.mult;
        else rMult = Math.max(1, getEffectiveRuneValue(r, new Set()));
      }
      let nMult = 1;
      if (n && (!n.elem || n.elem === currentRuneElem) && (!n.jobType || n.jobType === currentRuneJob)) {
        if (n.pairWithRing) nMult = (r && r.id === n.pairWithRing) ? n.pairMult : 1;
        else nMult = Math.max(1, getEffectiveRuneValue(n, new Set()));
      }

      const rFinal = rMult * (rMs ? rMs.info.mult : 1);
      const nFinal = nMult * (nMs ? nMs.info.mult : 1);
      let pairScore;
      if (r && r.id === 'imm_rg_daegi') {
        // 대기만성: 룬공증(16,000%×b) × 모든피해량(100,000%×b) -> 전용 마법석 효율 제곱 증폭!
        const rDedB = (rMs && !rMs.info.isCommon) ? rMs.info.mult : 1;
        const rComB = (rMs && rMs.info.isCommon) ? rMs.info.mult : 1;
        const nDedB = (nMs && !nMs.info.isCommon) ? nMs.info.mult : 1;
        const nComB = (nMs && nMs.info.isCommon) ? nMs.info.mult : 1;
        const daegiAmpPct = 16000 * rDedB;
        const daegiAllMult = 1 + (100000 * rDedB) / 100;
        if (n && RUNE_AMP_IDS.has(n.id)) {
          // 목걸이가 룬공증 계열이면 룬공증 항만 합연산, 모든피해량 항은 독립 곱연산
          const neckAmpPct = Math.max(0, nMult - 1) * 100 * nDedB;
          pairScore = (1 + (daegiAmpPct + neckAmpPct) / 100) * daegiAllMult * rComB * nComB;
        } else {
          pairScore = ((1 + daegiAmpPct / 100) * daegiAllMult * rComB) * nFinal;
        }
      } else {
        const sameRuneAmp = Boolean(r && n && RUNE_AMP_IDS.has(r.id) && RUNE_AMP_IDS.has(n.id));
        pairScore = sameRuneAmp
          ? ((rMult * (rMs && !rMs.info.isCommon ? rMs.info.mult : 1) + nMult * (nMs && !nMs.info.isCommon ? nMs.info.mult : 1) - 1) * (rMs && rMs.info.isCommon ? rMs.info.mult : 1) * (nMs && nMs.info.isCommon ? nMs.info.mult : 1))
          : (rFinal * nFinal);
      }

      if (pairScore > bestScore) {
        bestScore = pairScore;
        bestRing = r ? { ...r } : null;
        bestNeck = n ? { ...n } : null;
        bestRingMs = rMs;
        bestNeckMs = nMs;
      }
    }
  }
  return { ring: bestRing, neck: bestNeck, ringMs: bestRingMs, neckMs: bestNeckMs, mult: Math.max(1, Math.round(bestScore)) };
}

function findBestEmblemAndAbyssWithMS(ownedEmblems, ownedAbyss, activeWeaponSlots, msCtx) {
  const hasBleed = (document.getElementById('rune_cond_bleed')?.value === '1');
  const ancientAbyssCnt = parseInt(document.getElementById('rune_ancient_abyss_cnt')?.value ?? '0', 10);
  const isUsingTotem = activeWeaponSlots.some(w => w && w.id === 'imm_wp_totem');

  let bestScore = -1, bestEmblem = null, bestAbyss = null, bestEmMs = null, bestAbMs = null;

  for (const e of (ownedEmblems.length ? ownedEmblems : [null])) {
    for (const a of (ownedAbyss.length ? ownedAbyss : [null])) {
      const eMs = e ? getBestSingleMsForRune(e, msCtx, false) : null;
      const aMs = a ? getBestSingleMsForRune(a, msCtx, false) : null;

      let eMult = 1;
      if (e && (!e.jobType || e.jobType === currentRuneJob)) {
        if (e.pairWithAbyss && a && a.id === e.pairWithAbyss) eMult = e.pairMult;
        else if (e.id === 'imm_em_day') {
          // 낮 신화/고대 마법석 보유 시 지속+5초 상시 유지 -> 토테미즘과 함께 단독 사용 가능!
          const dayPermSolo = Boolean(eMs && eMs.info.unlockSolo);
          eMult = (!dayPermSolo && isUsingTotem) ? 1 : (e.soloMult || 2500001);
        } else eMult = Math.max(1, getEffectiveRuneValue(e, new Set()));
      }
      let aMult = 1;
      if (a) {
        if (a.pairWithEmblem && e && e.id === a.pairWithEmblem) aMult = a.pairMult;
        else if (a.id === 'imm_ab_night') {
          const nightPermSolo = Boolean(aMs && aMs.info.unlockSolo);
          aMult = (!nightPermSolo && isUsingTotem) ? 1 : (a.mult || 500001);
        }
        else if (a.id === 'imm_ab_jeoju2') aMult = hasBleed ? a.mult : a.noBleedMult;
        else if (a.id === 'imm_ab_simyeondolpa') aMult = ancientAbyssCnt > 0 ? (1 + ancientAbyssCnt * 300000) : 1;
        else aMult = Math.max(1, getEffectiveRuneValue(a, new Set()));
      }

      const sc = (eMult * (eMs ? eMs.info.mult : 1)) * (aMult * (aMs ? aMs.info.mult : 1));
      if (sc > bestScore) {
        bestScore = sc;
        bestEmblem = e ? { ...e } : null;
        bestAbyss = a ? { ...a } : null;
        bestEmMs = eMs;
        bestAbMs = aMs;
      }
    }
  }
  return { emblem: bestEmblem, abyss: bestAbyss, emblemMs: bestEmMs, abyssMs: bestAbMs, mult: Math.max(1, Math.round(bestScore)) };
}

function evaluateWeaponComboWithMS(combo, allowDup, msCtx) {
  const valid = combo.filter(Boolean);
  if (!valid.length) return { mult: 1, msPicks: [null, null, null] };
  if (!allowDup) {
    const names = new Set();
    for (const w of valid) { if (names.has(w.name)) return { mult: -1, msPicks: [null, null, null] }; names.add(w.name); }
  }
  const slots = [combo[0] || null, combo[1] || null, combo[2] || null];

  const slotCands = slots.map(w => [null, ...getCandidateMagicStonesForRune(w, msCtx)]);

  let bestScore = -1, bestPicks = [null, null, null];
  const usedIds = new Set();

  for (const c0 of slotCands[0]) {
    if (c0) usedIds.add(c0.ms.id);
    for (const c1 of slotCands[1]) {
      if (c1 && usedIds.has(c1.ms.id)) continue;
      if (c1) usedIds.add(c1.ms.id);
      for (const c2 of slotCands[2]) {
        if (c2 && usedIds.has(c2.ms.id)) continue;
        const picks = [c0, c1, c2];
        let atkSum = 0, dmgProd = 1, commonProd = 1;

        for (let i = 0; i < 3; i++) {
          const w = slots[i];
          if (!w) continue;
          const p = picks[i];
          const isDed = Boolean(p && !p.info.isCommon && p.ms.runeId === w.id);
          const effM = isDed ? p.info.mult : 1;
          if (p && p.info.isCommon) commonProd *= p.info.mult;

          let eff = (w.id === 'imm_wp_sunpung' && isDed && p.info.removePenalty)
            ? w.val
            : getEffectiveRuneValue(w, new Set());
          if (eff <= 0) continue;

          if (w.wCat === 'dmg') {
            dmgProd *= (1 + (eff * effM) / 100);
          } else {
            atkSum += eff * effM;
            // 사신 변덕(불멸/영원) 강타 기댓값 보너스 (고대 변덕 = 항상 100배!)
            if (currentRuneJob === 'reaper') {
              if (w.id === 'imm_wp_byeondeok') {
                dmgProd *= (isDed ? (p.info.reaperByeondeokMult || 2.5) : 2.5);
              } else if (w.reaperExtra) {
                dmgProd *= w.reaperExtra;
              }
            }
          }
        }
        const total = (1 + atkSum / 100) * dmgProd * commonProd;
        if (total > bestScore) { bestScore = total; bestPicks = picks; }
      }
      if (c1) usedIds.delete(c1.ms.id);
    }
    if (c0) usedIds.delete(c0.ms.id);
  }
  return { mult: Math.max(1, bestScore), msPicks: bestPicks };
}

function findBestWeapon3WithMS(ownedWeapons, unlockedFlags, msCtx) {
  const openIndices = [];
  unlockedFlags.forEach((isOpen, idx) => { if (isOpen) openIndices.push(idx); });
  const kMax = openIndices.length;
  if (kMax === 0 || !ownedWeapons.length) return { slots: [null, null, null], msSlots: [null, null, null], mult: 1, unlockedFlags };

  const bestByName = new Map();
  ownedWeapons.forEach(w => {
    const ded = MS_BY_RUNE_ID.get(w.id);
    const dedMult = (ded && msOwnedMap[ded.id]) ? (getMagicStoneEffInfo(ded, msOwnedMap[ded.id], msCtx)?.mult || 1) : 1;
    const sc = getEffectiveRuneValue(w, new Set()) * dedMult * (w.wCat === 'dmg' ? 1000 : 1);
    if (!bestByName.has(w.name) || sc > bestByName.get(w.name).sc) bestByName.set(w.name, { rune: w, sc });
  });
  const uniqueWeaps = Array.from(bestByName.values()).map(x => x.rune);
  const source = uniqueWeaps.length >= kMax ? uniqueWeaps : ownedWeapons;
  const allowDup = uniqueWeaps.length < kMax;

  let pool = source;
  if (source.length > 14) {
    const topSet = new Set([
      ...source.filter(w => w.wCat === 'dmg'),
      ...source.filter(w => w.wCat !== 'dmg').sort((a, b) => getEffectiveRuneValue(b, new Set()) - getEffectiveRuneValue(a, new Set())).slice(0, 6)
    ]);
    source.forEach(w => { const ded = MS_BY_RUNE_ID.get(w.id); if (ded && msOwnedMap[ded.id]) topSet.add(w); });
    pool = Array.from(topSet);
  }

  let bestScore = -1, bestPicked = [], bestMsPicked = [];
  const pickCount = Math.min(kMax, pool.length);
  const tryPick = (arr) => {
    const ev = evaluateWeaponComboWithMS(arr, allowDup, msCtx);
    if (ev.mult > bestScore) { bestScore = ev.mult; bestPicked = arr; bestMsPicked = ev.msPicks; }
  };

  if (pickCount === 1) {
    for (let i = 0; i < pool.length; i++) tryPick([pool[i]]);
  } else if (pickCount === 2) {
    for (let i = 0; i < pool.length - 1; i++)
      for (let j = i + 1; j < pool.length; j++) tryPick([pool[i], pool[j]]);
  } else {
    for (let i = 0; i < pool.length - 2; i++)
      for (let j = i + 1; j < pool.length - 1; j++)
        for (let k = j + 1; k < pool.length; k++) tryPick([pool[i], pool[j], pool[k]]);
  }

  const resultSlots = [null, null, null], resultMs = [null, null, null];
  openIndices.forEach((slotIdx, i) => {
    resultSlots[slotIdx] = bestPicked[i] || null;
    resultMs[slotIdx] = bestMsPicked[i] || null;
  });
  return { slots: resultSlots, msSlots: resultMs, mult: Math.max(1, bestScore), unlockedFlags };
}

// ==================== 기존 calculateBestRuneLoadout 래핑 (마법석 ON/OFF 100% 호환) ====================
const _origCalculateBestRuneLoadout = (typeof window.calculateBestRuneLoadout === 'function') ? window.calculateBestRuneLoadout : null;

function getMsStatDisplayText(msPick) {
  const m = msPick.info.mult;
  const multStr = m < 10
    ? m.toFixed(1)
    : (m < 10000 ? Math.round(m).toLocaleString() : formatKoreanNumber(Math.round(m)));
  if (msPick.info.isCommon) {
    if (msPick.ms.elem) return `속성피해 ×${multStr}배`;
    if (msPick.ms.jobType === 'reaper') return `강타피해 ×${multStr}배`;
    if (msPick.ms.jobType === 'mage') return `스킬피해 ×${multStr}배`;
    if (msPick.ms.jobType === 'lord') return `영웅피해 ×${multStr}배`;
    return `곱연산 ×${multStr}배`;
  }
  if (msPick.ms.isHeavenSet) {
    const k = msPick.ms.id.endsWith('star') ? '별' : (msPick.ms.id.endsWith('moon') ? '달' : '해');
    return `${k} 공격력 ×${multStr}배`;
  }
  return `룬 효율 ×${multStr}배`;
}

function renderMsLinkRightBoxHtml(msPick) {
  if (!msPick) return '';
  const tm = MS_TIER_META[msPick.tier] || MS_TIER_META.unique;
  const statTxt = getMsStatDisplayText(msPick);
  const tag = (msPick.info.extraTags && msPick.info.extraTags.length)
    ? `<span class="ms-extra-tag">${msPick.info.extraTags[0]}</span>`
    : '';
  return `<div class="rune-ms-right-box mst-${msPick.tier}">
    <div class="rune-ms-box-head">
      <span class="rune-ms-kind-tag is-ms">◆ 마법석</span>
      <span class="rune-ms-grade-pill mst-${msPick.tier}">${tm.kr}</span>
    </div>
    <div class="rune-ms-box-body">
      <div class="rune-ms-right-name">${msPick.ms.name}</div>
      <div class="rune-ms-stat-pill">${statTxt}</div>
      ${tag}
    </div>
  </div>`;
}

window.calculateBestRuneLoadout = function () {
  
  ensureRuneMagicStoneUI();
  updateMsSummaryCardUI();

  if (!isMsActiveNow()) {
    window._cachedRuneSpecCtx = null;
    window._cachedRuneSpecCtx = getUserRuneSpecContext();
    try {
      if (_origCalculateBestRuneLoadout) _origCalculateBestRuneLoadout();
    } finally {
      window._cachedRuneSpecCtx = null;
    }
    return;
  }

  syncRuneCondUI();
  window._cachedRuneSpecCtx = null;
  window._cachedRuneSpecCtx = getUserRuneSpecContext();
  try {
  const msCtx = getResolvedMsCondContext();
  const ownedList = RUNE_DB.filter(r => ownedRunes.has(r.id));
  const ownedArmor   = ownedList.filter(r => r.part === 'armor');
  const ownedRings   = ownedList.filter(r => r.part === 'ring');
  const ownedNecks   = ownedList.filter(r => r.part === 'neck');
  const ownedEmblems = ownedList.filter(r => r.part === 'emblem');
  const ownedAbyss   = ownedList.filter(r => r.part === 'abyss');
  const ownedWeapons = ownedList.filter(r => r.part === 'weapon');

  const ctxRune = getUserRuneSpecContext();
  const weapUnlockFlags = [ctxRune.refScytheLv >= 0, ctxRune.refOrbLv >= 0, ctxRune.refAccLv >= 0];

  let finalWeap  = findBestWeapon3WithMS(ownedWeapons, weapUnlockFlags, msCtx);
  let finalEmbAb = findBestEmblemAndAbyssWithMS(ownedEmblems, ownedAbyss, finalWeap.slots, msCtx);
  let finalAcc   = findBestRingAndNeckWithMS(ownedRings, ownedNecks, finalEmbAb.emblem?.tier || null, msCtx);
  const other7AllEternal = [finalAcc.ring, finalAcc.neck, finalEmbAb.emblem, finalEmbAb.abyss, ...finalWeap.slots].every(s => s && s.tier === 'eternal');
  const embTargetTier = getEmblemAmpTargetTier(finalEmbAb.emblem);
  const neckJobPct = getNeckJobDmgPct(finalAcc.neck);
  let finalArmor = findBestArmor3WithMS(ownedArmor, other7AllEternal, embTargetTier, neckJobPct, msCtx);

  let combinedLog10 = Math.log10(Math.max(1, finalArmor.mult))
    + Math.log10(Math.max(1, finalAcc.mult))
    + Math.log10(Math.max(1, finalEmbAb.mult))
    + Math.log10(Math.max(1, finalWeap.mult));

  // 직업피해 목걸이(적응 합연산) vs 타 목걸이 비교
  if (neckJobPct > 0) {
    const nonJobNecks = ownedNecks.filter(n => getNeckJobDmgPct(n) === 0);
    if (nonJobNecks.length > 0) {
      const altAcc = findBestRingAndNeckWithMS(ownedRings, nonJobNecks, finalEmbAb.emblem?.tier || null, msCtx);
      const altOther7 = [altAcc.ring, altAcc.neck, finalEmbAb.emblem, finalEmbAb.abyss, ...finalWeap.slots].every(s => s && s.tier === 'eternal');
      const altArmor = findBestArmor3WithMS(ownedArmor, altOther7, embTargetTier, 0, msCtx);
      const altLog10 = Math.log10(Math.max(1, altArmor.mult)) + Math.log10(Math.max(1, altAcc.mult)) + Math.log10(Math.max(1, finalEmbAb.mult)) + Math.log10(Math.max(1, finalWeap.mult));
      if (altLog10 > combinedLog10) { finalAcc = altAcc; finalArmor = altArmor; combinedLog10 = altLog10; }
    }
  }

  // 기존 슬롯 위치 유지 안정화 (룬 + 마법석 페어 동반 이동)
  const prevRuneMap = HELPER_DIFF_STATE.rune.prev;
  if (prevRuneMap) {
    const arIds = ['slot_armor_top', 'slot_armor_mid', 'slot_armor_bot'];
    const isFixedAr = r => r && (r.slotPos === 'top' || r.slotPos === 'mid' || r.slotPos === 'bot' || r.slotPos === 'job_auto');
    const getFixedArIdx = r => r.slotPos === 'top' ? 0 : (r.slotPos === 'mid' ? 1 : (r.slotPos === 'bot' ? 2 : (currentRuneJob === 'reaper' ? 0 : (currentRuneJob === 'mage' ? 1 : 2))));
    const nextAr = [null, null, null], nextArMs = [null, null, null], freePairs = [];
    finalArmor.slots.forEach((r, idx) => {
      if (!r) return;
      const pair = { r, ms: finalArmor.msSlots[idx] || null };
      if (isFixedAr(r)) { const fi = getFixedArIdx(r); nextAr[fi] = pair.r; nextArMs[fi] = pair.ms; }
      else freePairs.push(pair);
    });
    const remPairs = [];
    freePairs.forEach(pair => {
      const mIdx = arIds.findIndex((sid, idx) => !nextAr[idx] && prevRuneMap[sid] && prevRuneMap[sid].tier === pair.r.tier && prevRuneMap[sid].name === pair.r.name);
      if (mIdx !== -1) { nextAr[mIdx] = pair.r; nextArMs[mIdx] = pair.ms; } else remPairs.push(pair);
    });
    for (let i = 0; i < 3; i++) if (!nextAr[i] && remPairs.length) { const p = remPairs.shift(); nextAr[i] = p.r; nextArMs[i] = p.ms; }
    finalArmor.slots = nextAr; finalArmor.msSlots = nextArMs;

    const wpIds = ['slot_weap_1', 'slot_weap_2', 'slot_weap_3'];
    const nextWp = [null, null, null], nextWpMs = [null, null, null], remWp = [];
    finalWeap.slots.forEach((r, idx) => {
      if (!r) return;
      const pair = { r, ms: finalWeap.msSlots[idx] || null };
      const mIdx = wpIds.findIndex((sid, wi) => weapUnlockFlags[wi] && !nextWp[wi] && prevRuneMap[sid] && prevRuneMap[sid].tier === r.tier && prevRuneMap[sid].name === r.name);
      if (mIdx !== -1) { nextWp[mIdx] = pair.r; nextWpMs[mIdx] = pair.ms; } else remWp.push(pair);
    });
    for (let i = 0; i < 3; i++) if (weapUnlockFlags[i] && !nextWp[i] && remWp.length) { const p = remWp.shift(); nextWp[i] = p.r; nextWpMs[i] = p.ms; }
    finalWeap.slots = nextWp; finalWeap.msSlots = nextWpMs;
  }

  // 변경 알림 diff 체크
  const curRuneSnap = {
    slot_armor_top: { label:'상의',     r: finalArmor.slots[0], ms: finalArmor.msSlots[0] },
    slot_armor_mid: { label:'하의',     r: finalArmor.slots[1], ms: finalArmor.msSlots[1] },
    slot_armor_bot: { label:'신발',     r: finalArmor.slots[2], ms: finalArmor.msSlots[2] },
    slot_abyss:     { label:'심연장식', r: finalEmbAb.abyss,    ms: finalEmbAb.abyssMs },
    slot_ring:      { label:'반지',     r: finalAcc.ring,       ms: finalAcc.ringMs },
    slot_neck:      { label:'목걸이',   r: finalAcc.neck,       ms: finalAcc.neckMs },
    slot_emblem:    { label:'엠블렘',   r: finalEmbAb.emblem,   ms: finalEmbAb.emblemMs },
    slot_weap_1:    { label:'무기1',    r: finalWeap.slots[0],  ms: finalWeap.msSlots[0] },
    slot_weap_2:    { label:'무기2',    r: finalWeap.slots[1],  ms: finalWeap.msSlots[1] },
    slot_weap_3:    { label:'무기3',    r: finalWeap.slots[2],  ms: finalWeap.msSlots[2] }
  };
  const fmtKey = (r, ms) => `${r ? `${r.tier}_${r.name}` : ''}|${ms ? `${ms.tier}_${ms.ms.id}` : ''}`;
  const fmtLbl = (r, ms) => r ? `[${getRuneTierKr(r.tier)}] ${r.name}${ms ? ` + ${ms.ms.name}(${MS_TIER_META[ms.tier].short})` : ''}` : '';
  if (!isRestoringState && HELPER_DIFF_STATE.rune.prev) {
    const nextDiffs = {};
    Object.entries(curRuneSnap).forEach(([sid, info]) => {
      const old = HELPER_DIFF_STATE.rune.prev[sid];
      const oldKey = old ? `${old.tier}_${old.name}|${old.msKey || ''}` : '|';
      const newKey = fmtKey(info.r, info.ms);
      if (oldKey !== newKey) {
        nextDiffs[sid] = {
          slotLabel: info.label,
          oldName: old ? `[${getRuneTierKr(old.tier)}] ${old.name}${old.msLbl ? ' + ' + old.msLbl : ''}` : '',
          newName: fmtLbl(info.r, info.ms) || '미장착'
        };
      }
    });
    if (HELPER_BENCHMARK.rune.active || Object.keys(nextDiffs).length > 0) HELPER_DIFF_STATE.rune.diffs = nextDiffs;
  }
  const nextRunePrev = {};
  Object.entries(curRuneSnap).forEach(([sid, info]) => {
    nextRunePrev[sid] = info.r
      ? { tier: info.r.tier, name: info.r.name, msKey: info.ms ? `${info.ms.tier}_${info.ms.ms.id}` : '', msLbl: info.ms ? `${info.ms.ms.name}(${MS_TIER_META[info.ms.tier].short})` : '' }
      : null;
  });
  if (!HELPER_BENCHMARK.rune.active) HELPER_DIFF_STATE.rune.prev = nextRunePrev;
  persistPinnedLayout('rune', nextRunePrev);
  renderHelperBenchmarkBar('rune', 'rune_diff_summary_bar', combinedLog10, nextRunePrev);
  renderHelperDiffBanner('rune_diff_summary_bar', 'rune', HELPER_DIFF_STATE.rune.diffs);

  // 슬롯 10칸 렌더링 (마법석 장착 시 [룬 카드] + [마법석 카드] 대칭 링크형, 미장착 시 기존 UI 유지)
  const renderWithMs = (slotId, partLbl, rObj, msPick, locked = false, lockReason = '') => {
    renderSlotBlock(slotId, partLbl, rObj, locked, lockReason);
    const el = document.getElementById(slotId);
    if (!el) return;
    el.classList.remove('has-ms-link');
    if (!locked && rObj && msPick) {
      const partSpan = el.querySelector('.rune-slot-part-tag > span:first-child');
      const nameEl   = el.querySelector('.rune-slot-name');
      const statEl   = el.querySelector('.rune-slot-stat');
      const diffEl   = el.querySelector('.slot-diff-pill');

      el.classList.remove('tier-ancient', 'tier-eternal', 'tier-immortal');
      el.classList.add('has-ms-link');
      el.innerHTML = `
        <div class="rune-ms-outer-head">
          <span class="rune-ms-outer-part">${partSpan ? partSpan.innerHTML : partLbl}</span>
          <span class="rune-ms-link-status">룬 · 마법석 연동</span>
        </div>
        <div class="rune-ms-link-row">
          <div class="rune-ms-left-box tier-${rObj.tier}">
            <div class="rune-ms-box-head">
              <span class="rune-ms-kind-tag is-rune">룬</span>
              <span class="rune-ms-grade-pill rt-${rObj.tier}">${getRuneTierKr(rObj.tier)}</span>
            </div>
            <div class="rune-ms-box-body">
              ${nameEl ? nameEl.outerHTML : `<div class="rune-slot-name">${rObj.name}</div>`}
              ${statEl ? statEl.outerHTML : ''}
              ${rObj.id === 'imm_ar_yuhaeng' ? `<div style="font-size:9px; color:#fda4af; font-weight:800; line-height:1.25;">심연의 기사 머리 미착용 시 미적용</div>` : ''}
            </div>
          </div>
          <div class="rune-ms-link-mid" aria-hidden="true">
            <div class="rune-ms-plus-badge">+</div>
          </div>
          ${renderMsLinkRightBoxHtml(msPick)}
        </div>
        ${diffEl ? diffEl.outerHTML : ''}`;
    }
  };
  renderWithMs('slot_armor_top', '🧥 방어구 (상의)', finalArmor.slots[0], finalArmor.msSlots[0]);
  renderWithMs('slot_armor_mid', '👖 방어구 (하의)', finalArmor.slots[1], finalArmor.msSlots[1]);
  renderWithMs('slot_armor_bot', '🥾 방어구 (신발)', finalArmor.slots[2], finalArmor.msSlots[2]);
  renderWithMs('slot_abyss',     '🔯 심연장식',       finalEmbAb.abyss,    finalEmbAb.abyssMs);
  renderWithMs('slot_ring',      '💍 반지',           finalAcc.ring,       finalAcc.ringMs);
  renderWithMs('slot_neck',      '📿 목걸이',         finalAcc.neck,       finalAcc.neckMs);
  renderWithMs('slot_emblem',    '🛡️ 엠블렘',         finalEmbAb.emblem,   finalEmbAb.emblemMs);
  renderWithMs('slot_weap_1',    '🪓 무기 1슬롯 (대낫)', finalWeap.slots[0], finalWeap.msSlots[0], !weapUnlockFlags[0], '영원 대낫 제작 시 해금');
  renderWithMs('slot_weap_2',    '🪓 무기 2슬롯 (오브)', finalWeap.slots[1], finalWeap.msSlots[1], !weapUnlockFlags[1], '영원 오브 제작 시 해금');
  renderWithMs('slot_weap_3',    '🪓 무기 3슬롯 (장식)', finalWeap.slots[2], finalWeap.msSlots[2], !weapUnlockFlags[2], '영원 장식 제작 시 해금');

  // 배율 대시보드
  const grandEl = document.getElementById('rune_grand_total_mult');
  if (grandEl) {
    grandEl.innerText = combinedLog10 === 0 ? '1배 (보유 룬을 선택하세요)'
      : (combinedLog10 < 32 ? formatKoreanNumber(Math.pow(10, combinedLog10)) + '배' : `약 ${Math.pow(10, combinedLog10 - Math.floor(combinedLog10)).toFixed(2)} × 10^${Math.floor(combinedLog10)}배`);
  }
  const breakEl = document.getElementById('rune_mult_breakdown');
  if (breakEl) {
    const fmtM = m => m >= 1e16 ? formatLog10ShortMult(Math.log10(m)) : `${formatKoreanNumber(Math.round(m))}배`;
    breakEl.innerHTML = `
      <div class="rune-mult-row"><span>🧥 방어구 3칸 종합 배율 (마법석 포함)</span><strong>${fmtM(finalArmor.mult)}</strong></div>
      <div class="rune-mult-row"><span>💍 반지 + 📿 목걸이 종합 배율 (마법석 포함)</span><strong>${fmtM(finalAcc.mult)}</strong></div>
      <div class="rune-mult-row"><span>🛡️ 엠블렘 + 🔯 심연장식 종합 배율 (마법석 포함)</span><strong>${fmtM(finalEmbAb.mult)}</strong></div>
      <div class="rune-mult-row"><span>🪓 무기 3칸 종합 배율 (마법석 포함)</span><strong>${fmtM(finalWeap.mult)}</strong></div>`;
  }

  // 상세 리포트
  const reportEl = document.getElementById('rune_detail_report_list');
  if (reportEl) {
    const allSlots = [
      { label:'방어구 · 상의', rune:finalArmor.slots[0], ms:finalArmor.msSlots[0], pool:ownedArmor },
      { label:'방어구 · 하의', rune:finalArmor.slots[1], ms:finalArmor.msSlots[1], pool:ownedArmor },
      { label:'방어구 · 신발', rune:finalArmor.slots[2], ms:finalArmor.msSlots[2], pool:ownedArmor },
      { label:'반지',          rune:finalAcc.ring,       ms:finalAcc.ringMs,       pool:ownedRings },
      { label:'목걸이',        rune:finalAcc.neck,       ms:finalAcc.neckMs,       pool:ownedNecks },
      { label:'엠블렘',        rune:finalEmbAb.emblem,   ms:finalEmbAb.emblemMs,   pool:ownedEmblems },
      { label:'심연장식',      rune:finalEmbAb.abyss,    ms:finalEmbAb.abyssMs,    pool:ownedAbyss },
      { label:'무기 1슬롯',    rune:finalWeap.slots[0],  ms:finalWeap.msSlots[0],  pool:ownedWeapons },
      { label:'무기 2슬롯',    rune:finalWeap.slots[1],  ms:finalWeap.msSlots[1],  pool:ownedWeapons },
      { label:'무기 3슬롯',    rune:finalWeap.slots[2],  ms:finalWeap.msSlots[2],  pool:ownedWeapons }
    ];
    const eqIds = new Set(allSlots.filter(s => s.rune).map(s => s.rune.id));
    reportEl.innerHTML = allSlots.filter(s => s.rune).map(it => {
      const same = findSameMultiplierRunes(it.rune, it.pool, eqIds);
      let msLine = '';
      if (it.ms) {
        const tm = MS_TIER_META[it.ms.tier];
        const condWarn = (!it.ms.info.isCommon && !it.ms.info.condOk) ? ` <span style="color:#f59e0b;">(추가 조건 미달 · 기본 효율만 적용)</span>` : '';
        const tags = (it.ms.info.extraTags && it.ms.info.extraTags.length) ? ` · <strong style="color:#6ee7b7;">${it.ms.info.extraTags.join(' / ')}</strong>` : '';
        msLine = `<div style="margin-top:5px; padding:5px 9px; border-radius:7px; background:rgba(14,165,233,0.12); border:1px solid rgba(56,189,248,0.38); font-size:12px; color:#e0f2fe;">
          추천 마법석: <span class="grade-badge ${tm.cls}" style="font-size:10px; padding:1px 5px;">${tm.kr}</span> <strong>${it.ms.ms.name}</strong> — <strong style="color:#fde047;">${it.ms.info.label}</strong>${tags}${condWarn}
        </div>`;
      } else if (it.rune.tier !== 'immortal') {
        msLine = `<div style="margin-top:4px; font-size:11px; color:#64748b;">마법석 미장착 (고대·영원 룬에는 장착 불가 — 불멸 룬 전용)</div>`;
      }
      return `<div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:12px 16px; line-height:1.55;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:4px;">
          <div style="display:flex; align-items:center; gap:6px;"><span style="font-size:12px; background:#1e293b; color:#cbd5e1; padding:2px 8px; border-radius:6px; font-weight:700;">${it.label}</span><span class="grade-badge ${getRuneTierBadgeClass(it.rune.tier)}">${getRuneTierKr(it.rune.tier)}</span><strong style="font-size:15px; color:#ffffff;">${it.rune.name}</strong></div>
          <span style="font-size:12.5px; color:#cbd5e1;">발동 조건: <strong style="color:#f8fafc;">${it.rune.cond}</strong></span>
        </div>
        <div style="font-size:13.5px; color:#94a3b8;">효과: <span style="color:#e2e8f0;">${it.rune.desc}</span></div>
        ${msLine}
        ${same.length ? `<div style="margin-top:6px;"><span class="same-rune-badge">똑같은 룬 (대체 가능): <strong>${same.join(', ')}</strong></span></div>` : ''}
      </div>`;
    }).join('') || `<div style="text-align:center; padding:24px; color:#94a3b8; background:#0f172a; border-radius:10px; border:1px dashed #334155;">위 목록에서 보유 중인 룬을 클릭해 주세요.</div>`;
  }

  // 진단실 비교용은 마법석 제외 순수 10칸 룬 배율로 계산 (세팅 저장 후 유령 알림 방지)
  let diagRuneOnlyLog10 = combinedLog10;
  const _prevMsEnabled = msEnabled;
  try {
    msEnabled = false;
    const baseArmorM = evaluateArmorCombo(finalArmor.slots, other7AllEternal, embTargetTier, neckJobPct);
    const baseAccM   = findBestRingAndNeckWithMS(finalAcc.ring ? [finalAcc.ring] : [], finalAcc.neck ? [finalAcc.neck] : [], finalEmbAb.emblem?.tier || null, msCtx).mult;
    const baseEmbM   = findBestEmblemAndAbyssWithMS(finalEmbAb.emblem ? [finalEmbAb.emblem] : [], finalEmbAb.abyss ? [finalEmbAb.abyss] : [], finalWeap.slots, msCtx).mult;
    const baseWeapM  = evaluateWeaponComboWithMS(finalWeap.slots, true, msCtx).mult;
    diagRuneOnlyLog10 = Math.log10(Math.max(1, baseArmorM))
      + Math.log10(Math.max(1, baseAccM))
      + Math.log10(Math.max(1, baseEmbM))
      + Math.log10(Math.max(1, baseWeapM));
  } finally {
    msEnabled = _prevMsEnabled;
  }

  const packMsPick = p => p ? { id: p.ms.id, tier: p.tier } : null;
  const msSlotsOut = {
    armor_top: packMsPick(finalArmor.msSlots[0]),
    armor_mid: packMsPick(finalArmor.msSlots[1]),
    armor_bot: packMsPick(finalArmor.msSlots[2]),
    abyss:     packMsPick(finalEmbAb.abyssMs),
    ring:      packMsPick(finalAcc.ringMs),
    neck:      packMsPick(finalAcc.neckMs),
    emblem:    packMsPick(finalEmbAb.emblemMs),
    weap_1:    packMsPick(finalWeap.msSlots[0]),
    weap_2:    packMsPick(finalWeap.msSlots[1]),
    weap_3:    packMsPick(finalWeap.msSlots[2])
  };

  window._latestBestRuneEval = {
    log10: diagRuneOnlyLog10,
    combinedLog10: combinedLog10,
    hasMs: isMsActiveNow() && Object.values(msSlotsOut).some(Boolean),
    msSlots: msSlotsOut,
    slots: {
      armor_top: finalArmor.slots[0]?.id || null,
      armor_mid: finalArmor.slots[1]?.id || null,
      armor_bot: finalArmor.slots[2]?.id || null,
      abyss:     finalEmbAb.abyss?.id || null,
      ring:      finalAcc.ring?.id || null,
      neck:      finalAcc.neck?.id || null,
      emblem:    finalEmbAb.emblem?.id || null,
      weap_1:    finalWeap.slots[0]?.id || null,
      weap_2:    finalWeap.slots[1]?.id || null,
      weap_3:    finalWeap.slots[2]?.id || null
    }
  };
  if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  } finally {
    window._cachedRuneSpecCtx = null;
  }
}

// ==================== 마법석 인벤토리 & 조건 설정 모달 UI ====================
function ensureRuneMagicStoneUI() {
  const oldCard = document.getElementById('ms_action_card_entry');
  if (oldCard) oldCard.remove();

  // 2) 마법석 편집 & 조건 모달 생성 (1회)
  if (!document.getElementById('ms_inv_modal_overlay')) {
    const modal = document.createElement('div');
    modal.id = 'ms_inv_modal_overlay';
    modal.className = 'help-modal-overlay';
    modal.style.zIndex = '10007';
    modal.onclick = (e) => { if (e.target === modal) closeMsInventoryModal(); };
    modal.innerHTML = `
      <div class="help-modal-box" style="max-width:780px; max-height:90vh; overflow-y:auto; border:2px solid #a855f7; padding:20px;" onclick="event.stopPropagation()">
        <div class="help-modal-header" style="margin-bottom:12px;">
          <div>
            <div class="help-modal-title" style="color:#e9d5ff;">보유 마법석 등록 &amp; 조건 설정 (64종 · 도감 순서)</div>
            <div style="font-size:11.5px; color:#94a3b8;">고유 효과 중복 불가 ➔ 각 마법석의 보유 최고 등급 1개만 클릭하면 10칸 룬+마법석 조합이 자동 최적화됩니다.</div>
          </div>
          <button type="button" class="help-modal-close" onclick="closeMsInventoryModal()">✕</button>
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <button type="button" class="ss-open-mini-btn" onclick="closeMsInventoryModal(); openScreenshotScanner('magicstone');">마법석 스샷 스캔</button>
            <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('unique')">전부 특급</button>
            <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('legend')">전부 전설</button>
            <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('mythic')">전부 신화</button>
            <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('ancient')" style="border-color:#06b6d4; color:#67e8f9;">전부 고대(종결)</button>
          </div>
          <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
            <button type="button" onclick="clearCurrentPartOwnedMagicStones()" style="background:#1e293b; border:1px solid #f59e0b; color:#fde047; font-size:11.5px; font-weight:800; padding:5px 10px; border-radius:7px; cursor:pointer;">현재 부위 해제</button>
            <button type="button" onclick="clearAllOwnedMagicStones()" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; font-size:11.5px; font-weight:800; padding:5px 10px; border-radius:7px; cursor:pointer;">전체 비우기</button>
          </div>
        </div>

        <div class="ms-part-tabs" id="ms_modal_tabs_bar"></div>
        <div id="ms_modal_body" style="max-height:460px; overflow-y:auto; padding-right:4px;"></div>

        <div style="margin-top:14px;">
          <button type="button" onclick="closeMsInventoryModal()" class="cond-open-btn" style="width:100%; padding:10px; background:linear-gradient(135deg,#7c3aed,#4f46e5); border-color:#c4b5fd;">설정 완료 (10칸 배치도에 즉시 반영)</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
}

function updateMsSummaryCardUI() {
  const sw = document.getElementById('ms_enable_ios_sw');
  if (sw) sw.classList.toggle('is-on', Boolean(msEnabled));
  const chips = document.getElementById('ms_summary_chips');
  if (!chips) return;
  const entries = Object.entries(msOwnedMap || {});
  if (!entries.length) {
    chips.innerHTML = `<span class="cond-chip">마법석 미등록 (기본 룬 배율 기준)</span>`;
    return;
  }
  const cnts = { ancient: 0, mythic: 0, legend: 0, unique: 0, low: 0 };
  entries.forEach(([, t]) => {
    if (cnts[t] !== undefined) cnts[t]++;
    else cnts.low++;
  });
  const parts = [
    `<span class="cond-chip ${msEnabled ? 'is-on' : 'is-off'}">${msEnabled ? '반영 ON' : '반영 OFF'} · 총 ${entries.length}종</span>`,
    cnts.ancient ? `<span class="cond-chip is-on" style="border-color:#06b6d4; color:#67e8f9;">고대 ${cnts.ancient}</span>` : '',
    cnts.mythic  ? `<span class="cond-chip is-on" style="border-color:#f97316; color:#fdba74;">신화 ${cnts.mythic}</span>` : '',
    cnts.legend  ? `<span class="cond-chip is-on" style="border-color:#eab308; color:#fde047;">전설 ${cnts.legend}</span>` : '',
    cnts.unique  ? `<span class="cond-chip is-on" style="border-color:#a855f7; color:#e9d5ff;">특급 ${cnts.unique}</span>` : '',
    cnts.low     ? `<span class="cond-chip">하~상 ${cnts.low}</span>` : ''
  ].filter(Boolean).join('');
  chips.innerHTML = parts;
}

function toggleMsEnabled() {
  msEnabled = !msEnabled;
  updateMsSummaryCardUI();
  calculateBestRuneLoadout();
  triggerAutoSave();
}

let runeStep3Mode = 'rune'; // 'rune' | 'ms'

function switchRuneStep3Mode(mode) {
  runeStep3Mode = (mode === 'ms') ? 'ms' : 'rune';
  const rBtn = document.getElementById('rune_step3_tab_rune');
  const mBtn = document.getElementById('rune_step3_tab_ms');
  const rPanel = document.getElementById('rune_step3_panel_rune');
  const mPanel = document.getElementById('rune_step3_panel_ms');
  if (rBtn) rBtn.classList.toggle('selected', runeStep3Mode === 'rune');
  if (mBtn) mBtn.classList.toggle('selected', runeStep3Mode === 'ms');
  if (rPanel) rPanel.style.display = (runeStep3Mode === 'rune') ? 'block' : 'none';
  if (mPanel) mPanel.style.display = (runeStep3Mode === 'ms') ? 'block' : 'none';
  if (runeStep3Mode === 'ms') renderMsModalContent();
}

function openMsInventoryModal() {
  ensureRuneMagicStoneUI();
  if (document.getElementById('newbie_rune_view')?.style.display !== 'none') {
    switchRuneStep3Mode('ms');
    document.getElementById('rune_step3_mode_bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  renderMsModalContent();
  document.getElementById('ms_inv_modal_overlay').style.display = 'flex';
}

function closeMsInventoryModal() {
  const el = document.getElementById('ms_inv_modal_overlay');
  if (el) el.style.display = 'none';
}

function switchMsModalTab(tab) {
  msModalTab = tab;
  renderMsModalContent(false);
}

let _msCalcDebounceTimer = null;

function scheduleMsLoadoutRecalc(delayMs = 120) {
  if (_msCalcDebounceTimer) clearTimeout(_msCalcDebounceTimer);
  _msCalcDebounceTimer = setTimeout(() => {
    _msCalcDebounceTimer = null;
    calculateBestRuneLoadout();
  }, delayMs);
}

function setOwnedMagicStoneTier(msId, tier) {
  if (!tier || msOwnedMap[msId] === tier) delete msOwnedMap[msId];
  else msOwnedMap[msId] = tier;
  renderMsModalContent(true);
  scheduleMsLoadoutRecalc(120);
  triggerAutoSave();
}

// 룬 조건 <-> 마법석 조건 양방향 자동 동기화
function syncRuneSelectsFromMsCond(changedKey) {
  const setSel = (id, val) => { const el = document.getElementById(id); if (el) el.value = String(val); };
  const setChk = (id, flag) => { const el = document.getElementById(id); if (el) el.checked = Boolean(flag); };

  if (!changedKey || changedKey === 'starGahoMs') {
    const v = msCondState.starGahoMs ?? 50;
    setSel('rc_star_gaho', v >= 40 ? 40 : (v >= 30 ? 30 : 0));
  }
  if (!changedKey || changedKey === 'ancGemMs') {
    const v = msCondState.ancGemMs ?? 21;
    setSel('rc_anc_gem', v >= 15 ? 15 : 10);
  }
  if (!changedKey || changedKey === 'ancCoreMs') {
    const v = msCondState.ancCoreMs ?? 6;
    setSel('rc_anc_core', v >= 3 ? 3 : 0);
  }
  if (!changedKey || changedKey === 'apBrkSum' || changedKey === 'apAwkSum') {
    const brkOk = (msCondState.apBrkSum ?? 50) >= 40;
    const awkOk = (msCondState.apAwkSum ?? 10) >= 6;
    setSel('rc_anc_passive', (brkOk && awkOk) ? 'both' : (brkOk ? 'brk40' : (awkOk ? 'awk6' : 'none')));
  }
  if (!changedKey || changedKey === 'crimsonAwk') {
    const hasBleed = (msCondState.crimsonAwk ?? 3) >= 1;
    setSel('rune_cond_bleed', hasBleed ? '1' : '0');
    setChk('ui_tog_bleed', hasBleed);
  }
  if (!changedKey || changedKey === 'gaehwaDays') {
    setChk('rc_chk_gaehwa', (msCondState.gaehwaDays ?? 30) >= 15);
  }
  if (!changedKey || changedKey === 'titleTier' || changedKey === 'mcardBrkSum') {
    const ok = (msCondState.titleTier ?? 3) >= 1 && (msCondState.mcardBrkSum ?? 26) >= 15;
    setChk('rc_chk_title_card', ok);
  }
  if (!changedKey || changedKey === 'drgPromo') {
    if ((msCondState.drgPromo ?? 4) >= 4) {
      const el = document.getElementById('rc_dragon_status');
      if (el && (el.value === 'none' || el.value === 'status_only')) el.value = 'all';
    }
  }
}

function setMsCondValue(key, val) {
  msCondState[key] = parseInt(val, 10) || 0;
  syncRuneSelectsFromMsCond(key);
  renderUnifiedMsCondPanel();
  renderMsModalContent();
  calculateBestRuneLoadout();
  triggerAutoSave();
}

function setMsRefineLv(partKey, rawVal) {
  if (typeof masterEquipRefine === 'undefined') return;
  const lv = parseInt(rawVal, 10);
  masterEquipRefine[partKey] = isNaN(lv) ? 15 : lv;
  if (typeof saveMasterInvExtraState === 'function') saveMasterInvExtraState();

  const mapToBucket = v => v < 0 ? '-1' : (v >= 15 ? '15' : (v >= 10 ? '10' : '0'));
  const rS = document.getElementById('rc_ref_scythe_lv');
  const rO = document.getElementById('rc_ref_orb_lv');
  const rA = document.getElementById('rc_ref_acc_lv');
  if (rS) rS.value = mapToBucket(masterEquipRefine.scythe);
  if (rO) rO.value = mapToBucket(masterEquipRefine.orb);
  if (rA) rA.value = mapToBucket(masterEquipRefine.accessory);

  const mS = document.getElementById('minv_ref_scythe');
  const mO = document.getElementById('minv_ref_orb');
  const mA = document.getElementById('minv_ref_acc');
  if (mS) mS.value = String(masterEquipRefine.scythe);
  if (mO) mO.value = String(masterEquipRefine.orb);
  if (mA) mA.value = String(masterEquipRefine.accessory);

  const sumRef = Math.max(0, masterEquipRefine.scythe) + Math.max(0, masterEquipRefine.orb) + Math.max(0, masterEquipRefine.accessory);
  const refStateEl = document.getElementById('rc_refine_state');
  if (refStateEl) refStateEl.value = sumRef >= 35 ? 'all' : '15only';

  renderUnifiedMsCondPanel();
  renderMsModalContent();
  calculateBestRuneLoadout();
  triggerAutoSave();
}

function syncMsCondFromInventory(showToast = false) {
  if (typeof ownedSoulGems !== 'undefined' && ownedSoulGems.length) {
    const cnt = ownedSoulGems.filter(g => g.tier === 'ancient').length;
    msCondState.ancGemMs = cnt >= 24 ? 24 : (cnt >= 21 ? 21 : (cnt >= 19 ? 19 : (cnt >= 17 ? 17 : 0)));
  }
  if (typeof ownedCoresMap !== 'undefined' && ownedCoresMap.size) {
    let ancCnt = 0;
    ownedCoresMap.forEach((c, k) => { if (k.startsWith('ancient__') && c > 0) ancCnt += c; });
    msCondState.ancCoreMs = Math.min(6, ancCnt);
  }
  if (typeof getUnionSpecByName === 'function') {
    const crim = getUnionSpecByName('skill', '크림슨 웨이브');
    if (crim && crim.found && crim.owned) msCondState.crimsonAwk = crim.awk || 0;
  }
  if (typeof mcardUserSpecs !== 'undefined') {
    const brks = Object.values(mcardUserSpecs).filter(v => v && v.owned).map(v => v.brk || 0).sort((a, b) => b - a);
    if (brks.length >= 3) {
      const s = brks[0] + brks[1] + brks[2];
      msCondState.mcardBrkSum = s >= 30 ? 30 : (s >= 26 ? 26 : (s >= 20 ? 20 : (s >= 15 ? 15 : 0)));
    }
  }
  const drgLv = parseInt(document.getElementById('drg_cur_lv')?.value || '0', 10) || 0;
  if (drgLv > 0) msCondState.drgPromo = drgLv >= 100 ? 5 : (drgLv >= 80 ? 4 : 3);

  syncRuneSelectsFromMsCond(null);
  renderUnifiedMsCondPanel();
  renderMsModalContent();
  calculateBestRuneLoadout();
  triggerAutoSave();
  if (showToast && typeof showGlobalCopyToast === 'function') {
    showGlobalCopyToast('인벤토리 데이터 연동 완료!', '보유 보석·고대 코어·유니온(크림슨)·몬카·드래곤 수치를 마법석 조건에 반영했습니다.');
  }
}

function applyMsCondPresetValues(preset) {
  if (preset === 'mid') {
    msCondState = {
      hellCount: 50, guildCnt: 15, starGahoMs: 40, abyssMythic2: 0,
      treas1Stage: 0, treas2Stage: 0, drgPromo: 3, ancGemMs: 0, ancCoreMs: 3,
      apBrkSum: 40, apAwkSum: 6, titleTier: 1, gaehwaDays: 15,
      abyssAllTier: 0, crimsonAwk: 1, mcardBrkSum: 15, runeSoloStage: 150
    };
  } else if (preset === 'late') {
    msCondState = {
      hellCount: 100, guildCnt: 20, starGahoMs: 50, abyssMythic2: 2,
      treas1Stage: 150, treas2Stage: 70, drgPromo: 4, ancGemMs: 21, ancCoreMs: 5,
      apBrkSum: 45, apAwkSum: 10, titleTier: 3, gaehwaDays: 25,
      abyssAllTier: 2, crimsonAwk: 3, mcardBrkSum: 26, runeSoloStage: 250
    };
  } else if (preset === 'end') {
    msCondState = {
      hellCount: 200, guildCnt: 20, starGahoMs: 50, abyssMythic2: 2,
      treas1Stage: 300, treas2Stage: 140, drgPromo: 5, ancGemMs: 24, ancCoreMs: 6,
      apBrkSum: 50, apAwkSum: 15, titleTier: 4, gaehwaDays: 30,
      abyssAllTier: 3, crimsonAwk: 3, mcardBrkSum: 30, runeSoloStage: 300
    };
  }
  syncRuneSelectsFromMsCond(null);
}

function renderUnifiedMsCondPanel() {
  const wrap = document.getElementById('rune_modal_ms_rows');
  if (!wrap) return;
  const msCtx = getResolvedMsCondContext();
  const refOpts = [[-1,'미보유'],[10,'10강'],[15,'15강'],[16,'16강'],[17,'17강'],[18,'18강']];
  const mkRefRow = (partKey, label, curLv) => {
    const activeVal = curLv < 0 ? -1 : (curLv >= 18 ? 18 : (curLv >= 15 ? curLv : 10));
    return `<div class="cond-modal-row">
      <div class="cond-modal-label">${label}<small>극련(15/16/17/18강) · 과질량/포화/시욕 · 삼신기 · 완벽 추구</small></div>
      <div class="seg-pill-row">${refOpts.map(([v, txt]) => `<button type="button" class="seg-pill-btn ${activeVal === v ? 'active' : ''}" onclick="setMsRefineLv('${partKey}', ${v})">${txt}</button>`).join('')}</div>
    </div>`;
  };

  const condGroups = [
    {
      head: '도감 · 소울 · 고대 패시브 · 스킬 · 몬카',
      items: [
        { key:'ancGemMs',     title:'고대 보석 수 (보석학)',        sub:'17 / 19 / 21 / 24개 이상 시 추가 효율',  opts:[[0,'17↓'],[17,'17+'],[19,'19+'],[21,'21+'],[24,'24개']] },
        { key:'ancCoreMs',    title:'고대 코어 장착 수 (장전)',     sub:'4 / 5 / 6개 이상 시 추가 효율',          opts:[[3,'4↓'],[4,'4개'],[5,'5개'],[6,'6개']] },
        { key:'apBrkSum',     title:'고대 패시브 돌파 합 (원론)',   sub:'45 / 50돌 이상 시 추가 효율',            opts:[[40,'45↓'],[45,'45+'],[50,'50돌']] },
        { key:'apAwkSum',     title:'고대 패시브 각성 합 (극한의 저력)', sub:'8 / 10 / 15각 이상 시 추가 효율',  opts:[[6,'8↓'],[8,'8+'],[10,'10+'],[15,'15각']] },
        { key:'crimsonAwk',   title:'크림슨 웨이브 각성 (저주 II)', sub:'1 / 2 / 3각 이상 시 추가 효율 (출혈 연동)', opts:[[0,'미각성'],[1,'1각'],[2,'2각'],[3,'3각']] },
        { key:'mcardBrkSum',  title:'장착 몬카 돌파 총합 (골드 카드)', sub:'15 / 20 / 26 / 30돌 이상 시 추가 효율', opts:[[0,'15↓'],[15,'15+'],[20,'20+'],[26,'26+'],[30,'30돌']] },
        { key:'starGahoMs',   title:'별의 가호 단계 (성좌 II)',     sub:'45 / 50단계 이상 시 추가 효율',          opts:[[40,'45↓'],[45,'45+'],[50,'50+']] },
        { key:'drgPromo',     title:'드래곤 승급 단계 (용기사)',    sub:'4 / 5단계 이상 시 추가 효율',            opts:[[3,'3단↓'],[4,'4단+'],[5,'5단+']] }
      ]
    },
    {
      head: '던전 · 심연장비 · 출석 · 길드 · 칭호',
      items: [
        { key:'hellCount',     title:'명계 정찰 횟수 (명황)',        sub:'50 / 75 / 100 / 200회 이상 시 추가 효율', opts:[[0,'50↓'],[50,'50+'],[75,'75+'],[100,'100+'],[200,'200+']] },
        { key:'runeSoloStage', title:'룬 던전 1인 클리어 (일기당천)', sub:'200 / 250 / 300단계 1인 클리어',         opts:[[150,'200↓'],[200,'200단'],[250,'250단'],[300,'300단']] },
        { key:'treas1Stage',   title:'보물던전 1 단계 (물욕)',       sub:'150 / 300단계 이상 시 추가 효율',        opts:[[0,'150↓'],[150,'150+'],[300,'300+']] },
        { key:'treas2Stage',   title:'보물던전 2 단계 (탐욕)',       sub:'70 / 140단계 이상 시 추가 효율',         opts:[[0,'70↓'],[70,'70+'],[140,'140+']] },
        { key:'abyssMythic2',  title:'심연 각성 신화 수 (각성자)',   sub:'신화 등급 각성 2개 이상 시 추가 효율',   opts:[[0,'2개↓'],[2,'2개+']] },
        { key:'abyssAllTier',  title:'심연장식 전체 등급 (심연 돌파)', sub:'4부위 올 영원 / 올 불멸 / 올 천상',     opts:[[0,'미달'],[1,'올영원'],[2,'올불멸'],[3,'올천상']] },
        { key:'gaehwaDays',    title:'개화 출석 일수 (개화)',        sub:'15 / 20 / 25 / 30일 이상 시 추가 효율',  opts:[[0,'15↓'],[15,'15일+'],[20,'20일+'],[25,'25일+'],[30,'30일+']] },
        { key:'guildCnt',      title:'길드원 수 (중과부적)',         sub:'10 / 15 / 20명 이상 시 추가 효율',       opts:[[0,'10↓'],[10,'10+'],[15,'15+'],[20,'20+']] },
        { key:'titleTier',     title:'장착 칭호 등급 (명성)',        sub:'불멸 / 천상 / 절대 / 기원 등급',         opts:[[0,'미달'],[1,'불멸'],[2,'천상'],[3,'절대'],[4,'기원']] }
      ]
    }
  ];

  const topBar = `
    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; background:rgba(16,185,129,0.12); border:1px solid #34d399; border-radius:9px; padding:8px 11px; margin-bottom:10px; font-size:11.5px; color:#d1fae5;">
      <div>
        <strong>자동 계산:</strong> 영원 보유 <strong>${msCtx.etWeapCnt}종</strong> · 연마합 <strong style="color:#fde047;">${msCtx.refSumMs}강</strong> · 불멸 룬 수집 <strong>${msCtx.immCollectMs}종</strong>
      </div>
      <button type="button" onclick="syncMsCondFromInventory(true)" style="background:#059669; border:1px solid #6ee7b7; color:#fff; font-size:11px; font-weight:800; padding:4px 9px; border-radius:6px; cursor:pointer;">인벤토리에서 불러오기</button>
    </div>`;

  const refBlock = `
    <div style="font-size:11.5px; font-weight:900; color:#7dd3fc; margin:6px 0 6px 2px;">영원 장비 연마 단계 (극련 · 과질량/포화/시욕 · 삼신기 · 완벽 추구)</div>
    ${mkRefRow('scythe',    '영원 대낫 연마', (typeof masterEquipRefine !== 'undefined' ? masterEquipRefine.scythe : 15))}
    ${mkRefRow('orb',       '영원 오브 연마', (typeof masterEquipRefine !== 'undefined' ? masterEquipRefine.orb : 15))}
    ${mkRefRow('accessory', '영원 장식 연마', (typeof masterEquipRefine !== 'undefined' ? masterEquipRefine.accessory : 15))}`;

  const groupsHtml = condGroups.map(g => `
    <div style="font-size:11.5px; font-weight:900; color:#c084fc; margin:12px 0 6px 2px;">${g.head}</div>
    ${g.items.map(d => {
      const cur = msCtx[d.key] ?? 0;
      return `<div class="cond-modal-row">
        <div class="cond-modal-label">${d.title}<small>${d.sub}</small></div>
        <div class="seg-pill-row">${d.opts.map(([v, lbl]) => `<button type="button" class="seg-pill-btn ${cur === v ? 'active' : ''}" onclick="setMsCondValue('${d.key}', ${v})">${lbl}</button>`).join('')}</div>
      </div>`;
    }).join('')}`).join('');

  wrap.innerHTML = topBar + refBlock + groupsHtml;
}

function appendMsChipsToRuneCondSummary() {
  const box = document.getElementById('rune_cond_summary_chips');
  if (!box) return;
  box.querySelectorAll('.ms-cond-summary-chip').forEach(el => el.remove());
  const cnt = Object.keys(msOwnedMap || {}).length;
  const msCtx = getResolvedMsCondContext();
  const chipHtml = cnt > 0
    ? `<span class="cond-chip is-on ms-cond-summary-chip" style="border-color:#a855f7; color:#e9d5ff;">마법석 ${cnt}종 (${msEnabled ? 'ON' : 'OFF'}) · 연마합 ${msCtx.refSumMs} · 코어 ${msCtx.ancCoreMs}</span>`
    : `<span class="cond-chip ms-cond-summary-chip">마법석 미등록 (STEP 3에서 등록)</span>`;
  box.insertAdjacentHTML('beforeend', chipHtml);
}

// 기존 룬 조건 모달 함수들 래핑 (04. 마법석 조건 탭 + 프리셋 + 요약칩 통합)
const _origSwitchRuneCondTab = (typeof window.switchRuneCondTab === 'function') ? window.switchRuneCondTab : null;
window.switchRuneCondTab = function (tab) {
  ['core', 'stat', 'etc', 'ms'].forEach(k => {
    document.getElementById('rmtab_btn_' + k)?.classList.toggle('active', k === tab);
    const p = document.getElementById('rmtab_panel_' + k);
    if (p) p.style.display = (k === tab) ? 'block' : 'none';
  });
  if (tab === 'ms') {
    renderUnifiedMsCondPanel();
  } else if (_origSwitchRuneCondTab) {
    _origSwitchRuneCondTab(tab);
    const pMs = document.getElementById('rmtab_panel_ms');
    if (pMs) pMs.style.display = 'none';
    document.getElementById('rmtab_btn_ms')?.classList.remove('active');
  }
};

const _origOpenRuneCondModal = (typeof window.openRuneCondModal === 'function') ? window.openRuneCondModal : null;
window.openRuneCondModal = function (initTab) {
  if (_origOpenRuneCondModal) _origOpenRuneCondModal();
  else {
    const ov = document.getElementById('rune_cond_modal_overlay');
    if (ov) ov.style.display = 'flex';
  }
  renderUnifiedMsCondPanel();
  if (initTab) window.switchRuneCondTab(initTab);
};

const _origApplyRuneSpecPreset = (typeof window.applyRuneSpecPreset === 'function') ? window.applyRuneSpecPreset : null;
window.applyRuneSpecPreset = function (preset) {
  applyMsCondPresetValues(preset);
  if (_origApplyRuneSpecPreset) _origApplyRuneSpecPreset(preset);
  else {
    calculateBestRuneLoadout();
    triggerAutoSave();
  }
  renderUnifiedMsCondPanel();
  appendMsChipsToRuneCondSummary();
};

const _origSyncRuneCondUI = (typeof window.syncRuneCondUI === 'function') ? window.syncRuneCondUI : null;
window.syncRuneCondUI = function () {
  if (_origSyncRuneCondUI) _origSyncRuneCondUI();
  appendMsChipsToRuneCondSummary();
};

function applyMsBatchPreset(tier) {
  MAGIC_STONE_DB.forEach(ms => {
    if (ms.kind === 'common' || MS_TIER_RANK[tier] >= MS_TIER_RANK.unique) {
      msOwnedMap[ms.id] = tier;
    }
  });
  msEnabled = true;
  renderMsModalContent();
  calculateBestRuneLoadout();
  triggerAutoSave();
}

function clearAllOwnedMagicStones() {
  if (!Object.keys(msOwnedMap).length) return;
  if (!confirm('등록된 마법석 보유 내역을 모두 비우시겠습니까?')) return;
  msOwnedMap = {};
  renderMsModalContent();
  calculateBestRuneLoadout();
  triggerAutoSave();
}

function clearCurrentPartOwnedMagicStones() {
  const partLabels = { armor:'방어구', ring:'반지', neck:'목걸이', emblem:'엠블렘', abyss:'심연장식', weapon:'무기' };
  const targetIds = MAGIC_STONE_DB.filter(m => m.part === msModalTab && msOwnedMap[m.id]).map(m => m.id);
  if (!targetIds.length) return;
  const pName = partLabels[msModalTab] || '현재 부위';
  if (!confirm(`[${pName}] 부위에 등록된 마법석 ${targetIds.length}종을 모두 해제하시겠습니까?`)) return;
  targetIds.forEach(id => { delete msOwnedMap[id]; });
  renderMsModalContent();
  calculateBestRuneLoadout();
  triggerAutoSave();
}

function renderMsModalContent(preserveScroll = true) {
  if (msModalTab === 'cond') msModalTab = 'armor';
  const prevWinY = window.scrollY;
  const prevModalScroll = document.getElementById('ms_modal_body')?.scrollTop || 0;
  const prevInlineScroll = document.querySelector('#rune_step3_panel_ms .acc-scroll-box')?.scrollTop || 0;
  const tabs = [
    { k:'armor',  l:'방어구' }, { k:'ring',   l:'반지' }, { k:'neck',   l:'목걸이' },
    { k:'emblem', l:'엠블렘' }, { k:'abyss',  l:'심연장식' }, { k:'weapon', l:'무기' }
  ];
  const tabsHtml = tabs.map(t => {
    const cnt = ` (${MAGIC_STONE_DB.filter(m => m.part === t.k && msOwnedMap[m.id]).length})`;
    return `<button type="button" class="part-radio-btn ${msModalTab === t.k ? 'active' : ''}" onclick="switchMsModalTab('${t.k}')" style="padding:7px 4px; font-size:11.5px;">${t.l}${cnt}</button>`;
  }).join('');

  const msCtx = getResolvedMsCondContext();
  const list = MAGIC_STONE_DB.filter(m => m.part === msModalTab);
  const innerBodyHtml = `<div class="ms-editor-grid">${list.map(ms => {
    const curTier = msOwnedMap[ms.id] || '';
    const tiers = ms.kind === 'common' ? MS_TIER_ORDER : ['unique', 'legend', 'mythic', 'ancient'];
    const info = curTier ? getMagicStoneEffInfo(ms, curTier, msCtx) : null;
    const hasImmRune = ms.runeId ? ownedRunes.has(ms.runeId) : true;
    const runeTag = ms.runeId
      ? `<span class="mini-tag" style="background:${hasImmRune ? '#059669' : '#475569'}; color:#fff;">${hasImmRune ? '불멸룬 보유' : '룬 미보유'}</span>`
      : `<span class="mini-tag" style="background:#0284c7; color:#fff;">공용</span>`;
    const tierBtns = tiers.map(t => {
      const tm = MS_TIER_META[t];
      const act = curTier === t;
      return `<button type="button" class="ms-tier-btn mst-${t} ${act ? 'active' : ''}" onclick="setOwnedMagicStoneTier('${ms.id}','${t}')">${tm.kr}</button>`;
    }).join('');

    return `<div class="ms-editor-card ${curTier ? 'is-owned mst-' + curTier : ''}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:5px;">
        <strong style="font-size:13px; color:#ffffff;">${ms.name}</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          ${runeTag}
          ${curTier ? `<button type="button" onclick="setOwnedMagicStoneTier('${ms.id}','')" style="background:none; border:none; color:#f87171; font-size:11px; font-weight:900; cursor:pointer; padding:0 3px;" title="해제">✕</button>` : ''}
        </div>
      </div>
      <div style="font-size:10.5px; color:${info ? (info.valid ? '#fde047' : '#94a3b8') : '#94a3b8'}; min-height:15px;">
        ${info ? info.label + (info.extraTags?.length ? ` · ${info.extraTags[0]}` : '') : ms.desc}
      </div>
      <div class="ms-tier-btn-row ${ms.kind === 'common' ? 'is-7' : 'is-4'}">${tierBtns}</div>
    </div>`;
  }).join('')}</div>`;

  // 1) 모달 영역 갱신
  const tabsEl = document.getElementById('ms_modal_tabs_bar');
  const bodyEl = document.getElementById('ms_modal_body');
  if (tabsEl) tabsEl.innerHTML = tabsHtml;
  if (bodyEl) bodyEl.innerHTML = innerBodyHtml;

  // 2) STEP 3 인라인 마법석 패널 갱신 (최초 1회만 뼈대 생성, 이후엔 탭/카드만 초고속 부분 교체!)
  const step3MsPanel = document.getElementById('rune_step3_panel_ms');
  if (step3MsPanel) {
    let inlineTabsEl = document.getElementById('ms_inline_tabs_bar');
    let inlineBodyEl = document.getElementById('ms_inline_editor_body');
    if (!inlineTabsEl || !inlineBodyEl) {
      step3MsPanel.innerHTML = `
        <div class="part-panel-box">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
              <div id="ms_enable_ios_sw" class="deck-top-sw is-blue ${msEnabled ? 'is-on' : ''}" onclick="toggleMsEnabled()">
                <span>마법석 반영</span>
                <div class="ios-sw-track"><div class="ios-sw-thumb"></div></div>
              </div>
              <button type="button" class="seg-pill-btn" onclick="openRuneCondModal('ms')" style="border-color:#a855f7; color:#e9d5ff;">마법석 조건 설정 ➔</button>
              <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('unique')">전부 특급</button>
              <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('legend')">전부 전설</button>
              <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('mythic')">전부 신화</button>
              <button type="button" class="seg-pill-btn" onclick="applyMsBatchPreset('ancient')" style="border-color:#06b6d4; color:#67e8f9;">전부 고대(종결)</button>
            </div>
            <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
            <button type="button" onclick="clearCurrentPartOwnedMagicStones()" style="background:#1e293b; border:1px solid #f59e0b; color:#fde047; font-size:11.5px; font-weight:800; padding:5px 10px; border-radius:7px; cursor:pointer;">현재 부위 해제</button>
            <button type="button" onclick="clearAllOwnedMagicStones()" style="background:#450a0a; border:1px solid #ef4444; color:#fca5a5; font-size:11.5px; font-weight:800; padding:5px 10px; border-radius:7px; cursor:pointer;">전체 비우기</button>
          </div>
          </div>
          <div class="ms-part-tabs" id="ms_inline_tabs_bar"></div>
          <div class="acc-scroll-box" id="ms_inline_editor_body" style="max-height:420px;"></div>
        </div>
        <div class="step-section-divider">
          <span class="step-num-badge" style="border-color:#a855f7; color:#e9d5ff; background:#3b0764;">STEP 3.1</span>
          <span class="step-section-title">마법석 인벤토리 · 도감 스크린샷 자동 스캔</span>
          <span class="ss-beta-pill">BETA</span>
        </div>
        <div class="ss-inline-box" id="ss_inline_box_ms"
             ondragover="event.preventDefault(); this.classList.add('is-dragover');"
             ondragleave="this.classList.remove('is-dragover');"
             ondrop="event.preventDefault(); this.classList.remove('is-dragover'); runInlineScreenshotScan('magicstone', event.dataTransfer.files, 'ss_inline_status_ms');">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; background:#090e1a; padding:4px; border-radius:9px; border:1px solid #334155; margin-bottom:9px;">
            <button type="button" class="seg-pill-btn" id="ms_inline_src_dict" onclick="setMsScanSource('dict')" style="padding:6px 5px; font-size:11.5px;">마법석 도감 스캔 (8×3 · 24칸)</button>
            <button type="button" class="seg-pill-btn" id="ms_inline_src_inv" onclick="setMsScanSource('inventory')" style="padding:6px 5px; font-size:11.5px;">인벤토리 스캔 (4×2 · 8칸)</button>
          </div>
          <div class="ss-inline-top">
            <div style="flex:1; min-width:210px;">
              <strong id="ms_inline_src_title" style="font-size:13px; color:#ffffff;"></strong>
              <div id="ms_inline_src_sub" style="font-size:11px; color:#94a3b8; margin-top:2px;"></div>
            </div>
            <div style="display:flex; gap:6px; align-items:center;">
              <input type="file" id="ss_inline_file_ms" accept="image/*" multiple style="display:none;" onchange="runInlineScreenshotScan('magicstone', this.files, 'ss_inline_status_ms'); this.value='';">
              <button type="button" class="ss-open-mini-btn" onclick="document.getElementById('ss_inline_file_ms').click()" style="padding:7px 12px;">마법석 스샷 업로드</button>
            </div>
          </div>
          <div class="ss-inline-status" id="ss_inline_status_ms"></div>
        </div>`;
      inlineTabsEl = document.getElementById('ms_inline_tabs_bar');
      inlineBodyEl = document.getElementById('ms_inline_editor_body');
      if (typeof injectInlineScannerExamples === 'function') injectInlineScannerExamples();
    }
    inlineTabsEl.innerHTML = tabsHtml;
    inlineBodyEl.innerHTML = innerBodyHtml;
    const isInvSrc = Boolean(window.SS_SCANNER && SS_SCANNER.opts.msScanSource === 'inventory');
    document.getElementById('ms_inline_src_dict')?.classList.toggle('active', !isInvSrc);
    document.getElementById('ms_inline_src_inv')?.classList.toggle('active', isInvSrc);
    const tEl = document.getElementById('ms_inline_src_title');
    const sEl = document.getElementById('ms_inline_src_sub');
    if (tEl) tEl.innerText = isInvSrc ? '[심연 장비 ▸ 마법석 ▸ ALL 탭] 스샷을 올리면 8칸(4×2)을 자동 판별합니다' : '[심연 장비 ▸ 마법석 사전 ▸ ALL 탭] 스샷을 올리면 24칸(8×3)을 자동 판별합니다';
    if (sEl) sEl.innerText = isInvSrc ? '우측 4열×2줄 보유 리스트를 위에서 아래로 스크롤하며 여러 장을 한 번에 올리세요.' : '룬 사전과 동일하게 8열×3줄 화면을 여러 장 올리면 자물쇠(미보유)는 자동 스킵되고 최고 등급만 반영됩니다.';
    if (preserveScroll) inlineBodyEl.scrollTop = prevInlineScroll;
      if (preserveScroll) {
      if (bodyEl) bodyEl.scrollTop = prevModalScroll;
      if (Math.abs(window.scrollY - prevWinY) > 2) window.scrollTo(0, prevWinY);
    }
  }
}

// ==================== 마법석 스크린샷 자동 스캐너 (스킬/영웅식 2-랜드마크 락온 · 전 기종 4×2 8칸) ====================
function ssClassifyMsGrade(border, botGlow) {
  const bSat = border.satRatio >= 0.14;
  const gSat = botGlow.satRatio >= 0.14 && botGlow.v >= 0.34;
  const h = gSat ? botGlow.domH : border.domH;
  const r = gSat ? botGlow.r : border.r;
  const g = gSat ? botGlow.g : border.g;
  const b = gSat ? botGlow.b : border.b;
  const v = Math.max(border.v, botGlow.v);
  const grRatio = g / Math.max(1, r);

  if (h >= 165 && h <= 204 && b >= 115 && g >= 110) return 'ancient';  // 고대 (시안)
  if (h >= 205 && h <= 255 && b > r + 30)           return 'advanced'; // 상급 (파랑)
  if (h >= 260 && h <= 332 && (r + b) > 2 * g + 28) return 'unique';   // 특급 (보라)
  if (h >= 86  && h <= 164 && g > r + 22)           return 'middle';   // 중급 (초록)
  // 전설(노랑) vs 신화(주황·빨강) — g/r 비율과 avgH로 35° 경계 오판 완벽 차단!
  if (h >= 40 && h <= 74 && v >= 0.45 && r >= 125 && grRatio >= 0.70) return 'legend';
  if ((h <= 39 || h >= 333) && v >= 0.42 && r >= 130 && (r - b) >= 40 && grRatio < 0.72) return 'mythic';
  if (bSat && border.domH >= 40 && border.domH <= 74 && (border.g / Math.max(1, border.r)) >= 0.70) return 'legend';
  if (bSat && (border.domH <= 39 || border.domH >= 333) && border.r >= 130) return 'mythic';
  return 'normal'; // 하급 (갈색)
}

function ssClassifyMsPartHint(center) {
  const h = center.domH;
  if (h >= 155 && h <= 200) return 'armor';
  if (h >= 96  && h <= 154) return 'neck';
  if (h >= 201 && h <= 255) return 'emblem';
  if (h >= 256 && h <= 332) return 'abyss';
  if (h >= 16  && h <= 58 && center.g > center.b + 25) return 'ring';
  return 'weapon';
}

// 스킬·영웅 스캐너와 동일한 2-랜드마크([ALL] 탭 + 우측 X/모달 경계) + topScores 피크 검출
function ssDetectMs4x2Cards(imgObj) {
  const { data, w, h } = imgObj;
  const tb = ssTrimLetterbox(imgObj);
  const isFullLandscape = (tb.w / Math.max(1, tb.h)) >= 1.15;

  let roiX1, roiX2, roiY1, roiY2;
  if (isFullLandscape) {
    // 1) [ALL] 골드 탭 검출 (x: 0.45~0.68, y: 0.14~0.34 · 얇은 모바일 테두리 포함)
    const ax1 = tb.x1 + Math.floor(tb.w * 0.45), ax2 = tb.x1 + Math.floor(tb.w * 0.68);
    const ay1 = tb.y1 + Math.floor(tb.h * 0.14), ay2 = tb.y1 + Math.floor(tb.h * 0.34);
    const isGoldPill = (x, y) => {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      return r >= 145 && g >= 118 && b >= 50 && b <= 165 && (r - b) >= 28;
    };
    const yGoldCnt = new Int32Array(h);
    for (let y = ay1; y <= ay2; y++) {
      let c = 0; for (let x = ax1; x <= ax2; x += 2) if (isGoldPill(x, y)) c++;
      yGoldCnt[y] = c * 2;
    }
    let allLeft = -1, allBot = -1, gTop = -1;
    const minGW = Math.round(tb.h * 0.032);
    for (let y = ay1; y <= ay2; y++) { if (yGoldCnt[y] >= minGW) { gTop = y; break; } }
    if (gTop !== -1) {
      let gBot = gTop;
      const maxPillH = Math.round(tb.h * 0.082);
      for (let y = gTop; y <= Math.min(ay2, gTop + maxPillH); y++) {
        if (yGoldCnt[y] >= minGW) gBot = y;
      }
      if (gBot - gTop >= 6) {
        allBot = gBot;
        let mnX = ax2;
        for (let y = gTop; y <= gBot; y += 2) {
          for (let x = ax1; x <= ax2; x++) if (isGoldPill(x, y)) { if (x < mnX) mnX = x; break; }
        }
        if (mnX < ax2 - 8) allLeft = mnX;
      }
    }

    // 2) 우측 모달 X 닫기 버튼으로 모달 우측 경계 락온 (x: 0.72~0.98, y: 0.04~0.28)
    let modalRight = -1;
    const xStart = tb.x1 + Math.floor(tb.w * 0.72), xEnd = tb.x1 + Math.floor(tb.w * 0.98);
    const yStart = tb.y1 + Math.floor(tb.h * 0.04), yEnd = tb.y1 + Math.floor(tb.h * 0.28);
    for (let x = xEnd; x >= xStart; x--) {
      let hits = 0;
      for (let y = yStart; y <= yEnd; y += 2) {
        const i = (y * w + x) * 4;
        if (data[i] >= 205 && data[i + 1] >= 165 && data[i + 2] <= 105) hits++;
      }
      if (hits >= 4) { modalRight = Math.min(tb.x2, x + Math.round(tb.h * 0.014)); break; }
    }

    roiX1 = allLeft !== -1 ? Math.max(tb.x1, allLeft - 4) : (tb.x1 + Math.floor(tb.w * 0.540));
    roiX2 = (modalRight !== -1 && modalRight > roiX1 + tb.h * 0.35)
      ? modalRight
      : Math.min(w - 1, roiX1 + Math.round(tb.h * 0.72));
    const estPanelW = roiX2 - roiX1 + 1;

    // 3) 하단 [111/500] · [등급] 필터 박스 상단선 검출 (panelW 비례로 전 기종 일치)
    let botBarTop = -1;
    const fx1 = Math.min(w - 20, roiX1 + Math.round(estPanelW * 0.34));
    const fx2 = Math.min(w - 1,  roiX1 + Math.round(estPanelW * 0.74));
    roiY1 = allBot !== -1 ? (allBot + 4) : (tb.y1 + Math.floor(tb.h * 0.305));
    const fy1 = Math.min(tb.y2 - 20, roiY1 + Math.round(estPanelW * 0.45));
    const fy2 = Math.min(tb.y2,      roiY1 + Math.round(estPanelW * 1.18));
    for (let y = fy1; y <= fy2; y++) {
      let hits = 0, tot = 0;
      for (let x = fx1; x <= fx2; x += 2) {
        const i = (y * w + x) * 4;
        if (data[i] >= 50 && data[i] <= 128 && data[i + 2] >= 70 && data[i + 2] <= 160 && Math.abs(data[i + 2] - data[i]) >= 10) hits++;
        tot++;
      }
      if (hits / Math.max(1, tot) >= 0.72) {
        let ok = true;
        for (let dy = 2; dy <= 10; dy += 2) {
          const i = ((y + dy) * w + Math.round((fx1 + fx2) * 0.5)) * 4;
          if (data[i] < 45 || data[i + 2] < 65) { ok = false; break; }
        }
        if (ok) { botBarTop = y; break; }
      }
    }
    roiY2 = botBarTop !== -1 ? Math.max(roiY1 + 40, botBarTop - 4) : Math.min(h - 1, roiY1 + Math.round(estPanelW * 0.92));
  } else {
    roiX1 = Math.floor(w * 0.01); roiX2 = Math.floor(w * 0.99);
    roiY1 = Math.floor(h * 0.01); roiY2 = Math.floor(h * 0.99);
  }

  const bg = ssEstimateDarkBg(data, w, roiX1, roiY1, roiX2, roiY2);
  const isCardPx = (x, y) => {
    const i = (y * w + x) * 4;
    const dr = data[i] - bg.r, dg = data[i + 1] - bg.g, db = data[i + 2] - bg.b;
    return (dr * dr + dg * dg + db * db) > 720;
  };
  const isGapDark = (x, y) => {
    const i = (y * w + x) * 4;
    return data[i] < 54 && data[i + 1] < 68 && data[i + 2] < 112;
  };

  // 4) panelW 기준 4열 X좌표 피팅
  const roiW = roiX2 - roiX1 + 1;
  const colCard = new Float32Array(w), colGap = new Float32Array(w);
  const yStep = Math.max(2, Math.floor((roiY2 - roiY1) / 80));
  let yCnt = 0;
  for (let y = roiY1; y < roiY2; y += yStep) yCnt++;
  for (let x = roiX1; x <= roiX2; x++) {
    let ch = 0, gh = 0;
    for (let y = roiY1; y < roiY2; y += yStep) {
      if (isCardPx(x, y)) ch++; else if (isGapDark(x, y)) gh++;
    }
    colCard[x] = ch / Math.max(1, yCnt);
    colGap[x]  = gh / Math.max(1, yCnt);
  }

  const avgSlice = (arr, a, b) => {
    const sa = Math.max(roiX1, Math.round(a)), sb = Math.min(roiX2, Math.round(b));
    if (sb <= sa) return 0;
    let s = 0; for (let k = sa; k <= sb; k++) s += arr[k];
    return s / (sb - sa + 1);
  };

  const minCW = Math.round(roiW * 0.195), maxCW = Math.round(roiW * 0.242);
  let bestSc = -1e9, bestX0 = roiX1 + 4, bestCW = Math.round(roiW * 0.222), bestGapX = Math.max(4, Math.round(roiW * 0.024));
  for (let cw = minCW; cw <= maxCW; cw += Math.max(2, Math.round((maxCW - minCW) / 16))) {
    for (const gr of [0.06, 0.085, 0.11, 0.14]) {
      const gx = Math.max(3, Math.round(cw * gr));
      const totalW = cw * 4 + gx * 3;
      if (totalW > roiW - 2) continue;
      for (let x0 = roiX1; x0 <= roiX2 - totalW; x0 += 2) {
        let inC = 0, inG = 0;
        for (let c = 0; c < 4; c++) {
          const cx1 = x0 + c * (cw + gx);
          inC += avgSlice(colCard, cx1 + cw * 0.10, cx1 + cw * 0.90);
          if (c < 3) inG += avgSlice(colGap, cx1 + cw + 1, cx1 + cw + gx - 1);
        }
        const sc = (inC / 4) * 1.65 + (inG / 3) * 2.55;
        if (sc > bestSc) { bestSc = sc; bestX0 = x0; bestCW = cw; bestGapX = gx; }
      }
    }
  }
  const cols = [0, 1, 2, 3].map(c => ({ x: Math.round(bestX0 + c * (bestCW + bestGapX)), w: bestCW }));
  const cardH = Math.round(bestCW * 0.88);

  // 5) Y축 topScores 피크 검출 (스킬·영웅 스캐너 방식)
  const rowBorder = new Float32Array(h), rowFill = new Float32Array(h), rowGap = new Float32Array(h);
  for (let y = Math.max(0, roiY1 - 6); y <= Math.min(h - 1, roiY2 + 6); y++) {
    let bHit = 0, fHit = 0, gHit = 0, tot = 0;
    for (const col of cols) {
      for (let x = Math.round(col.x + col.w * 0.15); x <= Math.round(col.x + col.w * 0.85); x += 2) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        if (isCardPx(x, y)) { fHit++; if (mx >= 84 || (mx - mn) >= 32) bHit++; }
        else if (isGapDark(x, y)) gHit++;
        tot++;
      }
    }
    rowBorder[y] = bHit / Math.max(1, tot);
    rowFill[y]   = fHit / Math.max(1, tot);
    rowGap[y]    = gHit / Math.max(1, tot);
  }

  const topScores = new Float32Array(h);
  const maxRy = roiY2 - Math.round(cardH * 0.94);
  for (let y = roiY1; y <= maxRy; y++) {
    const aboveGap = (rowGap[Math.max(0, y - 2)] + rowGap[Math.max(0, y - 4)] + rowGap[Math.max(0, y - 5)]) / 3;
    const topEdge  = Math.max(rowBorder[y], rowBorder[y + 1], rowBorder[y + 2]);
    const midFill  = (rowFill[y + Math.round(cardH * 0.25)] + rowFill[y + Math.round(cardH * 0.50)] + rowFill[y + Math.round(cardH * 0.72)]) / 3;
    let bestBot = 0;
    const bMin = y + Math.round(cardH * 0.92), bMax = Math.min(h - 5, y + Math.round(cardH * 1.08));
    for (let yb = bMin; yb <= bMax; yb++) {
      const bEdge = Math.max(rowBorder[yb], rowBorder[yb - 1]);
      const belowGap = (rowGap[yb + 2] + rowGap[yb + 3] + rowGap[yb + 4]) / 3;
      const scB = bEdge * 1.6 + belowGap * 1.5;
      if (scB > bestBot) bestBot = scB;
    }
    topScores[y] = aboveGap * 1.8 + topEdge * 2.2 + midFill * 1.8 + bestBot * 1.6;
  }

  const minRowDist = Math.round(bestCW * 1.15);
  const candYs = [];
  for (let y = roiY1 + 1; y <= maxRy; y++) {
    if (topScores[y] < 3.4) continue;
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

  // 1번째 줄이 roiY1에 바짝 붙어 놓쳤을 경우 자동 복원
  if (pickedYs.length >= 1) {
    const estStepY = pickedYs.length >= 2 ? (pickedYs[1] - pickedYs[0]) : Math.round(bestCW * 1.32);
    const candUp = pickedYs[0] - estStepY;
    if (candUp >= roiY1 - 4 && candUp < pickedYs[0] - minRowDist + 4) {
      let bestUpY = candUp, bestUpSc = -1;
      for (let y = Math.max(roiY1, candUp - 10); y <= Math.min(maxRy, candUp + 10); y++) {
        const sc = rowBorder[y] * 1.8 + rowFill[y + Math.round(cardH * 0.45)] * 2.0;
        if (sc > bestUpSc) { bestUpSc = sc; bestUpY = y; }
      }
      if (bestUpSc >= 1.4 && rowFill[bestUpY + Math.round(cardH * 0.45)] >= 0.40) pickedYs.unshift(bestUpY);
    }
  }
  if (!pickedYs.length) return { cells: [], cardW: bestCW, cardH };

  // 6) 각 열 좌·우 프레임 미세 스냅 (±5px) + 최대 2줄 확정
  const snappedCols = cols.map(col => {
    let lSum = 0, rSum = 0, cnt = 0;
    for (const ry of pickedYs.slice(0, 2)) {
      for (let y = ry + Math.round(cardH * 0.25); y <= ry + Math.round(cardH * 0.72); y += 4) {
        let lx = col.x;
        for (let x = Math.max(roiX1, col.x - 5); x < col.x + Math.round(col.w * 0.22); x++) {
          if (isCardPx(x, y)) { lx = x; break; }
        }
        let rx = col.x + col.w;
        for (let x = Math.min(roiX2, col.x + col.w + 5); x > col.x + Math.round(col.w * 0.78); x--) {
          if (isCardPx(x, y)) { rx = x; break; }
        }
        if (rx - lx >= bestCW * 0.88 && rx - lx <= bestCW * 1.12) { lSum += lx; rSum += rx; cnt++; }
      }
    }
    if (cnt >= 3) { const nx = Math.round(lSum / cnt); return { x: nx, w: Math.round(rSum / cnt) - nx }; }
    return col;
  });
  const finalCW = Math.round(snappedCols.reduce((a, c) => a + c.w, 0) / snappedCols.length);
  const finalCH = Math.round(finalCW * 0.88);

  const cells = [];
  pickedYs.slice(0, 2).forEach((ry, rIdx) => {
    if (ry + Math.round(finalCW * 1.12) > roiY2 + 10) return;
    snappedCols.forEach((col, cIdx) => {
      let hit = 0, tot = 0;
      for (let y = ry + 4; y < ry + finalCH - 4; y += 3) {
        for (let x = col.x + 4; x < col.x + col.w - 4; x += 3) {
          if (isCardPx(x, y)) hit++;
          tot++;
        }
      }
      if (hit / Math.max(1, tot) >= 0.14) {
        cells.push({ rIdx, cIdx, x: col.x, y: ry, w: col.w, h: finalCH });
      }
    });
  });
  return { cells, cardW: finalCW, cardH: finalCH };
}

// 카드 바로 아래 [0.85*cardW ~ 1.24*cardW] 구간에서 순백색 한글 이름 행만 정밀 추출
function ssExtractMsNameOcrCanvas(imgObj, cell, cardW) {
  const { data, w, h } = imgObj;
  const padX = Math.max(8, Math.round(cardW * 0.08));
  const sx = Math.max(0, Math.round(cell.x - padX));
  const sw = Math.min(w - sx, Math.round(cardW + padX * 2));
  const scanY1 = Math.max(0, Math.round(cell.y + cardW * 0.84));
  const scanY2 = Math.min(h - 1, Math.round(cell.y + cardW * 1.24));
  if (scanY2 <= scanY1 + 4 || sw < 8) return null;

  const rowWhite = new Int32Array(scanY2 - scanY1 + 1);
  for (let y = scanY1; y <= scanY2; y++) {
    let wc = 0;
    for (let x = sx; x < sx + sw; x++) {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mn >= 140 && (mx - mn) <= 55) wc++;
    }
    rowWhite[y - scanY1] = wc;
  }

  let bestStart = -1, bestEnd = -1, bestMass = 0;
  let curS = -1, curMass = 0;
  for (let k = 0; k <= rowWhite.length; k++) {
    const on = (k < rowWhite.length) && (rowWhite[k] >= 2);
    if (on) {
      if (curS === -1) { curS = k; curMass = 0; }
      curMass += rowWhite[k];
    } else if (curS !== -1) {
      if ((k - curS) >= 4 && curMass > bestMass) {
        bestMass = curMass; bestStart = curS; bestEnd = k - 1;
      }
      curS = -1;
    }
  }

  const ty = bestStart !== -1 ? Math.max(0, scanY1 + bestStart - 3) : Math.round(cell.y + cardW * 0.89);
  const th = bestStart !== -1 ? Math.min(h - ty, (bestEnd - bestStart + 1) + 6) : Math.max(14, Math.round(cardW * 0.25));

  const tmp = document.createElement('canvas');
  tmp.width = sw; tmp.height = th;
  const tctx = tmp.getContext('2d', { willReadFrequently: true });
  tctx.drawImage(imgObj.canvas, sx, ty, sw, th, 0, 0, sw, th);
  const id = tctx.getImageData(0, 0, sw, th);
  const d = id.data;

  let minX = sw, maxX = -1, minY = th, maxY = -1, ink = 0;
  for (let y = 0; y < th; y++) {
    for (let x = 0; x < sw; x++) {
      const i = (y * sw + x) * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const sat = mx > 0 ? (mx - mn) / mx : 0;
      const lum = r * 0.299 + g * 0.587 + b * 0.114;
      let gray = 255;
      if (sat <= 0.36 && lum >= 112) {
        const t = Math.min(1, (lum - 112) / 100);
        gray = Math.round(255 * (1 - t));
        if (gray < 152) {
          ink++;
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
      d[i] = d[i + 1] = d[i + 2] = gray;
      d[i + 3] = 255;
    }
  }
  if (ink < 5 || maxX <= minX || maxY <= minY) return null;
  tctx.putImageData(id, 0, 0);

  const bx = Math.max(0, minX - 2), by = Math.max(0, minY - 2);
  const bw = Math.min(sw - bx, (maxX - minX + 1) + 4);
  const bh = Math.min(th - by, (maxY - minY + 1) + 4);
  const scale = 4, pad = 28;
  const out = document.createElement('canvas');
  out.width = bw * scale + pad * 2;
  out.height = bh * scale + pad * 2;
  const octx = out.getContext('2d');
  octx.fillStyle = '#ffffff';
  octx.fillRect(0, 0, out.width, out.height);
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(tmp, bx, by, bw, bh, pad, pad, bw * scale, bh * scale);
  return out;
}

// 마법석 도감(사전) 자물쇠 정밀 판별: 중앙 자물쇠 영역을 제외한 외곽 90분위 밝기(outerP90) + 중앙 자물쇠 대비 측정
function ssIsMsDictCellLocked(imgObj, cell) {
  const { data, w, h } = imgObj;
  const x1 = Math.max(0, Math.round(cell.x + cell.w * 0.05));
  const x2 = Math.min(w - 1, Math.round(cell.x + cell.w * 0.95));
  const y1 = Math.max(0, Math.round(cell.y + cell.h * 0.05));
  const y2 = Math.min(h - 1, Math.round(cell.y + cell.h * 0.95));
  const lx1 = cell.x + cell.w * 0.30, lx2 = cell.x + cell.w * 0.70;
  const ly1 = cell.y + cell.h * 0.28, ly2 = cell.y + cell.h * 0.78;

  const outerLums = [];
  const centerLums = [];
  let lockGoldWhite = 0, centerTot = 0;

  for (let y = y1; y <= y2; y += 2) {
    for (let x = x1; x <= x2; x += 2) {
      const i = (y * w + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const mx = Math.max(r, g, b);
      if (x >= lx1 && x <= lx2 && y >= ly1 && y <= ly2) {
        centerLums.push(mx);
        centerTot++;
        if (mx >= 165 && r >= 145 && g >= 130) lockGoldWhite++;
      } else {
        outerLums.push(mx);
      }
    }
  }
  if (!outerLums.length) return true;
  outerLums.sort((a, b) => a - b);
  centerLums.sort((a, b) => a - b);
  const outerP90 = outerLums[Math.min(outerLums.length - 1, Math.floor(outerLums.length * 0.90))];
  const centerP95 = centerLums.length ? centerLums[Math.min(centerLums.length - 1, Math.floor(centerLums.length * 0.95))] : 0;
  const lockRatio = lockGoldWhite / Math.max(1, centerTot);

  // 잠긴 카드는 어두운 막으로 외곽 최대 밝기(outerP90)가 급감하고, 중앙에 밝은 금/흰색 자물쇠가 도드라짐
  return (outerP90 < 138) || (outerP90 < 164 && lockRatio >= 0.045 && (centerP95 - outerP90) >= 24);
}

// 인게임 [마법석 사전 ▸ ALL 탭] 292칸 고정 순서 생성 (하·중·상 공용 12×3 + 특·전·신·고 64×4)
function ssBuildMsDictFullSeq() {
  const seq = [];
  const commons = MAGIC_STONE_DB.filter(m => m.kind === 'common');
  ['normal', 'middle', 'advanced'].forEach(t => {
    commons.forEach(m => seq.push({ tier: t, ms: m }));
  });
  ['unique', 'legend', 'mythic', 'ancient'].forEach(t => {
    MAGIC_STONE_DB.forEach(m => seq.push({ tier: t, ms: m }));
  });
  return seq;
}

async function scanMagicStoneImages(imgObjs) {
  const isDictMode = (typeof SS_SCANNER !== 'undefined' && SS_SCANNER.opts.msScanSource === 'dict');
  const korWorker = await ssGetOcrWorker('kor');
  const foundMap = new Map();
  const debugCanvases = [];
  const dictSeq = isDictMode ? ssBuildMsDictFullSeq() : null;

  // 로마자 II / Ⅱ / 11 / ㅣㅣ 정규화
  const cleanTxt = s => (s || '')
    .replace(/[Ⅱ]+/g, '2')
    .replace(/(ii|ll|11|ㅣㅣ|\|\|)/gi, '2')
    .replace(/[^가-힣A-Za-z0-9]/g, '')
    .toLowerCase();

  const matchMsByName = (ocrText, partHint) => {
    const q = cleanTxt(ocrText);
    if (!q) return null;

    let best = null, bestSc = -1;
    for (const m of MAGIC_STONE_DB) {
      const mn = cleanTxt(m.name);
      let sim = 0;
      if (mn === q) sim = 1.0;
      else if (mn.includes(q) && q.length >= 2) sim = 0.86;
      else if (q.includes(mn) && mn.length >= 2) sim = 0.86;
      else sim = 1 - ssLevenshtein(q, mn) / Math.max(q.length, mn.length);
      const total = sim + (partHint && m.part === partHint ? 0.08 : 0);
      if (total > bestSc) { bestSc = total; best = m; }
    }
    return bestSc >= 0.34 ? { ms: best, score: Math.min(1, bestSc) } : null;
  };

  for (let fi = 0; fi < imgObjs.length; fi++) {
    setScannerProgress(
      16 + (fi / imgObjs.length) * 78,
      `마법석 ${isDictMode ? '도감(8열)' : '인벤토리(4×2)'} 분석 중 (${fi + 1}/${imgObjs.length}장)`,
      isDictMode ? '8열 격자 + 292칸 시퀀스 정렬 + 외곽 밝기 자물쇠 판별' : '모달 락온 + 4열×2줄(8칸) + 이름 OCR + 7등급 판별'
    );
    const imgObj = imgObjs[fi];

    if (isDictMode) {
      const tb = ssTrimLetterbox(imgObj);
      const isFullLandscape = (tb.w / Math.max(1, tb.h)) >= 1.20;
      const rb = isFullLandscape
        ? ssDetectRuneListBounds(imgObj, tb)
        : { roiX1: 0.01, roiX2: 0.99, roiY1: 0.01, roiY2: 0.99 };
      const grid = ssDetectPeriodicGrid(imgObj, {
        roiX1: rb.roiX1, roiX2: rb.roiX2, roiY1: rb.roiY1, roiY2: rb.roiY2,
        nCols: 8, cardFillRatio: 0.86, bgDistSq: 520, rowThresh: 0.14, cellFillMin: 0.14,
        minH_ratio: 0.78, maxH_ratio: 1.55, squareCard: true, squareAspect: 1.0, estRowH_ratio: 1.24
      });
      const cells = grid.cells;
      const cardW = grid.cardW || (cells[0]?.w || 64);
      if (!cells.length) continue;

      const obs = cells.map(cell => {
        const border  = ssSampleBorderStats(imgObj.data, imgObj.w, cell);
        const botGlow = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.14, cell.y + cell.h * 0.72, cell.x + cell.w * 0.86, cell.y + cell.h * 0.94, 2);
        const center  = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.22, cell.y + cell.h * 0.18, cell.x + cell.w * 0.78, cell.y + cell.h * 0.72, 2);
        const tier    = ssClassifyMsGrade(border, botGlow);
        const partHint = ssClassifyMsPartHint(center);
        const locked  = ssIsMsDictCellLocked(imgObj, cell);
        return { cell, gPos: cell.rIdx * 8 + cell.cIdx, tier, partHint, locked };
      });

      // 해금된 카드 중 최대 6개를 앵커로 샘플 OCR -> 292칸 시퀀스 락온 (속도 4배↑ · 정확도 극대화)
      const unlockedObs = obs.filter(o => !o.locked);
      const anchorPool = unlockedObs.length ? unlockedObs : obs;
      const anchorIndices = [];
      const sampleN = Math.min(6, anchorPool.length);
      for (let k = 0; k < sampleN; k++) {
        const idx = Math.round((k / Math.max(1, sampleN - 1)) * (anchorPool.length - 1));
        if (!anchorIndices.includes(idx)) anchorIndices.push(idx);
      }

      const anchorMatches = [];
      for (const ai of anchorIndices) {
        const o = anchorPool[ai];
        try {
          const nameCv = ssCropTextForOcr(imgObj, o.cell.x - 4, o.cell.y + o.cell.h + 1, o.cell.w + 8, Math.round(o.cell.h * 0.32), 3, 145);
          const r1 = await korWorker.recognize(nameCv);
          const m = matchMsByName(r1?.data?.text || '', o.partHint);
          if (m) {
            dictSeq.forEach((ref, sIdx) => {
              if (ref.ms.id === m.ms.id && ref.tier === o.tier) {
                anchorMatches.push({ gPos: o.gPos, seqIdx: sIdx, score: m.score });
              }
            });
          }
        } catch (e) {}
      }

      let bestOff = 0, bestScore = -1e9, bestMatchRate = 0;
      for (let off = 0; off < dictSeq.length; off++) {
        let sc = (off % 8 === 0) ? 0.35 : 0;
        let hits = 0, validCnt = 0;
        for (const o of obs) {
          const sIdx = off + o.gPos;
          if (sIdx >= dictSeq.length) { sc -= 4.0; continue; }
          validCnt++;
          const ref = dictSeq[sIdx];
          const tOk = (ref.tier === o.tier);
          const pOk = (ref.ms.part === o.partHint);
          sc += tOk ? 3.5 : -2.6;
          sc += pOk ? 2.2 : -0.7;
          if (tOk || pOk) hits += (tOk ? 0.65 : 0) + (pOk ? 0.35 : 0);
        }
        anchorMatches.forEach(a => { if (a.seqIdx - a.gPos === off) sc += 10.0 * a.score; });
        if (validCnt > 0 && sc > bestScore) {
          bestScore = sc;
          bestOff = off;
          bestMatchRate = hits / validCnt;
        }
      }

      const dbgBoxes = [];
      if (bestMatchRate >= 0.55) {
        // ALL 탭 시퀀스 매칭 성공 -> 전 행(1~4줄) 100% 정렬 반영
        for (const o of obs) {
          const ref = dictSeq[bestOff + o.gPos];
          if (!ref) continue;
          if (o.locked) {
            dbgBoxes.push({ ...o.cell, color: '#64748b', label: '🔒' });
            continue;
          }
          const prev = foundMap.get(ref.ms.id);
          const cropUrl = ssCropThumbDataUrl(imgObj.canvas, o.cell, 64, 64);
          if (!prev || MS_TIER_RANK[ref.tier] > MS_TIER_RANK[prev.tier]) {
            foundMap.set(ref.ms.id, { ms: ref.ms, tier: ref.tier, conf: 0.96, cropUrl });
          }
          dbgBoxes.push({ ...o.cell, color: '#34d399', label: `${MS_TIER_META[ref.tier].kr} ${ref.ms.name.slice(0, 3)}` });
        }
      } else {
        // 부위 필터 탭 등 ALL 탭이 아닌 경우 개별 OCR 폴백
        for (const o of obs) {
          if (o.locked) {
            dbgBoxes.push({ ...o.cell, color: '#64748b', label: '🔒' });
            continue;
          }
          let matched = null;
          try {
            const nameCv = ssCropTextForOcr(imgObj, o.cell.x - 4, o.cell.y + o.cell.h + 1, o.cell.w + 8, Math.round(o.cell.h * 0.32), 3, 145);
            const r1 = await korWorker.recognize(nameCv);
            matched = matchMsByName(r1?.data?.text || '', o.partHint);
          } catch (e) {}
          if (matched) {
            const ms = matched.ms;
            const fixedTier = (ms.kind === 'ded' && MS_TIER_RANK[o.tier] < MS_TIER_RANK.unique) ? 'unique' : o.tier;
            const prev = foundMap.get(ms.id);
            const cropUrl = ssCropThumbDataUrl(imgObj.canvas, o.cell, 64, 64);
            if (!prev || MS_TIER_RANK[fixedTier] > MS_TIER_RANK[prev.tier]) {
              foundMap.set(ms.id, { ms, tier: fixedTier, conf: matched.score, cropUrl });
            }
            dbgBoxes.push({ ...o.cell, color: '#34d399', label: `${MS_TIER_META[fixedTier].kr} ${ms.name.slice(0, 3)}` });
          } else {
            dbgBoxes.push({ ...o.cell, color: '#f59e0b', label: '?' });
          }
        }
      }
      debugCanvases.push(ssMakeDebugCanvas(imgObj, dbgBoxes));
      continue;
    }

    // [인벤토리 4×2 모드]
    const det = ssDetectMs4x2Cards(imgObj);
    const cells = det.cells;
    const cardW = det.cardW;
    if (!cells.length) continue;

    const dbgBoxes = [];
    for (const cell of cells) {
      const border  = ssSampleBorderStats(imgObj.data, imgObj.w, cell);
      const botGlow = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.14, cell.y + cell.h * 0.72, cell.x + cell.w * 0.86, cell.y + cell.h * 0.94, 2);
      const center  = ssSampleRegionStats(imgObj.data, imgObj.w, cell.x + cell.w * 0.26, cell.y + cell.h * 0.22, cell.x + cell.w * 0.74, cell.y + cell.h * 0.72, 2);
      const tier = ssClassifyMsGrade(border, botGlow);
      const partHint = ssClassifyMsPartHint(center);

      let matched = null;
      try {
        const ocrCv1 = ssExtractMsNameOcrCanvas(imgObj, cell, cardW);
        if (ocrCv1) {
          const r1 = await korWorker.recognize(ocrCv1);
          matched = matchMsByName(r1?.data?.text || '', partHint);
        }
        if (!matched) {
          const padX = Math.max(8, Math.round(cardW * 0.08));
          const ocrCv2 = ssCropTextForOcr(imgObj, cell.x - padX, cell.y + cell.h + 2, cardW + padX * 2, Math.round(cardW * 0.30), 3, 145);
          const r2 = await korWorker.recognize(ocrCv2);
          matched = matchMsByName(r2?.data?.text || '', partHint);
        }
      } catch (e) {}

      if (matched) {
        const ms = matched.ms;
        const fixedTier = (ms.kind === 'ded' && MS_TIER_RANK[tier] < MS_TIER_RANK.unique) ? 'unique' : tier;
        const prev = foundMap.get(ms.id);
        const cropUrl = ssCropThumbDataUrl(imgObj.canvas, cell, 64, 64);
        if (!prev || MS_TIER_RANK[fixedTier] > MS_TIER_RANK[prev.tier]) {
          foundMap.set(ms.id, { ms, tier: fixedTier, conf: matched.score, cropUrl });
        }
        dbgBoxes.push({ ...cell, color: '#34d399', label: `${MS_TIER_META[fixedTier].kr} ${ms.name.slice(0, 3)}` });
      } else {
        dbgBoxes.push({ ...cell, color: '#f59e0b', label: '?' });
      }
    }
    debugCanvases.push(ssMakeDebugCanvas(imgObj, dbgBoxes));
  }

  const orderIdx = new Map(MAGIC_STONE_DB.map((m, i) => [m.id, i]));
  const items = Array.from(foundMap.values()).sort((a, b) => (orderIdx.get(a.ms.id) ?? 999) - (orderIdx.get(b.ms.id) ?? 999));
  return { type: 'magicstone', items, debugCanvases };
}

// 스펙 코드 초압축 직렬화/복원 헬퍼
function packMagicStonesForCode(ownedMap, condObj, enabledFlag) {
  const tShort = { normal:'0', middle:'1', advanced:'2', unique:'3', legend:'4', mythic:'5', ancient:'6' };
  const arr = [];
  MAGIC_STONE_DB.forEach((m, idx) => {
    const t = (ownedMap || {})[m.id];
    if (t && tShort[t] !== undefined) arr.push(`${idx}:${tShort[t]}`);
  });
  return { on: enabledFlag ? 1 : 0, o: arr, c: condObj || createDefaultMsCondState() };
}

function unpackMagicStonesFromCode(packed) {
  const tRev = { '0':'normal', '1':'middle', '2':'advanced', '3':'unique', '4':'legend', '5':'mythic', '6':'ancient' };
  const map = {};
  if (packed && Array.isArray(packed.o)) {
    packed.o.forEach(tok => {
      const [iStr, tStr] = String(tok).split(':');
      const m = MAGIC_STONE_DB[parseInt(iStr, 10)];
      if (m && tRev[tStr]) map[m.id] = tRev[tStr];
    });
  }
  return {
    enabled: packed ? Boolean(packed.on) : true,
    owned: map,
    cond: { ...createDefaultMsCondState(), ...((packed && packed.c) || {}) }
  };
}

// 진단실 전용: 사용자가 직접 선택한 10칸 룬 + 마법석 고정 조합을 룬 도우미와 100% 동일 공식으로 평가
function evaluateFixedRunesAndMs(runesMap, runeMsMap) {
  const byId = id => id ? (RUNE_DB.find(r => r.id === id) || null) : null;
  const armorSlots = [byId(runesMap.armor_top), byId(runesMap.armor_mid), byId(runesMap.armor_bot)];
  const r = byId(runesMap.ring), n = byId(runesMap.neck), e = byId(runesMap.emblem), a = byId(runesMap.abyss);
  const weapSlots = [byId(runesMap.weap_1), byId(runesMap.weap_2), byId(runesMap.weap_3)];
  const filledCnt = [...armorSlots, r, n, e, a, ...weapSlots].filter(Boolean).length;
  if (filledCnt === 0) return { hasInput: false, hasMsInput: false, log10: 0, filledCnt: 0 };

  const msCtx = getResolvedMsCondContext();
  const resolveMs = (slotKey, runeObj) => {
  if (!msEnabled) return null;
  const raw = (runeMsMap || {})[slotKey];
  if (!raw || !raw.id || !raw.tier || !runeObj || runeObj.tier !== 'immortal') return null;
    const ms = MS_BY_ID.get(raw.id);
    if (!ms || ms.part !== runeObj.part) return null;
    if (ms.kind === 'ded' && ms.runeId !== runeObj.id) return null;
    const info = getMagicStoneEffInfo(ms, raw.tier, msCtx);
    return (info && info.valid) ? { ms, tier: raw.tier, info } : null;
  };

  const pArmor = [resolveMs('armor_top', armorSlots[0]), resolveMs('armor_mid', armorSlots[1]), resolveMs('armor_bot', armorSlots[2])];
  const rMs = resolveMs('ring', r), nMs = resolveMs('neck', n), eMs = resolveMs('emblem', e), aMs = resolveMs('abyss', a);
  const pWeap = [resolveMs('weap_1', weapSlots[0]), resolveMs('weap_2', weapSlots[1]), resolveMs('weap_3', weapSlots[2])];
  const hasMsInput = [...pArmor, rMs, nMs, eMs, aMs, ...pWeap].some(Boolean);

  // 1) 방어구 3칸 (+ 마법석 중복 방지)
  const other7AllEternal = [r, n, e, a, ...weapSlots].every(x => x && x.tier === 'eternal');
  const embTargetTier = getEmblemAmpTargetTier(e);
  const neckJobPct = getNeckJobDmgPct(n);
  const validArmor = armorSlots.filter(Boolean);
  const arIds = new Set(validArmor.map(x => x.id));
  const ctx = getUserRuneSpecContext();

  let armorMult = 1;
  if (validArmor.length > 0) {
    const usedArMs = new Set();
    const cleanPAr = pArmor.map(p => { if (!p || usedArMs.has(p.ms.id)) return null; usedArMs.add(p.ms.id); return p; });
    if (arIds.has('imm_ar_star') && arIds.has('imm_ar_moon') && arIds.has('imm_ar_sun')) {
      let msF = 1;
      cleanPAr.forEach(p => { if (p && p.info.mult > 1) msF *= p.info.mult; });
      armorMult = Math.max(1, evaluateArmorCombo(armorSlots, other7AllEternal, embTargetTier, neckJobPct) * msF);
    } else {
      const atkByTier = { ancient: 0, eternal: 0, immortal: 0 };
      let ancSpecialAtk = 0, jobSum = 0, dmgDealSum = 0, allDmgProd = 1, commonMsProd = 1;
      const kerCnt = validArmor.filter(x => x.id === 'ete_ar_kerberos').length;
      if (kerCnt === 3) {
        armorMult = (embTargetTier === 'eternal') ? 105001 : 1000000001;
      } else {
        if (kerCnt === 1) atkByTier.eternal += 15000;
        else if (kerCnt === 2) atkByTier.eternal += 10000000;
        for (let i = 0; i < 3; i++) {
          const ar = armorSlots[i];
          if (!ar || ar.id === 'ete_ar_kerberos') continue;
          const p = cleanPAr[i];
          const isDed = Boolean(p && !p.info.isCommon && p.ms.runeId === ar.id);
          const effM = isDed ? p.info.mult : 1;
          if (p && p.info.isCommon) commonMsProd *= p.info.mult;
          const effIds = (isDed && p.info.unlockSolo && ar.reqRune) ? new Set([...arIds, ar.reqRune]) : arIds;
          const effVal = (ar.id === 'imm_ar_gimyeon' && isDed && p.info.removePenalty) ? ar.val : getEffectiveRuneValue(ar, effIds);
          if (effVal <= 0) continue;
          const sv = effVal * effM;
          if (ar.cat === 'atk') {
            atkByTier[ar.tier] += sv;
            if (ar.pair && arIds.has(ar.pair)) {
              if (ar.id === 'ete_ar_gongmyeong' || ar.id === 'ete_ar_gongjin') { if (other7AllEternal && ar.pairBonus) atkByTier.eternal += ar.pairBonus; }
              else if (ar.id === 'anc_ar_sangsaeng2' || ar.id === 'anc_ar_sanggeuk2') { if (ar.pairBonus) ancSpecialAtk += ar.pairBonus; }
              else if (ar.pairBonus) atkByTier[ar.tier] += ar.pairBonus;
            }
          } else if (ar.cat === 'job') jobSum += sv;
          else if (ar.cat === 'dmg_deal') {
            let dv = sv;
            if (ar.id.includes('gyeokhwa') && !ownedRunes.has('ete_ab_jeoju') && !ownedRunes.has('imm_ab_jeoju2') && ctx.dragonStatus === 'none') dv = 0;
            dmgDealSum += dv;
          } else if (ar.cat === 'all_dmg') allDmgProd *= (1 + sv / 100);
        }
        const hasAncAmp = (!embTargetTier || embTargetTier === 'ancient');
        const effAtk = embTargetTier === 'immortal'
          ? (atkByTier.immortal + atkByTier.eternal * 0.0005 + atkByTier.ancient * 0.00005)
          : (embTargetTier === 'eternal' ? (atkByTier.immortal + atkByTier.eternal + atkByTier.ancient * 0.01) : (atkByTier.immortal + atkByTier.eternal + atkByTier.ancient));
        const ancSpM = ancSpecialAtk > 0 ? (hasAncAmp ? ((1 + ancSpecialAtk / 100) * 10) : (embTargetTier === 'eternal' ? (1 + ancSpecialAtk / 1000) : 1)) : 1;
        const eteBonus = (arIds.has('ete_ar_myeongwang') && atkByTier.immortal > 0) ? 1.5 : ((arIds.has('ete_ar_myeongwang') && arIds.has('imm_ar_myeonghwang')) ? 5.6 : 1);
        const effJobM = neckJobPct > 0 ? ((1 + (neckJobPct + jobSum) / 100) / (1 + neckJobPct / 100)) : (1 + jobSum / 100);
        const costumeTB = arIds.has('imm_ar_yuhaeng') ? 0.9999 : 1.0;
        armorMult = Math.max(1, (1 + effAtk / 100) * ancSpM * effJobM * (1 + dmgDealSum / 100) * allDmgProd * eteBonus * commonMsProd * costumeTB);
      }
    }
  }

  // 2) 반지 + 목걸이
  const elisiaAwk = parseInt(document.getElementById('rune_elisia_awk')?.value ?? '-1', 10);
  const overdriveAwk = parseInt(document.getElementById('rune_overdrive_awk')?.value ?? '-1', 10);
  const isGrad = (document.getElementById('rune_cond_solaris9')?.value === '1') && (overdriveAwk >= 3 || overdriveAwk > elisiaAwk);
  const RUNE_AMP_IDS = new Set([
    'anc_rg_myeongjung','anc_rg_powi','anc_rg_junbi','anc_rg_somo',
    'ete_rg_somo','ete_rg_seongjwa','ete_rg_jeolje',
    'imm_rg_seongjwa','imm_rg_jeolje','imm_rg_mulyok',
    'anc_nk_apdo','anc_nk_geoin','anc_nk_soin',
    'ete_nk_apdo','ete_nk_geoin','ete_nk_soin','ete_nk_wolgwang','ete_nk_pokju','ete_nk_jiwon','ete_nk_wanryeok',
    'imm_nk_geoin','imm_nk_soin','imm_nk_wolgwang','imm_nk_wanryeok','imm_nk_tamyok'
  ]);
  const rPairBroken = Boolean(r && r.pairReq && (!n || n.id !== r.pairReq) && !(r.id === 'imm_rg_witch' && rMs?.info?.unlockSolo));
  const nPairBroken = Boolean(n && n.pairReq && (!r || r.id !== n.pairReq) && !(n.id === 'imm_nk_witch' && nMs?.info?.unlockSolo));

  let accMult = 1;
  if (!rPairBroken && !nPairBroken) {
    let rMult = 1, nMult = 1;
    if (r && (!r.elem || r.elem === currentRuneElem) && (!r.jobType || r.jobType === currentRuneJob)) {
      if (r.id === 'ete_rg_gwaseong') rMult = (elisiaAwk < 0 || isGrad) ? 1 : (6600690 * (1 + elisiaAwk * 0.2));
      else if (r.id === 'anc_rg_gwaseong') rMult = (elisiaAwk < 0 || isGrad) ? 1 : r.mult;
      else rMult = Math.max(1, getEffectiveRuneValue(r, new Set()));
    }
    if (n && (!n.elem || n.elem === currentRuneElem) && (!n.jobType || n.jobType === currentRuneJob)) {
      nMult = n.pairWithRing ? ((r && r.id === n.pairWithRing) ? n.pairMult : 1) : Math.max(1, getEffectiveRuneValue(n, new Set()));
    }
    const rFinal = rMult * (rMs ? rMs.info.mult : 1);
    const nFinal = nMult * (nMs ? nMs.info.mult : 1);
    if (r && r.id === 'imm_rg_daegi') {
      const rDedB = (rMs && !rMs.info.isCommon) ? rMs.info.mult : 1;
      const rComB = (rMs && rMs.info.isCommon) ? rMs.info.mult : 1;
      const nDedB = (nMs && !nMs.info.isCommon) ? nMs.info.mult : 1;
      const nComB = (nMs && nMs.info.isCommon) ? nMs.info.mult : 1;
      const dAmp = 16000 * rDedB, dAll = 1 + (100000 * rDedB) / 100;
      accMult = (n && RUNE_AMP_IDS.has(n.id))
        ? ((1 + (dAmp + Math.max(0, nMult - 1) * 100 * nDedB) / 100) * dAll * rComB * nComB)
        : (((1 + dAmp / 100) * dAll * rComB) * nFinal);
    } else if (r && n && RUNE_AMP_IDS.has(r.id) && RUNE_AMP_IDS.has(n.id)) {
      accMult = (rMult * (rMs && !rMs.info.isCommon ? rMs.info.mult : 1) + nMult * (nMs && !nMs.info.isCommon ? nMs.info.mult : 1) - 1)
        * (rMs && rMs.info.isCommon ? rMs.info.mult : 1) * (nMs && nMs.info.isCommon ? nMs.info.mult : 1);
    } else {
      accMult = rFinal * nFinal;
    }
  }
  accMult = Math.max(1, Math.round(accMult));

  // 3) 엠블렘 + 심연장식
  const hasBleed = (document.getElementById('rune_cond_bleed')?.value === '1');
  const ancCnt = parseInt(document.getElementById('rune_ancient_abyss_cnt')?.value ?? '0', 10);
  const isUsingTotem = weapSlots.some(w => w && w.id === 'imm_wp_totem');
  let eMult = 1, aMult = 1;
  if (e && (!e.jobType || e.jobType === currentRuneJob)) {
    if (e.pairWithAbyss && a && a.id === e.pairWithAbyss) eMult = e.pairMult;
    else if (e.id === 'imm_em_day') eMult = (!eMs?.info?.unlockSolo && isUsingTotem) ? 1 : (e.soloMult || 2500001);
    else eMult = Math.max(1, getEffectiveRuneValue(e, new Set()));
  }
  if (a) {
    if (a.pairWithEmblem && e && e.id === a.pairWithEmblem) aMult = a.pairMult;
    else if (a.id === 'imm_ab_night') aMult = (!aMs?.info?.unlockSolo && isUsingTotem) ? 1 : (a.mult || 500001);
    else if (a.id === 'imm_ab_jeoju2') aMult = hasBleed ? a.mult : a.noBleedMult;
    else if (a.id === 'imm_ab_simyeondolpa') aMult = ancCnt > 0 ? (1 + ancCnt * 300000) : 1;
    else aMult = Math.max(1, getEffectiveRuneValue(a, new Set()));
  }
  const embAbMult = Math.max(1, Math.round((eMult * (eMs ? eMs.info.mult : 1)) * (aMult * (aMs ? aMs.info.mult : 1))));

  // 4) 무기 3칸 (+ 마법석 중복 방지)
  const usedWpMs = new Set();
  const cleanPWp = pWeap.map(p => { if (!p || usedWpMs.has(p.ms.id)) return null; usedWpMs.add(p.ms.id); return p; });
  let wAtkSum = 0, wDmgProd = 1, wComProd = 1;
  for (let i = 0; i < 3; i++) {
    const w = weapSlots[i];
    if (!w) continue;
    const p = cleanPWp[i];
    const isDed = Boolean(p && !p.info.isCommon && p.ms.runeId === w.id);
    const effM = isDed ? p.info.mult : 1;
    if (p && p.info.isCommon) wComProd *= p.info.mult;
    const eff = (w.id === 'imm_wp_sunpung' && isDed && p.info.removePenalty) ? w.val : getEffectiveRuneValue(w, new Set());
    if (eff <= 0) continue;
    if (w.wCat === 'dmg') wDmgProd *= (1 + (eff * effM) / 100);
    else {
      wAtkSum += eff * effM;
      if (currentRuneJob === 'reaper') {
        if (w.id === 'imm_wp_byeondeok') wDmgProd *= (isDed ? (p.info.reaperByeondeokMult || 2.5) : 2.5);
        else if (w.reaperExtra) wDmgProd *= w.reaperExtra;
      }
    }
  }
  const weapMult = Math.max(1, (1 + wAtkSum / 100) * wDmgProd * wComProd);

  const log10 = Math.log10(armorMult) + Math.log10(accMult) + Math.log10(embAbMult) + Math.log10(weapMult);
  return { hasInput: true, hasMsInput, log10, filledCnt, armorMult, accMult, embAbMult, weapMult };
}