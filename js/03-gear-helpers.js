// =========================================================================
  // [SECTION 11] 룬 착용 도우미 (v.1.5.1) 전체 DB & 최적화 엔진
  // =========================================================================
  let currentRuneTierTab = 'ancient';
  let currentRuneJob = 'reaper';
  let currentRuneElem = 'fire';
  let ownedRunes = new Set();

  const RUNE_DB = [
    // 방어구 (고대 24)
    { id:"anc_ar_eungchuk", tier:"ancient", part:"armor", name:"응축", cat:"util", val:300, desc:"강타 게이지 충전효율 +300%", cond:"유틸 룬" },
    { id:"anc_ar_daega", tier:"ancient", part:"armor", name:"대가", cat:"job", jobType:"mage", val:1500, desc:"룬 스킬 피해량 +1,500%", cond:"모든 스킬 쿨타임 10초 증가 페널티" },
    { id:"anc_ar_gihwoe", tier:"ancient", part:"armor", name:"기회", cat:"util", val:200, desc:"강타 시 10초간 확률형 스킬 발동확률 +70%", cond:"유틸 룬" },
    { id:"anc_ar_yeokryu", tier:"ancient", part:"armor", name:"역류", cat:"util", val:100, desc:"피격 시 50% 확률 체력 70% 회복", cond:"생존 유틸 룬" },
    { id:"anc_ar_chugyeok", tier:"ancient", part:"armor", name:"추격", cat:"atk", val:3000, desc:"적 체력 50% 이하일 때 룬 공격력 +3,000%", cond:"적 체력 50% 이상 시 미발동" },
    { id:"anc_ar_seonbong", tier:"ancient", part:"armor", name:"선봉", cat:"atk", val:3000, desc:"적 체력 50% 이상일 때 룬 공격력 +3,000%", cond:"적 체력 50% 이하 시 미발동" },
    { id:"anc_ar_samwi", tier:"ancient", part:"armor", name:"삼위일체", cat:"job", jobType:"all", val:3000, desc:"강타/스킬/영웅 스킬 피해량 모두 +3,000%", cond:"조건 없음" },
    { id:"anc_ar_jilju", tier:"ancient", part:"armor", name:"질주", cat:"util", val:100, desc:"텔레포트 시 10초간 이속 +100%", cond:"이속 유틸 룬" },
    { id:"anc_ar_sangseung", tier:"ancient", part:"armor", name:"상승기류", cat:"atk", val:3000, desc:"2초마다 룬 공격력 +300% (최대 3,000%)", cond:"20초 경과 시 풀스택" },
    { id:"anc_ar_jungryeok", tier:"ancient", part:"armor", name:"중력", cat:"atk", val:4500, desc:"룬 공격력 +4,500%", cond:"이동속도 50% 감소, 텔레포트 봉인" },
    { id:"anc_ar_gyeokhwa", tier:"ancient", part:"armor", name:"격화", cat:"dmg_deal", val:8000, desc:"적용된 상태이상 3개일 때 추가 피해 +8,000% (적피증 곱연산)", cond:"화상/감전/혼돈 상태이상 3종 유지 필수" },
    { id:"anc_ar_sangsaeng2", tier:"ancient", part:"armor", name:"상생 II", cat:"atk", val:1000, pair:"anc_ar_sanggeuk2", pairBonus:15000, desc:"룬 공격력 +1,000% ('상극 II' 함께 장착 시 고대룬 공격력 +30,000%)", cond:"상생 II + 상극 II 세트" },
    { id:"anc_ar_sanggeuk2", tier:"ancient", part:"armor", name:"상극 II", cat:"atk", val:1000, pair:"anc_ar_sangsaeng2", pairBonus:15000, desc:"룬 공격력 +1,000% ('상생 II' 함께 장착 시 고대룬 공격력 +30,000%)", cond:"상생 II + 상극 II 세트" },
    { id:"anc_ar_mem_top", tier:"ancient", part:"armor", slotPos:"top", name:"영웅의 기억:일격", cat:"job", jobType:"reaper", val:1000, setGroup:"anc_hero_mem", desc:"상의 장착 시 룬 강타 피해 +1,000%, 3종 세트 시 고대룬 공격력 +1,500,000%", cond:"상의 전용 / 일격+마도+군림 3세트" },
    { id:"anc_ar_mem_mid", tier:"ancient", part:"armor", slotPos:"mid", name:"영웅의 기억:마도", cat:"job", jobType:"mage", val:1000, setGroup:"anc_hero_mem", desc:"하의 장착 시 룬 스킬 피해 +1,000%, 3종 세트 시 고대룬 공격력 +1,500,000%", cond:"하의 전용 / 일격+마도+군림 3세트" },
    { id:"anc_ar_mem_bot", tier:"ancient", part:"armor", slotPos:"bot", name:"영웅의 기억:군림", cat:"job", jobType:"lord", val:1000, setGroup:"anc_hero_mem", desc:"신발 장착 시 룬 영웅 스킬 피해 +1,000%, 3종 세트 시 고대룬 공격력 +1,500,000%", cond:"신발 전용 / 일격+마도+군림 3세트" },
    { id:"anc_ar_mugan", tier:"ancient", part:"armor", name:"무간", cat:"atk", val:6000, desc:"룬 공격력 +6,000%", cond:"시야 범위 감소" },
    { id:"anc_ar_gihap", tier:"ancient", part:"armor", name:"기합", cat:"atk", val:6000, desc:"룬 공격력 +6,000%", cond:"채팅창 '!' 입력 시 24시간 유지" },
    { id:"anc_ar_geomtusa", tier:"ancient", part:"armor", name:"검투사", cat:"atk", val:9000, desc:"룬 공격력 +9,000%", cond:"아레나 100연승 이상" },
    { id:"anc_ar_yangnal", tier:"ancient", part:"armor", name:"양날검", cat:"dmg_deal", val:4500, desc:"적에게 입히는 피해 +4,500% (적피증 곱연산)", cond:"받는 피해 50% 증가 페널티" },
    { id:"anc_ar_jeokil", tier:"ancient", part:"armor", name:"적일", cat:"atk", val:9000, desc:"주말(토/일) 룬 공격력 +9,000%", cond:"KST 기준 토요일·일요일만 발동" },
    { id:"anc_ar_sasin", tier:"ancient", part:"armor", name:"사신의 낫", cat:"job", jobType:"reaper", val:8000, desc:"룬 강타 피해량 +8,000% (전직 60렙 기준)", cond:"전직 레벨 60 이상" },
    { id:"anc_ar_mabeopseo", tier:"ancient", part:"armor", name:"마법의 서", cat:"job", jobType:"mage", val:8000, desc:"룬 스킬 피해량 +8,000% (전직 60렙 기준)", cond:"전직 레벨 60 이상" },
    { id:"anc_ar_gunju", tier:"ancient", part:"armor", name:"군주의 혼", cat:"job", jobType:"lord", val:8000, desc:"룬 영웅 스킬 피해량 +8,000% (전직 60렙 기준)", cond:"전직 레벨 60 이상" },
    // 방어구 (영원 25)
    { id:"ete_ar_mugan", tier:"eternal", part:"armor", name:"무간", cat:"atk", val:15000, desc:"룬 공격력 +15,000%", cond:"시야 범위 감소" },
    { id:"ete_ar_gihap", tier:"eternal", part:"armor", name:"기합", cat:"atk", val:15000, desc:"룬 공격력 +15,000%", cond:"채팅창 '!' 입력" },
    { id:"ete_ar_geomtusa", tier:"eternal", part:"armor", name:"검투사", cat:"atk", val:15000, desc:"룬 공격력 +15,000%", cond:"아레나 100연승" },
    { id:"ete_ar_yangnal", tier:"eternal", part:"armor", name:"양날검", cat:"dmg_deal", val:15000, desc:"적에게 입히는 피해 +15,000% (적피증 곱연산, 151배)", cond:"받는 피해 50% 증가" },
    { id:"ete_ar_samwi", tier:"eternal", part:"armor", name:"삼위일체", cat:"job", jobType:"all", val:15000, desc:"강타/스킬/영웅 스킬 피해 +15,000%", cond:"조건 없음" },
    { id:"ete_ar_sangsaeng3", tier:"eternal", part:"armor", name:"상생 III", cat:"atk", val:4000, pair:"ete_ar_sanggeuk3", pairBonus:30000, desc:"룬 공격력 +4,000% ('상극 III' 장착 시 영원룬공 +60,000%)", cond:"상생 III + 상극 III 세트" },
    { id:"ete_ar_sanggeuk3", tier:"eternal", part:"armor", name:"상극 III", cat:"atk", val:4000, pair:"ete_ar_sangsaeng3", pairBonus:30000, desc:"룬 공격력 +4,000% ('상생 III' 장착 시 영원룬공 +60,000%)", cond:"상생 III + 상극 III 세트" },
    { id:"ete_ar_gyeokhwa", tier:"eternal", part:"armor", name:"격화", cat:"dmg_deal", val:10000, desc:"상태이상 3개일 때 추가 피해 +10,000% (적피증 곱연산, 101배)", cond:"화상/감전/혼돈 상태이상 3종 유지" },
    { id:"ete_ar_sasin", tier:"eternal", part:"armor", name:"사신의 낫", cat:"job", jobType:"reaper", val:15000, desc:"룬 강타 피해 +15,000%", cond:"전직 60렙 이상" },
    { id:"ete_ar_mabeopseo", tier:"eternal", part:"armor", name:"마법의 서", cat:"job", jobType:"mage", val:15000, desc:"룬 스킬 피해 +15,000%", cond:"전직 60렙 이상" },
    { id:"ete_ar_gunju", tier:"eternal", part:"armor", name:"군주의 혼", cat:"job", jobType:"lord", val:15000, desc:"룬 영웅 스킬 피해 +15,000%", cond:"전직 60렙 이상" },
    { id:"ete_ar_gongmyeong", tier:"eternal", part:"armor", name:"공명", cat:"atk", val:45000, pair:"ete_ar_gongjin", pairBonus:1000000, desc:"룬 공격력 +45,000% ('공진' 및 올 영원 장착 시 영원룬 공격력 +1,000,000%)", cond:"공명+공진 세트 및 전 부위 영원 룬 장착 시" },
    { id:"ete_ar_gongjin", tier:"eternal", part:"armor", name:"공진", cat:"atk", val:45000, pair:"ete_ar_gongmyeong", pairBonus:1000000, desc:"룬 공격력 +45,000% ('공명' 및 올 영원 장착 시 영원룬 공격력 +1,000,000%)", cond:"공명+공진 세트 및 전 부위 영원 룬 장착 시" },
    { id:"ete_ar_kerberos", tier:"eternal", part:"armor", name:"케르베로스", cat:"atk", val:15000, desc:"1개 장착 시 룬공 +15,000% (2개 1,000만% / 3개 장착 시 총 배율 약 1억 배)", cond:"동일 룬 중복 장착 특수 세트" },
    { id:"ete_ar_jeongbok", tier:"eternal", part:"armor", name:"룬 정복자", cat:"atk", val:150000, desc:"룬 공격력 총 +150,000% (기본 1만 + 50단계 4만 + 100단계 10만)", cond:"룬 던전 100단계 이상 클리어" },
    { id:"ete_ar_jeogyeok", tier:"eternal", part:"armor", name:"저격수", cat:"atk", val:150000, desc:"룬 공격력 +150,000%, 사거리 10배", cond:"이속 50% 감소, 텔레포트 봉인" },
    { id:"ete_ar_myeongwang", tier:"eternal", part:"armor", name:"명왕", cat:"all_dmg", val:100000, desc:"명계 어딘가를 정찰 완료 시 모든 피해량 +100,000% (모피증 곱연산, 1,001배)", cond:"명계 정찰 완료 필수" },
    { id:"ete_ar_sokjeon", tier:"eternal", part:"armor", name:"속전", cat:"atk", val:30000, desc:"룬 공격력 +30,000%", cond:"스테이지 보스 시간 10초 고정" },
    { id:"ete_ar_pyeongil", tier:"eternal", part:"armor", name:"평일", cat:"atk", val:30000, desc:"평일 룬 공격력 총 +30,000%", cond:"KST 기준 평일(월~금) 발동" },
    { id:"ete_ar_moheom", tier:"eternal", part:"armor", name:"모험가", cat:"atk", val:45000, desc:"룬 공격력 총 +45,000% (Easy 올클리어 시)", cond:"모험모드 Easy 모든 별 획득" },
    { id:"ete_ar_jeokeung", tier:"eternal", part:"armor", slotPos:"job_auto", name:"적응", cat:"job", jobType:"all", val:50000, desc:"상의(강타) / 하의(스킬) / 신발(영웅스킬) 피해량 +50,000%", cond:"내 직업에 맞는 방어구 위치 장착 필수!" },
    { id:"ete_ar_mosaic", tier:"eternal", part:"armor", name:"모자이크", cat:"atk", val:30000, desc:"룬 공격력 +30,000%", cond:"캐릭터 모자이크 도트 적용" },
    { id:"ete_ar_simpan", tier:"eternal", part:"armor", name:"심판", cat:"job", jobType:"reaper", val:75000, desc:"룬 강타 피해량 총 +75,000% (20강 1.5만 + 23강 6만)", cond:"심연장비 슬롯 강화 23 이상" },
    { id:"ete_ar_bijeon", tier:"eternal", part:"armor", name:"비전", cat:"job", jobType:"mage", val:75000, desc:"룬 스킬 피해량 총 +75,000% (20강 1.5만 + 23강 6만)", cond:"심연장비 슬롯 강화 23 이상" },
    { id:"ete_ar_jihwi", tier:"eternal", part:"armor", name:"지휘", cat:"job", jobType:"lord", val:75000, desc:"룬 영웅 스킬 피해량 총 +75,000% (20강 1.5만 + 23강 6만)", cond:"심연장비 슬롯 강화 23 이상" },
    // 방어구 (불멸 24)
    { id:"imm_ar_gihap", tier:"immortal", part:"armor", name:"기합", cat:"atk", val:550000, desc:"룬 공격력 +550,000% (5,501배)", cond:"채팅창 '!' 입력" },
    { id:"imm_ar_geomtusa", tier:"immortal", part:"armor", name:"검투사", cat:"atk", val:550000, desc:"룬 공격력 +550,000% (5,501배)", cond:"아레나 100연승" },
    { id:"imm_ar_yangnal", tier:"immortal", part:"armor", name:"양날검", cat:"dmg_deal", val:550000, desc:"적에게 입히는 피해 +550,000% (적피증 곱연산, 5,501배)", cond:"받는 피해 50% 증가" },
    { id:"imm_ar_samwi", tier:"immortal", part:"armor", name:"삼위일체", cat:"job", jobType:"all", val:550000, desc:"강타/스킬/영웅 스킬 피해 +550,000% (5,501배)", cond:"조건 없음" },
    { id:"imm_ar_gyeokhwa", tier:"immortal", part:"armor", name:"격화", cat:"dmg_deal", val:550000, desc:"상태이상 3개 시 추가 피해 +550,000% (적피증 곱연산, 5,501배)", cond:"상태이상 3종 적용" },
    { id:"imm_ar_jeongbok", tier:"immortal", part:"armor", name:"룬 정복자", cat:"atk", val:825000, desc:"룬 던전 150단계 시 룬 공격력 총 +825,000% (8,251배)", cond:"룬 던전 150단계 이상" },
    { id:"imm_ar_jeogyeok", tier:"immortal", part:"armor", name:"저격수", cat:"atk", val:1100000, desc:"룬 공격력 +1,100,000% (11,001배)", cond:"이속 50% 감소, 텔포 봉인, 사거리 10배" },
    { id:"imm_ar_sokjeon", tier:"immortal", part:"armor", name:"속전", cat:"atk", val:825000, desc:"룬 공격력 +825,000% (8,251배)", cond:"스테이지 보스 시간 10초 고정" },
    { id:"imm_ar_jeokeung", tier:"immortal", part:"armor", slotPos:"job_auto", name:"적응", cat:"job", jobType:"all", val:825000, desc:"상의(강타) / 하의(스킬) / 신발(영웅스킬) 피해량 +825,000% (8,251배)", cond:"내 직업에 맞는 방어구 슬롯 위치 장착 필수!" },
    { id:"imm_ar_mosaic", tier:"immortal", part:"armor", name:"모자이크", cat:"atk", val:825000, desc:"룬 공격력 +825,000% (8,251배)", cond:"캐릭터 모자이크 적용" },
    { id:"imm_ar_star", tier:"immortal", part:"armor", name:"천상의 빛:별", cat:"atk", val:2000000, setGroup:"imm_heaven", desc:"불멸룬공 +2,000,000% (별30·달20·해10 중 1개 이상 달성 & 3세트 시 150조~450조 배!)", cond:"별30·달20·해10 중 최소 1개 달성 필수 (3종 모두 미달 시 미발동)" },
    { id:"imm_ar_moon", tier:"immortal", part:"armor", name:"천상의 빛:달", cat:"atk", val:2000000, setGroup:"imm_heaven", desc:"불멸룬공 +2,000,000% (별30·달20·해10 중 1개 이상 달성 & 3세트 시 150조~450조 배!)", cond:"별30·달20·해10 중 최소 1개 달성 필수 (3종 모두 미달 시 미발동)" },
    { id:"imm_ar_sun", tier:"immortal", part:"armor", name:"천상의 빛:해", cat:"atk", val:2000000, setGroup:"imm_heaven", desc:"불멸룬공 +2,000,000% (별30·달20·해10 중 1개 이상 달성 & 3세트 시 150조~450조 배!)", cond:"별30·달20·해10 중 최소 1개 달성 필수 (3종 모두 미달 시 미발동)" },
    { id:"imm_ar_myeonghwang", tier:"immortal", part:"armor", name:"명황", cat:"all_dmg", val:5500000, desc:"명계 모든 지역 정찰 시 모든 피해량 +5,500,000% (모피증 곱연산, 55,001배)", cond:"명계 모든 지역 정찰 완료 필수" },
    { id:"imm_ar_mh_scythe", tier:"immortal", part:"armor", name:"명황의 낫", cat:"job", jobType:"reaper", val:4400000, reqRune:"imm_ar_myeonghwang", desc:"'명황' 장착 시 룬 강타 피해량 +4,400,000% (44,001배)", cond:"반드시 불멸 '명황' 룬과 함께 장착!" },
    { id:"imm_ar_mh_orb", tier:"immortal", part:"armor", name:"명황의 오브", cat:"job", jobType:"mage", val:4400000, reqRune:"imm_ar_myeonghwang", desc:"'명황' 장착 시 룬 스킬 피해량 +4,400,000% (44,001배)", cond:"반드시 불멸 '명황' 룬과 함께 장착!" },
    { id:"imm_ar_mh_auth", tier:"immortal", part:"armor", name:"명황의 권세", cat:"job", jobType:"lord", val:4400000, reqRune:"imm_ar_myeonghwang", desc:"'명황' 장착 시 룬 영웅 스킬 피해량 +4,400,000% (44,001배)", cond:"반드시 불멸 '명황' 룬과 함께 장착!" },
    { id:"imm_ar_moheom2", tier:"immortal", part:"armor", name:"모험가 II", cat:"atk", val:2750000, desc:"룬 공격력 총 +2,750,000% (27,501배)", cond:"모험모드 Easy & Hard 모든 별 획득" },
    { id:"imm_ar_yuhaeng", tier:"immortal", part:"armor", name:"유행", cat:"atk", val:2750000, desc:"특정 헤어 장착 시 룬 공격력 +2,750,000% (27,501배) · 팁: 특정 헤어는 '심연의 기사 머리' 코스튬입니다 (주의: 미착용 시 적용 안 됨!)", cond:"'심연의 기사 머리' 코스튬 착용 필수 (미착용 시 효과 0% · 중과부적 보유 시 중과부적 우선 추천)" },
    { id:"imm_ar_junggwabujeok", tier:"immortal", part:"armor", name:"중과부적", cat:"atk", val:2760000, desc:"길드원 1명당 룬공 92,000% (30명 기준 +2,760,000%, 27,601배)", cond:"길드원 30명 풀인원 유지" },
    { id:"imm_ar_gimyeon", tier:"immortal", part:"armor", name:"기면증", cat:"atk", val:1650000, desc:"기절 5중첩 시 룬 공격력 +1,650,000% (16,501배)", cond:"3초마다 1초 기절 페널티" },
    { id:"imm_ar_seongjwa2", tier:"immortal", part:"armor", name:"성좌 II", cat:"atk", val:1650000, desc:"별의 가호 40단계 이상 시 룬 공격력 총 +1,650,000% (16,501배)", cond:"별의 가호 40단계 이상" },
    { id:"imm_ar_retro", tier:"immortal", part:"armor", name:"레트로", cat:"atk", val:1650000, desc:"룬 공격력 +1,650,000% (16,501배)", cond:"캐릭터 외형 도트 기본 외형 고정" },
    { id:"imm_ar_gakseong", tier:"immortal", part:"armor", name:"각성자", cat:"atk", val:1100000, desc:"룬 공격력 +1,100,000% (11,001배)", cond:"심연장비 각성 중 신화등급 1개 이상" },
    // 반지 (고대 14)
    { id:"anc_rg_danil", tier:"ancient", part:"ring", name:"단일격", jobType:"reaper", mult:31, desc:"단일 타겟 룬 강타 피해 +3,000%", cond:"단일 적 대상" },
    { id:"anc_rg_mabeopsa", tier:"ancient", part:"ring", name:"마법사", jobType:"mage", mult:30, desc:"기본 공격 1회당 다음 확률형 스킬 확정 발동", cond:"확률형 스킬 위주 편성" },
    { id:"anc_rg_myeongjung", tier:"ancient", part:"ring", name:"명중", mult:121, desc:"스킬 사용 시 룬공 증폭 최대 +12,000%", cond:"10중첩" },
    { id:"anc_rg_powi", tier:"ancient", part:"ring", name:"포위의기세", mult:121, desc:"주변 적 1명당 룬공 증폭 1,200% (최대 12,000%)", cond:"보스전 효율 낮음" },
    { id:"anc_rg_yeonbal", tier:"ancient", part:"ring", name:"연발", jobType:"mage", mult:280, desc:"강타 발동 시 장착된 스킬 랜덤 50회 발동", cond:"전직 80렙 이전 스킬 빌드 핵심 룬" },
    { id:"anc_rg_eunbit", tier:"ancient", part:"ring", name:"은빛 섬광", mult:181, desc:"텔포 후 5초간 룬 공격력 +18,000%", cond:"텔레포트 자동사용" },
    { id:"anc_rg_junbi", tier:"ancient", part:"ring", name:"준비", mult:181, desc:"장비 슬롯 강화 15 이상 시 룬 공격력 증폭 총 +18,000%", cond:"장비 슬롯 15강 이상" },
    { id:"anc_rg_somo", tier:"ancient", part:"ring", name:"소모", mult:241, desc:"룬 공격력 증폭 +24,000%", cond:"매 초당 체력 30% 피해" },
    { id:"anc_rg_yeolsang", tier:"ancient", part:"ring", name:"열상", elem:"fire", mult:301, desc:"화상 적 공격 시 불 속성 피해 +30,000% (곱연산, 301배)", cond:"화염 속성 전용" },
    { id:"anc_rg_gwabuha", tier:"ancient", part:"ring", name:"과부하", elem:"light", mult:301, desc:"감전 적 공격 시 번개 속성 피해 +30,000% (곱연산, 301배)", cond:"번개 속성 전용" },
    { id:"anc_rg_gongpo", tier:"ancient", part:"ring", name:"공포", elem:"dark", mult:301, desc:"혼돈 적 공격 시 어둠 속성 피해 +30,000% (곱연산, 301배)", cond:"어둠 속성 전용" },
    { id:"anc_rg_payeol", tier:"ancient", part:"ring", name:"파열", mult:16, pair:"anc_nk_pamyeol", desc:"기본 공격 시 파열 부여, 파열 적 피해 +1,500% (곱연산, 16배)", cond:"목걸이 '파멸'과 세트 장착 시 0티어" },
    { id:"anc_rg_geukui", tier:"ancient", part:"ring", name:"마법 극의", jobType:"mage", mult:151, desc:"10돌파 이상 스킬 피해 +15,000%", cond:"스킬 10돌파 이상" },
    { id:"anc_rg_gwaseong", tier:"ancient", part:"ring", name:"과성장", mult:100, desc:"첫 슬롯 영웅 레벨을 나머지 영웅 레벨 합×40으로 변경", cond:"엘리시아 1번 슬롯 배치" },
    // 반지 (영원 16)
    { id:"ete_rg_danil", tier:"eternal", part:"ring", name:"단일격", jobType:"reaper", mult:501, desc:"단일 타겟 룬 강타 피해 +50,000%", cond:"단일 타겟" },
    { id:"ete_rg_eunbit", tier:"eternal", part:"ring", name:"은빛 섬광", mult:501, desc:"텔포 쿨타임 50% 감소, 텔포 사용 후 5초간 룬 공격력 +50,000% (501배)", cond:"텔레포트 자동사용" },
    { id:"ete_rg_gwaseong", tier:"eternal", part:"ring", name:"과성장", mult:36111, elisiaBonus:6600000, desc:"첫 슬롯 영웅 레벨을 나머지 합×100으로 변경 (엘리시아+올3각 시 약 660만 배급 효율!)", cond:"엘리시아 1번 슬롯 + 영웅 올 3각" },
    { id:"ete_rg_somo", tier:"eternal", part:"ring", name:"소모", mult:501, desc:"룬 공격력 증폭 +50,000%", cond:"초당 10% 피해" },
    { id:"ete_rg_yeolsang", tier:"eternal", part:"ring", name:"열상", elem:"fire", mult:751, desc:"화상 적 불 속성 피해 +75,000% (751배)", cond:"화염 속성" },
    { id:"ete_rg_gwabuha", tier:"eternal", part:"ring", name:"과부하", elem:"light", mult:751, desc:"감전 적 번개 속성 피해 +75,000% (751배)", cond:"번개 속성" },
    { id:"ete_rg_gongpo", tier:"eternal", part:"ring", name:"공포", elem:"dark", mult:751, desc:"혼돈 적 어둠 속성 피해 +75,000% (751배)", cond:"어둠 속성" },
    { id:"ete_rg_payeol2", tier:"eternal", part:"ring", name:"파열 II", mult:126, pair:"ete_nk_pamyeol2", desc:"기본 공격 시 파열 II 부여, 피해 +12,500% (126배)", cond:"목걸이 '파멸 II'와 세트" },
    { id:"ete_rg_seongjwa", tier:"eternal", part:"ring", name:"성좌", mult:1501, desc:"별의 가호 30단계 이상 시 룬공 증폭 총 +150,000% (1,501배)", cond:"별의 가호 30단계 이상" },
    { id:"ete_rg_tongchal", tier:"eternal", part:"ring", name:"통찰", jobType:"mage", mult:1501, desc:"3각성 이상 스킬이 입히는 피해 총 +150,000% (1,501배)", cond:"장착 스킬 3각성 이상" },
    { id:"ete_rg_tongsol", tier:"eternal", part:"ring", name:"통솔", jobType:"lord", mult:1501, desc:"3각성 이상 영웅이 입히는 피해 총 +150,000% (1,501배)", cond:"장착 영웅 3각성 이상" },
    { id:"ete_rg_jeolje", tier:"eternal", part:"ring", name:"절제", mult:5001, desc:"룬 공격력 증폭 +500,000% (5,001배)", cond:"공격속도 10% 고정 페널티" },
 { id:"ete_rg_mageom", tier:"eternal", part:"ring", name:"마검의 칼날", mult:50001, pairReq:"ete_nk_mageom", desc:"모든 피해량 +5,000,000% (50,001배 곱연산)", cond:"목걸이 '마검의 손잡이'미장착 시 공격력 100 고정!"},
    { id:"ete_rg_hongyeom", tier:"eternal", part:"ring", name:"홍염", elem:"fire", mult:2501, desc:"'열상' 적 공격 시 불 속성 피해 +250,000% (2,501배)", cond:"불벼락 9돌파(열상) 필수" },
    { id:"ete_rg_chojeondo", tier:"eternal", part:"ring", name:"초전도", elem:"light", mult:2501, desc:"'과부하' 적 공격 시 번개 속성 피해 +250,000% (2,501배)", cond:"뇌전검무 9돌파(과부하) 필수" },
    { id:"ete_rg_jeolmang", tier:"eternal", part:"ring", name:"절망", elem:"dark", mult:2501, desc:"'공포' 적 공격 시 어둠 속성 피해 +250,000% (2,501배)", cond:"암흑붕괴 9돌파(공포) 필수" },
    // 반지 (불멸 13)
    { id:"imm_rg_seongjwa", tier:"immortal", part:"ring", name:"성좌", mult:16001, desc:"별의 가호 30단계 시 룬공 증폭 총 +1,600,000% (16,001배)", cond:"별의 가호 30단계 이상" },
    { id:"imm_rg_tongchal", tier:"immortal", part:"ring", name:"통찰", jobType:"mage", mult:16001, desc:"3각성 이상 스킬 피해 총 +1,600,000% (16,001배)", cond:"스킬 3각성 이상" },
    { id:"imm_rg_tongsol", tier:"immortal", part:"ring", name:"통솔", jobType:"lord", mult:16001, desc:"3각성 이상 영웅 피해 총 +1,600,000% (16,001배)", cond:"영웅 3각성 이상" },
    { id:"imm_rg_jeolje", tier:"immortal", part:"ring", name:"절제", mult:32001, desc:"룬 공격력 증폭 +3,200,000% (32,001배)", cond:"공격속도 10% 고정 페널티" },
    { id:"imm_rg_hongyeom", tier:"immortal", part:"ring", name:"홍염", elem:"fire", mult:24001, desc:"'열상' 적 불 속성 피해 +2,400,000% (24,001배)", cond:"불벼락 9돌파 필수" },
    { id:"imm_rg_chojeondo", tier:"immortal", part:"ring", name:"초전도", elem:"light", mult:24001, desc:"'과부하' 적 번개 속성 피해 +2,400,000% (24,001배)", cond:"뇌전검무 9돌파 필수" },
    { id:"imm_rg_jeolmang", tier:"immortal", part:"ring", name:"절망", elem:"dark", mult:24001, desc:"'공포' 적 어둠 속성 피해 +2,400,000% (24,001배)", cond:"암흑붕괴 9돌파 필수" },
 { id:"imm_rg_witch", tier:"immortal", part:"ring", name:"마녀의 반지", mult:250001, pairReq:"imm_nk_witch", desc:"모든 피해량 +25,000,000% (250,001배 곱연산, 세트 시 625억 배!)", cond:"목걸이 '마녀의 펜던트'미장착 시 방무 100 고정!"},
    { id:"imm_rg_daegi", tier:"immortal", part:"ring", name:"대기만성", mult:161161, desc:"룬공 증폭 16,000% × 모든 피해량 100,000% (전용 마법석 장착 시 2종 옵션 효율 제곱 증폭 ➔ 반지 종결!)", cond:"전투 10초 경과 (신화↑ 마법석 시 시작 풀스택)" },
    { id:"imm_rg_geukyeom", tier:"immortal", part:"ring", name:"극염", elem:"fire", mult:80001, desc:"3차 전직 버프 최대치일 때 불 속성 피해 +8,000,000% (80,001배)", cond:"화염 + 3차 버프 풀스택" },
    { id:"imm_rg_geuknoe", tier:"immortal", part:"ring", name:"극뇌", elem:"light", mult:80001, desc:"3차 전직 버프 최대치일 때 번개 속성 피해 +8,000,000% (80,001배)", cond:"번개 + 3차 버프 풀스택" },
    { id:"imm_rg_geukam", tier:"immortal", part:"ring", name:"극암", elem:"dark", mult:80001, desc:"3차 전직 버프 최대치일 때 어둠 속성 피해 +8,000,000% (80,001배)", cond:"어둠 + 3차 버프 풀스택" },
    { id:"imm_rg_mulyok", tier:"immortal", part:"ring", name:"물욕", mult:32001, desc:"보물던전 1 90단계 이상 시 룬공 증폭 총 +3,200,000% (32,001배)", cond:"보물던전 1 90단계 이상" },
    // 목걸이 (고대 16)
    { id:"anc_nk_yeobaek", tier:"ancient", part:"neck", name:"여백의 힘", jobType:"reaper", mult:31, desc:"빈 스킬 슬롯 1개당 강타 피해 +1,500%", cond:"빈 슬롯 필요" },
    { id:"anc_nk_eophwa", tier:"ancient", part:"neck", name:"업화", elem:"fire", mult:81, desc:"불 속성 피해 +8,000% (타 속성 -70%)", cond:"화염 전용" },
    { id:"anc_nk_cheonbeol", tier:"ancient", part:"neck", name:"천벌", elem:"light", mult:81, desc:"번개 속성 피해 +8,000% (타 속성 -70%)", cond:"번개 전용" },
    { id:"anc_nk_yeonok", tier:"ancient", part:"neck", name:"연옥", elem:"dark", mult:81, desc:"어둠 속성 피해 +8,000% (타 속성 -70%)", cond:"어둠 전용" },
    { id:"anc_nk_yeokjeon", tier:"ancient", part:"neck", name:"역전", mult:20, desc:"확률형 스킬 실패 시 발동확률 +100%", cond:"확률형 보조" },
    { id:"anc_nk_donghwa", tier:"ancient", part:"neck", name:"동화", mult:20, desc:"속성 공격 시 100% 상태이상 부여", cond:"상태이상 유틸" },
    { id:"anc_nk_cheonun", tier:"ancient", part:"neck", name:"천운", jobType:"mage", mult:25, desc:"스킬 발동 시 100% 확률 5회 발동", cond:"타수 유틸" },
    { id:"anc_nk_wonso", tier:"ancient", part:"neck", name:"원소 폭발", mult:61, desc:"속성 스킬 5번 사용 시 해당 속성 피해 +6,000%", cond:"10초 지속" },
    { id:"anc_nk_dolgyeok", tier:"ancient", part:"neck", name:"돌격대장", mult:121, desc:"죽었을 때 5초 부활 및 룬공 +12,000%", cond:"사망 시 5초 단발성" },
    { id:"anc_nk_apdo", tier:"ancient", part:"neck", name:"압도적 힘", mult:151, desc:"룬 공격력 500% 이상 시 룬공 증폭 +15,000%", cond:"룬 공격력 500% 이상" },
    { id:"anc_nk_pamyeol", tier:"ancient", part:"neck", name:"파멸", mult:1, pairWithRing:"anc_rg_payeol", pairMult:15001, desc:"파열 상태 적 공격 시 모든 피해 +1,500,000% (반지 '파열'과 세트 시 15,001배)", cond:"반지 '파열' 장착 필수" },
    { id:"anc_nk_geoin", tier:"ancient", part:"neck", name:"거인", mult:251, desc:"캐릭터 커지고 이속 -50%, 룬 공격력 증폭 +25,000% (251배)", cond:"이속 감소 주의" },
    { id:"anc_nk_soin", tier:"ancient", part:"neck", name:"소인", mult:251, desc:"캐릭터 작아지고 이속 +50%, 룬 공격력 증폭 +25,000% (251배)", cond:"무조건 발동 0티어" },
    { id:"anc_nk_hangye", tier:"ancient", part:"neck", name:"한계 돌파", jobType:"lord", mult:151, desc:"10돌파 이상 영웅 피해 +15,000%", cond:"영웅 10돌파 이상" },
    { id:"anc_nk_wonsoron", tier:"ancient", part:"neck", name:"원소론", jobType:"mage", mult:181, desc:"4종류 속성 스킬 장착 시 룬 스킬 피해 +18,000%", cond:"4속성(무/화/번/어) 스킬 장착" },
    { id:"anc_nk_chowol", tier:"ancient", part:"neck", name:"초월자", jobType:"reaper", mult:181, desc:"대낫 초월 총합 120 이상 시 룬 강타 피해 +18,000%", cond:"대낫 초월 합 120 이상" },
    // 목걸이 (영원 17)
    { id:"ete_nk_yeobaek", tier:"eternal", part:"neck", name:"여백의 힘", jobType:"reaper", mult:401, desc:"비어있는 스킬 슬롯 1개당 룬 강타 피해량 +20,000% (2칸 시 40,000%)", cond:"빈 스킬 슬롯 필요" },
    { id:"ete_nk_yeokjeon", tier:"eternal", part:"neck", name:"역전", mult:50, desc:"확률형 스킬 발동 실패할 때마다 발동 확률 +100%", cond:"확률형 보정 유틸" },
    { id:"ete_nk_cheonun", tier:"eternal", part:"neck", name:"천운", jobType:"mage", mult:70, desc:"스킬 발동 시 100% 확률로 7회 발동", cond:"스킬 다단히트 유틸" },
    { id:"ete_nk_apdo", tier:"eternal", part:"neck", name:"압도적 힘", mult:351, desc:"룬공 500% 이상 시 룬공 증폭 +35,000%", cond:"룬공 500% 이상" },
    { id:"ete_nk_wonsoron", tier:"eternal", part:"neck", name:"원소론", jobType:"mage", mult:601, desc:"4속성 스킬 장착 시 룬 스킬 피해 +60,000%", cond:"4속성 스킬" },
    { id:"ete_nk_chowol", tier:"eternal", part:"neck", name:"초월자", jobType:"reaper", mult:601, desc:"대낫 초월 120 이상 시 강타 피해 +60,000%", cond:"대낫 초월 120" },
    { id:"ete_nk_wonso", tier:"eternal", part:"neck", name:"원소 폭발", mult:501, desc:"속성 스킬 5회 시 속성 피해 +50,000%", cond:"10초 지속" },
    { id:"ete_nk_geoin", tier:"eternal", part:"neck", name:"거인", mult:751, desc:"룬 공격력 증폭 +75,000% (751배), 이속 -50%", cond:"이속 감소" },
    { id:"ete_nk_soin", tier:"eternal", part:"neck", name:"소인", mult:751, desc:"룬 공격력 증폭 +75,000% (751배), 이속 +50%", cond:"조건 없음" },
    { id:"ete_nk_pamyeol2", tier:"eternal", part:"neck", name:"파멸 II", mult:200, pairWithRing:"ete_rg_payeol2", pairMult:25001, desc:"파열 II 적 모든 피해 +2,500,000% (25,001배)", cond:"반지 '파열 II'와 세트 착용 필수" },
 { id:"ete_nk_mageom", tier:"eternal", part:"neck", name:"마검의 손잡이", mult:5001, pairReq:"ete_rg_mageom", desc:"모든 피해량 +500,000% (5,001배 곱연산, 반지 '마검의 칼날'페널티 해제)", cond:"반지 '마검의 칼날'과 세트 장착 필수!"},
    { id:"ete_nk_wolgwang", tier:"eternal", part:"neck", name:"월광", mult:2501, desc:"달의 가호 30단계 시 룬공 증폭 총 +250,000% (2,501배)", cond:"달의 가호 30단계 이상" },
    { id:"ete_nk_pokju", tier:"eternal", part:"neck", name:"폭주", mult:2001, desc:"매초 룬공 증폭 20,000% (최대 +200,000%, 2,001배)", cond:"10초 경과 풀스택" },
    { id:"ete_nk_jiwon", tier:"eternal", part:"neck", name:"지원", mult:1501, desc:"길드 일반 기부 시 룬공 증폭 +150,000% (1,501배)", cond:"매일 길드 일반 기부 필수" },
    { id:"ete_nk_wanryeok", tier:"eternal", part:"neck", name:"완력", mult:5001, desc:"룬 공격력 증폭 +500,000% (5,001배)", cond:"영웅 공격속도 70% 감소" },
    { id:"ete_nk_geosin", tier:"eternal", part:"neck", name:"거신병", jobType:"lord", mult:5001, desc:"첫 슬롯 영웅 3각성 시 영웅 스킬 피해 +500,000% (5,001배)", cond:"첫 슬롯 영웅 3각성" },
    { id:"ete_nk_nanta", tier:"eternal", part:"neck", name:"난타", jobType:"reaper", mult:5001, desc:"공속 +50%, 룬 강타 피해량 +500,000% (5,001배)", cond:"강타 필요 타수 5배 증가" },
    // 목걸이 (불멸 12)
    { id:"imm_nk_geoin", tier:"immortal", part:"neck", name:"거인", mult:16001, desc:"룬 공격력 증폭 +1,600,000% (16,001배)", cond:"이속 50% 감소" },
    { id:"imm_nk_soin", tier:"immortal", part:"neck", name:"소인", mult:16001, desc:"룬 공격력 증폭 +1,600,000% (16,001배)", cond:"이속 50% 증가" },
    { id:"imm_nk_wolgwang", tier:"immortal", part:"neck", name:"월광", mult:16001, desc:"달의 가호 30단계 시 룬공 증폭 총 +1,600,000% (16,001배)", cond:"달의 가호 30단계 이상" },
    { id:"imm_nk_wanryeok", tier:"immortal", part:"neck", name:"완력", mult:24001, desc:"룬 공격력 증폭 +2,400,000% (24,001배)", cond:"영웅 공속 70% 감소" },
    { id:"imm_nk_geosin", tier:"immortal", part:"neck", name:"거신병", jobType:"lord", mult:24001, desc:"첫 슬롯 영웅 3각 시 영웅 스킬 피해 +2,400,000% (24,001배)", cond:"첫 슬롯 영웅 3각성" },
    { id:"imm_nk_nanta", tier:"immortal", part:"neck", name:"난타", jobType:"reaper", mult:24001, desc:"강타 필요 타수 5배, 공속 +50%, 룬 강타 피해 +2,400,000% (24,001배)", cond:"강타 타수 5배 페널티 주의" },
 { id:"imm_nk_witch", tier:"immortal", part:"neck", name:"마녀의 펜던트", mult:250001, pairReq:"imm_rg_witch", desc:"모든 피해량 +25,000,000% (250,001배 곱연산, 세트 시 625억 배!)", cond:"반지 '마녀의 반지'미장착 시 방무 피해 100 고정!"},
    { id:"imm_nk_yonggisa", tier:"immortal", part:"neck", name:"용기사", mult:160001, desc:"드래곤 탑승 및 승급 3단계 시 모든 피해량 총 +16,000,000% (160,001배)", cond:"드래곤 승급 3단계 이상" },
    { id:"imm_nk_geomap", tier:"immortal", part:"neck", name:"검압", jobType:"reaper", mult:80001, desc:"강타 필요 타수 3 고정 + 룬 강타 피해 +8,000,000% (80,001배)", cond:"대사신(강타) 전용" },
    { id:"imm_nk_yeongchang", tier:"immortal", part:"neck", name:"영창", jobType:"mage", mult:80001, desc:"스킬 7개 이상 장착 시 룬 스킬 피해량 총 +8,000,000% (80,001배)", cond:"아크메이지(스킬 7개) 전용" },
    { id:"imm_nk_gunjip", tier:"immortal", part:"neck", name:"군집", jobType:"lord", mult:80001, desc:"영웅 6개 이상 장착 시 룬 영웅 스킬 피해량 총 +8,000,000% (80,001배)", cond:"팬텀(영웅 6명) 전용" },
    { id:"imm_nk_tamyok", tier:"immortal", part:"neck", name:"탐욕", mult:32001, desc:"보물던전 2 35단계 이상 시 룬공 증폭 총 +3,200,000% (32,001배)", cond:"보물던전 2 35단계 이상" },
    // 엠블렘 (고대 13)
    { id:"anc_em_chosim", tier:"ancient", part:"emblem", name:"초심", mult:580, desc:"장착된 패시브 효과 +1,500% 증가 (전 직업 0티어)", cond:"조건 없음" },
    { id:"anc_em_pyochul", tier:"ancient", part:"emblem", name:"표출", jobType:"lord", mult:181, desc:"영웅 돌파 10회당 영웅 스킬 피해 증폭 +600%", cond:"영웅 총 돌파 수 비례" },
    { id:"anc_em_bunchul", tier:"ancient", part:"emblem", name:"분출", jobType:"mage", mult:199, desc:"스킬 돌파 10회당 룬 스킬 피해 증폭 +600% (최대 약 19,800%)", cond:"스킬 총 돌파 수 비례" },
    { id:"anc_em_dongbanja", tier:"ancient", part:"emblem", name:"동반자", jobType:"lord", mult:226, desc:"신화 영웅 1칸당 영웅 스킬 피해 증폭 +3,750% (6칸 시 22,500%)", cond:"신화 영웅 장착" },
    { id:"anc_em_bijeonseo", tier:"ancient", part:"emblem", name:"비전서", jobType:"mage", mult:181, desc:"신화 스킬 1칸당 룬 스킬 피해 증폭 +3,000% (6칸 시 18,000%)", cond:"신화 스킬 장착" },
    { id:"anc_em_paswae", tier:"ancient", part:"emblem", name:"파쇄", mult:51, desc:"공격 시 5초간 방어도 무시 2.5% 증가 (최대 +50%)", cond:"방무 보조 유틸" },
    { id:"anc_em_manaflow", tier:"ancient", part:"emblem", name:"마나의흐름", jobType:"mage", mult:60, desc:"기본 공격 시 50% 확률로 장착된 스킬 랜덤 1회 발동", cond:"평타 기반 스킬 유틸" },
    { id:"anc_em_gathin", tier:"ancient", part:"emblem", name:"갇힌 운명", jobType:"mage", mult:200, desc:"강타 봉인, 룬 공격력 증폭 +180,000%", cond:"강타 봉인 페널티" },
    { id:"anc_em_singyeongji", tier:"ancient", part:"emblem", name:"신의 경지", mult:301, desc:"전직 60렙 이상 시 고대룬 공증 +30,000% (301배)", cond:"전직 레벨 60 이상" },
    { id:"anc_em_gogohak", tier:"ancient", part:"emblem", name:"고고학", mult:601, desc:"고대 장비 12개 이상 보유 시 고대룬 공격력 증폭 +60,000% (601배)", cond:"고대 장비 총 12개 보유" },
    { id:"anc_em_gwangjang", tier:"ancient", part:"emblem", name:"광장 공포", mult:406, desc:"고대룬 공증 +45,000% (보스전 1명 기준 40,500%, 406배)", cond:"주변 적 1명당 감소" },
    { id:"anc_em_mumoham", tier:"ancient", part:"emblem", name:"무모함", mult:151, desc:"고대룬 공증 +15,000% (151배)", cond:"회복 불가능 페널티" },
    { id:"anc_em_ganpa", tier:"ancient", part:"emblem", name:"간파", mult:151, desc:"룬보스 무적 무시, 고대룬 공증 +15,000% (151배)", cond:"룬 던전 돌파용 필수" },
    // 엠블렘 (영원 13)
    { id:"ete_em_pyochul", tier:"eternal", part:"emblem", name:"표출", jobType:"lord", mult:1651, desc:"영웅 돌파 10회당 영웅 피해 증폭 +5,500%", cond:"영웅 돌파 비례" },
    { id:"ete_em_bunchul", tier:"eternal", part:"emblem", name:"분출", jobType:"mage", mult:1651, desc:"스킬 돌파 10회당 스킬 피해 증폭 +5,500%", cond:"스킬 돌파 비례" },
    { id:"ete_em_dongbanja", tier:"eternal", part:"emblem", name:"동반자", jobType:"lord", mult:3301, desc:"신화 영웅 1칸당 영웅 피해 증폭 +55,000%", cond:"신화 영웅 6칸" },
    { id:"ete_em_bijeonseo", tier:"eternal", part:"emblem", name:"비전서", jobType:"mage", mult:2641, desc:"신화 스킬 1칸당 스킬 피해 증폭 +44,000%", cond:"신화 스킬 6칸" },
    { id:"ete_em_singyeongji", tier:"eternal", part:"emblem", name:"신의 경지", mult:4501, desc:"전직 60렙 이상 시 고대룬 공증 +450,000%", cond:"전직 60렙 이상" },
    { id:"ete_em_gogohak", tier:"eternal", part:"emblem", name:"고고학", mult:4501, desc:"고대 장비 12개 이상 시 고대룬 공증 +450,000%", cond:"고대 장비 12개" },
    { id:"ete_em_gwangjang", tier:"eternal", part:"emblem", name:"광장 공포", mult:4051, desc:"고대룬 공증 +450,000% (적 1명당 4.5만 감소)", cond:"보스전 전용" },
    { id:"ete_em_ganpa", tier:"eternal", part:"emblem", name:"간파", mult:3001, desc:"룬보스 무적 무시, 고대룬 공증 +300,000%", cond:"룬보스 무적 파훼용" },
    { id:"ete_em_jedan", tier:"eternal", part:"emblem", name:"제단", mult:1, pairWithAbyss:"ete_ab_jemul", pairMult:500001, desc:"심연장식 '제물' 장착 시 영원 룬 공격력 증폭 +50,000,000% (500,001배!)", cond:"심연장식 '제물'과 세트 필수" },
    { id:"ete_em_jeongryeong", tier:"eternal", part:"emblem", name:"정령의힘", mult:22501, desc:"장착된 모든 정령 돌파 25 이상 시 영원룬 공증 +2,250,000% (22,501배)", cond:"장착 정령 전원 25돌파 이상" },
    { id:"ete_em_gwonwi", tier:"eternal", part:"emblem", name:"권위", mult:11251, desc:"불멸 문장 장착 시 영원룬 공증 누적 총 +1,125,000%", cond:"영원/불멸 문장 장착" },
    { id:"ete_em_jeoljeong", tier:"eternal", part:"emblem", name:"절정", mult:22501, desc:"레벨 25,000 달성 시 영원룬 공증 누적 총 +2,250,000% (22,501배)", cond:"캐릭터 레벨 22,000 ~ 25,000" },
    { id:"ete_em_golem", tier:"eternal", part:"emblem", name:"골렘화", mult:15001, desc:"룬골렘 변신, 영원룬 공증 +1,500,000% (15,001배)", cond:"룬던전 결계석 체력 1 고정 주의" },
    // 엠블렘 (불멸 11)
    { id:"imm_em_singyeongji", tier:"immortal", part:"emblem", name:"신의 경지", mult:150001, desc:"전직 80렙 이상 시 불멸룬 공증 +15,000,000% (15만 배)", cond:"전직 80레벨 이상" },
    { id:"imm_em_gwangjang", tier:"immortal", part:"emblem", name:"광장 공포", mult:150001, desc:"불멸룬 공증 +15,000,000% (적 1명당 150만% 감소)", cond:"보스전 전용" },
    { id:"imm_em_ganpa", tier:"immortal", part:"emblem", name:"간파", mult:225001, desc:"룬보스 무적 무시, 불멸룬 공증 +22,500,000% (22.5만 배)", cond:"룬보스 무적 무시" },
    { id:"imm_em_jeongryeong", tier:"immortal", part:"emblem", name:"정령의힘", mult:300001, desc:"모든 정령 돌파 30 이상 시 불멸룬 공증 +30,000,000% (30만 배)", cond:"장착 정령 전원 30돌파" },
    { id:"imm_em_jeoljeong", tier:"immortal", part:"emblem", name:"절정", mult:450001, desc:"레벨 25,000 달성 시 불멸룬 공증 총 +45,000,000% (45만 배)", cond:"레벨 25,000 달성" },
    { id:"imm_em_golem", tier:"immortal", part:"emblem", name:"골렘화", mult:450001, desc:"룬골렘 변신, 불멸룬 공증 +45,000,000% (45만 배)", cond:"룬던전 결계석 체력 1 고정" },
    { id:"imm_em_day", tier:"immortal", part:"emblem", name:"영원의 순환:낮", mult:1, soloMult:2500001, pairWithAbyss:"imm_ab_night", pairMult:37500001, desc:"'영원의 순환:밤' 장착 시 영구 지속 모든 피해량 총 +3,750,000,000% (단독 사용 시 5초 제한)", cond:"심연장식 '영원의 순환:밤'과 세트 필수" },
    { id:"imm_em_boseok", tier:"immortal", part:"emblem", name:"보석학", mult:22000001, desc:"기본 불멸룬 공증 +1억% · 고대 보석 5/10/15개 시 +3억/+6억/+12억% 추가 (총 22억% · 단독 1티어)", cond:"기본 1억% (고대 보석 5/10/15개 누적 +21억%)" },
    { id:"imm_em_samsingi", tier:"immortal", part:"emblem", name:"삼신기", mult:1500001, desc:"영원 대낫/오브/장식 보유 1개당 불멸룬 공증 5천만% (3개 시 150만 배)", cond:"영원 무기 3종 보유" },
    { id:"imm_em_wonron", tier:"immortal", part:"emblem", name:"원론", mult:1200001, desc:"장착 고대 패시브 돌파 40 이상 시 불멸룬 공증 총 +120,000,000% (120만 배)", cond:"고대 패시브 돌파 합 40 이상" },
    { id:"imm_em_myeongseong", tier:"immortal", part:"emblem", name:"명성", mult:750001, desc:"불멸 등급 이상 칭호 장착 시 불멸룬 공증 +75,000,000% (75만 배)", cond:"불멸 칭호 장착" },
    // 심연장식 (고대 10)
    { id:"anc_ab_danryeon", tier:"ancient", part:"abyss", name:"단련", mult:101, desc:"심연장식 룬 공격력 +10,000%", cond:"조건 없음" },
    { id:"anc_ab_goyang", tier:"ancient", part:"abyss", name:"고양", mult:101, desc:"심연장식 레벨 20 이상 시 룬공 +10,000%", cond:"심연장식 Lv.20 이상" },
    { id:"anc_ab_deungban", tier:"ancient", part:"abyss", name:"등반가", mult:151, desc:"일반 스테이지 진행 시 심연장식 룬공 +15,000% (151배)", cond:"일반 스테이지만 적용" },
    { id:"anc_ab_tamheom", tier:"ancient", part:"abyss", name:"탐험가", mult:151, desc:"던전 진행 시 심연장식 룬공 +15,000% (151배)", cond:"던전에서만 적용" },
    { id:"anc_ab_gwansok", tier:"ancient", part:"abyss", name:"광속", mult:161, desc:"이속 10%당 심연장식 룬공 800% (최대 +16,000%, 161배)", cond:"이동속도 200% 이상" },
    { id:"anc_ab_gwangpung", tier:"ancient", part:"abyss", name:"광풍", mult:161, desc:"공속 10%당 심연장식 룬공 1,600% (최대 +16,000%, 161배)", cond:"공격속도 100% 이상" },
    { id:"anc_ab_myeongpum", tier:"ancient", part:"abyss", name:"명품", mult:201, desc:"장착 전설 이상 심연장식 1개당 룬공 +5,000% (4개 시 20,000%)", cond:"전설 이상 심연장식 장착" },
    { id:"anc_ab_gaecheok", tier:"ancient", part:"abyss", name:"개척자", mult:101, desc:"이계 30회 + 명계 15회 정찰 시 심연장식 룬공 총 +10,000%", cond:"이계/명계 정찰" },
    { id:"anc_ab_singaho", tier:"ancient", part:"abyss", name:"신의 가호", mult:101, desc:"수호신 10돌파 및 잠재 200 이상 시 심연장식 룬공 총 +10,000%", cond:"수호신 10돌파" },
    { id:"anc_ab_jeongryeong", tier:"ancient", part:"abyss", name:"정령 조화", mult:101, desc:"정령 시너지 300 이상 시 심연장식 룬공 총 +10,000%", cond:"정령 시너지 300점" },
    // 심연장식 (영원 15)
    { id:"ete_ab_danryeon", tier:"eternal", part:"abyss", name:"단련", mult:201, desc:"심연장식 룬공 +20,000%", cond:"조건 없음" },
    { id:"ete_ab_goyang", tier:"eternal", part:"abyss", name:"고양", mult:201, desc:"심연장식 20렙 이상 시 +20,000%", cond:"Lv.20 이상" },
    { id:"ete_ab_deungban", tier:"eternal", part:"abyss", name:"등반가", mult:301, desc:"스테이지 진행 시 룬공 +30,000%", cond:"스테이지 전용" },
    { id:"ete_ab_tamheom", tier:"eternal", part:"abyss", name:"탐험가", mult:301, desc:"던전 진행 시 룬공 +30,000%", cond:"던전 전용" },
    { id:"ete_ab_gwansok", tier:"eternal", part:"abyss", name:"광속", mult:501, desc:"이속 비례 심연장식 룬공 최대 +50,000%", cond:"이속 200% 이상" },
    { id:"ete_ab_gwangpung", tier:"eternal", part:"abyss", name:"광풍", mult:501, desc:"공속 비례 심연장식 룬공 최대 +50,000%", cond:"공속 100% 이상" },
    { id:"ete_ab_myeongpum", tier:"eternal", part:"abyss", name:"명품", mult:501, desc:"전설 이상 심연장식 1개당 +12,500% (최대 50,000%)", cond:"심연장식 4부위" },
    { id:"ete_ab_gaecheok", tier:"eternal", part:"abyss", name:"개척자", mult:1001, desc:"이계 30회 + 명계 15회 시 룬공 총 +100,000% (1,001배)", cond:"이계/명계 정찰" },
    { id:"ete_ab_singaho", tier:"eternal", part:"abyss", name:"신의 가호", mult:1001, desc:"수호신 10돌 + 잠재 200 시 룬공 총 +100,000% (1,001배)", cond:"수호신 조건" },
    { id:"ete_ab_jeongryeong", tier:"eternal", part:"abyss", name:"정령 조화", mult:1001, desc:"정령 시너지 300 이상 시 룬공 총 +100,000% (1,001배)", cond:"정령 시너지 300점" },
    { id:"ete_ab_simyeonjeongbok", tier:"eternal", part:"abyss", name:"심연 정복자", mult:1001, desc:"태초의 심연 40단계 시 룬공 총 +100,000% (1,001배)", cond:"태초의 심연 40단계" },
    { id:"ete_ab_jemul", tier:"eternal", part:"abyss", name:"제물", mult:1, pairWithEmblem:"ete_em_jedan", pairMult:40001, desc:"엠블렘 '제단' 장착 시 심연장식 룬공 +4,000,000% (40,001배!)", cond:"엠블렘 '제단'과 세트 필수" },
    { id:"ete_ab_jeoju", tier:"eternal", part:"abyss", name:"저주", mult:2001, desc:"공격 시 화상/감전/혼돈 부여, 심연장식 룬공 +200,000% (2,001배)", cond:"상태이상 3종 자동 부여" },
    { id:"ete_ab_jeongbok", tier:"eternal", part:"abyss", name:"정복자", mult:2001, desc:"스테이지 챕터 400 이상 시 심연장식 룬공 총 +200,000% (2,001배)", cond:"스테이지 400챕터 이상" },
    { id:"ete_ab_simyeonjohwa", tier:"eternal", part:"abyss", name:"심연 조화", mult:2001, desc:"심연장식 시너지 30 이상 시 룬공 총 +200,000% (2,001배)", cond:"심연장식 시너지 30 이상" },
    // 심연장식 (불멸 14)
    { id:"imm_ab_goyang", tier:"immortal", part:"abyss", name:"고양", mult:150001, desc:"심연장식 40렙 이상 시 +15,000,000% (15만 배)", cond:"심연장식 Lv.40 이상" },
    { id:"imm_ab_gwansok", tier:"immortal", part:"abyss", name:"광속", mult:120001, desc:"이속 비례 최대 +12,000,000% (12만 배)", cond:"이속 200% 이상" },
    { id:"imm_ab_gwangpung", tier:"immortal", part:"abyss", name:"광풍", mult:150001, desc:"공속 비례 최대 +15,000,000% (15만 배)", cond:"공속 100% 이상" },
    { id:"imm_ab_singaho", tier:"immortal", part:"abyss", name:"신의 가호", mult:225001, desc:"수호신 조건 달성 시 총 +22,500,000% (22.5만 배)", cond:"수호신 10돌 + 잠재 200" },
    { id:"imm_ab_jeongryeong", tier:"immortal", part:"abyss", name:"정령 조화", mult:225001, desc:"정령 시너지 300 이상 시 총 +22,500,000% (22.5만 배)", cond:"정령 시너지 300점" },
    { id:"imm_ab_simyeonjeongbok", tier:"immortal", part:"abyss", name:"심연 정복자", mult:225001, desc:"태초의 심연 40단계 시 총 +22,500,000% (22.5만 배)", cond:"태초의 심연 40단계" },
    { id:"imm_ab_jeongbok", tier:"immortal", part:"abyss", name:"정복자", mult:300001, desc:"챕터 400 이상 시 룬공 총 +30,000,000% (30만 배)", cond:"스테이지 400챕터 이상" },
    { id:"imm_ab_simyeonjohwa", tier:"immortal", part:"abyss", name:"심연 조화", mult:300001, desc:"심연장식 시너지 30 이상 시 총 +30,000,000% (30만 배)", cond:"심연장식 시너지 30" },
    { id:"imm_ab_night", tier:"immortal", part:"abyss", name:"영원의 순환:밤", mult:500001, pairWithEmblem:"imm_em_day", pairMult:3750001, desc:"'영원의 순환:낮' 장착 시 영구 지속 모든 피해량 총 +375,000,000% (단독 5,000만% · 세트 140조 배!)", cond:"엠블렘 '영원의 순환:낮'과 세트 권장" },
    { id:"imm_ab_gaehwa", tier:"immortal", part:"abyss", name:"개화", mult:1500001, desc:"룬 획득 후 출석 10일 달성 시 심연장식 룬공 +150,000,000% (150만 배)", cond:"획득 후 10일 출석" },
    { id:"imm_ab_simyeondolpa", tier:"immortal", part:"abyss", name:"심연 돌파", mult:1200001, desc:"고대 이상 심연장식(해/별/달/숲) 1개당 3천만% (4개 시 +120,000,000%, 120만 배)", cond:"고대 심연장식 개수 비례" },
    { id:"imm_ab_geukhan", tier:"immortal", part:"abyss", name:"극한의 저력", mult:1200001, desc:"고대 패시브 각성 합계 6 이상 시 룬공 +120,000,000% (120만 배)", cond:"고대 패시브 각성 합 6 이상" },
    { id:"imm_ab_jeoju2", tier:"immortal", part:"abyss", name:"저주 II", mult:1200001, noBleedMult:400001, desc:"화상/감전/혼돈 부여 + 룬공 4천만% (출혈 부여 시 총 +120,000,000%, 120만 배)", cond:"스킬 '크림슨 웨이브(출혈)' 착용 시 풀배율" },
    { id:"imm_ab_goldcard", tier:"immortal", part:"abyss", name:"골드 카드", mult:750001, desc:"신화 몬스터카드 3개 이상 장착 시 룬공 +75,000,000% (75만 배)", cond:"신화 몬스터카드 3개 이상" },
    // 무기 (고대 8)
    { id:"anc_wp_jaeryeon", tier:"ancient", part:"weapon", name:"재련", wCat:"atk", val:100000, desc:"무기 룬 공격력 +100,000%", cond:"조건 없음" },
    { id:"anc_wp_bunsin", tier:"ancient", part:"weapon", name:"분신", wCat:"atk", val:100000, desc:"무기 룬 공격력 +100,000%, 영웅 외형 내 캐릭터로 변경", cond:"조건 없음" },
    { id:"anc_wp_sunpung", tier:"ancient", part:"weapon", name:"순풍", wCat:"atk", val:200000, desc:"무기 룬공 +200,000% (홀수일 텔포쿨감 / 짝수일 이속증가)", cond:"조건 없음" },
    { id:"anc_wp_jangjeon", tier:"ancient", part:"weapon", name:"장전", wCat:"atk", val:200000, desc:"고대 코어 3개 이상 장착 시 무기 룬공 +200,000%", cond:"소울커넥트 고대 코어 3개" },
    { id:"anc_wp_gwajil", tier:"ancient", part:"weapon", name:"과질량", wCat:"atk", val:300000, desc:"대낫 크기 3배, 무기 룬 공격력 +300,000%", cond:"조건 없음" },
    { id:"anc_wp_gwapohwa", tier:"ancient", part:"weapon", name:"과포화", wCat:"atk", val:300000, desc:"오브 크기 3배, 무기 룬 공격력 +300,000%", cond:"조건 없음" },
    { id:"anc_wp_gwasiyok", tier:"ancient", part:"weapon", name:"과시욕", wCat:"atk", val:300000, desc:"장식 크기 3배, 무기 룬 공격력 +300,000%", cond:"조건 없음" },
    { id:"anc_wp_ilgidang", tier:"ancient", part:"weapon", name:"일기당천", wCat:"atk", val:300000, desc:"룬 던전 150단계 1인 클리어 시 무기 룬공 +300,000%", cond:"룬던전 150단계 솔로 클리어" },
    // 무기 (영원 9)
    { id:"ete_wp_jaeryeon", tier:"eternal", part:"weapon", name:"재련", wCat:"atk", val:200000, desc:"무기 룬공 +200,000%", cond:"조건 없음" },
    { id:"ete_wp_bunsin", tier:"eternal", part:"weapon", name:"분신", wCat:"atk", val:200000, desc:"무기 룬공 +200,000%", cond:"조건 없음" },
    { id:"ete_wp_sunpung", tier:"eternal", part:"weapon", name:"순풍", wCat:"atk", val:400000, desc:"무기 룬공 +400,000%", cond:"조건 없음" },
    { id:"ete_wp_jangjeon", tier:"eternal", part:"weapon", name:"장전", wCat:"atk", val:400000, desc:"고대 코어 3개 이상 시 무기 룬공 +400,000%", cond:"고대 코어 3개" },
    { id:"ete_wp_gwajil", tier:"eternal", part:"weapon", name:"과질량", wCat:"atk", val:600000, desc:"대낫 크기 3배, 무기 룬공 +600,000%", cond:"조건 없음" },
    { id:"ete_wp_gwapohwa", tier:"eternal", part:"weapon", name:"과포화", wCat:"atk", val:600000, desc:"오브 크기 3배, 무기 룬공 +600,000%", cond:"조건 없음" },
    { id:"ete_wp_gwasiyok", tier:"eternal", part:"weapon", name:"과시욕", wCat:"atk", val:600000, desc:"장식 크기 3배, 무기 룬공 +600,000%", cond:"조건 없음" },
    { id:"ete_wp_ilgidang", tier:"eternal", part:"weapon", name:"일기당천", wCat:"atk", val:600000, desc:"룬던전 150단계 1인 클리어 시 무기 룬공 +600,000%", cond:"룬던전 150단계 솔클" },
    { id:"ete_wp_byeondeok", tier:"eternal", part:"weapon", name:"변덕", wCat:"atk", val:1000000, reaperExtra:2.5, desc:"무기 룬공 +1,000,000%, 강타 50% 확률 피해 5배 / 50% 불발", cond:"대사신(강타) 고효율" },
    // 무기 (불멸 15)
    { id:"imm_wp_jaeryeon", tier:"immortal", part:"weapon", name:"재련", wCat:"atk", val:5500000, desc:"무기 룬공 +5,500,000% (55,001배)", cond:"조건 없음" },
    { id:"imm_wp_bunsin", tier:"immortal", part:"weapon", name:"분신", wCat:"atk", val:5500000, desc:"무기 룬공 +5,500,000% (55,001배)", cond:"조건 없음" },
    { id:"imm_wp_sunpung", tier:"immortal", part:"weapon", name:"순풍", wCat:"atk", val:11000000, desc:"무기 룬공 +11,000,000% (110,001배)", cond:"조건 없음" },
    { id:"imm_wp_jangjeon", tier:"immortal", part:"weapon", name:"장전", wCat:"atk", val:11000000, desc:"고대 코어 3개 장착 시 무기 룬공 +11,000,000% (110,001배)", cond:"고대 코어 3개" },
    { id:"imm_wp_gwajil", tier:"immortal", part:"weapon", name:"과질량", wCat:"atk", val:16500000, desc:"대낫 크기 3배, 무기 룬공 +16,500,000% (165,001배)", cond:"조건 없음" },
    { id:"imm_wp_gwapohwa", tier:"immortal", part:"weapon", name:"과포화", wCat:"atk", val:16500000, desc:"오브 크기 3배, 무기 룬공 +16,500,000% (165,001배)", cond:"조건 없음" },
    { id:"imm_wp_gwasiyok", tier:"immortal", part:"weapon", name:"과시욕", wCat:"atk", val:16500000, desc:"장식 크기 3배, 무기 룬공 +16,500,000% (165,001배)", cond:"조건 없음" },
    { id:"imm_wp_ilgidang", tier:"immortal", part:"weapon", name:"일기당천", wCat:"atk", val:16500000, desc:"룬던전 150단계 1인 클리어 시 무기 룬공 +16,500,000% (165,001배)", cond:"룬던전 150단계 솔클" },
    { id:"imm_wp_byeondeok", tier:"immortal", part:"weapon", name:"변덕", wCat:"atk", val:27500000, desc:"무기 룬공 +27,500,000% (275,001배), 강타 50% 5배 / 50% 불발", cond:"사신 기준 1티어 효율" },
    { id:"imm_wp_sujip", tier:"immortal", part:"weapon", name:"수집", wCat:"atk", val:88000000, desc:"불멸 룬 10종마다 무기 룬공 1,100만% (80종 시 +88,000,000%, 880,001배)", cond:"획득 불멸 룬 80종 이상" },
    { id:"imm_wp_geuk_scythe", tier:"immortal", part:"weapon", name:"극련:대낫", wCat:"dmg", val:27500000, desc:"영원 대낫 연마 15 이상 시 모든 피해량 총 +27,500,000% (275,001배 곱연산)", cond:"영원 대낫 연마 15단계 이상" },
    { id:"imm_wp_geuk_orb", tier:"immortal", part:"weapon", name:"극련:오브", wCat:"dmg", val:27500000, desc:"영원 오브 연마 15 이상 시 모든 피해량 총 +27,500,000% (275,001배 곱연산)", cond:"영원 오브 연마 15단계 이상" },
    { id:"imm_wp_geuk_acc", tier:"immortal", part:"weapon", name:"극련:장식", wCat:"dmg", val:27500000, desc:"영원 장식 연마 15 이상 시 모든 피해량 총 +27,500,000% (275,001배 곱연산)", cond:"영원 장식 연마 15단계 이상" },
    { id:"imm_wp_totem", tier:"immortal", part:"weapon", name:"토테미즘", wCat:"dmg", val:100000000, desc:"전투 5초 후 토템 소환, 모든 피해량 +100,000,000% (1,000,001배 곱연산)", cond:"전투 시작 5초 후 발동 (종결 0티어)" },
    { id:"imm_wp_wanbyeok", tier:"immortal", part:"weapon", name:"완벽 추구", wCat:"dmg", val:80000000, desc:"영원 장비 3종 연마 합 35 이상 시 모든 피해량 +80,000,000% (800,001배 곱연산)", cond:"영원 대낫+오브+장식 연마 합계 35 이상" }
  ];

  function openRuneHelperView() {
    const _ec = document.getElementById("mode_encyclopedia_container"); if (_ec) _ec.style.display = "none";
    const _sd = document.getElementById("mode_stage_diag_container"); if (_sd) _sd.style.display = "none";
    document.getElementById("mode_deep_container").style.display = "none";
    document.getElementById("mode_guides_container").style.display = "none";
    document.getElementById("mode_newbie_container").style.display = "block";
    document.getElementById("newbie_calc_view").style.display = "none";
    document.getElementById("newbie_rune_view").style.display = "block";

    document.getElementById("floating_back_btn").style.display = "flex";
    document.getElementById("floating_guide_btn").style.display = "flex";
    document.getElementById("floating_back_text").innerText = "도우미 모음으로 돌아가기";
    setFloatingGuideContext('rune', '룬 & 마법석 도우미');

    renderRuneHelperAccordions();
    calculateBestRuneLoadout();
    maybeOpenHelperCondModal('rune');
  }

  function switchRuneTierTab(tier) {
    currentRuneTierTab = tier;
    ['ancient', 'eternal', 'immortal'].forEach(t => {
      const btn = document.getElementById('rtab_' + t);
      if (btn) btn.className = 'rune-tier-tab' + (t === tier ? ' active-' + t : '');
    });
    renderRuneHelperAccordions();
  }

  function toggleRuneOwned(runeId) {
    if (ownedRunes.has(runeId)) ownedRunes.delete(runeId);
    else ownedRunes.add(runeId);
    document.getElementById('rcard_' + runeId)?.classList.toggle('selected', ownedRunes.has(runeId));
    updateRunePartCounts();
    calculateBestRuneLoadout();
    triggerAutoSave();
  }

  function selectAllCurrentTierRunes() {
    RUNE_DB.filter(r => r.tier === currentRuneTierTab).forEach(r => ownedRunes.add(r.id));
    renderRuneHelperAccordions();
    calculateBestRuneLoadout();
    triggerAutoSave();
  }

  function clearAllOwnedRunes() {
    ownedRunes.clear();
    renderRuneHelperAccordions();
    calculateBestRuneLoadout();
    triggerAutoSave();
  }

  function togglePartRunes(part, selectAll) {
    RUNE_DB.filter(r => r.tier === currentRuneTierTab && r.part === part).forEach(r => {
      if (selectAll) ownedRunes.add(r.id);
      else ownedRunes.delete(r.id);
      document.getElementById('rcard_' + r.id)?.classList.toggle('selected', selectAll);
    });
    updateRunePartCounts();
    calculateBestRuneLoadout();
    triggerAutoSave();
  }

  function getRuneTierKr(tier) { return tier === 'immortal' ? '불멸' : (tier === 'eternal' ? '영원' : '고대'); }
  function getRuneTierBadgeClass(tier) { return tier === 'immortal' ? 'grade-immortal' : (tier === 'eternal' ? 'grade-eternal' : 'grade-ancient'); }

  let currentRunePartTab = 'armor';
  function selectRunePartTab(part) {
    currentRunePartTab = part;
    renderRuneHelperAccordions();
  }

  function renderRuneHelperAccordions() {
    const container = document.getElementById('rune_accordion_container');
    if (!container) return;

    const parts = [
      { key:'armor',  short:'방어구(3)', name:'방어구 룬 (3슬롯: 상의 / 하의 / 신발)' },
      { key:'ring',   short:'반지',      name:'반지 룬 (1슬롯)' },
      { key:'neck',   short:'목걸이',    name:'목걸이 룬 (1슬롯)' },
      { key:'emblem', short:'엠블렘',    name:'엠블렘 룬 (1슬롯)' },
      { key:'abyss',  short:'심연장식',  name:'심연장식 룬 (1슬롯)' },
      { key:'weapon', short:'무기(3)',   name:'무기 룬 (3슬롯)' }
    ];
    const tierBadgeCls = getRuneTierBadgeClass(currentRuneTierTab);
    const tierKr = getRuneTierKr(currentRuneTierTab);
    const searchQ = (document.getElementById('rune_search_input')?.value || '').trim().toLowerCase();

    // 1. 6부위 라디오 스위치 바
    const radioBarHtml = `<div class="part-radio-bar-6">${parts.map(p => {
      const list = RUNE_DB.filter(r => r.tier === currentRuneTierTab && r.part === p.key);
      const ownedCnt = list.filter(r => ownedRunes.has(r.id)).length;
      const isAct = (!searchQ && currentRunePartTab === p.key);
      return `<button type="button" class="part-radio-btn ${isAct ? 'active' : ''}" onclick="selectRunePartTab('${p.key}')">
        <span>${p.short}</span>
        <span id="rcnt_${p.key}" style="font-size:10px; color:${ownedCnt > 0 ? '#fde047' : '#94a3b8'};">${ownedCnt} / ${list.length}</span>
      </button>`;
    }).join('')}</div>`;

    // 2. 검색어 있으면 6부위 전체 통합 검색 결과, 없으면 선택된 부위 그리드 출력
    let displayList = [];
    let headerTitle = '';
    if (searchQ) {
      displayList = RUNE_DB.filter(r => r.tier === currentRuneTierTab && `${r.name} ${r.desc} ${r.cond}`.toLowerCase().includes(searchQ));
      headerTitle = `"${searchQ}" 검색 결과 (${tierKr} 등급 전체 ${displayList.length}건)`;
    } else {
      const curPart = parts.find(p => p.key === currentRunePartTab) || parts[0];
      displayList = RUNE_DB.filter(r => r.tier === currentRuneTierTab && r.part === curPart.key);
      headerTitle = `<span class="grade-badge ${tierBadgeCls}" style="margin-right:6px;">${tierKr}</span>${curPart.name}`;
    }

    const cardsHtml = displayList.length === 0
      ? `<div style="grid-column:1/-1; text-align:center; padding:24px; color:#94a3b8; font-size:13px;">해당 조건에 맞는 룬이 없습니다.</div>`
      : displayList.map(r => {
          let tagHtml = '';
          if (r.setGroup || r.pair || r.pairReq || r.pairWithRing || r.pairWithAbyss || r.pairWithEmblem) tagHtml += `<span class="mini-tag" style="background:#7c3aed; color:#fff;">세트</span>`;
          if (r.slotPos && r.slotPos !== 'job_auto') tagHtml += `<span class="mini-tag" style="background:#0284c7; color:#fff;">${r.slotPos==='top'?'상의':(r.slotPos==='mid'?'하의':'신발')}</span>`;
          else if (r.slotPos === 'job_auto') tagHtml += `<span class="mini-tag" style="background:#0284c7; color:#fff;">부위별</span>`;
          return `<div class="item-select-box ${ownedRunes.has(r.id) ? 'selected' : ''} ${searchQ ? 'search-match' : ''}" id="rcard_${r.id}" onclick="toggleRuneOwned('${r.id}')">
            <div class="item-box-badges">${tagHtml}</div>
            <div class="item-box-name">${r.name}</div>
            <div class="item-box-sub" style="line-height:1.25;">${r.desc.split('(')[0]}</div>
          </div>`;
        }).join('');

    container.innerHTML = `${radioBarHtml}
      <div class="part-panel-box">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px; padding-bottom:8px; border-bottom:1px solid #1e293b;">
          <div style="font-size:13.5px; font-weight:800; color:#ffffff;">${headerTitle}</div>
          ${!searchQ ? `<div style="display:flex; gap:6px;">
            <button type="button" onclick="togglePartRunes('${currentRunePartTab}', true)" style="background:#1e293b; border:1px solid #38bdf8; color:#bae6fd; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">현재 부위 전체선택</button>
            <button type="button" onclick="togglePartRunes('${currentRunePartTab}', false)" style="background:#1e293b; border:1px solid #475569; color:#94a3b8; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">해제</button>
          </div>` : ''}
        </div>
        <div class="acc-scroll-box" style="max-height:380px;"><div class="item-compact-grid">${cardsHtml}</div></div>
      </div>`;
    updateRunePartCounts();
  }

  function updateRunePartCounts() {
    ['armor', 'ring', 'neck', 'emblem', 'abyss', 'weapon'].forEach(part => {
      const list = RUNE_DB.filter(r => r.tier === currentRuneTierTab && r.part === part);
      const ownedCnt = list.filter(r => ownedRunes.has(r.id)).length;
      const badge = document.getElementById('rcnt_' + part);
      if (badge) { badge.innerText = `${ownedCnt} / ${list.length}`; badge.style.color = ownedCnt > 0 ? '#fde047' : '#94a3b8'; }
    });
    const totalBadge = document.getElementById('rune_owned_count_badge');
    if (totalBadge) totalBadge.innerText = `총 보유 선택: ${ownedRunes.size}개`;
    const immDisplay = document.getElementById('rc_imm_collect_display');
    if (immDisplay) immDisplay.innerText = RUNE_DB.filter(r => r.tier === 'immortal' && ownedRunes.has(r.id)).length;
  }

  function filterRuneCards() {
    renderRuneHelperAccordions();
  }

  window._cachedRuneSpecCtx = null;
  function getUserRuneSpecContext() {
    if (window._cachedRuneSpecCtx) return window._cachedRuneSpecCtx;
    const sLv = parseInt(document.getElementById('rc_ref_scythe_lv')?.value ?? '15', 10);
    const oLv = parseInt(document.getElementById('rc_ref_orb_lv')?.value ?? '15', 10);
    const aLv = parseInt(document.getElementById('rc_ref_acc_lv')?.value ?? '15', 10);
    return {
      atkSpd: parseFloat(document.getElementById('rc_atk_spd')?.value ?? '100'),
      movSpd: parseFloat(document.getElementById('rc_mov_spd')?.value ?? '200'),
      charLv: parseInt(document.getElementById('rc_char_lv')?.value ?? '25000', 10),
      jobLv: parseInt(document.getElementById('rc_job_lv')?.value ?? '80', 10),
      starGaho: parseInt(document.getElementById('rc_star_gaho')?.value ?? '40', 10),
      moonGaho: parseInt(document.getElementById('rc_moon_gaho')?.value ?? '30', 10),
      ancGem: parseInt(document.getElementById('rc_anc_gem')?.value ?? '15', 10),
      ancCore: parseInt(document.getElementById('rc_anc_core')?.value ?? '3', 10),
      ancPassive: document.getElementById('rc_anc_passive')?.value ?? 'both',
      refScytheLv: sLv, refOrbLv: oLv, refAccLv: aLv,
      eternalWeapCnt: [sLv, oLv, aLv].filter(v => v >= 0).length,
      refineState: document.getElementById('rc_refine_state')?.value ?? 'all',
      dungeonHell: document.getElementById('rc_dungeon_hell')?.value ?? 'all',
      dragonStatus: document.getElementById('rc_dragon_status')?.value ?? 'all',
      adventureMode: document.getElementById('rc_adventure_mode')?.value ?? 'hard',
      hasGaehwa: document.getElementById('rc_chk_gaehwa')?.checked ?? true,
      hasAbyss23: document.getElementById('rc_chk_abyss23')?.checked ?? true,
      hasSpirit30: document.getElementById('rc_chk_spirit30')?.checked ?? true,
      hasTitleCard: document.getElementById('rc_chk_title_card')?.checked ?? true,
      noPenalty: document.getElementById('rc_chk_no_penalty')?.checked ?? false,
      immCollect: RUNE_DB.filter(r => r.tier === 'immortal' && ownedRunes.has(r.id)).length
    };
  }

  function getEffectiveRuneValue(r, currentSetIds) {
    if (!r) return 0;
    if (r.jobType && r.jobType !== 'all' && r.jobType !== currentRuneJob) return 0;
    if (r.elem && r.elem !== currentRuneElem) return 0;
    if (r.reqRune && (!currentSetIds || !currentSetIds.has(r.reqRune))) return 0;

    const ctx = getUserRuneSpecContext();
    if (ctx.noPenalty) {
      const penaltyIds = new Set(['anc_ar_daega','anc_ar_jungryeok','ete_ar_jeogyeok','imm_ar_jeogyeok','ete_ar_sokjeon','imm_ar_sokjeon','imm_ar_gimyeon','ete_rg_jeolje','imm_rg_jeolje','anc_nk_geoin','ete_nk_geoin','imm_nk_geoin','ete_nk_wanryeok','imm_nk_wanryeok','ete_nk_nanta','imm_nk_nanta','anc_em_gathin','ete_em_golem','imm_em_golem']);
      if (penaltyIds.has(r.id)) return 0;
    }

    if (r.id === 'anc_ar_seonbong' && ctx.jobLv >= 65) return 0;
    if (r.id === 'anc_ar_jeokil') { const d = new Date().getDay(); return (d === 0 || d === 6) ? 9000 : 5000; }
    if (r.id === 'anc_rg_yeonbal') return ctx.jobLv < 80 ? 400 : 280;
    if (r.id === 'imm_ar_star' && ctx.starGaho < 30) return 0;
    if (r.id === 'imm_ar_sun' && ctx.moonGaho < 10) return 0;
    if (r.id === 'imm_ar_moon' && ctx.moonGaho < 20) return 0;
    if (['anc_ar_sasin','anc_ar_mabeopseo','anc_ar_gunju','ete_ar_sasin','ete_ar_mabeopseo','ete_ar_gunju','anc_em_singyeongji','ete_em_singyeongji'].includes(r.id) && ctx.jobLv < 60) return 0;
    if (r.id === 'imm_em_singyeongji' && ctx.jobLv < 80) return 0;
    if (['ete_ar_simpan','ete_ar_bijeon','ete_ar_jihwi'].includes(r.id) && !ctx.hasAbyss23) return 15000;
    if (['ete_ar_myeongwang','imm_ar_myeonghwang','imm_ar_mh_scythe','imm_ar_mh_orb','imm_ar_mh_auth'].includes(r.id) && ctx.dungeonHell === 'low') return 0;
    if (r.id === 'ete_ar_jeongbok' && ctx.dungeonHell === 'low') return 50000;
    if (r.id === 'imm_ar_jeongbok' && ctx.dungeonHell !== 'all') return 275000;
    if (['anc_wp_ilgidang','ete_wp_ilgidang','imm_wp_ilgidang'].includes(r.id) && ctx.dungeonHell !== 'all') return 0;
    if (r.id === 'ete_rg_seongjwa' && ctx.starGaho < 30) return 301;
    if (r.id === 'imm_rg_seongjwa' && ctx.starGaho < 30) return 3201;
    if (r.id === 'imm_ar_seongjwa2') return ctx.starGaho >= 40 ? 1650000 : (ctx.starGaho >= 30 ? 550000 : 0);
    if (r.id === 'ete_nk_wolgwang' && ctx.moonGaho < 30) return 501;
    if (r.id === 'imm_nk_wolgwang' && ctx.moonGaho < 30) return 3201;
    if (r.id === 'ete_ar_moheom') return ctx.adventureMode === 'none' ? 15000 : 45000;
    if (r.id === 'imm_ar_moheom2') return ctx.adventureMode === 'hard' ? 2750000 : (ctx.adventureMode === 'easy' ? 1100000 : 550000);
    if (r.id === 'imm_nk_yonggisa' && ctx.dragonStatus !== 'all' && ctx.dragonStatus !== 'dragon_only') return 32001;
    if (['ete_rg_hongyeom','ete_rg_chojeondo','ete_rg_jeolmang','imm_rg_hongyeom','imm_rg_chojeondo','imm_rg_jeolmang'].includes(r.id) && ctx.dragonStatus !== 'all' && ctx.dragonStatus !== 'status_only') return 0;
    if (r.id === 'ete_em_jeoljeong' || r.id === 'imm_em_jeoljeong') {
      const m = r.mult || 1;
      return ctx.charLv >= 25000 ? m : (ctx.charLv >= 24000 ? Math.round(m * 0.66) : (ctx.charLv >= 22000 ? Math.round(m * 0.33) : Math.round(m * 0.15)));
    }
    if (r.id === 'imm_em_boseok') {
      if (ctx.ancGem >= 15) return 22000001; // 기본 1억% + 3억 + 6억 + 12억 = 22억%
      if (ctx.ancGem >= 10) return 10000001; // 기본 1억% + 3억 + 6억 = 10억%
      if (ctx.ancGem >= 5)  return 4000001;  // 기본 1억% + 3억 = 4억%
      return 1000001;                        // 5개 미만 깡스펙 1억% (명성 7.5천만% 우위)
    }
    if (['anc_wp_jangjeon','ete_wp_jangjeon','imm_wp_jangjeon'].includes(r.id) && ctx.ancCore < 3) return 0;
    if (r.id === 'imm_em_wonron' && ctx.ancPassive !== 'both' && ctx.ancPassive !== 'brk40') return 1;
    if (r.id === 'imm_ab_geukhan' && ctx.ancPassive !== 'both' && ctx.ancPassive !== 'awk6') return 1;
    if (r.id === 'imm_em_samsingi') return ctx.eternalWeapCnt <= 0 ? 1 : (1 + ctx.eternalWeapCnt * 500000);
    if (r.id === 'ete_em_jeongryeong' && !ctx.hasSpirit30) return 1;
    if (r.id === 'imm_em_jeongryeong' && !ctx.hasSpirit30) return 1;
    if (r.id === 'imm_ab_gaehwa' && !ctx.hasGaehwa) return 1;
    if ((r.id === 'imm_em_myeongseong' || r.id === 'imm_ab_goldcard') && !ctx.hasTitleCard) return 1;
    if (['anc_ab_gwangpung','ete_ab_gwangpung','imm_ab_gwangpung'].includes(r.id)) return Math.max(1, Math.round((r.mult - 1) * Math.min(1, Math.max(0, Math.floor(ctx.atkSpd / 10) / 10))) + 1);
    if (['anc_ab_gwansok','ete_ab_gwansok','imm_ab_gwansok'].includes(r.id)) return Math.max(1, Math.round((r.mult - 1) * Math.min(1, Math.max(0, Math.floor(ctx.movSpd / 10) / 20))) + 1);
    if (r.id === 'imm_wp_sujip') return Math.max(11000000, Math.min(8, Math.floor(Math.max(0, ctx.immCollect) / 10)) * 11000000);
    if (r.id === 'imm_wp_geuk_scythe') return ctx.refScytheLv >= 15 ? 27500000 : (ctx.refScytheLv >= 10 ? 5500000 : 0);
    if (r.id === 'imm_wp_geuk_orb') return ctx.refOrbLv >= 15 ? 27500000 : (ctx.refOrbLv >= 10 ? 5500000 : 0);
    if (r.id === 'imm_wp_geuk_acc') return ctx.refAccLv >= 15 ? 27500000 : (ctx.refAccLv >= 10 ? 5500000 : 0);
    if (r.id === 'imm_wp_wanbyeok' && ctx.refineState !== 'all') return 16000000;

    return r.val || r.mult || 0;
  }


  // 목걸이 룬이 제공하는 '룬 강타/스킬/영웅 스킬 피해량(%)' — 방어구 적응·삼위일체·명황무기와 동일 버킷 합연산!
  function getNeckJobDmgPct(neckRune) {
    if (!neckRune) return 0;
    const id = neckRune.id;
    if (id === 'imm_nk_yeongchang' || id === 'imm_nk_geomap' || id === 'imm_nk_gunjip') return 8000000;
    if (id === 'imm_nk_geosin' || id === 'imm_nk_nanta') return 2400000;
    if (id === 'ete_nk_geosin' || id === 'ete_nk_nanta') return 500000;
    if (id === 'ete_nk_wonsoron' || id === 'ete_nk_chowol') return 60000;
    if (id === 'ete_nk_yeobaek') return 40000;
    if (id === 'anc_nk_wonsoron' || id === 'anc_nk_chowol') return 18000;
    if (id === 'anc_nk_yeobaek') return 3000;
    return 0;
  }

  function evaluateArmorCombo(combo, allowGongmyeongPair = false, activeEmblemTier = null, neckJobPct = 0) {
    const validRunes = combo.filter(Boolean);
    if (validRunes.length === 0) return 1;
    const ids = new Set(validRunes.map(r => r.id));
    const ctx = getUserRuneSpecContext();

    const nameSet = new Set();
    let kerberosCount = 0;
    for (const r of validRunes) {
      if (r.id === 'ete_ar_kerberos') kerberosCount++;
      else { if (nameSet.has(r.name)) return -1; nameSet.add(r.name); }
    }

    let topCnt = 0, midCnt = 0, botCnt = 0;
    for (const r of validRunes) {
      let pos = r.slotPos === 'job_auto' ? (currentRuneJob === 'reaper' ? 'top' : (currentRuneJob === 'mage' ? 'mid' : 'bot')) : r.slotPos;
      if (pos === 'top') topCnt++; else if (pos === 'mid') midCnt++; else if (pos === 'bot') botCnt++;
    }
    if (topCnt > 1 || midCnt > 1 || botCnt > 1) return -1;

    // ★ [핵심 패치] 천상의 빛(별·달·해) 3세트 정밀 실전 배율 계산
    // - 별(별가호30+), 달(달가호20+), 해(해가호10+) 각각의 가호 조건이 충족되어야 기본 불멸 룬공(+200만%)이 켜집니다.
    // - 가호 미충족 상태에서는 추가 효과(불멸 룬공 증폭 +7.5억%)만 켜지며, 이는 기본 불멸 룬공이 0%일 때 효율이 급감하고 불멸 엠블렘 증폭과도 합연산 희석됩니다.
    if (ids.has('imm_ar_star') && ids.has('imm_ar_moon') && ids.has('imm_ar_sun')) {
      const starCnt = ctx.starGaho >= 30 ? 1 : 0;
      const moonSunCnt = ctx.moonGaho >= 20 ? 2 : (ctx.moonGaho >= 10 ? 1 : 0);
      const activeGahoCnt = starCnt + moonSunCnt;
      const baseAtkMult = 1 + ((activeGahoCnt * 2000000) / 100); // 1개 20,001배 / 2개 40,001배 / 3개 60,001배

      if (activeGahoCnt >= 1) {
        // ★ 해(10+)·달(20+)·별(30+) 중 어느 1개만 조건이 맞아도 기본 불멸 룬공(+200만%)이 켜져 3세트 증폭과 곱연산 발동!
        // 1개 충족(150조 배) / 2개 충족(300조 배) / 3개 충족(450조 배) -> 중과부적+양날검+적응(1.25조 배) 및 명황 세트(66.8조 배) 상회!
        return baseAtkMult * 7500000001;
      } else {
        // 3종 가호가 모두 미달(0개)일 때만 기본 불멸 룬공 0%로 감쇠
        const emblemDilution = (activeEmblemTier === 'immortal') ? 0.15 : 1;
        return Math.max(1, baseAtkMult * (1 + (7500000 * emblemDilution)));
      }
    }

    // 영원 엠블렘(신의경지·고고학 등)은 '고대룬 공증'이므로 영원룬 공증 엠블렘이 아닐 때는 고대룬 공격력 보너스 정상 반영!
    const hasAncAmpEmblem = (!activeEmblemTier || activeEmblemTier === 'ancient');

    // 0.5티어: 영웅의 기억 3셋 (고대룬 공격력 +1,500,000% + 룬 직업피해 +1,000%)
    if (ids.has('anc_ar_mem_top') && ids.has('anc_ar_mem_mid') && ids.has('anc_ar_mem_bot')) {
      return hasAncAmpEmblem ? (15001 * 11 * 10) : (15001 * 11);
    }

    const atkSumByTier = { ancient: 0, eternal: 0, immortal: 0 };
    let ancSpecialAtk = 0; // '고대룬 공격력(%)' 독립 버킷 (상생 II + 상극 II 세트 +30,000%)
    let jobSum = 0, dmgDealSum = 0, allDmgProduct = 1;

    if (kerberosCount === 3) {
      return (activeEmblemTier === 'eternal') ? 105001 : 1000000001;
    }
    if (kerberosCount === 1) atkSumByTier.eternal += 15000;
    else if (kerberosCount === 2) atkSumByTier.eternal += 10000000;

    for (const r of validRunes) {
      if (r.id === 'ete_ar_kerberos') continue;
      let effVal = getEffectiveRuneValue(r, ids);
      if (effVal <= 0) continue;

      if (r.cat === 'atk') {
        atkSumByTier[r.tier] += effVal;
        if (r.pair && ids.has(r.pair)) {
          if (r.id === 'ete_ar_gongmyeong' || r.id === 'ete_ar_gongjin') {
            if (allowGongmyeongPair && r.pairBonus) atkSumByTier.eternal += r.pairBonus;
          } else if (r.id === 'anc_ar_sangsaeng2' || r.id === 'anc_ar_sanggeuk2') {
            if (r.pairBonus) ancSpecialAtk += r.pairBonus;
          } else if (r.pairBonus) {
            atkSumByTier[r.tier] += r.pairBonus;
          }
        }
      } else if (r.cat === 'job') jobSum += effVal;
      else if (r.cat === 'dmg_deal') {
        if (r.id.includes('gyeokhwa') && !ownedRunes.has('ete_ab_jeoju') && !ownedRunes.has('imm_ab_jeoju2') && ctx.dragonStatus === 'none') effVal = 0;
        dmgDealSum += effVal;
      } else if (r.cat === 'all_dmg') allDmgProduct *= (1 + effVal / 100);
    }

    const effectiveAtkSum = activeEmblemTier === 'immortal'
      ? (atkSumByTier.immortal + atkSumByTier.eternal * 0.0005 + atkSumByTier.ancient * 0.00005)
      : (activeEmblemTier === 'eternal' ? (atkSumByTier.immortal + atkSumByTier.eternal + atkSumByTier.ancient * 0.01) : (atkSumByTier.immortal + atkSumByTier.eternal + atkSumByTier.ancient));

    // 고대룬 공격력 독립 버킷 (고대룬 공증 엠블렘 연동 시 상생II+상극II+격화가 0티어 512만배 > 영웅3셋 165만배 > 1티어 60만배!)
    const ancSpecialMult = ancSpecialAtk > 0
      ? (hasAncAmpEmblem ? ((1 + ancSpecialAtk / 100) * 10) : (activeEmblemTier === 'eternal' ? (1 + ancSpecialAtk / 1000) : 1))
      : 1;

    const eternalBonus = (ids.has('ete_ar_myeongwang') && atkSumByTier.immortal > 0) ? 1.5 : ((ids.has('ete_ar_myeongwang') && ids.has('imm_ar_myeonghwang')) ? 5.6 : 1);

    // 목걸이(영창·검압·군집 등)에 이미 룬 직업 피해량이 있으면 방어구 적응/삼위일체 등은 합연산 증분만 반영!
    const effJobMult = neckJobPct > 0
      ? ((1 + (neckJobPct + jobSum) / 100) / (1 + neckJobPct / 100))
      : (1 + jobSum / 100);
    // 조건/페널티가 없는 중과부적(276만%) · 모험가 II(275만%)가 코스튬 제약이 있는 유행(275만%)보다 항상 우선 추천되도록 타이브레이크 적용
    const costumeTieBreak = ids.has('imm_ar_yuhaeng') ? 0.9999 : 1.0;
    return (1 + effectiveAtkSum / 100) * ancSpecialMult * effJobMult * (1 + dmgDealSum / 100) * allDmgProduct * eternalBonus * costumeTieBreak;
  }

  function assignArmorPositions(combo) {
    const res = [null, null, null], rem = [];
    combo.forEach(r => {
      if (!r) return;
      if (r.slotPos === 'top' && !res[0]) res[0] = r;
      else if (r.slotPos === 'mid' && !res[1]) res[1] = r;
      else if (r.slotPos === 'bot' && !res[2]) res[2] = r;
      else if (r.slotPos === 'job_auto') {
        const ti = currentRuneJob === 'reaper' ? 0 : (currentRuneJob === 'mage' ? 1 : 2);
        if (!res[ti]) res[ti] = r; else rem.push(r);
      } else rem.push(r);
    });
    for (let i = 0; i < 3; i++) if (!res[i] && rem.length > 0) res[i] = rem.shift();
    return res;
  }

  function findBestArmor3(ownedArmor, allowGongmyeongPair = false, activeEmblemTier = null, neckJobPct = 0) {
    if (ownedArmor.length === 0) return { slots: [null, null, null], mult: 1 };
    let pool = ownedArmor;
    if (ownedArmor.length > 18) {
      const mustKeep = new Set(['imm_ar_star','imm_ar_moon','imm_ar_sun','imm_ar_myeonghwang','imm_ar_mh_scythe','imm_ar_mh_orb','imm_ar_mh_auth','ete_ar_gongmyeong','ete_ar_gongjin','ete_ar_myeongwang','ete_ar_kerberos','ete_ar_sangsaeng3','ete_ar_sanggeuk3','anc_ar_mem_top','anc_ar_mem_mid','anc_ar_mem_bot','anc_ar_sangsaeng2','anc_ar_sanggeuk2','imm_ar_yangnal','imm_ar_gyeokhwa','ete_ar_yangnal','ete_ar_gyeokhwa','anc_ar_yangnal','anc_ar_gyeokhwa','imm_ar_jeokeung','ete_ar_jeokeung']);
      const fullIds = new Set(ownedArmor.map(r => r.id));
      const topSet = new Set([
        ...ownedArmor.filter(r => r.cat === 'atk').sort((a, b) => getEffectiveRuneValue(b, fullIds) - getEffectiveRuneValue(a, fullIds)).slice(0, 6),
        ...ownedArmor.filter(r => r.cat === 'job').sort((a, b) => getEffectiveRuneValue(b, fullIds) - getEffectiveRuneValue(a, fullIds)).slice(0, 5),
        ...ownedArmor.filter(r => r.cat === 'dmg_deal' || r.cat === 'all_dmg')
      ]);
      ownedArmor.forEach(r => { if (mustKeep.has(r.id)) topSet.add(r); });
      pool = Array.from(topSet);
    }

    let bestScore = -1, bestCombo = [];
    if (pool.length <= 3) {
      bestScore = Math.max(1, evaluateArmorCombo(pool, allowGongmyeongPair, activeEmblemTier, neckJobPct));
      bestCombo = assignArmorPositions(pool);
    } else {
      for (let i = 0; i < pool.length - 2; i++)
        for (let j = i + 1; j < pool.length - 1; j++)
          for (let k = j + 1; k < pool.length; k++) {
            const c = [pool[i], pool[j], pool[k]];
            const sc = evaluateArmorCombo(c, allowGongmyeongPair, activeEmblemTier, neckJobPct);
            if (sc > bestScore) { bestScore = sc; bestCombo = assignArmorPositions(c); }
          }
    }

    const ker = ownedArmor.find(r => r.id === 'ete_ar_kerberos');
    if (ker) {
      for (const third of pool) {
        if (third.id === 'ete_ar_kerberos') continue;
        const c2 = [
          { ...ker, name: "케르베로스 (1/2)", desc: "케르베로스 2세트 (영원룬공 +1,000만%)", cond: "케르베로스 2개 장착" },
          { ...ker, name: "케르베로스 (2/2)", desc: "케르베로스 2세트 (영원룬공 +1,000만%)", cond: "케르베로스 2개 장착" },
          third
        ];
        const sc2 = evaluateArmorCombo(c2, false, activeEmblemTier, neckJobPct);
        if (sc2 > bestScore) { bestScore = sc2; bestCombo = assignArmorPositions(c2); }
      }
      const c3 = [1, 2, 3].map(n => ({ ...ker, name: `케르베로스 (${n}/3)`, desc: "케르베로스 3세트 (총 1억 배)", cond: "상의·하의·신발" }));
      const sc3 = evaluateArmorCombo(c3, false, activeEmblemTier, neckJobPct);
      if (sc3 > bestScore) { bestScore = sc3; bestCombo = c3; }
    }
    return { slots: bestCombo, mult: Math.max(1, bestScore) };
  }

  function findBestRingAndNeck(ownedRings, ownedNecks, activeEmblemTier = null) {
    const elisiaAwk = parseInt(document.getElementById('rune_elisia_awk')?.value ?? '-1', 10);
    const overdriveAwk = parseInt(document.getElementById('rune_overdrive_awk')?.value ?? '-1', 10);
    const hasSolaris9 = (document.getElementById('rune_cond_solaris9')?.value === '1');
    const isGrad = hasSolaris9 && (overdriveAwk >= 3 || overdriveAwk > elisiaAwk);

    let bestScore = -1, bestRing = null, bestNeck = null;
    for (const r of (ownedRings.length ? ownedRings : [null])) {
      for (const n of (ownedNecks.length ? ownedNecks : [null])) {
        if ((r && r.pairReq && (!n || n.id !== r.pairReq)) || (n && n.pairReq && (!r || r.id !== n.pairReq))) continue;
        let rMult = 1;
        if (r && (!r.elem || r.elem === currentRuneElem) && (!r.jobType || r.jobType === currentRuneJob)) {
          if (r.id === 'ete_rg_gwaseong') {
            rMult = (elisiaAwk < 0 || isGrad) ? 1 : (6600690 * (1 + elisiaAwk * 0.2));
          } else if (r.id === 'anc_rg_gwaseong') {
            rMult = (elisiaAwk < 0 || isGrad) ? 1 : r.mult;
          } else {
            rMult = Math.max(1, getEffectiveRuneValue(r, new Set()));
          }
        }
        let nMult = 1;
        if (n && (!n.elem || n.elem === currentRuneElem) && (!n.jobType || n.jobType === currentRuneJob)) {
          if (n.pairWithRing) {
            nMult = (r && r.id === n.pairWithRing) ? n.pairMult : 1;
          } else {
            nMult = Math.max(1, getEffectiveRuneValue(n, new Set()));
          }
        }
        // ★ 반지와 목걸이가 둘 다 '룬 공격력 증폭(%)'이면 곱연산이 아니라 합연산! (예: 소모+소인 491배 < 열상×소인 7.5만배)
        const RUNE_AMP_IDS = new Set([
          'anc_rg_myeongjung','anc_rg_powi','anc_rg_junbi','anc_rg_somo',
          'ete_rg_somo','ete_rg_seongjwa','ete_rg_jeolje',
          'imm_rg_seongjwa','imm_rg_jeolje','imm_rg_mulyok',
          'anc_nk_apdo','anc_nk_geoin','anc_nk_soin',
          'ete_nk_apdo','ete_nk_geoin','ete_nk_soin','ete_nk_wolgwang','ete_nk_pokju','ete_nk_jiwon','ete_nk_wanryeok',
          'imm_nk_geoin','imm_nk_soin','imm_nk_wolgwang','imm_nk_wanryeok','imm_nk_tamyok'
        ]);
        const sameRuneAmp = Boolean(r && n && RUNE_AMP_IDS.has(r.id) && RUNE_AMP_IDS.has(n.id));
        const pairScore = sameRuneAmp ? (rMult + nMult - 1) : (rMult * nMult);
        if (pairScore > bestScore) { bestScore = pairScore; bestRing = r ? { ...r } : null; bestNeck = n ? { ...n } : null; }
      }
    }
    return { ring: bestRing, neck: bestNeck, mult: Math.max(1, Math.round(bestScore)) };
  }

  function findBestEmblemAndAbyss(ownedEmblems, ownedAbyss, activeWeaponSlots = []) {
    const hasBleed = (document.getElementById('rune_cond_bleed')?.value === '1');
    const ancientAbyssCnt = parseInt(document.getElementById('rune_ancient_abyss_cnt')?.value ?? '0', 10);
    const isUsingTotem = activeWeaponSlots.some(w => w && w.id === 'imm_wp_totem');

    let bestScore = -1, bestEmblem = null, bestAbyss = null;
    for (const e of (ownedEmblems.length ? ownedEmblems : [null])) {
      for (const a of (ownedAbyss.length ? ownedAbyss : [null])) {
        let eMult = 1;
        if (e && (!e.jobType || e.jobType === currentRuneJob)) {
          if (e.pairWithAbyss && a && a.id === e.pairWithAbyss) eMult = e.pairMult;
          else if (e.id === 'imm_em_day') eMult = isUsingTotem ? 1 : (e.soloMult || 2500001);
          else eMult = Math.max(1, getEffectiveRuneValue(e, new Set()));
        }
        let aMult = 1;
        if (a) {
          if (a.pairWithEmblem && e && e.id === a.pairWithEmblem) aMult = a.pairMult;
          else if (a.id === 'imm_ab_night') aMult = isUsingTotem ? 1 : (a.mult || 500001);
          else if (a.id === 'imm_ab_jeoju2') aMult = hasBleed ? a.mult : a.noBleedMult;
          else if (a.id === 'imm_ab_simyeondolpa') aMult = ancientAbyssCnt > 0 ? (1 + ancientAbyssCnt * 300000) : 1;
          else aMult = Math.max(1, getEffectiveRuneValue(a, new Set()));
        }
        if (eMult * aMult > bestScore) { bestScore = eMult * aMult; bestEmblem = e ? { ...e } : null; bestAbyss = a ? { ...a } : null; }
      }
    }
    return { emblem: bestEmblem, abyss: bestAbyss, mult: Math.max(1, Math.round(bestScore)) };
  }

  function evaluateWeaponCombo(combo, allowDup = false) {
    const valid = combo.filter(Boolean);
    if (!allowDup) {
      const names = new Set();
      for (const w of valid) { if (names.has(w.name)) return -1; names.add(w.name); }
    }
    let atkSum = 0, dmgProduct = 1;
    for (const w of valid) {
      const eff = getEffectiveRuneValue(w, new Set());
      if (eff <= 0) continue;
      if (w.wCat === 'dmg') dmgProduct *= (1 + eff / 100);
      else atkSum += (w.reaperExtra && currentRuneJob === 'reaper') ? eff * 2.5 : eff;
    }
    return (1 + atkSum / 100) * dmgProduct;
  }

  function findBestWeapon3(ownedWeapons, unlockedFlags = [true, true, true]) {
    const openIndices = [];
    unlockedFlags.forEach((isOpen, idx) => { if (isOpen) openIndices.push(idx); });
    const kMax = openIndices.length;
    if (kMax === 0 || ownedWeapons.length === 0) {
      return { slots: [null, null, null], mult: 1, unlockedFlags };
    }

    const bestByName = new Map();
    ownedWeapons.forEach(w => {
      const sc = getEffectiveRuneValue(w, new Set()) * (w.wCat === 'dmg' ? 1000 : 1);
      if (!bestByName.has(w.name) || sc > bestByName.get(w.name).sc) bestByName.set(w.name, { rune: w, sc });
    });
    const uniqueWeaps = Array.from(bestByName.values()).map(x => x.rune);
    const source = uniqueWeaps.length >= kMax ? uniqueWeaps : ownedWeapons;
    const allowDup = uniqueWeaps.length < kMax;

    const pool = source.length > 12
      ? [...source.filter(w => w.wCat === 'dmg'), ...source.filter(w => w.wCat !== 'dmg').sort((a, b) => getEffectiveRuneValue(b, new Set()) - getEffectiveRuneValue(a, new Set())).slice(0, 6)]
      : source;

    let bestScore = -1, bestPicked = [];
    const pickCount = Math.min(kMax, pool.length);

    if (pickCount === 1) {
      for (let i = 0; i < pool.length; i++) {
        const sc = evaluateWeaponCombo([pool[i]], allowDup);
        if (sc > bestScore) { bestScore = sc; bestPicked = [pool[i]]; }
      }
    } else if (pickCount === 2) {
      for (let i = 0; i < pool.length - 1; i++)
        for (let j = i + 1; j < pool.length; j++) {
          const sc = evaluateWeaponCombo([pool[i], pool[j]], allowDup);
          if (sc > bestScore) { bestScore = sc; bestPicked = [pool[i], pool[j]]; }
        }
    } else {
      for (let i = 0; i < pool.length - 2; i++)
        for (let j = i + 1; j < pool.length - 1; j++)
          for (let k = j + 1; k < pool.length; k++) {
            const sc = evaluateWeaponCombo([pool[i], pool[j], pool[k]], allowDup);
            if (sc > bestScore) { bestScore = sc; bestPicked = [pool[i], pool[j], pool[k]]; }
          }
    }

    const resultSlots = [null, null, null];
    openIndices.forEach((slotIdx, i) => { resultSlots[slotIdx] = bestPicked[i] || null; });
    return { slots: resultSlots, mult: Math.max(1, bestScore), unlockedFlags };
  }

  function findSameMultiplierRunes(targetRune, ownedPartList, equippedIds) {
    if (!targetRune) return [];
    const hasBleed = (document.getElementById('rune_cond_bleed')?.value === '1');
    const ancCnt = parseInt(document.getElementById('rune_ancient_abyss_cnt')?.value ?? '0', 10);
    const getVal = r => r.id === 'imm_ab_jeoju2' ? (hasBleed ? r.mult : r.noBleedMult) : (r.id === 'imm_ab_simyeondolpa' ? (ancCnt > 0 ? 1 + ancCnt * 300000 : 1) : getEffectiveRuneValue(r, equippedIds));
    const tv = getVal(targetRune);
    if (tv <= 1) return [];
    return ownedPartList.filter(r => r.id !== targetRune.id && !equippedIds.has(r.id) && r.tier === targetRune.tier && (!r.cat || r.cat === targetRune.cat) && (!r.wCat || r.wCat === targetRune.wCat) && (!r.elem || r.elem === currentRuneElem) && (!r.jobType || r.jobType === 'all' || r.jobType === currentRuneJob) && getVal(r) === tv).map(r => r.name);
  }

  // ==================== 추천 배치 변경 실시간 인디케이터 엔진 (룬 · 소울 · 유니온) ====================
  const HELPER_DIFF_STATE = {
    rune:    { prev: null, diffs: {} },
    connect: { prev: null, diffs: {} },
    union:   { prev: { skill: null, hero: null }, diffs: { skill: {}, hero: {} } }
  };

 // ==================== 유니온 · 룬 · 소울커넥트 배치 위치 영구 고정 캐시 ====================
  function getPinnedLayoutKey() {
    return `shk_pinned_layouts_v11_slot_${(window.shkSlotMeta && window.shkSlotMeta.activeSlot) || 1}`;
  }
  function persistPinnedLayout(kind, data) {
    if (isRestoringState) return;
    try {
      const key = getPinnedLayoutKey();
      const cur = JSON.parse(localStorage.getItem(key) || '{}');
      cur[kind] = data;
      localStorage.setItem(key, JSON.stringify(cur));
    } catch (e) {}
  }
  function restorePinnedLayoutsFromLocal() {
    try {
      const raw = localStorage.getItem(getPinnedLayoutKey());
      if (!raw) return;
      const cur = JSON.parse(raw);
      if (cur.rune)    HELPER_DIFF_STATE.rune.prev = cur.rune;
      if (cur.connect) HELPER_DIFF_STATE.connect.prev = cur.connect;
      if (cur.deck)    DECK_DIFF_STATE.prev = cur.deck;
      if (cur.union && (cur.union.skill || cur.union.hero)) {
        HELPER_DIFF_STATE.union.prev = {
          skill: cur.union.skill || null,
          hero:  cur.union.hero  || null
        };
      }
    } catch (e) {}
  }

  const HELPER_BENCHMARK = {
    rune:    { active: false, baseLog10: 0, snap: null, label: '룬 10칸' },
    connect: { active: false, baseLog10: 0, snap: null, label: '소울커넥트' },
    union:   { active: false, baseLog10: 0, snap: null, label: '유니온(스킬×영웅)' },
    mcard:   { active: false, baseLog10: 0, snap: null, label: '몬스터 카드' }
    ,deck:    { active: false, baseLog10: 0, snap: null, label: '스킬·영웅 덱' }
  };

  function formatBenchDeltaBadge(curLog10, baseLog10) {
    const dLog = curLog10 - baseLog10;
    if (Math.abs(dLog) < 0.00005) {
      return `<span style="background:#1e293b; border:1px solid #475569; color:#cbd5e1; padding:3px 9px; border-radius:6px; font-weight:900;">기준과 동일 (0.0%)</span>`;
    }
    const isUp = dLog > 0;
    const col = isUp ? '#34d399' : '#f87171';
    const bg  = isUp ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)';
    const sign = isUp ? '+' : '-';
    let txt = '';
    if (Math.abs(dLog) < 2) {
      const ratio = Math.pow(10, dLog);
      const pct = Math.abs((ratio - 1) * 100);
      txt = `${sign}${pct.toFixed(2)}% (×${ratio.toFixed(2)}배)`;
    } else {
      txt = `${isUp ? '▲ ' : '▼ '}${formatDeltaMultiplierText(dLog)}`;
    }
    return `<span style="background:${bg}; border:1.5px solid ${col}; color:${col}; padding:3px 10px; border-radius:6px; font-weight:900;">${txt}</span>`;
  }

  function formatLog10ShortMult(l10) {
    if (!isFinite(l10)) return '1배';
    if (l10 < 0) return Math.pow(10, l10).toFixed(3) + '배';
    if (l10 < 4) return Math.pow(10, l10).toLocaleString(undefined, { maximumFractionDigits: 2 }) + '배';
    if (l10 < 16) return '약 ' + formatKoreanNumber(Math.round(Math.pow(10, l10))) + '배';
    const exp = Math.floor(l10);
    return `약 ${Math.pow(10, l10 - exp).toFixed(2)}×10^${exp}배`;
  }

  function pinHelperBenchmark(kind, silent = false) {
    const bm = HELPER_BENCHMARK[kind];
    if (!bm) return;
    bm.active = true;
    bm.baseLog10 = bm._lastCurLog10 || 0;
    bm.snap = bm._lastCurSnap ? JSON.parse(JSON.stringify(bm._lastCurSnap)) : null;
    if (bm.snap && (kind === 'rune' || kind === 'connect' || kind === 'union')) persistPinnedLayout(kind, bm.snap);

    // ★ 1번·6번 버그 완벽 해결: 도우미에서 [적용 완료] 클릭 시 진단실(stageDiagState)도 현재 추천 세팅으로 즉시 동기화!
    if (kind === 'rune') {
      HELPER_DIFF_STATE.rune.prev = bm.snap;
      HELPER_DIFF_STATE.rune.diffs = {};
      if (window._latestBestRuneEval?.slots && typeof stageDiagState !== 'undefined') {
        stageDiagState.runes = { ...stageDiagState.runes, ...window._latestBestRuneEval.slots };
        if (window._latestBestRuneEval.msSlots) {
          const nextMs = {};
          Object.keys(stageDiagState.runes).forEach(k => {
            const m = window._latestBestRuneEval.msSlots[k];
            nextMs[k] = m ? { id: m.id, tier: m.tier } : null;
          });
          stageDiagState.runeMs = nextMs;
        }
      }
      calculateBestRuneLoadout();
    } else if (kind === 'connect') {
      HELPER_DIFF_STATE.connect.prev = bm.snap;
      HELPER_DIFF_STATE.connect.diffs = {};
      if (window._latestBestConnectEval?.slots && typeof stageDiagState !== 'undefined') {
        stageDiagState.cores = window._latestBestConnectEval.slots.map(x => x ? { ...x } : null);
      }
      calculateBestConnectLoadout();
    } else if (kind === 'union') {
      HELPER_DIFF_STATE.union.prev = bm.snap;
      HELPER_DIFF_STATE.union.diffs = { skill: {}, hero: {} };
      if (typeof syncRecUnionToDiagIfInputted === 'function') syncRecUnionToDiagIfInputted();
      calculateAndRenderUnionBoard();
    } else if (kind === 'mcard') {
      if (window._latestBestMcardEval?.cards && typeof stageDiagState !== 'undefined') {
        stageDiagState.mcards = [0, 1, 2].map(i => window._latestBestMcardEval.cards[i] ? { cardId: window._latestBestMcardEval.cards[i].cardId, syns: [...window._latestBestMcardEval.cards[i].syns] } : null);
      }
      calculateBestMcardLoadout();
    } else if (kind === 'deck') {
      DECK_DIFF_STATE.prev = bm.snap;
      DECK_DIFF_STATE.diffs = {};
      persistPinnedLayout('deck', bm.snap);
      if (typeof syncRecDeckToDiagIfInputted === 'function') syncRecDeckToDiagIfInputted();
      renderDeckHelperAll();
    }

    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
    if (document.getElementById('mode_stage_diag_container')?.style.display === 'block' && typeof renderStageDiagAll === 'function') {
      renderStageDiagAll();
    }
    triggerAutoSave();
 if (!silent) showGlobalCopyToast(`[${bm.label}] 인게임 적용 완료 · 진단실 동기화!`, '하이라이트 및 진단실 변경 알림이 초기화되었으며, 이후 수정 시 방금 저장한 세팅과 비교됩니다.');
  }

  function getConfirmCheckSvg() {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="2.2"/><path d="M8 12.2L10.8 15L16.2 9.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function renderHelperBenchmarkBar(kind, anchorElId, curLog10, curSnap) {
    const bm = HELPER_BENCHMARK[kind];
    if (!bm) return;
    bm._lastCurLog10 = curLog10 || 0;
    bm._lastCurSnap = curSnap || null;

    if (!isRestoringState && !bm.active) {
      bm.active = true;
      bm.baseLog10 = curLog10 || 0;
      bm.snap = curSnap ? JSON.parse(JSON.stringify(curSnap)) : null;
      if (kind === 'rune' && !HELPER_DIFF_STATE.rune.prev) HELPER_DIFF_STATE.rune.prev = bm.snap;
      if (kind === 'connect' && !HELPER_DIFF_STATE.connect.prev) HELPER_DIFF_STATE.connect.prev = bm.snap;
      if (kind === 'union' && (!HELPER_DIFF_STATE.union.prev.skill || !HELPER_DIFF_STATE.union.prev.hero)) HELPER_DIFF_STATE.union.prev = bm.snap;
    }

    const barId = `bench_bar_${kind}`;
    let bar = document.getElementById(barId);
    if (!bar) {
      const anchor = document.getElementById(anchorElId);
      if (!anchor || !anchor.parentNode) return;
      bar = document.createElement('div');
      bar.id = barId;
      anchor.parentNode.insertBefore(bar, anchor);
    }

    const hasChange = Math.abs((curLog10 || 0) - (bm.baseLog10 || 0)) >= 0.00005
      || (kind === 'rune' && Object.keys(HELPER_DIFF_STATE.rune.diffs || {}).length > 0)
      || (kind === 'connect' && Object.keys(HELPER_DIFF_STATE.connect.diffs || {}).length > 0)
      || (kind === 'union' && (Object.keys(HELPER_DIFF_STATE.union.diffs.skill || {}).length > 0 || Object.keys(HELPER_DIFF_STATE.union.diffs.hero || {}).length > 0))
      || (kind === 'deck' && Object.keys(DECK_DIFF_STATE.diffs || {}).length > 0);

    bar.style.cssText = hasChange
      ? 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; background:linear-gradient(135deg, rgba(16,185,129,0.18) 0%, rgba(15,23,42,0.96) 100%); border:1.5px solid #34d399; border-left:4px solid #fde047; border-radius:11px; padding:10px 14px; margin-bottom:10px; font-size:12px; color:#f8fafc;'
      : 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; background:rgba(15,23,42,0.85); border:1px solid #334155; border-radius:11px; padding:9px 13px; margin-bottom:10px; font-size:12px; color:#cbd5e1;';

    bar.innerHTML = `
      <div style="display:flex; align-items:center; flex-wrap:wrap; gap:7px;">
        <span style="color:#fde047; font-weight:900;">기준점 대비 변화</span>
        <span>기존 <strong>${formatLog10ShortMult(bm.baseLog10)}</strong> ➔ 현재 <strong style="color:#7dd3fc;">${formatLog10ShortMult(curLog10)}</strong></span>
        ${formatBenchDeltaBadge(curLog10, bm.baseLog10)}
      </div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        ${hasChange ? `<span style="font-size:11px; color:#fde047; font-weight:800;">인게임 반영 후 클릭 ➔</span>` : ''}
        <button type="button" class="bench-confirm-btn ${hasChange ? 'has-change' : ''}" onclick="pinHelperBenchmark('${kind}')">
          ${getConfirmCheckSvg()}
          <span>${hasChange ? '세팅 적용 확인 (알림 끄기)' : '현재 세팅 기준 저장됨'}</span>
        </button>
      </div>`;
  }

  function resetAllHelperDiffBaselines() {
    HELPER_DIFF_STATE.rune    = { prev: null, diffs: {} };
    HELPER_DIFF_STATE.connect = { prev: null, diffs: {} };
    HELPER_DIFF_STATE.union   = { prev: { skill: null, hero: null }, diffs: { skill: {}, hero: {} } };
    if (typeof DECK_DIFF_STATE !== 'undefined') { DECK_DIFF_STATE.prev = null; DECK_DIFF_STATE.diffs = {}; }
    Object.values(HELPER_BENCHMARK).forEach(b => { b.active = false; b.snap = null; });
    ['rune_diff_summary_bar', 'sc_diff_summary_bar', 'union_diff_summary_bar'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
  }

  function clearHelperDiffHighlights(kind) {
    pinHelperBenchmark(kind, false);
  }

  function renderHelperDiffBanner(barId, kind, diffMap) {
    const bar = document.getElementById(barId);
    if (!bar) return;
    const entries = Object.values(diffMap || {});
    if (entries.length === 0) { bar.style.display = 'none'; return; }
    const chips = entries.map(d => {
      if (d.gemOnly) return `<span class="diff-summary-chip">[${d.slotLabel}] <strong>보석 재배분</strong></span>`;
      const arrow = d.oldName ? `<span style="color:#94a3b8; text-decoration:line-through;">${d.oldName}</span> ➔ <strong>${d.newName}</strong>` : `<strong>${d.newName} (신규)</strong>`;
      return `<span class="diff-summary-chip">[${d.slotLabel}] ${arrow}</span>`;
    }).join('');
    bar.innerHTML = `
      <div class="diff-summary-items">
        <span style="color:#fde047; font-weight:900; white-space:nowrap;">추천 변경 (${entries.length}칸)</span>
        ${chips}
      </div>
      <button type="button" class="diff-clear-btn" onclick="clearHelperDiffHighlights('${kind}')">
        ${getConfirmCheckSvg()}
        <span>변경 확인 (알림 끄기)</span>
      </button>`;
    bar.style.display = 'flex';
  }

  function renderSlotBlock(slotElId, partLabel, runeObj, isLocked = false, lockReason = '') {
    const el = document.getElementById(slotElId);
    if (!el) return;
    if (isLocked) {
      el.className = 'rune-slot-block';
      el.style.opacity = '0.52';
      el.style.borderStyle = 'dashed';
      el.innerHTML = `<div class="rune-slot-part-tag"><span>${partLabel}</span><span style="color:#f87171;">${shkIco('lock','is-muted')}잠김</span></div><div class="rune-slot-name" style="color:#94a3b8; font-size:12.5px;">슬롯 미개방</div><div class="rune-slot-stat" style="color:#fca5a5;">${lockReason}</div>`;
      return;
    }
    el.style.opacity = '';
    el.style.borderStyle = '';
    const diff = HELPER_DIFF_STATE.rune.diffs[slotElId];
    const diffCls = diff ? ' slot-diff-changed' : '';
    const diffTagHtml = diff
      ? `<div class="slot-diff-pill ${diff.oldName ? '' : 'is-new'}">${diff.oldName ? `변경 · 이전: ${diff.oldName}` : '신규 추천'}</div>`
      : '';
    if (!runeObj) {
      el.className = 'rune-slot-block' + diffCls;
      el.innerHTML = `<div class="rune-slot-part-tag"><span>${partLabel}</span><span>미장착</span></div><div class="rune-slot-name" style="color:#64748b; font-size:13px;">보유 룬 없음</div><div class="rune-slot-stat" style="color:#475569;">-</div>${diffTagHtml}`;
      return;
    }
    el.className = `rune-slot-block tier-${runeObj.tier}` + diffCls;
    const yuhaengTipHtml = runeObj.id === 'imm_ar_yuhaeng'
      ? `<div style="font-size:9.5px; color:#7dd3fc; font-weight:700; text-align:center; margin-top:2px; line-height:1.3;">팁: 특정 헤어는 '심연의 기사 머리' 코스튬입니다</div><div style="font-size:9.5px; color:#fda4af; font-weight:800; text-align:center; line-height:1.25;">주의: 미착용 시 효과 적용 안 됨!</div>`
      : '';
    el.innerHTML = `<div class="rune-slot-part-tag"><span>${partLabel}</span><span class="grade-badge ${getRuneTierBadgeClass(runeObj.tier)}" style="font-size:10px; padding:1px 5px;">${getRuneTierKr(runeObj.tier)}</span></div><div class="rune-slot-name">${runeObj.name}</div><div class="rune-slot-stat">${runeObj.desc.split(/\s*\(|,\s+|·/)[0]}</div>${yuhaengTipHtml}${diffTagHtml}`;
  }

  function getEmblemAmpTargetTier(emblemRune) {
    if (!emblemRune) return null;
    if (emblemRune.tier === 'immortal') return 'immortal';
    if (emblemRune.tier === 'eternal') {
      const eternalAmpIds = new Set(['ete_em_jedan','ete_em_jeongryeong','ete_em_gwonwi','ete_em_jeoljeong','ete_em_golem']);
      return eternalAmpIds.has(emblemRune.id) ? 'eternal' : 'ancient';
    }
    return 'ancient';
  }

  function calculateBestRuneLoadout() {
    syncRuneCondUI();
    const ownedList = RUNE_DB.filter(r => ownedRunes.has(r.id));
    const ownedArmor = ownedList.filter(r => r.part === 'armor');
    const ownedRings = ownedList.filter(r => r.part === 'ring');
    const ownedNecks = ownedList.filter(r => r.part === 'neck');
    const ownedEmblems = ownedList.filter(r => r.part === 'emblem');
    const ownedAbyss = ownedList.filter(r => r.part === 'abyss');
    const ownedWeapons = ownedList.filter(r => r.part === 'weapon');

    const ctxRune = getUserRuneSpecContext();
    const weapUnlockFlags = [ctxRune.refScytheLv >= 0, ctxRune.refOrbLv >= 0, ctxRune.refAccLv >= 0];
    let finalWeap = findBestWeapon3(ownedWeapons, weapUnlockFlags);
    let finalEmbAb = findBestEmblemAndAbyss(ownedEmblems, ownedAbyss, finalWeap.slots);
    let finalAcc = findBestRingAndNeck(ownedRings, ownedNecks, finalEmbAb.emblem?.tier || null);
    const other7AllEternal = [finalAcc.ring, finalAcc.neck, finalEmbAb.emblem, finalEmbAb.abyss, ...finalWeap.slots].every(s => s && s.tier === 'eternal');
    const embTargetTier = getEmblemAmpTargetTier(finalEmbAb.emblem);
    const neckJobPct = getNeckJobDmgPct(finalAcc.neck);
    let finalArmor = findBestArmor3(ownedArmor, other7AllEternal, embTargetTier, neckJobPct);
    let combinedLog10 = Math.log10(Math.max(1, finalArmor.mult)) + Math.log10(Math.max(1, finalAcc.mult)) + Math.log10(Math.max(1, finalEmbAb.mult)) + Math.log10(Math.max(1, finalWeap.mult));

    // ★ 영창·검압·군집 등 직업피해 목걸이(적응 합연산) vs 타 목걸이(용기사·소인 등 + 적응 곱연산) 10칸 총합 자동 비교!
    if (neckJobPct > 0) {
      const nonJobNecks = ownedNecks.filter(n => getNeckJobDmgPct(n) === 0);
      if (nonJobNecks.length > 0) {
        const altAcc = findBestRingAndNeck(ownedRings, nonJobNecks, finalEmbAb.emblem?.tier || null);
        const altOther7 = [altAcc.ring, altAcc.neck, finalEmbAb.emblem, finalEmbAb.abyss, ...finalWeap.slots].every(s => s && s.tier === 'eternal');
        const altArmor = findBestArmor3(ownedArmor, altOther7, embTargetTier, 0);
        const altLog10 = Math.log10(Math.max(1, altArmor.mult)) + Math.log10(Math.max(1, altAcc.mult)) + Math.log10(Math.max(1, finalEmbAb.mult)) + Math.log10(Math.max(1, finalWeap.mult));
        if (altLog10 > combinedLog10) {
          finalAcc = altAcc;
          finalArmor = altArmor;
          combinedLog10 = altLog10;
        }
      }
    }

    if (!other7AllEternal && ownedArmor.some(r => r.id === 'ete_ar_gongmyeong') && ownedArmor.some(r => r.id === 'ete_ar_gongjin')) {
      const eA = ownedArmor.filter(r => r.tier === 'eternal'), eR = ownedRings.filter(r => r.tier === 'eternal'), eN = ownedNecks.filter(r => r.tier === 'eternal'), eE = ownedEmblems.filter(r => r.tier === 'eternal'), eAb = ownedAbyss.filter(r => r.tier === 'eternal'), eW = ownedWeapons.filter(r => r.tier === 'eternal');
      if (eA.length >= 3 && eR.length && eN.length && eE.length && eAb.length && eW.length >= 3 && weapUnlockFlags.every(Boolean)) {
        const bA = findBestArmor3(eA, true, 'eternal'), bAc = findBestRingAndNeck(eR, eN), bEm = findBestEmblemAndAbyss(eE, eAb), bW = findBestWeapon3(eW, weapUnlockFlags);
        const logEte = Math.log10(Math.max(1, bA.mult)) + Math.log10(Math.max(1, bAc.mult)) + Math.log10(Math.max(1, bEm.mult)) + Math.log10(Math.max(1, bW.mult));
        if (logEte > combinedLog10) { finalArmor = bA; finalAcc = bAc; finalEmbAb = bEm; finalWeap = bW; combinedLog10 = logEte; }
      }
    }

    // ★ 위치가 자유로운 방어구·무기 룬은 기존 슬롯 위치를 그대로 유지해 불필요한 밀림 방지!
    const prevRuneMap = HELPER_DIFF_STATE.rune.prev;
    if (prevRuneMap) {
      // 1) 방어구 3칸 위치 안정화 (고정 위치 룬 제외하고 기존 슬롯 우선 유지)
      const arIds = ['slot_armor_top', 'slot_armor_mid', 'slot_armor_bot'];
      const isFixedAr = r => r && (r.slotPos === 'top' || r.slotPos === 'mid' || r.slotPos === 'bot' || r.slotPos === 'job_auto');
      const getFixedArIdx = r => r.slotPos === 'top' ? 0 : (r.slotPos === 'mid' ? 1 : (r.slotPos === 'bot' ? 2 : (currentRuneJob === 'reaper' ? 0 : (currentRuneJob === 'mage' ? 1 : 2))));
      const nextAr = [null, null, null], freeAr = [];
      finalArmor.slots.forEach(r => { if (!r) return; if (isFixedAr(r)) nextAr[getFixedArIdx(r)] = r; else freeAr.push(r); });
      const remAr = [];
      freeAr.forEach(r => {
        const mIdx = arIds.findIndex((sid, idx) => !nextAr[idx] && prevRuneMap[sid] && prevRuneMap[sid].tier === r.tier && prevRuneMap[sid].name === r.name);
        if (mIdx !== -1) nextAr[mIdx] = r; else remAr.push(r);
      });
      for (let i = 0; i < 3; i++) if (!nextAr[i] && remAr.length) nextAr[i] = remAr.shift();
      finalArmor.slots = nextAr;

      // 2) 무기 3칸 위치 안정화 (기존 슬롯 우선 유지)
      const wpIds = ['slot_weap_1', 'slot_weap_2', 'slot_weap_3'];
      const nextWp = [null, null, null], remWp = [];
      finalWeap.slots.forEach(r => {
        if (!r) return;
        const mIdx = wpIds.findIndex((sid, idx) => weapUnlockFlags[idx] && !nextWp[idx] && prevRuneMap[sid] && prevRuneMap[sid].tier === r.tier && prevRuneMap[sid].name === r.name);
        if (mIdx !== -1) nextWp[mIdx] = r; else remWp.push(r);
      });
      for (let i = 0; i < 3; i++) if (weapUnlockFlags[i] && !nextWp[i] && remWp.length) nextWp[i] = remWp.shift();
      finalWeap.slots = nextWp;
    }

    // 룬 추천 변경 감지 (10칸 비교)
    const curRuneSnap = {
      slot_armor_top: { label:'상의',    r: finalArmor.slots[0] },
      slot_armor_mid: { label:'하의',    r: finalArmor.slots[1] },
      slot_armor_bot: { label:'신발',    r: finalArmor.slots[2] },
      slot_abyss:     { label:'심연장식', r: finalEmbAb.abyss },
      slot_ring:      { label:'반지',    r: finalAcc.ring },
      slot_neck:      { label:'목걸이',  r: finalAcc.neck },
      slot_emblem:    { label:'엠블렘',  r: finalEmbAb.emblem },
      slot_weap_1:    { label:'무기1',   r: finalWeap.slots[0] },
      slot_weap_2:    { label:'무기2',   r: finalWeap.slots[1] },
      slot_weap_3:    { label:'무기3',   r: finalWeap.slots[2] }
    };
    const fmtRuneKey = r => r ? `${r.tier}_${r.name}` : '';
    const fmtRuneLbl = r => r ? `[${getRuneTierKr(r.tier)}] ${r.name}` : '';
    if (!isRestoringState && HELPER_DIFF_STATE.rune.prev) {
      const nextDiffs = {};
      Object.entries(curRuneSnap).forEach(([sid, info]) => {
        const oldR = HELPER_DIFF_STATE.rune.prev[sid];
        if (fmtRuneKey(oldR) !== fmtRuneKey(info.r)) {
          nextDiffs[sid] = { slotLabel: info.label, oldName: fmtRuneLbl(oldR), newName: fmtRuneLbl(info.r) || '미장착' };
        }
      });
      if (HELPER_BENCHMARK.rune.active || Object.keys(nextDiffs).length > 0) HELPER_DIFF_STATE.rune.diffs = nextDiffs;
    }
    const nextRunePrev = {};
    Object.entries(curRuneSnap).forEach(([sid, info]) => { nextRunePrev[sid] = info.r ? { tier: info.r.tier, name: info.r.name } : null; });
    if (!HELPER_BENCHMARK.rune.active) HELPER_DIFF_STATE.rune.prev = nextRunePrev;
    persistPinnedLayout('rune', nextRunePrev);
    renderHelperBenchmarkBar('rune', 'rune_diff_summary_bar', combinedLog10, nextRunePrev);
    renderHelperDiffBanner('rune_diff_summary_bar', 'rune', HELPER_DIFF_STATE.rune.diffs);

 renderSlotBlock('slot_armor_top', '방어구 (상의)', finalArmor.slots[0]);
 renderSlotBlock('slot_armor_mid', '방어구 (하의)', finalArmor.slots[1]);
 renderSlotBlock('slot_armor_bot', '방어구 (신발)', finalArmor.slots[2]);
 renderSlotBlock('slot_abyss', '심연장식', finalEmbAb.abyss);
 renderSlotBlock('slot_ring', '반지', finalAcc.ring);
 renderSlotBlock('slot_neck', '목걸이', finalAcc.neck);
 renderSlotBlock('slot_emblem', '엠블렘', finalEmbAb.emblem);
 renderSlotBlock('slot_weap_1', '무기 1슬롯 (대낫)', finalWeap.slots[0], !weapUnlockFlags[0], '영원 대낫 제작 시 해금');
 renderSlotBlock('slot_weap_2', '무기 2슬롯 (오브)', finalWeap.slots[1], !weapUnlockFlags[1], '영원 오브 제작 시 해금');
 renderSlotBlock('slot_weap_3', '무기 3슬롯 (장식)', finalWeap.slots[2], !weapUnlockFlags[2], '영원 장식 제작 시 해금');

    const grandEl = document.getElementById('rune_grand_total_mult');
    if (grandEl) {
      grandEl.innerText = combinedLog10 === 0 ? "1배 (보유 룬을 선택하세요)"
        : (combinedLog10 < 32 ? formatKoreanNumber(Math.pow(10, combinedLog10)) + "배" : `약 ${Math.pow(10, combinedLog10 - Math.floor(combinedLog10)).toFixed(2)} × 10^${Math.floor(combinedLog10)}배`);
    }
    const breakEl = document.getElementById('rune_mult_breakdown');
    if (breakEl) {
      breakEl.innerHTML = `
 <div class="rune-mult-row"><span>방어구 3칸 종합 배율</span><strong>${formatKoreanNumber(Math.round(finalArmor.mult))}배</strong></div>
 <div class="rune-mult-row"><span>반지 + 목걸이 종합 배율</span><strong>${formatKoreanNumber(Math.round(finalAcc.mult))}배</strong></div>
 <div class="rune-mult-row"><span>엠블렘 + 심연장식 종합 배율</span><strong>${formatKoreanNumber(Math.round(finalEmbAb.mult))}배</strong></div>
 <div class="rune-mult-row"><span>무기 3칸 종합 배율</span><strong>${formatKoreanNumber(Math.round(finalWeap.mult))}배</strong></div>`;
    }

    const reportEl = document.getElementById('rune_detail_report_list');
    if (!reportEl) return;
    const allSlots = [
      { label:'방어구 · 상의', rune:finalArmor.slots[0], pool:ownedArmor }, { label:'방어구 · 하의', rune:finalArmor.slots[1], pool:ownedArmor },
      { label:'방어구 · 신발', rune:finalArmor.slots[2], pool:ownedArmor }, { label:'반지', rune:finalAcc.ring, pool:ownedRings },
      { label:'목걸이', rune:finalAcc.neck, pool:ownedNecks }, { label:'엠블렘', rune:finalEmbAb.emblem, pool:ownedEmblems },
      { label:'심연장식', rune:finalEmbAb.abyss, pool:ownedAbyss }, { label:'무기 1슬롯', rune:finalWeap.slots[0], pool:ownedWeapons },
      { label:'무기 2슬롯', rune:finalWeap.slots[1], pool:ownedWeapons }, { label:'무기 3슬롯', rune:finalWeap.slots[2], pool:ownedWeapons }
    ];
    const eqIds = new Set(allSlots.filter(s => s.rune).map(s => s.rune.id));
    const reportHtml = allSlots.filter(s => s.rune).map(it => {
      const same = findSameMultiplierRunes(it.rune, it.pool, eqIds);
      return `<div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:12px 16px; line-height:1.55;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:4px;">
          <div style="display:flex; align-items:center; gap:6px;"><span style="font-size:12px; background:#1e293b; color:#cbd5e1; padding:2px 8px; border-radius:6px; font-weight:700;">${it.label}</span><span class="grade-badge ${getRuneTierBadgeClass(it.rune.tier)}">${getRuneTierKr(it.rune.tier)}</span><strong style="font-size:15px; color:#ffffff;">${it.rune.name}</strong></div>
          <span style="font-size:12.5px; color:#cbd5e1;">발동 조건: <strong style="color:#f8fafc;">${it.rune.cond}</strong></span>
        </div>
        <div style="font-size:13.5px; color:#94a3b8;">효과: <span style="color:#e2e8f0;">${it.rune.desc}</span></div>
        ${same.length ? `<div style="margin-top:6px;"><span class="same-rune-badge">똑같은 룬 (대체 가능): <strong>${same.join(', ')}</strong></span></div>` : ''}
      </div>`;
    }).join('');
    reportEl.innerHTML = reportHtml || `<div style="text-align:center; padding:24px; color:#94a3b8; background:#0f172a; border-radius:10px; border:1px dashed #334155;">위 목록에서 보유 중인 룬을 클릭해 주세요.</div>`;
  
    window._latestBestRuneEval = {
      log10: combinedLog10,
      combinedLog10: combinedLog10,
      hasMs: false,
      msSlots: {},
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
  }
  

  // =========================================================================
  // [SECTION 12] 소울커넥트 코어 선택 도우미 (v.1.4.0)
  // =========================================================================
  let currentConnectTierTab = 'ancient';
  let currentConnectStageSlots = 6;
  let currentConnectJob = 'reaper';
  let currentConnectElem = 'fire';
  let ownedCoresMap = new Map();

  const CORE_GROUPS_META = [
    { num: 1, colorName: "파란색", title: "코어 1 (스킬 계열 : 소울 강타 / 소울 스킬 / 소울 영웅 스킬)", accCls: "acc-advanced", badgeCls: "grade-advanced" },
    { num: 2, colorName: "노란색", title: "코어 2 (속성 피해 : 불 / 번개 / 어둠)", accCls: "acc-normal", badgeCls: "grade-normal" },
    { num: 3, colorName: "빨간색", title: "코어 3 (수호신 : 표식 / 변신 / 도감)", accCls: "acc-mythic", badgeCls: "grade-mythic" },
    { num: 4, colorName: "초록색", title: "코어 4 (전직/직업 : 각성기 / 대사신 / 미스틱 / 팬텀 / 레벨)", accCls: "acc-middle", badgeCls: "grade-middle" },
    { num: 5, colorName: "핑크색", title: "코어 5 (보스/확률 : 승급전 / 보스전 / 하이퍼 크리티컬 확률)", accCls: "acc-mythic", badgeCls: "grade-mythic" },
    { num: 6, colorName: "보라색", title: "코어 6 (룬 던전/피해 : 스테이지 / 룬 던전 / 하이퍼 크리티컬 피해)", accCls: "acc-unique", badgeCls: "grade-unique" }
  ];

  const CORE_TYPES_DB = [
    { id:"c1_strike", num:1, name:"소울 강타", jobReq:"reaper", p12:300, p16:1800, p20:21000, unit:"소울 강타 피해량", cond:"대사신(강타) 유효 코어" },
    { id:"c1_skill", num:1, name:"소울 스킬", jobReq:"mage", p12:300, p16:1800, p20:21000, unit:"소울 스킬 피해량", cond:"아크메이지(스킬) 유효 코어" },
    { id:"c1_hero", num:1, name:"소울 영웅 스킬", jobReq:"lord", p12:300, p16:1800, p20:21000, unit:"소울 영웅 스킬 피해량", cond:"팬텀(영웅스킬) 유효 코어" },
    { id:"c2_fire", num:2, name:"속성 : 불", elemReq:"fire", p12:200, p16:1200, p20:14000, unit:"모든 불 속성 피해(곱연산)", cond:"불 속성 유효 코어" },
    { id:"c2_light", num:2, name:"속성 : 번개", elemReq:"light", p12:200, p16:1200, p20:14000, unit:"모든 번개 속성 피해(곱연산)", cond:"번개 속성 유효 코어" },
    { id:"c2_dark", num:2, name:"속성 : 어둠", elemReq:"dark", p12:200, p16:1200, p20:14000, unit:"모든 어둠 속성 피해(곱연산)", cond:"어둠 속성 유효 코어" },
    { id:"c3_mark", num:3, name:"수호신 : 표식", isMark:true, p12:0, p16:0, p20:120000, unit:"표식당 피해 증폭(표식+5, 최대+1000)", cond:"표식 수호신/정령 전용 (현재 비주류)" },
    { id:"c3_trans", num:3, name:"수호신 : 변신", p12:100, p16:600, p20:7000, unit:"변신 시 피해량 증폭", cond:"수호신 변신 시 적용 (총 77배)" },
    { id:"c3_book", num:3, name:"수호신 : 도감", p12:300, p16:1800, p20:21000, unit:"모든 피해량(곱연산)", cond:"수호신 도감 100% 5개 이상 달성 (코어3 1티어 종결!)" },
    { id:"c4_awk", num:4, name:"전직 : 각성기", isAwkSkill:true, p12:50, p16:300, p20:3500, unit:"각성기 피해량(곱연산)", cond:"각성기 스킬에만 적용 (총 38.5배)" },
    { id:"c4_reaper", num:4, name:"전직 : 대사신", jobReq:"reaper", p12:200, p16:1200, p20:14000, unit:"대사신 크리티컬 피해량(곱연산)", cond:"대사신 전용 유효 코어 (총 154배)" },
    { id:"c4_mystic", num:4, name:"전직 : 미스틱", jobReq:"mage", p12:200, p16:1200, p20:14000, unit:"미스틱 크리티컬 피해량(곱연산)", cond:"미스틱/아크메이지 전용 유효 코어 (총 154배)" },
    { id:"c4_phantom", num:4, name:"전직 : 팬텀", jobReq:"lord", p12:200, p16:1200, p20:14000, unit:"팬텀 크리티컬 피해량(곱연산)", cond:"팬텀/다크로드 전용 유효 코어 (총 154배)" },
    { id:"c4_level", num:4, name:"전직 : 레벨", p12:300, p16:1800, p20:21000, unit:"모든 피해량(곱연산)", cond:"3차 전직 달성 시 전 직업 유효 (코어4 1티어 종결!)" },
    { id:"c5_promo", num:5, name:"콘텐츠 : 승급전", p12:300, p16:1800, p20:21000, unit:"모든 피해량(곱연산)", cond:"고대급 소울헌터 1단계 클리어 (총 231배)" },
    { id:"c5_boss", num:5, name:"콘텐츠 : 보스전", p12:500, p16:3000, p20:35000, unit:"모든 피해량(곱연산)", cond:"하데스 10단계 클리어 (단독 385배 고효율!)" },
 { id:"c5_hcrit_rate", num:5, name:"하이퍼 크리티컬 확률", isHyperRate:true, p12:15, p16:35, p20:50, unit:"하이퍼 크리티컬 확률(%)", cond:"코어6 '하이퍼 크리티컬 피해'와 세트 장착 시 최종 종결!"},
    { id:"c6_stage", num:6, name:"콘텐츠 : 스테이지", p12:200, p16:1200, p20:14000, unit:"모든 피해량(곱연산)", cond:"스테이지 350챕터 도달 (총 154배)" },
    { id:"c6_dungeon", num:6, name:"룬 던전", p12:300, p16:1800, p20:21000, unit:"모든 피해량(곱연산)", cond:"룬 던전 154단계 클리어 (단독 231배)" },
 { id:"c6_hcrit_dmg", num:6, name:"하이퍼 크리티컬 피해", isHyperDmg:true, p12:2500, p16:90000, p20:12250000, unit:"하이퍼 크리티컬 피해(%)", cond:"코어5 '하이퍼 크리티컬 확률'미장착 시 하크확 0%로 무효!"}
  ];

  const CORE_TIER_META = {
    advanced: { kr: "상급", maxCap: 10, maxP: 12, atkPct: 200,  ampPct: 0,      badge: "grade-advanced" },
    unique:   { kr: "특급", maxCap: 12, maxP: 16, atkPct: 500,  ampPct: 0,      badge: "grade-unique" },
    legend:   { kr: "전설", maxCap: 14, maxP: 20, atkPct: 1000, ampPct: 0,      badge: "grade-legend" },
    mythic:   { kr: "신화", maxCap: 17, maxP: 28, atkPct: 1000, ampPct: 6000,   badge: "grade-mythic" },
    ancient:  { kr: "고대", maxCap: 20, maxP: 32, atkPct: 1000, ampPct: 546000, badge: "grade-ancient" }
  };

  function switchConnectTierTab(tier) {
    currentConnectTierTab = tier;
    ['ancient', 'mythic', 'legend', 'unique', 'advanced'].forEach(t => {
      const btn = document.getElementById('sctab_' + t);
      if (btn) btn.className = 'connect-tier-tab' + (t === tier ? ' active-' + t : '');
    });
    renderConnectAccordions();
  }

  function syncAncientCoresToRuneHelper() {
    let ancCoreCnt = 0;
    ownedCoresMap.forEach((cnt, key) => {
      if (key.startsWith('ancient__') && cnt > 0) ancCoreCnt += cnt;
    });
    const coreSel = document.getElementById('rc_anc_core');
    if (coreSel && ancCoreCnt >= 3 && coreSel.value === '0') { coreSel.value = '3'; calculateBestRuneLoadout(); }
  }

  function toggleCoreOwned(tier, coreId) {
    const key = `${tier}__${coreId}`;
    if ((ownedCoresMap.get(key) || 0) > 0) ownedCoresMap.delete(key);
    else ownedCoresMap.set(key, 1);
    syncAncientCoresToRuneHelper();
    renderConnectAccordions();
    calculateBestConnectLoadout();
    triggerAutoSave();
  }

  function addCoreDuplicate(event, tier, coreId) {
    event.stopPropagation();
    const key = `${tier}__${coreId}`;
    const cur = ownedCoresMap.get(key) || 0;
    ownedCoresMap.set(key, cur >= 2 ? 1 : 2);
    syncAncientCoresToRuneHelper();
    renderConnectAccordions();
    calculateBestConnectLoadout();
    triggerAutoSave();
  }

  function selectAllCurrentTierCores() {
    CORE_TYPES_DB.forEach(c => {
      const key = `${currentConnectTierTab}__${c.id}`;
      if (!ownedCoresMap.has(key)) ownedCoresMap.set(key, 1);
    });
    syncAncientCoresToRuneHelper();
    renderConnectAccordions();
    calculateBestConnectLoadout();
    triggerAutoSave();
  }

  function clearAllOwnedCores() {
    ownedCoresMap.clear();
    renderConnectAccordions();
    calculateBestConnectLoadout();
    triggerAutoSave();
  }

  function toggleGroupCores(coreNum, selectAll) {
    CORE_TYPES_DB.filter(c => c.num === coreNum).forEach(c => {
      const key = `${currentConnectTierTab}__${c.id}`;
      if (selectAll) ownedCoresMap.set(key, 1);
      else ownedCoresMap.delete(key);
    });
    syncAncientCoresToRuneHelper();
    renderConnectAccordions();
    calculateBestConnectLoadout();
    triggerAutoSave();
  }

  function getCoreUserMaxStep(coreDef) {
    if (coreDef.jobReq && coreDef.jobReq !== currentConnectJob) return 0;
    if (coreDef.elemReq && coreDef.elemReq !== currentConnectElem) return 0;
    if (coreDef.isAwkSkill && (document.getElementById('sc_cond_awk_seal')?.checked ?? true)) return 0;
    if (coreDef.isMark && (document.getElementById('sc_cond_no_mark')?.checked ?? true)) return 0;

    if (coreDef.id === 'c3_book')    return parseInt(document.getElementById('sc_sel_book')?.value ?? '3', 10);
    if (coreDef.id === 'c4_level')   return parseInt(document.getElementById('sc_sel_joblv')?.value ?? '3', 10);
    if (coreDef.id === 'c5_promo')   return parseInt(document.getElementById('sc_sel_promo')?.value ?? '3', 10);
    if (coreDef.id === 'c5_boss')    return parseInt(document.getElementById('sc_sel_boss')?.value ?? '3', 10);
    if (coreDef.id === 'c6_stage')   return parseInt(document.getElementById('sc_sel_stage')?.value ?? '3', 10);
    if (coreDef.id === 'c6_dungeon') return parseInt(document.getElementById('sc_sel_dungeon')?.value ?? '3', 10);
    return 3;
  }

  function getEffectiveCoreStep(coreDef, tier) {
    const tierCap = tier === 'advanced' ? 1 : (tier === 'unique' ? 2 : 3);
    return Math.min(tierCap, getCoreUserMaxStep(coreDef));
  }

  function isCoreValidForUser(coreDef) {
    return getCoreUserMaxStep(coreDef) > 0;
  }

  function onAwkSealChange() {
    renderConnectAccordions();
    calculateBestConnectLoadout();
    triggerAutoSave();
  }

  function getCoreThemeSummary(c, tier) {
    const effStep = getEffectiveCoreStep(c, tier);
    if (effStep <= 0) return `조건 미달 (깡공·증폭만 적용)`;
    if (c.isHyperRate) return `하크확 총 +${effStep === 1 ? 15 : (effStep === 2 ? 50 : 100)}%`;
    if (c.isHyperDmg) return `하크피 총 +${formatKoreanNumber(effStep === 1 ? 2500 : (effStep === 2 ? 92500 : 12342500))}%`;
    const sumPct = effStep === 1 ? c.p12 : (effStep === 2 ? (c.p12 + c.p16) : (c.p12 + c.p16 + c.p20));
    const stepLabel = (tier !== 'advanced' && tier !== 'unique' && effStep < 3) ? ` (${effStep === 1 ? '12P' : '16P'} 부분적용)` : '';
    return `${c.unit} +${sumPct.toLocaleString()}%${stepLabel}`;
  }

  let currentConnectCoreGroup = 1;
  function selectConnectCoreGroup(num) {
    currentConnectCoreGroup = num;
    renderConnectAccordions();
  }

  function renderConnectAccordions() {
    const container = document.getElementById('connect_accordion_container');
    if (!container) return;
    const tMeta = CORE_TIER_META[currentConnectTierTab];

    // 1. 코어 1~6 라디오 스위치 바
    const radioBarHtml = `<div class="part-radio-bar-6">${CORE_GROUPS_META.map(g => {
      const list = CORE_TYPES_DB.filter(c => c.num === g.num);
      let ownedCnt = 0;
      list.forEach(c => ownedCnt += (ownedCoresMap.get(`${currentConnectTierTab}__${c.id}`) || 0));
      const isAct = (currentConnectCoreGroup === g.num);
      return `<button type="button" class="part-radio-btn ${isAct ? 'active' : ''}" onclick="selectConnectCoreGroup(${g.num})">
        <div style="display:flex; align-items:center; gap:5px;"><div class="core-hex-badge core-color-${g.num}" style="width:18px; height:18px; font-size:9px;">${g.num}</div><span>코어 ${g.num}</span></div>
        <span style="font-size:10px; color:${ownedCnt > 0 ? '#fde047' : '#94a3b8'};">${g.colorName} (${ownedCnt}개)</span>
      </button>`;
    }).join('')}</div>`;

    // 2. 선택된 코어 그룹 카드 그리드
    const curGroup = CORE_GROUPS_META.find(g => g.num === currentConnectCoreGroup) || CORE_GROUPS_META[0];
    const list = CORE_TYPES_DB.filter(c => c.num === curGroup.num);
    const cardsHtml = list.map(c => {
      const cnt = ownedCoresMap.get(`${currentConnectTierTab}__${c.id}`) || 0;
      const userStep = getCoreUserMaxStep(c);
      const effStep = getEffectiveCoreStep(c, currentConnectTierTab);

      let validBadge = '';
      if (effStep <= 0) {
        let rsn = '조건미달(잡)';
        if (c.jobReq && c.jobReq !== currentConnectJob) rsn = '타직업(잡)';
        else if (c.elemReq && c.elemReq !== currentConnectElem) rsn = '타속성(잡)';
        else if (c.isAwkSkill) rsn = '각성기봉인(잡)';
        else if (c.isMark) rsn = '적운영미사용(잡)';
        validBadge = `<span class="mini-tag" style="background:#475569; color:#cbd5e1;">${rsn}</span>`;
      } else if (userStep < 3 && currentConnectTierTab !== 'advanced') {
        validBadge = `<span class="mini-tag" style="background:#d97706; color:#fff;">${userStep === 1 ? '12P만' : '16P만'}발동</span>`;
      } else {
        validBadge = `<span class="mini-tag" style="background:#059669; color:#fff;">유효</span>`;
      }

      const dupBtn = cnt > 0
        ? `<span onclick="addCoreDuplicate(event, '${currentConnectTierTab}', '${c.id}')" class="mini-tag" style="background:${cnt >= 2 ? '#e11d48' : '#334155'}; color:#fff; cursor:pointer;">${cnt >= 2 ? '2개보유' : '+중복'}</span>`
        : '';

      return `<div class="item-select-box ${cnt > 0 ? 'selected' : ''}" onclick="toggleCoreOwned('${currentConnectTierTab}', '${c.id}')">
        <div class="item-box-badges">${dupBtn}${validBadge}</div>
        <div style="display:flex; align-items:center; gap:6px; margin-top:12px;"><div class="core-hex-badge core-color-${curGroup.num}" style="width:22px; height:22px; font-size:10px;">${curGroup.num}</div><div class="item-box-name" style="margin-top:0;">${c.name}</div></div>
        <div class="item-box-sub" style="margin-top:4px; color:#cbd5e1;">[${tMeta.maxP}P] ${getCoreThemeSummary(c, currentConnectTierTab)}</div>
      </div>`;
    }).join('');

    container.innerHTML = `${radioBarHtml}
      <div class="part-panel-box">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px; padding-bottom:8px; border-bottom:1px solid #1e293b;">
          <div style="font-size:13.5px; font-weight:800; color:#ffffff;"><span class="grade-badge ${tMeta.badge}" style="margin-right:5px;">${tMeta.kr} ${tMeta.maxP}P</span>${curGroup.title}</div>
          <div style="display:flex; gap:6px;">
            <button type="button" onclick="toggleGroupCores(${curGroup.num}, true)" style="background:#1e293b; border:1px solid #38bdf8; color:#bae6fd; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">코어${curGroup.num} 전체선택</button>
            <button type="button" onclick="toggleGroupCores(${curGroup.num}, false)" style="background:#1e293b; border:1px solid #475569; color:#94a3b8; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">해제</button>
          </div>
        </div>
        <div class="item-compact-grid">${cardsHtml}</div>
      </div>`;

    let totalOwned = 0;
    ownedCoresMap.forEach(v => totalOwned += v);
    const badge = document.getElementById('connect_owned_count_badge');
    if (badge) badge.innerText = `총 보유 선택: ${totalOwned}개`;
  }

  // 몬스터 카드 시너지 실시간 연동 평가 (하크확+하크피 활성: 공포·치명·진화 / 미활성: 노련·공포·진화)
  function getSoulConnectMcardSynEval(isHyperActive) {
    const cacheKey = isHyperActive ? 'on' : 'off';
    if (window._scMcardSynCache && window._scMcardSynCache[cacheKey]) {
      return window._scMcardSynCache[cacheKey];
    }

    let result = isHyperActive
      ? { synMult: 2640, label: '공포 9 · 치명 9 · 진화 9', source: '3신화 27P 기본 가정' }
      : { synMult: 1232, label: '노련 9 · 공포 9 · 진화 9', source: '3신화 27P 기본 가정' };

    if (typeof MONSTER_CARDS_DB !== 'undefined' && typeof mcardUserSpecs !== 'undefined' &&
        typeof mcardCondState !== 'undefined' && typeof findBestSynergyAssignmentForCombo === 'function') {
      const ownedList = [];
      MONSTER_CARDS_DB.forEach(c => {
        const sp = mcardUserSpecs[c.id];
        if (sp && sp.owned) {
          ownedList.push({ card: c, brk: sp.brk || 0, unlockedSyns: Array.isArray(sp.unlockedSyns) ? sp.unlockedSyns : [] });
        }
      });

      if (ownedList.length > 0) {
        const prevHcrit = mcardCondState.hcrit;
        mcardCondState.hcrit = Boolean(isHyperActive);
        try {
          const totalScore = typeof getEffectiveMcardTotalScore === 'function' ? getEffectiveMcardTotalScore() : 0;
          const synCache = new Map();
          let bestTot = -1, bestSyn = null;
          const evalCand = (arr) => {
            const eq = evaluateMcardEquipEffects(arr, totalScore);
            const sy = findBestSynergyAssignmentForCombo(arr, synCache);
            const tot = eq.equipMult * sy.synMult;
            if (tot > bestTot) { bestTot = tot; bestSyn = sy; }
          };
          const n = ownedList.length;
          if (n <= 3) {
            evalCand(ownedList);
          } else {
            for (let i = 0; i < n - 2; i++)
              for (let j = i + 1; j < n - 1; j++)
                for (let k = j + 1; k < n; k++)
                  evalCand([ownedList[i], ownedList[j], ownedList[k]]);
          }
          if (bestSyn && bestSyn.details) {
            const parts = MCARD_SYN_KEYS
              .map(sk => ({ sk, d: bestSyn.details[sk] }))
              .filter(x => x.d && x.d.pts >= 3)
              .map(x => `${MCARD_SYN_META[x.sk].name} ${x.d.pts}`);
            result = {
              synMult: Math.max(1, bestSyn.synMult || 1),
              label: parts.length ? parts.join(' · ') : '활성 시너지 없음',
              source: '내 몬스터 카드 자동 연동'
            };
          }
        } finally {
          mcardCondState.hcrit = prevHcrit;
        }
      }
    }

    if (!window._scMcardSynCache) window._scMcardSynCache = {};
    window._scMcardSynCache[cacheKey] = result;
    return result;
  }

  function evaluateConnectCombo(combo, includeMcardSyn = true) {
    let totalHyperRatePct = 0, hasHyperRate = false, hasHyperDmg = false;
    for (const item of combo) {
      if (item.core.isHyperRate) {
        const effStep = getEffectiveCoreStep(item.core, item.tier);
        if (effStep > 0) { hasHyperRate = true; totalHyperRatePct += (effStep === 1 ? 15 : (effStep === 2 ? 50 : 100)); }
      }
      if (item.core.isHyperDmg) {
        if (getEffectiveCoreStep(item.core, item.tier) > 0) hasHyperDmg = true;
      }
    }

    const groups = { 1:[], 2:[], 3:[], 4:[], 5:[], 6:[] };
    combo.forEach(item => groups[item.core.num].push(item));

    let totalLog10 = 0;
    const groupMults = {};

    for (let num = 1; num <= 6; num++) {
      const gList = groups[num];
      if (!gList.length) { groupMults[num] = 1; continue; }

      let sumAtkPct = 0, sumAmpPct = 0, hyperDmgMult = 1;
      const themePctByCoreId = {};
      for (const inst of gList) {
        const tMeta = CORE_TIER_META[inst.tier];
        sumAtkPct += tMeta.atkPct;
        sumAmpPct += tMeta.ampPct;
        const c = inst.core;
        const effStep = getEffectiveCoreStep(c, inst.tier);

        if (c.isHyperDmg) {
          if (hasHyperRate && totalHyperRatePct > 0 && effStep > 0) {
            const dmgPct = effStep === 1 ? 2500 : (effStep === 2 ? 92500 : 12342500);
            const rate = Math.min(1, totalHyperRatePct / 100);
            const effHyperMult = 1 + (dmgPct / 100) * rate;
            hyperDmgMult = Math.max(hyperDmgMult, effHyperMult);
          }
        } else if (effStep > 0 && !c.isHyperRate) {
          let tm = 1;
          if (c.isMark) {
            const mainGrdVal = document.getElementById('sc_sel_main_grd')?.value ?? '2';
            const jeokBrkVal = document.getElementById('sc_sel_jeok_brk')?.value ?? '10';
            const mainGrdMult = { '0': 5316, '1': 13511, '2': 32960, '3': 239516, '4': 3025215 }[mainGrdVal] || 32960;
            const jeokMultMap = {
              '6':  { 1: 51,  2: 301,  3: 360301 },
              '9':  { 1: 131, 2: 781,  3: 936781 },
              '10': { 1: 301, 2: 1801, 3: 2161801 }
            };
            const jeokTotalMult = (jeokMultMap[jeokBrkVal] || jeokMultMap['10'])[effStep] || 1;
            tm = Math.max(1, jeokTotalMult / mainGrdMult);
          }
          else if (c.isAwkSkill) tm = 1 + (effStep === 1 ? 50 : (effStep === 2 ? 350 : 3850)) / 100;
          else tm = 1 + (effStep === 1 ? c.p12 : (effStep === 2 ? (c.p12 + c.p16) : (c.p12 + c.p16 + c.p20))) / 100;
          if (tm > 1) themePctByCoreId[c.id] = (themePctByCoreId[c.id] || 0) + (tm - 1);
        }
      }

      const atkMult = 1 + (sumAtkPct / 100);
      const ampMult = 1 + (sumAmpPct / 100);
      let themeTotalMult = 1;
      for (const cid in themePctByCoreId) themeTotalMult *= (1 + themePctByCoreId[cid]);

      if (num === 6 && hasHyperRate && hasHyperDmg && hyperDmgMult > 1) {
        themeTotalMult *= hyperDmgMult;
      }

      const gMult = atkMult * ampMult * themeTotalMult;
      groupMults[num] = gMult;
      totalLog10 += Math.log10(Math.max(1, gMult));
    }

    const isHyperActive = Boolean(hasHyperRate && hasHyperDmg && totalHyperRatePct > 0);
    const mcardSyn = (includeMcardSyn && combo.length > 0) ? getSoulConnectMcardSynEval(isHyperActive) : null;
    if (mcardSyn && mcardSyn.synMult > 1) {
      totalLog10 += Math.log10(mcardSyn.synMult);
    }

    return { totalLog10, groupMults, mcardSyn, isHyperActive };
  }

  function getSingleInstanceScore(inst) {
    return evaluateConnectCombo([inst], false).groupMults[inst.core.num] || 1;
  }

  const SC_GEMS_STORAGE_KEY = 'shk_sc_gems_inv_v1';
  let ownedSoulGems = [];
  try {
    const rawGems = localStorage.getItem(SC_GEMS_STORAGE_KEY);
    if (rawGems) ownedSoulGems = JSON.parse(rawGems) || [];
  } catch (e) {}

  function saveSoulGemsToLocal() {
    try { localStorage.setItem(SC_GEMS_STORAGE_KEY, JSON.stringify(ownedSoulGems)); } catch (e) {}
  }

  let currentScGemAddTier = 'ancient';
  let scGemAutoTabTimer = null;

  function applyScGemStatFieldLocks(tier) {
    const atkEl = document.getElementById('sc_gem_add_atk');
    const ampEl = document.getElementById('sc_gem_add_amp');
    const allowAtk = (tier !== 'advanced');
    const allowAmp = (tier === 'ancient' || tier === 'mythic');

    if (atkEl) {
      atkEl.disabled = !allowAtk;
      atkEl.style.opacity = allowAtk ? '1' : '0.36';
      atkEl.placeholder = allowAtk ? '생략가능' : '상급 없음';
      atkEl.enterKeyHint = allowAmp ? 'next' : 'done';
      if (!allowAtk) atkEl.value = '';
    }
    if (ampEl) {
      ampEl.disabled = !allowAmp;
      ampEl.style.opacity = allowAmp ? '1' : '0.36';
      ampEl.placeholder = allowAmp ? '생략가능' : (tier === 'advanced' ? '상급 없음' : '전설·특급 없음');
      ampEl.enterKeyHint = 'done';
      if (!allowAmp) ampEl.value = '';
    }

    // PC / 모바일 + 등급별 입력 안내 바 자동 표시 (자릿수가 달라 Enter·Space / [다음·완료] 이동 이유 명시)
    const inputBar = document.querySelector('#sc_gem_modal_overlay .sc-gem-input-bar');
    if (inputBar && inputBar.parentNode) {
      let hintEl = document.getElementById('sc_gem_input_hint_bar');
      if (!hintEl) {
        hintEl = document.createElement('div');
        hintEl.id = 'sc_gem_input_hint_bar';
        hintEl.style.cssText = 'font-size:11.5px; color:#bae6fd; background:rgba(14,165,233,0.12); border:1px solid rgba(56,189,248,0.35); border-radius:8px; padding:6px 10px; margin-bottom:8px; line-height:1.45;';
        inputBar.parentNode.insertBefore(hintEl, inputBar);
      }
      const isMob = typeof isMobileDonationEnv === 'function' && isMobileDonationEnv();
      if (allowAmp) {
        hintEl.innerHTML = isMob
 ? '<strong>입력 팁:</strong>사슬➔포인트 자동 이동 후, <strong>보석공%·공증%</strong>은 자릿수가 달라 키보드 <strong style="color:#fde047;">[다음 / 완료]</strong>버튼으로 이동·추가해 주세요!'
 : '<strong>입력 팁:</strong>사슬➔포인트 자동 이동 후, <strong>보석공%·공증%</strong>은 자릿수가 달라 <strong style="color:#fde047;">Enter 또는 Space</strong>로 다음 칸 이동·추가해 주세요!';
      } else if (allowAtk) {
        hintEl.innerHTML = isMob
 ? '<strong>입력 팁:</strong>사슬➔포인트 자동 이동 후, <strong>보석공%</strong>(자릿수 가변·생략가능) 입력 뒤 키보드 <strong style="color:#fde047;">[완료]</strong>로 바로 추가! <span style="color:#94a3b8;">(전설·특급은 공증 없음)</span>'
 : '<strong>입력 팁:</strong>사슬➔포인트 자동 이동 후, <strong>보석공%</strong>(자릿수 가변·생략가능) 입력 뒤 <strong style="color:#fde047;">Enter 또는 Space</strong>로 바로 추가! <span style="color:#94a3b8;">(전설·특급은 공증 없음)</span>';
      } else {
 hintEl.innerHTML = '<strong>입력 팁:</strong>상급 보석은 공/공증이 없어 <strong>사슬 ➔ 포인트</strong>입력 즉시 자동 추가됩니다!';
      }
    }
  }

  function selectScGemAddTier(tier) {
    currentScGemAddTier = tier;
    document.querySelectorAll('#sc_gem_tier_radio_bar .radio-pill').forEach(el => {
      el.classList.toggle('selected', el.getAttribute('data-gtier') === tier);
    });
    applyScGemStatFieldLocks(tier);
  }

  function onScGemChainInput(el) {
    const raw = el.value.replace(/[^0-9]/g, '');
    if (!raw) return;
    el.value = raw.slice(-1);
    if (document.getElementById('sc_gem_autotab_chk')?.checked) {
      const ptEl = document.getElementById('sc_gem_add_pt');
      if (ptEl) { ptEl.focus(); ptEl.select(); }
    }
  }

  function advanceAfterScGemPt() {
    if (currentScGemAddTier === 'advanced') {
      // 상급은 보석공% / 보석공증%가 없으므로 포인트 입력 직후 즉시 자동 추가
      addSoulConnectGemFromInput(true);
    } else {
      // 특급·전설·신화·고대는 보석공% 입력칸으로 자동 이동 (미리 추가 방지!)
      const atkEl = document.getElementById('sc_gem_add_atk');
      if (atkEl && !atkEl.disabled) { atkEl.focus(); atkEl.select(); }
    }
  }

  function onScGemPtInput(el) {
    if (scGemAutoTabTimer) { clearTimeout(scGemAutoTabTimer); scGemAutoTabTimer = null; }
    const raw = el.value.replace(/[^0-9]/g, '');
    if (!raw) return;
    let num = parseInt(raw, 10);
    if (num > 15) { num = parseInt(raw.slice(-1), 10); }
    el.value = num;

    if (!document.getElementById('sc_gem_autotab_chk')?.checked) return;
    const chVal = document.getElementById('sc_gem_add_chain')?.value.trim();
    if (!chVal) return;

    if (num === 1 && raw.length === 1) {
      scGemAutoTabTimer = setTimeout(() => { advanceAfterScGemPt(); }, 380);
    } else {
      advanceAfterScGemPt();
    }
  }

  function onScGemKeyDown(e, field) {
    const tid = e.target?.id || '';
    if (e.key === 'Enter' || e.key === ' ') { 
      e.preventDefault();
      if (field === 'chain') {
        const ptEl = document.getElementById('sc_gem_add_pt');
        if (ptEl) { ptEl.focus(); ptEl.select(); }
      } else if (field === 'pt') {
        advanceAfterScGemPt();
      } else if (tid === 'sc_gem_add_atk') {
        // 고대·신화는 보석공증%로 이동, 전설·특급은 공증 없으므로 즉시 추가!
        const ampEl = document.getElementById('sc_gem_add_amp');
        if (ampEl && !ampEl.disabled) { ampEl.focus(); ampEl.select(); }
        else addSoulConnectGemFromInput(true);
      } else {
        addSoulConnectGemFromInput(true);
      }
    } else if (e.key === 'Backspace' && e.target.value === '') {
      if (tid === 'sc_gem_add_amp') {
        e.preventDefault();
        const atkEl = document.getElementById('sc_gem_add_atk');
        if (atkEl && !atkEl.disabled) { atkEl.focus(); atkEl.select(); }
      } else if (tid === 'sc_gem_add_atk') {
        e.preventDefault();
        const ptEl = document.getElementById('sc_gem_add_pt');
        if (ptEl) { ptEl.focus(); ptEl.select(); }
      } else if (field === 'pt') {
        e.preventDefault();
        const chEl = document.getElementById('sc_gem_add_chain');
        if (chEl) { chEl.focus(); chEl.select(); }
      }
    }
  }

  function addSoulConnectGemFromInput(isAutoTab = false) {
    if (scGemAutoTabTimer) { clearTimeout(scGemAutoTabTimer); scGemAutoTabTimer = null; }
    const chEl = document.getElementById('sc_gem_add_chain');
    const ptEl = document.getElementById('sc_gem_add_pt');
    const atkEl = document.getElementById('sc_gem_add_atk');
    const ampEl = document.getElementById('sc_gem_add_amp');
    const qtyEl = document.getElementById('sc_gem_add_qty');
    const chain = parseInt(chEl?.value || '', 10);
    const pt = parseInt(ptEl?.value || '', 10);
    if (isNaN(chain) || isNaN(pt) || chain < 1 || pt < 1) return;

    const allowAtk = (currentScGemAddTier !== 'advanced');
    const allowAmp = (currentScGemAddTier === 'ancient' || currentScGemAddTier === 'mythic');
    const atk = allowAtk ? Math.max(0, parseInt(atkEl?.value || '0', 10) || 0) : 0;
    const amp = allowAmp ? Math.max(0, parseInt(ampEl?.value || '0', 10) || 0) : 0;
    const qty = Math.max(1, Math.min(24, parseInt(qtyEl?.value || '1', 10) || 1));

    for (let i = 0; i < qty; i++) {
      ownedSoulGems.push({ id: `gem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}_${i}`, tier: currentScGemAddTier, chain, pt, atk, amp });
    }
    saveSoulGemsToLocal();
    calculateBestConnectLoadout();
    renderSoulGemInventoryList();
    triggerAutoSave();

    if (chEl) chEl.value = '';
    if (ptEl) ptEl.value = '';
    if (atkEl) atkEl.value = '';
    if (ampEl) ampEl.value = '';
    if (qtyEl) qtyEl.value = '1';
    if (chEl) chEl.focus();
  }

  function addPresetSoulGems(tier, chain, pt, qty) {
    for (let i = 0; i < qty; i++) {
      ownedSoulGems.push({ id: `gem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}_${i}`, tier, chain, pt, atk: 0, amp: 0 });
    }
    saveSoulGemsToLocal();
    calculateBestConnectLoadout();
    renderSoulGemInventoryList();
    triggerAutoSave();
  }

  function removeSoulConnectGem(gemId) {
    ownedSoulGems = ownedSoulGems.filter(g => g.id !== gemId);
    saveSoulGemsToLocal();
    calculateBestConnectLoadout();
    renderSoulGemInventoryList();
    triggerAutoSave();
  }

  function clearAllSoulConnectGems() {
    if (!ownedSoulGems.length) return;
    ownedSoulGems = [];
    saveSoulGemsToLocal();
    calculateBestConnectLoadout();
    renderSoulGemInventoryList();
    triggerAutoSave();
  }

  function openScGemModal() {
    applyScGemStatFieldLocks(currentScGemAddTier);
    renderSoulGemInventoryList();
    document.getElementById('sc_gem_modal_overlay').style.display = 'flex';
    setTimeout(() => { document.getElementById('sc_gem_add_chain')?.focus(); }, 60);
  }
  function closeScGemModal() {
    document.getElementById('sc_gem_modal_overlay').style.display = 'none';
  }

  let currentScGemFilterTier = 'all'; // 'all' | 'ancient' | 'mythic' | 'legend' | 'unique' | 'advanced' | 'fodder'

  function selectScGemFilterTier(tier) {
    currentScGemFilterTier = tier;
    renderSoulGemInventoryList();
  }

  // 가상 [올고대 6코어 (20사슬 / 32P × 6)] 종결 배치를 캐싱 시뮬레이션해 미래에 꼭 쓰일 보석(예: 전설 8P 등)을 100% 보호!
  let _cachedFutureAncGemSig = '';
  let _cachedFutureAncGemIds = new Set();

  function getFutureAllAncientGemIds() {
    if (!ownedSoulGems.length) return new Set();
    const sig = ownedSoulGems.map(g => `${g.id}:${g.tier[0]}${g.chain}_${g.pt}_${g.atk||0}_${g.amp||0}`).join('|');
    if (sig === _cachedFutureAncGemSig) return _cachedFutureAncGemIds;
    const baseCore = CORE_TYPES_DB.find(c => c.id === 'c3_trans') || CORE_TYPES_DB[0];
    const virtual6Ancient = Array.from({ length: 6 }, (_, i) => ({ uid: `v_anc_${i}`, tier: 'ancient', core: baseCore }));
    const assigns = allocateGemsToCores(virtual6Ancient);
    const keepSet = new Set();
    if (assigns) assigns.forEach(list => list.forEach(g => keepSet.add(g.id)));
    _cachedFutureAncGemSig = sig;
    _cachedFutureAncGemIds = keepSet;
    return keepSet;
  }

  // 현재 장착 + 가상 올고대 6코어(32P×6) 양쪽에서 모두 안 쓰이는 [상급~신화] 보석은 전부 윗등급 [합성용]으로 판별!
  // (최상위 [고대] 보석만 24개 이상 완전 하위호환일 때만 합성용으로 안전 보호)
  function getFodderSoulGemIds() {
    const equippedIds = window._scEquippedGemIds || new Set();
    const futureAncIds = getFutureAllAncientGemIds();
    const fodder = new Set();

    ownedSoulGems.forEach(g => {
      // 1) 현재 장착 중이거나, 올고대 6코어(32P×6) 종결 배치에 쓰이는 보석은 절대 보호!
      if (equippedIds.has(g.id) || futureAncIds.has(g.id)) return;

      // 2) 상급 · 특급 · 전설 · 신화: 지금도 안 쓰고 올고대 종결에도 안 쓰이면 100% 윗등급 합성 재료!
      if (g.tier !== 'ancient') {
        fodder.add(g.id);
        return;
      }

      // 3) 고대 보석(최고 등급): 사슬≤·포인트≥·공≥·공증≥인 상위 보석이 이미 24개 이상일 때만 합성용 표시
      let strictlyBetterCnt = 0;
      for (const o of ownedSoulGems) {
        if (o.id === g.id) continue;
        if (o.chain <= g.chain && o.pt >= g.pt && (o.atk || 0) >= (g.atk || 0) && (o.amp || 0) >= (g.amp || 0)) {
          strictlyBetterCnt++;
        }
      }
      if (strictlyBetterCnt >= 24) fodder.add(g.id);
    });
    return fodder;
  }

  function deleteFodderSoulGems() {
    const fodderSet = getFodderSoulGemIds();
    if (fodderSet.size === 0) { alert('삭제할 합성용(미장착 하위) 보석이 없습니다!'); return; }
 if (!confirm(`현재 장착 및 올고대 6코어(32P×6) 종결 배치에 모두 쓰이지 않는 [합성용 보석 ${fodderSet.size}개]를 인벤토리에서 일괄 삭제하시겠습니까?\n(장착 보석 및 전설 8P 등 올고대용 보석은 안전하게 보호됩니다)`)) return;
    ownedSoulGems = ownedSoulGems.filter(g => !fodderSet.has(g.id));
    saveSoulGemsToLocal();
    calculateBestConnectLoadout();
    renderSoulGemInventoryList();
    triggerAutoSave();
 showGlobalCopyToast(`합성용 보석 ${fodderSet.size}개 정리 완료!`, '장착 보석과 올고대 종결용 보석은 안전하게 유지되었습니다.');
  }

  function renderSoulGemInventoryList() {
    const listEl = document.getElementById('sc_gem_inventory_list');
    const badgeEl = document.getElementById('sc_gem_inv_count_badge');
    const equippedIds = window._scEquippedGemIds || new Set();
    const futureAncIds = getFutureAllAncientGemIds();
    const fodderIds = getFodderSoulGemIds();

    if (badgeEl) {
      badgeEl.innerText = ownedSoulGems.length > 0
        ? `총 ${ownedSoulGems.length}개 · 장착 ${equippedIds.size}개${fodderIds.size ? ` · 합성용 ${fodderIds.size}개` : ''}`
        : '미등록 시 최대P 자동 가정';
    }
    const sumChips = document.getElementById('sc_gem_summary_chips');
    if (sumChips) {
      if (ownedSoulGems.length === 0) {
        sumChips.innerHTML = `<span class="cond-chip">보석 미등록 (코어별 최대P 자동 가정)</span>`;
      } else {
        const cnts = { ancient:0, mythic:0, legend:0, unique:0, advanced:0 };
        ownedSoulGems.forEach(g => { if (cnts[g.tier] !== undefined) cnts[g.tier]++; });
        const parts = [
          cnts.ancient ? `<span class="cond-chip is-on"><span class="sc-gem-dot g-ancient" style="margin:0;"></span>고대 ${cnts.ancient}</span>` : '',
          cnts.mythic  ? `<span class="cond-chip is-on"><span class="sc-gem-dot g-mythic" style="margin:0;"></span>신화 ${cnts.mythic}</span>` : '',
          cnts.legend  ? `<span class="cond-chip is-on"><span class="sc-gem-dot g-legend" style="margin:0;"></span>전설 ${cnts.legend}</span>` : '',
          (cnts.unique + cnts.advanced) ? `<span class="cond-chip">기타 ${cnts.unique + cnts.advanced}</span>` : '',
          fodderIds.size > 0 ? `<span class="cond-chip is-warn" style="border-color:#ef4444; color:#fca5a5;">합성용 ${fodderIds.size}</span>` : ''
        ].filter(Boolean).join('');
        sumChips.innerHTML = `<span class="cond-chip is-warn">총 ${ownedSoulGems.length}개 등록</span>${parts}`;
      }
    }
    if (!listEl) return;

    // 등급 필터 + 합성용 일괄 삭제 바 자동 주입
    let filterBar = document.getElementById('sc_gem_inv_filter_bar');
    if (!filterBar && listEl.parentNode) {
      filterBar = document.createElement('div');
      filterBar.id = 'sc_gem_inv_filter_bar';
      filterBar.style.cssText = 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;';
      listEl.parentNode.insertBefore(filterBar, listEl);
    }
    if (filterBar) {
      const cnts = { all: ownedSoulGems.length, ancient:0, mythic:0, legend:0, unique:0, advanced:0, fodder: fodderIds.size };
      ownedSoulGems.forEach(g => { if (cnts[g.tier] !== undefined) cnts[g.tier]++; });
      const tabs = [
        ['all','전체'], ['ancient','고대'], ['mythic','신화'], ['legend','전설'], ['unique','특급'], ['advanced','상급'], ['fodder','합성용']
      ].map(([k, l]) => `<button type="button" class="seg-pill-btn ${currentScGemFilterTier===k?'active':''}" onclick="selectScGemFilterTier('${k}')" style="padding:4px 8px; font-size:11px; ${k==='fodder'&&cnts.fodder>0?'border-color:#ef4444; color:#fca5a5;':''}">${l}(${cnts[k]})</button>`).join('');
      const delFodderBtn = fodderIds.size > 0
        ? `<button type="button" onclick="deleteFodderSoulGems()" style="background:linear-gradient(135deg,#dc2626,#991b1b); border:1px solid #fca5a5; color:#fff; font-size:11px; font-weight:900; padding:5px 10px; border-radius:7px; cursor:pointer; white-space:nowrap;">${shkIco('trash','is-danger')}합성용 ${fodderIds.size}개 일괄 삭제</button>`
        : '';
      filterBar.innerHTML = `<div style="display:flex; flex-wrap:wrap; gap:4px;">${tabs}</div>${delFodderBtn}`;
    }

    if (ownedSoulGems.length === 0) {
      listEl.innerHTML = `<span style="font-size:12px; color:#94a3b8;">등록된 보석이 없습니다. 위에서 <strong>[사슬] ➔ [포인트]</strong> 숫자만 연속 입력하면 보석이 즉시 추가되어 자동 배분됩니다!</span>`;
      return;
    }

    const tierKr = { ancient:'고대', mythic:'신화', legend:'전설', unique:'특급', advanced:'상급' };
    const tierRk = { ancient:5, mythic:4, legend:3, unique:2, advanced:1 };

 // 정렬: ① 장착 중 맨 위 ➔ ② 올고대 종결용() ➔ ③ 일반 보존 ➔ ④ 합성용() 맨 아래
    const visible = ownedSoulGems.filter(g => {
      if (currentScGemFilterTier === 'all') return true;
      if (currentScGemFilterTier === 'fodder') return fodderIds.has(g.id);
      return g.tier === currentScGemFilterTier;
    }).sort((a, b) => {
      const aEq = equippedIds.has(a.id) ? 1 : 0, bEq = equippedIds.has(b.id) ? 1 : 0;
      if (bEq !== aEq) return bEq - aEq;
      const aFut = futureAncIds.has(a.id) ? 1 : 0, bFut = futureAncIds.has(b.id) ? 1 : 0;
      if (bFut !== aFut) return bFut - aFut;
      const aFod = fodderIds.has(a.id) ? 1 : 0, bFod = fodderIds.has(b.id) ? 1 : 0;
      if (aFod !== bFod) return aFod - bFod;
      if ((tierRk[b.tier] || 0) !== (tierRk[a.tier] || 0)) return (tierRk[b.tier] || 0) - (tierRk[a.tier] || 0);
      return (b.pt - a.pt) || (a.chain - b.chain);
    });

    if (visible.length === 0) {
      listEl.innerHTML = `<span style="font-size:12px; color:#94a3b8;">선택한 필터에 해당하는 보석이 없습니다.</span>`;
      return;
    }

    listEl.innerHTML = visible.map(g => {
      const isEq = equippedIds.has(g.id);
      const isFut = !isEq && futureAncIds.has(g.id);
      const isFod = fodderIds.has(g.id);
      const statParts = [];
      if (g.atk > 0) statParts.push(`공+${formatKoreanNumber(g.atk)}%`);
      if (g.amp > 0) statParts.push(`증+${formatKoreanNumber(g.amp)}%`);
      const statTxt = statParts.length ? ` · <span style="color:#cbd5e1; font-size:11px;">${statParts.join('/')}</span>` : '';
      const tagHtml = isEq
        ? `<span class="mini-tag" style="background:#059669; color:#fff; font-size:9.5px; padding:1px 5px;">장착중</span>`
        : (isFut ? `<span class="mini-tag" style="background:#7c3aed; color:#f3e8ff; font-size:9.5px; padding:1px 5px;">올고대용</span>`
        : (isFod ? `<span class="mini-tag" style="background:#dc2626; color:#fff; font-size:9.5px; padding:1px 5px;">합성용</span>` : ''));
      return `<div class="sc-gem-chip gt-${g.tier} ${isEq?'is-equipped':''} ${isFod?'is-fodder':''}">
        <span class="sc-gem-dot g-${g.tier}"></span>
        ${tagHtml}
        <span>${tierKr[g.tier] || '보석'} <strong style="color:#6ee7b7;">${shkIco('link','is-ok is-tight')}${g.chain}</strong> · <strong style="color:#fde047;"><span class="shk-p-badge">P</span>${g.pt}</strong>${statTxt}</span>
        <button type="button" onclick="removeSoulConnectGem('${g.id}')" title="삭제">✕</button>
      </div>`;
    }).join('');
  }

  // 코어 1개에 할당된 포인트(totalP)에 따른 실제 해금 스탯 계산
  function getCoreUnlockedStatsByPoints(tier, coreDef, totalP) {
    const tMeta = CORE_TIER_META[tier];
    const effP = Math.min(tMeta.maxP, totalP);
    const atkPct = effP >= 18 ? 1000 : (effP >= 14 ? 500 : (effP >= 10 ? 200 : 0));
    let ampPct = 0;
    if (tier === 'ancient') {
      ampPct = effP >= 32 ? 546000 : (effP >= 28 ? 6000 : (effP >= 24 ? 1000 : 0));
    } else if (tier === 'mythic') {
      ampPct = effP >= 28 ? 6000 : (effP >= 24 ? 1000 : 0);
    }
    const pointStep = effP >= 20 ? 3 : (effP >= 16 ? 2 : (effP >= 12 ? 1 : 0));
    const effStep = Math.min(pointStep, getCoreUserMaxStep(coreDef));
    return { effP, atkPct, ampPct, effStep };
  }

 // 보유 보석을 장착된 코어들에 3단계 절대 우선순위로 최적 배분
  // [1순위] 사슬 한도 내 전 코어 maxP(고대32/신화28/전설20) 이상 무조건 우선 달성
  // [2순위] 코어 간·여분 보석 간 스왑으로 maxP 미달 코어 구제
  // [3순위] 전 코어 달성 포인트(effP)를 1P도 떨어뜨리지 않는 조건에서 전체 24칸 (공% × 공증%) 극대화
  function allocateGemsToCores(equippedCores, prevSlotGemIds = null) {
    const prevGemSets = Array.isArray(prevSlotGemIds) ? prevSlotGemIds.map(arr => new Set(arr || [])) : null;
    if (!ownedSoulGems.length || !equippedCores.length) return null;
    const tierWeight = { ancient: 5, mythic: 4, legend: 3, unique: 2, advanced: 1 };

    const coreIndices = equippedCores.map((_, i) => i).sort((a, b) => {
      const ca = equippedCores[a], cb = equippedCores[b];
      if (tierWeight[cb.tier] !== tierWeight[ca.tier]) return tierWeight[cb.tier] - tierWeight[ca.tier];
      return getSingleInstanceScore(cb) - getSingleInstanceScore(ca);
    });

    const getCoreUnlockScore = (inst, pSum) => {
      const unlocked = getCoreUnlockedStatsByPoints(inst.tier, inst.core, pSum);
      const c = inst.core;
      let themeMult = 1;
      if (unlocked.effStep > 0) {
        if (c.isHyperRate) themeMult = unlocked.effStep === 1 ? 150 : (unlocked.effStep === 2 ? 500 : 2000);
        else if (c.isHyperDmg) themeMult = unlocked.effStep === 1 ? 25 : (unlocked.effStep === 2 ? 925 : 123425);
        else if (c.isMark) themeMult = unlocked.effStep === 1 ? 5 : (unlocked.effStep === 2 ? 1000 : 1200000);
        else if (c.isAwkSkill) themeMult = (unlocked.effStep === 1 ? 50 : (unlocked.effStep === 2 ? 350 : 3850)) / 100;
        else themeMult = Math.max(1, (unlocked.effStep === 1 ? c.p12 : (unlocked.effStep === 2 ? (c.p12 + c.p16) : (c.p12 + c.p16 + c.p20))) / 100);
      }
      const coreLog = Math.log10(1 + unlocked.atkPct / 100) + Math.log10(1 + unlocked.ampPct / 100) + Math.log10(Math.max(1, themeMult));
      return { effP: unlocked.effP, coreLog };
    };

    const usedGemIds = new Set();
    const assignments = Array.from({ length: equippedCores.length }, () => []);

    // ==================== PHASE 1: 코어별 maxP 최우선 초기 배분 ====================
    coreIndices.forEach(cIdx => {
      const inst = equippedCores[cIdx];
      const maxCap = CORE_TIER_META[inst.tier].maxCap;
      const maxP = CORE_TIER_META[inst.tier].maxP;

      const remaining = ownedSoulGems.filter(g => !usedGemIds.has(g.id));
      if (!remaining.length) return;

      // 포인트 높은 순 + 낮은 사슬 순 + 스탯 높은 순으로 후보 22개 균형 구성
      const byPt   = [...remaining].sort((a, b) => b.pt - a.pt || a.chain - b.chain || ((b.atk || 0) + (b.amp || 0)) - ((a.atk || 0) + (a.amp || 0)));
      const byCh   = [...remaining].sort((a, b) => a.chain - b.chain || b.pt - a.pt || ((b.atk || 0) + (b.amp || 0)) - ((a.atk || 0) + (a.amp || 0)));
      const byStat = [...remaining].sort((a, b) => ((b.atk || 0) + (b.amp || 0)) - ((a.atk || 0) + (a.amp || 0)) || b.pt - a.pt);
      const candSet = new Set();
      const pushTop = (arr, limit) => { for (const g of arr) { if (candSet.size >= 22 || limit-- <= 0) break; candSet.add(g); } };
      pushTop(byPt, 14);
      pushTop(byCh, 6);
      pushTop(byStat, 10);
      const avail = Array.from(candSet);

      let bestSubset = [];
      let bestScore = -Infinity;

      function scoreSubset(sub) {
        let cSum = 0, pSum = 0, atkSum = 0, ampSum = 0, tierSum = 0;
        for (const g of sub) {
          cSum += g.chain;
          pSum += g.pt;
          atkSum += (g.atk || 0);
          ampSum += (g.amp || 0);
          tierSum += (tierWeight[g.tier] || 1);
        }
        if (cSum > maxCap) return -Infinity;

        const { effP, coreLog } = getCoreUnlockScore(inst, pSum);
        const hitMaxP = pSum >= maxP ? 1 : 0;
        const overPt = Math.max(0, pSum - maxP);
        // 1순위: maxP 이상 달성(+1,000,000) > 2순위: 코어 해금배율·effP > 3순위: 4칸 채움(+40) > 4순위: 포인트 오버 최소화(-2) > 5순위: 공/공증
        const statScore = Math.log10(1 + atkSum / 100) + Math.log10(1 + ampSum / 100);
        return (hitMaxP * 1000000)
          + (coreLog * 10000)
          + (effP * 100)
          + (sub.length * 40)
          - (overPt * 2)
          + (statScore * 0.5)
          + (tierSum * 0.001);
      }

      const N = avail.length;
      for (let i = 0; i < N; i++) {
        const s1 = [avail[i]]; const sc1 = scoreSubset(s1);
        if (sc1 > bestScore) { bestScore = sc1; bestSubset = s1; }
        for (let j = i + 1; j < N; j++) {
          const s2 = [avail[i], avail[j]]; const sc2 = scoreSubset(s2);
          if (sc2 > bestScore) { bestScore = sc2; bestSubset = s2; }
          for (let k = j + 1; k < N; k++) {
            const s3 = [avail[i], avail[j], avail[k]]; const sc3 = scoreSubset(s3);
            if (sc3 > bestScore) { bestScore = sc3; bestSubset = s3; }
            for (let l = k + 1; l < N; l++) {
              const s4 = [avail[i], avail[j], avail[k], avail[l]]; const sc4 = scoreSubset(s4);
              if (sc4 > bestScore) { bestScore = sc4; bestSubset = s4; }
            }
          }
        }
      }

      bestSubset.forEach(g => usedGemIds.add(g.id));
      assignments[cIdx] = bestSubset;
    });

    // ==================== PHASE 2: 전역 스왑으로 maxP 미달 코어 최대한 구제 ====================
    const evalPointsGlobal = () => {
      let maxHits = 0, coreLogSum = 0, effPSum = 0;
      for (let i = 0; i < equippedCores.length; i++) {
        const inst = equippedCores[i];
        const maxP = CORE_TIER_META[inst.tier].maxP;
        const pSum = assignments[i].reduce((a, g) => a + g.pt, 0);
        const { effP, coreLog } = getCoreUnlockScore(inst, pSum);
        if (pSum >= maxP) maxHits++;
        coreLogSum += coreLog;
        effPSum += effP;
      }
      return { maxHits, coreLogSum, effPSum };
    };
    const isPtsBetter = (a, b) => {
      if (a.maxHits !== b.maxHits) return a.maxHits > b.maxHits;
      if (Math.abs(a.coreLogSum - b.coreLogSum) > 1e-6) return a.coreLogSum > b.coreLogSum;
      return a.effPSum > b.effPSum;
    };

    let p2Improved = true, p2Guard = 0;
    while (p2Improved && p2Guard++ < 35) {
      p2Improved = false;
      let curGlobal = evalPointsGlobal();

      // 2-A) 빈 소켓 채우기 / 미장착 보석과 1:1 교체로 포인트 상승 탐색 (전체 인벤토리 대상)
      const unusedList = ownedSoulGems.filter(g => !usedGemIds.has(g.id));
      for (let i = 0; i < equippedCores.length && !p2Improved; i++) {
        const maxCap = CORE_TIER_META[equippedCores[i].tier].maxCap;
        const cSum = assignments[i].reduce((a, g) => a + g.chain, 0);
        // 빈 소켓 추가
        if (assignments[i].length < 4) {
          for (const u of unusedList) {
            if (cSum + u.chain > maxCap) continue;
            assignments[i].push(u);
            const nxt = evalPointsGlobal();
            if (isPtsBetter(nxt, curGlobal)) { usedGemIds.add(u.id); p2Improved = true; break; }
            assignments[i].pop();
          }
        }
        if (p2Improved) break;
        // 1:1 교체
        for (let gi = 0; gi < assignments[i].length && !p2Improved; gi++) {
          const oldG = assignments[i][gi];
          for (const u of unusedList) {
            if (cSum - oldG.chain + u.chain > maxCap) continue;
            assignments[i][gi] = u;
            const nxt = evalPointsGlobal();
            if (isPtsBetter(nxt, curGlobal)) {
              usedGemIds.delete(oldG.id); usedGemIds.add(u.id); p2Improved = true; break;
            }
            assignments[i][gi] = oldG;
          }
        }
      }
      if (p2Improved) continue;

      // 2-B) 코어 A ↔ 코어 B 간 1:1 보석 스왑으로 미달 코어 구제 (예: 36P+28P ➔ 32P+32P)
      for (let a = 0; a < equippedCores.length && !p2Improved; a++) {
        const capA = CORE_TIER_META[equippedCores[a].tier].maxCap;
        const chA = assignments[a].reduce((s, g) => s + g.chain, 0);
        for (let b = a + 1; b < equippedCores.length && !p2Improved; b++) {
          const capB = CORE_TIER_META[equippedCores[b].tier].maxCap;
          const chB = assignments[b].reduce((s, g) => s + g.chain, 0);
          for (let ga = 0; ga < assignments[a].length && !p2Improved; ga++) {
            for (let gb = 0; gb < assignments[b].length && !p2Improved; gb++) {
              const g1 = assignments[a][ga], g2 = assignments[b][gb];
              if (chA - g1.chain + g2.chain > capA || chB - g2.chain + g1.chain > capB) continue;
              assignments[a][ga] = g2; assignments[b][gb] = g1;
              const nxt = evalPointsGlobal();
              if (isPtsBetter(nxt, curGlobal)) { p2Improved = true; break; }
              assignments[a][ga] = g1; assignments[b][gb] = g2;
            }
          }
        }
      }
    }

    // ==================== PHASE 3: 전 코어 달성 포인트 잠금 후, 전체 24칸 (공% × 공증%) 극대화 ====================
    const lockedCoreState = equippedCores.map((inst, i) => {
      const pSum = assignments[i].reduce((a, g) => a + g.pt, 0);
      return getCoreUnlockScore(inst, pSum);
    });

    const keepsLockedPoints = (cIdx) => {
      const inst = equippedCores[cIdx];
      const maxCap = CORE_TIER_META[inst.tier].maxCap;
      let cSum = 0, pSum = 0;
      for (const g of assignments[cIdx]) { cSum += g.chain; pSum += g.pt; }
      if (cSum > maxCap) return false;
      const cur = getCoreUnlockScore(inst, pSum);
      return cur.effP >= lockedCoreState[cIdx].effP && cur.coreLog >= lockedCoreState[cIdx].coreLog - 1e-9;
    };

    const evalTotalGemStatObj = () => {
      let atk = 0, amp = 0, cnt = 0, tSum = 0;
      for (const list of assignments) {
        for (const g of list) {
          atk += (g.atk || 0);
          amp += (g.amp || 0);
          cnt++;
          tSum += (tierWeight[g.tier] || 1);
        }
      }
      return (cnt * 100) + Math.log10(1 + atk / 100) + Math.log10(1 + amp / 100) + (tSum * 1e-6);
    };

    let p3Improved = true, p3Guard = 0;
    while (p3Improved && p3Guard++ < 40) {
      p3Improved = false;
      let curStatObj = evalTotalGemStatObj();
      const unusedList = ownedSoulGems.filter(g => !usedGemIds.has(g.id));
      if (!unusedList.length) break;

      // 3-A) 빈 소켓 채우기 (공/증폭 추가)
      for (let i = 0; i < equippedCores.length && !p3Improved; i++) {
        if (assignments[i].length >= 4) continue;
        for (const u of unusedList) {
          assignments[i].push(u);
          if (keepsLockedPoints(i) && evalTotalGemStatObj() > curStatObj + 1e-9) {
            usedGemIds.add(u.id); p3Improved = true; break;
          }
          assignments[i].pop();
        }
      }
      if (p3Improved) continue;

      // 3-B) 장착 보석 ↔ 미장착 보석 1:1 교체 (포인트 유지 조건 하 공% × 공증% 상승)
      for (let i = 0; i < equippedCores.length && !p3Improved; i++) {
        for (let gi = 0; gi < assignments[i].length && !p3Improved; gi++) {
          const oldG = assignments[i][gi];
          for (const u of unusedList) {
            assignments[i][gi] = u;
            if (keepsLockedPoints(i) && evalTotalGemStatObj() > curStatObj + 1e-9) {
              usedGemIds.delete(oldG.id); usedGemIds.add(u.id); p3Improved = true; break;
            }
            assignments[i][gi] = oldG;
          }
        }
      }
      if (p3Improved) continue;

      // 3-C) 2단계 연쇄 교체: 코어 A의 보석을 코어 B로 옮기고, 남은 자리에 고스탯 미장착 보석 투입
      const topUnused = [...unusedList].sort((a, b) => ((b.atk || 0) + (b.amp || 0)) - ((a.atk || 0) + (a.amp || 0))).slice(0, 10);
      for (let a = 0; a < equippedCores.length && !p3Improved; a++) {
        for (let b = 0; b < equippedCores.length && !p3Improved; b++) {
          if (a === b) continue;
          for (let ga = 0; ga < assignments[a].length && !p3Improved; ga++) {
            for (let gb = 0; gb < assignments[b].length && !p3Improved; gb++) {
              const gA = assignments[a][ga], gB = assignments[b][gb];
              assignments[b][gb] = gA;
              if (!keepsLockedPoints(b)) { assignments[b][gb] = gB; continue; }
              for (const u of topUnused) {
                assignments[a][ga] = u;
                if (keepsLockedPoints(a) && evalTotalGemStatObj() > curStatObj + 1e-9) {
                  usedGemIds.delete(gB.id); usedGemIds.add(u.id); p3Improved = true; break;
                }
              }
              if (!p3Improved) { assignments[a][ga] = gA; assignments[b][gb] = gB; }
            }
          }
        }
      }
      if (p3Improved) continue;

      // 3-D) 빈 소켓 구제 스왑: 코어 a에 빈 칸이 있고 남은 보석 u가 사슬 초과로 못 들어가면, 코어 b의 보석과 스왑 후 삽입
      for (let a = 0; a < equippedCores.length && !p3Improved; a++) {
        if (assignments[a].length >= 4) continue;
        for (const u of unusedList) {
          for (let b = 0; b < equippedCores.length && !p3Improved; b++) {
            if (a === b) continue;
            for (let gb = 0; gb < assignments[b].length && !p3Improved; gb++) {
              const gB = assignments[b][gb];
              assignments[b][gb] = u;
              assignments[a].push(gB);
              if (keepsLockedPoints(a) && keepsLockedPoints(b) && evalTotalGemStatObj() > curStatObj + 1e-9) {
                usedGemIds.add(u.id); p3Improved = true; break;
              }
              assignments[a].pop();
              assignments[b][gb] = gB;
            }
          }
        }
      }
    }

    // ★ 기존 배치가 현재 인벤토리에서 그대로 유효하고, 새 배치와 포인트·스탯이 동급 이상이면 단 1칸도 안 바꾸고 원형 유지!
    if (prevGemSets && prevGemSets.some(s => s.size > 0)) {
      const gemById = new Map(ownedSoulGems.map(g => [g.id, g]));
      const seenPrev = new Set();
      let prevValid = true;
      const prevAssigns = equippedCores.map((inst, i) => {
        const ids = prevSlotGemIds[i] || [];
        if (ids.length > 4) { prevValid = false; return []; }
        const list = [];
        let cSum = 0;
        for (const gid of ids) {
          const g = gemById.get(gid);
          if (!g || seenPrev.has(gid)) { prevValid = false; break; }
          seenPrev.add(gid);
          cSum += g.chain;
          list.push(g);
        }
        if (cSum > CORE_TIER_META[inst.tier].maxCap) prevValid = false;
        return list;
      });
      if (prevValid && seenPrev.size > 0) {
        const calcPtsOf = (asg) => {
          let maxHits = 0, coreLogSum = 0, effPSum = 0;
          for (let i = 0; i < equippedCores.length; i++) {
            const inst = equippedCores[i], maxP = CORE_TIER_META[inst.tier].maxP;
            const pSum = asg[i].reduce((a, g) => a + g.pt, 0);
            const { effP, coreLog } = getCoreUnlockScore(inst, pSum);
            if (pSum >= maxP) maxHits++;
            coreLogSum += coreLog; effPSum += effP;
          }
          return { maxHits, coreLogSum, effPSum };
        };
        const calcStatOf = (asg) => {
          let atk = 0, amp = 0, cnt = 0, tSum = 0;
          for (const list of asg) for (const g of list) { atk += (g.atk || 0); amp += (g.amp || 0); cnt++; tSum += (tierWeight[g.tier] || 1); }
          return Math.log10(1 + atk / 100) + Math.log10(1 + amp / 100) + (cnt * 1e-4) + (tSum * 1e-6);
        };
        const newPts = calcPtsOf(assignments), prevPts = calcPtsOf(prevAssigns);
        const newStat = calcStatOf(assignments), prevStat = calcStatOf(prevAssigns);
        if (!isPtsBetter(newPts, prevPts) && (isPtsBetter(prevPts, newPts) || prevStat >= newStat - 1e-9)) {
          return prevAssigns;
        }
      }
    }

    // ==================== PHASE 4: 배율·포인트 100% 유지 + 불필요한 보석 이동/재배분 표시 최소화 ====================
    if (prevGemSets && prevGemSets.some(s => s.size > 0)) {
      // 4-A) 동일 등급·동일 해금상태 코어끼리 4보석 묶음 전체를 기존 코어 위치로 최적 매칭
      const bundleGroups = new Map();
      equippedCores.forEach((inst, idx) => {
        const st = lockedCoreState[idx];
        const gKey = `${inst.tier}_${st.effP}_${Math.round(st.coreLog * 1000)}`;
        if (!bundleGroups.has(gKey)) bundleGroups.set(gKey, []);
        bundleGroups.get(gKey).push(idx);
      });
      bundleGroups.forEach(idxs => {
        if (idxs.length < 2) return;
        const m = idxs.length;
        const mat = Array.from({ length: m }, (_, r) => Array.from({ length: m }, (__, c) => {
          const pSet = prevGemSets[idxs[c]];
          return assignments[idxs[r]].reduce((acc, g) => acc + (pSet.has(g.id) ? 1 : 0), 0);
        }));
        let bestPerm = null, bestHit = -1;
        const used = new Array(m).fill(false), curP = new Array(m);
        (function dfs(r, acc) {
          if (r === m) { if (acc > bestHit) { bestHit = acc; bestPerm = [...curP]; } return; }
          for (let c = 0; c < m; c++) {
            if (used[c]) continue;
            used[c] = true; curP[r] = c; dfs(r + 1, acc + mat[r][c]); used[c] = false;
          }
        })(0, 0);
        if (bestPerm) {
          const snap = idxs.map(i => assignments[i]);
          for (let r = 0; r < m; r++) assignments[idxs[bestPerm[r]]] = snap[r];
        }
      });

      // 4-B) 동일 스펙 미장착 복제 보석 ID 복원 + 코어 간 포인트·사슬 유지 원위치 복귀 스왑
      const unusedNow = ownedSoulGems.filter(g => !usedGemIds.has(g.id));
      for (let i = 0; i < equippedCores.length; i++) {
        const pSet = prevGemSets[i];
        if (!pSet.size) continue;
        for (let gi = 0; gi < assignments[i].length; gi++) {
          const curG = assignments[i][gi];
          if (pSet.has(curG.id)) continue;
          const cloneIdx = unusedNow.findIndex(u => pSet.has(u.id) && u.tier === curG.tier && u.chain === curG.chain && u.pt === curG.pt && (u.atk || 0) === (curG.atk || 0) && (u.amp || 0) === (curG.amp || 0));
          if (cloneIdx !== -1) {
            const cloneG = unusedNow[cloneIdx];
            assignments[i][gi] = cloneG;
            usedGemIds.delete(curG.id); usedGemIds.add(cloneG.id);
            unusedNow[cloneIdx] = curG;
          }
        }
      }

      const prevOwnerOf = new Map();
      prevGemSets.forEach((s, ci) => s.forEach(gid => prevOwnerOf.set(gid, ci)));
      let eqSwapped = true, eqGuard = 0;
      while (eqSwapped && eqGuard++ < 30) {
        eqSwapped = false;
        for (let a = 0; a < equippedCores.length && !eqSwapped; a++) {
          for (let ga = 0; ga < assignments[a].length && !eqSwapped; ga++) {
            const gA = assignments[a][ga];
            const homeA = prevOwnerOf.get(gA.id);
            if (homeA === undefined || homeA === a || homeA >= equippedCores.length) continue;
            const b = homeA;
            for (let gb = 0; gb < assignments[b].length; gb++) {
              const gB = assignments[b][gb];
              if (prevGemSets[b].has(gB.id)) continue; // 이미 자기 자리에 있는 보석은 유지
              assignments[a][ga] = gB; assignments[b][gb] = gA;
              if (keepsLockedPoints(a) && keepsLockedPoints(b)) {
                eqSwapped = true; break;
              }
              assignments[a][ga] = gA; assignments[b][gb] = gB;
            }
          }
        }
      }

      // 4-C) 같은 코어 안쪽 4소켓(0~3번 칸) 원래 위치 순서 그대로 고정!
      for (let i = 0; i < equippedCores.length; i++) {
        const prevOrder = prevSlotGemIds[i] || [];
        if (!prevOrder.length || !assignments[i].length) continue;
        const n = assignments[i].length;
        const fixed = new Array(n).fill(null), newcomers = [];
        assignments[i].forEach(g => {
          const pIdx = prevOrder.indexOf(g.id);
          if (pIdx >= 0 && pIdx < n && !fixed[pIdx]) fixed[pIdx] = g;
          else newcomers.push(g);
        });
        for (let k = 0; k < n; k++) if (!fixed[k] && newcomers.length) fixed[k] = newcomers.shift();
        assignments[i] = fixed;
      }
    }

    return assignments;
  }

  // ==================== 소울커넥트 & 룬 조건 팝업 모달 + 요약 바 엔진 ====================
  const SC_COND_DEFS = [
    { id: 'sc_sel_book',    num: 3, title: '수호신 도감', sub: '도감 100% 달성 수 · 1개 / 3개 / 5개 이상',                          opts: [['0','미달'],['1','1개 100%'],['2','3개 100%'],['3','5개 100%']] },
    { id: 'sc_sel_joblv',   num: 4, title: '전직 레벨',   sub: '현재 달성한 전직 차수 · 1차 / 2차 / 3차 전직 이상',                 opts: [['0','미달'],['1','1차 전직'],['2','2차 전직'],['3','3차 전직+']] },
    { id: 'sc_sel_promo',   num: 5, title: '승급전',      sub: '전설급 40단계 / 신화급 1단계 / 고대급 1단계 클리어',                opts: [['0','미달'],['1','전설 40단'],['2','신화 1단'],['3','고대 1단']] },
    { id: 'sc_sel_boss',    num: 5, title: '보스전',      sub: '하데스 1단계 / 하데스 5단계 / 하데스 10단계 클리어',                opts: [['0','미달'],['1','하데스 1단'],['2','하데스 5단'],['3','하데스 10단']] },
    { id: 'sc_sel_stage',   num: 6, title: '스테이지',    sub: '250챕터 / 300챕터 / 350챕터 클리어',                                opts: [['0','미달'],['1','250챕터'],['2','300챕터'],['3','350챕터']] },
    { id: 'sc_sel_dungeon', num: 6, title: '룬 던전',     sub: '룬 던전 61단계 / 100단계 / 154단계 클리어',                         opts: [['0','미달'],['1','61단계'],['2','100단계'],['3','154단계']] }
  ];

  function openScCondModal() {
    syncScCondUI();
    document.getElementById('sc_cond_modal_overlay').style.display = 'flex';
  }
  function closeScCondModal() {
    document.getElementById('sc_cond_modal_overlay').style.display = 'none';
  }
  function setScSelectVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = String(val);
    onAwkSealChange();
  }
  function applyScCondPreset(levelVal) {
    SC_COND_DEFS.forEach(d => {
      const el = document.getElementById(d.id);
      if (el) el.value = String(levelVal);
    });
    onAwkSealChange();
  }
  const SC_GUARDIAN_COND_DEFS = [
    { id: 'sc_sel_main_grd', num: 3, title: '주력 변신 수호신', sub: '전용없음 / 3차전용 / 아우렐 / 4차전용 / 연나래(최종 종결 · +3억%)', opts: [['0','전용없음'],['1','3차전용10'],['2','아우렐10'],['3','4차전용10'],['4','연나래10(종결)']] },
    { id: 'sc_sel_jeok_brk', num: 3, title: '적운영 돌파 단계', sub: '6~9돌 1,200표식 / 10돌 2배(2,400표식 · 216만배)', opts: [['6','적운영 6~8돌'],['9','적운영 9돌'],['10','적운영 10돌(2배)']] }
  ];

  function syncScCondUI() {
    const rowsEl = document.getElementById('sc_cond_step_rows');
    if (rowsEl) {
      const renderRows = (list) => list.map(d => {
        const cur = document.getElementById(d.id)?.value ?? '';
        const btns = d.opts.map(([v, label]) =>
          `<button type="button" class="seg-pill-btn ${cur === v ? 'active' : ''}" onclick="setScSelectVal('${d.id}','${v}')">${label}</button>`
        ).join('');
        return `<div class="cond-modal-row">
          <div class="cond-modal-label" style="display:flex; align-items:center; gap:9px;">
            <span class="core-hex-badge core-color-${d.num}" style="width:26px; height:26px; font-size:10px;">${d.num}</span>
            <div>코어${d.num} · ${d.title}<small>${d.sub}</small></div>
          </div>
          <div class="seg-pill-row">${btns}</div>
        </div>`;
      }).join('');
      rowsEl.innerHTML = renderRows(SC_COND_DEFS)
 + `<div style="margin:10px 0 6px 0; padding-top:8px; border-top:1px dashed #334155; font-size:11.5px; font-weight:800; color:#fda4af;">표식 코어 실전 비교용 수호신 스펙 (변신 수호신 vs 적운영)</div>`
        + renderRows(SC_GUARDIAN_COND_DEFS);
    }

    const chipsEl = document.getElementById('sc_cond_summary_chips');
    if (chipsEl) {
      const awkSeal = document.getElementById('sc_cond_awk_seal')?.checked ?? true;
      const noMark  = document.getElementById('sc_cond_no_mark')?.checked ?? true;
      let full20 = 0, part = 0;
      SC_COND_DEFS.forEach(d => {
        const v = parseInt(document.getElementById(d.id)?.value ?? '3', 10);
        if (v >= 3) full20++; else if (v > 0) part++;
      });
      chipsEl.innerHTML = `
        <span class="cond-chip ${awkSeal ? 'is-on' : 'is-off'}">각성기 봉인 ${awkSeal ? 'ON' : 'OFF'}</span>
        <span class="cond-chip ${noMark ? 'is-on' : 'is-off'}">표식 제외 ${noMark ? 'ON' : 'OFF'}</span>
        <span class="cond-chip ${full20 === 6 ? 'is-on' : 'is-warn'}">최종 조건 달성 ${full20}/6${part > 0 ? ` · 부분 ${part}` : ''}</span>
      `;
    }
  }

  const RUNE_MODAL_DEFS = {
    core: [
      { id: 'rune_elisia_awk',        img: 'images/elisia.png',      title: '영웅 [엘리시아] 각성 단계',     sub: '과성장 룬 핵심 영웅 · 1번 슬롯 배치 시 나머지 영웅 레벨 합 비례 버프 (유니온 자동 연동)', opts: [['-1','미보유'],['0','명함'],['1','1각'],['2','2각'],['3','3각']] },
      { id: 'rune_overdrive_awk',     img: 'images/overdrive.png',   title: '스킬 [오버드라이브] 각성 단계', sub: '과성장 졸업 기준 · 오버드라이브 각성 > 엘리시아 각성(또는 3각) + 솔라리스 9돌↑ 시 과성장 졸업', opts: [['-1','미보유'],['0','명함'],['1','1각'],['2','2각'],['3','3각']] },
      { id: 'rune_ancient_abyss_cnt', img: 'images/simyeon_acc.png', title: '고대(하늘색) 심연장식 장착 수', sub: '불멸 [심연 돌파] 룬 · 해/별/달/숲 중 하늘색(고대 등급) 장착 수 (※ 좌측 아이콘은 신화 빨강 예시이며 고대는 하늘색)', opts: [['0','0개'],['1','1개'],['2','2개'],['3','3개'],['4','4개']] }
    ],
    stat: [
      { id: 'rc_char_lv',     title: '캐릭터 레벨',            sub: '영원·불멸 [절정] 룬 (Lv.22,000 / 24,000 / 25,000 달성 구간별 룬공증 상승)', opts: [['0','2.2만↓'],['22000','2.2만+'],['24000','2.4만+'],['25000','2.5만+']] },
      { id: 'rc_job_lv',      title: '1차 전직 레벨',          sub: '신의 경지(1차 Lv.60/80) 및 사신의 낫·마법의 서·군주의 혼(1차 Lv.60+) 발동 기준', opts: [['0','60↓'],['60','60~79'],['80','80+']] },
      { id: 'rc_star_gaho',   title: '별의 가호 단계',         sub: '[성장 ➔ 가호 ➔ 별의 가호] 단계 · 성좌(30단계+) / 성좌 II(40단계+) / 천상의 빛:별(30단계+) 조건', opts: [['0','30단계↓'],['30','30~39단계'],['40','40단계+']] },
      { id: 'rc_moon_gaho',   title: '달 · 해의 가호 단계',    sub: '[성장 ➔ 가호] 단계 · 월광(달 30단계+) / 천상의 빛:달(달 20단계+) / 천상의 빛:해(해 10단계+) 조건', opts: [['0','둘다 미달'],['10','해10 또는 달20'],['20','달20+해10'],['30','달30+해10']] },
      { id: 'rc_anc_gem',     title: '고대 보석 수 (보석학)',  sub: '불멸 [보석학] 룬 · 소울커넥트에 장착한 하늘색(고대) 보석 수 (단독 1티어 · 최종 종결은 낮+밤 세트)', opts: [['0','5개 미만'],['5','5~9개'],['10','10~14개'],['15','15개+']] },
      { id: 'rc_anc_core',    title: '고대 코어 수 (장전)',    sub: '무기 [장전] 룬 · 소울커넥트에 장착한 하늘색(고대) 코어가 3개 이상인지 여부', opts: [['0','3개 미만'],['3','3개 이상']] },
      { id: 'rc_anc_passive', title: '고대 패시브 돌파·각성',  sub: '불멸 [원론](장착 고대 패시브 돌파 합 40+) / 불멸 [극한의 저력](장착 고대 패시브 각성 합 6+)', opts: [['none','미달'],['brk40','돌파합40+'],['awk6','각성합6+'],['both','둘 다 O']] }
    ],
    etc: [
      { id: 'rc_ref_scythe_lv', title: '영원 대낫 연마 단계',   sub: '불멸 [극련:대낫](10강/15강+) 및 [삼신기] 조건 · 미보유 선택 시 무기 1슬롯 잠김', opts: [['-1','미보유'],['0','0~9강'],['10','10~14강'],['15','15강+']] },
      { id: 'rc_ref_orb_lv',    title: '영원 오브 연마 단계',   sub: '불멸 [극련:오브](10강/15강+) 및 [삼신기] 조건 · 미보유 선택 시 무기 2슬롯 잠김', opts: [['-1','미보유'],['0','0~9강'],['10','10~14강'],['15','15강+']] },
      { id: 'rc_ref_acc_lv',    title: '영원 장식 연마 단계',   sub: '불멸 [극련:장식](10강/15강+) 및 [삼신기] 조건 · 미보유 선택 시 무기 3슬롯 잠김', opts: [['-1','미보유'],['0','0~9강'],['10','10~14강'],['15','15강+']] },
      { id: 'rc_refine_state',  title: '영원 3종 연마 합 35+',  sub: '불멸 [완벽 추구] 룬 · 영원 대낫+오브+장식 연마 레벨 합계 35 이상', opts: [['15only','35 미만'],['all','35 이상']] },
      { id: 'rc_dungeon_hell',  title: '룬던전 · 명계 정찰',    sub: '명왕/명황(명계 정찰 완료) · 룬 정복자(룬던전 100/150단) · 일기당천(룬던전 150단 1인 클리어)', opts: [['low','미달'],['hell_only','명계O/100단+'],['all','명계O/150단+']] },
      { id: 'rc_dragon_status', title: '드래곤 승급 · 주속성 디버프 9돌', sub: '불멸 [용기사](드래곤 승급 3단계=Lv.60 돌파) & 홍염/초전도/절망(불벼락·뇌전검무·암흑붕괴 9돌파+)', opts: [['none','미달'],['dragon_only','용승급3단만'],['status_only','불벼락·뇌검·암붕9돌만'],['all','둘 다 O']] },
      { id: 'rc_adventure_mode',title: '모험모드 모든 별 획득', sub: '영원 [모험가](Easy 모든 별 획득) / 불멸 [모험가 II](Easy & Hard 모든 별 획득)', opts: [['none','미달'],['easy','Easy 올클'],['hard','Hard 올클']] }
    ]
  };

  function openRuneCondModal() {
    syncRuneCondUI();
    document.getElementById('rune_cond_modal_overlay').style.display = 'flex';
  }
  function closeRuneCondModal() {
    document.getElementById('rune_cond_modal_overlay').style.display = 'none';
  }
  function switchRuneCondTab(tabKey) {
    ['core', 'stat', 'etc'].forEach(k => {
      document.getElementById('rmtab_btn_' + k)?.classList.toggle('active', k === tabKey);
      const p = document.getElementById('rmtab_panel_' + k);
      if (p) p.style.display = (k === tabKey) ? 'block' : 'none';
    });
  }
  function setRuneSelectVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = String(val);
    if (id === 'rc_job_lv') onRuneJobLvChanged(val);
    else if (['rc_ref_scythe_lv', 'rc_ref_orb_lv', 'rc_ref_acc_lv'].includes(id)) onRuneWeapRefineSelectChange();
    else { calculateBestRuneLoadout(); triggerAutoSave(); }
  }
  function applyRuneSpecPreset(mode) {
    const setV = (id, v) => { const e = document.getElementById(id); if (e) e.value = String(v); };
    const setC = (id, c) => { const e = document.getElementById(id); if (e) e.checked = Boolean(c); };
    if (mode === 'mid') {
      setV('rc_char_lv','22000'); setV('rc_job_lv','60'); setV('rc_star_gaho','0'); setV('rc_moon_gaho','0');
      setV('rc_anc_gem','0'); setV('rc_anc_core','0'); setV('rc_anc_passive','none'); setV('rc_ref_scythe_lv','10'); setV('rc_ref_orb_lv','10');
      setV('rc_ref_acc_lv','0'); setV('rc_refine_state','15only'); setV('rc_dungeon_hell','hell_only');
      setV('rc_dragon_status','status_only'); setV('rc_adventure_mode','easy');
      setC('rc_chk_gaehwa',false); setC('rc_chk_abyss23',false); setC('rc_chk_spirit30',false); setC('rc_chk_title_card',false);
    } else if (mode === 'late') {
      setV('rc_char_lv','24000'); setV('rc_job_lv','80'); setV('rc_star_gaho','30'); setV('rc_moon_gaho','20');
      setV('rc_anc_gem','5'); setV('rc_anc_core','3'); setV('rc_anc_passive','brk40'); setV('rc_ref_scythe_lv','15'); setV('rc_ref_orb_lv','15');
      setV('rc_ref_acc_lv','10'); setV('rc_refine_state','all'); setV('rc_dungeon_hell','all');
      setV('rc_dragon_status','all'); setV('rc_adventure_mode','hard');
      setC('rc_chk_gaehwa',true); setC('rc_chk_abyss23',true); setC('rc_chk_spirit30',true); setC('rc_chk_title_card',true);
    } else {
      setV('rc_char_lv','25000'); setV('rc_job_lv','80'); setV('rc_star_gaho','40'); setV('rc_moon_gaho','30');
      setV('rc_anc_gem','15'); setV('rc_anc_core','3'); setV('rc_anc_passive','both'); setV('rc_ref_scythe_lv','15'); setV('rc_ref_orb_lv','15');
      setV('rc_ref_acc_lv','15'); setV('rc_refine_state','all'); setV('rc_dungeon_hell','all');
      setV('rc_dragon_status','all'); setV('rc_adventure_mode','hard');
      setC('rc_chk_gaehwa',true); setC('rc_chk_abyss23',true); setC('rc_chk_spirit30',true); setC('rc_chk_title_card',true);
    }
    onRuneWeapRefineSelectChange();
  }
  function syncRuneCondUI() {
    const renderGroup = (list, targetId) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      el.innerHTML = list.map(d => {
        const cur = document.getElementById(d.id)?.value ?? '';
        const btns = d.opts.map(([v, label]) =>
          `<button type="button" class="seg-pill-btn ${cur === v ? 'active' : ''}" onclick="setRuneSelectVal('${d.id}','${v}')">${label}</button>`
        ).join('');
        const thumb = d.img
          ? `<img src="${d.img}" alt="" style="width:30px; height:30px; border-radius:7px; object-fit:cover; border:1px solid #475569; flex-shrink:0;" onerror="this.style.display='none';">`
          : '';
        return `<div class="cond-modal-row">
          <div class="cond-modal-label" style="display:flex; align-items:center; gap:9px;">
            ${thumb}
            <div>${d.title}<small>${d.sub}</small></div>
          </div>
          <div class="seg-pill-row">${btns}</div>
        </div>`;
      }).join('');
    };
    renderGroup(RUNE_MODAL_DEFS.core, 'rune_modal_core_rows');
    renderGroup(RUNE_MODAL_DEFS.stat, 'rune_modal_stat_rows');
    renderGroup(RUNE_MODAL_DEFS.etc,  'rune_modal_etc_rows');

    const tSol = document.getElementById('ui_tog_solaris9');
    if (tSol) tSol.checked = (document.getElementById('rune_cond_solaris9')?.value === '1');
    const tBld = document.getElementById('ui_tog_bleed');
    if (tBld) tBld.checked = (document.getElementById('rune_cond_bleed')?.value === '1');

    const chipsEl = document.getElementById('rune_cond_summary_chips');
    if (chipsEl) {
      const elV = document.getElementById('rune_elisia_awk')?.value ?? '-1';
      const ovV = document.getElementById('rune_overdrive_awk')?.value ?? '-1';
      const bld = document.getElementById('rune_cond_bleed')?.value === '1';
      const sG  = parseInt(document.getElementById('rc_star_gaho')?.value ?? '0', 10);
      const mG  = parseInt(document.getElementById('rc_moon_gaho')?.value ?? '0', 10);
      const rS  = document.getElementById('rc_ref_scythe_lv')?.value ?? '15';
      const rO  = document.getElementById('rc_ref_orb_lv')?.value ?? '15';
      const rA  = document.getElementById('rc_ref_acc_lv')?.value ?? '15';
      const noP = document.getElementById('rc_chk_no_penalty')?.checked ?? false;
      const fmtAwk = v => v === '-1' ? '미보유' : (v === '0' ? '명함' : `${v}각`);
      const fmtRef = v => v === '-1' ? 'X' : `${v}+`;
      chipsEl.innerHTML = `
        <span class="cond-chip ${elV !== '-1' ? 'is-on' : 'is-off'}">엘리시아 ${fmtAwk(elV)}</span>
        <span class="cond-chip ${ovV !== '-1' ? 'is-on' : 'is-off'}">오버드라이브 ${fmtAwk(ovV)}</span>
        <span class="cond-chip ${bld ? 'is-on' : 'is-off'}">출혈 ${bld ? 'ON' : 'OFF'}</span>
        <span class="cond-chip ${sG >= 30 && mG >= 20 ? 'is-on' : 'is-warn'}">가호 별${sG}/달${mG}</span>
        <span class="cond-chip is-on">연마 ${fmtRef(rS)}/${fmtRef(rO)}/${fmtRef(rA)}</span>
        ${noP ? '<span class="cond-chip is-warn">페널티 제외 ON</span>' : ''}
      `;
    }
  }

  function findBestConnectComboHelper(allInstances) {
    const candidatePool = [];
    for (let num = 1; num <= 6; num++) {
      const inGroup = allInstances.filter(inst => inst.core.num === num).sort((a, b) => getSingleInstanceScore(b) - getSingleInstanceScore(a));
      const top = inGroup.slice(0, 2);
      const bestValid = inGroup.find(inst => getEffectiveCoreStep(inst.core, inst.tier) > 0 && !inst.core.isHyperRate && !inst.core.isHyperDmg);
      if (bestValid && !top.includes(bestValid)) top.push(bestValid);
      const bestHyper = inGroup.find(inst => inst.core.isHyperRate || inst.core.isHyperDmg);
      if (bestHyper && !top.includes(bestHyper)) top.push(bestHyper);
      candidatePool.push(...top);
    }

    const K = Math.min(currentConnectStageSlots, candidatePool.length);
    let bestCombo = [], bestEval = { totalLog10: 0, groupMults: { 1:1, 2:1, 3:1, 4:1, 5:1, 6:1 } };

    if (K > 0) {
      let bestLog = -1;
      function dfs(startIdx, picked) {
        if (picked.length === K) {
          const ev = evaluateConnectCombo(picked);
          if (ev.totalLog10 > bestLog) { bestLog = ev.totalLog10; bestCombo = [...picked]; bestEval = ev; }
          return;
        }
        for (let i = startIdx; i <= candidatePool.length - (K - picked.length); i++) {
          picked.push(candidatePool[i]); dfs(i + 1, picked); picked.pop();
        }
      }
      dfs(0, []);
    }
    bestCombo.sort((a, b) => a.core.num - b.core.num);
    return { bestCombo, bestEval };
  }

  function enableMarkCoreAndRecalc() {
    const chk = document.getElementById('sc_cond_no_mark');
    if (chk) chk.checked = false;
    onAwkSealChange();
  }

  // ==================== 20종 코어 인게임 네온 심볼 SVG & 네온 컷 보석 SVG ====================
  // ==================== 20종 코어 인게임 플라즈마 오브 SVG & 8각 파셋 보석 SVG ====================
  // ==================== 20종 코어 인게임 플라즈마 실루엣 SVG & 2D 파셋 보석 SVG ====================
  function getSoulCoreEmblemSvg(coreId, coreNum) {
    const uid = (window._scSvgSeq = (window._scSvgSeq || 0) + 1);
    const pal = {
      1: { center:'#38bdf8', mid:'#1d4ed8', outer:'#0c1e4a', rim:'#60a5fa', glow:'rgba(56,189,248,0.95)' },
      2: { center:'#fde047', mid:'#d97706', outer:'#451a03', rim:'#fbbf24', glow:'rgba(251,191,36,0.95)' },
      3: { center:'#fb7185', mid:'#dc2626', outer:'#450a0a', rim:'#f87171', glow:'rgba(244,63,94,0.95)' },
      4: { center:'#4ade80', mid:'#16a34a', outer:'#052e16', rim:'#4ade80', glow:'rgba(34,197,94,0.95)' },
      5: { center:'#f472b6', mid:'#db2777', outer:'#500724', rim:'#f472b6', glow:'rgba(236,72,153,0.95)' },
      6: { center:'#c084fc', mid:'#7e22ce', outer:'#2e1065', rim:'#c084fc', glow:'rgba(168,85,247,0.95)' }
    }[coreNum] || { center:'#38bdf8', mid:'#1d4ed8', outer:'#0c1e4a', rim:'#60a5fa', glow:'rgba(56,189,248,0.9)' };

    let art = '';
    switch (coreId) {
      case 'c1_strike': // 소울 강타: 계단식 3단 날개 일격 + 중심 첨탑
        art = `<path d="M24 9.5L29.5 23L37 21L30 28.5L35 33.5L24 27.5L13 33.5L18 28.5L11 21L18.5 23L24 9.5Z" fill="#ffffff"/>
               <path d="M24 14.5L27 25L24 23L21 25L24 14.5Z" fill="${pal.mid}"/>
               <path d="M12.5 15L17.5 18M35.5 15L30.5 18" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>`;
        break;
      case 'c1_skill': // 소울 스킬: 용오름 마력 소용돌이 + 불꽃 꼬리
        art = `<path d="M26.5 11.5C18.5 11 12.5 16.5 13 24C13.5 30.8 19.2 35.5 26 35C31.8 34.5 35.5 30 35 24.2C34.5 19 29.8 16.5 25.2 18.2C21.5 19.6 21 24.2 24.5 25.8C27.2 27 29.8 24.8 28.5 21.8" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
               <path d="M26.5 11.5L32.5 14L28.2 18M12 19L9.5 15.5M34.5 16L37 13.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
               <circle cx="15" cy="14" r="1.4" fill="#ffffff"/><circle cx="33" cy="32" r="1.3" fill="#ffffff"/>`;
        break;
      case 'c1_hero': // 소울 영웅 스킬: 날개 볏 팔라딘 투구
        art = `<path d="M16.5 16.5C16.5 12.5 19.8 10.5 24 10.5C28.2 10.5 31.5 12.5 31.5 16.5V28.5L24 34.5L16.5 28.5V16.5Z" fill="#ffffff"/>
               <path d="M16.5 17L9.5 12.5L11 19.5L14 21L10.5 23L16.5 24.5M31.5 17L38.5 12.5L37 19.5L34 21L37.5 23L31.5 24.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
               <path d="M19 19.5H29M24 19.5V30.5M19 24.5L22 25.8M29 24.5L26 25.8" stroke="${pal.outer}" stroke-width="2.1" stroke-linecap="round"/>`;
        break;

      case 'c2_fire': // 속성: 불
        art = `<path d="M24.5 9.5C24.5 9.5 32.5 16.5 32.5 25.5C32.5 31.2 28.5 35.5 23.5 35.5C18.5 35.5 14.5 31.5 14.5 26C14.5 21.8 16.5 18.5 18.2 16.5C18.2 19.8 19.8 21.5 21 21.5C19.8 17.5 21.5 12.8 24.5 9.5Z" fill="#ffffff"/>
               <path d="M23.8 21.5C26 24 27 26.2 26.8 28.8C26.5 31 25 32.5 23.5 32.5C22 32.5 20.6 31 20.6 29C20.6 26.8 22 24 23.8 21.5Z" fill="${pal.mid}"/>
               <circle cx="14.5" cy="14" r="1.2" fill="#ffffff"/><circle cx="34" cy="16.5" r="1.1" fill="#ffffff"/>`;
        break;
      case 'c2_light': // 속성: 번개 (방패 + 번개)
        art = `<path d="M24 10L34 14V23.5C34 29.8 29.5 33.8 24 36.5C18.5 33.8 14 29.8 14 23.5V14L24 10Z" fill="rgba(255,255,255,0.20)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <path d="M25.8 14.5L18.8 24.2H24L22.2 32.5L29.6 22.2H24.4L25.8 14.5Z" fill="#ffffff"/>`;
        break;
      case 'c2_dark': // 속성: 어둠 (각진 고딕 방패 + 초승달)
        art = `<path d="M24 9.8L34.5 14V24.5C34.5 30.2 29.5 34.2 24 36.8C18.5 34.2 13.5 30.2 13.5 24.5V14L24 9.8Z" fill="rgba(255,255,255,0.18)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <path d="M24 13.5L31 16.5V23.8C31 27.8 27.8 30.8 24 32.8C20.2 30.8 17 27.8 17 23.8V16.5L24 13.5Z" stroke="#ffffff" stroke-width="1.1" stroke-opacity="0.65"/>
               <path d="M28 22.8A5.5 5.5 0 1 1 21.8 17A4.3 4.3 0 0 0 28 22.8Z" fill="#ffffff"/>`;
        break;

      case 'c3_mark': // 수호신: 표식 (상단 헤일로 + 룬 각인 방패)
        art = `<ellipse cx="24" cy="10.8" rx="6" ry="1.8" stroke="#ffffff" stroke-width="1.7" fill="none"/>
               <path d="M15.5 16L24 13.5L32.5 16V24.8C32.5 30 28.8 33.8 24 36.2C19.2 33.8 15.5 30 15.5 24.8V16Z" fill="rgba(255,255,255,0.18)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <path d="M24 17V32.5M19 20.5H29M19.5 25L24 28.5L28.5 25" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
               <circle cx="19.5" cy="18.2" r="1" fill="#ffffff"/><circle cx="28.5" cy="18.2" r="1" fill="#ffffff"/>`;
        break;
      case 'c3_trans': // 수호신: 변신 (성검 + 이중 깃털 천사 날개)
        art = `<path d="M24 10L26.5 25.5H21.5L24 10Z" fill="#ffffff"/>
               <path d="M19.5 26H28.5M24 26V36" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
               <path d="M19.5 18L10 12.5L12 18.5L17.5 21M18 21.5L11.5 22L13.5 26.5L18.5 25.5M18.5 25.8L14 29L16.5 31.5L19.5 28" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
               <path d="M28.5 18L38 12.5L36 18.5L30.5 21M30 21.5L36.5 22L34.5 26.5L29.5 25.5M29.5 25.8L34 29L31.5 31.5L28.5 28" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
        break;
      case 'c3_book': // 수호신: 도감 (세계수 이그드라실)
        art = `<path d="M22.5 33.5C22.5 27 22.8 23 22.8 18.5M25.5 33.5C25.5 27 25.2 23 25.2 18.5M22.8 29L16.5 34.5M25.2 29L31.5 34.5M24 31V35" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
               <path d="M24 21L17.5 16.5M24 21L30.5 16.5M24 24.5L14.5 22M24 24.5L33.5 22M24 18V12.5" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
               <path d="M13 21.5C11.5 17.5 14 14 17.5 14.5C18.5 11.2 21.5 9.8 24 10.5C26.5 9.8 29.5 11.2 30.5 14.5C34 14 36.5 17.5 35 21.5C36 24.2 33.5 26.5 30.8 25.5C28 27 20 27 17.2 25.5C14.5 26.5 12 24.2 13 21.5Z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="1.6"/>`;
        break;

      case 'c4_awk': // 전직: 각성기 (휘어진 대낫 + 룬 보석)
        art = `<path d="M12.5 15.5C20 10 31.5 11.5 36.5 19C30 16 22.8 16.2 16.8 19.5L12.5 15.5Z" fill="#ffffff"/>
               <line x1="14.5" y1="17" x2="32" y2="35.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
               <polygon points="19.5,25.5 23.2,29.5 19.5,33.5 15.8,29.5" fill="rgba(255,255,255,0.32)" stroke="#ffffff" stroke-width="1.7"/>
               <polygon points="19.5,27.6 21.2,29.5 19.5,31.4 17.8,29.5" fill="#ffffff"/>`;
        break;
      case 'c4_reaper': // 전직: 대사신 (후드 사신 얼굴 + X자 쌍낫)
        art = `<path d="M12 16.5C17 10.5 31 10.5 36 16.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
               <line x1="13" y1="15.5" x2="33.5" y2="34.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
               <line x1="35" y1="15.5" x2="14.5" y2="34.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
               <path d="M18.5 21.5C18.5 17 21 14.5 24 14.5C27 14.5 29.5 17 29.5 21.5L27 28H21L18.5 21.5Z" fill="#ffffff"/>
               <circle cx="22" cy="21" r="1.4" fill="${pal.outer}"/><circle cx="26" cy="21" r="1.4" fill="${pal.outer}"/>`;
        break;
      case 'c4_mystic': // 전직: 미스틱 (펼쳐진 마법서 + 마력 파동)
        art = `<path d="M11 21C15 19 19.8 20 24 23C28.2 20 33 19 37 21V33.2C33 31.2 28.2 32.2 24 34.8C19.8 32.2 15 31.2 11 33.2V21Z" fill="rgba(255,255,255,0.26)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <line x1="24" y1="23" x2="24" y2="34.8" stroke="#ffffff" stroke-width="1.8"/>
               <path d="M15 24.5H20.5M15 28H20.5M27.5 24.5H33M27.5 28H33" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/>
               <path d="M24 9.5L25.8 14L30.2 15.8L25.8 17.6L24 21.5L22.2 17.6L17.8 15.8L22.2 14L24 9.5Z" fill="#ffffff"/>`;
        break;
      case 'c4_phantom': // 전직: 팬텀 (뿔난 팬텀 가면/왕관)
        art = `<path d="M13 13C14 16 15.5 17.5 17.5 18L19.5 12L22 16.5L24 11L26 16.5L28.5 12L30.5 18C32.5 17.5 34 16 35 13C35.5 18 34 22 32.5 24.5V28.5L28 34.5H20L15.5 28.5V24.5C14 22 12.5 18 13 13Z" fill="rgba(255,255,255,0.26)" stroke="#ffffff" stroke-width="1.9" stroke-linejoin="round"/>
               <path d="M18.5 22.5L22 24.2L19 25.5ZM29.5 22.5L26 24.2L29 25.5Z" fill="#ffffff"/>
               <path d="M20.5 29.5H27.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>`;
        break;
      case 'c4_level': // 전직: 레벨 (이중 링 + 4각 별나침반)
        art = `<circle cx="24" cy="24" r="10.5" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.7" fill="none"/>
               <path d="M24 9.5L27.8 20.2L38.5 24L27.8 27.8L24 38.5L20.2 27.8L9.5 24L20.2 20.2L24 9.5Z" fill="#ffffff"/>
               <polygon points="24,18.2 29.8,24 24,29.8 18.2,24" fill="${pal.mid}"/>
               <circle cx="24" cy="24" r="2.2" fill="#ffffff"/>`;
        break;

      case 'c5_promo': // 콘텐츠: 승급전 (날개 승급 문장)
        art = `<path d="M18 15.5H30V28L24 35L18 28V15.5Z" fill="rgba(255,255,255,0.28)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <path d="M18 17L10 12.5L11.5 18.5L16 20.5L12.5 23L18 24.5M30 17L38 12.5L36.5 18.5L32 20.5L35.5 23L30 24.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
               <path d="M20.5 21.5L24 18L27.5 21.5M20.5 26.5L24 23L27.5 26.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
               <polygon points="24,9.5 25.5,12.5 28.5,13 25.5,13.8 24,16 22.5,13.8 19.5,13 22.5,12.5" fill="#ffffff"/>`;
        break;
      case 'c5_boss': // 콘텐츠: 보스전 (X자 쌍낫)
        art = `<path d="M11.5 16.5C15.5 10.8 21.5 10.8 25.5 14.8L18 18.8L11.5 16.5Z" fill="#ffffff"/>
               <path d="M36.5 16.5C32.5 10.8 26.5 10.8 22.5 14.8L30 18.8L36.5 16.5Z" fill="#ffffff"/>
               <line x1="14" y1="15.5" x2="34" y2="35" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
               <line x1="34" y1="15.5" x2="14" y2="35" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>`;
        break;
      case 'c5_hcrit_rate': // 하이퍼 크리티컬 확률 (대낫 + 번개 구체)
        art = `<path d="M13 13.5C21.5 9 33 11 36.8 19.2C30.2 15.8 22.5 16 16.2 19.5L13 13.5Z" fill="#ffffff"/>
               <line x1="15" y1="16" x2="29" y2="35.5" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/>
               <circle cx="24.5" cy="26.5" r="7.2" fill="${pal.mid}" stroke="#ffffff" stroke-width="1.9"/>
               <path d="M25.5 21.8L21.2 27.2H24.6L23 32L27.8 26.2H24.2L25.5 21.8Z" fill="#ffffff"/>`;
        break;

      case 'c6_stage': // 콘텐츠: 스테이지 (접힌 지도 + 위치 핀)
        art = `<path d="M12 29.5L18.5 26L29.5 29.5L36 26V33.5L29.5 36.5L18.5 33L12 36.5V29.5Z" fill="rgba(255,255,255,0.28)" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round"/>
               <line x1="18.5" y1="26" x2="18.5" y2="33" stroke="#ffffff" stroke-width="1.3"/><line x1="29.5" y1="29.5" x2="29.5" y2="36.5" stroke="#ffffff" stroke-width="1.3"/>
               <path d="M24 10.5C19.5 10.5 16.2 13.8 16.2 18C16.2 23 24 30.2 24 30.2C24 30.2 31.8 23 31.8 18C31.8 13.8 28.5 10.5 24 10.5Z" fill="#ffffff"/>
               <circle cx="24" cy="18" r="3.1" fill="${pal.mid}"/>`;
        break;
      case 'c6_dungeon': // 룬 던전 (고대 석판 + 소용돌이)
        art = `<path d="M15.5 14L21.5 10.5L32 12.5L35 24L30.5 34.8L18 35.8L13 25.5L15.5 14Z" fill="rgba(255,255,255,0.22)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <path d="M24.8 17.8C20.2 17.8 17.8 21.2 18.8 25C19.6 28.8 23.5 30.2 27 28.6C29.8 27.2 30.2 23.5 28 21.8C25.8 20.4 23 21.8 23.8 24.4" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" fill="none"/>`;
        break;
      case 'c6_hcrit_dmg': // 하이퍼 크리티컬 피해 (후드 해골 + 낫)
        art = `<line x1="12" y1="35" x2="35.5" y2="11.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
               <path d="M24 11C18.2 11 15 15.5 15 21.8C15 25.5 16.8 28 18.8 29.2V33.5H29.2V29.2C31.2 28 33 25.5 33 21.8C33 15.5 29.8 11 24 11Z" fill="rgba(255,255,255,0.26)" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
               <path d="M18.2 20.5L22.2 22.5L19 24.2ZM29.8 20.5L25.8 22.5L29 24.2Z" fill="#ffffff"/>
               <path d="M21 29.2V33M24 29.2V33M27 29.2V33" stroke="#ffffff" stroke-width="1.6"/>`;
        break;
      default:
        art = `<circle cx="24" cy="24" r="8" stroke="#ffffff" stroke-width="2.2"/>`;
    }

    return `<svg class="sc-core-neon-svg" viewBox="0 0 48 48" fill="none" style="filter:drop-shadow(0 0 5px ${pal.glow});">
      <defs>
        <radialGradient id="scOG_${uid}" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stop-color="${pal.center}" stop-opacity="0.88"/>
          <stop offset="56%" stop-color="${pal.mid}" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="${pal.outer}" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="21.2" fill="url(#scOG_${uid})" stroke="${pal.rim}" stroke-width="2"/>
      <circle cx="24" cy="24" r="18.2" stroke="#ffffff" stroke-width="0.95" stroke-opacity="0.48" stroke-dasharray="9 4"/>
      <circle cx="24" cy="24" r="15.2" stroke="${pal.center}" stroke-width="0.7" stroke-opacity="0.45"/>
      <g style="filter:drop-shadow(0 0 3px ${pal.glow});">${art}</g>
    </svg>`;
  }

  function getSoulGemCrystalSvg(tier, size = 26) {
    const uid = (window._scSvgSeq = (window._scSvgSeq || 0) + 1);
    const p = {
      ancient:  { center:'#67e8f9', mid:'#06b6d4', outer:'#083344', rim:'#22d3ee', glow:'rgba(34,211,238,0.92)' },
      mythic:   { center:'#fda4af', mid:'#e11d48', outer:'#4c0519', rim:'#fb7185', glow:'rgba(244,63,94,0.90)' },
      legend:   { center:'#fde047', mid:'#d97706', outer:'#451a03', rim:'#fbbf24', glow:'rgba(251,191,36,0.90)' },
      unique:   { center:'#e9d5ff', mid:'#9333ea', outer:'#3b0764', rim:'#c084fc', glow:'rgba(192,132,252,0.88)' },
      advanced: { center:'#93c5fd', mid:'#2563eb', outer:'#172554', rim:'#60a5fa', glow:'rgba(96,165,250,0.88)' }
    }[tier] || { center:'#67e8f9', mid:'#06b6d4', outer:'#083344', rim:'#22d3ee', glow:'rgba(34,211,238,0.9)' };

    return `<svg class="sc-gem-neon-svg" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="filter:drop-shadow(0 0 3.5px ${p.glow});">
      <defs>
        <radialGradient id="scGG_${uid}" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="${p.center}"/>
          <stop offset="60%" stop-color="${p.mid}"/>
          <stop offset="100%" stop-color="${p.outer}"/>
        </radialGradient>
      </defs>
      <polygon points="11,2.5 21,2.5 29.5,11 29.5,21 21,29.5 11,29.5 2.5,21 2.5,11" fill="url(#scGG_${uid})" stroke="${p.rim}" stroke-width="1.6" stroke-linejoin="round"/>
      <polygon points="13.5,8.5 18.5,8.5 23.5,13.5 23.5,18.5 18.5,23.5 13.5,23.5 8.5,18.5 8.5,13.5" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="1" stroke-opacity="0.75"/>
      <path d="M11 2.5L13.5 8.5M21 2.5L18.5 8.5M29.5 11L23.5 13.5M29.5 21L23.5 18.5M21 29.5L18.5 23.5M11 29.5L13.5 23.5M2.5 21L8.5 18.5M2.5 11L8.5 13.5" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.55"/>
      <path d="M16 9.5L18 14L22.5 16L18 18L16 22.5L14 18L9.5 16L14 14L16 9.5Z" fill="#ffffff" fill-opacity="0.88"/>
    </svg>`;
  }

  function calculateBestConnectLoadout() {
    window._scMcardSynCache = {};
    syncScCondUI();
    renderSoulGemInventoryList();
    const allInstances = [];
    ownedCoresMap.forEach((cnt, key) => {
      const [tier, coreId] = key.split('__');
      const coreDef = CORE_TYPES_DB.find(c => c.id === coreId);
      if (!coreDef) return;
      for (let i = 0; i < cnt; i++) allInstances.push({ uid: `${key}__${i}`, tier, core: coreDef, copyIndex: i + 1 });
    });

    const _rawScBest = findBestConnectComboHelper(allInstances);
    const bestEval = _rawScBest.bestEval;
    // ★ 코어 1~6번 위치는 배율이 100% 동일하므로, 기존에 껴있던 코어는 원래 슬롯 번호 그대로 고정!
    const bestCombo = (() => {
      const combo = _rawScBest.bestCombo;
      const prevMap = HELPER_DIFF_STATE.connect.prev;
      if (!prevMap || !combo.length) return combo;
      const n = combo.length, aligned = new Array(n).fill(null), unplaced = [];
      combo.forEach(inst => {
        const k = `${inst.tier}_${inst.core.id}`;
        let placed = false;
        for (let i = 0; i < n; i++) {
          if (!aligned[i] && prevMap[i + 1] && prevMap[i + 1].key === k) {
            aligned[i] = inst; placed = true; break;
          }
        }
        if (!placed) unplaced.push(inst);
      });
      for (let i = 0; i < n; i++) if (!aligned[i] && unplaced.length) aligned[i] = unplaced.shift();
      return aligned;
    })();

    // ★ [적운영 미사용] 상태에서도 보유 중인 [수호신 : 표식] 코어가 더 세다면 자동 감지하여 옆에 추천 안내 표시!
    const noMarkEl = document.getElementById('sc_cond_no_mark');
    let showMarkTip = false, markGainTxt = '', markCoreLabel = '';
    if (noMarkEl && noMarkEl.checked && allInstances.some(inst => inst.core.isMark)) {
      noMarkEl.checked = false;
      const markSim = findBestConnectComboHelper(allInstances);
      noMarkEl.checked = true;
      const pickedMark = markSim.bestCombo.find(inst => inst.core.isMark);
      const gainLog = markSim.bestEval.totalLog10 - bestEval.totalLog10;
      if (pickedMark && gainLog > 0.002) {
        showMarkTip = true;
        markCoreLabel = `[${CORE_TIER_META[pickedMark.tier].kr}] 수호신 : 표식`;
        markGainTxt = typeof formatDeltaMultiplierText === 'function'
          ? formatDeltaMultiplierText(gainLog)
          : `약 ${formatKoreanNumber(Math.round(Math.pow(10, gainLog)))}배`;
      }
    }

    // 1) 조건 요약 바 [표식 제외 ON] 바로 옆에 경고 칩 표시
    const chipsEl = document.getElementById('sc_cond_summary_chips');
    if (chipsEl) {
      const oldWarn = document.getElementById('sc_cond_mark_warn_chip');
      if (oldWarn) oldWarn.remove();
      if (showMarkTip) {
        chipsEl.insertAdjacentHTML('beforeend',
 `<span id="sc_cond_mark_warn_chip"class="cond-chip is-warn"style="border-color:#fb7185; background:rgba(244,63,94,0.22); color:#fecdd3; font-weight:900;">적운영+표식 장착이 더 쎔! (${markGainTxt})</span>`);
      }
    }

    // 2) 배치도 상단에 원클릭 전환 배너 표시
    let markBannerEl = document.getElementById('sc_mark_recommend_banner');
    if (!markBannerEl) {
      const anchor = document.getElementById('sc_diff_summary_bar');
      if (anchor && anchor.parentNode) {
        markBannerEl = document.createElement('div');
        markBannerEl.id = 'sc_mark_recommend_banner';
        anchor.parentNode.insertBefore(markBannerEl, anchor);
      }
    }
    if (markBannerEl) {
      if (showMarkTip) {
        markBannerEl.style.display = 'flex';
        markBannerEl.style.cssText = 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; background:linear-gradient(135deg, rgba(244,63,94,0.2) 0%, #161026 100%); border:1.5px solid #fb7185; border-left:4px solid #fde047; border-radius:11px; padding:10px 14px; margin-bottom:12px;';
        markBannerEl.innerHTML = `
          <div style="flex:1; min-width:220px; font-size:12px; color:#ffe4e6; line-height:1.55;">
            <strong style="color:#fde047; font-size:13px;">${shkIco('info','is-warn')}적운영 수호신 + ${markCoreLabel} 코어 사용이 더 강합니다! (코어 배율 ${markGainTxt} 상승)</strong><br>
            현재 <strong>[표식(적운영) 미사용]</strong>으로 제외되어 있습니다. 적운영을 끼고 표식 코어를 장착하는 쪽이 코어 배율이 더 높으니 확인해 보세요!
            <span style="color:#cbd5e1; font-size:11px;">(※ 단, 카르미나·루시엘 10돌 등 상위 변신 수호신 보유 시 본체 배율 차이(최대 약 45배)를 고려해 비석에서 비교 권장)</span>
          </div>
          <button type="button" onclick="enableMarkCoreAndRecalc()" style="background:linear-gradient(135deg,#e11d48 0%,#d97706 100%); border:1.5px solid #fde047; color:#ffffff; font-size:12px; font-weight:900; padding:8px 13px; border-radius:8px; cursor:pointer; white-space:nowrap;">적운영+표식 배치 보기 ➔</button>`;
      } else {
        markBannerEl.style.display = 'none';
      }
    }

    // 보석 인벤토리가 등록되어 있으면 코어별 4소켓 최적 배분 수행
    const prevSlotGemIds = bestCombo.map((inst, i) => {
      const p = HELPER_DIFF_STATE.connect.prev?.[i + 1];
      return (p && p.key === `${inst.tier}_${inst.core.id}` && Array.isArray(p.gemIds)) ? p.gemIds : [];
    });
    const gemAssignments = allocateGemsToCores(bestCombo, prevSlotGemIds);
    window._scEquippedGemIds = new Set();
    if (gemAssignments) gemAssignments.forEach(list => list.forEach(g => window._scEquippedGemIds.add(g.id)));
    renderSoulGemInventoryList();

    // 보유 보석 포인트 부족 코어 안내 배너 (코어 등급은 내리지 않고 부족분만 표시)
    let gemDeficitBanner = document.getElementById('sc_gem_mode_banner');
    if (!gemDeficitBanner) {
      const anchor = document.getElementById('sc_diff_summary_bar');
      if (anchor && anchor.parentNode) {
        gemDeficitBanner = document.createElement('div');
        gemDeficitBanner.id = 'sc_gem_mode_banner';
        anchor.parentNode.insertBefore(gemDeficitBanner, anchor);
      }
    }
    if (gemDeficitBanner) {
      const deficits = [];
      if (gemAssignments && bestCombo.length) {
        bestCombo.forEach((inst, i) => {
          const maxP = CORE_TIER_META[inst.tier].maxP;
          const pSum = (gemAssignments[i] || []).reduce((a, g) => a + g.pt, 0);
          if (pSum < maxP) {
            deficits.push(`[${CORE_TIER_META[inst.tier].kr}] ${inst.core.name} (${pSum}/${maxP}P · -${maxP - pSum}P)`);
          }
        });
      }
      if (deficits.length > 0) {
        gemDeficitBanner.style.display = 'flex';
        gemDeficitBanner.className = 'sc-gem-mode-banner is-future';
        gemDeficitBanner.innerHTML = `
          <div style="flex:1; min-width:200px; line-height:1.55;">
            <strong style="color:#fde047; font-size:13px;">보석 포인트 부족 코어 감지 (${deficits.length}개) — 고포인트 보석 파밍 필요</strong><br>
            <span style="font-size:11.5px; color:#e2e8f0;">부족 목록: <strong style="color:#fda4af;">${deficits.join(' · ')}</strong></span>
          </div>
          <button type="button" class="sc-gem-mode-btn" onclick="openScGemModal()">보유 보석 관리 ➔</button>`;
      } else {
        gemDeficitBanner.style.display = 'none';
      }
    }
    const tierKrMap = { ancient:'고대', mythic:'신화', legend:'전설', unique:'특급', advanced:'상급' };

    // 소울커넥트 추천 변경 감지 (코어 변경 + 보석 재배분)
    const curCoreSnap = {};
    for (let s = 1; s <= 6; s++) {
      const inst = (s <= currentConnectStageSlots) ? (bestCombo[s - 1] || null) : null;
      const gList = (gemAssignments && inst) ? (gemAssignments[s - 1] || []) : [];
      const gemSig = gList.map(g => `${g.tier[0]}${g.chain}_${g.pt}_${g.atk||0}_${g.amp||0}`).sort().join(',');
      curCoreSnap[s] = inst ? { key: `${inst.tier}_${inst.core.id}`, label: `[${CORE_TIER_META[inst.tier].kr}] ${inst.core.name}`, gemSig, gemIds: gList.map(g => g.id) } : null;
    }
    if (!isRestoringState && HELPER_DIFF_STATE.connect.prev) {
      const nextDiffs = {};
      for (let s = 1; s <= 6; s++) {
        const o = HELPER_DIFF_STATE.connect.prev[s], n = curCoreSnap[s];
        if ((o?.key || '') !== (n?.key || '')) {
          nextDiffs[s] = { slotLabel: `${s}번 슬롯`, oldName: o ? o.label : '', newName: n ? n.label : '비어있음', gemOnly: false };
        } else if (o && n && o.gemSig !== n.gemSig) {
          nextDiffs[s] = { slotLabel: `${s}번 슬롯`, oldName: '', newName: '보석 재배분', gemOnly: true };
        }
      }
      if (HELPER_BENCHMARK.connect.active || Object.keys(nextDiffs).length > 0) HELPER_DIFF_STATE.connect.diffs = nextDiffs;
    }
    if (!HELPER_BENCHMARK.connect.active) HELPER_DIFF_STATE.connect.prev = curCoreSnap;
    persistPinnedLayout('connect', curCoreSnap);
    const scBenchGemLog = (() => {
      let a = 0, m = 0;
      if (gemAssignments) gemAssignments.forEach(l => l.forEach(g => { a += (g.atk || 0); m += (g.amp || 0); }));
      return (a > 0 || m > 0) ? Math.log10((1 + a / 100) * (1 + m / 100)) : 0;
    })();
    renderHelperBenchmarkBar('connect', 'sc_diff_summary_bar', bestEval.totalLog10 + scBenchGemLog, curCoreSnap);
    renderHelperDiffBanner('sc_diff_summary_bar', 'connect', HELPER_DIFF_STATE.connect.diffs);

    // 인게임 1~6번 슬롯별 4개 보석 실제 궤도 좌표 (left%, top%)
    const SC_SLOT_GEM_COORDS = {
      1: [[30, 16], [70, 16], [16, 52], [84, 52]],
      2: [[31, 16], [70, 16], [84, 52], [69, 84]],
      3: [[50, 14], [84, 49], [69, 84], [31, 84]],
      4: [[16, 49], [84, 49], [31, 84], [69, 84]],
      5: [[31, 16], [16, 52], [31, 84], [69, 84]],
      6: [[30, 16], [70, 16], [16, 52], [31, 84]]
    };
    window._scOrbitRenderCache = {};

    const unlockReqText = { 1:"기본 오픈(220-1)", 2:"기본 오픈(220-1)", 3:"300-1 해금", 4:"400-1 해금", 5:"500-1 해금", 6:"800-1 해금" };
    for (let s = 1; s <= 6; s++) {
      const slotEl = document.getElementById(`sc_slot_${s}`);
      if (!slotEl) continue;
      slotEl.onclick = null;

      if (s > currentConnectStageSlots) {
        slotEl.className = 'connect-slot-card sc-orbit-mode locked-slot';
        slotEl.innerHTML = `<div class="sc-orbit-head" style="font-size:11px; color:#64748b; font-weight:800;"><span>${s}번 슬롯</span><span>${shkIco('lock','is-muted')}잠김</span></div><div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;"><div style="font-size:13px; font-weight:800; color:#94a3b8;">스테이지 ${unlockReqText[s]} 필요</div><div style="font-size:11px; color:#64748b;">미개방 슬롯</div></div>`;
        continue;
      }
      const inst = bestCombo[s - 1] || null;
      if (!inst) {
        slotEl.className = 'connect-slot-card sc-orbit-mode';
        slotEl.innerHTML = `<div class="sc-orbit-head" style="font-size:11px; color:#94a3b8; font-weight:800;"><span>${s}번 슬롯</span><span>빈 슬롯</span></div><div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px;"><div style="font-size:13px; font-weight:800; color:#64748b;">보유 코어를 선택하세요</div><div style="font-size:11px; color:#475569;">(${unlockReqText[s]})</div></div>`;
        continue;
      }

      const tMeta = CORE_TIER_META[inst.tier], c = inst.core, isValid = isCoreValidForUser(c);
      const dupCnt = bestCombo.filter(x => x.core.num === c.num).length;
      const assignedGems = gemAssignments ? (gemAssignments[s - 1] || []) : [];
      const curChainSum = gemAssignments ? assignedGems.reduce((a, g) => a + g.chain, 0) : tMeta.maxCap;
      const curPtSum = gemAssignments ? assignedGems.reduce((a, g) => a + g.pt, 0) : tMeta.maxP;

      const prevSlotGemSet = new Set(HELPER_DIFF_STATE.connect.prev?.[s]?.gemIds || []);
      const cDiffForGem = HELPER_DIFF_STATE.connect.diffs[s];
      const coords = SC_SLOT_GEM_COORDS[s] || SC_SLOT_GEM_COORDS[1];

      const fmtMiniNum = v => v >= 10000 ? `${(v / 10000).toFixed(v % 10000 === 0 ? 0 : 1)}만` : (v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}천` : String(v));

      const orbitGemsHtml = [0, 1, 2, 3].map(gIdx => {
        const [lx, ty] = coords[gIdx];
        const g = assignedGems[gIdx];
        if (g) {
          const isGemChanged = Boolean(cDiffForGem && !prevSlotGemSet.has(g.id));
          const statParts = [];
          if (g.atk > 0) statParts.push(`공${fmtMiniNum(g.atk)}`);
          if (g.amp > 0) statParts.push(`증${fmtMiniNum(g.amp)}`);
          const tipStr = `${tierKrMap[g.tier]} 보석 · 사슬 ${g.chain} · ${g.pt}P${g.atk > 0 ? ` · 공 +${g.atk.toLocaleString()}%` : ''}${g.amp > 0 ? ` · 공증 +${g.amp.toLocaleString()}%` : ''}`;
          return `<div class="sc-gem-orb-node" style="left:${lx}%; top:${ty}%;" title="${tipStr}">
            <div class="sc-gem-orb-ring gt-${g.tier} ${isGemChanged ? 'is-gem-changed' : ''}">
              ${getSoulGemCrystalSvg(g.tier, 24)}
              ${isGemChanged ? '<span class="sc-gem-orb-new-dot">N</span>' : ''}
            </div>
            <div class="sc-gem-orb-lbl"><span class="c-ch" style="color:#86efac;">${shkIco('link','is-ok is-tight')}${g.chain}</span> <span class="c-pt" style="color:#fde047;">P${g.pt}</span></div>
            ${statParts.length ? `<div class="sc-gem-orb-stat">${statParts.join('·')}</div>` : ''}
          </div>`;
        }
        if (!gemAssignments) {
          const avgC = Math.floor(tMeta.maxCap / 4), avgP = Math.ceil(tMeta.maxP / 4);
          return `<div class="sc-gem-orb-node" style="left:${lx}%; top:${ty}%; opacity:0.86;">
            <div class="sc-gem-orb-ring gt-${inst.tier}">${getSoulGemCrystalSvg(inst.tier, 24)}</div>
            <div class="sc-gem-orb-lbl"><span class="c-ch" style="color:#86efac;">${shkIco('link','is-ok is-tight')}${avgC}</span> <span class="c-pt" style="color:#fde047;">P${avgP}</span></div>
          </div>`;
        }
        return `<div class="sc-gem-orb-node" style="left:${lx}%; top:${ty}%;">
          <div class="sc-gem-orb-ring is-empty">+</div>
        </div>`;
      }).join('');

      window._scOrbitRenderCache[s] = { s, inst, tMeta, c, isValid, assignedGems, curChainSum, curPtSum };

      const ptOk = curPtSum >= tMeta.maxP;
      const cDiff = HELPER_DIFF_STATE.connect.diffs[s];
      const cDiffCls = cDiff ? (cDiff.gemOnly ? ' slot-diff-gem-only' : ' slot-diff-changed') : '';
      const cDiffPill = cDiff
        ? `<div class="slot-diff-pill ${cDiff.gemOnly ? 'is-gem' : (cDiff.oldName ? '' : 'is-new')}">${cDiff.gemOnly ? '보석 배분 변경됨' : (cDiff.oldName ? `변경 · 이전: ${cDiff.oldName}` : '신규 추천')}</div>`
        : '';

      slotEl.className = `connect-slot-card sc-orbit-mode tier-${inst.tier}` + cDiffCls;
      slotEl.onclick = () => toggleScOrbitSlotInspect(s);
      slotEl.innerHTML = `
        <div class="sc-orbit-head">
          <span style="font-size:11px; font-weight:800; color:#94a3b8;">${s}번 슬롯</span>
          <div style="display:flex; gap:4px; align-items:center;">
            ${dupCnt >= 2 ? '<span class="mini-tag" style="background:#e11d48; color:#fff;">중복</span>' : ''}
            <span class="grade-badge ${tMeta.badge}" style="font-size:10px; padding:1px 6px;">${tMeta.kr} ${tMeta.maxP}P</span>
          </div>
        </div>
        <div class="sc-orbit-title-row">
          <div class="sc-orbit-core-name">${c.name}</div>
          <div class="sc-orbit-valid-txt" style="color:${isValid ? '#10b981' : '#f43f5e'};">${isValid ? '유효 코어 발동' : '잡코어 (깡공·증폭)'}</div>
        </div>
        <div class="sc-orbit-arena">
          <div class="sc-orbit-ring-track"></div>
          <div class="sc-orbit-ring-inner"></div>
          <div class="sc-hex-core-wrap">
            <div class="sc-hex-frame tier-${inst.tier}">
              <div class="sc-hex-inner">
                ${getSoulCoreEmblemSvg(c.id, c.num)}
              </div>
            </div>
          </div>
          ${orbitGemsHtml}
        </div>
        <div class="sc-orbit-footer-pill">
          <span class="c-ch" style="color:#86efac;">${shkIco('link','is-ok is-tight')}${curChainSum}/${tMeta.maxCap}</span>
          <span style="margin:0 5px; opacity:0.5;">·</span>
          <span class="${ptOk ? 'c-pt' : 'c-pt-low'}" style="color:${ptOk ? '#fde047' : '#f87171'};"><span class="shk-p-badge">P</span>${curPtSum}/${tMeta.maxP}</span>
        </div>
        <div class="sc-orbit-theme-sub">${getCoreThemeSummary(c, inst.tier)}</div>
        ${cDiffPill}`;
    }

    // 슬롯 클릭 상세 패널이 열려 있으면 최신 데이터로 자동 갱신
    if (window._activeScInspectSlot) toggleScOrbitSlotInspect(window._activeScInspectSlot, true);

    // 보석 24개 합연산 총합 보너스 계산
    let totalGemAtk = 0, totalGemAmp = 0, totalEquippedGems = 0;
    if (gemAssignments) {
      gemAssignments.forEach(list => list.forEach(g => { totalEquippedGems++; totalGemAtk += (g.atk || 0); totalGemAmp += (g.amp || 0); }));
    }
    const gemBonusLog10 = (totalGemAtk > 0 || totalGemAmp > 0) ? Math.log10((1 + totalGemAtk / 100) * (1 + totalGemAmp / 100)) : 0;
    const finalLog10 = bestEval.totalLog10 + gemBonusLog10;

    const grandEl = document.getElementById('sc_grand_total_mult');
    if (grandEl) {
      grandEl.innerText = finalLog10 <= 0 ? "1배 (보유 코어를 선택하세요)"
        : (finalLog10 < 32 ? formatKoreanNumber(Math.pow(10, finalLog10)) + "배" : `약 ${Math.pow(10, finalLog10 - Math.floor(finalLog10)).toFixed(2)} × 10^${Math.floor(finalLog10)}배`);
    }

    const breakEl = document.getElementById('sc_mult_breakdown');
    if (breakEl) {
      let rowsHtml = [1, 2, 3, 4, 5, 6].map(num => {
        const m = Math.round(bestEval.groupMults[num] || 1);
        const cntInNum = bestCombo.filter(x => x.core.num === num).length;
        const cntLabel = cntInNum >= 2 ? ` <span style="color:#fda4af; font-size:12px;">(${cntInNum}개 중복 합연산 적용!)</span>` : (cntInNum === 0 ? ` <span style="color:#64748b; font-size:12px;">(미장착)</span>` : '');
        return `<div class="rune-mult-row"><span><strong>코어 ${num}</strong> (${CORE_GROUPS_META[num - 1].colorName}) 배율${cntLabel}</span><strong style="color:${m > 1 ? '#38bdf8' : '#64748b'};">${formatKoreanNumber(m)}배</strong></div>`;
      }).join('');
      if (bestEval.mcardSyn) {
        const ms = bestEval.mcardSyn;
        const synBadge = bestEval.isHyperActive ? '하크확 ON' : '하크확 OFF';
        rowsHtml += `<div class="rune-mult-row"><span>🃏 <strong>몬스터 카드 시너지 연동</strong> (${ms.label} · <small style="color:#94a3b8;">${synBadge} · ${ms.source}</small>)</span><strong style="color:#f0abfc;">${formatKoreanNumber(Math.round(ms.synMult))}배</strong></div>`;
      }
      if (gemAssignments && totalEquippedGems > 0) {
        const gemMult = Math.round((1 + totalGemAtk / 100) * (1 + totalGemAmp / 100));
        rowsHtml += `<div class="rune-mult-row"><span>${shkIco('gem','is-accent')}<strong>장착 보석 ${totalEquippedGems}개 합연산</strong> (공 +${formatKoreanNumber(totalGemAtk)}% / 증폭 +${formatKoreanNumber(totalGemAmp)}%)</span><strong style="color:#fde047;">${gemMult > 1 ? formatKoreanNumber(gemMult) + '배' : '포인트 전용'}</strong></div>`;
      }
      breakEl.innerHTML = rowsHtml;
    }

    const reportEl = document.getElementById('sc_detail_report_list');
    if (!reportEl) return;
    reportEl.innerHTML = bestCombo.length === 0
      ? `<div style="text-align:center; padding:24px; color:#94a3b8; background:#0f172a; border-radius:10px; border:1px dashed #334155;">위 아코디언 목록에서 보유 중인 코어를 클릭해 주세요.</div>`
      : bestCombo.map((inst, idx) => {
          const tMeta = CORE_TIER_META[inst.tier], c = inst.core, isValid = isCoreValidForUser(c);
          const ampStr = tMeta.ampPct > 0 ? ` / 코어${c.num} 공격력 증폭 +${tMeta.ampPct.toLocaleString()}%` : '';
          const assigned = gemAssignments ? (gemAssignments[idx] || []) : [];
          const gemDetailStr = assigned.length > 0
            ? `<br>• 추천 보석 배분 (${assigned.length}개): <span style="color:#fde047; font-weight:700;">${assigned.map(g => {
                const st = [];
                if (g.atk > 0) st.push(`<span style="color:#7dd3fc;">공+${formatKoreanNumber(g.atk)}%</span>`);
                if (g.amp > 0) st.push(`<span style="color:#f0abfc;">공증+${formatKoreanNumber(g.amp)}%</span>`);
                return `[${tierKrMap[g.tier]} 사슬 ${g.chain}·P ${g.pt}${st.length ? ` (${st.join(' / ')})` : ''}]`;
              }).join(' + ')}</span>`
            : '';
          return `<div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:12px 16px; line-height:1.55;">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:4px;">
              <div style="display:flex; align-items:center; gap:6px;"><span style="font-size:12px; background:#1e293b; color:#cbd5e1; padding:2px 8px; border-radius:6px; font-weight:700;">${idx + 1}번 슬롯 · 코어${c.num}</span><span class="grade-badge ${tMeta.badge}">${tMeta.kr} (${tMeta.maxP}P)</span><strong style="font-size:15px; color:#ffffff;">${c.name}</strong></div>
              <span style="font-size:12.5px; color:#cbd5e1;">상태: <strong style="color:${isValid ? '#34d399' : '#fbbf24'};">${isValid ? c.cond : (c.isAwkSkill ? '각성기 봉인 상태 (깡공증 용도)' : '타 직업/속성 잡코어 (깡공증 용도)')}</strong></span>
            </div>
            <div style="font-size:13px; color:#94a3b8;">• 기본/증폭 해금: <span style="color:#e2e8f0;">코어${c.num} 공격력 총 +${tMeta.atkPct.toLocaleString()}%${ampStr}</span><br>• 고유 테마 효과: <span style="color:${isValid ? '#38bdf8' : '#64748b'}; font-weight:700;">${getCoreThemeSummary(c, inst.tier)}</span>${gemDetailStr}</div>
          </div>`;
        }).join('');

    window._latestBestConnectEval = {
      log10: bestEval.totalLog10,
      slots: Array.from({ length: 6 }, (_, i) => bestCombo[i] ? { tier: bestCombo[i].tier, coreId: bestCombo[i].core.id } : null)
    };
    if (typeof mcardCondState !== 'undefined' && bestCombo.length > 0 && !window._syncingScMcard) {
      window._syncingScMcard = true;
      try {
        mcardCondState.hcrit = Boolean(bestEval.isHyperActive);
        if (typeof applyMcardCondToDom === 'function') applyMcardCondToDom();
        if (typeof calculateBestMcardLoadout === 'function') calculateBestMcardLoadout();
      } finally {
        window._syncingScMcard = false;
      }
    }
    if (typeof updateStageDiagEntryBadge === 'function') updateStageDiagEntryBadge();
  }

  function toggleScOrbitSlotInspect(slotNum, forceRefresh = false) {
    const stage = document.querySelector('#tab-connect .connect-hex-stage');
    if (!stage) return;
    let panel = document.getElementById('sc_orbit_inspect_panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'sc_orbit_inspect_panel';
      stage.appendChild(panel);
    }
    if (!forceRefresh && window._activeScInspectSlot === slotNum && panel.style.display === 'block') {
      window._activeScInspectSlot = null;
      panel.style.display = 'none';
      return;
    }
    const info = (window._scOrbitRenderCache || {})[slotNum];
    if (!info) { panel.style.display = 'none'; window._activeScInspectSlot = null; return; }
    window._activeScInspectSlot = slotNum;

    const tierKr = { ancient:'고대', mythic:'신화', legend:'전설', unique:'특급', advanced:'상급' };
    const gemsHtml = info.assignedGems.length
      ? info.assignedGems.map((g, i) => `
          <div class="sc-inspect-gem-row">
            <div style="display:flex; align-items:center; gap:7px;">
              ${getSoulGemCrystalSvg(g.tier, 22)}
              <div>
                <div class="sc-inspect-gem-name">${i + 1}번 · ${tierKr[g.tier]} 보석</div>
                <div class="sc-inspect-gem-stat">${g.atk > 0 ? `보석공 +${g.atk.toLocaleString()}%` : '보석공 0%'}${g.amp > 0 ? ` · 공증 +${g.amp.toLocaleString()}%` : ''}</div>
              </div>
            </div>
            <strong class="sc-inspect-gem-pt">${shkIco('link','is-ok is-tight')}${g.chain} · P${g.pt}</strong>
          </div>`).join('')
      : `<div style="grid-column:1/-1; font-size:12px; color:#94a3b8; text-align:center; padding:8px;">등록된 보석이 없어 코어 최대 포인트(${info.tMeta.maxP}P) 기준 자동 가정 중입니다.</div>`;

    panel.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:9px; padding-bottom:7px; border-bottom:1px dashed #334155;">
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
          <span class="grade-badge ${info.tMeta.badge}">${info.tMeta.kr} ${info.tMeta.maxP}P</span>
          <strong style="font-size:14px; color:#ffffff;">${slotNum}번 슬롯 · 코어${info.c.num} ${info.c.name}</strong>
          <span style="font-size:12px; color:#fde047; font-weight:800;">(${shkIco('link','is-ok is-tight')}${info.curChainSum}/${info.tMeta.maxCap} · <span class="shk-p-badge">P</span>${info.curPtSum}/${info.tMeta.maxP})</span>
        </div>
        <button type="button" onclick="window._activeScInspectSlot=null; document.getElementById('sc_orbit_inspect_panel').style.display='none';" style="background:#334155; border:none; color:#fff; padding:3px 9px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;">닫기 ✕</button>
      </div>
      <div class="grid-2" style="gap:7px;">${gemsHtml}</div>`;
    panel.style.display = 'block';
  }

  // =========================================================================
  // [SECTION 13] 공용 아이콘 매핑 & 유니온 세팅 도우미 (v.1.1.0)
  // =========================================================================
  const SKILL_ICON_MAP = {
    "전투태세":"combat_ready", "집중모드":"concentration", "불기둥":"firetor", "신속베기":"rapidslash",
    "불의 장막":"skill_fire_shield", "뇌전폭풍":"skill_thunder_pokpung", "어둠난무":"skill_dark_slash",
    "플레임 버스트":"skill_flamebust", "번개섬광":"skill_thunderlightshock", "어둠낙뢰":"skill_dark_thunder",
    "원소돌파":"elem_break", "화염 토네이도":"skill_fire_tor", "썬더 슬래시":"skill_thunder_slash",
    "메테오":"skill_meteor", "사신의 낫":"skill_reaper_schyte", "썬더 스톰":"skill_thunder_storm",
    "연쇄 낙뢰":"skill_continuous_thunder", "그림자 포효":"shadow_roar", "어둠폭발":"skill_dark_explosion",
    "불벼락":"fire_light", "어둠 방출":"dark_en", "뇌전검무":"light_sword", "심판의 인장":"judge",
    "암흑붕괴":"dark_des", "환영나비":"butter", "지옥불베기":"hell", "썬더 익스큐션":"thunder_ex",
    "암영참":"ahm", "인페르노 크라운":"skill_inferno_crown", "레디언스":"skill_rediance",
    "보이드 펄스":"void", "썬더 오빗":"thunder_orb", "엘리멘탈 차지":"elem_ch",
    "플레어 필라":"flare_p", "볼트 스파이럴":"volt_sp", "블랙 베일":"black_v", "오버드라이브":"overdrive",
    "크림슨 웨이브":"wave", "플레임 펄스":"flame_p", "썬더 펄스":"thunder_p", "다크 펄스":"dark_pu",
    "블레이즈 이럽션":"skill_blaze_irr", "플라즈마 이럽션":"skill_plasma_irr", "어비스 이럽션":"skill_abyss_irr",
    "불벼락(극)":"skill_fire_light_ex", "뇌전검무(극)":"skill_light_sword_ex", "암흑 붕괴(극)":"skill_dark_des_ex"
  };

  const HERO_ICON_MAP = {
    "시라누이":"hero_siranui", "아스타로테":"hero_astarote", "나리타":"narita", "프레이야":"preiya",
    "리리스":"riris", "케인":"hero_kayne", "백운귀":"backgui", "백운요":"hero_backyo",
    "이블린":"evelyn", "엘리제":"elize", "라이카":"ryca", "플레어":"plare",
    "카엘":"kael", "셀렌":"selen", "루비":"ruby", "묵영":"hero_mukyoung",
    "레이나":"hero_reyna", "일레나":"hero_illena", "세리아":"serya", "카엔":"kaen",
    "엘리시아":"elisia", "칼리아":"kalia", "카이렌":"kairen", "모르반":"morban",
    "솔라리스":"solaris", "현묵":"hyunmuk", "이그니스":"ignis", "제논":"xenon", "다미안":"hero_damian",
    "아카네":"hero_akane", "데미나":"hero_demina", "오로라":"orora", "엘리":"hero_elli",
    "벨라트릭스":"hero_belatrix", "렌":"hero_len", "페이":"hero_pei", "나찰":"nachal",
    "바토리":"batory", "키르케":"hero_kirke", "화련":"hero_hwaryun", "청운":"hero_chungun", "자월":"hero_zawall", "현야":"hero_hyunya"
  };

  const SPIRIT_IMG_MAP = {
    "플레미":"spirit_flemi", "파이로":"spirit_pyro", "볼트":"spirit_volt", "스파키":"spirit_sparky",
    "더스크":"spirit_dusk", "크로노":"spirit_krono", "드라카":"spirit_draka", "헤스티아":"spirit_hestia",
    "플레아":"spirit_flea", "베스타":"spirit_besta", "피라":"spirit_pira", "라바나":"spirit_labana",
    "홍련":"spirit_hong", "홍련 (4차전용)":"spirit_hong", "유레이":"spirit_urei", "레비나":"spirit_lebina",
    "엘로아":"spirit_elloa", "바즈라":"spirit_bazra", "루미아":"spirit_lumina", "제피라":"spirit_zepira",
    "라이자":"spirit_ryza", "라이자 (4차전용)":"spirit_ryza", "아케론":"spirit_akeron", "에레보스":"spirit_erebos",
    "니벨":"spirit_nibel", "할로우":"spirit_hallow", "녹시아":"spirit_noxia", "모르나":"spirit_morna",
    "릴리스":"spirit_lilis", "릴리스 (4차전용)":"spirit_lilis", "아인":"spirit_ain", "헤라":"spirit_hella",
    "녹스":"spirit_nox", "미라":"spirit_mira", "베인":"spirit_vayne", "아그니아":"spirit_agnia",
    "세이라":"spirit_seyra", "레이메이":"spirit_leimei", "헬라":"spirit_hella",
    "헬리아":"spirit_helia", "헬리아 (4차전용)":"spirit_helia",
    "아스트라":"spirit_astra", "아스트라 (4차전용)":"spirit_astra",
    "베스페라":"spirit_vespera", "베스페라 (4차전용)":"spirit_vespera"
  };

  const UNION_SCORE_TABLE = {
    normal:   { max: 50,  lv:{0:0,20:1,40:2,60:3,80:4,100:5,120:7,140:9,160:11,180:15},   brk:[0,1,2,3,4,5,6,7,8,9,15],    awk:[0,5,10,20] },
    middle:   { max: 100, lv:{0:0,20:2,40:4,60:6,80:8,100:10,120:14,140:18,160:22,180:30}, brk:[0,2,4,6,8,10,12,14,16,18,30], awk:[0,10,20,40] },
    advanced: { max: 150, lv:{0:0,20:3,40:6,60:9,80:12,100:15,120:21,140:28,160:35,180:45}, brk:[0,3,6,9,12,15,18,21,24,27,45], awk:[0,15,30,60] },
    unique:   { max: 200, lv:{0:0,20:4,40:8,60:12,80:16,100:20,120:26,140:34,160:42,180:60}, brk:[0,4,8,12,16,20,24,28,32,36,60], awk:[0,20,40,80] },
    legend:   { max: 250, lv:{0:0,20:5,40:10,60:15,80:20,100:25,120:33,140:44,160:55,180:75}, brk:[0,5,10,15,20,25,30,35,40,45,75], awk:[0,25,50,100] },
    mythic:   { max: 500, lv:{0:0,20:10,40:20,60:30,80:40,100:50,120:65,140:85,160:105,180:150}, brk:[0,10,20,30,40,50,60,70,80,90,150], awk:[0,50,100,200] }
  };

  const UNION_NORMAL_TIERS = [
    { min:2000, pct:500.0 }, { min:1750, pct:389.4 }, { min:1500, pct:299.5 }, { min:1200, pct:230.4 },
    { min:900, pct:164.6 }, { min:700, pct:117.6 }, { min:550, pct:84.0 }, { min:400, pct:60.0 }, { min:250, pct:40.0 }, { min:100, pct:20.0 }
  ];
  const UNION_SPECIAL_BASE_TIERS = [
    { min:500, pct:300.0 }, { min:450, pct:208.8 }, { min:400, pct:160.6 }, { min:350, pct:123.5 },
    { min:300, pct:88.2 }, { min:250, pct:63.0 }, { min:200, pct:45.0 }, { min:150, pct:30.0 }, { min:100, pct:20.0 }, { min:50, pct:10.0 }
  ];
  const UNION_STAGE_MILESTONES = [
    { idx:0, label:"160-1 이상", skillRows:1, heroRows:0, sub:"스킬 1줄" },
    { idx:1, label:"200-1 이상", skillRows:1, heroRows:1, sub:"스킬1·영웅1" },
    { idx:2, label:"240-1 이상", skillRows:2, heroRows:1, sub:"스킬2·영웅1" },
    { idx:3, label:"280-1 이상", skillRows:2, heroRows:2, sub:"스킬2·영웅2" },
    { idx:4, label:"320-1 이상", skillRows:3, heroRows:2, sub:"스킬3·영웅2" },
    { idx:5, label:"360-1 이상", skillRows:3, heroRows:3, sub:"스킬3·영웅3" },
    { idx:6, label:"400-1 이상", skillRows:4, heroRows:3, sub:"스킬4·영웅3" },
    { idx:7, label:"440-1 이상", skillRows:5, heroRows:4, sub:"스킬5·영웅4" },
    { idx:8, label:"480-1 이상", skillRows:5, heroRows:5, sub:"전 슬롯 해금" }
  ];
  const UNION_SKILL_UNLOCK_STAGES = ["160-1", "240-1", "320-1", "400-1", "440-1"];
  const UNION_HERO_UNLOCK_STAGES  = ["200-1", "280-1", "360-1", "440-1", "480-1"];

  let currentUnionType = 'skill';
  let currentUnionStageIdx = 0;
  let unionUserSpecs = { skill: {}, hero: {} };
  let unionAutoTabTimer = null;

  function calcAutoUnionLevel(brk, awk) {
    return Math.min(180, 20 + Math.min(10, Math.max(0, parseInt(brk, 10) || 0)) * 10 + Math.min(3, Math.max(0, parseInt(awk, 10) || 0)) * 20);
  }

  function getUnionUnitScore(grade, lv, brk, awk) {
    const gData = UNION_SCORE_TABLE[grade] || UNION_SCORE_TABLE.mythic;
    const stepLv = Math.min(180, Math.max(0, Math.floor((parseInt(lv, 10) || 0) / 20) * 20));
    return (gData.lv[stepLv] || 0) + (gData.brk[Math.min(10, Math.max(0, parseInt(brk, 10) || 0))] || 0) + (gData.awk[Math.min(3, Math.max(0, parseInt(awk, 10) || 0))] || 0);
  }

  function getUnionNormalSynergyPct(sumScore) {
    for (const t of UNION_NORMAL_TIERS) if (sumScore >= t.min) return t.pct;
    return 0;
  }

  function getUnionSpecialSynergyPct(rowNum, score) {
    for (const t of UNION_SPECIAL_BASE_TIERS) if (score >= t.min) return +(t.pct * rowNum).toFixed(1);
    return 0;
  }

  function switchUnionType(type) {
    currentUnionType = type;
    document.getElementById('u_tab_btn_skill')?.classList.toggle('active', type === 'skill');
    document.getElementById('u_tab_btn_hero')?.classList.toggle('active', type === 'hero');
    renderUnionAll();
  }

  function renderUnionStageButtons() {
    const container = document.getElementById('union_stage_btns_container');
    if (!container) return;
    container.innerHTML = UNION_STAGE_MILESTONES.map(m => {
      const isSel = (currentUnionStageIdx === m.idx);
      return `<button type="button" class="${isSel ? 'selected' : ''}" onclick="selectUnionStageIdx(${m.idx})">${m.label}<br><span style="font-size:9.5px; color:${isSel ? '#fde047' : '#94a3b8'};">${m.sub}</span></button>`;
    }).join('');
  }

  function ssGetCleanUnitName(raw) {
    const s = (raw || '').trim();
    if (s.includes('(극)')) return s;
    return s.split('(')[0].trim();
  }

  function getUnionCatalog(type) {
    const catObj = SUMMON_ITEMS[type] || {};
    const iconMap = type === 'skill' ? SKILL_ICON_MAP : HERO_ICON_MAP;
    const result = [];
    ['mythic', 'legend', 'unique'].forEach(g => {
      (catObj[g] || []).forEach((it, idx) => {
        const cleanName = ssGetCleanUnitName(it.name);
        const mappedFile = iconMap[cleanName] || iconMap[it.name];
        result.push({ uid: `${type}_${g}_${idx}`, name: it.name || '', grade: g, maxScore: UNION_SCORE_TABLE[g].max, attr: it.attr || '', img: it.img || (mappedFile ? `images/${mappedFile}.png` : '') });
      });
    });
    return result;
  }

  function getUnionSpecByName(type, targetName) {
    const catList = (SUMMON_ITEMS[type] && SUMMON_ITEMS[type].mythic) ? SUMMON_ITEMS[type].mythic : [];
    const norm = s => (s || '').replace(/\s+/g, '');
    const tNorm = norm(targetName);
    let idx = catList.findIndex(it => norm(ssGetCleanUnitName(it.name)) === tNorm || norm(it.name) === tNorm);
    if (idx === -1 && !tNorm.includes('(극)')) {
      idx = catList.findIndex(it => !it.name.includes('(극)') && (it.name.includes(targetName) || targetName.includes(ssGetCleanUnitName(it.name))));
    }
    if (idx === -1) return { found: false, owned: false, lv: 0, brk: 0, awk: 0, score: 0, img: '' };
    const uid = `${type}_mythic_${idx}`;
    const itemMeta = catList[idx];
    const cleanName = ssGetCleanUnitName(itemMeta.name);
    const mappedFile = (type === 'skill' ? SKILL_ICON_MAP : HERO_ICON_MAP)[cleanName] || (type === 'skill' ? SKILL_ICON_MAP : HERO_ICON_MAP)[itemMeta.name];
    const imgUrl = itemMeta.img || (mappedFile ? `images/${mappedFile}.png` : '');
    const sp = (unionUserSpecs && unionUserSpecs[type]) ? unionUserSpecs[type][uid] : null;
    if (!sp || !sp.owned) return { found: true, owned: false, lv: 0, brk: 0, awk: 0, score: 0, img: imgUrl, name: cleanName };
    return { found: true, owned: true, lv: sp.lv, brk: sp.brk, awk: sp.awk, score: getUnionUnitScore('mythic', sp.lv, sp.brk, sp.awk), img: imgUrl, name: cleanName };
  }

  function focusNextUnionBrkInput(curUid, dir = 1) {
    const allInputs = Array.from(document.querySelectorAll('.union-brk-autotab'));
    const idx = allInputs.findIndex(el => el.id === `u_brk_${curUid}`);
    if (idx !== -1 && idx + dir >= 0 && idx + dir < allInputs.length) {
      const nextEl = allInputs[idx + dir];
      nextEl.closest('.accordion-item')?.classList.add('active');
      nextEl.focus(); nextEl.select();
    }
  }

  function handleUnionBrkAutoTab(inputEl, type, uid, grade) {
    if (unionAutoTabTimer) { clearTimeout(unionAutoTabTimer); unionAutoTabTimer = null; }
    if (!unionUserSpecs[type]) unionUserSpecs[type] = {};
    let raw = inputEl.value.replace(/[^0-9]/g, '');

    if (raw === '') {
      delete unionUserSpecs[type][uid];
      updateSingleUnionEditorCardUI(type, uid, grade, true);
      updateUnionOwnedBadge();
      calculateAndRenderUnionBoard();
      triggerAutoSave();
      return;
    }

    let num = parseInt(raw, 10);
    if (num > 10) {
      raw = raw.slice(-2); num = parseInt(raw, 10);
      if (num > 10) { raw = raw.slice(-1); num = parseInt(raw, 10); }
    }
    inputEl.value = num;

    const prev = unionUserSpecs[type][uid];
    const newAwk = (num === 10 && prev && prev.owned) ? (prev.awk || 0) : 0;
    unionUserSpecs[type][uid] = { owned: true, grade, lv: calcAutoUnionLevel(num, newAwk), brk: num, awk: newAwk };

    updateSingleUnionEditorCardUI(type, uid, grade, true);
    updateUnionOwnedBadge();
    calculateAndRenderUnionBoard();
    triggerAutoSave();

    if (num === 1 && raw.length === 1) {
      unionAutoTabTimer = setTimeout(() => { if (document.activeElement === inputEl) focusNextUnionBrkInput(uid, 1); }, 360);
    } else {
      focusNextUnionBrkInput(uid, 1);
    }
  }

  function handleUnionBrkKeyDown(e, type, uid, grade) {
    if (e.key === '0' && e.target.value === '1') { e.preventDefault(); e.target.value = '10'; handleUnionBrkAutoTab(e.target, type, uid, grade); return; }
    if (e.key === 'Backspace' && e.target.value === '') { e.preventDefault(); focusNextUnionBrkInput(uid, -1); }
    else if (e.key === 'Delete' || e.key === '-') { e.preventDefault(); e.target.value = ''; handleUnionBrkAutoTab(e.target, type, uid, grade); focusNextUnionBrkInput(uid, 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); focusNextUnionBrkInput(uid, -1); }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); focusNextUnionBrkInput(uid, 1); }
  }

  function onUnionAwkBtnClick(type, uid, grade, targetAwk) {
    if (unionAutoTabTimer) { clearTimeout(unionAutoTabTimer); unionAutoTabTimer = null; }
    if (!unionUserSpecs[type]) unionUserSpecs[type] = {};
    const prev = unionUserSpecs[type][uid];
    const nextAwk = (prev && prev.owned && prev.awk === targetAwk) ? 0 : targetAwk;
    unionUserSpecs[type][uid] = { owned: true, grade, lv: calcAutoUnionLevel(10, nextAwk), brk: 10, awk: nextAwk };

    updateSingleUnionEditorCardUI(type, uid, grade, false);
    updateUnionOwnedBadge();
    calculateAndRenderUnionBoard();
    triggerAutoSave();
    focusNextUnionBrkInput(uid, 1);
  }

  function updateSingleUnionEditorCardUI(type, uid, grade, skipInputVal = false) {
    const cardEl = document.getElementById(`u_editor_${uid}`);
    const scoreBadge = document.getElementById(`u_score_badge_${uid}`);
    const brkEl = document.getElementById(`u_brk_${uid}`);
    const spec = (unionUserSpecs[type] || {})[uid];
    const maxScore = UNION_SCORE_TABLE[grade].max;

    if (!spec || !spec.owned) {
      cardEl?.classList.remove('owned');
      if (brkEl) { if (!skipInputVal) brkEl.value = ""; brkEl.style.borderColor = "#334155"; brkEl.style.background = "#090d16"; }
      if (scoreBadge) scoreBadge.innerHTML = `<span style="color:#64748b;">미보유 (0/${maxScore})</span>`;
      [1, 2, 3].forEach(a => {
        const btn = document.getElementById(`u_awk_btn_${uid}_${a}`);
        if (btn) { btn.style.background = '#0f172a'; btn.style.borderColor = '#334155'; btn.style.color = '#94a3b8'; btn.style.boxShadow = 'none'; }
      });
    } else {
      spec.lv = calcAutoUnionLevel(spec.brk, spec.awk);
      cardEl?.classList.add('owned');
      if (brkEl) { if (!skipInputVal) brkEl.value = String(spec.brk); brkEl.style.borderColor = "#10b981"; brkEl.style.background = "rgba(16, 185, 129, 0.14)"; }
      const sc = getUnionUnitScore(grade, spec.lv, spec.brk, spec.awk);
      const awkTag = spec.awk > 0 ? `·<span style="color:#f0abfc;">${spec.awk}각</span>` : '';
      if (scoreBadge) scoreBadge.innerHTML = `<span style="color:#fde047;">[${spec.brk}돌${awkTag}]</span> <span style="color:#38bdf8;">${sc}/${maxScore}점</span>`;
      [1, 2, 3].forEach(a => {
        const btn = document.getElementById(`u_awk_btn_${uid}_${a}`);
        if (!btn) return;
        const isAct = (spec.awk === a);
        btn.style.background = isAct ? 'linear-gradient(135deg, #9333ea 0%, #581c87 100%)' : '#0f172a';
        btn.style.borderColor = isAct ? '#e879f9' : '#334155';
        btn.style.color = isAct ? '#ffffff' : '#cbd5e1';
        btn.style.boxShadow = isAct ? '0 0 8px rgba(217, 70, 239, 0.5)' : 'none';
      });
    }
  }

  function batchSetUnionTier(type, targetGrade, lv, brk, awk) {
    const validBrk = awk > 0 ? 10 : brk;
    const autoLv = calcAutoUnionLevel(validBrk, awk);
    if (!unionUserSpecs[type]) unionUserSpecs[type] = {};
    getUnionCatalog(type).forEach(unit => {
      if (targetGrade === 'all' ? (unit.grade === 'legend' || unit.grade === 'unique') : (unit.grade === targetGrade)) {
        unionUserSpecs[type][unit.uid] = { owned: true, grade: unit.grade, lv: autoLv, brk: validBrk, awk };
      }
    });
    renderUnionRosterAccordions();
    calculateAndRenderUnionBoard();
    triggerAutoSave();
  }

  function resetUnionOwned(type) {
    if (!confirm(`현재 [${type === 'skill' ? '스킬' : '영웅'} 유니온] 보유 스펙 설정을 모두 초기화하시겠습니까?`)) return;
    unionUserSpecs[type] = {};
    saveUnionDataToLocal(true);
    renderUnionRosterAccordions();
    calculateAndRenderUnionBoard();
    triggerAutoSave();
  }

  function updateUnionOwnedBadge() {
    const cnt = Object.values(unionUserSpecs[currentUnionType] || {}).filter(v => v && (v.owned || v.awk > 0 || parseInt(v.brk, 10) >= 0)).length;
    const badge = document.getElementById('union_owned_cnt_badge');
    if (badge) badge.innerText = `보유 등록: ${cnt}개`;
  }

  function getMiniTooltipGuideBannerHtml() {
    return `<div style="display:flex; align-items:center; gap:7px; background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.35); border-radius:8px; padding:6px 11px; margin-bottom:10px; font-size:11.5px; color:#bae6fd; font-weight:700;">
      <span class="mini-tag" style="background:#0284c7; color:#ffffff; font-size:9.5px; padding:1.5px 6px; flex-shrink:0;">상세보기</span>
      <span>스킬 · 영웅 아이콘을 <strong>클릭(터치)</strong>하거나 마우스를 올리면 <strong>돌파 · 각성 단계별 상세 효과</strong>가 표시됩니다.</span>
    </div>`;
  }

  function renderUnionRosterAccordions() {
    const container = document.getElementById('union_roster_accordions');
    if (!container) return;
 document.getElementById('union_roster_title').innerText = currentUnionType === 'skill'? '보유 스킬 스펙 설정 (신화 · 전설 · 특급)': '보유 영웅 스펙 설정 (신화 · 전설 · 특급)';
    const uInTitle = document.getElementById('ss_union_inline_title');
    const uInSub   = document.getElementById('ss_union_inline_sub');
    const uInBtn   = document.getElementById('ss_union_inline_btn');
    const uInSt    = document.getElementById('ss_inline_status_union');
    if (uInTitle) uInTitle.innerText = currentUnionType === 'skill' ? '[스킬 섹션 전용] 스킬 편성 스샷 자동 스캔' : '[영웅 섹션 전용] 영웅 편성 스샷 자동 스캔';
    if (uInSub)   uInSub.innerText   = currentUnionType === 'skill' ? '현재 선택된 [스킬] 탭의 돌파·각성만 따로 스캔합니다. 영웅을 스캔하려면 위 보드에서 [영웅] 탭을 선택하세요.' : '현재 선택된 [영웅] 탭의 돌파·각성만 따로 스캔합니다. 스킬을 스캔하려면 위 보드에서 [스킬] 탭을 선택하세요.';
    if (uInBtn)   uInBtn.innerText   = currentUnionType === 'skill' ? '스킬 스샷 업로드' : '영웅 스샷 업로드';
    injectInlineScannerExamples();
    if (uInSt && !uInSt.classList.contains('is-scanning')) { uInSt.className = 'ss-inline-status'; uInSt.style.display = 'none'; }
    const catalog = getUnionCatalog(currentUnionType);
    const gradeMeta = [
      { key:'mythic', name:'신화 등급 (만점 500점)', cls:'acc-mythic', badge:'grade-mythic' },
      { key:'legend', name:'전설 등급 (만점 250점)', cls:'acc-legend', badge:'grade-legend' },
      { key:'unique', name:'특급 등급 (만점 200점)', cls:'acc-unique', badge:'grade-unique' }
    ];

    container.innerHTML = getMiniTooltipGuideBannerHtml() + gradeMeta.map((gm, gIdx) => {
      const units = catalog.filter(u => u.grade === gm.key);
      const cardsHtml = units.map(u => {
        const spec = (unionUserSpecs[currentUnionType] || {})[u.uid];
        const isOwned = Boolean(spec && (spec.owned || spec.awk > 0 || parseInt(spec.brk, 10) >= 0));
        const curBrk = isOwned ? spec.brk : '', curAwk = isOwned ? spec.awk : 0;
        const curLv = isOwned ? calcAutoUnionLevel(curBrk, curAwk) : 0;
        if (isOwned) spec.lv = curLv;
        const sc = isOwned ? getUnionUnitScore(u.grade, curLv, curBrk, curAwk) : 0;
        const awkTag = curAwk > 0 ? `·<span style="color:#f0abfc;">${curAwk}각</span>` : '';
        const cleanName = ssGetCleanUnitName(u.name);
        const safeClean = cleanName.replace(/'/g, "\\'");
        const tipB = isOwned ? curBrk : 10, tipA = isOwned ? curAwk : 3;
        const thumbHtml = u.img
          ? `<div class="deck-qcard-tip" onclick="showDeckTooltip(event,'${currentUnionType}','${safeClean}',${tipB},${tipA})" onmouseenter="showDeckTooltip(event,'${currentUnionType}','${safeClean}',${tipB},${tipA})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" style="width:36px; height:36px; border-radius:8px; background:#0f172a; border:1px solid #475569; overflow:hidden; display:flex; align-items:center; justify-content:center; flex-shrink:0; cursor:pointer;"><img src="${u.img}" alt="${u.name}" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-size:8.5px;color:#94a3b8;font-weight:800;\\'>준비중</span>';"></div>`
          : `<div style="width:36px; height:36px; border-radius:8px; background:#0f172a; border:1px dashed #475569; display:flex; align-items:center; justify-content:center; font-size:8.5px; color:#94a3b8; font-weight:800; flex-shrink:0;">준비중</div>`;

        return `<div class="union-unit-editor ${isOwned ? 'owned' : ''}" id="u_editor_${u.uid}" data-uname="${u.name}" style="padding:9px 10px;">
          <div style="display:flex; align-items:center; gap:7px; margin-bottom:7px;">
            ${thumbHtml}
            <div class="deck-qcard-tip" onclick="showDeckTooltip(event,'${currentUnionType}','${safeClean}',${tipB},${tipA})" onmouseenter="showDeckTooltip(event,'${currentUnionType}','${safeClean}',${tipB},${tipA})" onmousemove="moveDeckTooltip(event)" onmouseleave="hideDeckTooltip()" style="min-width:0; flex:1; cursor:pointer;">
              <div style="font-size:12.5px; font-weight:900; color:#ffffff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${cleanName} ${shkAttrIcon(u.attr)}</div>
              <div id="u_score_badge_${u.uid}" style="font-size:11px; font-weight:900; margin-top:1px;">${isOwned ? `<span style="color:#fde047;">[${curBrk}돌${awkTag}]</span> <span style="color:#38bdf8;">${sc}/${u.maxScore}점</span>` : `<span style="color:#64748b;">미보유 (0/${u.maxScore})</span>`}</div>
            </div>
          </div>
          <input type="text" inputmode="numeric" class="union-brk-autotab" id="u_brk_${u.uid}" value="${isOwned ? curBrk : ''}" placeholder="돌파수 기입란 (0~10)" maxlength="2" onfocus="this.select()" onkeydown="handleUnionBrkKeyDown(event, '${currentUnionType}', '${u.uid}', '${u.grade}')" oninput="handleUnionBrkAutoTab(this, '${currentUnionType}', '${u.uid}', '${u.grade}')" style="width:100%; padding:7px 6px; font-size:13.5px; font-weight:900; text-align:center; background:${isOwned ? 'rgba(16, 185, 129, 0.14)' : '#090d16'}; border:1.5px solid ${isOwned ? '#10b981' : '#334155'}; border-radius:8px; color:#fde047; margin-bottom:6px;">
          <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:4px;">
            ${[1, 2, 3].map(a => {
              const isAct = isOwned && curAwk === a;
              return `<button type="button" id="u_awk_btn_${u.uid}_${a}" onclick="onUnionAwkBtnClick('${currentUnionType}', '${u.uid}', '${u.grade}', ${a})" style="padding:5px 2px; border-radius:6px; font-size:11.5px; font-weight:900; cursor:pointer; border:1.5px solid ${isAct ? '#e879f9' : '#334155'}; background:${isAct ? 'linear-gradient(135deg, #9333ea 0%, #581c87 100%)' : '#0f172a'}; color:${isAct ? '#ffffff' : '#cbd5e1'}; box-shadow:${isAct ? '0 0 8px rgba(217, 70, 239, 0.5)' : 'none'};">${a}각</button>`;
            }).join('')}
          </div>
        </div>`;
      }).join('');

      return `<div class="accordion-item ${gm.cls} ${gIdx === 0 ? 'active' : ''}" id="u_acc_${gm.key}">
        <div class="accordion-header" onclick="toggleNewbieAccordion('u_acc_${gm.key}')">
          <div class="accordion-left"><span class="accordion-toggle-icon">▶</span><span class="accordion-title-text"><span class="grade-badge ${gm.badge}">${getGradeKrName(gm.key)}</span> ${gm.name}</span></div>
          <div class="accordion-right-info"><span class="accordion-count-badge">${units.length}종</span></div>
        </div>
        <div class="accordion-content"><div class="acc-scroll-box" style="max-height:480px;"><div class="union-roster-grid">${cardsHtml}</div></div></div>
      </div>`;
    }).join('');
    updateUnionOwnedBadge();
  }

  function filterUnionRoster(keyword) {
    const q = keyword.trim().toLowerCase();
    const cards = document.querySelectorAll('#union_roster_accordions .union-unit-editor');
    cards.forEach(c => c.style.borderColor = '');
    if (!q) return;
    let firstMatch = null;
    cards.forEach(card => {
      if ((card.getAttribute('data-uname') || '').toLowerCase().includes(q)) {
        card.style.borderColor = '#fbbf24';
        card.closest('.accordion-item')?.classList.add('active');
        if (!firstMatch) firstMatch = card;
      }
    });
    if (firstMatch) firstMatch.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderUnionSlotCell(unit, isSpecial, diffInfo = null) {
    const diffCls = diffInfo ? ' slot-diff-changed' : '';
    const diffTag = diffInfo
      ? `<div class="slot-diff-pill ${diffInfo.oldName ? '' : 'is-new'}" style="font-size:8.5px; padding:1px 4px; margin-top:2px;">${diffInfo.oldName ? `← ${diffInfo.oldName}` : 'NEW'}</div>`
      : '';
    if (!unit) {
      return `<div class="union-slot-card ${isSpecial ? 'special-slot' : ''}${diffCls}"><div style="flex:1; display:flex; align-items:center; justify-content:center; font-size:18px; color:${isSpecial ? '#f0abfc' : '#64748b'};">+</div><div class="union-score-bar"><div class="union-score-fill" style="width:0%;"></div><div class="union-score-text">0/0</div></div>${diffTag}</div>`;
    }
    const pctWidth = Math.min(100, Math.round((unit.score / unit.maxScore) * 100));
    const starsHtml = unit.awk > 0
      ? `<span style="color:#e879f9;">${'★'.repeat(unit.awk)}</span>`
      : (unit.brk > 0 ? (unit.brk <= 5 ? `<span style="color:#facc15;">${'★'.repeat(unit.brk)}</span>` : `<span style="color:#38bdf8;">${'★'.repeat(Math.min(5, unit.brk - 5))}</span><span style="color:#facc15;">${'★'.repeat(5 - Math.min(5, unit.brk - 5))}</span>`) : '');
    const imgHtml = unit.img
      ? `<img src="${unit.img}" alt="${unit.name}" onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex';"><span style="display:none; font-size:8.5px; color:#94a3b8; font-weight:800;">준비중</span>`
      : `<span style="font-size:8.5px; color:#94a3b8; font-weight:800;">준비중</span>`;
    const cleanName = ssGetCleanUnitName(unit.name);
    const safeClean = cleanName.replace(/'/g, "\\'");

    return `<div class="union-slot-card deck-qcard-tip ${isSpecial ? 'special-slot' : `tier-${unit.grade}`}${diffCls}" style="cursor:pointer;"
      onclick="showDeckTooltip(event,'${currentUnionType}','${safeClean}',${unit.brk},${unit.awk})"
      onmouseenter="showDeckTooltip(event,'${currentUnionType}','${safeClean}',${unit.brk},${unit.awk})"
      onmousemove="moveDeckTooltip(event)"
      onmouseleave="hideDeckTooltip()">
      <div class="union-slot-thumb"><div class="union-slot-stars">${starsHtml}</div>${imgHtml}<span class="union-slot-lv">Lv.${unit.lv}</span></div>
      <div style="font-size:9.5px; font-weight:800; color:#e2e8f0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; margin-top:2px;">${cleanName}</div>
      <div class="union-score-bar"><div class="union-score-fill" style="width:${pctWidth}%;"></div><div class="union-score-text">${unit.score}/${unit.maxScore}</div></div>
      ${diffTag}
    </div>`;
  }

  function computeOptimalUnionForType(type) {
    const milestone = UNION_STAGE_MILESTONES[currentUnionStageIdx] || UNION_STAGE_MILESTONES[0];
    const unlockedRows = type === 'skill' ? milestone.skillRows : milestone.heroRows;
    const specs = unionUserSpecs[type] || {};
    const ownedPool = [];

    getUnionCatalog(type).forEach(u => {
      const sp = specs[u.uid];
      if (!sp) return;
      if (sp.owned || Number(sp.awk) > 0 || (sp.brk !== undefined && sp.brk !== "" && Number(sp.brk) >= 0)) {
        const awkVal = Math.min(3, Math.max(0, parseInt(sp.awk, 10) || 0));
        const validBrk = awkVal > 0 ? 10 : Math.min(10, Math.max(0, parseInt(sp.brk, 10) || 0));
        const autoLv = calcAutoUnionLevel(validBrk, awkVal);
        const sc = getUnionUnitScore(u.grade, autoLv, validBrk, awkVal);
        if (sc > 0) ownedPool.push({ ...u, lv: autoLv, brk: validBrk, awk: awkVal, score: sc });
      }
    });
    ownedPool.sort((a, b) => (b.score - a.score) || a.uid.localeCompare(b.uid));

    const rowsData = [1, 2, 3, 4, 5].map(r => ({
      rowNum: r, unlocked: r <= unlockedRows, normalSlots: [null, null, null, null], specialSlot: null,
      normalSum: 0, normalPct: 0, specialScore: 0, specialPct: 0, rowMult: 1
    }));
    if (unlockedRows === 0 || ownedPool.length === 0) return { unlockedRows, rowsData, totalMult: 1 };

    // ★ 기존 배치 스냅샷 읽기 (최대 배율은 100% 유지하면서 불필요한 줄·칸 이동을 최소화!)
    const prevMap = (typeof HELPER_DIFF_STATE !== 'undefined' && HELPER_DIFF_STATE.union && HELPER_DIFF_STATE.union.prev)
      ? HELPER_DIFF_STATE.union.prev[type] : null;
    const prevSpecialRowByUid = {}, prevNormalPosByUid = {};
    if (prevMap) {
      for (let r = 1; r <= 5; r++) {
        const sp = prevMap[`r${r}_sp`];
        if (sp && sp.uid) prevSpecialRowByUid[sp.uid] = r;
        for (let c = 0; c < 4; c++) {
          const np = prevMap[`r${r}_n${c}`];
          if (np && np.uid) prevNormalPosByUid[np.uid] = { r: r - 1, c };
        }
      }
    }

    // 1) 특수칸(5➔1 역순): 동점 유닛 중에는 기존 특수칸에 있던 유닛을 원래 줄에 우선 고정!
    ownedPool.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const pa = prevSpecialRowByUid[a.uid] || 0, pb = prevSpecialRowByUid[b.uid] || 0;
      if (pb !== pa) return pb - pa;
      return a.uid.localeCompare(b.uid);
    });
    const pickedSpecial = ownedPool.slice(0, Math.min(unlockedRows, ownedPool.length));
    const spAssigned = new Array(unlockedRows).fill(null);
    // 점수 높은 순으로 위에서부터 뽑되, 같은 점수끼리는 원래 있던 특수 줄 번호(1~unlockedRows) 유지
    const spRem = [];
    for (let idx = 0; idx < pickedSpecial.length; idx++) {
      const targetRowIdx = unlockedRows - 1 - idx; // 5➔1 역순 기본 배정 줄
      const scoreVal = pickedSpecial[idx].score;
      const sameScoreGroup = pickedSpecial.filter(u => u.score === scoreVal);
      if (sameScoreGroup.length === 1) {
        spAssigned[targetRowIdx] = pickedSpecial[idx];
      } else {
        spRem.push({ u: pickedSpecial[idx], targetRowIdx });
      }
    }
    if (spRem.length) {
      const scoreBuckets = new Map();
      spRem.forEach(it => {
        if (!scoreBuckets.has(it.u.score)) scoreBuckets.set(it.u.score, { units: [], rows: [] });
        scoreBuckets.get(it.u.score).units.push(it.u);
        scoreBuckets.get(it.u.score).rows.push(it.targetRowIdx);
      });
      scoreBuckets.forEach(({ units, rows }) => {
        const freeRows = new Set(rows), leftUnits = [];
        units.forEach(u => {
          const pr = (prevSpecialRowByUid[u.uid] || 0) - 1;
          if (freeRows.has(pr)) { spAssigned[pr] = u; freeRows.delete(pr); }
          else leftUnits.push(u);
        });
        const remRowArr = Array.from(freeRows);
        leftUnits.forEach((u, i) => { spAssigned[remRowArr[i]] = u; });
      });
    }
    for (let r = 0; r < unlockedRows; r++) rowsData[r].specialSlot = spAssigned[r];

    const poolIdx = pickedSpecial.length;
    const totalNormalSlots = unlockedRows * 4;
    const normalCandidates = ownedPool.slice(poolIdx, poolIdx + totalNormalSlots);
    while (normalCandidates.length < totalNormalSlots) normalCandidates.push(null);

    const THRESHOLDS = [100, 250, 400, 550, 700, 900, 1200, 1500, 1750, 2000];
    const getAchievedCut = sum => { let cut = 0; for (const t of THRESHOLDS) { if (sum >= t) cut = t; else break; } return cut; };

    // 5! (최대 120가지) 줄 매칭으로 기존 배치와 가장 많이 겹치는 줄 번호 조합 계산
    const getBestRowMatchCount = grid => {
      if (!prevMap) return 0;
      const n = unlockedRows;
      const mat = Array.from({ length: n }, (_, gr) => Array.from({ length: n }, (__, pr) => {
        let hit = 0;
        for (let c = 0; c < 4; c++) { const u = grid[gr][c]; if (u && prevNormalPosByUid[u.uid]?.r === pr) hit++; }
        return hit;
      }));
      let bestHit = -1;
      const used = new Array(n).fill(false);
      (function dfs(gr, acc) {
        if (gr === n) { if (acc > bestHit) bestHit = acc; return; }
        for (let pr = 0; pr < n; pr++) {
          if (used[pr]) continue;
          used[pr] = true; dfs(gr + 1, acc + mat[gr][pr]); used[pr] = false;
        }
      })(0, 0);
      return bestHit;
    };

    const evalGridScore = grid => {
      let prod = 1, tie = 0;
      for (let r = 0; r < unlockedRows; r++) {
        let sum = 0;
        for (let c = 0; c < 4; c++) if (grid[r][c]) sum += grid[r][c].score;
        const pct = getUnionNormalSynergyPct(sum);
        // ★ 인게임 실제 곱연산 배율: (1 + 시너지% / 100)
        prod *= (1 + pct / 100);
        const cut = getAchievedCut(sum), rem = sum - cut;
        tie += (cut * 1e-6) + (rem * rem * 1e-10);
      }
      return { prod, totalVal: prod + tie };
    };
    const isBetter = (cand, cur, candRet = 0, curRet = 0) => {
      if (Math.abs(cand.prod - cur.prod) > 1e-9) return cand.prod > cur.prod;
      if (prevMap && candRet !== curRet) return candRet > curRet;
      return cand.totalVal > cur.totalVal + 1e-12;
    };

    const optimizeGrid = startGrid => {
      const g = startGrid.map(row => [...row]);
      let curEv = evalGridScore(g), improved = true, guard = 0;
      while (improved && guard++ < 100) {
        improved = false;
        for (let r1 = 0; r1 < unlockedRows; r1++)
          for (let r2 = r1 + 1; r2 < unlockedRows; r2++) {
            for (let c1 = 0; c1 < 4; c1++)
              for (let c2 = 0; c2 < 4; c2++) {
                const v1 = g[r1][c1], v2 = g[r2][c2];
                if (v1 === v2 || (v1 && v2 && v1.score === v2.score)) continue;
                g[r1][c1] = v2; g[r2][c2] = v1;
                const cand = evalGridScore(g);
                if (cand.prod > curEv.prod + 1e-9 || (Math.abs(cand.prod - curEv.prod) <= 1e-9 && cand.totalVal > curEv.totalVal + 1e-12)) {
                  curEv = cand; improved = true;
                } else { g[r1][c1] = v1; g[r2][c2] = v2; }
              }
            for (let a = 0; a < 3; a++) for (let b = a + 1; b < 4; b++)
              for (let x = 0; x < 3; x++) for (let y = x + 1; y < 4; y++) {
                const v1a = g[r1][a], v1b = g[r1][b], v2x = g[r2][x], v2y = g[r2][y];
                g[r1][a] = v2x; g[r1][b] = v2y; g[r2][x] = v1a; g[r2][y] = v1b;
                const cand = evalGridScore(g);
                if (cand.prod > curEv.prod + 1e-9 || (Math.abs(cand.prod - curEv.prod) <= 1e-9 && cand.totalVal > curEv.totalVal + 1e-12)) {
                  curEv = cand; improved = true;
                } else { g[r1][a] = v1a; g[r1][b] = v1b; g[r2][x] = v2x; g[r2][y] = v2y; }
              }
          }
      }
      return { grid: g, evalObj: curEv, ret: getBestRowMatchCount(g) };
    };

    // 2) 기존 배치를 첫 시드로 우선 탐색해, 배율이 같다면 기존과 가장 비슷한 최적해 채택!
    const buildPrevSeed = () => {
      if (!prevMap) return null;
      const g = Array.from({ length: unlockedRows }, () => [null, null, null, null]);
      const left = [];
      normalCandidates.forEach(u => {
        if (!u) return;
        const p = prevNormalPosByUid[u.uid];
        if (p && p.r < unlockedRows && !g[p.r][p.c]) g[p.r][p.c] = u;
        else left.push(u);
      });
      for (let r = 0; r < unlockedRows; r++)
        for (let c = 0; c < 4; c++) if (!g[r][c] && left.length) g[r][c] = left.shift();
      return g;
    };

    const buildCutSeed = (preferHighCut = false) => {
      const rem = [...normalCandidates], seed = [];
      for (let r = 0; r < unlockedRows; r++) {
        const n = rem.length;
        if (n <= 4) { seed.push(rem.splice(0, n)); break; }
        let bestQ = [0, 1, 2, 3], bestV = -Infinity;
        for (let i = 0; i < n - 3; i++) for (let j = i + 1; j < n - 2; j++)
          for (let k = j + 1; k < n - 1; k++) for (let l = k + 1; l < n; l++) {
            const s = (rem[i]?.score||0) + (rem[j]?.score||0) + (rem[k]?.score||0) + (rem[l]?.score||0);
            const cut = getAchievedCut(s);
            const val = preferHighCut
              ? (getUnionNormalSynergyPct(s) * 1000 - (s - cut) * 18)
              : (cut * 100 - (s - cut) * 15);
            if (val > bestV) { bestV = val; bestQ = [i, j, k, l]; }
          }
        const picked = [];
        for (let idx = 3; idx >= 0; idx--) picked.push(rem.splice(bestQ[idx], 1)[0]);
        seed.push(picked);
      }
      return seed;
    };

    // 결정론적 시드 PRNG (새로고침해도 100% 동일한 순서 보장!)
    let detSeed = 133791;
    const nextDetRand = () => { detSeed = (Math.imul(detSeed, 1664525) + 1013904223) >>> 0; return detSeed / 4294967296; };

    const pSeed = buildPrevSeed();
    const pSeedRawEv = pSeed ? evalGridScore(pSeed) : null;
    const pSeedOpt = pSeed ? optimizeGrid(pSeed) : null;
    let bestResult = pSeedOpt || optimizeGrid(buildCutSeed(true));

    const seeds = [buildCutSeed(false), buildCutSeed(true)];
    seeds.push(Array.from({ length: unlockedRows }, (_, r) => normalCandidates.slice(r * 4, r * 4 + 4)));
    const gridB = Array.from({ length: unlockedRows }, () => []);
    normalCandidates.forEach((it, i) => gridB[i % unlockedRows].push(it));
    seeds.push(gridB);
    seeds.forEach(gr => { const res = optimizeGrid(gr); if (isBetter(res.evalObj, bestResult.evalObj, res.ret, bestResult.ret)) bestResult = res; });

    for (let s = 0; s < 48; s++) {
      const sh = [...normalCandidates];
      for (let k = sh.length - 1; k > 0; k--) { const j = Math.floor(nextDetRand() * (k + 1)); [sh[k], sh[j]] = [sh[j], sh[k]]; }
      const res = optimizeGrid(Array.from({ length: unlockedRows }, (_, r) => sh.slice(r * 4, r * 4 + 4)));
      if (isBetter(res.evalObj, bestResult.evalObj, res.ret, bestResult.ret)) bestResult = res;
    }

    // ★ 기존 저장된 배치가 현재 최고 배율(prod)과 동일하다면 단 1칸도 옮기지 않고 원형 그대로 잠금!
    if (pSeed && pSeedRawEv && pSeedRawEv.prod >= bestResult.evalObj.prod - 1e-9) {
      bestResult = { grid: pSeed, evalObj: pSeedRawEv, ret: getBestRowMatchCount(pSeed) };
    }

    // 3) 5! 최적 줄 매칭 (기존 배치가 있으면 기존 줄 번호에 최대한 일치, 없으면 총점 내림차순)
    let alignedGrids;
    if (prevMap) {
      const n = unlockedRows;
      const mat = Array.from({ length: n }, (_, gr) => Array.from({ length: n }, (__, pr) => {
        let hit = 0;
        for (let c = 0; c < 4; c++) { const u = bestResult.grid[gr][c]; if (u && prevNormalPosByUid[u.uid]?.r === pr) hit++; }
        return hit;
      }));
      let bestPerm = null, bestHit = -1;
      const used = new Array(n).fill(false), curP = new Array(n);
      (function dfs(gr, acc) {
        if (gr === n) { if (acc > bestHit) { bestHit = acc; bestPerm = [...curP]; } return; }
        for (let pr = 0; pr < n; pr++) {
          if (used[pr]) continue;
          used[pr] = true; curP[gr] = pr; dfs(gr + 1, acc + mat[gr][pr]); used[pr] = false;
        }
      })(0, 0);
      alignedGrids = new Array(n);
      for (let gr = 0; gr < n; gr++) alignedGrids[bestPerm[gr]] = [...bestResult.grid[gr]];

      // 4) 동점 유닛 원위치 복귀 스왑 (배율·합산점수 0% 변동 · 불필요한 줄 교체 제거)
      let eqSwapped = true, eqGuard = 0;
      while (eqSwapped && eqGuard++ < 30) {
        eqSwapped = false;
        for (let r1 = 0; r1 < n && !eqSwapped; r1++)
          for (let c1 = 0; c1 < 4 && !eqSwapped; c1++) {
            const u1 = alignedGrids[r1][c1];
            const p1 = u1 ? prevNormalPosByUid[u1.uid] : null;
            if (!p1 || p1.r === r1 || p1.r >= n) continue;
            const r2 = p1.r;
            for (let c2 = 0; c2 < 4; c2++) {
              const u2 = alignedGrids[r2][c2];
              if (!u2 || u2.score !== u1.score) continue;
              const p2 = prevNormalPosByUid[u2.uid];
              if (!p2 || p2.r !== r2) {
                alignedGrids[r1][c1] = u2; alignedGrids[r2][c2] = u1; eqSwapped = true; break;
              }
            }
          }
      }

      // 5) 같은 줄 내 1~4번 칸(컬럼) 원래 위치 그대로 고정!
      for (let r = 0; r < n; r++) {
        const fixedRow = [null, null, null, null], newcomers = [];
        alignedGrids[r].forEach(u => {
          if (!u) return;
          const p = prevNormalPosByUid[u.uid];
          if (p && p.r === r && !fixedRow[p.c]) fixedRow[p.c] = u;
          else newcomers.push(u);
        });
        newcomers.sort((a, b) => b.score - a.score);
        for (let c = 0; c < 4; c++) if (!fixedRow[c] && newcomers.length) fixedRow[c] = newcomers.shift();
        rowsData[r].normalSlots = fixedRow;
      }
    } else {
      const sortedGrids = bestResult.grid
        .map(row => [...row].sort((a, b) => (b ? b.score : 0) - (a ? a.score : 0)))
        .sort((a, b) => b.reduce((ac, it) => ac + (it ? it.score : 0), 0) - a.reduce((ac, it) => ac + (it ? it.score : 0), 0));
      for (let r = 0; r < unlockedRows; r++) rowsData[r].normalSlots = sortedGrids[r];
    }

    let totalMult = 1, normalMultTotal = 1, specialMultTotal = 1;
    rowsData.forEach(rowObj => {
      rowObj.normalSum = rowObj.normalSlots.reduce((acc, it) => acc + (it ? it.score : 0), 0);
      rowObj.specialScore = rowObj.specialSlot ? rowObj.specialSlot.score : 0;
      rowObj.normalPct = rowObj.unlocked ? getUnionNormalSynergyPct(rowObj.normalSum) : 0;
      rowObj.specialPct = rowObj.unlocked ? getUnionSpecialSynergyPct(rowObj.rowNum, rowObj.specialScore) : 0;
      const nM = 1 + (rowObj.normalPct / 100);
      const sM = 1 + (rowObj.specialPct / 100);
      rowObj.rowMult = nM * sM;
      if (rowObj.unlocked) { normalMultTotal *= nM; specialMultTotal *= sM; totalMult *= rowObj.rowMult; }
    });
    return { unlockedRows, rowsData, totalMult, normalMultTotal, specialMultTotal };
  }

  function calculateAndRenderUnionBoard() {
    const skillRes = computeOptimalUnionForType('skill');
    const heroRes = computeOptimalUnionForType('hero');
    const activeRes = currentUnionType === 'skill' ? skillRes : heroRes;
    const unlockStages = currentUnionType === 'skill' ? UNION_SKILL_UNLOCK_STAGES : UNION_HERO_UNLOCK_STAGES;

    const boardTitleEl = document.getElementById('union_board_title');
    if (boardTitleEl) boardTitleEl.innerText = `[${currentUnionType === 'skill' ? '스킬' : '영웅'} 유니온 · ${activeRes.unlockedRows}/5줄 해금]`;

    const rowsContainer = document.getElementById('union_ingame_rows_container');
    // ★ 유니온 추천 변경 감지 (스킬 + 영웅 두 탭 모두 동시에 스냅샷 생성 ➔ 탭을 넘겨도 누적 비교 완벽 동작!)
    const buildUnionSnap = res => {
      const snap = {};
      res.rowsData.forEach(row => {
        row.normalSlots.forEach((u, ci) => {
          snap[`r${row.rowNum}_n${ci}`] = (row.unlocked && u) ? { uid: u.uid, name: ssGetCleanUnitName(u.name), label: `${row.rowNum}줄 일반${ci+1}` } : null;
        });
        snap[`r${row.rowNum}_sp`] = (row.unlocked && row.specialSlot) ? { uid: row.specialSlot.uid, name: ssGetCleanUnitName(row.specialSlot.name), label: `${row.rowNum}줄 특수` } : null;
      });
      return snap;
    };
    const bothSnaps = { skill: buildUnionSnap(skillRes), hero: buildUnionSnap(heroRes) };

    ['skill', 'hero'].forEach(tp => {
      if (!isRestoringState && HELPER_DIFF_STATE.union.prev[tp]) {
        const prevMap = HELPER_DIFF_STATE.union.prev[tp], curMap = bothSnaps[tp], nextDiffs = {};
        Object.keys(curMap).forEach(k => {
          const o = prevMap[k], n = curMap[k];
          if ((o?.uid || '') !== (n?.uid || '')) {
            nextDiffs[k] = { slotLabel: (n?.label || o?.label || k), oldName: o ? o.name : '', newName: n ? n.name : '해제' };
          }
        });
        HELPER_DIFF_STATE.union.diffs[tp] = nextDiffs;
      } else if (!HELPER_BENCHMARK.union.active) {
        HELPER_DIFF_STATE.union.prev[tp] = bothSnaps[tp];
      }
    });

    const unionGrandLog10 = Math.log10(Math.max(1e-9, skillRes.totalMult)) + Math.log10(Math.max(1e-9, heroRes.totalMult));
    persistPinnedLayout('union', bothSnaps);
    renderHelperBenchmarkBar('union', 'union_diff_summary_bar', unionGrandLog10, bothSnaps);
    const curUDiffs = HELPER_DIFF_STATE.union.diffs[currentUnionType] || {};
    renderHelperDiffBanner('union_diff_summary_bar', 'union', curUDiffs);
    
    if (rowsContainer) {
      rowsContainer.innerHTML = activeRes.rowsData.map((row, idx) => `
        <div class="union-row-box">
          <div class="union-row-num">${row.rowNum}</div>
          <div class="union-slots-group">${row.normalSlots.map((u, ci) => renderUnionSlotCell(u, false, curUDiffs[`r${row.rowNum}_n${ci}`])).join('')}<div class="union-divider"></div>${renderUnionSlotCell(row.specialSlot, true, curUDiffs[`r${row.rowNum}_sp`])}</div>
 ${!row.unlocked ? `<div class="union-row-lock-overlay"><div style="font-size:20px;"></div><div>스테이지 ${unlockStages[idx]} 달성 시 해금</div></div>`: ''}
        </div>`).join('');
    }

    const fmtMult = m => m >= 10000 ? `약 ${formatKoreanNumber(Math.round(m))}배` : (m < 1 ? `${m.toFixed(3)}배` : `${m.toLocaleString(undefined, { maximumFractionDigits: 2 })}배`);

    const rightPanel = document.getElementById('union_right_synergy_panel');
    if (rightPanel) {
      rightPanel.innerHTML = `
        <div>
 <div style="font-size:11.5px; font-weight:900; color:#93c5fd; margin-bottom:5px; text-align:center; background:#172554; padding:4px; border-radius:6px;">일반 유니온 시너지 (총 ${fmtMult(activeRes.normalMultTotal || 1)})</div>
          <div class="union-syn-grid-2">${activeRes.rowsData.map(r => `<div class="union-syn-box" style="opacity:${r.unlocked?1:0.4};"><div style="font-size:10px; color:#93c5fd; font-weight:800;">${r.rowNum}번 일반 공격력</div><div style="font-size:15px; font-weight:900; color:#38bdf8; margin:2px 0;">${r.normalPct.toLocaleString()}% <span style="font-size:10.5px; color:#bae6fd;">(×${(1 + r.normalPct / 100).toFixed(r.normalPct % 10 === 0 ? 2 : 3)})</span></div><div style="font-size:10px; color:#94a3b8;">(합산 <strong style="color:#cbd5e1;">${r.normalSum}점</strong>)</div></div>`).join('')}</div>
        </div>
        <div style="margin-top:6px;">
 <div style="font-size:11.5px; font-weight:900; color:#f0abfc; margin-bottom:5px; text-align:center; background:#3b0764; padding:4px; border-radius:6px;">특수 유니온 시너지 (총 ${fmtMult(activeRes.specialMultTotal || 1)})</div>
          <div class="union-syn-grid-2">${activeRes.rowsData.map(r => `<div class="union-syn-box special-syn" style="opacity:${r.unlocked?1:0.4};"><div style="font-size:10px; color:#f0abfc; font-weight:800;">${r.rowNum}번 특수 공격력</div><div style="font-size:15px; font-weight:900; color:#fde047; margin:2px 0;">${r.specialPct.toLocaleString()}% <span style="font-size:10.5px; color:#fef08a;">(×${(1 + r.specialPct / 100).toFixed(2)})</span></div><div style="font-size:10px; color:#cbd5e1;">(단독 <strong style="color:#f8fafc;">${r.specialScore}점</strong>)</div></div>`).join('')}</div>
        </div>`;
    }

    document.getElementById('union_current_tab_mult').innerHTML = `${fmtMult(activeRes.totalMult)} <small style="font-size:11.5px; color:#cbd5e1; font-weight:700;">(일반 ${fmtMult(activeRes.normalMultTotal || 1)} × 특수 ${fmtMult(activeRes.specialMultTotal || 1)})</small>`;
    document.getElementById('u_sum_skill_mult').innerText = fmtMult(skillRes.totalMult);
    document.getElementById('u_sum_hero_mult').innerText = fmtMult(heroRes.totalMult);
    document.getElementById('u_sum_grand_mult').innerText = fmtMult(skillRes.totalMult * heroRes.totalMult);
  }

  function openUnionGuideModal() {
 document.getElementById('help_modal_title').innerText = '유니온 점수표 & 시너지 구간 기준표';
    document.getElementById('help_modal_body').innerHTML = `<div style="font-size:13px; line-height:1.6; color:#e2e8f0;">
      <p style="margin-bottom:8px;">• <strong>단일 최대 점수:</strong> <span style="color:#fda4af; font-weight:800;">신화 500점</span> (Lv.180 150 + 10돌 150 + 3각 200) / <span style="color:#fde047; font-weight:800;">전설 250점</span> (75+75+100) / <span style="color:#c084fc; font-weight:800;">특급 200점</span> (60+60+80)</p>
      <p style="margin-bottom:8px;">• <strong>일반 슬롯 (회색 4칸 합산, 1~5줄 동일):</strong><br><code>100점(20%)</code> · <code>250점(40%)</code> · <code>400점(60%)</code> · <code>550점(84%)</code> · <code>700점(117.6%)</code> · <code>900점(164.6%)</code> · <code>1,200점(230.4%)</code> · <code>1,500점(299.5%)</code> · <code>1,750점(389.4%)</code> · <code>2,000점(500%)</code></p>
      <p>• <strong>특수 슬롯 (보라 1칸 단독, 1줄 대비 5줄 5배 효율):</strong><br>500점 만점 기준 <code>1줄(300%)</code> · <code>2줄(600%)</code> · <code>3줄(900%)</code> · <code>4줄(1,200%)</code> · <code>5줄(1,500%)</code></p>
    </div>`;
    document.getElementById('help_modal_overlay').style.display = 'flex';
  }

  function renderUnionAll() {
    document.getElementById('u_tab_btn_skill')?.classList.toggle('active', currentUnionType === 'skill');
    document.getElementById('u_tab_btn_hero')?.classList.toggle('active', currentUnionType === 'hero');
    renderUnionStageButtons();
    renderUnionRosterAccordions();
    calculateAndRenderUnionBoard();
  }
