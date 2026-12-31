// ==================== 10. 우측 접이식 실시간 채팅창 · 접속자 수 · 안읽음 배지 · 00시 자동 초기화 (Firebase RTDB) ====================
import {
  getDatabase, ref, push, set, remove, query, limitToLast,
  onValue, onDisconnect, goOffline, goOnline
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

// ★ Firebase 콘솔 > Realtime Database 상단 URL이 다르면 이 1줄만 수정하세요.
const RTDB_URL = "https://soulhuntertool-default-rtdb.asia-southeast1.firebasedatabase.app";

// Spark 무료 RTDB 동접 한도(100명) 중 5자리를 관리자·부관리자 무조건 입장용 예비석으로 확보
const CHAT_USER_CAP = 95;
const CHAT_COOLDOWN_MS = 2000;
const CHAT_IDLE_OFFLINE_MS = 10 * 60 * 1000;
const CHAT_HIDDEN_OFFLINE_MS = 60 * 1000;
const CHAT_WAIT_POLL_MS = 15000;

const CHAT_SVG = {
  bubble: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4.5 5.5C4.5 4.4 5.4 3.5 6.5 3.5H17.5C18.6 3.5 19.5 4.4 19.5 5.5V14.5C19.5 15.6 18.6 16.5 17.5 16.5H10L6 20V16.5H6.5C5.4 16.5 4.5 15.6 4.5 14.5V5.5Z"/></svg>`,
  send: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`
};

function esc(s) {
  return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
}
function fmtClock(ts) {
  const d = ts ? new Date(ts) : new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
// 한국 표준시(KST, UTC+9) 기준 YYYY-MM-DD 키 생성 (00:00:00 KST마다 자동 전환)
function getKstDateKey(ts = Date.now()) {
  const kst = new Date(ts + 9 * 60 * 60 * 1000);
  const y = kst.getUTCFullYear();
  const m = String(kst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(kst.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

async function fetchRtdbShallowKeys(path) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const res = await fetch(`${RTDB_URL.replace(/\/$/, "")}/${path}.json?shallow=true`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data === "object" ? Object.keys(data) : [];
  } catch (e) {
    return null;
  }
}

function bootLiveChat() {
  const authState = window.shkAuthState;
  if (!authState || !authState.app) {
    setTimeout(bootLiveChat, 120);
    return;
  }

  let rtdb;
  try {
    rtdb = getDatabase(authState.app, RTDB_URL);
  } catch (e) {
    console.warn("[RTDB Init Error]", e);
    return;
  }

  // 09-firebase-sync.js 에서 역할/밴 변경 시 RTDB 규칙 테이블 자동 미러링
  window.shkSyncRtdbRole = async (uid, roleOrNull) => {
    try {
      const r = ref(rtdb, `rtdb_roles/${uid}`);
      if (roleOrNull) await set(r, roleOrNull);
      else await remove(r);
    } catch (e) {}
  };
  window.shkSyncRtdbBan = async (uid, isBanned) => {
    try {
      const r = ref(rtdb, `rtdb_bans/${uid}`);
      if (isBanned) await set(r, true);
      else await remove(r);
    } catch (e) {}
  };

  const sessionId = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const myPresenceRef = ref(rtdb, `presence/${sessionId}`);

  const cState = {
    isOpen: false,
    onlineCount: 1,
    chatDateKey: getKstDateKey(),
    chatUnsub: null,
    cleanedForDateKey: "",
    messages: [],
    unreadCount: 0,
    lastSeenId: "",
    initialized: false,
    listenersAttached: false,
    isOffline: false,
    isWaiting: false,
    waitPollTimer: null,
    lastSendTs: 0,
    recentSendTimes: [],
    lastSentText: "",
    idleTimer: null,
    hiddenTimer: null
  };

  // ==================== 1. 우측 중앙 접이식 탭 + 슬라이드 채팅 패널 ====================
  const dock = document.createElement("div");
  dock.id = "shk_live_chat_dock";
  dock.className = "shk-chat-dock";
  dock.innerHTML = `
    <button type="button" id="shk_chat_edge_tab" class="shk-chat-edge-tab" onclick="toggleShkLiveChat()" title="실시간 채팅 열기/접기">
      <span id="shk_chat_unread_badge" class="shk-chat-unread-badge" style="display:none;">0</span>
      <span class="shk-chat-tab-ico">${CHAT_SVG.bubble}</span>
      <span class="shk-chat-tab-txt" id="shk_chat_tab_txt">채팅</span>
      <span class="shk-chat-online-mini"><i class="shk-live-dot" id="shk_chat_tab_dot"></i><b id="shk_chat_online_tab_cnt">1</b></span>
    </button>

    <div id="shk_chat_panel" class="shk-chat-panel" role="dialog" aria-label="실시간 유저 채팅">
      <div class="shk-chat-head">
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
          <span class="shk-chat-title">실시간 채팅</span>
          <span class="shk-chat-online-pill" id="shk_chat_online_pill"><i class="shk-live-dot" id="shk_chat_head_dot"></i><span id="shk_chat_online_head_cnt">1</span>명 접속중</span>
          <span style="font-size:10px; color:#94a3b8; font-weight:700;">00시 초기화</span>
        </div>
        <button type="button" class="shk-chat-close-btn" onclick="toggleShkLiveChat(false)" title="채팅창 접기">✕</button>
      </div>
      <div id="shk_chat_body" class="shk-chat-body"></div>
      <div id="shk_chat_footer" class="shk-chat-footer"></div>
    </div>`;
  document.body.appendChild(dock);

  function updateOnlineUI() {
    const cnt = Math.max(1, cState.onlineCount);
    const tEl = document.getElementById("shk_chat_online_tab_cnt");
    const hEl = document.getElementById("shk_chat_online_head_cnt");
    const tabBtn = document.getElementById("shk_chat_edge_tab");
    const tabTxt = document.getElementById("shk_chat_tab_txt");
    const tabDot = document.getElementById("shk_chat_tab_dot");
    const headDot = document.getElementById("shk_chat_head_dot");
    const pill = document.getElementById("shk_chat_online_pill");

    if (tEl) tEl.innerText = cState.isWaiting ? "대기" : String(cnt);
    if (hEl) hEl.innerText = String(cnt);
    if (tabTxt) tabTxt.innerText = cState.isWaiting ? "대기중" : "채팅";
    if (tabBtn) tabBtn.classList.toggle("is-waiting", cState.isWaiting);
    if (tabDot) tabDot.classList.toggle("is-full", cState.isWaiting);
    if (headDot) headDot.classList.toggle("is-full", cState.isWaiting);
    if (pill) pill.classList.toggle("is-full", cState.isWaiting);
  }

  function updateUnreadUI() {
    const b = document.getElementById("shk_chat_unread_badge");
    if (!b) return;
    if (cState.unreadCount > 0 && !cState.isOpen && !cState.isWaiting) {
      b.style.display = "inline-flex";
      b.innerText = cState.unreadCount > 99 ? "99+" : String(cState.unreadCount);
    } else {
      b.style.display = "none";
    }
  }

  function renderChatFooter() {
    const foot = document.getElementById("shk_chat_footer");
    if (!foot) return;

    if (typeof window.shkIsCommunityBlocked === "function" && window.shkIsCommunityBlocked()) {
      foot.innerHTML = `<div class="shk-chat-gate is-banned">블랙리스트 등재로 채팅이 제한되었습니다.</div>`;
      return;
    }

    if (cState.isWaiting && !authState.isAdmin) {
      foot.innerHTML = `<div class="shk-chat-gate is-wait">현재 채팅방이 가득 차서 대기 중입니다</div>`;
      return;
    }

    if (!authState.user) {
      foot.innerHTML = `<button type="button" class="shk-chat-gate" onclick="openFbAuthModal()">로그인 후 실시간 채팅에 참여하세요</button>`;
      return;
    }

    if (typeof window.shkIsEmailVerified === "function" && !window.shkIsEmailVerified()) {
      foot.innerHTML = `<button type="button" class="shk-chat-gate" onclick="openFbVerifyEmailModal('실시간 채팅')">이메일 인증 후 실시간 채팅에 참여하세요</button>`;
      return;
    }

    const admin = authState.isAdmin;
    foot.innerHTML = `
      <form onsubmit="event.preventDefault(); sendShkLiveChat();" class="shk-chat-form">
        <input type="text" id="shk_live_chat_inp" class="shk-chat-inp" ${admin ? "" : 'maxlength="200"'} placeholder="메시지 입력${admin ? ' (관리자 무제한)' : ' (최대 200자)'}..." oninput="shkOnTextGuardInput(this)" autocomplete="off">
        <button type="submit" class="shk-chat-send-btn" title="전송">${CHAT_SVG.send}</button>
      </form>`;
  }

  function renderChatMessages() {
    const body = document.getElementById("shk_chat_body");
    if (!body) return;

    if (typeof window.shkIsCommunityBlocked === "function" && window.shkIsCommunityBlocked()) {
      body.innerHTML = `<div class="shk-chat-empty" style="color:#fda4af;">커뮤니티 이용이 정지되어<br>실시간 채팅을 열람할 수 없습니다.</div>`;
      return;
    }

    if (cState.isWaiting && !authState.isAdmin) {
      body.innerHTML = `
        <div class="shk-chat-waiting-box">
          <div class="shk-chat-waiting-pill">접속 정원 초과 · 자동 대기 중</div>
          <div class="shk-chat-waiting-title">현재 채팅방이 가득 차서 대기 중입니다</div>
          <div class="shk-chat-waiting-desc">
            현재 접속자 <strong>${Math.max(CHAT_USER_CAP, cState.onlineCount)}명</strong> (일반 정원 ${CHAT_USER_CAP}명)<br>
            빈자리가 생기면 15초 주기로 확인해 자동으로 입장됩니다.
          </div>
          <button type="button" class="shk-chat-retry-btn" onclick="retryShkLiveChatNow()">빈자리 지금 확인</button>
          ${!authState.user ? `<div class="shk-chat-admin-hint">관리자·부관리자는 <button type="button" class="fb-link-btn" onclick="openFbAuthModal()">로그인</button> 시 정원 제한 없이 즉시 입장됩니다.</div>` : ""}
        </div>`;
      return;
    }

    if (!cState.messages.length) {
      body.innerHTML = `<div class="shk-chat-empty">아직 오늘의 채팅이 없습니다.<br>첫 인사를 남겨보세요!<br><small style="opacity:0.75;">(매일 00시 자동 초기화)</small></div>`;
      return;
    }

    const myUid = authState.uid;
    const isSuper = authState.isSuperAdmin;
    const isSub = authState.role === "subadmin";

    body.innerHTML = cState.messages.map(m => {
      const isMe = Boolean(myUid && m.uid === myUid);
      const msgRole = m.role || "user";
      const canDel = Boolean(myUid && (isMe || isSuper || (isSub && msgRole === "user")));
      const modBtns = (typeof window.shkRenderModActionBtns === "function")
        ? window.shkRenderModActionBtns(m.uid, m.nickname, msgRole)
        : "";
      const roleBadge = (typeof window.getShkRoleBadgeHtml === "function")
        ? window.getShkRoleBadgeHtml(msgRole, true)
        : "";
      const guildTag = (typeof window.getShkGuildTagHtml === "function")
        ? window.getShkGuildTagHtml(m.guild)
        : "";

      return `
        <div class="shk-cmsg ${isMe ? 'is-me' : ''}">
          <div class="shk-cmsg-meta">
            ${roleBadge}
            <strong class="shk-cmsg-nick">${esc(m.nickname || "유저")}</strong>
            ${guildTag}
            <span class="shk-cmsg-time">${esc(fmtClock(m.ts))}</span>
            ${canDel ? `<button type="button" class="shk-cmsg-del" onclick="deleteShkLiveChat('${esc(m.id)}')">삭제</button>` : ""}
          </div>
          <div class="shk-cmsg-bubble">${esc(m.text)}</div>
          ${modBtns ? `<div class="shk-cmsg-modrow">${modBtns}</div>` : ""}
        </div>`;
    }).join("");

    body.scrollTop = body.scrollHeight;
  }

  // ==================== 2. 00시 자동 초기화 구독 & 총괄 관리자 구버전 기록 정리 ====================
  function subscribeTodayChat() {
    if (cState.chatUnsub) {
      try { cState.chatUnsub(); } catch (e) {}
      cState.chatUnsub = null;
    }
    cState.chatDateKey = getKstDateKey();
    cState.messages = [];
    cState.unreadCount = 0;
    cState.lastSeenId = "";
    cState.initialized = false;
    updateUnreadUI();
    if (cState.isOpen) renderChatMessages();

    const todayQ = query(ref(rtdb, `live_chat/${cState.chatDateKey}`), limitToLast(60));
    cState.chatUnsub = onValue(todayQ, (snap) => {
      const list = [];
      snap.forEach(ch => { list.push({ id: ch.key, ...ch.val() }); });

      if (cState.initialized) {
        if (!cState.isOpen && list.length > 0) {
          const lastIdx = cState.lastSeenId ? list.findIndex(x => x.id === cState.lastSeenId) : (list.length - 1);
          const newOnes = lastIdx >= 0 ? list.slice(lastIdx + 1) : list.slice(-1);
          const added = newOnes.filter(x => x.uid !== authState.uid).length;
          if (added > 0) {
            cState.unreadCount += added;
            cState.lastSeenId = list[list.length - 1].id;
            updateUnreadUI();
          }
        } else if (cState.isOpen && list.length > 0) {
          cState.lastSeenId = list[list.length - 1].id;
        }
      } else {
        cState.initialized = true;
        if (list.length > 0) cState.lastSeenId = list[list.length - 1].id;
      }

      cState.messages = list;
      if (cState.isOpen) renderChatMessages();
    });
  }

  async function cleanupOldChatDaysIfSuper() {
    if (!authState.isSuperAdmin) return;
    const today = getKstDateKey();
    if (cState.cleanedForDateKey === today) return;
    cState.cleanedForDateKey = today;

    const keys = await fetchRtdbShallowKeys("live_chat");
    if (!keys || !keys.length) return;
    for (const k of keys) {
      if (k !== today) {
        remove(ref(rtdb, `live_chat/${k}`)).catch(() => {});
      }
    }
  }

  function checkMidnightReset() {
    const today = getKstDateKey();
    if (today !== cState.chatDateKey) {
      if (cState.listenersAttached) {
        subscribeTodayChat();
        cleanupOldChatDaysIfSuper();
      } else {
        cState.chatDateKey = today;
        cState.messages = [];
        cState.unreadCount = 0;
        updateUnreadUI();
        if (cState.isOpen) renderChatMessages();
      }
    }
  }

  // ==================== 3. 정원 체크 · 대기 모드 · RTDB 연결 관리 ====================
  function attachRtdbListenersOnce() {
    if (cState.listenersAttached) return;
    cState.listenersAttached = true;

    onValue(ref(rtdb, ".info/connected"), (snap) => {
      if (snap.val() === true) {
        onDisconnect(myPresenceRef).remove().then(() => {
          set(myPresenceRef, true).catch(() => {});
        }).catch(() => {});
      }
    });

    onValue(ref(rtdb, "presence"), (snap) => {
      const val = snap.val();
      cState.onlineCount = val ? Object.keys(val).length : 1;
      updateOnlineUI();
    });

    subscribeTodayChat();
    cleanupOldChatDaysIfSuper();
  }

  function enterWaitingMode(curCount) {
    cState.isWaiting = true;
    if (typeof curCount === "number") cState.onlineCount = curCount;
    if (!cState.isOffline) {
      cState.isOffline = true;
      try { goOffline(rtdb); } catch (e) {}
    }
    updateOnlineUI();
    updateUnreadUI();
    renderChatFooter();
    if (cState.isOpen) renderChatMessages();

    if (!cState.waitPollTimer) {
      cState.waitPollTimer = setInterval(() => {
        if (document.visibilityState === "visible") tryConnectWithCapacityCheck(false);
      }, CHAT_WAIT_POLL_MS);
    }
  }

  function clearWaitingMode() {
    cState.isWaiting = false;
    if (cState.waitPollTimer) {
      clearInterval(cState.waitPollTimer);
      cState.waitPollTimer = null;
    }
    updateOnlineUI();
  }

  async function tryConnectWithCapacityCheck(forceBypassForAdmin = false) {
    const isAdmin = Boolean(forceBypassForAdmin || authState.isAdmin);

    if (isAdmin) {
      clearWaitingMode();
      if (cState.isOffline) { cState.isOffline = false; goOnline(rtdb); }
      attachRtdbListenersOnce();
      checkMidnightReset();
      cleanupOldChatDaysIfSuper();
      renderChatFooter();
      if (cState.isOpen) renderChatMessages();
      resetIdleTimer();
      return;
    }

    const keys = await fetchRtdbShallowKeys("presence");
    if (keys !== null) {
      cState.onlineCount = keys.length;
      if (keys.length >= CHAT_USER_CAP) {
        enterWaitingMode(keys.length);
        return;
      }
    }

    clearWaitingMode();
    if (cState.isOffline) { cState.isOffline = false; goOnline(rtdb); }
    attachRtdbListenersOnce();
    checkMidnightReset();
    renderChatFooter();
    if (cState.isOpen) renderChatMessages();
    resetIdleTimer();
  }

  window.retryShkLiveChatNow = async function() {
    await tryConnectWithCapacityCheck(false);
    if (cState.isWaiting && typeof window.showGlobalCopyToast === "function") {
      window.showGlobalCopyToast("채팅방 대기 중", `현재 ${cState.onlineCount}명 접속 중입니다. 빈자리가 나면 자동 입장됩니다.`);
    }
  };

  window.toggleShkLiveChat = function(forceOpen = null) {
    cState.isOpen = forceOpen === null ? !cState.isOpen : Boolean(forceOpen);
    dock.classList.toggle("is-open", cState.isOpen);
    if (cState.isOpen) {
      checkMidnightReset();
      if (cState.isWaiting || cState.isOffline || !cState.listenersAttached) {
        tryConnectWithCapacityCheck(false);
      } else {
        resetIdleTimer();
      }
      cState.unreadCount = 0;
      if (cState.messages.length) cState.lastSeenId = cState.messages[cState.messages.length - 1].id;
      updateUnreadUI();
      renderChatFooter();
      renderChatMessages();
      if (window.innerWidth >= 1024) {
        setTimeout(() => document.getElementById("shk_live_chat_inp")?.focus(), 80);
      }
    }
  };

  window.sendShkLiveChat = async function() {
    if (!authState.user) { if (typeof window.openFbAuthModal === "function") window.openFbAuthModal(); return; }
    if (typeof window.shkIsEmailVerified === "function" && !window.shkIsEmailVerified()) {
      if (typeof window.openFbVerifyEmailModal === "function") window.openFbVerifyEmailModal("실시간 채팅");
      return;
    }
    if (!authState.nickname) { if (typeof window.openFbProfileModal === "function") window.openFbProfileModal(); return; }
    if (typeof window.shkIsCommunityBlocked === "function" && window.shkIsCommunityBlocked()) return;
    if (cState.isWaiting && !authState.isAdmin) return;

    checkMidnightReset();

    const inp = document.getElementById("shk_live_chat_inp");
    const admin = authState.isAdmin;
    const raw = (inp?.value || "").trim();
    const text = admin ? raw : raw.slice(0, 200);
    if (!text) return;

    if (!admin && typeof window.shkCheckForbiddenWord === "function" && window.shkCheckForbiddenWord(text)) {
      alert("금지된 단어가 포함되어 채팅을 보낼 수 없습니다.");
      if (typeof window.shkReportSpamStrike === "function") window.shkReportSpamStrike("채팅 금지어 시도", text.slice(0, 40), "chat");
      return;
    }

    const now = Date.now();
    if (!admin) {
      if (now - cState.lastSendTs < CHAT_COOLDOWN_MS) {
        if (typeof window.showGlobalCopyToast === "function") window.showGlobalCopyToast("채팅 쿨타임", "2초 후 다시 입력해 주세요.");
        if (typeof window.shkReportSpamStrike === "function") window.shkReportSpamStrike("채팅 연속 도배", "2초 쿨타임 반복 위반", "chat");
        return;
      }
      cState.recentSendTimes = cState.recentSendTimes.filter(t => now - t < 30000);
      if (cState.recentSendTimes.length >= 6) {
        if (typeof window.showGlobalCopyToast === "function") window.showGlobalCopyToast("채팅 도배 방지", "30초 내 최대 6회까지 보낼 수 있습니다.");
        if (typeof window.shkReportSpamStrike === "function") window.shkReportSpamStrike("채팅 다량 도배", "30초 내 7회 이상 전송 시도", "chat");
        return;
      }
      if (cState.lastSentText && cState.lastSentText === text) {
        if (typeof window.showGlobalCopyToast === "function") window.showGlobalCopyToast("중복 채팅 차단", "같은 내용을 연속으로 보낼 수 없습니다.");
        if (typeof window.shkReportSpamStrike === "function") window.shkReportSpamStrike("동일 채팅 도배", text.slice(0, 40), "chat");
        return;
      }
    }

    if (cState.isOffline) await tryConnectWithCapacityCheck(admin);
    if (cState.isWaiting && !admin) return;

    inp.value = "";
    try {
      await push(ref(rtdb, `live_chat/${cState.chatDateKey}`), {
        uid: authState.uid,
        nickname: authState.nickname,
        guild: authState.guild || "없음",
        role: authState.role || "user",
        text,
        ts: now
      });
      cState.lastSendTs = now;
      cState.recentSendTimes.push(now);
      cState.lastSentText = text;
    } catch (err) {
      if (typeof window.showGlobalCopyToast === "function") {
        window.showGlobalCopyToast("채팅 전송 실패", "RTDB 규칙 또는 차단 상태를 확인해 주세요.");
      }
    }
  };

  window.deleteShkLiveChat = async function(msgId) {
    if (!msgId) return;
    if (!confirm("이 채팅 메시지를 삭제하시겠습니까?")) return;
    try { await remove(ref(rtdb, `live_chat/${cState.chatDateKey}/${msgId}`)); }
    catch (e) { if (typeof window.showGlobalCopyToast === "function") window.showGlobalCopyToast("삭제 실패", "삭제 권한이 없습니다."); }
  };

  function resetIdleTimer() {
    if (cState.idleTimer) clearTimeout(cState.idleTimer);
    cState.idleTimer = setTimeout(() => {
      if (!cState.isOpen && !authState.isAdmin) {
        cState.isOffline = true;
        try { goOffline(rtdb); } catch (e) {}
      }
    }, CHAT_IDLE_OFFLINE_MS);
  }

  // 자정(00:00 KST) 넘어감 자동 감지 (15초 주기)
  setInterval(checkMidnightReset, 15000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (cState.hiddenTimer) clearTimeout(cState.hiddenTimer);
      cState.hiddenTimer = setTimeout(() => {
        if (!authState.isAdmin) {
          cState.isOffline = true;
          try { goOffline(rtdb); } catch (e) {}
        }
      }, CHAT_HIDDEN_OFFLINE_MS);
    } else {
      if (cState.hiddenTimer) { clearTimeout(cState.hiddenTimer); cState.hiddenTimer = null; }
      checkMidnightReset();
      if (cState.isOffline || cState.isWaiting) tryConnectWithCapacityCheck(false);
    }
  });
  ["pointerdown", "keydown"].forEach(ev => window.addEventListener(ev, () => { if (!cState.isOffline && !cState.isWaiting) resetIdleTimer(); }, { passive: true }));

  window.addEventListener("shk-auth-changed", () => {
    if (authState.isAdmin && (cState.isWaiting || cState.isOffline || !cState.listenersAttached)) {
      tryConnectWithCapacityCheck(true);
    } else {
      cleanupOldChatDaysIfSuper();
      renderChatFooter();
      if (cState.isOpen) renderChatMessages();
    }
  });

  tryConnectWithCapacityCheck(false);
  renderChatFooter();
}

bootLiveChat();