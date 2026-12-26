(() => {
  "use strict";

  const STORAGE_KEY = "azota_proctor_sim_history_v1";

  const EXAM_BANKS = {
    mixed: {
      title: "Kiểm tra Tin học & Tư duy",
      durationMinutes: 15,
      questions: [
        {
          q: "Trong HTML5, thẻ nào dùng để xác định tiêu đề chính duy nhất của một trang web?",
          options: ["<head>", "<h1>", "<title>", "<header>"],
          answer: 1,
        },
        {
          q: "Sự kiện JavaScript nào phát hiện chính xác nhất khi thí sinh chuyển sang tab khác?",
          options: ["mousemove", "visibilitychange", "keydown", "DOMContentLoaded"],
          answer: 1,
        },
        {
          q: "Một byte tiêu chuẩn gồm bao nhiêu bit?",
          options: ["4 bit", "8 bit", "16 bit", "32 bit"],
          answer: 1,
        },
        {
          q: "Kết quả của phép toán 2^5 + 10 là bao nhiêu?",
          options: ["32", "40", "42", "52"],
          answer: 2,
        },
        {
          q: "Giao thức nào giúp bảo mật dữ liệu truyền tải giữa trình duyệt và máy chủ?",
          options: ["HTTP", "FTP", "HTTPS", "SMTP"],
          answer: 2,
        },
        {
          q: "Trong CSS, thuộc tính nào giúp tạo bố cục dạng lưới hai chiều?",
          options: ["display: block", "display: grid", "position: fixed", "float: left"],
          answer: 1,
        },
        {
          q: "Số nguyên tố chẵn duy nhất là số nào?",
          options: ["0", "2", "4", "6"],
          answer: 1,
        },
        {
          q: "PWA là viết tắt của cụm từ nào?",
          options: [
            "Personal Web Access",
            "Progressive Web App",
            "Private Window API",
            "Public Wireless Area",
          ],
          answer: 1,
        },
        {
          q: "API trình duyệt nào được dùng để truy cập camera người dùng?",
          options: ["navigator.clipboard", "navigator.mediaDevices.getUserMedia", "window.fetch", "localStorage"],
          answer: 1,
        },
        {
          q: "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc FIFO (vào trước ra trước)?",
          options: ["Stack", "Queue", "Tree", "Graph"],
          answer: 1,
        },
      ],
    },
    english: {
      title: "Đề nhanh Tiếng Anh THPT",
      durationMinutes: 10,
      questions: [
        {
          q: "Choose the correct answer: She ______ to school every morning.",
          options: ["go", "goes", "going", "gone"],
          answer: 1,
        },
        {
          q: "Synonym of 'important' is:",
          options: ["trivial", "crucial", "simple", "weak"],
          answer: 1,
        },
        {
          q: "If it rains tomorrow, we ______ at home.",
          options: ["stay", "stayed", "will stay", "would stay"],
          answer: 2,
        },
        {
          q: "He is interested ______ learning programming.",
          options: ["on", "at", "in", "for"],
          answer: 2,
        },
        {
          q: "They have lived in Hanoi ______ 2018.",
          options: ["for", "since", "in", "during"],
          answer: 1,
        },
        {
          q: "This exam is ______ than the previous one.",
          options: ["easy", "easier", "easiest", "more easy"],
          answer: 1,
        },
        {
          q: "Please do not ______ the exam window during the test.",
          options: ["leave", "left", "leaving", "leaves"],
          answer: 0,
        },
        {
          q: "Which word is a noun?",
          options: ["quickly", "monitor", "successful", "beautiful"],
          answer: 1,
        },
      ],
    },
  };

  const DEFAULT_CANDIDATES = [
    {
      id: "seed-1",
      name: "Trần Gia Bảo",
      className: "12A1",
      code: "SBD003",
      examTitle: "Kiểm tra Tin học & Tư duy",
      score: 9.0,
      correct: 9,
      total: 10,
      violations: 0,
      maxViolations: 3,
      status: "ok",
      submitReason: "Chủ động",
      elapsedText: "11:24",
      logs: [{ time: "08:15:02", type: "info", title: "Bắt đầu làm bài", detail: "Đã bật toàn màn hình và camera." }],
    },
    {
      id: "seed-2",
      name: "Lê Hoàng Nam",
      className: "12A2",
      code: "SBD019",
      examTitle: "Kiểm tra Tin học & Tư duy",
      score: 7.0,
      correct: 7,
      total: 10,
      violations: 2,
      maxViolations: 3,
      status: "warning",
      submitReason: "Chủ động",
      elapsedText: "13:50",
      logs: [
        { time: "08:21:14", type: "violation", title: "Rời màn hình thi", detail: "Chuyển sang ứng dụng/tab khác." },
        { time: "08:26:40", type: "violation", title: "Cố gắng sao chép", detail: "Phát hiện tổ hợp Copy/Paste." },
      ],
    },
    {
      id: "seed-3",
      name: "Phạm Thùy Linh",
      className: "12A1",
      code: "SBD027",
      examTitle: "Kiểm tra Tin học & Tư duy",
      score: 4.0,
      correct: 4,
      total: 10,
      violations: 3,
      maxViolations: 3,
      status: "locked",
      submitReason: "Tự động thu bài",
      elapsedText: "06:12",
      logs: [
        { time: "08:17:09", type: "violation", title: "Rời màn hình thi", detail: "Thu nhỏ trình duyệt." },
        { time: "08:19:33", type: "violation", title: "Thoát toàn màn hình", detail: "Người dùng thoát chế độ fullscreen." },
        { time: "08:21:10", type: "violation", title: "Rời màn hình thi", detail: "Vượt giới hạn 3 lần vi phạm." },
      ],
    },
  ];

  // App state
  const state = {
    screen: "home",
    examActive: false,
    examKey: "mixed",
    student: { name: "", className: "", code: "" },
    options: { tabSwitch: true, fullscreen: true, antiCopy: true, camera: true },
    maxViolations: 3,
    questions: [],
    answers: [],
    flags: [],
    currentIndex: 0,
    totalSeconds: 900,
    remainingSeconds: 900,
    timerId: null,
    violations: 0,
    logs: [],
    lastViolationTs: 0,
    cameraStream: null,
    teacherFilter: "all",
    submitReason: "Chủ động",
    modalOpen: false,
  };

  // Element helpers
  const $ = (id) => document.getElementById(id);

  const screens = {
    home: $("screenHome"),
    exam: $("screenExam"),
    result: $("screenResult"),
    teacher: $("screenTeacher"),
  };

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function showScreen(name) {
    state.screen = name;
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });

    const inExam = name === "exam";
    $("headerNav").classList.toggle("hidden", inExam);
    $("examTimerWrap").classList.toggle("hidden", !inExam);
    $("headerSub").textContent = inExam
      ? "Đang giám sát bài thi"
      : name === "teacher"
      ? "Bảng giám sát giáo viên"
      : name === "result"
      ? "Báo cáo giám sát"
      : "Chế độ giám sát";

    document.querySelectorAll(".tab-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === (name === "teacher" ? "teacher" : "home"));
    });

    if (name === "teacher") {
      renderTeacherList();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function loadCandidates() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return [...saved, ...DEFAULT_CANDIDATES];
    } catch {
      return [...DEFAULT_CANDIDATES];
    }
  }

  function saveAttempt(record) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      saved.unshift(record);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.slice(0, 15)));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  function addLog(type, title, detail) {
    state.logs.unshift({ time: nowTime(), type, title, detail });
    $("logCount").textContent = String(state.logs.length);
  }

  function updateViolationUI() {
    $("violationCount").textContent = String(state.violations);
    $("violationMax").textContent = String(state.maxViolations);
    const badge = $("violationBadge");
    badge.classList.remove("status-ok", "status-warn", "status-danger");
    if (state.violations === 0) {
      badge.classList.add("status-ok");
    } else if (state.violations < state.maxViolations) {
      badge.classList.add("status-warn");
    } else {
      badge.classList.add("status-danger");
    }
  }

  async function startCamera() {
    const video = $("camVideo");
    const sim = $("camSim");
    const preview = $("camPreview");
    if (!state.options.camera) {
      preview.classList.add("hidden");
      return;
    }
    preview.classList.remove("hidden");

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        state.cameraStream = stream;
        video.srcObject = stream;
        video.classList.remove("hidden");
        sim.classList.add("hidden");
        addLog("info", "Camera đã bật", "Đang sử dụng camera thiết bị.");
        return;
      } catch {
        // Fallback to simulated camera view
      }
    }
    video.classList.add("hidden");
    sim.classList.remove("hidden");
    addLog("info", "Camera mô phỏng", "Thiết bị không cấp quyền camera, chuyển sang chế độ giả lập.");
  }

  function stopCamera() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((t) => t.stop());
      state.cameraStream = null;
    }
    $("camVideo").srcObject = null;
  }

  async function enterFullscreenIfEnabled() {
    if (!state.options.fullscreen) return;
    const el = document.documentElement;
    if (el.requestFullscreen && !document.fullscreenElement) {
      try {
        await el.requestFullscreen();
      } catch {
        // Fullscreen may be blocked on some mobile browsers/iframes
      }
    }
  }

  function exitFullscreenSafe() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function startExam(e) {
    e.preventDefault();
    const bank = EXAM_BANKS[$("examSelect").value];
    state.examKey = $("examSelect").value;
    state.student = {
      name: $("studentName").value.trim() || "Thí sinh",
      className: $("studentClass").value.trim() || "12A1",
      code: $("studentCode").value.trim() || "SBD001",
    };
    state.options = {
      tabSwitch: $("optTabSwitch").checked,
      fullscreen: $("optFullscreen").checked,
      antiCopy: $("optAntiCopy").checked,
      camera: $("optCamera").checked,
    };
    state.maxViolations = parseInt($("maxViolations").value, 10) || 3;
    state.questions = bank.questions;
    state.answers = new Array(bank.questions.length).fill(null);
    state.flags = new Array(bank.questions.length).fill(false);
    state.currentIndex = 0;
    state.totalSeconds = bank.durationMinutes * 60;
    state.remainingSeconds = state.totalSeconds;
    state.violations = 0;
    state.logs = [];
    state.lastViolationTs = 0;
    state.submitReason = "Chủ động";
    state.examActive = true;

    document.body.classList.toggle("exam-locked", state.options.antiCopy);
    $("examTitleDisplay").textContent = bank.title;
    $("examTimer").textContent = formatMMSS(state.remainingSeconds);
    $("examTimerWrap").classList.remove("low");
    updateViolationUI();

    addLog("info", "Bắt đầu làm bài", `${state.student.name} (${state.student.code}) vào phòng thi.`);
    startCamera();
    enterFullscreenIfEnabled();

    clearInterval(state.timerId);
    state.timerId = setInterval(() => {
      state.remainingSeconds -= 1;
      $("examTimer").textContent = formatMMSS(state.remainingSeconds);
      if (state.remainingSeconds <= 60) {
        $("examTimerWrap").classList.add("low");
      }
      if (state.remainingSeconds <= 0) {
        finishExam("Hết thời gian");
      }
    }, 1000);

    renderQuestion();
    renderPalette();
    showScreen("exam");
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const answeredCount = state.answers.filter((a) => a !== null).length;

    $("questionNumber").textContent = `Câu ${state.currentIndex + 1} / ${total}`;
    $("questionText").textContent = q.q;
    $("answeredProgress").textContent = `${answeredCount}/${total} câu`;
    $("sheetAnswered").textContent = String(answeredCount);
    $("progressFill").style.width = `${Math.round((answeredCount / total) * 100)}%`;

    const flagBtn = $("btnFlagQuestion");
    const isFlagged = state.flags[state.currentIndex];
    flagBtn.classList.toggle("flagged", isFlagged);
    flagBtn.setAttribute("aria-pressed", String(isFlagged));
    flagBtn.innerHTML = isFlagged ? '<span class="flag-icon">⚑</span> Đã đánh dấu' : '<span class="flag-icon">⚑</span> Đánh dấu';

    const letters = ["A", "B", "C", "D"];
    const list = $("optionsList");
    list.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-item" + (state.answers[state.currentIndex] === idx ? " selected" : "");
      btn.innerHTML = `<span class="opt-key">${letters[idx]}</span><span></span>`;
      btn.querySelector("span:last-child").textContent = opt;
      btn.addEventListener("click", () => {
        state.answers[state.currentIndex] = idx;
        renderQuestion();
        renderPalette();
      });
      list.appendChild(btn);
    });

    $("btnPrevQ").disabled = state.currentIndex === 0;
    $("btnNextQ").textContent = state.currentIndex === total - 1 ? "Nộp bài" : "Tiếp ›";
  }

  function renderPalette() {
    const grid = $("paletteGrid");
    grid.innerHTML = "";
    state.questions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const cls = ["pal-btn"];
      if (state.answers[idx] !== null) cls.push("done");
      if (state.flags[idx]) cls.push("flagged");
      if (idx === state.currentIndex) cls.push("current");
      btn.className = cls.join(" ");
      btn.textContent = String(idx + 1);
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
        closeSheet();
      });
      grid.appendChild(btn);
    });
  }

  function openSheet() {
    renderPalette();
    $("sheetBackdrop").classList.remove("hidden");
    $("questionSheet").classList.remove("hidden");
  }

  function closeSheet() {
    $("sheetBackdrop").classList.add("hidden");
    $("questionSheet").classList.add("hidden");
  }

  function triggerViolation(kind, title, detail, force = false) {
    if (!state.examActive) return;
    const now = Date.now();
    // Debounce rapid blur + visibilitychange pairs
    if (!force && now - state.lastViolationTs < 900) return;
    state.lastViolationTs = now;

    state.violations += 1;
    addLog("violation", title, detail);
    updateViolationUI();

    if (state.violations >= state.maxViolations) {
      finishExam("Tự động thu bài");
      showViolationModal(
        "Bài thi đã bị thu tự động",
        `Bạn đã vi phạm quá giới hạn (${state.violations}/${state.maxViolations} lần). Hệ thống đã khóa và nộp bài.`,
        true
      );
    } else {
      showViolationModal(title, detail, false);
    }
  }

  function showViolationModal(title, detail, locked) {
    $("vModalTitle").textContent = locked ? title : `Cảnh báo: ${title}`;
    $("vModalDesc").textContent = detail;
    $("vModalCount").textContent = `${state.violations}/${state.maxViolations}`;
    $("vModalHint").textContent = locked
      ? "Nhật ký giám sát đã được gửi tới giáo viên."
      : `Còn ${state.maxViolations - state.violations} lần trước khi hệ thống tự động thu bài.`;
    $("btnDismissViolation").textContent = locked ? "Xem báo cáo kết quả" : "Tôi đã hiểu, quay lại làm bài";
    $("violationModal").classList.remove("hidden");
  }

  function finishExam(reason = "Chủ động") {
    if (!state.examActive) return;
    state.examActive = false;
    state.submitReason = reason;
    clearInterval(state.timerId);
    stopCamera();
    exitFullscreenSafe();
    closeSheet();
    $("confirmModal").classList.add("hidden");
    document.body.classList.remove("exam-locked");

    const elapsed = state.totalSeconds - state.remainingSeconds;
    const total = state.questions.length;
    let correct = 0;
    state.questions.forEach((q, idx) => {
      if (state.answers[idx] === q.answer) correct += 1;
    });
    const score = Number(((correct / total) * 10).toFixed(1));
    const status =
      reason === "Tự động thu bài" || state.violations >= state.maxViolations
        ? "locked"
        : state.violations > 0
        ? "warning"
        : "ok";

    addLog("info", "Kết thúc bài thi", `Nộp bài (${reason}) · Điểm: ${score}/10.`);

    const record = {
      id: `attempt-${Date.now()}`,
      name: state.student.name,
      className: state.student.className,
      code: state.student.code,
      examTitle: EXAM_BANKS[state.examKey].title,
      score,
      correct,
      total,
      violations: state.violations,
      maxViolations: state.maxViolations,
      status,
      submitReason: reason,
      elapsedText: formatMMSS(elapsed),
      logs: [...state.logs],
    };
    saveAttempt(record);
    renderResult(record);
    showScreen("result");
  }

  function renderTimeline(container, logs) {
    container.innerHTML = "";
    if (!logs || logs.length === 0) {
      container.innerHTML = '<div class="timeline-empty">Chưa có sự kiện nào được ghi nhận.</div>';
      return;
    }
    logs.forEach((log) => {
      const item = document.createElement("div");
      item.className = "timeline-item" + (log.type === "info" ? " info" : "");
      item.innerHTML = `<span class="timeline-time"></span><div class="timeline-body"><strong></strong><span></span></div>`;
      item.querySelector(".timeline-time").textContent = log.time;
      item.querySelector("strong").textContent = log.title;
      item.querySelector("span:last-child").textContent = log.detail;
      container.appendChild(item);
    });
  }

  function renderResult(record) {
    const pill = $("resultStatusPill");
    pill.classList.remove("warning", "danger");
    if (record.status === "ok") {
      pill.textContent = "Hợp lệ · Không vi phạm";
    } else if (record.status === "warning") {
      pill.textContent = `Cảnh báo · ${record.violations} lần vi phạm`;
      pill.classList.add("warning");
    } else {
      pill.textContent = "Tự động thu bài do vi phạm";
      pill.classList.add("danger");
    }

    $("scoreValue").textContent = String(record.score);
    $("resultStudentName").textContent = record.name;
    $("resultMeta").textContent = `${record.className} · ${record.code} · Thời gian ${record.elapsedText}`;
    $("statCorrect").textContent = `${record.correct}/${record.total}`;
    $("statViolations").textContent = `${record.violations}/${record.maxViolations}`;
    $("statReason").textContent = record.submitReason === "Tự động thu bài" ? "Thu bài" : record.submitReason;
    $("resultLogCount").textContent = `${record.logs.length} sự kiện`;

    renderTimeline($("resultLogList"), record.logs);

    const review = $("reviewList");
    review.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    state.questions.forEach((q, idx) => {
      const chosen = state.answers[idx];
      const isCorrect = chosen === q.answer;
      const div = document.createElement("div");
      div.className = "review-item " + (isCorrect ? "ok" : "bad");
      const chosenText = chosen === null ? "Chưa chọn" : `${letters[chosen]}. ${q.options[chosen]}`;
      const correctText = `${letters[q.answer]}. ${q.options[q.answer]}`;
      div.innerHTML = `<div class="review-q"></div><div class="review-a"></div>`;
      div.querySelector(".review-q").textContent = `Câu ${idx + 1}: ${q.q}`;
      div.querySelector(".review-a").textContent = isCorrect
        ? `Đúng — Bạn chọn ${chosenText}`
        : `Sai — Bạn chọn: ${chosenText} | Đáp án đúng: ${correctText}`;
      review.appendChild(div);
    });
  }

  function renderTeacherList() {
    const all = loadCandidates();
    $("tTotal").textContent = String(all.length);
    $("tOk").textContent = String(all.filter((c) => c.status === "ok").length);
    $("tWarn").textContent = String(all.filter((c) => c.status === "warning").length);
    $("tFlagged").textContent = String(all.filter((c) => c.status === "locked").length);

    const filtered = state.teacherFilter === "all" ? all : all.filter((c) => c.status === state.teacherFilter);
    const list = $("candidateList");
    list.innerHTML = "";

    if (filtered.length === 0) {
      list.innerHTML = '<div class="card timeline-empty">Không có thí sinh ở bộ lọc này.</div>';
      return;
    }

    filtered.forEach((cand) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "candidate-card";
      const badgeCls =
        cand.status === "ok" ? "status-ok" : cand.status === "warning" ? "status-warn" : "status-danger";
      const badgeLabel =
        cand.status === "ok" ? "Hợp lệ" : cand.status === "warning" ? `Cảnh báo (${cand.violations})` : "Thu bài";

      btn.innerHTML = `
        <div>
          <div class="cand-name"></div>
          <div class="cand-meta"></div>
        </div>
        <div class="cand-right">
          <span class="cand-score"></span>
          <span class="status-badge ${badgeCls}">${badgeLabel}</span>
        </div>
      `;
      btn.querySelector(".cand-name").textContent = cand.name;
      btn.querySelector(".cand-meta").textContent = `${cand.className} · ${cand.code} · ${cand.elapsedText}`;
      btn.querySelector(".cand-score").textContent = `${cand.score} điểm`;
      btn.addEventListener("click", () => {
        $("logModalTitle").textContent = `Nhật ký: ${cand.name}`;
        renderTimeline($("logModalBody"), cand.logs);
        $("logModal").classList.remove("hidden");
      });
      list.appendChild(btn);
    });
  }

  function openConfirmSubmit() {
    const answered = state.answers.filter((a) => a !== null).length;
    $("confirmDesc").textContent = `Bạn đã trả lời ${answered}/${state.questions.length} câu hỏi. Bạn chắc chắn muốn nộp bài?`;
    $("confirmModal").classList.remove("hidden");
  }

  // Event bindings
  $("startForm").addEventListener("submit", startExam);

  document.querySelectorAll(".tab-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.examActive) return;
      showScreen(btn.dataset.nav);
    });
  });

  $("btnFlagQuestion").addEventListener("click", () => {
    state.flags[state.currentIndex] = !state.flags[state.currentIndex];
    renderQuestion();
    renderPalette();
  });

  $("btnPrevQ").addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  $("btnNextQ").addEventListener("click", () => {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      openConfirmSubmit();
    }
  });

  $("btnOpenSheet").addEventListener("click", openSheet);
  $("btnCloseSheet").addEventListener("click", closeSheet);
  $("sheetBackdrop").addEventListener("click", closeSheet);
  $("btnSubmitFromSheet").addEventListener("click", () => {
    closeSheet();
    openConfirmSubmit();
  });

  $("btnCancelSubmit").addEventListener("click", () => $("confirmModal").classList.add("hidden"));
  $("btnConfirmSubmit").addEventListener("click", () => finishExam("Chủ động"));

  $("btnDismissViolation").addEventListener("click", () => {
    $("violationModal").classList.add("hidden");
  });

  $("btnOpenLog").addEventListener("click", () => {
    $("logModalTitle").textContent = `Nhật ký phiên thi (${state.logs.length})`;
    renderTimeline($("logModalBody"), state.logs);
    $("logModal").classList.remove("hidden");
  });
  $("btnCloseLogModal").addEventListener("click", () => $("logModal").classList.add("hidden"));

  $("btnToggleSim").addEventListener("click", () => {
    const actions = $("simActions");
    const expanded = actions.classList.toggle("hidden") === false;
    $("btnToggleSim").setAttribute("aria-expanded", String(expanded));
    $("simChevron").textContent = expanded ? "▴" : "▾";
  });

  document.querySelectorAll("[data-sim]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.dataset.sim;
      if (kind === "tab_switch") {
        triggerViolation(kind, "Rời màn hình thi", "Mô phỏng: chuyển sang ứng dụng/tab khác.", true);
      } else if (kind === "fullscreen_exit") {
        triggerViolation(kind, "Thoát toàn màn hình", "Mô phỏng: người dùng thoát chế độ fullscreen.", true);
      } else if (kind === "copy_attempt") {
        triggerViolation(kind, "Thao tác sao chép", "Mô phỏng: phát hiện cố gắng copy/paste câu hỏi.", true);
      } else if (kind === "face_missing") {
        triggerViolation(kind, "Không thấy khuôn mặt", "Mô phỏng: camera không phát hiện thí sinh trong khung hình.", true);
      }
    });
  });

  $("btnRetry").addEventListener("click", () => showScreen("home"));
  $("btnGoTeacherFromResult").addEventListener("click", () => showScreen("teacher"));

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.teacherFilter = chip.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderTeacherList();
    });
  });

  // Real browser proctoring listeners
  document.addEventListener("visibilitychange", () => {
    if (state.examActive && state.options.tabSwitch && document.hidden) {
      triggerViolation("tab_switch", "Rời màn hình thi", "Hệ thống phát hiện bạn đã chuyển tab hoặc thu nhỏ ứng dụng.");
    }
  });

  window.addEventListener("blur", () => {
    if (state.examActive && state.options.tabSwitch) {
      triggerViolation("tab_switch", "Mất tiêu điểm cửa sổ", "Hệ thống phát hiện bạn vừa chuyển sang cửa sổ khác.");
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (state.examActive && state.options.fullscreen && !document.fullscreenElement) {
      triggerViolation("fullscreen_exit", "Thoát toàn màn hình", "Vui lòng giữ chế độ toàn màn hình trong lúc làm bài.");
    }
  });

  ["copy", "cut", "paste", "contextmenu"].forEach((evtName) => {
    document.addEventListener(evtName, (ev) => {
      if (state.examActive && state.options.antiCopy) {
        ev.preventDefault();
        triggerViolation("copy_attempt", "Chặn sao chép", `Thao tác "${evtName}" không được phép trong phòng thi.`);
      }
    });
  });
})();
