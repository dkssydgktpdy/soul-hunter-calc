// ==================== 09. Firebase 인증 · 유휴 자동저장 · 관리자 권한 & 비밀 채팅 ====================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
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

// ★ 첫 로그인 후 프로필창에서 [UID 복사]를 눌러 여기에 본인 UID를 넣어주세요!
const SUPER_ADMIN_UIDS = new Set([
  "여기에_도영님_UID_입력"
]);

const CLOUD_IDLE_DELAY_MS = 12000; // 조작 멈춘 뒤 12초 후 1회만 전송 (무료 쓰기 절약)

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// 공용 네온 SVG 아이콘 (인증 딱지 · UI 전용)
const FB_SVG = {
  user: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.3-3.6 4.2-5.5 7.5-5.5s6.2 1.9 7.5 5.5"/></svg>`,
  logout: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  shield: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M12 2.5L4.5 5.8v5.8c0 4.9 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5 7.5-9.9V5.8L12 2.5z"/></svg>`,
  superBadge: `<svg class="shk-role-ico" viewBox="0 0 24 24" fill="none"><path d="M12 2.2L4.2 5.6v5.7c0 4.8 3.2 8.8 7.8 10.2 4.6-1.4 7.8-5.4 7.8-10.2V5.6L12 2.2z" fill="rgba(245,158,11,0.28)" stroke="#fde047" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 14.8l-.8-5.2 3.1 2.2L12 8l2.2 3.8 3.1-2.2-.8 5.2H7.5z" fill="#fde047" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/></svg>`,
  subBadge: `<svg class="shk-role-ico" viewBox="0 0 24 24" fill="none"><path d="M12 2.2L4.2 5.6v5.7c0 4.8 3.2 8.8 7.8 10.2 4.6-1.4 7.8-5.4 7.8-10.2V5.6L12 2.2z" fill="rgba(56,189,248,0.26)" stroke="#7dd3fc" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.4 12.1l2.4 2.5 4.9-5.1" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  google: `<svg width="16" height="16" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/></svg>`
};

// 공용 인증 딱지 헬퍼 (추후 게시판 · 전체 채팅 어디에서든 동일 사용)
window.getShkRoleBadgeHtml = function(role, compact = false) {
  if (role === "superadmin") {
    return `<span class="shk-role-badge is-super${compact ? ' is-compact' : ''}">${FB_SVG.superBadge}<span>${compact ? '총괄' : '총괄 관리자'}</span></span>`;
  }
  if (role === "subadmin") {
    return `<span class="shk-role-badge is-sub${compact ? ' is-compact' : ''}">${FB_SVG.subBadge}<span>${compact ? '부관리자' : '공식 부관리자'}</span></span>`;
  }
  return "";
};

const state = {
  user: null,
  uid: "",
  nickname: "",
  role: "user", // 'superadmin' | 'subadmin' | 'user'
  syncStatus: "idle", // 'idle' | 'pending' | 'saving' | 'synced' | 'error'
  lastSyncedCode: "",
  lastSyncedAt: "",
  dirty: false,
  idleTimer: null,
  pendingConflictCloudCode: "",
  authMode: "login", // 'login' | 'signup'
  adminTab: "chat",  // 'chat' | 'roles'
  adminChatUnsub: null,
  adminMessages: [],
  adminUnread: 0,
  adminChatInitialized: false,
  adminRolesList: [],
  adminSearchResults: []
};

window.shkAuthState = {
  get user() { return state.user; },
  get uid() { return state.uid; },
  get nickname() { return state.nickname; },
  get role() { return state.role; },
  get isSuperAdmin() { return state.role === "superadmin"; },
  get isAdmin() { return state.role === "superadmin" || state.role === "subadmin"; },
  db,
  auth
};

function esc(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
}

function isInAppBrowser() {
  return /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line/i.test(navigator.userAgent || "");
}

function fmtClock(ts) {
  const d = ts ? new Date(ts) : new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function toast(title, sub = "") {
  if (typeof window.showGlobalCopyToast === "function") {
    window.showGlobalCopyToast(title, sub);
  }
}

// ==================== 1. 배너 좌측 상단 UI 렌더링 ====================
function renderAuthCornerBar() {
  const bar = document.getElementById("fb_auth_corner_bar");
  if (!bar) return;

  if (!state.user) {
    bar.innerHTML = `
      <button type="button" class="fb-corner-login-btn" onclick="openFbAuthModal()">
        ${FB_SVG.user}
        <span>로그인</span>
      </button>`;
    return;
  }

  const isAdmin = state.role === "superadmin" || state.role === "subadmin";
  const dotCls = state.syncStatus === "synced" ? "is-ok"
    : (state.syncStatus === "pending" || state.syncStatus === "saving" ? "is-wait"
    : (state.syncStatus === "error" ? "is-err" : "is-ok"));
  const syncTitle = state.syncStatus === "pending" ? "변경 대기 중 (조작 멈추면 자동 저장)"
    : (state.syncStatus === "saving" ? "클라우드 저장 중..."
    : (state.syncStatus === "error" ? "클라우드 저장 실패"
    : (state.lastSyncedAt ? `클라우드 동기화됨 (${state.lastSyncedAt})` : "클라우드 동기화됨")));

  const unreadBadge = state.adminUnread > 0
    ? `<span class="fb-mini-unread">${state.adminUnread > 99 ? '99+' : state.adminUnread}</span>`
    : "";

  bar.innerHTML = `
    <div class="fb-corner-pill-group">
      <button type="button" class="fb-corner-profile-btn" onclick="openFbProfileModal()" title="${esc(syncTitle)}">
        <span class="fb-sync-dot ${dotCls}"></span>
        ${window.getShkRoleBadgeHtml(state.role, true)}
        <span class="fb-corner-nick">${esc(state.nickname || "사용자")}</span>
      </button>
      ${isAdmin ? `
        <button type="button" class="fb-corner-admin-btn" onclick="openFbAdminModal()" title="관리자 전용 패널 · 비밀 채팅">
          ${FB_SVG.shield}
          <span>관리자</span>
          ${unreadBadge}
        </button>` : ""}
      <button type="button" class="fb-corner-logout-btn" onclick="handleFbLogout()" title="로그아웃">
        ${FB_SVG.logout}
      </button>
    </div>`;
}

// ==================== 2. 유휴 대기(12초) 클라우드 자동 저장 ====================
window.shkNotifyCloudDirty = function(isManual = false) {
  if (!state.user || window._shkCloudSuppressDirty) return;
  state.dirty = true;
  state.syncStatus = "pending";
  renderAuthCornerBar();

  if (state.idleTimer) clearTimeout(state.idleTimer);
  if (isManual) {
    flushCloudSave(true);
    return;
  }
  state.idleTimer = setTimeout(() => {
    state.idleTimer = null;
    flushCloudSave(false);
  }, CLOUD_IDLE_DELAY_MS);
};

async function flushCloudSave(isManual = false) {
  if (!state.user || !state.dirty || window._shkCloudSuppressDirty) return;
  if (typeof window.shkExportAllSlotsCode !== "function") return;

  const code = window.shkExportAllSlotsCode();
  if (!code) return;

  if (!isManual && code === state.lastSyncedCode) {
    state.dirty = false;
    state.syncStatus = "synced";
    renderAuthCornerBar();
    return;
  }

  state.syncStatus = "saving";
  renderAuthCornerBar();

  try {
    const slotNames = (window.shkSlotMeta && window.shkSlotMeta.names)
      ? { ...window.shkSlotMeta.names }
      : { 1: "본계정", 2: "부계정", 3: "3계정" };

    await setDoc(doc(db, "users", state.uid), {
      code,
      slotNames,
      updatedAt: Date.now(),
      ver: "15.2"
    });

    state.lastSyncedCode = code;
    state.lastSyncedAt = fmtClock();
    state.dirty = false;
    state.syncStatus = "synced";
    renderAuthCornerBar();
    if (isManual) toast("클라우드 저장 완료", "어느 기기에서 로그인해도 최신 스펙이 그대로 불러와집니다.");
  } catch (err) {
    console.error("[Firebase Cloud Save Error]", err);
    state.syncStatus = "error";
    renderAuthCornerBar();
    if (isManual) toast("클라우드 저장 실패", "네트워크 또는 Firestore 규칙을 확인해 주세요.");
  }
}

window.forceFbCloudSaveNow = function() {
  state.dirty = true;
  if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
  flushCloudSave(true);
};

// 창 닫기 / 백그라운드 전환 시 미저장 변경분 즉시 1회 플러시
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

// ==================== 3. 로그인 후 프로필 · 권한 · 클라우드 동기화 ====================
async function loadProfileAndRole(user) {
  // 1) 역할 확인
  let role = SUPER_ADMIN_UIDS.has(user.uid) ? "superadmin" : "user";
  if (role !== "superadmin") {
    try {
      const rSnap = await getDoc(doc(db, "roles", user.uid));
      if (rSnap.exists() && rSnap.data().role === "subadmin") role = "subadmin";
    } catch (e) {}
  }
  state.role = role;

  // 2) 공개 닉네임 프로필 로드 (없으면 자동 생성)
  let nick = "";
  try {
    const pSnap = await getDoc(doc(db, "profiles", user.uid));
    if (pSnap.exists() && pSnap.data().nickname) {
      nick = pSnap.data().nickname;
    } else {
      const fallback = (user.displayName || (user.email ? user.email.split("@")[0] : "소헌키유저")).trim().slice(0, 16) || "소헌키유저";
      nick = fallback;
      await setDoc(doc(db, "profiles", user.uid), {
        nickname: nick,
        nicknameLower: nick.toLowerCase(),
        updatedAt: Date.now()
      });
    }
  } catch (e) {
    nick = (user.displayName || "사용자").slice(0, 16);
  }
  state.nickname = nick;
  renderAuthCornerBar();
}

async function syncCloudSpecOnLogin(uid) {
  try {
    const snap = await getDoc(doc(db, "users", uid));
    const localCode = (typeof window.shkExportAllSlotsCode === "function") ? window.shkExportAllSlotsCode() : "";
    const hasLocal = (typeof window.shkHasMeaningfulLocalData === "function") ? window.shkHasMeaningfulLocalData() : false;

    if (snap.exists() && snap.data().code) {
      const cloudData = snap.data();
      const cloudCode = cloudData.code;
      state.lastSyncedCode = cloudCode;
      state.lastSyncedAt = cloudData.updatedAt ? fmtClock(cloudData.updatedAt) : "";

      if (cloudCode === localCode) {
        state.syncStatus = "synced";
        renderAuthCornerBar();
        return;
      }

      if (!hasLocal) {
        // 빈 기기면 묻지 않고 클라우드 데이터 자동 복원
        applyCloudCodeSilently(cloudCode);
        toast("클라우드 스펙 불러오기 완료", "저장된 1~3번 슬롯 세팅이 자동으로 복원되었습니다.");
      } else {
        // 양쪽 모두 데이터가 다르면 충돌 방지 선택창 표시
        state.pendingConflictCloudCode = cloudCode;
        openFbConflictModal(cloudData.updatedAt, cloudData.slotNames);
      }
    } else {
      // 클라우드가 비어 있고 로컬 데이터가 있으면 자동 첫 백업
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
    console.error("[Firebase Cloud Sync Error]", err);
    state.syncStatus = "error";
    renderAuthCornerBar();
  }
}

function applyCloudCodeSilently(cloudCode) {
  if (typeof window.shkImportAllSlotsCodeSilent !== "function") return;
  window._shkCloudSuppressDirty = true;
  try {
    const ok = window.shkImportAllSlotsCodeSilent(cloudCode);
    if (ok) {
      state.lastSyncedCode = cloudCode;
      state.dirty = false;
      state.syncStatus = "synced";
      renderAuthCornerBar();
    }
  } finally {
    setTimeout(() => { window._shkCloudSuppressDirty = false; }, 1600);
  }
}

// ==================== 4. 모달 DOM 팩토리 & 로그인/프로필 UI ====================
function ensureFbModalShell() {
  let ov = document.getElementById("fb_modal_overlay");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "fb_modal_overlay";
    ov.className = "fb-modal-overlay";
    ov.addEventListener("click", e => { if (e.target === ov) closeFbModal(); });
    document.body.appendChild(ov);
  }
  return ov;
}

window.closeFbModal = function() {
  const ov = document.getElementById("fb_modal_overlay");
  if (ov) { ov.classList.remove("show"); ov.innerHTML = ""; }
};

window.openFbAuthModal = function(mode = "login") {
  state.authMode = mode;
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
      <div class="fb-modal-desc">로그인하면 1~3번 슬롯 스펙이 클라우드에 자동 백업되어 PC와 모바일 어디서든 그대로 이어서 쓸 수 있습니다.</div>
      ${inAppWarn}
      <button type="button" class="fb-google-btn" onclick="handleFbGoogleLogin()">
        ${FB_SVG.google}
        <span>Google 계정으로 계속하기</span>
      </button>
      <div class="fb-divider"><span>또는 이메일로 ${isSignUp ? "가입" : "로그인"}</span></div>
      <form onsubmit="event.preventDefault(); handleFbEmailSubmit();" class="fb-form-stack">
        ${isSignUp ? `<input type="text" id="fb_nick_input" class="fb-input" maxlength="16" placeholder="사용할 닉네임 (최대 16자)" autocomplete="nickname">` : ""}
        <input type="email" id="fb_email_input" class="fb-input" placeholder="이메일 주소" autocomplete="email" required>
        <input type="password" id="fb_pw_input" class="fb-input" placeholder="비밀번호 (6자 이상)" autocomplete="${isSignUp ? 'new-password' : 'current-password'}" required>
        <div id="fb_auth_err_msg" class="fb-err-msg"></div>
        <button type="submit" id="fb_email_submit_btn" class="fb-primary-btn">${isSignUp ? "가입하고 시작하기" : "이메일 로그인"}</button>
      </form>
      <div class="fb-switch-row">
        <span>${isSignUp ? "이미 계정이 있으신가요?" : "처음이신가요?"}</span>
        <button type="button" class="fb-link-btn" onclick="openFbAuthModal('${isSignUp ? "login" : "signup"}')">${isSignUp ? "로그인으로 전환" : "이메일 회원가입"}</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

function mapAuthError(code) {
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") return "이메일 또는 비밀번호가 올바르지 않습니다.";
  if (code === "auth/email-already-in-use") return "이미 가입된 이메일입니다. 로그인으로 전환해 주세요.";
  if (code === "auth/weak-password") return "비밀번호는 6자 이상으로 입력해 주세요.";
  if (code === "auth/invalid-email") return "올바른 이메일 형식이 아닙니다.";
  if (code === "auth/popup-closed-by-user") return "로그인 창이 닫혔습니다.";
  if (code === "auth/unauthorized-domain") return "Firebase 승인된 도메인에 현재 주소가 등록되지 않았습니다.";
  return `로그인 오류 (${code || "unknown"})`;
}

window.handleFbGoogleLogin = async function() {
  const errEl = document.getElementById("fb_auth_err_msg");
  if (errEl) errEl.innerText = "";
  try {
    await signInWithPopup(auth, googleProvider);
    closeFbModal();
  } catch (err) {
    if (errEl) errEl.innerText = mapAuthError(err.code);
  }
};

window.handleFbEmailSubmit = async function() {
  const email = (document.getElementById("fb_email_input")?.value || "").trim();
  const pw = document.getElementById("fb_pw_input")?.value || "";
  const nickInp = (document.getElementById("fb_nick_input")?.value || "").trim();
  const errEl = document.getElementById("fb_auth_err_msg");
  const btn = document.getElementById("fb_email_submit_btn");
  if (errEl) errEl.innerText = "";
  if (!email || pw.length < 6) {
    if (errEl) errEl.innerText = "이메일과 6자 이상 비밀번호를 입력해 주세요.";
    return;
  }
  if (btn) { btn.disabled = true; btn.innerText = "처리 중..."; }
  try {
    if (state.authMode === "signup") {
      const cred = await createUserWithEmailAndPassword(auth, email, pw);
      const chosenNick = (nickInp || email.split("@")[0]).slice(0, 16);
      await setDoc(doc(db, "profiles", cred.user.uid), {
        nickname: chosenNick,
        nicknameLower: chosenNick.toLowerCase(),
        updatedAt: Date.now()
      });
    } else {
      await signInWithEmailAndPassword(auth, email, pw);
    }
    closeFbModal();
  } catch (err) {
    if (errEl) errEl.innerText = mapAuthError(err.code);
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = state.authMode === "signup" ? "가입하고 시작하기" : "이메일 로그인"; }
  }
};

window.handleFbLogout = async function() {
  if (state.dirty) await flushCloudSave(false);
  if (state.adminChatUnsub) { state.adminChatUnsub(); state.adminChatUnsub = null; }
  await signOut(auth);
  closeFbModal();
  toast("로그아웃 완료", "로컬 기기 저장 데이터는 그대로 유지됩니다.");
};

// 프로필 & 내 UID 복사 & 닉네임 변경 모달
window.openFbProfileModal = function() {
  if (!state.user) return;
  const ov = ensureFbModalShell();
  const statusTxt = state.syncStatus === "pending" ? "변경 감지됨 (12초 유휴 시 자동 저장)"
    : (state.syncStatus === "saving" ? "클라우드 전송 중..."
    : (state.lastSyncedAt ? `동기화 완료 (${state.lastSyncedAt})` : "동기화 대기"));

  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">내 계정 &amp; 클라우드 동기화</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-profile-summary">
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
          <strong style="font-size:15px;">${esc(state.nickname)}</strong>
          ${window.getShkRoleBadgeHtml(state.role, false)}
        </div>
        <div class="fb-profile-sub">${esc(state.user.email || "연동된 계정")}</div>
        <div class="fb-profile-status">동기화 상태: <strong>${esc(statusTxt)}</strong></div>
      </div>

      <div class="fb-field-block">
        <label class="fb-field-label">표시 닉네임 (게시판 · 채팅 · 프로필 공용)</label>
        <div class="fb-inline-row">
          <input type="text" id="fb_profile_nick_inp" class="fb-input" maxlength="16" value="${esc(state.nickname)}" placeholder="닉네임 (최대 16자)">
          <button type="button" class="fb-secondary-btn" onclick="saveFbProfileNickname()">변경</button>
        </div>
      </div>

      <div class="fb-field-block">
        <label class="fb-field-label">내 계정 고유 ID (UID · 관리자 권한 등록용)</label>
        <div class="fb-uid-box">
          <code id="fb_my_uid_code">${esc(state.uid)}</code>
          <button type="button" class="fb-secondary-btn" onclick="copyFbMyUid()">복사</button>
        </div>
      </div>

      <div class="fb-action-row">
        <button type="button" class="fb-primary-btn" onclick="forceFbCloudSaveNow()">지금 클라우드 저장</button>
        <button type="button" class="fb-danger-btn" onclick="handleFbLogout()">로그아웃</button>
      </div>
    </div>`;
  ov.classList.add("show");
};

window.copyFbMyUid = function() {
  if (!state.uid) return;
  navigator.clipboard.writeText(state.uid).then(() => {
    toast("내 UID 복사 완료", state.uid);
  });
};

window.saveFbProfileNickname = async function() {
  if (!state.user) return;
  const val = (document.getElementById("fb_profile_nick_inp")?.value || "").trim().slice(0, 16);
  if (!val) return;
  try {
    await setDoc(doc(db, "profiles", state.uid), {
      nickname: val,
      nicknameLower: val.toLowerCase(),
      updatedAt: Date.now()
    });
    state.nickname = val;
    renderAuthCornerBar();
    openFbProfileModal();
    toast("닉네임 변경 완료", `[${val}]로 저장되었습니다.`);
  } catch (e) {
    toast("닉네임 저장 실패", "잠시 후 다시 시도해 주세요.");
  }
};

// 기기 간 충돌 방지 선택 모달
function openFbConflictModal(cloudUpdatedAt, cloudSlotNames) {
  const ov = ensureFbModalShell();
  const timeStr = cloudUpdatedAt ? new Date(cloudUpdatedAt).toLocaleString("ko-KR") : "기록 있음";
  const slotStr = cloudSlotNames ? `${cloudSlotNames[1] || '1'} / ${cloudSlotNames[2] || '2'} / ${cloudSlotNames[3] || '3'}` : "1·2·3번 슬롯";

  ov.innerHTML = `
    <div class="fb-modal-card">
      <div class="fb-modal-head">
        <span class="fb-modal-title">클라우드 · 현재 기기 데이터 선택</span>
        <button type="button" class="fb-modal-close" onclick="closeFbModal()">✕</button>
      </div>
      <div class="fb-modal-desc">
        계정에 저장된 스펙과 현재 기기의 스펙이 서로 다릅니다. 어떤 데이터를 사용할지 선택해 주세요.
      </div>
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
  if (choice === "cloud" && state.pendingConflictCloudCode) {
    applyCloudCodeSilently(state.pendingConflictCloudCode);
    toast("클라우드 스펙 적용 완료", "계정에 저장된 1~3번 슬롯 데이터를 불러왔습니다.");
  } else if (choice === "local") {
    state.dirty = true;
    await flushCloudSave(true);
  }
  state.pendingConflictCloudCode = "";
  closeFbModal();
};

// ==================== 5. 관리자 전용 패널 (비밀 채팅창 + 부관리자 임명/해제) ====================
function startAdminChatListener() {
  if (state.adminChatUnsub) { state.adminChatUnsub(); state.adminChatUnsub = null; }
  if (state.role !== "superadmin" && state.role !== "subadmin") return;

  state.adminChatInitialized = false;
  const q = query(collection(db, "admin_chat"), orderBy("createdAt", "desc"), limit(60));
  state.adminChatUnsub = onSnapshot(q, (snap) => {
    const msgs = [];
    snap.forEach(d => msgs.push({ id: d.id, ...d.data() }));
    msgs.reverse();

    const prevLen = state.adminMessages.length;
    const isAdminChatOpen = Boolean(document.getElementById("fb_admin_chat_list"));

    if (state.adminChatInitialized && !isAdminChatOpen && msgs.length > prevLen) {
      const diff = msgs.length - prevLen;
      const latest = msgs[msgs.length - 1];
      if (!latest || latest.uid !== state.uid) {
        state.adminUnread += diff;
        renderAuthCornerBar();
      }
    }
    state.adminMessages = msgs;
    state.adminChatInitialized = true;
    if (isAdminChatOpen) {
      state.adminUnread = 0;
      renderAuthCornerBar();
      renderAdminChatMessages();
    }
  }, (err) => {
    console.warn("[Admin Chat Listener]", err.code);
  });
}

window.openFbAdminModal = function(tab = null) {
  if (state.role !== "superadmin" && state.role !== "subadmin") return;
  if (tab) state.adminTab = tab;
  if (state.adminTab === "roles" && state.role !== "superadmin") state.adminTab = "chat";
  if (state.adminTab === "chat") {
    state.adminUnread = 0;
    renderAuthCornerBar();
  }

  const ov = ensureFbModalShell();
  const isSuper = state.role === "superadmin";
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
        <button type="button" class="fb-admin-tab-btn ${state.adminTab === 'chat' ? 'active' : ''}" onclick="openFbAdminModal('chat')">관리자 비밀 채팅</button>
        ${isSuper ? `<button type="button" class="fb-admin-tab-btn ${state.adminTab === 'roles' ? 'active' : ''}" onclick="openFbAdminModal('roles')">부관리자 임명 · 관리</button>` : ""}
      </div>

      <div id="fb_admin_tab_body"></div>
    </div>`;
  ov.classList.add("show");

  if (state.adminTab === "chat") renderAdminChatTab();
  else renderAdminRolesTab();
};

function renderAdminChatTab() {
  const body = document.getElementById("fb_admin_tab_body");
  if (!body) return;
  body.innerHTML = `
    <div class="fb-admin-notice">총괄 관리자와 임명된 부관리자만 열람·작성할 수 있는 비공개 채널입니다.</div>
    <div id="fb_admin_chat_list" class="fb-admin-chat-list"></div>
    <form onsubmit="event.preventDefault(); sendAdminChatMessage();" class="fb-chat-input-bar">
      <input type="text" id="fb_admin_chat_inp" class="fb-input" maxlength="400" placeholder="관리자 메시지를 입력하세요 (최대 400자)..." autocomplete="off">
      <button type="submit" class="fb-primary-btn" style="width:auto; padding:0 16px; flex-shrink:0;">전송</button>
    </form>`;
  renderAdminChatMessages();
}

function renderAdminChatMessages() {
  const list = document.getElementById("fb_admin_chat_list");
  if (!list) return;
  if (!state.adminMessages.length) {
    list.innerHTML = `<div class="fb-empty-hint">아직 관리자 대화가 없습니다. 첫 메시지를 남겨보세요.</div>`;
    return;
  }
  list.innerHTML = state.adminMessages.map(m => {
    const isMe = m.uid === state.uid;
    const canDel = state.role === "superadmin" || isMe;
    const tStr = m.clientTs ? fmtClock(m.clientTs) : "";
    return `
      <div class="fb-chat-msg ${isMe ? 'is-me' : ''}">
        <div class="fb-chat-meta">
          ${window.getShkRoleBadgeHtml(m.role, true)}
          <strong>${esc(m.nickname || "관리자")}</strong>
          <span class="fb-chat-time">${esc(tStr)}</span>
          ${canDel ? `<button type="button" class="fb-chat-del" onclick="deleteAdminChatMessage('${esc(m.id)}')" title="삭제">삭제</button>` : ""}
        </div>
        <div class="fb-chat-bubble">${esc(m.text)}</div>
      </div>`;
  }).join("");
  list.scrollTop = list.scrollHeight;
}

window.sendAdminChatMessage = async function() {
  if (state.role !== "superadmin" && state.role !== "subadmin") return;
  const inp = document.getElementById("fb_admin_chat_inp");
  const text = (inp?.value || "").trim().slice(0, 400);
  if (!text) return;
  inp.value = "";
  try {
    await addDoc(collection(db, "admin_chat"), {
      uid: state.uid,
      nickname: state.nickname,
      role: state.role,
      text,
      clientTs: Date.now(),
      createdAt: serverTimestamp()
    });
  } catch (err) {
    toast("전송 실패", "관리자 권한 또는 네트워크 상태를 확인해 주세요.");
  }
};

window.deleteAdminChatMessage = async function(msgId) {
  if (!msgId) return;
  try {
    await deleteDoc(doc(db, "admin_chat", msgId));
  } catch (e) {
    toast("삭제 실패", "삭제 권한이 없습니다.");
  }
};

// 총괄 관리자 전용: 부관리자 검색 · 임명 · 해제
async function renderAdminRolesTab() {
  const body = document.getElementById("fb_admin_tab_body");
  if (!body || state.role !== "superadmin") return;
  body.innerHTML = `
    <div class="fb-admin-notice">부관리자로 임명하면 인증 딱지가 표시되고, 관리자 전용 비밀 채팅창에 입장할 수 있습니다.</div>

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
    if (!items.length) {
      wrap.innerHTML = `<div class="fb-empty-hint">현재 임명된 부관리자가 없습니다.</div>`;
      return;
    }
    wrap.innerHTML = items.map(it => `
      <div class="fb-role-row">
        <div class="fb-role-info">
          <div style="display:flex; align-items:center; gap:6px;">
            ${window.getShkRoleBadgeHtml("subadmin", true)}
            <strong>${esc(it.nickname || "부관리자")}</strong>
          </div>
          <code class="fb-role-uid">${esc(it.uid)}</code>
        </div>
        <button type="button" class="fb-danger-mini-btn" onclick="revokeSubAdminRole('${esc(it.uid)}','${esc(it.nickname || '')}')">권한 해제</button>
      </div>`).join("");
  } catch (e) {
    wrap.innerHTML = `<div class="fb-empty-hint">목록을 불러오지 못했습니다.</div>`;
  }
}

window.searchUserForSubAdmin = async function() {
  const qRaw = (document.getElementById("fb_role_search_inp")?.value || "").trim();
  const wrap = document.getElementById("fb_role_search_results");
  if (!wrap || !qRaw) return;
  wrap.innerHTML = `<div class="fb-empty-hint">검색 중...</div>`;

  try {
    const matches = [];
    // 1) UID 직접 일치 확인
    const directSnap = await getDoc(doc(db, "profiles", qRaw));
    if (directSnap.exists()) {
      matches.push({ uid: directSnap.id, ...directSnap.data() });
    } else {
      // 2) 최근 가입 프로필 중 닉네임 부분 일치 검색
      const snap = await getDocs(query(collection(db, "profiles"), limit(200)));
      const qLow = qRaw.toLowerCase();
      snap.forEach(d => {
        const data = d.data();
        if ((data.nicknameLower || "").includes(qLow) || d.id === qRaw) {
          matches.push({ uid: d.id, ...data });
        }
      });
    }

    if (!matches.length) {
      // 프로필 문서가 없더라도 UID 형식(20자 이상 영숫자)이면 직접 임명 버튼 제공
      if (/^[A-Za-z0-9]{20,}$/.test(qRaw)) {
        wrap.innerHTML = `
          <div class="fb-role-row">
            <div class="fb-role-info">
              <strong>UID 직접 지정</strong>
              <code class="fb-role-uid">${esc(qRaw)}</code>
            </div>
            <button type="button" class="fb-primary-mini-btn" onclick="grantSubAdminRole('${esc(qRaw)}','부관리자')">부관리자 임명</button>
          </div>`;
      } else {
        wrap.innerHTML = `<div class="fb-empty-hint">일치하는 가입 유저가 없습니다. 상대방이 최소 1회 로그인했는지 확인해 주세요.</div>`;
      }
      return;
    }

    wrap.innerHTML = matches.slice(0, 8).map(u => {
      const isAlreadySuper = SUPER_ADMIN_UIDS.has(u.uid);
      const isAlreadySub = state.adminRolesList.some(r => r.uid === u.uid);
      const btnHtml = isAlreadySuper
        ? `<span class="shk-role-badge is-super is-compact">총괄</span>`
        : (isAlreadySub
          ? `<button type="button" class="fb-danger-mini-btn" onclick="revokeSubAdminRole('${esc(u.uid)}','${esc(u.nickname || '')}')">해제</button>`
          : `<button type="button" class="fb-primary-mini-btn" onclick="grantSubAdminRole('${esc(u.uid)}','${esc(u.nickname || '')}')">부관리자 임명</button>`);
      return `
        <div class="fb-role-row">
          <div class="fb-role-info">
            <strong>${esc(u.nickname || "사용자")}</strong>
            <code class="fb-role-uid">${esc(u.uid)}</code>
          </div>
          ${btnHtml}
        </div>`;
    }).join("");
  } catch (e) {
    wrap.innerHTML = `<div class="fb-empty-hint">검색 중 오류가 발생했습니다.</div>`;
  }
};

window.grantSubAdminRole = async function(targetUid, targetNick) {
  if (state.role !== "superadmin" || !targetUid) return;
  try {
    await setDoc(doc(db, "roles", targetUid), {
      role: "subadmin",
      nickname: targetNick || "부관리자",
      grantedBy: state.uid,
      grantedAt: Date.now()
    });
    toast("부관리자 임명 완료", `[${targetNick || targetUid}]님께 공식 부관리자 권한을 부여했습니다.`);
    await refreshCurrentSubAdminsList();
    searchUserForSubAdmin();
  } catch (e) {
    toast("권한 부여 실패", "Firestore 규칙에 총괄 관리자 UID가 등록되어 있는지 확인하세요.");
  }
};

window.revokeSubAdminRole = async function(targetUid, targetNick) {
  if (state.role !== "superadmin" || !targetUid) return;
  if (!confirm(`[${targetNick || targetUid}]님의 부관리자 권한을 해제할까요?`)) return;
  try {
    await deleteDoc(doc(db, "roles", targetUid));
    toast("권한 해제 완료", `[${targetNick || targetUid}]님이 일반 유저로 전환되었습니다.`);
    await refreshCurrentSubAdminsList();
  } catch (e) {
    toast("권한 해제 실패", "잠시 후 다시 시도해 주세요.");
  }
};

// ==================== 6. 인증 상태 리스너 시작 ====================
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    state.user = null;
    state.uid = "";
    state.nickname = "";
    state.role = "user";
    state.syncStatus = "idle";
    state.dirty = false;
    state.adminUnread = 0;
    if (state.idleTimer) { clearTimeout(state.idleTimer); state.idleTimer = null; }
    if (state.adminChatUnsub) { state.adminChatUnsub(); state.adminChatUnsub = null; }
    renderAuthCornerBar();
    return;
  }

  state.user = user;
  state.uid = user.uid;
  state.syncStatus = "saving";
  renderAuthCornerBar();

  await loadProfileAndRole(user);
  await syncCloudSpecOnLogin(user.uid);
  startAdminChatListener();
});

renderAuthCornerBar();