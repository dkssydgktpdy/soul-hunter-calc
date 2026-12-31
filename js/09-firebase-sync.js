// ==================== 09. Firebase 인증 · 유휴 자동저장 · 보안/밴/금지어 · 관리자 센터 · 게시판 (v.16.0.2 통합 완성본) ====================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth, onAuthStateChanged, GoogleAuthProvider,
  signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, deleteUser, sendEmailVerification, sendPasswordResetEmail,
  EmailAuthProvider, reauthenticateWithCredential, reauthenticateWithPopup
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc,
  collection, addDoc, getDocs, query, where, orderBy, limit,
  startAfter, increment, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDB19CQwxr1F4TQRrwaGIHFonZLmhnIMIU",
  authDomain: "soulhuntertool.firebaseapp.com",
  projectId: "soulhuntertool",
  storageBucket: "soulhuntertool.firebasestorage.app",
  messagingSenderId: "719237224884",
  appId: "1:719237224884:web:0abfe4a160e952e7557ae1",
  measurementId: "G-KPK9709GCX"
};

const CLOUD_IDLE_DELAY_MS = 12000;
const POST_COOLDOWN_MS = 30000;
const COMMENT_COOLDOWN_MS = 5000;
const PAGE_SIZE = 15;
const GITHUB_BANNER_REPO = "dkssydgktpdy/soul-hunter-calc";
const GITHUB_BANNER_DIR  = "images/guild_banners";

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
auth.languageCode = "ko";
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

const FB_SVG = {
  user: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.3-3.6 4.2-5.5 7.5-5.5s6.2 1.9 7.5 5.5"/></svg>`,
  logout: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M12 2.5L4.5 5.8v5.8c0 4.9 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5 7.5-9.9V5.8L12 2.5z"/></svg>`,
  superBadge: `<svg class="shk-role-ico" viewBox="0 0 24 24" fill="none"><path d="M12 2.2L4.2 5.6v5.7c0 4.8 3.2 8.8 7.8 10.2 4.6-1.4 7.8-5.4 7.8-10.2V5.6L12 2.2z" fill="rgba(245,158,11,0.28)" stroke="#fde047" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 14.8l-.8-5.2 3.1 2.2L12 8l2.2 3.8 3.1-2.2-.8 5.2H7.5z" fill="#fde047" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/></svg>`,
  subBadge: `<svg class="shk-role-ico" viewBox="0 0 24 24" fill="none"><path d="M12 2.2L4.2 5.6v5.7c0 4.8 3.2 8.8 7.8 10.2 4.6-1.4 7.8-5.4 7.8-10.2V5.6L12 2.2z" fill="rgba(56,189,248,0.26)" stroke="#7dd3fc" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.4 12.1l2.4 2.5 4.9-5.1" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  google: `<svg width="16" height="16" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/></svg>`,
  pin: `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3l5 5-4 4 1 6-3-3-6 6-1-1 6-6-3-3 6 1 4-4-5-5z"/></svg>`
};

window.getShkRoleBadgeHtml = function(role, compact = false) {
  if (role === "superadmin") {
    return `<span class="shk-role-badge is-super${compact ? ' is-compact' : ''}">${FB_SVG.superBadge}<span>${compact ? '총괄' : '총괄 관리자'}</span></span>`;
  }
  if (role === "subadmin") {
    return `<span class="shk-role-badge is-sub${compact ? ' is-compact' : ''}">${FB_SVG.subBadge}<span>${compact ? '부관리자' : '공식 부관리자'}</span></span>`;
  }
  return "";
};

window.getShkGuildTagHtml = function(guild) {
  const g = String(guild || "").trim();
  if (!g) return "";
  const isNone = (g === "없음" || g === "무소속");
  return `<span class="shk-guild-tag${isNone ? ' is-none' : ''}">[${esc(g)}]</span>`;
};

const state = {
  user: null, uid: "", nickname: "", guild: "", nickSet: false, nickChangeCount: 0, role: "user",
  syncStatus: "idle", lastSyncedCode: "", lastSyncedAt: "", cloudMeta: null, dirty: false, idleTimer: null,
  pendingConflictData: null, authMode: "login", modalLocked: false, unverifiedUser: null,

  // 보안 · 밴 · IP · 금지어 상태
  clientIpHash: "",
  ipBanned: false,
  ipBanReason: "",
  uidBannedSession: false,
  uidBanReason: "",
  customBannedWords: [],
  spamStrikes: 0,
  lastStrikeResetTs: 0,
  recentPostTimes: [],
  recentCommentTimes: [],
  lastPostTs: 0,
  lastCommentTs: 0,

  // 관리자 센터 상태
  adminTab: "chat",
  adminChatUnsub: null, adminMessages: [], adminUnread: 0, adminChatInitialized: false,
  adminAlertUnsub: null, adminAlerts: [],
  adminRolesList: [],

  // 유저 댓글 알람 & 조회수 세션 캐시
  notifUnsub: null, notifications: [], notifUnread: 0, notifOpen: false,
  viewedPosts: new Set(),

  // 커뮤니티 게시판 상태 (상단 슬림 길드 배너 + 하단 길드 구인·구직 / 자유·질문(기본) / 유저 공략 3탭)
  commTab: "free", commLoaded: { recruit: false, free: false, guide: false, guild: false },
  commInFlight: { recruit: null, free: null, guide: null, guild: null },
  commBooted: false, commBootPromise: null,
  posts: { recruit: [], free: [], guide: [] }, lastDoc: { recruit: null, free: null, guide: null }, hasMore: { recruit: false, free: false, guide: false },
  openPost: null, replyTarget: null, banners: [], editingBannerId: null,
  bannerSlideIdx: 0, bannerViewMode: "carousel", bannerAutoPlay: true, bannerHoverPaused: false, bannerTimer: null, bannerAdminOpen: false
};

let _resolveAuthInit = null;
let _authInitResolved = false;
const authInitPromise = new Promise(resolve => {
  _resolveAuthInit = () => {
    if (_authInitResolved) return;
    _authInitResolved = true;
    resolve();
  };
});
setTimeout(() => { if (_resolveAuthInit) _resolveAuthInit(); }, 2000);

window.shkAuthState = {
  get user() { return state.user; },
  get uid() { return state.uid; },
  get nickname() { return state.nickname; },
  get guild() { return state.guild; },
  get role() { return state.role; },
  get isSuperAdmin() { return state.role === "superadmin"; },
  get isAdmin() { return state.role === "superadmin" || state.role === "subadmin"; },
  get clientIpHash() { return state.clientIpHash; },
  app, db, auth
};

function isEmailVerifiedNow() {
  if (!state.user) return false;
  if (isAdminNow()) return true;
  if (state.user.emailVerified) return true;
  return (state.user.providerData || []).some(p => p.providerId === "google.com");
}
window.shkIsEmailVerified = isEmailVerifiedNow;

function esc(s) { return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m])); }
function escJs(s) { return esc(String(s || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\r?\n/g, " ")); }
function isInAppBrowser() { return /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line/i.test(navigator.userAgent || ""); }
function fmtClock(ts) { const d = ts ? new Date(ts) : new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; }
function fmtDateShort(ts) {
  if (!ts) return "";
  const d = new Date(ts), n = new Date();
  if (d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate()) return fmtClock(ts);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
function fmtDateFull(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")} ${fmtClock(ts)}`;
}
function toast(title, sub = "") { if (typeof window.showGlobalCopyToast === "function") window.showGlobalCopyToast(title, sub); }
function isAdminNow() { return state.role === "superadmin" || state.role === "subadmin"; }
function isSafeUrl(u) { return /^https?:\/\//i.test(String(u || "").trim()); }

async function sha256Hex(str) {
  const buf = new TextEncoder().encode(String(str || ""));
  const hashBuf = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

// ==================== A. 욕설 · 외설 실시간 감지 필터 (게시판 · 닉네임 · 채팅 공용) ====================
const BASE_FORBIDDEN_WORDS = [
  "씨발", "시발", "씨팔", "시팔", "씨빨", "시빨", "씹새", "씹할", "씹년", "씹놈", "ㅅㅂ", "ㅆㅂ", "ㅅㅃ",
  "개새끼", "개색기", "개쉐끼", "개세끼", "ㄱㅅㄲ", "병신", "븅신", "빙신", "ㅂㅅ",
  "느금마", "느금", "ㄴㄱㅁ", "니애미", "니엄마", "니애비", "애미뒤", "애비뒤", "엠창", "애미없", "애비없",
  "미친새끼", "미친년", "미친놈", "걸레년", "창녀", "창남", "썅년", "썅놈", "호로새끼", "호로자식",
  "지랄", "ㅈㄹ", "존나", "졸라", "ㅈㄴ", "좆같", "좆까", "좆밥", "ㅈ같", "엿먹어", "뒤져라", "죽어라",
  "섹스", "쎅스", "야동", "포르노", "자위", "딸딸이", "보빨", "오랄", "펠라", "강간", "성폭행", "근친",
  "보지빨", "자지빨", "유두", "클리토리스", "정액", "사정하", "av배우", "노출사진",
  "fuck", "fucking", "motherfucker", "bitch", "asshole", "porn", "hentai", "blowjob"
];
const CONTEXT_SENSITIVE_WORDS = ["보지", "자지", "꼬추", "부랄", "불알", "유방", "섹파"];
const BENIGN_WHITELIST_RE = /시발점|보지마|보지말|보지도|보지는|보지만|보지않|보지못|알아보지|물어보지|해보지|가보지|와보지|써보지|찾아보지|자지마|자지말|자지도|자지는|혼자지|남자지|여자지|부자지/g;

function normalizeForFilter(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(BENIGN_WHITELIST_RE, " ")
    .replace(/[\s0-9`~!@#$%^&*()_\-+=\[\]{}|\\;:'",.<>/?·…★☆♡♥]/g, "");
}

window.shkCheckForbiddenWord = function(text) {
  if (!text) return null;
  const norm = normalizeForFilter(text);
  const allStrict = [...BASE_FORBIDDEN_WORDS, ...(state.customBannedWords || [])];
  for (const w of allStrict) {
    const cleanW = String(w || "").trim().toLowerCase().replace(/\s+/g, "");
    if (cleanW && norm.includes(cleanW)) return w;
  }
  const lowerClean = String(text || "").toLowerCase().replace(BENIGN_WHITELIST_RE, " ");
  for (const w of CONTEXT_SENSITIVE_WORDS) {
    if (lowerClean.includes(w)) return w;
  }
  return null;
};

window.shkOnTextGuardInput = function(el) {
  if (!el || isAdminNow()) return;
  const hit = window.shkCheckForbiddenWord(el.value);
  if (hit) {
    el.classList.add("fb-input-bad");
    if (el.dataset.lastBadWord !== hit) {
      el.dataset.lastBadWord = hit;
      alert("금지된 단어가 감지되었습니다.\n욕설 및 외설적인 표현은 사용할 수 없습니다.");
      window.shkReportSpamStrike("금지어 입력 시도", "입력란에서 금지어 감지", "filter");
    }
  } else {
    el.classList.remove("fb-input-bad");
    el.dataset.lastBadWord = "";
  }
};

async function loadCustomForbiddenWords() {
  try {
    const snap = await getDoc(doc(db, "config", "moderation"));
    if (snap.exists() && Array.isArray(snap.data().extraWords)) {
      state.customBannedWords = snap.data().extraWords;
    }
  } catch (e) {}
}

// ==================== B. IP 해시 조회 · IP 밴 체크 · IP당 2계정 제한 ====================
let _ipHashPromise = null;
async function getClientIpHash() {
  if (state.clientIpHash) return state.clientIpHash;
  if (_ipHashPromise) return _ipHashPromise;
  _ipHashPromise = (async () => {
    const endpoints = [
      "https://api.ipify.org?format=json",
      "https://api64.ipify.org?format=json",
      "https://api.seeip.org/jsonip"
    ];
    for (const url of endpoints) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 3500);
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(t);
        const json = await res.json();
        if (json && json.ip) {
          state.clientIpHash = await sha256Hex(`shk_ip_v1:${String(json.ip).trim()}`);
          return state.clientIpHash;
        }
      } catch (e) {}
    }
    return "";
  })();
  const res = await _ipHashPromise;
  _ipHashPromise = null;
  return res;
}

async function checkClientIpBan() {
  const ipHash = await getClientIpHash();
  if (!ipHash) return false;
  try {
    const snap = await getDoc(doc(db, "ip_bans", ipHash));
    if (snap.exists()) {
      state.ipBanned = true;
      state.ipBanReason = snap.data().reason || "운영 정책 위반 (IP 차단)";
      return true;
    }
  } catch (e) {}
  state.ipBanned = false;
  state.ipBanReason = "";
  return false;
}

window.shkIsCommunityBlocked = function() {
  if (isAdminNow()) return false;
  return Boolean(state.ipBanned || state.uidBannedSession);
};

function showBannedKickModal(title, reason) {
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  ov.innerHTML = `
    <div class="fb-modal-card" style="border-color:#f43f5e;">
      <div class="fb-modal-head">
        <span class="fb-modal-title" style="color:#fda4af;">${esc(title)}</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc" style="margin-bottom:10px;">
        관리자에 의해 커뮤니티(로그인·게시판·채팅) 이용이 정지되었습니다.<br>
        <strong>시뮬레이터 · 도우미 · 공략 · 계산기 기능은 정상적으로 이용하실 수 있습니다.</strong>
      </div>
      <div class="fb-profile-summary" style="border-color:rgba(244,63,94,0.45);">
        <div style="font-size:12px; font-weight:800; color:#fda4af;">사유: ${esc(reason || "운영 정책 위반")}</div>
      </div>
      <button type="button" class="fb-primary-btn" onclick="closeFbModal()">확인</button>
    </div>`;
  ov.classList.add("show");
}

async function verifyAndRegisterIpAccountLimit(user, isNewAccountFlow) {
  if (isAdminNow()) return true;
  const ipHash = await getClientIpHash();
  if (!ipHash) return true;

  setDoc(doc(db, "user_meta", user.uid), {
    lastIpHash: ipHash,
    nickname: state.nickname || user.displayName || "사용자",
    updatedAt: Date.now()
  }).catch(() => {});

  try {
    const regRef = doc(db, "ip_registry", ipHash);
    const regSnap = await getDoc(regRef);
    const curUids = regSnap.exists() && Array.isArray(regSnap.data().uids) ? regSnap.data().uids : [];
    if (curUids.includes(user.uid)) return true;

    if (curUids.length >= 2) {
      if (isNewAccountFlow || !state.nickSet) return false;
      return true;
    }
    await setDoc(regRef, { uids: [...curUids, user.uid], updatedAt: Date.now() });
    return true;
  } catch (e) {
    return true;
  }
}

// ==================== C. 도배 · 중복 글 감지 & 관리자 실시간 알람 ====================
const DUP_CACHE_KEY = "shk_recent_post_hashes_v1";

function loadRecentPostHashes() {
  try {
    const arr = JSON.parse(localStorage.getItem(DUP_CACHE_KEY) || "[]");
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    return Array.isArray(arr) ? arr.filter(x => x && x.ts > cutoff) : [];
  } catch (e) { return []; }
}

function saveRecentPostHash(hash) {
  const arr = loadRecentPostHashes();
  arr.push({ h: hash, ts: Date.now() });
  try { localStorage.setItem(DUP_CACHE_KEY, JSON.stringify(arr.slice(-30))); } catch (e) {}
}

window.shkReportSpamStrike = async function(reason, detail = "", source = "board") {
  if (isAdminNow() || !state.user) return;
  const now = Date.now();
  if (now - state.lastStrikeResetTs > 10 * 60 * 1000) {
    state.spamStrikes = 0;
    state.lastStrikeResetTs = now;
  }
  state.spamStrikes += 1;

  if (state.spamStrikes >= 3) {
    state.spamStrikes = 0;
    try {
      await addDoc(collection(db, "admin_alerts"), {
        uid: state.uid,
        nickname: state.nickname || "사용자",
        reason: String(reason || "도배/규정위반 의심").slice(0, 80),
        detail: String(detail || "").slice(0, 160),
        source,
        resolved: false,
        clientTs: now,
        createdAt: serverTimestamp()
      });
    } catch (e) {}
  }
};

// ==================== D. 타 화면 전환 시 게시판 컨테이너 자동 숨김 훅 ====================
function hideCommunityContainer() {
  const el = document.getElementById("mode_community_container");
  if (el) el.style.display = "none";
}
[
  "openNewbieCalculator", "openRuneHelperView", "openCategoryGuideDirect",
  "openTraitHelperFromHub", "openStageDiagView", "openEncyclopediaArticle", "openEncyclopediaHub"
].forEach(fnName => {
  if (typeof window[fnName] === "function") {
    const orig = window[fnName];
    window[fnName] = function(...args) { hideCommunityContainer(); return orig.apply(this, args); };
  }
});

// ==================== 1. 로그인 바 렌더링 ====================
function renderAuthCornerBar() {
  const bar = document.getElementById("fb_auth_corner_bar");
  if (!bar) return;

  if (!state.user) {
    bar.innerHTML = `
      <button type="button" class="fb-corner-login-btn" onclick="openFbAuthModal()">
        ${FB_SVG.user}<span>로그인</span>
      </button>`;
    return;
  }

  const dotCls = state.syncStatus === "synced" ? "is-ok"
    : (state.syncStatus === "pending" || state.syncStatus === "saving" ? "is-wait"
    : (state.syncStatus === "error" ? "is-err" : "is-ok"));
  const syncTitle = state.syncStatus === "pending" ? "변경 대기 중 (조작 멈추면 자동 저장)"
    : (state.syncStatus === "saving" ? "클라우드 저장 중..."
    : (state.syncStatus === "error" ? "클라우드 저장 실패"
    : (state.lastSyncedAt ? `클라우드 동기화됨 (${state.lastSyncedAt})` : "클라우드 동기화됨")));

  const totalAdminBadge = state.adminUnread + state.adminAlerts.length;
  const badgeHtml = totalAdminBadge > 0
    ? `<span class="fb-mini-unread">${totalAdminBadge > 99 ? '99+' : totalAdminBadge}</span>` : "";

  bar.innerHTML = `
    <div class="fb-corner-pill-group">
      <button type="button" class="fb-corner-profile-btn" onclick="openFbProfileModal()" title="${esc(syncTitle)}">
        <span class="fb-sync-dot ${dotCls}"></span>
        ${window.getShkRoleBadgeHtml(state.role, true)}
        <span class="fb-corner-nick">${esc(state.nickname || "닉네임 미설정")}</span>
        ${window.getShkGuildTagHtml(state.guild)}
      </button>
      ${isAdminNow() ? `
        <button type="button" class="fb-corner-admin-btn" onclick="openFbAdminModal()" title="관리자 전용 센터 · 알람 · 비밀 채팅">
          ${FB_SVG.shield}<span>관리자</span>${badgeHtml}
        </button>` : ""}
      <button type="button" class="fb-corner-logout-btn" onclick="handleFbLogout()" title="로그아웃">${FB_SVG.logout}</button>
    </div>`;
}

// ==================== 2. 유휴 대기(12초) 클라우드 자동 저장 & 기기별 동기화 시각 추적 ====================
function getCloudSyncMeta(uid) {
  try {
    const raw = localStorage.getItem(`shk_cloud_sync_meta_${uid}`);
    const parsed = raw ? JSON.parse(raw) : null;
    return {
      syncedAt: Number(parsed?.syncedAt || 0),
      localDirty: Boolean(parsed?.localDirty)
    };
  } catch (e) {
    return { syncedAt: 0, localDirty: false };
  }
}

function setCloudSyncMeta(uid, patch) {
  if (!uid) return;
  const next = { ...getCloudSyncMeta(uid), ...patch };
  try { localStorage.setItem(`shk_cloud_sync_meta_${uid}`, JSON.stringify(next)); } catch (e) {}
}

function waitForAppBootReady() {
  if (document.readyState === "complete") return new Promise(r => setTimeout(r, 150));
  return new Promise((resolve) => {
    let done = false;
    const finish = () => { if (!done) { done = true; setTimeout(resolve, 150); } };
    window.addEventListener("load", finish, { once: true });
    setTimeout(finish, 2000);
  });
}

window.shkNotifyCloudDirty = function(isManual = false) {
  if (!state.user || window._shkCloudSuppressDirty) return;
  state.dirty = true;
  state.syncStatus = "pending";
  setCloudSyncMeta(state.uid, { localDirty: true });
  renderAuthCornerBar();
  if (state.idleTimer) clearTimeout(state.idleTimer);
  if (isManual) { flushCloudSave(true); return; }
  state.idleTimer = setTimeout(() => { state.idleTimer = null; flushCloudSave(false); }, CLOUD_IDLE_DELAY_MS);
};

async function flushCloudSave(isManual = false) {
  if (!state.user) return;
  if (!isManual && (state.pendingConflictData || !state.dirty || window._shkCloudSuppressDirty)) return;
  if (typeof window.shkExportAllSlotsCode !== "function") {
    if (isManual) toast("저장 함수 연결 오류", "01-core-storage.js의 shkExportAllSlotsCode를 확인해 주세요.");
    return;
  }

  if (typeof window.saveUserSettings === "function") {
    const prevSup = window._shkCloudSuppressDirty;
    window._shkCloudSuppressDirty = true;
    try { window.saveUserSettings(false); } catch (e) {}
    window._shkCloudSuppressDirty = prevSup;
  }

  const code = window.shkExportAllSlotsCode();
  if (!code) {
    if (isManual) toast("저장할 스펙 없음", "내보낼 슬롯 데이터가 비어 있습니다.");
    return;
  }
  if (!isManual && code === state.lastSyncedCode) {
    state.dirty = false;
    state.syncStatus = "synced";
    setCloudSyncMeta(state.uid, { localDirty: false });
    renderAuthCornerBar();
    return;
  }

  state.syncStatus = "saving";
  renderAuthCornerBar();
  try {
    const nowTs = Date.now();
    const slotNames = (window.shkSlotMeta && window.shkSlotMeta.names) ? { ...window.shkSlotMeta.names } : { 1: "본계정", 2: "부계정", 3: "3계정" };
    await setDoc(doc(db, "users", state.uid), { code, slotNames, updatedAt: nowTs, ver: "16.1" });
    state.lastSyncedCode = code;
    state.lastSyncedAt = fmtClock(nowTs);
    state.cloudMeta = { updatedAt: nowTs, slotNames, sizeKb: (code.length / 1024).toFixed(1) };
    state.pendingConflictData = null;
    state.dirty = false;
    state.syncStatus = "synced";
    setCloudSyncMeta(state.uid, { syncedAt: nowTs, localDirty: false });
    renderAuthCornerBar();
    if (document.getElementById("fb_profile_cloud_info")) openFbProfileModal();
    if (isManual) toast("클라우드 저장 완료", `저장 시각: ${fmtDateFull(nowTs)} (${state.cloudMeta.sizeKb}KB)`);
  } catch (err) {
    console.error("[Cloud Save Error]", err);
    state.syncStatus = "error";
    renderAuthCornerBar();
    if (isManual) toast("클라우드 저장 실패", `오류: ${err?.code || err?.message || "규칙/용량 확인"}`);
  }
}

window.forceFbCloudSaveNow = function() {
  state.dirty = true;
  if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
  flushCloudSave(true);
};

window.forceFbCloudLoadNow = async function() {
  if (!state.user) { openFbAuthModal(); return; }
  try {
    const snap = await getDoc(doc(db, "users", state.uid));
    if (!snap.exists() || !snap.data().code) {
      toast("클라우드 백업 없음", "이 계정에 저장된 스펙 데이터가 아직 없습니다. PC에서 먼저 [지금 클라우드 저장]을 눌러주세요.");
      return;
    }
    const cd = snap.data();
    const timeStr = cd.updatedAt ? fmtDateFull(cd.updatedAt) : "시각 기록 없음";
    const sizeKb = (cd.code.length / 1024).toFixed(1);
    if (!confirm(`클라우드에 저장된 데이터를 불러오시겠습니까?\n\n• 저장 시각: ${timeStr} (${sizeKb}KB)\n• 현재 기기의 1~3번 슬롯을 덮어쓰고 화면을 새로고침합니다.`)) return;

    state.cloudMeta = { updatedAt: cd.updatedAt || 0, slotNames: cd.slotNames || null, sizeKb };
    state.pendingConflictData = null;
    closeFbModal(true);
    applyCloudCodeSilently(cd.code, true, cd.updatedAt || Date.now());
  } catch (err) {
    console.error("[Cloud Load Error]", err);
    toast("클라우드 불러오기 실패", `오류: ${err?.code || err?.message || "네트워크 확인"}`);
  }
};

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && state.user && state.dirty) {
    if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
    flushCloudSave(false);
  }
});
window.addEventListener("pagehide", () => {
  if (state.user && state.dirty) {
    if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
    flushCloudSave(false);
  }
});

// ==================== 3. 로그인 후 권한 · 밴 검사 · 프로필 · 동기화 ====================
async function loadProfileAndRole(user) {
  let role = "user";
  try {
    const rSnap = await getDoc(doc(db, "roles", user.uid));
    if (rSnap.exists() && (rSnap.data().role === "superadmin" || rSnap.data().role === "subadmin")) {
      role = rSnap.data().role;
    } else if (!localStorage.getItem(`shk_sa_probe_${user.uid}`)) {
      localStorage.setItem(`shk_sa_probe_${user.uid}`, "1");
      try {
        await setDoc(doc(db, "roles", user.uid), { role: "superadmin", autoInit: true, updatedAt: Date.now() });
        role = "superadmin";
      } catch (e) {}
    }
  } catch (e) {}
  state.role = role;

  try {
    const pSnap = await getDoc(doc(db, "profiles", user.uid));
    if (pSnap.exists()) {
      const pd = pSnap.data();
      state.nickname = pd.nickname || "";
      state.guild = pd.guild || "";
      state.nickSet = Boolean(pd.nickSet);
      state.nickChangeCount = Number(pd.nickChangeCount || 0);
    } else {
      state.nickname = ""; state.guild = ""; state.nickSet = false; state.nickChangeCount = 0;
    }
  } catch (e) {
    state.nickname = ""; state.guild = ""; state.nickSet = false; state.nickChangeCount = 0;
  }
  renderAuthCornerBar();
  return state.nickSet;
}

async function syncCloudSpecOnLogin(uid, deferConflictModal = false) {
  try {
    await waitForAppBootReady();
    if (!state.user || state.uid !== uid) return;

    const snap = await getDoc(doc(db, "users", uid));
    const localCode = (typeof window.shkExportAllSlotsCode === "function") ? window.shkExportAllSlotsCode() : "";
    const hasLocal = (typeof window.shkHasMeaningfulLocalData === "function") ? window.shkHasMeaningfulLocalData() : false;
    const syncMeta = getCloudSyncMeta(uid);

    if (snap.exists() && snap.data().code) {
      const cloudData = snap.data();
      const cloudTs = Number(cloudData.updatedAt || 0);
      state.cloudMeta = {
        updatedAt: cloudTs,
        slotNames: cloudData.slotNames || null,
        sizeKb: (cloudData.code.length / 1024).toFixed(1)
      };
      state.lastSyncedCode = cloudData.code;
      state.lastSyncedAt = cloudTs ? fmtClock(cloudTs) : "";

      let justLoadedTs = "";
      try { justLoadedTs = sessionStorage.getItem("shk_just_loaded_cloud_ts") || ""; } catch (e) {}
      if (justLoadedTs && String(cloudTs) === justLoadedTs) {
        try { sessionStorage.removeItem("shk_just_loaded_cloud_ts"); } catch (e) {}
        setCloudSyncMeta(uid, { syncedAt: cloudTs, localDirty: false });
        state.pendingConflictData = null;
        state.dirty = false;
        state.syncStatus = "synced";
        renderAuthCornerBar();
        toast("클라우드 스펙 동기화 완료", `저장 시각: ${cloudTs ? fmtDateFull(cloudTs) : "최신 백업"}`);
        return;
      }

      if (syncMeta.syncedAt > 0 && syncMeta.syncedAt === cloudTs && !syncMeta.localDirty) {
        state.pendingConflictData = null;
        state.dirty = false;
        state.syncStatus = "synced";
        renderAuthCornerBar();
        return;
      }

      if (cloudData.code === localCode) {
        setCloudSyncMeta(uid, { syncedAt: cloudTs, localDirty: false });
        state.pendingConflictData = null;
        state.dirty = false;
        state.syncStatus = "synced";
        renderAuthCornerBar();
        return;
      }

      if (!hasLocal || (syncMeta.syncedAt > 0 && cloudTs > syncMeta.syncedAt && !syncMeta.localDirty)) {
        applyCloudCodeSilently(cloudData.code, true, cloudTs);
        return;
      }

      if (syncMeta.syncedAt > 0 && syncMeta.syncedAt === cloudTs && syncMeta.localDirty) {
        state.dirty = true;
        await flushCloudSave(false);
        return;
      }

      state.pendingConflictData = cloudData;
      state.syncStatus = "pending";
      renderAuthCornerBar();
      if (!deferConflictModal) openFbConflictModal(cloudTs, cloudData.slotNames);
    } else {
      state.cloudMeta = null;
      if (hasLocal && localCode) {
        state.dirty = true;
        await flushCloudSave(false);
        toast("클라우드 첫 백업 완료", "현재 기기의 세팅이 계정에 안전하게 저장되었습니다.");
      } else {
        state.syncStatus = "synced";
        renderAuthCornerBar();
      }
    }
  } catch (err) {
    console.error("[Cloud Sync On Login Error]", err);
    state.syncStatus = "error";
    renderAuthCornerBar();
  }
}

function applyCloudCodeSilently(cloudCode, doReload = true, cloudUpdatedAt = 0) {
  if (typeof window.shkImportAllSlotsCodeSilent !== "function") {
    toast("불러오기 함수 연결 오류", "01-core-storage.js의 shkImportAllSlotsCodeSilent를 확인해 주세요.");
    return;
  }
  window._shkCloudSuppressDirty = true;
  if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
  state.dirty = false;
  try {
    const ok = window.shkImportAllSlotsCodeSilent(cloudCode, Boolean(doReload));
    if (!ok) {
      toast("클라우드 복원 실패", "저장된 스펙 코드 형식이 올바르지 않습니다.");
      window._shkCloudSuppressDirty = false;
      return;
    }
    const ts = Number(cloudUpdatedAt || state.cloudMeta?.updatedAt || Date.now());
    setCloudSyncMeta(state.uid, { syncedAt: ts, localDirty: false });
    state.lastSyncedCode = cloudCode;
    state.pendingConflictData = null;
    state.syncStatus = "synced";
    renderAuthCornerBar();
    if (doReload) {
      try { sessionStorage.setItem("shk_just_loaded_cloud_ts", String(ts)); } catch (e) {}
      location.reload();
      return;
    }
  } catch (e) {
    console.error("[Apply Cloud Code Error]", e);
    toast("클라우드 복원 오류", "로컬 반영 중 오류가 발생했습니다.");
  }
  setTimeout(() => { window._shkCloudSuppressDirty = false; }, 1600);
}

// ==================== 4. 모달 UI (로그인 · 최초 닉네임/길드 · 프로필 · 충돌 선택) ====================
function ensureFbModalShell() {
  let ov = document.getElementById("fb_modal_overlay");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "fb_modal_overlay";
    ov.className = "fb-modal-overlay";
    ov.addEventListener("click", e => { if (e.target === ov && !state.modalLocked) closeFbModal(); });
    document.body.appendChild(ov);
  }
  return ov;
}
window.closeFbModal = function(force = false) {
  if (state.modalLocked && !force) return;
  state.modalLocked = false;
  if (state.unverifiedUser) {
    state.unverifiedUser = null;
    signOut(auth).catch(() => {});
  }
  const ov = document.getElementById("fb_modal_overlay");
  if (ov) { ov.classList.remove("show"); ov.innerHTML = ""; }
};

window.openFbAuthModal = async function(mode = "login") {
  if (await checkClientIpBan()) {
    showBannedKickModal("IP 차단 안내", state.ipBanReason);
    return;
  }
  state.authMode = mode;
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  const inAppWarn = isInAppBrowser()
    ? `<div class="fb-inapp-warn">카카오톡·네이버 인앱 브라우저에서는 Google 로그인이 차단될 수 있습니다. <strong>이메일 로그인</strong>을 쓰거나 크롬·사파리로 열어주세요.</div>`
    : "";
  const isSignUp = state.authMode === "signup";
  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">${isSignUp ? "이메일 회원가입" : "클라우드 계정 로그인"}</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc">로그인하면 1~3번 슬롯 자동 저장과 게시판·채팅 기능을 이용할 수 있습니다. (IP당 최대 2계정 생성 제한)</div>
      ${inAppWarn}
      <button type="button" class="fb-google-btn" onclick="handleFbGoogleLogin()">${FB_SVG.google}<span>Google 계정으로 계속하기</span></button>
      <div class="fb-divider"><span>또는 이메일로 ${isSignUp ? "가입" : "로그인"}</span></div>
      <form onsubmit="event.preventDefault(); handleFbEmailSubmit();" class="fb-form-stack">
        <input type="email" id="fb_email_input" class="fb-input" placeholder="이메일 주소" autocomplete="email" required>
        <input type="password" id="fb_pw_input" class="fb-input" placeholder="비밀번호 (6자 이상)" autocomplete="${isSignUp ? 'new-password' : 'current-password'}" required>
        ${!isSignUp ? `<div style="text-align:right; margin-top:-2px;"><button type="button" class="fb-link-btn" onclick="openFbPasswordResetModal()">비밀번호 찾기</button></div>` : ""}
        <div id="fb_auth_err_msg" class="fb-err-msg"></div>
        <button type="submit" id="fb_email_submit_btn" class="fb-primary-btn">${isSignUp ? "인증 메일 받고 가입하기" : "이메일 로그인"}</button>
      </form>
      <div class="fb-switch-row">
        <span>${isSignUp ? "이미 계정이 있으신가요?" : "처음이신가요?"}</span>
        <button type="button" class="fb-link-btn" onclick="openFbAuthModal('${isSignUp ? "login" : "signup"}')">${isSignUp ? "로그인으로 전환" : "이메일 회원가입"}</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

window.openFbPasswordResetModal = function() {
  const prefill = (document.getElementById("fb_email_input")?.value || "").trim();
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">비밀번호 찾기</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc">가입하신 이메일 주소를 입력하시면 비밀번호 재설정 링크를 보내드립니다. (Google 로그인 계정은 Google에서 비밀번호를 변경해 주세요.)</div>
      <form onsubmit="event.preventDefault(); handleFbPasswordReset();" class="fb-form-stack">
        <input type="email" id="fb_reset_email_inp" class="fb-input" value="${esc(prefill)}" placeholder="가입한 이메일 주소" autocomplete="email" required>
        <div id="fb_reset_msg" class="fb-err-msg"></div>
        <button type="submit" id="fb_reset_submit_btn" class="fb-primary-btn">재설정 메일 보내기</button>
      </form>
      <div class="fb-switch-row">
        <button type="button" class="fb-link-btn" onclick="openFbAuthModal('login')">← 로그인으로 돌아가기</button>
      </div>
    </div>`;
  ov.classList.add("show");
  setTimeout(() => document.getElementById("fb_reset_email_inp")?.focus(), 60);
};

window.handleFbPasswordReset = async function() {
  const email = (document.getElementById("fb_reset_email_inp")?.value || "").trim();
  const msgEl = document.getElementById("fb_reset_msg");
  const btn = document.getElementById("fb_reset_submit_btn");
  if (msgEl) { msgEl.style.color = ""; msgEl.innerText = ""; }
  if (!email) { if (msgEl) msgEl.innerText = "이메일 주소를 입력해 주세요."; return; }
  if (btn) { btn.disabled = true; btn.innerText = "발송 중..."; }
  try {
    await sendPasswordResetEmail(auth, email);
    if (msgEl) {
      msgEl.style.color = "#34d399";
      msgEl.innerText = "재설정 메일을 발송했습니다. 받은편지함(또는 스팸함)을 확인해 주세요.";
    }
    toast("비밀번호 재설정 메일 발송", email);
  } catch (err) {
    if (msgEl) msgEl.innerText = mapAuthError(err.code);
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = "재설정 메일 보내기"; }
  }
};

let _lastVerifyMailTs = 0;

window.openFbVerifyEmailModal = function(actionLabel = "게시판 · 채팅") {
  if (!state.user) { openFbAuthModal(); return; }
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  ov.innerHTML = `
    <div class="fb-modal-card" style="border-color:#f59e0b;">
      <div class="fb-modal-head">
        <span class="fb-modal-title" style="color:#fde047;">이메일 인증이 필요합니다</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc">
        <strong>${esc(actionLabel)}</strong> 기능은 이메일 인증 완료 후 이용하실 수 있습니다.<br>
        <span style="color:#7dd3fc;">(스펙 자동 저장·불러오기는 지금도 정상 이용 가능합니다)</span>
      </div>
      <div class="fb-profile-summary" style="margin-bottom:12px;">
        <div style="font-size:12px; font-weight:800;">인증 대상 이메일</div>
        <div class="fb-profile-sub">${esc(state.user.email || "")}</div>
        <div class="fb-profile-sub" style="margin-top:4px; color:#fde68a;">메일이 보이지 않으면 스팸함도 함께 확인해 주세요.</div>
      </div>
      <div class="fb-action-row" style="flex-direction:column;">
        <button type="button" class="fb-primary-btn" onclick="refreshFbEmailVerification()">인증 완료했어요 (상태 새로고침)</button>
        <button type="button" class="fb-secondary-btn" style="width:100%;" onclick="resendFbVerificationEmail()">인증 메일 다시 보내기</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

window.openFbPendingVerifyModal = function(email, isJustSignedUp = true) {
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  ov.innerHTML = `
    <div class="fb-modal-card" style="border-color:#38bdf8;">
      <div class="fb-modal-head">
        <span class="fb-modal-title" style="color:#7dd3fc;">이메일 인증 후 아이디 생성</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc">
        ${isJustSignedUp
          ? "인증 메일을 발송했습니다. <strong>이메일 인증을 완료해야 계정이 활성화되고 닉네임(아이디)을 생성</strong>할 수 있습니다."
          : "아직 이메일 인증이 완료되지 않은 계정입니다. <strong>인증 완료 후 로그인 및 닉네임 설정</strong>이 가능합니다."}
      </div>
      <div class="fb-profile-summary" style="margin-bottom:12px;">
        <div style="font-size:12px; font-weight:800;">인증 메일 발송 주소</div>
        <div class="fb-profile-sub">${esc(email || "")}</div>
        <div class="fb-profile-sub" style="margin-top:4px; color:#fde68a;">메일이 보이지 않으면 스팸함도 함께 확인해 주세요.</div>
      </div>
      <div class="fb-action-row" style="flex-direction:column;">
        <button type="button" id="fb_pending_verify_btn" class="fb-primary-btn" onclick="confirmFbPendingEmailVerify()">인증 완료했어요 → 닉네임 설정하기</button>
        <button type="button" class="fb-secondary-btn" style="width:100%;" onclick="resendFbVerificationEmail()">인증 메일 다시 보내기</button>
        <button type="button" class="fb-danger-btn" style="width:100%;" onclick="cancelUnverifiedSignUp()">이메일 오타 / 가입 취소 (임시 계정 삭제)</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

window.confirmFbPendingEmailVerify = async function() {
  const u = state.unverifiedUser || auth.currentUser;
  if (!u) { openFbAuthModal("login"); return; }
  const btn = document.getElementById("fb_pending_verify_btn");
  if (btn) { btn.disabled = true; btn.innerText = "인증 상태 확인 중..."; }
  try {
    await u.reload();
    if (u.emailVerified) {
      await u.getIdToken(true);
      state.unverifiedUser = null;
      closeFbModal(true);
      toast("이메일 인증 완료!", "이제 닉네임과 소속 길드를 설정해 주세요.");
      await proceedAuthenticatedUser(u, true);
    } else {
      toast("아직 미인증 상태", "메일함의 인증 링크를 먼저 클릭한 뒤 다시 눌러주세요.");
    }
  } catch (e) {
    toast("상태 확인 실패", "잠시 후 다시 시도해 주세요.");
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = "인증 완료했어요 → 닉네임 설정하기"; }
  }
};

window.cancelUnverifiedSignUp = async function() {
  const u = state.unverifiedUser || auth.currentUser;
  if (!u) { closeFbModal(true); return; }
  if (!confirm(`미인증 임시 계정(${u.email})을 삭제하고 가입을 취소할까요?\n삭제 후 올바른 이메일로 다시 가입하실 수 있습니다.`)) return;
  try {
    state.unverifiedUser = null;
    await deleteUser(u);
    closeFbModal(true);
    toast("가입 취소 완료", "임시 계정이 삭제되었습니다. 다시 가입해 주세요.");
  } catch (e) {
    await signOut(auth).catch(() => {});
    closeFbModal(true);
    toast("로그아웃 완료", "다시 시도해 주세요.");
  }
};

window.resendFbVerificationEmail = async function() {
  const targetUser = state.user || state.unverifiedUser || auth.currentUser;
  if (!targetUser) return;
  const now = Date.now();
  if (now - _lastVerifyMailTs < 60000) {
    const rem = Math.ceil((60000 - (now - _lastVerifyMailTs)) / 1000);
    toast("잠시 후 다시 시도", `인증 메일은 ${rem}초 후 재발송할 수 있습니다.`);
    return;
  }
  try {
    await sendEmailVerification(targetUser);
    _lastVerifyMailTs = now;
    toast("인증 메일 발송 완료", `${targetUser.email}의 받은편지함·스팸함을 확인해 주세요.`);
  } catch (err) {
    toast("메일 발송 실패", mapAuthError(err.code));
  }
};

window.refreshFbEmailVerification = async function() {
  const targetUser = state.user || state.unverifiedUser || auth.currentUser;
  if (!targetUser) return;
  try {
    await targetUser.reload();
    await targetUser.getIdToken(true);
    if (targetUser.emailVerified || isEmailVerifiedNow()) {
      closeFbModal(true);
      renderAuthCornerBar();
      if (document.getElementById("mode_community_container")?.style.display === "block") renderCommunityContentArea();
      window.dispatchEvent(new CustomEvent("shk-auth-changed"));
      toast("이메일 인증 완료!", "이제 게시판과 실시간 채팅을 자유롭게 이용하실 수 있습니다.");
    } else {
      toast("아직 미인증 상태", "메일함의 인증 링크를 클릭한 뒤 다시 눌러주세요.");
    }
  } catch (e) {
    toast("상태 확인 실패", "잠시 후 다시 시도해 주세요.");
  }
};

function openFbFirstNickModal() {
  if (!state.user) return;
  state.modalLocked = true;
  const ov = ensureFbModalShell();
  const suggest = (state.nickname || state.user.displayName || "").trim().slice(0, 16);
  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head"><span class="fb-modal-title">닉네임 &amp; 소속 길드 설정</span></div>
      <div class="fb-modal-desc">
        게시판·채팅에서 표시될 닉네임과 소속 길드를 입력해 주세요.<br>
        <strong style="color:#fbbf24;">닉네임은 최초 설정 후 1회만 변경 가능하며, 길드는 언제든 변경할 수 있습니다.</strong>
      </div>
      <form onsubmit="event.preventDefault(); submitFbFirstNickname();" class="fb-form-stack">
        <input type="text" id="fb_first_nick_inp" class="fb-input" minlength="2" maxlength="16" value="${esc(suggest)}" placeholder="닉네임 입력 (2~16자)" oninput="shkOnTextGuardInput(this)" autocomplete="off" required>
        <input type="text" id="fb_first_guild_inp" class="fb-input" minlength="1" maxlength="16" value="${esc(state.guild || '')}" placeholder="소속 길드 입력 (길드가 없으면 '없음'으로 기입)" oninput="shkOnTextGuardInput(this)" autocomplete="off" required>
        <div style="font-size:11px; color:#94a3b8; margin-top:-2px;">※ 소속 길드가 없으시면 <strong>없음</strong>으로 입력해 주세요.</div>
        <div id="fb_first_nick_err" class="fb-err-msg"></div>
        <button type="submit" id="fb_first_nick_btn" class="fb-primary-btn">설정 완료하고 시작하기</button>
      </form>
    </div>`;
  ov.classList.add("show");
  setTimeout(() => document.getElementById("fb_first_nick_inp")?.focus(), 60);
}

window.submitFbFirstNickname = async function() {
  if (!state.user) return;
  const val = (document.getElementById("fb_first_nick_inp")?.value || "").trim();
  const guildVal = (document.getElementById("fb_first_guild_inp")?.value || "").trim();
  const errEl = document.getElementById("fb_first_nick_err");
  const btn = document.getElementById("fb_first_nick_btn");
  if (errEl) errEl.innerText = "";
  if (val.length < 2 || val.length > 16) { if (errEl) errEl.innerText = "닉네임은 2~16자로 입력해 주세요."; return; }
  if (!guildVal || guildVal.length > 16) { if (errEl) errEl.innerText = "소속 길드를 입력해 주세요 (길드가 없으면 '없음' 입력)."; return; }
  if (!isAdminNow() && (window.shkCheckForbiddenWord(val) || window.shkCheckForbiddenWord(guildVal))) {
    alert("해당 단어는 금지되었습니다. 욕설 및 외설적인 표현은 사용할 수 없습니다.");
    if (errEl) errEl.innerText = "금지된 단어가 포함되어 있습니다.";
    return;
  }
  if (btn) { btn.disabled = true; btn.innerText = "저장 중..."; }
  try {
    await setDoc(doc(db, "profiles", state.uid), {
      nickname: val, nicknameLower: val.toLowerCase(), guild: guildVal, nickSet: true, nickChangeCount: 0, updatedAt: Date.now()
    });
    state.nickname = val; state.guild = guildVal; state.nickSet = true; state.nickChangeCount = 0;
    renderAuthCornerBar();
    closeFbModal(true);
    toast("프로필 설정 완료", `${val} [${guildVal}]님 환영합니다!`);
    if (state.pendingConflictData) openFbConflictModal(state.pendingConflictData.updatedAt, state.pendingConflictData.slotNames);
  } catch (err) {
    if (errEl) errEl.innerText = "저장에 실패했습니다. 잠시 후 다시 시도해 주세요.";
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = "설정 완료하고 시작하기"; }
  }
};

function mapAuthError(code) {
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") return "이메일 또는 비밀번호가 올바르지 않습니다.";
  if (code === "auth/email-already-in-use") return "이미 가입된 이메일입니다. 로그인으로 전환해 주세요.";
  if (code === "auth/weak-password") return "비밀번호는 6자 이상으로 입력해 주세요.";
  if (code === "auth/invalid-email") return "올바른 이메일 형식이 아닙니다.";
  if (code === "auth/too-many-requests") return "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.";
  if (code === "auth/requires-recent-login") return "보안을 위해 다시 로그인한 뒤 진행해 주세요.";
  if (code === "auth/popup-closed-by-user") return "로그인 창이 닫혔습니다.";
  return `로그인 오류 (${code || "unknown"})`;
}

window.handleFbGoogleLogin = async function() {
  const errEl = document.getElementById("fb_auth_err_msg");
  if (errEl) errEl.innerText = "";
  try { await signInWithPopup(auth, googleProvider); closeFbModal(true); }
  catch (err) { if (errEl) errEl.innerText = mapAuthError(err.code); }
};

window.handleFbEmailSubmit = async function() {
  const email = (document.getElementById("fb_email_input")?.value || "").trim();
  const pw = document.getElementById("fb_pw_input")?.value || "";
  const errEl = document.getElementById("fb_auth_err_msg");
  const btn = document.getElementById("fb_email_submit_btn");
  if (errEl) errEl.innerText = "";
  if (!email || pw.length < 6) { if (errEl) errEl.innerText = "이메일과 6자 이상 비밀번호를 입력해 주세요."; return; }
  if (btn) { btn.disabled = true; btn.innerText = "처리 중..."; }
  try {
    if (state.authMode === "signup") {
      window._shkAuthActionPending = "signup";
      window._shkJustSignedUp = true;
      const cred = await createUserWithEmailAndPassword(auth, email, pw);
      if (cred?.user && !cred.user.emailVerified) {
        await sendEmailVerification(cred.user).catch(() => {});
        _lastVerifyMailTs = Date.now();
      }
    } else {
      window._shkAuthActionPending = "login";
      await signInWithEmailAndPassword(auth, email, pw);
    }
  } catch (err) {
    window._shkAuthActionPending = "";
    window._shkJustSignedUp = false;
    if (errEl) errEl.innerText = mapAuthError(err.code);
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = state.authMode === "signup" ? "인증 메일 받고 가입하기" : "이메일 로그인"; }
  }
};

window.handleFbLogout = async function() {
  if (state.dirty) await flushCloudSave(false);
  stopAdminListeners();
  await signOut(auth);
  closeFbModal(true);
  toast("로그아웃 완료", "로컬 기기 저장 데이터는 그대로 유지됩니다.");
};

window.openFbDeleteAccountModal = function() {
  if (!state.user) return;
  if (state.role === "superadmin") {
    toast("탈퇴 불가", "총괄 관리자 계정은 실수 방지를 위해 여기서 탈퇴할 수 없습니다.");
    return;
  }
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  const isGoogle = (state.user.providerData || []).some(p => p.providerId === "google.com");

  ov.innerHTML = `
    <div class="fb-modal-card" style="border-color:#f43f5e;">
      <div class="fb-modal-head">
        <span class="fb-modal-title" style="color:#fda4af;">회원탈퇴</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc" style="margin-bottom:10px;">
        탈퇴 시 아래 데이터가 <strong>즉시 영구 삭제되며 복구할 수 없습니다.</strong>
      </div>
      <div class="fb-profile-summary" style="border-color:rgba(244,63,94,0.45); margin-bottom:12px;">
        <div style="font-size:12px; line-height:1.6;">
          • <strong>삭제 항목:</strong> 계정 정보, 닉네임·소속 길드 프로필, 클라우드 스펙 백업(1~3슬롯), 댓글 알람<br>
          • <strong>유지 항목:</strong> 현재 기기 로컬 저장 데이터, 기존에 작성한 게시글·댓글 (필요 시 탈퇴 전 직접 삭제)
        </div>
      </div>
      <form onsubmit="event.preventDefault(); handleFbDeleteAccount();" class="fb-form-stack">
        ${isGoogle
          ? `<div style="font-size:12px; color:#cbd5e1;">보안 확인을 위해 탈퇴 버튼 클릭 시 <strong>Google 재인증 팝업</strong>이 열립니다.</div>`
          : `<input type="password" id="fb_del_pw_inp" class="fb-input" placeholder="본인 확인을 위해 현재 비밀번호 입력" autocomplete="current-password" required>`}
        <label style="display:flex; align-items:center; gap:7px; font-size:12px; color:#e2e8f0; cursor:pointer; margin:2px 0;">
          <input type="checkbox" id="fb_del_agree_chk" style="width:15px; height:15px; accent-color:#f43f5e;" required>
          <span>위 내용을 확인했으며 영구 회원탈퇴에 동의합니다.</span>
        </label>
        <div id="fb_del_err_msg" class="fb-err-msg"></div>
        <div class="fb-action-row">
          <button type="button" class="fb-secondary-btn" onclick="openFbProfileModal()">취소</button>
          <button type="submit" id="fb_del_submit_btn" class="fb-danger-btn" style="flex:1;">${isGoogle ? "Google 재인증 후 탈퇴" : "영구 회원탈퇴"}</button>
        </div>
      </form>
    </div>`;
  ov.classList.add("show");
};

window.handleFbDeleteAccount = async function() {
  const user = auth.currentUser;
  if (!user || state.role === "superadmin") return;
  const errEl = document.getElementById("fb_del_err_msg");
  const btn = document.getElementById("fb_del_submit_btn");
  const agree = document.getElementById("fb_del_agree_chk")?.checked;
  if (errEl) errEl.innerText = "";
  if (!agree) { if (errEl) errEl.innerText = "탈퇴 동의에 체크해 주세요."; return; }

  const isGoogle = (user.providerData || []).some(p => p.providerId === "google.com");
  const pw = document.getElementById("fb_del_pw_inp")?.value || "";
  if (!isGoogle && !pw) { if (errEl) errEl.innerText = "현재 비밀번호를 입력해 주세요."; return; }

  if (btn) { btn.disabled = true; btn.innerText = "재인증 및 삭제 중..."; }
  try {
    // 1. 보안 재인증 (실패 시 데이터 삭제 중단)
    if (isGoogle) {
      await reauthenticateWithPopup(user, googleProvider);
    } else {
      const cred = EmailAuthProvider.credential(user.email, pw);
      await reauthenticateWithCredential(user, cred);
    }

    // 2. 자동 저장 중단 및 Firestore 개인 데이터 정리 (계정 삭제 전에 수행)
    const uid = user.uid;
    window._shkCloudSuppressDirty = true;
    state.dirty = false;
    if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
    stopAdminListeners();
    stopNotifListener();

    const ipHash = await getClientIpHash();
    const cleanupJobs = [
      deleteDoc(doc(db, "users", uid)),
      deleteDoc(doc(db, "profiles", uid)),
      deleteDoc(doc(db, "user_meta", uid))
    ];
    if (ipHash) {
      cleanupJobs.push((async () => {
        const regRef = doc(db, "ip_registry", ipHash);
        const regSnap = await getDoc(regRef);
        if (regSnap.exists() && Array.isArray(regSnap.data().uids)) {
          const filtered = regSnap.data().uids.filter(x => x !== uid);
          await setDoc(regRef, { uids: filtered, updatedAt: Date.now() });
        }
      })());
    }
    cleanupJobs.push((async () => {
      const nSnap = await getDocs(query(collection(db, "user_notifications", uid, "items"), limit(50)));
      await Promise.allSettled(nSnap.docs.map(d => deleteDoc(d.ref)));
    })());
    await Promise.allSettled(cleanupJobs);
    try { localStorage.removeItem(`shk_cloud_sync_meta_${uid}`); } catch (e) {}

    // 3. Firebase Auth 계정 최종 삭제
    await deleteUser(user);
    window._shkCloudSuppressDirty = false;
    closeFbModal(true);
    toast("회원탈퇴 완료", "계정과 클라우드 데이터가 모두 삭제되었습니다.");
  } catch (err) {
    window._shkCloudSuppressDirty = false;
    if (errEl) errEl.innerText = mapAuthError(err.code);
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = isGoogle ? "Google 재인증 후 탈퇴" : "영구 회원탈퇴"; }
  }
};

window.openFbProfileModal = function() {
  if (!state.user) return;
  if (!state.nickSet) { openFbFirstNickModal(); return; }
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  const statusTxt = state.syncStatus === "pending" ? "변경 감지됨 (12초 유휴 시 자동 저장)"
    : (state.syncStatus === "saving" ? "클라우드 전송 중..."
    : (state.lastSyncedAt ? `동기화 완료 (${state.lastSyncedAt})` : "동기화 대기"));
  const canChangeNick = isAdminNow() || (state.nickChangeCount < 1);
  const nickHint = isAdminNow() ? "관리자 (변경 제한 없음)" : (canChangeNick ? "남은 변경 횟수: 1회" : "계정당 1회 변경 제한 사용 완료");

  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">내 계정 &amp; 클라우드 동기화</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-profile-summary">
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
          <strong style="font-size:15px;">${esc(state.nickname)}</strong>
          ${window.getShkGuildTagHtml(state.guild || "없음")}
          ${window.getShkRoleBadgeHtml(state.role, false)}
        </div>
        <div class="fb-profile-sub">${esc(state.user.email || "연동된 계정")}</div>
        <div class="fb-profile-status">동기화 상태: <strong>${esc(statusTxt)}</strong></div>
        <div id="fb_profile_cloud_info" class="fb-profile-sub" style="margin-top:3px; color:#7dd3fc;">
          ${state.cloudMeta ? `클라우드 최신 백업: ${esc(fmtDateFull(state.cloudMeta.updatedAt))} (${esc(state.cloudMeta.sizeKb)}KB)` : "클라우드 백업: 아직 저장된 기록 없음"}
        </div>
        ${state.pendingConflictData ? `<div style="margin-top:5px; font-size:11px; color:#fde047; font-weight:800;">※ 현재 기기와 클라우드 데이터가 달라 자동저장이 일시 잠금 상태입니다. 아래에서 불러오기 또는 저장을 선택해 주세요.</div>` : ""}
        ${!isEmailVerifiedNow() ? `
          <div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:rgba(245,158,11,0.14); border:1px solid rgba(245,158,11,0.5); font-size:11.5px; color:#fde68a;">
            이메일 미인증 상태입니다 (게시판·채팅 제한)
            <div style="display:flex; gap:6px; margin-top:6px;">
              <button type="button" class="comm-mini-act" onclick="resendFbVerificationEmail()">인증 메일 재발송</button>
              <button type="button" class="comm-mini-act" onclick="refreshFbEmailVerification()">인증 확인</button>
            </div>
          </div>` : ""}
        </div>
      <div class="fb-field-block">
        <label class="fb-field-label">표시 닉네임 <span style="font-weight:700; color:${canChangeNick ? '#38bdf8' : '#f87171'};">(${nickHint})</span></label>
        <div class="fb-inline-row">
          <input type="text" id="fb_profile_nick_inp" class="fb-input" minlength="2" maxlength="16" value="${esc(state.nickname)}" oninput="shkOnTextGuardInput(this)" ${canChangeNick ? "" : "disabled"}>
          <button type="button" class="fb-secondary-btn" onclick="saveFbProfileNickname()" ${canChangeNick ? "" : "disabled"}>변경</button>
        </div>
      </div>
      <div class="fb-field-block">
        <label class="fb-field-label">소속 길드 <span style="font-weight:700; color:#6ee7b7;">(길드가 없으면 '없음' 입력 · 자유 변경 가능)</span></label>
        <div class="fb-inline-row">
          <input type="text" id="fb_profile_guild_inp" class="fb-input" minlength="1" maxlength="16" value="${esc(state.guild || '없음')}" placeholder="길드명 또는 '없음'" oninput="shkOnTextGuardInput(this)">
          <button type="button" class="fb-secondary-btn" onclick="saveFbProfileGuild()">저장</button>
        </div>
      </div>
      <div class="fb-field-block">
        <label class="fb-field-label">내 계정 고유 ID (UID)</label>
        <div class="fb-uid-box"><code>${esc(state.uid)}</code><button type="button" class="fb-secondary-btn" onclick="copyFbMyUid()">복사</button></div>
      </div>
      <div class="fb-action-row" style="margin-bottom:8px;">
        <button type="button" class="fb-primary-btn" onclick="forceFbCloudLoadNow()" style="background:linear-gradient(135deg,#059669,#047857); border-color:#34d399;">클라우드에서 불러오기</button>
        <button type="button" class="fb-primary-btn" onclick="forceFbCloudSaveNow()">지금 클라우드 저장</button>
      </div>
      <div class="fb-action-row">
        <button type="button" class="fb-danger-btn" style="flex:1;" onclick="handleFbLogout()">로그아웃</button>
        <button type="button" class="fb-secondary-btn" style="color:#fda4af; border-color:rgba(244,63,94,0.45);" onclick="openFbDeleteAccountModal()">회원탈퇴</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

window.copyFbMyUid = function() { if (state.uid) navigator.clipboard.writeText(state.uid).then(() => toast("내 UID 복사 완료", state.uid)); };

window.saveFbProfileNickname = async function() {
  if (!state.user) return;
  const unlimited = isAdminNow();
  if (!unlimited && state.nickChangeCount >= 1) { toast("닉네임 변경 불가", "계정당 1회 변경 제한을 이미 사용하셨습니다."); return; }
  const val = (document.getElementById("fb_profile_nick_inp")?.value || "").trim();
  if (!val || (!unlimited && (val.length < 2 || val.length > 16))) { toast("닉네임 길이 오류", "2~16자로 입력해 주세요."); return; }
  if (!unlimited && window.shkCheckForbiddenWord(val)) {
    alert("해당 단어는 금지되었습니다. 욕설 및 외설적인 닉네임은 사용할 수 없습니다.");
    return;
  }
  if (val === state.nickname) return;
  if (!unlimited && !confirm(`닉네임을 [${val}](으)로 변경하시겠습니까?\n계정당 1회만 변경 가능하며 이후에는 바꿀 수 없습니다.`)) return;

  const nextCnt = unlimited ? state.nickChangeCount : (state.nickChangeCount + 1);
  try {
    await setDoc(doc(db, "profiles", state.uid), {
      nickname: val, nicknameLower: val.toLowerCase(), guild: state.guild || "없음", nickSet: true, nickChangeCount: nextCnt, updatedAt: Date.now()
    });
    state.nickname = val; state.nickSet = true; state.nickChangeCount = nextCnt;
    renderAuthCornerBar();
    openFbProfileModal();
    toast("닉네임 변경 완료", `[${val}]로 저장되었습니다.`);
  } catch (e) { toast("닉네임 저장 실패", "변경 횟수 제한 또는 네트워크 상태를 확인해 주세요."); }
};

window.saveFbProfileGuild = async function() {
  if (!state.user) return;
  const gVal = (document.getElementById("fb_profile_guild_inp")?.value || "").trim() || "없음";
  if (!isAdminNow() && gVal.length > 16) { toast("길드명 길이 오류", "최대 16자까지 입력 가능합니다."); return; }
  if (!isAdminNow() && window.shkCheckForbiddenWord(gVal)) {
    alert("해당 단어는 금지되었습니다. 욕설 및 외설적인 길드명은 사용할 수 없습니다.");
    return;
  }
  try {
    await setDoc(doc(db, "profiles", state.uid), {
      nickname: state.nickname, nicknameLower: state.nickname.toLowerCase(), guild: gVal,
      nickSet: true, nickChangeCount: state.nickChangeCount, updatedAt: Date.now()
    });
    state.guild = gVal;
    renderAuthCornerBar();
    openFbProfileModal();
    toast("소속 길드 저장 완료", `[${gVal}](으)로 반영되었습니다.`);
  } catch (e) {
    toast("길드 저장 실패", "Firestore 규칙을 확인해 주세요.");
  }
};

function openFbConflictModal(cloudUpdatedAt, cloudSlotNames) {
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  const timeStr = cloudUpdatedAt ? new Date(cloudUpdatedAt).toLocaleString("ko-KR") : "기록 있음";
  const slotStr = cloudSlotNames ? `${cloudSlotNames[1] || '1'} / ${cloudSlotNames[2] || '2'} / ${cloudSlotNames[3] || '3'}` : "1·2·3번 슬롯";
  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head"><span class="fb-modal-title">클라우드 · 현재 기기 데이터 선택</span><button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button></div>
      <div class="fb-modal-desc">계정에 저장된 스펙과 현재 기기의 스펙이 서로 다릅니다. 어떤 데이터를 사용할지 선택해 주세요.</div>
      <div class="fb-profile-summary" style="margin-bottom:14px;">
        <div style="font-size:12px; font-weight:800;">클라우드 백업 정보</div>
        <div class="fb-profile-sub">저장 시각: ${esc(timeStr)}</div>
        <div class="fb-profile-sub">슬롯 구성: ${esc(slotStr)}</div>
      </div>
      <div class="fb-action-row" style="flex-direction:column;">
        <button type="button" class="fb-primary-btn" onclick="resolveFbConflict('cloud')">클라우드 데이터 불러오기 (권장)</button>
        <button type="button" class="fb-secondary-btn" style="width:100%; padding:10px;" onclick="resolveFbConflict('local')">현재 기기 데이터로 클라우드 덮어쓰기</button>
      </div>
    </div>`;
  ov.classList.add("show");
}

window.resolveFbConflict = async function(choice) {
  const cd = state.pendingConflictData;
  state.pendingConflictData = null;
  closeFbModal(true);
  if (choice === "cloud" && cd && cd.code) {
    applyCloudCodeSilently(cd.code, true, cd.updatedAt || 0);
  } else if (choice === "local") {
    state.dirty = true;
    await flushCloudSave(true);
  }
};

// ==================== 5. 원클릭 밴 · IP밴 공용 함수 (게시글 · 댓글 · 채팅 공용) ====================
window.shkRenderModActionBtns = function(targetUid, targetNick, targetRole = "user") {
  if (!isAdminNow() || !targetUid || targetUid === state.uid) return "";
  if (targetRole === "superadmin") return "";
  if (state.role === "subadmin" && targetRole === "subadmin") return "";

  const safeUid = escJs(targetUid);
  const safeNick = escJs(targetNick || "유저");
  let html = `<button type="button" class="fb-mod-ban-btn" onclick="event.stopPropagation(); shkBanUserAccount('${safeUid}','${safeNick}',false)">계정 밴</button>`;
  if (state.role === "superadmin") {
    html += `<button type="button" class="fb-mod-ipban-btn" onclick="event.stopPropagation(); shkBanUserAccount('${safeUid}','${safeNick}',true)">IP+계정 밴</button>`;
  }
  return html;
};

window.shkBanUserAccount = async function(targetUid, targetNick, withIpBan = false) {
  if (!isAdminNow() || !targetUid || targetUid === state.uid) return;
  if (withIpBan && state.role !== "superadmin") { toast("권한 부족", "IP 밴은 총괄 관리자만 가능합니다."); return; }

  const reason = prompt(`[${targetNick}] 유저를 ${withIpBan ? "IP + 계정 영구 밴" : "계정 밴"} 처리합니다.\n밴 사유를 입력하세요:`, "도배 / 욕설 / 운영 정책 위반");
  if (reason === null) return;
  const cleanReason = reason.trim() || "운영 정책 위반";

  try {
    await setDoc(doc(db, "banned_users", targetUid), {
      nickname: targetNick || "유저",
      reason: cleanReason,
      bannedBy: state.uid,
      bannedByNick: state.nickname,
      bannedByRole: state.role,
      withIpBan: Boolean(withIpBan),
      clientTs: Date.now()
    });

    let ipResultMsg = "";
    if (withIpBan && state.role === "superadmin") {
      try {
        const metaSnap = await getDoc(doc(db, "user_meta", targetUid));
        const targetIpHash = metaSnap.exists() ? metaSnap.data().lastIpHash : "";
        if (targetIpHash) {
          await setDoc(doc(db, "ip_bans", targetIpHash), {
            uid: targetUid,
            nickname: targetNick || "유저",
            reason: cleanReason,
            bannedBy: state.uid,
            clientTs: Date.now()
          });
          ipResultMsg = " (+ IP 블랙리스트 등재 완료)";
        } else {
          ipResultMsg = " (계정 밴 완료 · 최근 IP 기록 미확인)";
        }
      } catch (e) {
        ipResultMsg = " (계정 밴 완료 · IP 기록 조회 실패)";
      }
    }
    if (typeof window.shkSyncRtdbBan === "function") window.shkSyncRtdbBan(targetUid, true);
    toast("블랙리스트 등재 완료", `[${targetNick}] 차단 완료${ipResultMsg}`);
    if (document.getElementById("fb_mod_panel_wrap")) renderAdminModTab();
  } catch (err) {
    console.error("[Ban Error]", err);
    toast("밴 처리 실패", "권한(상위 관리자 보호) 또는 규칙을 확인해 주세요.");
  }
};

window.shkUnbanAccount = async function(targetUid, targetNick) {
  if (!isAdminNow() || !targetUid) return;
  if (!confirm(`[${targetNick}] 계정의 밴을 해제할까요?`)) return;
  try {
    await deleteDoc(doc(db, "banned_users", targetUid));
    if (typeof window.shkSyncRtdbBan === "function") window.shkSyncRtdbBan(targetUid, false);
    toast("계정 밴 해제 완료", `[${targetNick}] 차단이 해제되었습니다.`);
    renderAdminModTab();
  } catch (e) { toast("해제 실패", "권한이 없습니다."); }
};

window.shkUnbanIp = async function(ipHash, targetNick) {
  if (state.role !== "superadmin" || !ipHash) return;
  if (!confirm(`[${targetNick || ipHash.slice(0, 10)}] IP 차단을 해제할까요?`)) return;
  try {
    await deleteDoc(doc(db, "ip_bans", ipHash));
    toast("IP 차단 해제 완료");
    renderAdminModTab();
  } catch (e) { toast("해제 실패"); }
};

// ==================== 6. 관리자 전용 센터 (비밀 채팅 · 알람/블랙리스트/금지어 · 부관리자) ====================
function stopAdminListeners() {
  if (state.adminChatUnsub) { state.adminChatUnsub(); state.adminChatUnsub = null; }
  if (state.adminAlertUnsub) { state.adminAlertUnsub(); state.adminAlertUnsub = null; }
  state.adminAlerts = [];
}

function startAdminListeners() {
  stopAdminListeners();
  if (!isAdminNow()) return;

  state.adminChatInitialized = false;
  state.adminChatUnsub = onSnapshot(query(collection(db, "admin_chat"), orderBy("createdAt", "desc"), limit(60)), (snap) => {
    const msgs = [];
    snap.forEach(d => msgs.push({ id: d.id, ...d.data() }));
    msgs.reverse();
    const prevLen = state.adminMessages.length;
    const isOpen = Boolean(document.getElementById("fb_admin_chat_list"));
    if (state.adminChatInitialized && !isOpen && msgs.length > prevLen) {
      const latest = msgs[msgs.length - 1];
      if (!latest || latest.uid !== state.uid) { state.adminUnread += (msgs.length - prevLen); renderAuthCornerBar(); }
    }
    state.adminMessages = msgs;
    state.adminChatInitialized = true;
    if (isOpen) { state.adminUnread = 0; renderAuthCornerBar(); renderAdminChatMessages(); }
  }, () => {});

  let alertInited = false;
  state.adminAlertUnsub = onSnapshot(query(collection(db, "admin_alerts"), where("resolved", "==", false), limit(30)), (snap) => {
    const arr = [];
    snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    arr.sort((a, b) => (b.clientTs || 0) - (a.clientTs || 0));
    if (alertInited && arr.length > state.adminAlerts.length) {
      const top = arr[0];
      toast("[경고] 관리자 보안 알람", `[${top.nickname}] ${top.reason}`);
    }
    state.adminAlerts = arr;
    alertInited = true;
    renderAuthCornerBar();
    if (document.getElementById("fb_mod_panel_wrap")) renderAdminModTab();
  }, () => {});
}

window.openFbAdminModal = function(tab = null) {
  if (!isAdminNow()) return;
  state.modalLocked = false;
  if (tab) state.adminTab = tab;
  if (state.adminTab === "roles" && state.role !== "superadmin") state.adminTab = "chat";
  if (state.adminTab === "chat") { state.adminUnread = 0; renderAuthCornerBar(); }

  const ov = ensureFbModalShell();
  const isSuper = state.role === "superadmin";
  const alCnt = state.adminAlerts.length;
  ov.innerHTML = `
    <div class="fb-modal-card fb-admin-modal-card">
      <div class="fb-modal-head">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="fb-modal-title">관리자 전용 센터</span>
          ${window.getShkRoleBadgeHtml(state.role, false)}
        </div>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-admin-tabs">
        <button type="button" class="fb-admin-tab-btn ${state.adminTab === 'chat' ? 'active' : ''}" onclick="openFbAdminModal('chat')">비밀 채팅</button>
        <button type="button" class="fb-admin-tab-btn ${state.adminTab === 'mod' ? 'active' : ''}" onclick="openFbAdminModal('mod')">알람·블랙리스트${alCnt > 0 ? ` (${alCnt})` : ""}</button>
        ${isSuper ? `<button type="button" class="fb-admin-tab-btn ${state.adminTab === 'roles' ? 'active' : ''}" onclick="openFbAdminModal('roles')">부관리자 관리</button>` : ""}
      </div>
      <div id="fb_admin_tab_body"></div>
    </div>`;
  ov.classList.add("show");

  if (state.adminTab === "chat") renderAdminChatTab();
  else if (state.adminTab === "mod") renderAdminModTab();
  else renderAdminRolesTab();
};

function renderAdminChatTab() {
  const body = document.getElementById("fb_admin_tab_body");
  if (!body) return;
  body.innerHTML = `
    <div class="fb-admin-notice">총괄 관리자와 임명된 부관리자만 열람·작성할 수 있는 비공개 채널입니다.</div>
    <div id="fb_admin_chat_list" class="fb-admin-chat-list"></div>
    <form onsubmit="event.preventDefault(); sendAdminChatMessage();" class="fb-chat-input-bar">
      <input type="text" id="fb_admin_chat_inp" class="fb-input" placeholder="관리자 메시지를 입력하세요 (제한 없음)..." autocomplete="off">
      <button type="submit" class="fb-primary-btn" style="width:auto; padding:0 16px; flex-shrink:0;">전송</button>
    </form>`;
  renderAdminChatMessages();
}

function renderAdminChatMessages() {
  const list = document.getElementById("fb_admin_chat_list");
  if (!list) return;
  if (!state.adminMessages.length) { list.innerHTML = `<div class="fb-empty-hint">아직 관리자 대화가 없습니다.</div>`; return; }
  list.innerHTML = state.adminMessages.map(m => {
    const isMe = m.uid === state.uid;
    const canDel = state.role === "superadmin" || isMe;
    return `
      <div class="fb-chat-msg ${isMe ? 'is-me' : ''}">
        <div class="fb-chat-meta">
          ${window.getShkRoleBadgeHtml(m.role, true)}
          <strong>${esc(m.nickname || "관리자")}</strong>${window.getShkGuildTagHtml(m.guild)}
          <span class="fb-chat-time">${esc(m.clientTs ? fmtClock(m.clientTs) : "")}</span>
          ${canDel ? `<button type="button" class="fb-chat-del" onclick="deleteAdminChatMessage('${esc(m.id)}')">삭제</button>` : ""}
        </div>
        <div class="fb-chat-bubble">${esc(m.text)}</div>
      </div>`;
  }).join("");
  list.scrollTop = list.scrollHeight;
}

window.sendAdminChatMessage = async function() {
  if (!isAdminNow()) return;
  const inp = document.getElementById("fb_admin_chat_inp");
  const text = (inp?.value || "").trim();
  if (!text) return;
  inp.value = "";
  try {
    await addDoc(collection(db, "admin_chat"), {
      uid: state.uid, nickname: state.nickname || "관리자", guild: state.guild || "없음", role: state.role, text, clientTs: Date.now(), createdAt: serverTimestamp()
    });
  } catch (e) { toast("전송 실패"); }
};
window.deleteAdminChatMessage = async function(id) { try { await deleteDoc(doc(db, "admin_chat", id)); } catch (e) {} };

async function renderAdminModTab() {
  const body = document.getElementById("fb_admin_tab_body");
  if (!body || !isAdminNow()) return;
  const isSuper = state.role === "superadmin";

  const alertsHtml = !state.adminAlerts.length
    ? `<div class="fb-empty-hint" style="padding:10px;">미처리 보안 알람이 없습니다.</div>`
    : state.adminAlerts.map(a => `
        <div class="fb-role-row" style="border-color:rgba(244,63,94,0.5);">
          <div class="fb-role-info">
            <div style="font-size:12px;"><strong>${esc(a.nickname)}</strong> · <span style="color:#fda4af; font-weight:800;">${esc(a.reason)}</span></div>
            <div style="font-size:10.5px; color:#94a3b8;">${esc(a.detail || "")} (${esc(fmtDateShort(a.clientTs))})</div>
          </div>
          <div style="display:flex; gap:4px; flex-shrink:0;">
            ${window.shkRenderModActionBtns(a.uid, a.nickname, "user")}
            <button type="button" class="comm-mini-act" onclick="resolveAdminAlert('${esc(a.id)}')">확인</button>
          </div>
        </div>`).join("");

  body.innerHTML = `
    <div id="fb_mod_panel_wrap">
      <div class="fb-field-block">
        <label class="fb-field-label">도배 · 중복 · 금지어 경고 알람 (${state.adminAlerts.length}건)</label>
        <div class="fb-role-list">${alertsHtml}</div>
      </div>

      <div class="fb-field-block">
        <label class="fb-field-label">계정 블랙리스트 (부관리자·총괄 관리)</label>
        <div id="fb_banned_users_list" class="fb-role-list"><div class="fb-empty-hint" style="padding:10px;">불러오는 중...</div></div>
      </div>

      ${isSuper ? `
      <div class="fb-field-block">
        <label class="fb-field-label">IP 블랙리스트 (총괄 관리자 전용)</label>
        <div id="fb_banned_ips_list" class="fb-role-list"><div class="fb-empty-hint" style="padding:10px;">불러오는 중...</div></div>
      </div>` : ""}

      <div class="fb-field-block" style="margin-bottom:0;">
        <label class="fb-field-label">추가 금지어 등록 (기본 욕설·외설 필터 외 실시간 추가)</label>
        <div class="fb-inline-row" style="margin-bottom:6px;">
          <input type="text" id="fb_add_badword_inp" class="fb-input" placeholder="차단할 단어 입력" onkeydown="if(event.key==='Enter'){event.preventDefault(); addCustomForbiddenWord();}">
          <button type="button" class="fb-secondary-btn" onclick="addCustomForbiddenWord()">추가</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:5px;">
          ${(state.customBannedWords || []).map(w => `<span class="comm-cat-pill" style="display:inline-flex; align-items:center; gap:4px;">${esc(w)}<button type="button" onclick="removeCustomForbiddenWord('${escJs(w)}')" style="background:none;border:none;color:#fda4af;cursor:pointer;font-weight:900;">✕</button></span>`).join("") || `<span style="font-size:11px; color:#64748b;">추가 등록된 커스텀 금지어 없음</span>`}
        </div>
      </div>
    </div>`;

  try {
    const bSnap = await getDocs(collection(db, "banned_users"));
    const bList = [];
    bSnap.forEach(d => bList.push({ uid: d.id, ...d.data() }));
    const el = document.getElementById("fb_banned_users_list");
    if (el) {
      el.innerHTML = !bList.length ? `<div class="fb-empty-hint" style="padding:10px;">차단된 계정이 없습니다.</div>`
        : bList.map(b => `
          <div class="fb-role-row">
            <div class="fb-role-info">
              <strong>${esc(b.nickname || "유저")} ${b.withIpBan ? '<span style="color:#fda4af; font-size:10px;">[IP포함]</span>' : ''}</strong>
              <span style="font-size:10.5px; color:#94a3b8;">${esc(b.reason || "")} · ${esc(fmtDateShort(b.clientTs))}</span>
            </div>
            <button type="button" class="comm-mini-act" onclick="shkUnbanAccount('${escJs(b.uid)}','${escJs(b.nickname || '')}')">밴 해제</button>
          </div>`).join("");
    }
  } catch (e) {}

  if (isSuper) {
    try {
      const iSnap = await getDocs(collection(db, "ip_bans"));
      const iList = [];
      iSnap.forEach(d => iList.push({ ipHash: d.id, ...d.data() }));
      const el = document.getElementById("fb_banned_ips_list");
      if (el) {
        el.innerHTML = !iList.length ? `<div class="fb-empty-hint" style="padding:10px;">차단된 IP가 없습니다.</div>`
          : iList.map(b => `
            <div class="fb-role-row">
              <div class="fb-role-info">
                <strong>${esc(b.nickname || "유저")} <code class="fb-role-uid">(${esc(b.ipHash.slice(0, 12))}...)</code></strong>
                <span style="font-size:10.5px; color:#94a3b8;">${esc(b.reason || "")} · ${esc(fmtDateShort(b.clientTs))}</span>
              </div>
              <button type="button" class="comm-mini-act" onclick="shkUnbanIp('${escJs(b.ipHash)}','${escJs(b.nickname || '')}')">IP 해제</button>
            </div>`).join("");
      }
    } catch (e) {}
  }
}

window.resolveAdminAlert = async function(alertId) {
  try { await updateDoc(doc(db, "admin_alerts", alertId), { resolved: true }); } catch (e) {}
};

window.addCustomForbiddenWord = async function() {
  if (!isAdminNow()) return;
  const inp = document.getElementById("fb_add_badword_inp");
  const w = (inp?.value || "").trim().toLowerCase();
  if (!w) return;
  const next = Array.from(new Set([...(state.customBannedWords || []), w]));
  try {
    await setDoc(doc(db, "config", "moderation"), { extraWords: next, updatedAt: Date.now() });
    state.customBannedWords = next;
    renderAdminModTab();
    toast("금지어 추가 완료", `[${w}] 단어가 즉시 차단 목록에 등록되었습니다.`);
  } catch (e) { toast("금지어 저장 실패"); }
};

window.removeCustomForbiddenWord = async function(word) {
  if (!isAdminNow()) return;
  const next = (state.customBannedWords || []).filter(x => x !== word);
  try {
    await setDoc(doc(db, "config", "moderation"), { extraWords: next, updatedAt: Date.now() });
    state.customBannedWords = next;
    renderAdminModTab();
  } catch (e) {}
};

async function renderAdminRolesTab() {
  const body = document.getElementById("fb_admin_tab_body");
  if (!body || state.role !== "superadmin") return;
  body.innerHTML = `
    <div class="fb-admin-notice">부관리자로 임명하면 인증 딱지·비밀 채팅·게시글 관리·일반 유저 계정 밴 권한이 부여됩니다.</div>
    <div class="fb-field-block">
      <label class="fb-field-label">닉네임 검색 또는 UID 직접 입력으로 부관리자 임명</label>
      <div class="fb-inline-row">
        <input type="text" id="fb_role_search_inp" class="fb-input" placeholder="유저 닉네임 검색 또는 UID 붙여넣기" onkeydown="if(event.key==='Enter'){event.preventDefault(); searchUserForSubAdmin();}">
        <button type="button" class="fb-secondary-btn" onclick="searchUserForSubAdmin()">검색</button>
      </div>
      <div id="fb_role_search_results" class="fb-role-list" style="margin-top:8px;"></div>
    </div>
    <div class="fb-field-block" style="margin-top:12px;">
      <label class="fb-field-label">현재 임명된 공식 부관리자 목록</label>
      <div id="fb_current_subadmins_list" class="fb-role-list">불러오는 중...</div>
    </div>`;
  await refreshCurrentSubAdminsList();
}

async function refreshCurrentSubAdminsList() {
  const wrap = document.getElementById("fb_current_subadmins_list");
  if (!wrap) return;
  try {
    const snap = await getDocs(collection(db, "roles"));
    const items = [];
    snap.forEach(d => { if (d.data().role === "subadmin") items.push({ uid: d.id, ...d.data() }); });
    state.adminRolesList = items;
    wrap.innerHTML = !items.length ? `<div class="fb-empty-hint">현재 임명된 부관리자가 없습니다.</div>`
      : items.map(it => `
        <div class="fb-role-row">
          <div class="fb-role-info">
            <div style="display:flex; align-items:center; gap:6px;">${window.getShkRoleBadgeHtml("subadmin", true)}<strong>${esc(it.nickname || "부관리자")}</strong></div>
            <code class="fb-role-uid">${esc(it.uid)}</code>
          </div>
          <button type="button" class="fb-danger-mini-btn" onclick="revokeSubAdminRole('${escJs(it.uid)}','${escJs(it.nickname || '')}')">권한 해제</button>
        </div>`).join("");
  } catch (e) { wrap.innerHTML = `<div class="fb-empty-hint">목록을 불러오지 못했습니다.</div>`; }
}

window.searchUserForSubAdmin = async function() {
  const qRaw = (document.getElementById("fb_role_search_inp")?.value || "").trim();
  const wrap = document.getElementById("fb_role_search_results");
  if (!wrap || !qRaw) return;
  wrap.innerHTML = `<div class="fb-empty-hint">검색 중...</div>`;
  try {
    const matches = [];
    const directSnap = await getDoc(doc(db, "profiles", qRaw));
    if (directSnap.exists()) matches.push({ uid: directSnap.id, ...directSnap.data() });
    else {
      const snap = await getDocs(query(collection(db, "profiles"), limit(200)));
      const qLow = qRaw.toLowerCase();
      snap.forEach(d => { const dt = d.data(); if ((dt.nicknameLower || "").includes(qLow) || d.id === qRaw) matches.push({ uid: d.id, ...dt }); });
    }
    if (!matches.length) {
      wrap.innerHTML = /^[A-Za-z0-9]{20,}$/.test(qRaw)
        ? `<div class="fb-role-row"><div class="fb-role-info"><strong>UID 직접 지정</strong><code class="fb-role-uid">${esc(qRaw)}</code></div><button type="button" class="fb-primary-mini-btn" onclick="grantSubAdminRole('${esc(qRaw)}','부관리자')">부관리자 임명</button></div>`
        : `<div class="fb-empty-hint">일치하는 가입 유저가 없습니다.</div>`;
      return;
    }
    wrap.innerHTML = matches.slice(0, 8).map(u => {
      const isMeSuper = u.uid === state.uid && state.role === "superadmin";
      const isAlreadySub = state.adminRolesList.some(r => r.uid === u.uid);
      const btnHtml = isMeSuper ? `<span class="shk-role-badge is-super is-compact">총괄</span>`
        : (isAlreadySub ? `<button type="button" class="fb-danger-mini-btn" onclick="revokeSubAdminRole('${escJs(u.uid)}','${escJs(u.nickname || '')}')">해제</button>`
        : `<button type="button" class="fb-primary-mini-btn" onclick="grantSubAdminRole('${escJs(u.uid)}','${escJs(u.nickname || '')}')">부관리자 임명</button>`);
      return `<div class="fb-role-row"><div class="fb-role-info"><strong>${esc(u.nickname || "사용자")}</strong><code class="fb-role-uid">${esc(u.uid)}</code></div>${btnHtml}</div>`;
    }).join("");
  } catch (e) { wrap.innerHTML = `<div class="fb-empty-hint">검색 오류</div>`; }
};

window.grantSubAdminRole = async function(targetUid, targetNick) {
  if (state.role !== "superadmin" || !targetUid) return;
  try {
    await setDoc(doc(db, "roles", targetUid), { role: "subadmin", nickname: targetNick || "부관리자", grantedBy: state.uid, grantedAt: Date.now() });
    if (typeof window.shkSyncRtdbRole === "function") window.shkSyncRtdbRole(targetUid, "subadmin");
    toast("부관리자 임명 완료", `[${targetNick || targetUid}]님께 권한을 부여했습니다.`);
    await refreshCurrentSubAdminsList(); searchUserForSubAdmin();
  } catch (e) { toast("권한 부여 실패"); }
};

window.revokeSubAdminRole = async function(targetUid, targetNick) {
  if (state.role !== "superadmin" || !targetUid) return;
  if (!confirm(`[${targetNick || targetUid}]님의 부관리자 권한을 해제할까요?`)) return;
  try {
    await deleteDoc(doc(db, "roles", targetUid));
    if (typeof window.shkSyncRtdbRole === "function") window.shkSyncRtdbRole(targetUid, null);
    toast("권한 해제 완료");
    await refreshCurrentSubAdminsList();
  } catch (e) { toast("권한 해제 실패"); }
};

// ==================== 7. 상단 1번 탭 [게시판] (상단 슬림 길드 배너 + 하단 길드 구인·구직 / 자유·질문 / 유저 공략) ====================
function normalizeBoardTab(tab) {
  if (tab === "recruit" || tab === "guide") return tab;
  return "free";
}
function getBoardColName(boardKey) {
  if (boardKey === "guide") return "board_guide";
  if (boardKey === "recruit") return "board_recruit";
  return "board_free";
}

function bootCommunityOnce() {
  if (state.commBootPromise) return state.commBootPromise;
  const tab = normalizeBoardTab(state.commTab);

  state.commBootPromise = (async () => {
    try {
      // 1) 인증·권한 확인 + IP 밴 체크 + 기본 게시판 글 선로딩을 백그라운드 병렬 처리 (중간 깜빡임 없음)
      const postsPrefetch = loadBoardPosts(tab, false, false, true);
      await Promise.all([authInitPromise, checkClientIpBan()]);

      if (window.shkIsCommunityBlocked()) {
        state.commBooted = true;
        renderCommunityShell();
        return;
      }

      // 2) 권한 확정 후 길드 배너와 게시글 로딩 완료까지 대기
      await Promise.all([
        loadGuildBanners(false, true),
        postsPrefetch
      ]);

      // 3) 모든 데이터 준비 완료 후 단 1회 일괄 표시
      state.commBooted = true;
      renderCommunityShell();
    } finally {
      state.commBootPromise = null;
    }
  })();

  return state.commBootPromise;
}

window.openCommunityHub = async function(subTab = null) {
  if (window._shkSkipNextHubOpen) return;
  const targetTab = subTab ? normalizeBoardTab(subTab) : normalizeBoardTab(state.commTab);

  // 최초 로딩 중 중복 호출은 기존 부팅 작업에 합류 (다중 새로고침 차단)
  if (!state.commBooted) {
    state.commTab = targetTab;
    return bootCommunityOnce();
  }

  const tabChanged = (state.commTab !== targetTab);
  const wasViewingPost = Boolean(state.openPost);
  state.commTab = targetTab;
  state.openPost = null;
  state.replyTarget = null;

  if (window.shkIsCommunityBlocked()) {
    renderCommunityShell();
    return;
  }

  const hasShell = Boolean(document.getElementById("comm_content_area") && document.getElementById("comm_guild_banner_slot"));
  if (!hasShell) {
    renderCommunityShell();
  } else if (tabChanged || wasViewingPost) {
    renderCommunityBoardShellOnly();
  }

  if (!state.commLoaded.guild) {
    await loadGuildBanners(false, true);
    renderGuildBannerArea();
  }
  if (!state.commLoaded[targetTab]) {
    loadBoardPosts(targetTab, false);
  }
  state.bannerHoverPaused = false;
  const existingTrack = document.getElementById("guild_carousel_track");
  if (existingTrack && state.bannerViewMode === "carousel") {
    if (state.bannerAutoPlay && !state.bannerTimer) {
      startGuildBannerAutoSlide(Number(existingTrack.dataset.total || 0));
    }
    requestAnimationFrame(fitGuildBannerTexts);
  }
};

window.switchCommunitySubTab = function(subTab) {
  const nextTab = normalizeBoardTab(subTab);
  if (state.commTab === nextTab && !state.openPost) return;
  state.commTab = nextTab;
  state.openPost = null;
  state.replyTarget = null;
  if (window.shkIsCommunityBlocked()) {
    renderCommunityShell();
    return;
  }
  if (document.getElementById("comm_board_main_card")) {
    renderCommunityBoardShellOnly();
  } else {
    renderCommunityShell();
  }
  loadBoardPosts(state.commTab, false);
};

function buildCommunityBoardCardInnerHtml(t) {
  const subLabel = t === "guide"
    ? "유저 공략 · 팁 공유 게시판 (최대 5,000자)"
    : (t === "recruit"
      ? "유저 길드원 모집 · 길드 구함 홍보 게시판 (최대 1,500자)"
      : "자유로운 소통 · 세팅 질문 게시판 (최대 1,500자)");
  const rightBtn = `
    ${isAdminNow() ? `<button type="button" class="comm-write-btn is-gold" onclick="openCommunityWriteModal('${t}', true)">+ 공지 쓰기</button>` : ""}
    <button type="button" class="comm-write-btn" onclick="openCommunityWriteModal('${t}', false)">글쓰기</button>`;

  return `
    <div class="comm-radio-switch is-3tabs" role="tablist">
      <button type="button" class="comm-radio-btn ${t === 'recruit' ? 'active' : ''}" onclick="switchCommunitySubTab('recruit')">길드 구인 · 구직</button>
      <button type="button" class="comm-radio-btn ${t === 'free' ? 'active' : ''}" onclick="switchCommunitySubTab('free')">자유 · 질문 게시판</button>
      <button type="button" class="comm-radio-btn ${t === 'guide' ? 'active' : ''}" onclick="switchCommunitySubTab('guide')">유저 공략 게시판</button>
    </div>
    <div class="comm-action-bar">
      <div class="comm-sub-desc">${subLabel} · 읽기는 누구나 가능, 글·댓글은 로그인 후 작성</div>
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; flex-shrink:0;">
        <button type="button" class="comm-refresh-btn" onclick="refreshCurrentCommunityTab()">새로고침</button>
        ${rightBtn}
      </div>
    </div>
    <div id="comm_content_area"></div>`;
}

function renderCommunityBoardShellOnly() {
  const card = document.getElementById("comm_board_main_card");
  if (!card) { renderCommunityShell(); return; }
  card.innerHTML = buildCommunityBoardCardInnerHtml(normalizeBoardTab(state.commTab));
  renderCommunityContentArea();
}

function renderCommunityShell() {
  const root = document.getElementById("mode_community_container");
  if (!root) return;

  if (window.shkIsCommunityBlocked()) {
    const rsn = state.ipBanned ? state.ipBanReason : state.uidBanReason;
    root.innerHTML = `
      <div class="card comm-main-card" style="border-left-color:#f43f5e; text-align:center; padding:34px 18px;">
        <div style="font-size:17px; font-weight:900; color:#fda4af; margin-bottom:8px;">커뮤니티 이용이 정지되었습니다</div>
        <div style="font-size:13px; color:#cbd5e1; line-height:1.6;">
          블랙리스트에 등재되어 게시판 및 채팅 기능을 열람·작성할 수 없습니다.<br>
          사유: <strong>${esc(rsn || "운영 정책 위반")}</strong><br>
          <span style="color:#7dd3fc;">(시뮬레이터 · 도우미 · 공략 · 계산기 기능은 정상 이용 가능합니다)</span>
        </div>
      </div>`;
    return;
  }

  const t = normalizeBoardTab(state.commTab);
  root.innerHTML = `
    <div id="comm_guild_banner_slot" class="comm-guild-top-slot"></div>
    <div id="comm_board_main_card" class="card comm-main-card">${buildCommunityBoardCardInnerHtml(t)}</div>`;

  renderGuildBannerArea();
  renderCommunityContentArea();
}

window.refreshCurrentCommunityTab = function() {
  state.openPost = null;
  state.replyTarget = null;
  loadBoardPosts(normalizeBoardTab(state.commTab), true);
};

function renderGuildBannerArea() {
  const slot = document.getElementById("comm_guild_banner_slot");
  if (!slot) return;
  renderGuildBannerListView(slot);
}

function renderCommunityContentArea() {
  const area = document.getElementById("comm_content_area");
  if (!area) return;
  if (state.openPost) { renderPostDetailView(area); return; }
  renderBoardPostListView(area, normalizeBoardTab(state.commTab));
}

async function loadBoardPosts(boardKey, force = false, loadMore = false, silent = false) {
  if (!force && !loadMore && state.commLoaded[boardKey]) {
    if (!silent) renderCommunityContentArea();
    return;
  }
  if (!force && !loadMore && state.commInFlight[boardKey]) {
    return state.commInFlight[boardKey];
  }
  const colName = getBoardColName(boardKey);
  const area = !silent ? document.getElementById("comm_content_area") : null;
  if (!loadMore && area) area.innerHTML = `<div class="comm-loading">게시글을 불러오는 중...</div>`;

  const job = (async () => {
    try {
      const constraints = [orderBy("createdAt", "desc"), limit(PAGE_SIZE)];
      if (loadMore && state.lastDoc[boardKey]) constraints.push(startAfter(state.lastDoc[boardKey]));
      const [snap, pinnedSnap] = await Promise.all([
        getDocs(query(collection(db, colName), ...constraints)),
        !loadMore ? getDocs(query(collection(db, colName), where("pinned", "==", true))) : Promise.resolve(null)
      ]);
      const fetched = [];
      snap.forEach(d => fetched.push({ id: d.id, ...d.data() }));
      state.lastDoc[boardKey] = snap.docs[snap.docs.length - 1] || state.lastDoc[boardKey];
      state.hasMore[boardKey] = snap.docs.length === PAGE_SIZE;

      if (loadMore) {
        const ids = new Set(state.posts[boardKey].map(x => x.id));
        fetched.forEach(x => { if (!ids.has(x.id)) state.posts[boardKey].push(x); });
      } else {
        const merged = [], seen = new Set();
        if (pinnedSnap) pinnedSnap.forEach(d => { seen.add(d.id); merged.push({ id: d.id, ...d.data() }); });
        fetched.forEach(x => { if (!seen.has(x.id)) { seen.add(x.id); merged.push(x); } });
        state.posts[boardKey] = merged;
      }
      state.commLoaded[boardKey] = true;
      if (!silent) renderCommunityContentArea();
    } catch (err) {
      if (!silent && area) area.innerHTML = `<div class="comm-empty">게시글을 불러오지 못했습니다.</div>`;
    } finally {
      state.commInFlight[boardKey] = null;
    }
  })();

  if (!loadMore) state.commInFlight[boardKey] = job;
  return job;
}
window.loadMoreBoardPosts = (k) => loadBoardPosts(k, true, true);

function renderBoardPostListView(area, boardKey) {
  const raw = state.posts[boardKey] || [];
  if (!state.commLoaded[boardKey]) { area.innerHTML = `<div class="comm-loading">게시글을 불러오는 중...</div>`; return; }
  if (!raw.length) { area.innerHTML = `<div class="comm-empty">아직 등록된 글이 없습니다. 첫 글을 남겨보세요!</div>`; return; }
  const list = [...raw].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.clientTs || 0) - (a.clientTs || 0));

  area.innerHTML = `<div class="comm-post-list">${list.map(p => {
    const cCnt = Number(p.commentCount || 0);
    return `
      <div class="comm-post-row ${p.pinned ? 'is-pinned' : ''}" onclick="openCommunityPostDetail('${boardKey}','${esc(p.id)}')">
        <div class="comm-post-title-line">
          ${p.pinned ? `<span class="comm-pin-badge">${FB_SVG.pin} 공지</span>` : ""}
          ${p.tag ? `<span class="comm-cat-pill">${esc(p.tag)}</span>` : ""}
          <span class="comm-post-title">${esc(p.title)}</span>
          ${cCnt > 0 ? `<span class="comm-cmt-cnt">[${cCnt}]</span>` : ""}
        </div>
        <div class="comm-post-meta">
          ${window.getShkRoleBadgeHtml(p.role, true)}
          <span class="comm-author">${esc(p.nickname || "유저")}</span>${window.getShkGuildTagHtml(p.guild)}
          <span class="comm-dot">·</span>
          <span>${esc(fmtDateShort(p.clientTs))}</span>
          <span class="comm-dot">·</span>
          <span>조회 ${Number(p.viewCount || 0).toLocaleString()}</span>
        </div>
      </div>`;
  }).join("")}</div>${state.hasMore[boardKey] ? `<button type="button" class="comm-more-btn" onclick="loadMoreBoardPosts('${boardKey}')">이전 글 더보기</button>` : ""}`;
}

async function recordPostViewOnce(boardKey, postId, postObj) {
  const cacheKey = `${boardKey}_${postId}`;
  if (state.viewedPosts.has(cacheKey)) return;
  state.viewedPosts.add(cacheKey);

  let viewerKey = "";
  if (state.uid) {
    viewerKey = `u_${state.uid}`;
  } else {
    const ipHash = await getClientIpHash();
    if (!ipHash) return;
    viewerKey = `ip_${ipHash}`;
  }

  const colName = getBoardColName(boardKey);
  try {
    const vRef = doc(db, colName, postId, "views", viewerKey);
    const vSnap = await getDoc(vRef);
    if (!vSnap.exists()) {
      await setDoc(vRef, { ts: Date.now() });
      await updateDoc(doc(db, colName, postId), { viewCount: increment(1) }).catch(() => {});
      postObj.viewCount = Number(postObj.viewCount || 0) + 1;
      if (state.openPost && state.openPost.post.id === postId) renderCommunityContentArea();
    }
  } catch (e) {}
}

window.openCommunityPostDetail = async function(boardKey, postId) {
  const colName = getBoardColName(boardKey);
  let post = (state.posts[boardKey] || []).find(x => x.id === postId);
  if (!post) {
    try {
      const pSnap = await getDoc(doc(db, colName, postId));
      if (!pSnap.exists()) { toast("게시글 없음", "삭제되었거나 존재하지 않는 게시글입니다."); return; }
      post = { id: pSnap.id, ...pSnap.data() };
    } catch (e) { return; }
  }
  state.openPost = { board: boardKey, post, comments: null };
  state.replyTarget = null;
  renderCommunityContentArea();
  recordPostViewOnce(boardKey, postId, post);

  try {
    const snap = await getDocs(query(collection(db, colName, postId, "comments"), orderBy("createdAt", "asc"), limit(150)));
    const cmts = [];
    snap.forEach(d => cmts.push({ id: d.id, ...d.data() }));
    if (state.openPost && state.openPost.post.id === postId) { state.openPost.comments = cmts; renderCommunityContentArea(); }
  } catch (e) {
    if (state.openPost && state.openPost.post.id === postId) { state.openPost.comments = []; renderCommunityContentArea(); }
  }
};
window.closeCommunityPostDetail = function() {
  state.openPost = null;
  state.replyTarget = null;
  const t = normalizeBoardTab(state.commTab);
  if (!state.commLoaded[t]) loadBoardPosts(t, false);
  else renderCommunityContentArea();
};

window.openCommentReplyForm = function(parentId, replyToNick = "", replyToUid = "") {
  if (!state.user) { openFbAuthModal(); return; }
  if (!isEmailVerifiedNow()) { openFbVerifyEmailModal("답글 작성"); return; }
  if (!state.nickSet) { openFbFirstNickModal(); return; }

  if (state.replyTarget && state.replyTarget.parentId === parentId && state.replyTarget.replyToUid === replyToUid) {
    state.replyTarget = null;
  } else {
    state.replyTarget = { parentId, replyToNick, replyToUid };
  }
  renderCommunityContentArea();
  if (state.replyTarget) {
    setTimeout(() => document.getElementById("comm_reply_inp")?.focus(), 40);
  }
};

window.cancelCommentReplyForm = function() {
  state.replyTarget = null;
  renderCommunityContentArea();
};

function canDeleteTarget(targetUid, targetRole) {
  if (!state.user) return false;
  if (state.role === "superadmin") return true;
  if (state.role === "subadmin" && (targetRole || "user") === "user") return true;
  return targetUid === state.uid;
}

function renderPostDetailView(area) {
  const { board, post, comments } = state.openPost;
  const canDelPost = canDeleteTarget(post.uid, post.role);
  const canPin = state.role === "superadmin" || (state.role === "subadmin" && post.role !== "superadmin");

  let commentsHtml = "";
  if (comments === null) {
    commentsHtml = `<div class="comm-loading">댓글 불러오는 중...</div>`;
  } else if (!comments.length) {
    commentsHtml = `<div class="comm-empty" style="padding:16px;">아직 댓글이 없습니다.</div>`;
  } else {
    // 디시인사이드식 1단 스레드 그룹화 (원댓글 + 하위 답글)
    const topList = [];
    const topIds = new Set();
    const repliesMap = new Map();

    comments.forEach(c => {
      if (c.parentId) {
        if (!repliesMap.has(c.parentId)) repliesMap.set(c.parentId, []);
        repliesMap.get(c.parentId).push(c);
      } else {
        topList.push(c);
        topIds.add(c.id);
      }
    });
    // 원댓글이 삭제되고 답글만 남은 경우 자리 유지
    repliesMap.forEach((_, pid) => {
      if (!topIds.has(pid)) topList.push({ id: pid, _deletedPlaceholder: true });
    });

    commentsHtml = topList.map(c => {
      const replies = repliesMap.get(c.id) || [];
      const isReplyingHere = Boolean(state.replyTarget && state.replyTarget.parentId === c.id);

      const parentHtml = c._deletedPlaceholder
        ? `<div class="comm-cmt-deleted">삭제된 댓글입니다.</div>`
        : `
          <div class="comm-cmt-head">
            <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
              ${window.getShkRoleBadgeHtml(c.role, true)}
              <strong>${esc(c.nickname || "유저")}</strong>${window.getShkGuildTagHtml(c.guild)}
              <span class="comm-cmt-time">${esc(fmtDateFull(c.clientTs))}</span>
            </div>
            <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
              <button type="button" class="comm-reply-btn ${isReplyingHere ? 'is-active' : ''}" onclick="openCommentReplyForm('${escJs(c.id)}','${escJs(c.nickname || '')}','${escJs(c.uid || '')}')">답글</button>
              ${window.shkRenderModActionBtns(c.uid, c.nickname, c.role)}
              ${canDeleteTarget(c.uid, c.role) ? `<button type="button" class="fb-chat-del" onclick="deleteCommunityComment('${board}','${escJs(post.id)}','${escJs(c.id)}')">삭제</button>` : ""}
            </div>
          </div>
          <div class="comm-cmt-text is-clickable" onclick="openCommentReplyForm('${escJs(c.id)}','${escJs(c.nickname || '')}','${escJs(c.uid || '')}')" title="클릭하여 답글 달기">${esc(c.text)}</div>`;

      const repliesHtml = replies.length ? `
        <div class="comm-reply-list">
          ${replies.map(r => `
            <div class="comm-reply-item">
              <div class="comm-cmt-head">
                <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                  <span class="comm-reply-arrow">↳</span>
                  ${window.getShkRoleBadgeHtml(r.role, true)}
                  <strong>${esc(r.nickname || "유저")}</strong>${window.getShkGuildTagHtml(r.guild)}
                  <span class="comm-cmt-time">${esc(fmtDateFull(r.clientTs))}</span>
                </div>
                <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                  <button type="button" class="comm-reply-btn" onclick="openCommentReplyForm('${escJs(c.id)}','${escJs(r.nickname || '')}','${escJs(r.uid || '')}')">답글</button>
                  ${window.shkRenderModActionBtns(r.uid, r.nickname, r.role)}
                  ${canDeleteTarget(r.uid, r.role) ? `<button type="button" class="fb-chat-del" onclick="deleteCommunityComment('${board}','${escJs(post.id)}','${escJs(r.id)}')">삭제</button>` : ""}
                </div>
              </div>
              <div class="comm-cmt-text is-clickable" onclick="openCommentReplyForm('${escJs(c.id)}','${escJs(r.nickname || '')}','${escJs(r.uid || '')}')">${r.replyToNick ? `<span class="comm-reply-to-tag">@${esc(r.replyToNick)}</span> ` : ""}${esc(r.text)}</div>
            </div>`).join("")}
        </div>` : "";

      const inlineFormHtml = isReplyingHere ? `
        <div class="comm-reply-form-box">
          <div class="comm-reply-form-head">
            <span>↳ <strong>${esc(state.replyTarget.replyToNick || "댓글")}</strong>님에게 답글 작성 (참여자 전원에게 알람 발송)</span>
            <button type="button" class="fb-chat-del" onclick="cancelCommentReplyForm()">취소</button>
          </div>
          <form onsubmit="event.preventDefault(); submitCommunityComment('${board}','${esc(post.id)}','${esc(c.id)}');" class="comm-cmt-form">
            <input type="text" id="comm_reply_inp" class="fb-input" ${isAdminNow() ? "" : 'maxlength="300"'} placeholder="답글을 입력하세요..." oninput="shkOnTextGuardInput(this)" autocomplete="off">
            <button type="submit" id="comm_reply_btn" class="fb-primary-btn" style="width:auto; padding:0 14px; flex-shrink:0;">등록</button>
          </form>
        </div>` : "";

      return `<div class="comm-cmt-item">${parentHtml}${repliesHtml}${inlineFormHtml}</div>`;
    }).join("");
  }

  const cmtFormHtml = !state.user
    ? `<div class="comm-login-gate" onclick="openFbAuthModal()">댓글을 작성하려면 <strong>로그인</strong>이 필요합니다. (클릭하여 로그인)</div>`
    : (!isEmailVerifiedNow()
      ? `<div class="comm-login-gate" onclick="openFbVerifyEmailModal('댓글 작성')">댓글을 작성하려면 <strong>이메일 인증</strong>이 필요합니다. (클릭하여 인증 안내)</div>`
      : `<form onsubmit="event.preventDefault(); submitCommunityComment('${board}','${esc(post.id)}', null);" class="comm-cmt-form">
          <input type="text" id="comm_cmt_inp" class="fb-input" ${isAdminNow() ? "" : 'maxlength="300"'} placeholder="댓글을 입력하세요${isAdminNow() ? ' (관리자 제한 없음)' : ' (최대 300자)'}..." oninput="shkOnTextGuardInput(this)" autocomplete="off">
          <button type="submit" id="comm_cmt_btn" class="fb-primary-btn" style="width:auto; padding:0 16px; flex-shrink:0;">등록</button>
        </form>`);

  area.innerHTML = `
    <div class="comm-detail-wrap">
      <div class="comm-detail-top">
        <button type="button" class="comm-back-btn" onclick="closeCommunityPostDetail()">← 목록으로</button>
        <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
          ${window.shkRenderModActionBtns(post.uid, post.nickname, post.role)}
          ${canPin ? `<button type="button" class="comm-mini-act" onclick="toggleCommunityPostPin('${board}','${esc(post.id)}')">${post.pinned ? '공지 해제' : '공지 고정'}</button>` : ""}
          ${canDelPost ? `<button type="button" class="fb-danger-mini-btn" onclick="deleteCommunityPost('${board}','${esc(post.id)}')">글 삭제</button>` : ""}
        </div>
      </div>
      <div class="comm-detail-head">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
          ${post.pinned ? `<span class="comm-pin-badge">${FB_SVG.pin} 공지</span>` : ""}
          ${post.tag ? `<span class="comm-cat-pill">${esc(post.tag)}</span>` : ""}
        </div>
        <h3 class="comm-detail-title">${esc(post.title)}</h3>
        <div class="comm-post-meta" style="margin-top:6px;">
          ${window.getShkRoleBadgeHtml(post.role, false)}
          <span class="comm-author">${esc(post.nickname || "유저")}</span>${window.getShkGuildTagHtml(post.guild)}
          <span class="comm-dot">·</span>
          <span>${esc(fmtDateFull(post.clientTs))}</span>
          <span class="comm-dot">·</span>
          <span>조회 ${Number(post.viewCount || 0).toLocaleString()}</span>
        </div>
      </div>
      <div class="comm-detail-body">${esc(post.body)}</div>
      <div class="comm-cmt-section">
        <div class="comm-cmt-title">댓글 ${comments ? comments.length : Number(post.commentCount || 0)} <span style="font-size:11px; color:#94a3b8; font-weight:600; margin-left:4px;">(댓글 클릭 시 답글 작성)</span></div>
        <div class="comm-cmt-list">${commentsHtml}</div>
        ${cmtFormHtml}
      </div>
    </div>`;
}

window.openCommunityWriteModal = function(boardKey, forceNotice = false) {
  if (window.shkIsCommunityBlocked()) { showBannedKickModal("이용 제한", state.ipBanReason || state.uidBanReason); return; }
  if (!state.user) { openFbAuthModal(); return; }
  if (!isEmailVerifiedNow()) { openFbVerifyEmailModal("게시글 작성"); return; }
  if (!state.nickSet) { openFbFirstNickModal(); return; }
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  const isGuide = boardKey === "guide", isRecruit = boardKey === "recruit", admin = isAdminNow(), maxBody = isGuide ? 5000 : 1500;
  const baseTags = isGuide
    ? ["공략", "세팅", "팁", "실험/데이터"]
    : (isRecruit ? ["길드원 모집", "길드 구함", "합병/문의"] : ["자유", "질문", "자랑", "건의"]);
  const tags = admin ? (forceNotice ? ["공지", ...baseTags] : [...baseTags, "공지"]) : baseTags;
  const modalTitle = forceNotice && admin
    ? "상단 공지글 작성"
    : (isGuide ? "유저 공략 작성" : (isRecruit ? "길드 구인 · 구직 글쓰기" : "자유 · 질문 글쓰기"));

  ov.innerHTML = `
    <div class="fb-modal-card fb-admin-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">${modalTitle}</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <form onsubmit="event.preventDefault(); submitCommunityPost('${boardKey}');" class="fb-form-stack">
        <div class="fb-inline-row">
          <select id="comm_write_tag" class="fb-input" style="width:115px; flex-shrink:0;" onchange="if(this.value==='공지'){const c=document.getElementById('comm_write_pinned');if(c)c.checked=true;}">
            ${tags.map(t => `<option value="${t}">${t}</option>`).join("")}
          </select>
          <input type="text" id="comm_write_title" class="fb-input" ${admin ? 'minlength="1"' : 'minlength="2" maxlength="50"'} placeholder="${admin ? '제목 (관리자 제한 없음)' : '제목 (2~50자)'}" oninput="shkOnTextGuardInput(this)" required>
        </div>
        <textarea id="comm_write_body" class="fb-textarea" ${admin ? 'minlength="1"' : `minlength="2" maxlength="${maxBody}"`} rows="${isGuide ? 11 : 7}" placeholder="${admin ? '내용을 입력하세요 (관리자 · 공지글 글자수 제한 없음)' : `내용을 입력하세요 (최대 ${maxBody.toLocaleString()}자)`}" oninput="shkOnTextGuardInput(this); updateCommBodyCounter(${admin ? 0 : maxBody});" required></textarea>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; color:#94a3b8;">
          ${admin ? `<label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer; color:#fbbf24; font-weight:800;"><input type="checkbox" id="comm_write_pinned" ${forceNotice ? 'checked' : ''}> 상단 공지 고정</label>` : `<span>도배·동일 내용 중복 등록·욕설은 자동 차단됩니다.</span>`}
          <span id="comm_body_cnt">${admin ? '0자 (무제한)' : `0 / ${maxBody.toLocaleString()}자`}</span>
        </div>
        <div id="comm_write_err" class="fb-err-msg"></div>
        <button type="submit" id="comm_write_submit" class="fb-primary-btn">게시글 등록</button>
      </form>
    </div>`;
  ov.classList.add("show");
};

window.updateCommBodyCounter = function(maxLen) {
  const len = (document.getElementById("comm_write_body")?.value || "").length;
  const el = document.getElementById("comm_body_cnt");
  if (el) el.innerText = maxLen > 0 ? `${len.toLocaleString()} / ${maxLen.toLocaleString()}자` : `${len.toLocaleString()}자 (무제한)`;
};

window.submitCommunityPost = async function(boardKey) {
  if (!state.user || !state.nickSet) return;
  if (!isEmailVerifiedNow()) { openFbVerifyEmailModal("게시글 작성"); return; }
  const now = Date.now(), admin = isAdminNow();
  const errEl = document.getElementById("comm_write_err");
  if (errEl) errEl.innerText = "";

  const isGuide = boardKey === "guide", maxBody = isGuide ? 5000 : 1500;
  const tag = document.getElementById("comm_write_tag")?.value || "";
  const title = (document.getElementById("comm_write_title")?.value || "").trim();
  const body = (document.getElementById("comm_write_body")?.value || "").trim();
  const pinned = admin && Boolean(document.getElementById("comm_write_pinned")?.checked);

  if (!title || (!admin && (title.length < 2 || title.length > 50))) { if (errEl) errEl.innerText = "제목은 2~50자로 입력해 주세요."; return; }
  if (!body || (!admin && (body.length < 2 || body.length > maxBody))) { if (errEl) errEl.innerText = `내용은 2~${maxBody.toLocaleString()}자로 입력해 주세요.`; return; }

  if (!admin && (window.shkCheckForbiddenWord(title) || window.shkCheckForbiddenWord(body))) {
    alert("금지된 단어가 포함되어 글을 등록할 수 없습니다.");
    if (errEl) errEl.innerText = "욕설 또는 외설적인 표현이 감지되었습니다.";
    await window.shkReportSpamStrike("금지어 게시글 등록 시도", `제목: ${title.slice(0, 30)}`, boardKey);
    return;
  }

  if (!admin) {
    if (now - state.lastPostTs < POST_COOLDOWN_MS) {
      const rem = Math.ceil((POST_COOLDOWN_MS - (now - state.lastPostTs)) / 1000);
      if (errEl) errEl.innerText = `도배 방지 쿨타임 적용 중입니다 (${rem}초 남음).`;
      await window.shkReportSpamStrike("게시글 연속 도배 시도", `쿨타임 중 반복 시도 (${boardKey})`, boardKey);
      return;
    }
    state.recentPostTimes = state.recentPostTimes.filter(t => now - t < 10 * 60 * 1000);
    if (state.recentPostTimes.length >= 3) {
      if (errEl) errEl.innerText = "10분 내 최대 3개까지만 작성할 수 있습니다.";
      await window.shkReportSpamStrike("단시간 다량 도배 시도", "10분 내 4회 이상 글 작성 시도", boardKey);
      return;
    }

    const normContent = `${title}\n${body}`.replace(/\s+/g, " ").trim().toLowerCase();
    const contentHash = await sha256Hex(normContent);
    const localDup = loadRecentPostHashes().some(x => x.h === contentHash);
    const boardDup = (state.posts[boardKey] || []).some(p =>
      `${p.title || ""}\n${p.body || ""}`.replace(/\s+/g, " ").trim().toLowerCase() === normContent
    );
    if (localDup || boardDup) {
      if (errEl) errEl.innerText = "동일한 내용의 글은 중복해서 올릴 수 없습니다.";
      await window.shkReportSpamStrike("동일 내용 중복 글 시도", `제목: ${title.slice(0, 30)}`, boardKey);
      return;
    }
    saveRecentPostHash(contentHash);
  }

  const btn = document.getElementById("comm_write_submit");
  if (btn) { btn.disabled = true; btn.innerText = "등록 중..."; }
  try {
    const colName = getBoardColName(boardKey);
    await addDoc(collection(db, colName), {
      uid: state.uid, nickname: state.nickname, guild: state.guild || "없음", role: state.role,
      tag, title, body, pinned, commentCount: 0, viewCount: 0, clientTs: now, createdAt: serverTimestamp()
    });
    state.lastPostTs = now;
    state.recentPostTimes.push(now);
    closeFbModal(true);
    toast("게시글 등록 완료");
    await loadBoardPosts(boardKey, true, false);
  } catch (err) {
    if (errEl) errEl.innerText = "등록에 실패했습니다. 권한 또는 차단 상태를 확인해 주세요.";
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = "게시글 등록"; }
  }
};

window.submitCommunityComment = async function(boardKey, postId, parentId = null) {
  if (!state.user) { openFbAuthModal(); return; }
  if (!isEmailVerifiedNow()) { openFbVerifyEmailModal("댓글 작성"); return; }
  if (!state.nickSet) { openFbFirstNickModal(); return; }
  const now = Date.now(), admin = isAdminNow();
  const isReply = Boolean(parentId);
  const inp = document.getElementById(isReply ? "comm_reply_inp" : "comm_cmt_inp");
  const rawTxt = (inp?.value || "").trim();
  const text = admin ? rawTxt : rawTxt.slice(0, 300);
  if (!text) return;

  if (!admin && window.shkCheckForbiddenWord(text)) {
    alert("금지된 단어가 포함되어 댓글을 등록할 수 없습니다.");
    await window.shkReportSpamStrike("금지어 댓글 시도", text.slice(0, 40), boardKey);
    return;
  }
  if (!admin) {
    if (now - state.lastCommentTs < COMMENT_COOLDOWN_MS) {
      toast("댓글 쿨타임", "5초 후 다시 작성해 주세요.");
      await window.shkReportSpamStrike("댓글 연속 도배 시도", "5초 쿨타임 반복 위반", boardKey);
      return;
    }
    state.recentCommentTimes = state.recentCommentTimes.filter(t => now - t < 60 * 1000);
    if (state.recentCommentTimes.length >= 5) {
      toast("도배 방지 제한", "1분 내 최대 5개 댓글만 작성 가능합니다.");
      await window.shkReportSpamStrike("댓글 다량 도배 시도", "1분 내 6회 이상 댓글 시도", boardKey);
      return;
    }
    const lastCmt = (state.openPost?.comments || []).slice(-1)[0];
    if (lastCmt && lastCmt.uid === state.uid && lastCmt.text.trim() === text && (lastCmt.parentId || null) === (parentId || null)) {
      toast("중복 댓글 차단", "동일한 댓글을 연속으로 등록할 수 없습니다.");
      await window.shkReportSpamStrike("동일 댓글 중복 시도", text.slice(0, 40), boardKey);
      return;
    }
  }

  const btn = document.getElementById(isReply ? "comm_reply_btn" : "comm_cmt_btn");
  if (btn) btn.disabled = true;
  const colName = getBoardColName(boardKey);
  const replyToNick = isReply ? String(state.replyTarget?.replyToNick || "").slice(0, 20) : "";
  const replyToUid = isReply ? String(state.replyTarget?.replyToUid || "") : "";

  try {
    const cmtPayload = {
      uid: state.uid,
      nickname: state.nickname,
      guild: state.guild || "없음",
      role: state.role,
      text,
      clientTs: now,
      createdAt: serverTimestamp()
    };
    if (isReply) {
      cmtPayload.parentId = parentId;
      if (replyToNick) cmtPayload.replyToNick = replyToNick;
    }

    const ref = await addDoc(collection(db, colName, postId, "comments"), cmtPayload);
    await updateDoc(doc(db, colName, postId), { commentCount: increment(1) }).catch(() => {});

    // ★ 알람 대상자 수집: 게시글 작성자 + (대댓글 시) 원댓글 작성자 & 해당 댓글 스레드 참여자 전원
    const targetPost = state.openPost?.post;
    const allCmts = state.openPost?.comments || [];
    const recipientMap = new Map(); // uid -> kind ("comment" | "reply")

    if (targetPost && targetPost.uid && targetPost.uid !== state.uid) {
      recipientMap.set(targetPost.uid, isReply ? "reply" : "comment");
    }
    if (isReply) {
      const parentCmt = allCmts.find(c => c.id === parentId);
      if (parentCmt && parentCmt.uid && parentCmt.uid !== state.uid) {
        recipientMap.set(parentCmt.uid, "reply");
      }
      if (replyToUid && replyToUid !== state.uid) {
        recipientMap.set(replyToUid, "reply");
      }
      allCmts.forEach(c => {
        if (c.parentId === parentId && c.uid && c.uid !== state.uid) {
          recipientMap.set(c.uid, "reply");
        }
      });
    }

    const notifJobs = Array.from(recipientMap.entries()).map(([toUid, kind]) =>
      addDoc(collection(db, "user_notifications", toUid, "items"), {
        board: boardKey,
        postId,
        postTitle: String(targetPost?.title || "게시글").slice(0, 60),
        commentText: text.slice(0, 80),
        fromUid: state.uid,
        fromNick: state.nickname || "유저",
        fromGuild: state.guild || "없음",
        kind,
        read: false,
        clientTs: now,
        createdAt: serverTimestamp()
      }).catch(err => console.warn("[Notif Send Error]", toUid, err))
    );
    Promise.allSettled(notifJobs);

    state.lastCommentTs = now;
    state.recentCommentTimes.push(now);
    state.replyTarget = null;
    if (inp) inp.value = "";
    if (state.openPost && state.openPost.post.id === postId) {
      state.openPost.post.commentCount = Number(state.openPost.post.commentCount || 0) + 1;
      state.openPost.comments = [
        ...(state.openPost.comments || []),
        { id: ref.id, uid: state.uid, nickname: state.nickname, guild: state.guild || "없음", role: state.role, text, parentId: isReply ? parentId : null, replyToNick, clientTs: now }
      ];
      renderCommunityContentArea();
    }
  } catch (err) {
    console.error("[Comment Submit Error]", err);
    toast("댓글 등록 실패", "Firestore 보안 규칙 또는 네트워크를 확인해 주세요.");
  } finally {
    if (btn) btn.disabled = false;
  }
};

window.deleteCommunityComment = async function(boardKey, postId, commentId) {
  if (!confirm("이 댓글을 삭제하시겠습니까?")) return;
  const colName = getBoardColName(boardKey);
  try {
    await deleteDoc(doc(db, colName, postId, "comments", commentId));
    await updateDoc(doc(db, colName, postId), { commentCount: increment(-1) }).catch(() => {});
    if (state.openPost && state.openPost.post.id === postId) {
      state.openPost.post.commentCount = Math.max(0, Number(state.openPost.post.commentCount || 1) - 1);
      state.openPost.comments = (state.openPost.comments || []).filter(c => c.id !== commentId);
      renderCommunityContentArea();
    }
    toast("댓글 삭제 완료");
  } catch (e) { toast("삭제 실패", "권한이 없습니다."); }
};

window.toggleCommunityPostPin = async function(boardKey, postId) {
  if (!isAdminNow() || !state.openPost) return;
  const colName = getBoardColName(boardKey);
  const nextPin = !state.openPost.post.pinned;
  try {
    await updateDoc(doc(db, colName, postId), { pinned: nextPin });
    state.openPost.post.pinned = nextPin;
    renderCommunityContentArea();
    toast(nextPin ? "공지 고정 완료" : "공지 고정 해제");
  } catch (e) { toast("변경 실패"); }
};

window.deleteCommunityPost = async function(boardKey, postId) {
  if (!confirm("이 게시글을 삭제하시겠습니까?")) return;
  const colName = getBoardColName(boardKey);
  try {
    await deleteDoc(doc(db, colName, postId));
    state.posts[boardKey] = (state.posts[boardKey] || []).filter(p => p.id !== postId);
    state.openPost = null;
    state.replyTarget = null;
    renderCommunityContentArea();
    toast("게시글 삭제 완료");
  } catch (e) { toast("삭제 실패", "권한이 없습니다."); }
};

// ==================== 8. 길드 모집 배너 (GitHub 이미지 경로 연동 · AI 프롬프트 안내 · 총괄 모집 인원) ====================
const GUILD_APPLY_TEMPLATE = `@겨울눈사람 길드 배너 등록 신청합니다!
- 길드명: 
- 한 줄 소개 / 가입 조건 (60자 내외 권장): 
- 모집 인원: (예: 0/3명)
- 가입 문의 오픈채팅 링크: (선택)
※ 배너 이미지(권장 900×300 ~ 1200×400px, 가로 3:1 비율) 함께 첨부`;

window.copyGuildApplyTemplate = function() {
  const done = () => toast("신청 양식 복사 완료", "단톡에 붙여넣어 @겨울눈사람 태그 후 배너 이미지와 함께 보내주세요.");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(GUILD_APPLY_TEMPLATE).then(done).catch(() => {
      if (typeof window.copyTextToClipboardSafe === "function") window.copyTextToClipboardSafe(GUILD_APPLY_TEMPLATE, ok => { if (ok) done(); });
    });
  } else if (typeof window.copyTextToClipboardSafe === "function") {
    window.copyTextToClipboardSafe(GUILD_APPLY_TEMPLATE, ok => { if (ok) done(); });
  }
};

window.openGuildBannerApplyModal = function() {
  state.modalLocked = false;
  const ov = ensureFbModalShell();
  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">길드 모집 배너 등록 안내</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc" style="margin-bottom:10px;">
        단톡방에서 <strong style="color:#fde047;">@겨울눈사람</strong>을 태그하고 아래 양식과 <strong>배너 이미지</strong>를 함께 올려주시면 확인 후 등록해 드립니다.
      </div>
      <div class="fb-profile-summary" style="margin-bottom:11px;">
        <div style="font-size:11.5px; line-height:1.6;">
          • <strong>권장 배너 규격:</strong> 가로형 <code>900 × 300px</code> ~ <code>1200 × 400px</code> (3:1 비율 · PNG/JPG)<br>
          • <strong>제작 팁:</strong> 상세 가입 조건은 오른쪽 텍스트로 별도 표시되므로, 이미지에는 <strong>길드명·로고 등 큰 요소 위주</strong>로 넣어주시면 가장 선명합니다.<br>
          • <strong>인원 변경·모집 마감:</strong> 단톡에 <strong>@겨울눈사람</strong> 태그로 말씀해 주시면 즉시 수정·가리기 처리됩니다.
        </div>
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:5px;">
        <label class="fb-field-label" style="margin:0;">단톡 접수 양식</label>
        <button type="button" class="guild-prompt-copy-btn" onclick="copyGuildApplyTemplate()">양식 복사</button>
      </div>
      <pre class="guild-prompt-pre" style="margin-bottom:12px;">${esc(GUILD_APPLY_TEMPLATE)}</pre>
      <div class="fb-action-row">
        <a href="https://open.kakao.com/o/gUIl1N4h" target="_blank" rel="noopener noreferrer" class="fb-primary-btn" style="text-align:center; text-decoration:none; background:#fee500; border-color:#eab308; color:#3c1e1e;">정보 소통 단톡방 바로가기 ➔</a>
        <button type="button" class="fb-secondary-btn" onclick="closeFbModal()" style="flex-shrink:0;">닫기</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

function buildGuildAskMiniBtnHtml() {
  return `
    <button type="button" class="guild-ask-mini-btn" onclick="openGuildBannerApplyModal()" title="길드 모집 배너 등록 방법 보기">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;">
        <path d="M12 2.5L4.5 5.6v5.4c0 4.7 3.1 8.5 7.5 9.8 4.4-1.3 7.5-5.1 7.5-9.8V5.6L12 2.5z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M12 8.2v6.6M8.7 11.5h6.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      </svg>
      <span>길드원을 구하시나요?</span>
      <span class="guild-ask-arrow">›</span>
    </button>`;
}

async function loadGuildBanners(force = false, silent = false) {
  if (!force && state.commLoaded.guild) {
    if (!silent) renderGuildBannerArea();
    return;
  }
  if (!force && state.commInFlight.guild) {
    return state.commInFlight.guild;
  }
  const area = !silent ? document.getElementById("comm_guild_banner_slot") : null;
  if (area) area.innerHTML = `<div class="comm-loading" style="padding:14px;">길드 모집 배너를 불러오는 중...</div>`;

  const job = (async () => {
    try {
      const q = isAdminNow() ? collection(db, "guild_banners") : query(collection(db, "guild_banners"), where("hidden", "==", false));
      const snap = await getDocs(q);
      const items = [];
      snap.forEach(d => items.push({ id: d.id, ...d.data() }));
      items.sort((a, b) => (Number(a.order ?? 999) - Number(b.order ?? 999)) || ((b.clientTs || 0) - (a.clientTs || 0)));
      state.banners = items;
      state.commLoaded.guild = true;
      if (!silent) renderGuildBannerArea();
    } catch (err) {
      if (!silent && area) area.innerHTML = `<div class="guild-car-toolbar">${buildGuildAskMiniBtnHtml()}</div>`;
    } finally {
      state.commInFlight.guild = null;
    }
  })();

  state.commInFlight.guild = job;
  return job;
}

function stopGuildBannerAutoSlide() {
  if (state.bannerTimer) {
    clearInterval(state.bannerTimer);
    state.bannerTimer = null;
  }
}

function getGuildPlayBtnHtml() {
  const paused = !state.bannerAutoPlay;
  const icon = paused
    ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
    : `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1"/><rect x="13.5" y="4" width="4.5" height="16" rx="1"/></svg>`;
  return `${icon}<span>${paused ? "자동재생" : "일시정지"}</span>`;
}

function syncGuildBannerPlayBtnUI() {
  const btn = document.getElementById("guild_car_play_btn");
  if (!btn) return;
  btn.innerHTML = getGuildPlayBtnHtml();
  btn.classList.toggle("is-paused", !state.bannerAutoPlay);
  btn.title = state.bannerAutoPlay ? "자동 슬라이드 일시정지" : "자동 슬라이드 다시 재생";
}

function startGuildBannerAutoSlide(totalCount) {
  stopGuildBannerAutoSlide();
  const cnt = Number(totalCount || document.getElementById("guild_carousel_track")?.dataset.total || 0);
  if (cnt < 2 || state.bannerViewMode !== "carousel" || !state.bannerAutoPlay) return;
  state.bannerTimer = setInterval(() => {
    const track = document.getElementById("guild_carousel_track");
    if (!track || !track.isConnected) {
      stopGuildBannerAutoSlide();
      return;
    }
    // 타 탭 이동으로 숨겨진 동안에는 타이머를 끄지 않고 대기
    if (track.offsetParent === null) return;
    if (state.bannerHoverPaused || document.visibilityState !== "visible") return;
    window.moveGuildBannerSlide(1, false);
  }, 8000);
}

// 본문 텍스트가 박스 높이를 넘길 경우 폰트·줄간격을 자동 조절해 깔끔하게 맞춤
function fitGuildBannerTexts() {
  const isHorizontalCarousel = window.innerWidth > 860 && state.bannerViewMode === "carousel";
  const wraps = document.querySelectorAll("#comm_guild_banner_slot .guild-banner-desc-wrap");
  if (!wraps.length) return;

  const steps = [
    { fs: 13, lh: 1.52 },
    { fs: 12.5, lh: 1.46 },
    { fs: 12, lh: 1.40 },
    { fs: 11.5, lh: 1.35 },
    { fs: 11, lh: 1.30 },
    { fs: 10.5, lh: 1.26 }
  ];

  wraps.forEach(wrap => {
    const desc = wrap.querySelector(".guild-banner-desc");
    if (!desc) return;
    wrap.classList.remove("is-scrollable");
    desc.style.fontSize = "";
    desc.style.lineHeight = "";

    if (!isHorizontalCarousel) return;
    const availH = wrap.clientHeight;
    if (!availH) return;

    let fitted = false;
    for (const st of steps) {
      desc.style.fontSize = `${st.fs}px`;
      desc.style.lineHeight = String(st.lh);
      if (desc.scrollHeight <= availH + 2) {
        fitted = true;
        break;
      }
    }
    if (!fitted) wrap.classList.add("is-scrollable");
  });
}

if (!window._shkGuildBannerEventsBound) {
  window._shkGuildBannerEventsBound = true;
  let _gbResizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(_gbResizeTimer);
    _gbResizeTimer = setTimeout(fitGuildBannerTexts, 120);
  });
  window.addEventListener("blur", () => { state.bannerHoverPaused = false; });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") state.bannerHoverPaused = false;
  });
}

function updateGuildBannerSlideDOM() {
  const track = document.getElementById("guild_carousel_track");
  if (!track) return;
  const total = Number(track.dataset.total || 0);
  if (total <= 0) return;
  state.bannerSlideIdx = ((state.bannerSlideIdx % total) + total) % total;
  track.style.transform = `translate3d(-${state.bannerSlideIdx * 100}%, 0, 0)`;

  const cntEl = document.getElementById("guild_carousel_counter");
  if (cntEl) cntEl.innerText = `${state.bannerSlideIdx + 1} / ${total}`;
  document.querySelectorAll("#guild_carousel_dots .guild-car-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === state.bannerSlideIdx);
  });
}

window.moveGuildBannerSlide = function(delta, resetTimer = true) {
  const track = document.getElementById("guild_carousel_track");
  const total = Number(track?.dataset.total || 0);
  if (total < 2) return;
  state.bannerSlideIdx = ((state.bannerSlideIdx + delta) % total + total) % total;
  updateGuildBannerSlideDOM();
  if (resetTimer && state.bannerAutoPlay) startGuildBannerAutoSlide(total);
};

window.goGuildBannerSlide = function(idx) {
  state.bannerSlideIdx = idx;
  updateGuildBannerSlideDOM();
  const track = document.getElementById("guild_carousel_track");
  if (state.bannerAutoPlay) startGuildBannerAutoSlide(Number(track?.dataset.total || 0));
};

window.toggleGuildBannerAutoPlay = function() {
  state.bannerAutoPlay = !state.bannerAutoPlay;
  state.bannerHoverPaused = false;
  syncGuildBannerPlayBtnUI();
  const track = document.getElementById("guild_carousel_track");
  if (state.bannerAutoPlay) startGuildBannerAutoSlide(Number(track?.dataset.total || 0));
  else stopGuildBannerAutoSlide();
};

window.toggleGuildBannerViewMode = function() {
  state.bannerViewMode = state.bannerViewMode === "carousel" ? "grid" : "carousel";
  state.bannerHoverPaused = false;
  renderGuildBannerArea();
};

window.setGuildBannerHover = function(paused) {
  state.bannerHoverPaused = Boolean(paused);
};

window.toggleGuildBannerAdminMode = function() {
  if (!isAdminNow()) return;
  state.bannerAdminOpen = !state.bannerAdminOpen;
  state.bannerSlideIdx = 0;
  renderGuildBannerArea();
};

function buildGuildBannerCardHtml(b, isSuper) {
  const linkOk = isSafeUrl(b.contactUrl);
  const recTar = Math.max(0, parseInt(b.recruitTarget, 10) || 0);
  const recCur = Math.max(0, Math.min(recTar || 999, parseInt(b.recruitCurrent, 10) || 0));
  const isFull = recTar > 0 && recCur >= recTar;
  const pct = recTar > 0 ? Math.min(100, Math.round((recCur / recTar) * 100)) : 0;

  const superRecCtrls = isSuper ? (
    recTar > 0
      ? `<div class="guild-rec-ctrls">
          <span class="guild-admin-rec-txt">인원 ${recCur}/${recTar}</span>
          <button type="button" class="guild-rec-step-btn" onclick="stepGuildBannerRecruit('${esc(b.id)}', -1)" ${recCur <= 0 ? 'disabled' : ''}>-</button>
          <button type="button" class="guild-rec-step-btn" onclick="stepGuildBannerRecruit('${esc(b.id)}', 1)" ${recCur >= recTar ? 'disabled' : ''}>+</button>
          <button type="button" class="comm-mini-act" onclick="promptGuildBannerTarget('${esc(b.id)}')">목표</button>
        </div>`
      : `<button type="button" class="comm-mini-act" onclick="promptGuildBannerTarget('${esc(b.id)}')">+ 인원 설정</button>`
  ) : "";

  const adminBtns = (isAdminNow() && state.bannerAdminOpen) ? `
    <div class="guild-banner-admin-bar">
      <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
        ${b.hidden ? `<span class="guild-hidden-pill">숨김됨</span>` : `<span class="guild-live-pill">공개중</span>`}
        ${superRecCtrls}
      </div>
      <div style="display:flex; align-items:center; gap:5px;">
        <button type="button" class="comm-mini-act" onclick="toggleGuildBannerHidden('${esc(b.id)}', ${!b.hidden})">${b.hidden ? '보이기' : '가리기'}</button>
        <button type="button" class="comm-mini-act" onclick="openGuildBannerEditor('${esc(b.id)}')">수정</button>
        <button type="button" class="fb-danger-mini-btn" onclick="deleteGuildBanner('${escJs(b.id)}','${escJs(b.guildName)}')">삭제</button>
      </div>
    </div>` : "";

  const statusPillHtml = recTar > 0
    ? `<span class="guild-promo-status ${isFull ? 'is-full' : ''}">${isFull ? '모집 완료' : `${recTar - recCur}자리 남음`}</span>`
    : "";

  // 카톡 가입 문의 버튼: 길드명 우측 상단에 컴팩트 필 버튼으로 배치
  const applyBtnHtml = linkOk
    ? `<a href="${esc(b.contactUrl)}" target="_blank" rel="noopener noreferrer" class="guild-apply-link guild-apply-top-btn" onclick="setGuildBannerHover(false)"><svg width="14" height="14" viewBox="0 0 24 24" fill="#3c1e1e" style="flex-shrink:0;"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.84 5.31 4.62 6.73l-.95 3.49c-.08.28.24.51.49.35l4.16-2.76c.55.08 1.11.12 1.68.12 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg><span>카톡 가입 문의 →</span></a>`
    : "";

  // 모집 인원 설정이 있는 경우에만 하단 슬림 진행 바 표시
  const progressHtml = recTar > 0 ? `
    <div class="guild-promo-foot is-prog-only">
      <div class="guild-promo-prog">
        <div class="guild-promo-prog-txt">
          <span class="guild-promo-prog-lbl">모집 현황</span>
          <strong class="guild-promo-prog-val ${isFull ? 'is-full' : ''}">${recCur} / ${recTar}명 <span class="guild-promo-prog-pct">(${pct}%)</span></strong>
        </div>
        <div class="guild-promo-track ${pct === 0 ? 'is-zero' : ''}"><div class="guild-promo-fill ${isFull ? 'is-full' : ''}" style="width:${pct}%;"></div></div>
      </div>
    </div>` : "";

  return `
    <div class="guild-banner-card ${b.hidden ? 'is-hidden' : ''}">
      ${adminBtns}
      <div class="guild-promo-row ${b.imageUrl ? 'has-img' : 'no-img'}">
        ${b.imageUrl ? `<div class="guild-promo-media"><img src="${esc(b.imageUrl)}" alt="${esc(b.guildName)} 모집 배너" loading="lazy"></div>` : ""}
        <div class="guild-promo-info">
          <div class="guild-promo-head">
            <div class="guild-promo-title-group">
              <strong class="guild-banner-name">${esc(b.guildName)}</strong>
              ${b.server ? `<span class="comm-cat-pill">${esc(b.server)}</span>` : ""}
              ${statusPillHtml}
            </div>
            ${applyBtnHtml}
          </div>
          ${b.desc ? `<div class="guild-banner-desc-wrap"><div class="guild-banner-desc">${esc(b.desc)}</div></div>` : ""}
          ${progressHtml}
        </div>
      </div>
    </div>`;
}

function renderGuildBannerListView(area) {
  stopGuildBannerAutoSlide();
  state.bannerHoverPaused = false;
  if (!state.commLoaded.guild) {
    area.innerHTML = `<div class="comm-loading" style="padding:14px;">길드 모집 배너를 불러오는 중...</div>`;
    return;
  }

  const askBtnHtml = buildGuildAskMiniBtnHtml();
  const adminOpen = isAdminNow() && state.bannerAdminOpen;
  const adminCtrlBtns = isAdminNow() ? `
    ${adminOpen ? `<button type="button" class="comm-mini-act is-gold-mini" onclick="openGuildBannerEditor()">+ 배너 등록</button>` : ""}
    <button type="button" class="comm-mini-act ${adminOpen ? 'is-admin-on' : ''}" onclick="toggleGuildBannerAdminMode()">${adminOpen ? '관리 닫기' : '관리'}</button>` : "";

  const list = adminOpen ? state.banners : state.banners.filter(b => !b.hidden);
  const commRoot = document.getElementById("mode_community_container");
  if (commRoot) commRoot.classList.toggle("is-no-banner", !list.length);
  if (!list.length) {
    area.innerHTML = `
      <div class="guild-carousel-shell is-slim">
        <div class="guild-car-toolbar">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">${askBtnHtml}</div>
          <div style="display:flex; align-items:center; gap:5px;">${adminCtrlBtns}</div>
        </div>
      </div>`;
    return;
  }

  const isSuper = state.role === "superadmin";
  if (state.bannerSlideIdx >= list.length) state.bannerSlideIdx = 0;

  // 배너 1개일 때
  if (list.length === 1) {
    area.innerHTML = `
      <div class="guild-carousel-shell is-slim">
        <div class="guild-car-toolbar">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">${askBtnHtml}</div>
          <div style="display:flex; align-items:center; gap:5px;">${adminCtrlBtns}</div>
        </div>
        ${buildGuildBannerCardHtml(list[0], isSuper)}
      </div>`;
    requestAnimationFrame(fitGuildBannerTexts);
    return;
  }

  // 전체 펼쳐보기 (2열 그리드)
  if (state.bannerViewMode === "grid") {
    area.innerHTML = `
      <div class="guild-carousel-shell is-slim">
        <div class="guild-car-toolbar">
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
            ${askBtnHtml}
            <span class="guild-car-meta">전체 <strong>${list.length}개</strong></span>
          </div>
          <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
            ${adminCtrlBtns}
            <button type="button" class="comm-mini-act" onclick="toggleGuildBannerViewMode()">슬라이드로 보기</button>
          </div>
        </div>
        <div class="guild-banner-grid">${list.map(b => buildGuildBannerCardHtml(b, isSuper)).join("")}</div>
      </div>`;
    return;
  }

  // 기본값: 상단 와이드 2단 캐러셀 + 툴바 슬라이드/일시정지 컨트롤
  area.innerHTML = `
    <div class="guild-carousel-shell is-slim" onmouseenter="setGuildBannerHover(true)" onmouseleave="setGuildBannerHover(false)">
      <div class="guild-car-toolbar">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          ${askBtnHtml}
        </div>
        <div class="guild-car-toolbar-right">
          <div class="guild-car-stepper" aria-label="배너 슬라이드 이동">
            <button type="button" class="guild-car-step-btn" onclick="moveGuildBannerSlide(-1)" aria-label="이전 배너">‹</button>
            <span id="guild_carousel_counter" class="guild-car-counter">${state.bannerSlideIdx + 1} / ${list.length}</span>
            <button type="button" class="guild-car-step-btn" onclick="moveGuildBannerSlide(1)" aria-label="다음 배너">›</button>
          </div>
          <button type="button" id="guild_car_play_btn" class="comm-mini-act guild-car-play-btn ${!state.bannerAutoPlay ? 'is-paused' : ''}" onclick="toggleGuildBannerAutoPlay()">${getGuildPlayBtnHtml()}</button>
          ${adminCtrlBtns}
          <button type="button" class="comm-mini-act" onclick="toggleGuildBannerViewMode()">전체 보기 (${list.length})</button>
        </div>
      </div>

      <div id="guild_carousel_viewport" class="guild-car-viewport">
        <div id="guild_carousel_track" class="guild-car-track" data-total="${list.length}" style="transform:translate3d(-${state.bannerSlideIdx * 100}%,0,0);">
          ${list.map(b => `<div class="guild-car-slide">${buildGuildBannerCardHtml(b, isSuper)}</div>`).join("")}
        </div>
        <button type="button" class="guild-car-nav is-prev" onclick="moveGuildBannerSlide(-1)" aria-label="이전 배너">‹</button>
        <button type="button" class="guild-car-nav is-next" onclick="moveGuildBannerSlide(1)" aria-label="다음 배너">›</button>
      </div>

      <div id="guild_carousel_dots" class="guild-car-dots">
        ${list.map((b, i) => `<button type="button" class="guild-car-dot ${i === state.bannerSlideIdx ? 'active' : ''}" onclick="goGuildBannerSlide(${i})" title="${esc(b.guildName)}"></button>`).join("")}
      </div>
    </div>`;

  // 모바일 좌우 터치 스와이프 연결
  const vp = document.getElementById("guild_carousel_viewport");
  if (vp) {
    let sx = 0, sy = 0;
    vp.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      state.bannerHoverPaused = true;
    }, { passive: true });
    vp.addEventListener("touchend", e => {
      state.bannerHoverPaused = false;
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        window.moveGuildBannerSlide(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  requestAnimationFrame(fitGuildBannerTexts);
  startGuildBannerAutoSlide(list.length);
}

window.stepGuildBannerRecruit = async function(bannerId, delta) {
  if (state.role !== "superadmin" || !bannerId) return;
  const item = state.banners.find(b => b.id === bannerId);
  if (!item) return;
  const tar = Math.max(0, parseInt(item.recruitTarget, 10) || 0);
  if (tar <= 0) return;
  const cur = Math.max(0, parseInt(item.recruitCurrent, 10) || 0);
  const nextCur = Math.max(0, Math.min(tar, cur + delta));
  if (nextCur === cur) return;
  try {
    await updateDoc(doc(db, "guild_banners", bannerId), { recruitCurrent: nextCur });
    item.recruitCurrent = nextCur;
    renderGuildBannerArea();
    toast("모집 인원 변경", `[${item.guildName}] ${nextCur} / ${tar}명`);
  } catch (e) { toast("변경 실패", "Firestore 규칙을 확인해 주세요."); }
};

window.promptGuildBannerTarget = async function(bannerId) {
  if (state.role !== "superadmin" || !bannerId) return;
  const item = state.banners.find(b => b.id === bannerId);
  if (!item) return;
  const curTar = Math.max(0, parseInt(item.recruitTarget, 10) || 0);
  const ans = prompt(`[${item.guildName}] 총 모집할 길드원 수를 입력하세요.\n(0 입력 시 모집 인원 바 숨김)`, String(curTar || 5));
  if (ans === null) return;
  const nextTar = Math.max(0, Math.min(99, parseInt(ans, 10) || 0));
  const curNow = Math.max(0, parseInt(item.recruitCurrent, 10) || 0);
  const nextCur = nextTar === 0 ? 0 : Math.min(curNow, nextTar);
  try {
    await updateDoc(doc(db, "guild_banners", bannerId), { recruitTarget: nextTar, recruitCurrent: nextCur });
    item.recruitTarget = nextTar;
    item.recruitCurrent = nextCur;
    renderGuildBannerArea();
    toast("모집 목표 설정 완료", nextTar > 0 ? `[${item.guildName}] ${nextCur} / ${nextTar}명` : "모집 인원 표시를 껐습니다.");
  } catch (e) { toast("설정 실패", "Firestore 규칙을 확인해 주세요."); }
};

window.openGuildBannerEditor = function(bannerId = null) {
  if (!isAdminNow()) return;
  state.modalLocked = false;
  state.editingBannerId = bannerId;
  const target = bannerId ? state.banners.find(b => b.id === bannerId) : null;
  const curImg = target ? (target.imageUrl || "") : "";
  const ov = ensureFbModalShell();
  ov.innerHTML = `
    <div class="fb-modal-card fb-admin-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">${target ? "길드 모집 배너 수정" : "길드 모집 배너 등록"}</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <form onsubmit="event.preventDefault(); submitGuildBanner();" class="fb-form-stack">
        <div class="fb-inline-row">
          <input type="text" id="gb_name" class="fb-input" maxlength="30" value="${esc(target?.guildName || '')}" placeholder="길드명 (필수)" required>
          <input type="text" id="gb_server" class="fb-input" style="width:110px; flex-shrink:0;" maxlength="16" value="${esc(target?.server || '')}" placeholder="서버 (예: 29섭)">
        </div>
        <textarea id="gb_desc" class="fb-textarea" rows="3" maxlength="300" placeholder="가입 조건 · 길드 소개 한 줄 요약">${esc(target?.desc || '')}</textarea>
        <div class="fb-inline-row">
          <input type="url" id="gb_link" class="fb-input" value="${esc(target?.contactUrl || '')}" placeholder="오픈채팅방 링크 (https://... 선택)">
          <input type="number" id="gb_order" class="fb-input" style="width:82px; flex-shrink:0;" value="${Number(target?.order ?? 10)}" placeholder="순서">
        </div>
        ${state.role === "superadmin" ? `
        <div class="fb-inline-row">
          <div style="flex:1;">
            <label class="fb-field-label" style="margin-bottom:3px;">구해진 인원 (현재)</label>
            <input type="number" id="gb_rec_cur" class="fb-input" min="0" max="99" value="${Math.max(0, parseInt(target?.recruitCurrent, 10) || 0)}" placeholder="0">
          </div>
          <div style="flex:1;">
            <label class="fb-field-label" style="margin-bottom:3px;">총 모집 인원 (0=표시 안 함)</label>
            <input type="number" id="gb_rec_tar" class="fb-input" min="0" max="99" value="${Math.max(0, parseInt(target?.recruitTarget, 10) || 0)}" placeholder="예: 5">
          </div>
        </div>` : ""}
        <div class="fb-field-block" style="margin-top:4px; margin-bottom:2px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
            <label class="fb-field-label" style="margin:0;">GitHub 배너 이미지 경로</label>
            <button type="button" class="comm-mini-act" onclick="loadGithubGuildBannerFiles()">GitHub 폴더 불러오기</button>
          </div>
          <input type="text" id="gb_url_inp" class="fb-input" value="${esc(curImg)}" placeholder="예: ${GITHUB_BANNER_DIR}/길드명.png" oninput="onGuildBannerUrlInput(this.value)">
          <div id="gb_gh_picker_list" class="gb-gh-picker-list"></div>
          <div id="gb_img_preview" style="margin-top:8px;">
            ${curImg ? `<img src="${esc(curImg)}" style="width:100%; max-height:150px; object-fit:contain; border-radius:8px; border:1px solid #334155;">` : ""}
          </div>
        </div>
        <div id="gb_err_msg" class="fb-err-msg"></div>
        <button type="submit" id="gb_submit_btn" class="fb-primary-btn">${target ? "배너 수정 저장" : "배너 즉시 게시"}</button>
      </form>
    </div>`;
  ov.classList.add("show");
};

window.onGuildBannerUrlInput = function(val) {
  const prev = document.getElementById("gb_img_preview");
  if (!prev) return;
  const s = String(val || "").trim();
  if (!s || s.startsWith("data:")) { prev.innerHTML = ""; return; }
  prev.innerHTML = `<img src="${esc(s)}" style="width:100%; max-height:150px; object-fit:contain; border-radius:8px; border:1px solid #38bdf8;" onerror="this.style.display='none'">`;
};

window.loadGithubGuildBannerFiles = async function() {
  const wrap = document.getElementById("gb_gh_picker_list");
  if (!wrap) return;
  wrap.innerHTML = `<div class="fb-empty-hint" style="padding:8px;">GitHub(${GITHUB_BANNER_REPO}/${GITHUB_BANNER_DIR}) 조회 중...</div>`;
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_BANNER_REPO}/contents/${GITHUB_BANNER_DIR}?ref=main`, {
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!res.ok) {
      const errMsg = res.status === 403
        ? "GitHub API 시간당 요청 한도 초과(403)입니다. 아래 입력칸에 <code>images/guild_banners/파일명.png</code>를 직접 입력해 주세요."
        : `조회 실패 (HTTP ${res.status}) — 저장소 공개 여부 또는 경로(<code>${GITHUB_BANNER_REPO}/${GITHUB_BANNER_DIR}</code>)를 확인하거나 직접 경로를 입력해 주세요.`;
      wrap.innerHTML = `<div class="fb-empty-hint" style="padding:8px; color:#fca5a5;">${errMsg}</div>`;
      return;
    }
    const items = await res.json();
    const imgs = (Array.isArray(items) ? items : []).filter(x => x.type === "file" && /\.(png|jpe?g|webp|gif)$/i.test(x.name));
    if (!imgs.length) {
      wrap.innerHTML = `<div class="fb-empty-hint" style="padding:8px;">폴더에 이미지 파일이 없습니다.</div>`;
      return;
    }
    wrap.innerHTML = imgs.map(it => {
      const rel = `${GITHUB_BANNER_DIR}/${it.name}`;
      return `<button type="button" class="gb-gh-chip" onclick="pickGithubGuildBannerPath('${esc(rel)}')"><img src="${esc(rel)}" onerror="this.src='${esc(it.download_url || '')}'"><span>${esc(it.name)}</span></button>`;
    }).join("");
  } catch (e) {
    wrap.innerHTML = `<div class="fb-empty-hint" style="padding:8px; color:#fca5a5;">네트워크 오류로 목록을 못 불러왔습니다. 경로를 직접 입력해 주세요.</div>`;
  }
};

window.pickGithubGuildBannerPath = function(rel) {
  const inp = document.getElementById("gb_url_inp");
  if (inp) inp.value = rel;
  onGuildBannerUrlInput(rel);
};

window.submitGuildBanner = async function() {
  if (!isAdminNow()) return;
  const guildName = (document.getElementById("gb_name")?.value || "").trim();
  const server = (document.getElementById("gb_server")?.value || "").trim();
  const desc = (document.getElementById("gb_desc")?.value || "").trim();
  const contactUrl = (document.getElementById("gb_link")?.value || "").trim();
  const order = parseInt(document.getElementById("gb_order")?.value || "10", 10) || 10;
  const imageUrl = (document.getElementById("gb_url_inp")?.value || "").trim();
  const errEl = document.getElementById("gb_err_msg");
  if (!guildName) { if (errEl) errEl.innerText = "길드명을 입력해 주세요."; return; }
  if (!imageUrl || imageUrl.startsWith("data:")) { if (errEl) errEl.innerText = "GitHub 이미지 경로(images/...)를 입력해 주세요."; return; }

  const btn = document.getElementById("gb_submit_btn");
  if (btn) { btn.disabled = true; btn.innerText = "저장 중..."; }
  try {
    const payload = { guildName, server, desc, contactUrl, order, imageUrl, updatedBy: state.uid, clientTs: Date.now() };
    if (state.role === "superadmin") {
      const recTar = Math.max(0, Math.min(99, parseInt(document.getElementById("gb_rec_tar")?.value || "0", 10) || 0));
      const recCurRaw = Math.max(0, Math.min(99, parseInt(document.getElementById("gb_rec_cur")?.value || "0", 10) || 0));
      payload.recruitTarget = recTar;
      payload.recruitCurrent = recTar > 0 ? Math.min(recCurRaw, recTar) : 0;
    }
    if (state.editingBannerId) { await updateDoc(doc(db, "guild_banners", state.editingBannerId), payload); toast("길드 배너 수정 완료"); }
    else { await addDoc(collection(db, "guild_banners"), { ...payload, hidden: false, createdAt: serverTimestamp() }); toast("길드 배너 등록 완료"); }
    closeFbModal(true);
    await loadGuildBanners(true);
  } catch (e) { if (errEl) errEl.innerText = "저장에 실패했습니다."; }
  finally { if (btn) { btn.disabled = false; btn.innerText = "저장"; } }
};

window.toggleGuildBannerHidden = async function(bannerId, nextHidden) {
  if (!isAdminNow() || !bannerId) return;
  try {
    await updateDoc(doc(db, "guild_banners", bannerId), { hidden: Boolean(nextHidden) });
    const item = state.banners.find(b => b.id === bannerId);
    if (item) item.hidden = Boolean(nextHidden);
    renderGuildBannerArea();
    toast(nextHidden ? "배너 가리기 완료" : "배너 다시 표시 완료");
  } catch (e) { toast("변경 실패"); }
};

window.deleteGuildBanner = async function(bannerId, guildName) {
  if (!isAdminNow() || !bannerId) return;
  if (!confirm(`[${guildName}] 모집 배너를 영구 삭제하시겠습니까?`)) return;
  try {
    await deleteDoc(doc(db, "guild_banners", bannerId));
    state.banners = state.banners.filter(b => b.id !== bannerId);
    renderGuildBannerArea();
    toast("길드 배너 삭제 완료");
  } catch (e) { toast("삭제 실패"); }
};

// ==================== 8.5. 우측 접이식 댓글 알람 폴더탭 ====================
function ensureNotifDock() {
  let dock = document.getElementById("shk_notif_dock");
  if (!dock) {
    dock = document.createElement("div");
    dock.id = "shk_notif_dock";
    dock.className = "shk-notif-dock";
    dock.innerHTML = `
      <button type="button" id="shk_notif_edge_tab" class="shk-notif-edge-tab" onclick="toggleShkNotifDock()" title="알람 센터 (세팅 변경 · 댓글)">
        <span id="shk_notif_unread_badge" class="shk-chat-unread-badge" style="display:none;">0</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        <span class="shk-notif-tab-txt">알람</span>
      </button>
      <div id="shk_notif_panel" class="shk-notif-panel" role="dialog" aria-label="알람 센터">
        <div class="shk-chat-head">
          <span class="shk-chat-title">알람 센터</span>
          <div style="display:flex; align-items:center; gap:5px;">
            <button type="button" class="comm-mini-act" onclick="markAllShkNotifsRead()">댓글 읽음</button>
            <button type="button" class="shk-chat-close-btn" onclick="toggleShkNotifDock(false)">✕</button>
          </div>
        </div>
        <div id="shk_notif_list" class="shk-notif-list"></div>
      </div>`;
    document.body.appendChild(dock);
  }
  return dock;
}

function getDiagAlertsSafe() {
  return (typeof window.shkGetDiagChanges === "function") ? window.shkGetDiagChanges() : [];
}

function updateNotifBadgeUI() {
  const diagCnt = getDiagAlertsSafe().length;
  const totalCnt = state.notifUnread + diagCnt;
  const txt = totalCnt > 99 ? "99+" : String(totalCnt);
  const show = totalCnt > 0;
  ["shk_notif_unread_badge", "v17_notif_badge"].forEach(id => {
    const b = document.getElementById(id);
    if (!b) return;
    b.style.display = show ? "inline-flex" : "none";
    if (show) b.innerText = txt;
  });
  const topBtn = document.getElementById("v17_notif_btn");
  if (topBtn) {
    topBtn.classList.toggle("is-active", show);
    topBtn.title = diagCnt > 0
      ? `알람 (세팅 변경 ${diagCnt}건 · 댓글 ${state.notifUnread}건)`
      : "알람 센터 (댓글 · 세팅 변경)";
  }
}

window.shkRefreshNotifPanel = function() {
  updateNotifBadgeUI();
  if (state.notifOpen) renderNotifList();
};

function renderNotifList() {
  const wrap = document.getElementById("shk_notif_list");
  if (!wrap) return;

  const diagList = getDiagAlertsSafe();
  let html = "";

  // 1) 상단: 내 세팅 변경 추천 알림 (비로그인 상태에서도 표시)
  if (diagList.length > 0) {
    html += `
      <div class="shk-notif-sec-head is-diag">
        <span style="display:inline-flex; align-items:center; gap:6px;"><i class="shk-red-dot-pulse"></i><strong>세팅 변경 추천 (${diagList.length}건)</strong></span>
        ${diagList.length > 1 ? `<button type="button" class="comm-mini-act" onclick="applyAllRecommendationsToDiag()">전체 확인</button>` : ""}
      </div>
      ${diagList.map(ch => {
        const gainTxt = (ch.deltaLog && typeof window.formatDeltaMultiplierText === "function")
          ? `예상 상승: ${window.formatDeltaMultiplierText(ch.deltaLog)}`
          : "추천 세팅과 불일치 감지";
        return `
          <div class="shk-notif-diag-item">
            <div class="shk-notif-diag-top">
              <strong>${esc(ch.label)}</strong>
              <span class="shk-notif-diag-gain">${esc(gainTxt)}</span>
            </div>
            <div class="shk-notif-diag-actions">
              <button type="button" class="shk-notif-go-btn" onclick="shkGotoDiagChange('${escJs(ch.key)}')">${esc(ch.btnText || "도우미 이동")} →</button>
              <button type="button" class="shk-notif-ok-btn" onclick="confirmSingleDiagChange('${escJs(ch.key)}')">적용 완료 ✓</button>
            </div>
          </div>`;
      }).join("")}`;
  }

  // 2) 하단: 기존 게시글 댓글·답글 알람
  html += `<div class="shk-notif-sec-head"><strong>게시판 댓글 알람${state.notifUnread > 0 ? ` (${state.notifUnread})` : ""}</strong></div>`;
  if (!state.user) {
    html += `<div class="shk-chat-empty" style="padding:18px 12px;">로그인하면 내 게시글에 달린<br>새 댓글 알람을 실시간으로 받습니다.</div>`;
  } else if (!state.notifications.length) {
    html += `<div class="shk-chat-empty" style="padding:18px 12px;">아직 도착한 댓글 알람이 없습니다.</div>`;
  } else {
    html += state.notifications.map(n => `
      <div class="shk-notif-item ${n.read ? 'is-read' : 'is-unread'}" onclick="openShkNotifTarget('${esc(n.id)}','${esc(n.board)}','${esc(n.postId)}')">
        <div class="shk-notif-meta">
          <strong>${esc(n.fromNick || "유저")}</strong>${window.getShkGuildTagHtml(n.fromGuild)}
          <span class="shk-cmsg-time">${esc(fmtDateShort(n.clientTs))}</span>
        </div>
        <div class="shk-notif-post">[${esc(n.postTitle || "게시글")}] ${n.kind === "reply" ? "참여 댓글에 새 답글" : "에 새 댓글"}</div>
        <div class="shk-notif-preview">${esc(n.commentText || "")}</div>
      </div>`).join("");
  }

  wrap.innerHTML = html;
}

window.toggleShkNotifDock = function(forceOpen = null) {
  const dock = ensureNotifDock();
  state.notifOpen = forceOpen === null ? !state.notifOpen : Boolean(forceOpen);
  dock.classList.toggle("is-open", state.notifOpen);
  if (state.notifOpen) renderNotifList();
};

window.openShkNotifTarget = async function(notifId, boardKey, postId) {
  if (state.uid && notifId) {
    updateDoc(doc(db, "user_notifications", state.uid, "items", notifId), { read: true }).catch(() => {});
  }
  window.toggleShkNotifDock(false);
  const targetTab = normalizeBoardTab(boardKey);
  state.commTab = targetTab;
  window._shkSkipNextHubOpen = true;
  if (typeof window.switchMainMode === "function") window.switchMainMode("community");
  window._shkSkipNextHubOpen = false;
  await checkClientIpBan();
  renderCommunityShell();
  if (window.shkIsCommunityBlocked()) return;
  loadGuildBanners(false);
  await window.openCommunityPostDetail(targetTab, postId);
};

window.markAllShkNotifsRead = async function() {
  if (!state.uid) return;
  const unread = state.notifications.filter(n => !n.read);
  await Promise.all(unread.map(n => updateDoc(doc(db, "user_notifications", state.uid, "items", n.id), { read: true }).catch(() => {})));
  toast("알람 확인 완료", "모든 댓글 알람을 읽음 처리했습니다.");
};

function stopNotifListener() {
  if (state.notifUnsub) { state.notifUnsub(); state.notifUnsub = null; }
  state.notifications = [];
  state.notifUnread = 0;
  updateNotifBadgeUI();
  if (state.notifOpen) renderNotifList();
}

function startNotifListener(uid) {
  stopNotifListener();
  ensureNotifDock();
  if (!uid) return;
  let inited = false;
  const q = query(collection(db, "user_notifications", uid, "items"), orderBy("clientTs", "desc"), limit(25));
  state.notifUnsub = onSnapshot(q, (snap) => {
    const arr = [];
    snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    const prevUnread = state.notifUnread;
    state.notifications = arr;
    state.notifUnread = arr.filter(x => !x.read).length;
    if (inited && state.notifUnread > prevUnread && arr[0] && !arr[0].read) {
      const verb = arr[0].kind === "reply" ? "참여 댓글에 답글을 남겼습니다." : "에 댓글을 남겼습니다.";
      toast(arr[0].kind === "reply" ? "새 답글 알람" : "새 댓글 알람", `${arr[0].fromNick}님이 [${arr[0].postTitle}] ${verb}`);
    }
    inited = true;
    updateNotifBadgeUI();
    if (state.notifOpen) renderNotifList();
  }, (err) => {
    console.warn("[Notif Listener Error]", err);
  });
}

// ==================== 9. 인증 상태 리스너 & 초기 보안 검사 ====================
let _authEventCount = 0;

async function proceedAuthenticatedUser(user, justSignedUpOverride = false, isInitialAuth = false) {
  if (document.getElementById("fb_email_input")) closeFbModal(true);

  state.user = user;
  state.uid = user.uid;
  state.syncStatus = "saving";
  renderAuthCornerBar();

  const alreadyHasNick = await loadProfileAndRole(user);

  if (!isAdminNow()) {
    const isIpB = await checkClientIpBan();
    let isUidB = false, uidReason = "";
    try {
      const bSnap = await getDoc(doc(db, "banned_users", user.uid));
      if (bSnap.exists()) { isUidB = true; uidReason = bSnap.data().reason || "운영 정책 위반"; }
    } catch (e) {}

    if (isIpB || isUidB) {
      state.uidBannedSession = isUidB;
      state.uidBanReason = uidReason;
      if (_resolveAuthInit) _resolveAuthInit();
      await signOut(auth);
      showBannedKickModal(isIpB ? "IP 차단 안내" : "계정 이용 정지 안내", isIpB ? state.ipBanReason : uidReason);
      return;
    }

    const justSignedUp = Boolean(justSignedUpOverride || window._shkJustSignedUp);
    window._shkJustSignedUp = false;
    const ipLimitOk = await verifyAndRegisterIpAccountLimit(user, justSignedUp);
    if (!ipLimitOk) {
      if (_resolveAuthInit) _resolveAuthInit();
      if (justSignedUp) { await deleteUser(user).catch(() => signOut(auth)); }
      else { await signOut(auth); }
      alert("동일 IP에서는 최대 2개의 계정까지만 생성할 수 있습니다.\n기존 계정으로 로그인해 주세요.");
      return;
    }
  }

  state.uidBannedSession = false;
  state.uidBanReason = "";

  // 권한·밴 확인 직후 초기 게시판 부팅 신호 해제 (클라우드 동기화보다 먼저 1회 표시)
  const alreadyRenderedBeforeAuth = state.commBooted;
  if (_resolveAuthInit) _resolveAuthInit();

  await syncCloudSpecOnLogin(user.uid, !alreadyHasNick);
  if (!alreadyHasNick) openFbFirstNickModal();
  startAdminListeners();
  startNotifListener(user.uid);

  // 도중에 새로 로그인한 경우(또는 2초 타임아웃 후 늦게 인증된 경우)에만 무음 갱신
  if ((!isInitialAuth || alreadyRenderedBeforeAuth) && state.commBooted && document.getElementById("mode_community_container")?.style.display === "block") {
    state.commLoaded.guild = false;
    await loadGuildBanners(true, true);
    renderCommunityShell();
  }
  window.dispatchEvent(new CustomEvent("shk-auth-changed"));
}

onAuthStateChanged(auth, async (user) => {
  const isInitialAuth = (_authEventCount === 0);
  _authEventCount += 1;

  if (!user) {
    const wasLoggedIn = Boolean(state.uid);
    state.user = null; state.uid = ""; state.nickname = ""; state.guild = ""; state.nickSet = false; state.nickChangeCount = 0;
    state.role = "user"; state.syncStatus = "idle"; state.dirty = false; state.adminUnread = 0; state.pendingConflictData = null;
    state.unverifiedUser = null;
    if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
    stopAdminListeners();
    stopNotifListener();
    renderAuthCornerBar();
    if (_resolveAuthInit) _resolveAuthInit();

    // 최초 비로그인 접속에서는 bootCommunityOnce()가 1회 렌더링하므로 중복 새로고침 생략
    if (!isInitialAuth && wasLoggedIn && state.commBooted && document.getElementById("mode_community_container")?.style.display === "block") {
      state.commLoaded.guild = false;
      if (!window.shkIsCommunityBlocked()) await loadGuildBanners(true, true);
      renderCommunityShell();
    }
    window.dispatchEvent(new CustomEvent("shk-auth-changed"));
    return;
  }

  const isGoogle = (user.providerData || []).some(p => p.providerId === "google.com");
  if (!user.emailVerified && !isGoogle) {
    try {
      await user.reload();
      if (user.emailVerified) await user.getIdToken(true);
    } catch (e) {}
  }

  if (!user.emailVerified && !isGoogle) {
    let isAdm = false;
    try {
      const rSnap = await getDoc(doc(db, "roles", user.uid));
      if (rSnap.exists() && (rSnap.data().role === "superadmin" || rSnap.data().role === "subadmin")) isAdm = true;
    } catch (e) {}

    if (!isAdm) {
      const pendingAction = window._shkAuthActionPending || "";
      window._shkAuthActionPending = "";
      window._shkJustSignedUp = false;
      if (_resolveAuthInit) _resolveAuthInit();
      if (pendingAction === "signup" || pendingAction === "login") {
        state.unverifiedUser = user;
        openFbPendingVerifyModal(user.email, pendingAction === "signup");
      } else {
        await signOut(auth).catch(() => {});
      }
      return;
    }
  }

  window._shkAuthActionPending = "";
  await proceedAuthenticatedUser(user, false, isInitialAuth);
});

// 초기 로드 시 커스텀 금지어 확인 및 첫 화면이 게시판이면 즉시 로드
loadCustomForbiddenWords();
ensureNotifDock();
updateNotifBadgeUI();
renderAuthCornerBar();
if (document.getElementById("mode_community_container")?.style.display === "block") {
  window.openCommunityHub();
} else {
  checkClientIpBan();
}
