/**
 * LOGIKA APLIKASI UJIAN ONLINE SD
 * Fitur:
 * - Manajemen State & Persistensi LocalStorage (tahan refresh)
 * - Timer Real-Time berbasis Timestamp (akurat meski pindah tab / refresh)
 * - Dukungan 5 Tipe Soal: PG, PG Kompleks (2 pilihan), Menjodohkan, Isian Singkat, Uraian
 * - Penilaian & Koreksi Otomatis terverifikasi kunci jawaban PDF
 */

(function () {
  "use strict";

  const STORAGE_KEY = "ujian_sd_bahasa_indonesia_iv_v1";

  // State Utama Aplikasi
  let appState = {
    status: "idle", // "idle" | "in_progress" | "completed"
    finishReason: null, // "manual" | "timeout"
    studentName: "",
    studentClass: "",
    startTime: null,
    endTime: null,
    finishedAt: null,
    currentIndex: 0,
    answers: {}, // { [questionNumber]: answerValue }
    result: null
  };

  let timerInterval = null;
  let isFinishing = false; // Pengaman agar proses selesai tidak berjalan > 1x

  // Elemen DOM
  const screens = {
    landing: document.getElementById("landing-screen"),
    exam: document.getElementById("exam-screen"),
    result: document.getElementById("result-screen")
  };

  // =========================================================================
  // INISIALISASI & LOCALSTORAGE
  // =========================================================================
  function init() {
    loadState();
    bindEvents();

    if (appState.status === "in_progress") {
      const remaining = getRemainingSeconds();
      if (remaining <= 0) {
        finalizeExam("timeout");
      } else {
        showScreen("exam");
        setupExamUI();
        startTimerLoop();
      }
    } else if (appState.status === "completed" && appState.result) {
      showScreen("result");
      renderResultScreen();
    } else {
      showScreen("landing");
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        appState = { ...appState, ...parsed };
      }
    } catch (err) {
      console.warn("Gagal membaca LocalStorage:", err);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (err) {
      console.warn("Gagal menyimpan ke LocalStorage:", err);
    }
  }

  function resetState() {
    localStorage.removeItem(STORAGE_KEY);
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    isFinishing = false;
    appState = {
      status: "idle",
      finishReason: null,
      studentName: "",
      studentClass: "",
      startTime: null,
      endTime: null,
      finishedAt: null,
      currentIndex: 0,
      answers: {},
      result: null
    };
  }

  function showScreen(screenName) {
    Object.keys(screens).forEach((key) => {
      const el = screens[key];
      if (key === screenName) {
        el.classList.add("active");
        el.setAttribute("aria-hidden", "false");
      } else {
        el.classList.remove("active");
        el.setAttribute("aria-hidden", "true");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // EVENT LISTENERS
  // =========================================================================
  function bindEvents() {
    // Form Mulai Ujian
    const startForm = document.getElementById("start-form");
    startForm.addEventListener("submit", handleStartExam);

    // Navigasi Soal
    document.getElementById("btn-prev").addEventListener("click", () => {
      if (appState.currentIndex > 0) {
        appState.currentIndex--;
        saveState();
        renderCurrentQuestion();
      }
    });

    document.getElementById("btn-next").addEventListener("click", () => {
      if (appState.currentIndex < EXAM_QUESTIONS.length - 1) {
        appState.currentIndex++;
        saveState();
        renderCurrentQuestion();
      }
    });

    // Tombol Selesai Ujian & Modal Konfirmasi
    document.getElementById("btn-finish-exam").addEventListener("click", openConfirmModal);
    document.getElementById("btn-cancel-finish").addEventListener("click", closeConfirmModal);
    document.getElementById("btn-confirm-finish").addEventListener("click", () => {
      closeConfirmModal();
      finalizeExam("manual");
    });

    // Tombol Halaman Hasil
    document.getElementById("btn-print-result").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("btn-scroll-review").addEventListener("click", () => {
      document.getElementById("review-section").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("btn-back-home").addEventListener("click", () => {
      const confirmed = window.confirm(
        "Kembali ke beranda akan mereset sesi ujian ini agar peserta baru dapat memulai. Pastikan kamu sudah mencetak/menyimpan hasil ujianmu. Lanjutkan?"
      );
      if (confirmed) {
        resetState();
        document.getElementById("student-name").value = "";
        document.getElementById("student-class").value = "IV";
        showScreen("landing");
      }
    });

    // Sinkronisasi timer segera saat siswa kembali membuka tab browser
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && appState.status === "in_progress") {
        updateTimerDisplay();
      }
    });
  }

  // =========================================================================
  // HALAMAN 1: VALIDASI & MULAI UJIAN
  // =========================================================================
  function handleStartExam(e) {
    e.preventDefault();
    const nameInput = document.getElementById("student-name");
    const classInput = document.getElementById("student-class");
    const nameErr = document.getElementById("name-error");
    const classErr = document.getElementById("class-error");

    const cleanName = nameInput.value.trim();
    const cleanClass = classInput.value.trim();
    let isValid = true;

    nameErr.textContent = "";
    classErr.textContent = "";
    nameInput.classList.remove("input-invalid");
    classInput.classList.remove("input-invalid");

    if (cleanName.length < 2) {
      nameErr.textContent = "Tuliskan nama lengkapmu terlebih dahulu (minimal 2 huruf).";
      nameInput.classList.add("input-invalid");
      nameInput.focus();
      isValid = false;
    }

    if (!cleanClass) {
      classErr.textContent = "Tuliskan kelasmu terlebih dahulu (contoh: IV-A).";
      classInput.classList.add("input-invalid");
      if (isValid) classInput.focus();
      isValid = false;
    }

    if (!isValid) return;

    const now = Date.now();
    appState = {
      status: "in_progress",
      finishReason: null,
      studentName: cleanName,
      studentClass: cleanClass,
      startTime: now,
      endTime: now + EXAM_METADATA.durationSeconds * 1000,
      finishedAt: null,
      currentIndex: 0,
      answers: {},
      result: null
    };

    saveState();
    showScreen("exam");
    setupExamUI();
    startTimerLoop();
  }

  // =========================================================================
  // TIMER REAL-TIME BERBASIS TIMESTAMP
  // =========================================================================
  function getRemainingSeconds() {
    if (!appState.endTime) return 0;
    const diffMs = appState.endTime - Date.now();
    return Math.max(0, Math.ceil(diffMs / 1000));
  }

  function startTimerLoop() {
    if (timerInterval) clearInterval(timerInterval);
    updateTimerDisplay();
    timerInterval = setInterval(() => {
      updateTimerDisplay();
    }, 250);
  }

  function updateTimerDisplay() {
    if (appState.status !== "in_progress") return;

    const remaining = getRemainingSeconds();
    const timerDisplay = document.getElementById("timer-display");
    const timerBox = document.getElementById("timer-box");
    const warningBanner = document.getElementById("time-warning-banner");

    timerDisplay.textContent = formatHMS(remaining);

    // Indikator Peringatan 5 Menit & 1 Menit
    timerBox.classList.remove("warning-5", "warning-1");
    if (remaining <= 60 && remaining > 0) {
      timerBox.classList.add("warning-1");
      warningBanner.classList.remove("hidden");
      warningBanner.classList.add("critical");
      warningBanner.textContent = "🚨 PERHATIAN: Waktu tersisa kurang dari 1 MENIT! Segera periksa jawabanmu!";
    } else if (remaining <= 300 && remaining > 60) {
      timerBox.classList.add("warning-5");
      warningBanner.classList.remove("hidden", "critical");
      warningBanner.textContent = "⚠️ Peringatan: Sisa waktu ujian kurang dari 5 MENIT!";
    } else {
      warningBanner.classList.add("hidden");
    }

    if (remaining <= 0) {
      finalizeExam("timeout");
    }
  }

  function formatHMS(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(" : ");
  }

  function formatReadableDuration(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    if (mins === 0) return `${secs} detik`;
    return `${mins} menit${secs} detik`;
  }

  // =========================================================================
  // HALAMAN 2: RENDER SOAL & NAVIGASI
  // =========================================================================
  function setupExamUI() {
    document.getElementById("display-name").textContent = appState.studentName;
    document.getElementById("display-class").textContent = appState.studentClass;
    renderNumberGrid();
    renderCurrentQuestion();
    updateProgressStats();
  }

  function isQuestionAnswered(q) {
    const val = appState.answers[q.number];
    if (val === undefined || val === null) return false;

    if (q.type === "single") {
      return typeof val === "string" && val.length > 0;
    }
    if (q.type === "multiple") {
      return Array.isArray(val) && val.length > 0;
    }
    if (q.type === "matching") {
      if (typeof val !== "object") return false;
      return q.leftItems.every((item) => Boolean(val[item.id]));
    }
    if (q.type === "short_text" || q.type === "essay") {
      return typeof val === "string" && val.trim().length > 0;
    }
    if (q.type === "essay_dual") {
      if (typeof val !== "object") return false;
      return q.subFields.some((sf) => val[sf.id] && val[sf.id].trim().length > 0);
    }
    return false;
  }

  function renderNumberGrid() {
    const grid = document.getElementById("number-grid");
    grid.innerHTML = "";

    EXAM_QUESTIONS.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "num-btn";
      btn.textContent = q.number;
      btn.setAttribute("aria-label", `Soal nomor ${q.number}`);  if (isQuestionAnswered(q)) btn.classList.add("answered"); if (idx === appState.currentIndex) btn.classList.add("current");  btn.addEventListener("click", () => { appState.currentIndex = idx; saveState(); renderCurrentQuestion(); });  grid.appendChild(btn); }); }  function updateProgressStats() { const answeredCount = EXAM_QUESTIONS.filter((q) => isQuestionAnswered(q)).length; const unansweredCount = EXAM_QUESTIONS.length - answeredCount; const percent = Math.round((answeredCount / EXAM_QUESTIONS.length) * 100);  document.getElementById("header-answered-count").textContent = answeredCount; document.getElementById("stat-answered").textContent = answeredCount; document.getElementById("stat-unanswered").textContent = unansweredCount;  const fill = document.getElementById("exam-progress-fill"); const wrap = document.getElementById("exam-progress-bar-wrap"); fill.style.width = `${percent}%`;
    wrap.setAttribute("aria-valuenow", answeredCount);

    renderNumberGrid();
  }

  function renderCurrentQuestion() {
    const q = EXAM_QUESTIONS[appState.currentIndex];
    document.getElementById("current-q-num").textContent = q.number;
    document.getElementById("q-badge").textContent = `Soal No. ${q.number}`;
    document.getElementById("q-type-badge").textContent = q.typeLabel;
    document.getElementById("q-instruction").textContent = q.instruction;
    document.getElementById("q-text").textContent = q.question;

    // Render Stimulus
    const stimulusEl = document.getElementById("q-stimulus");
    stimulusEl.innerHTML = buildStimulusHTML(q);

    // Render Area Jawaban sesuai Tipe Soal
    const answerContainer = document.getElementById("answer-container");
    answerContainer.innerHTML = "";

    if (q.type === "single") {
      renderSingleChoice(q, answerContainer);
    } else if (q.type === "multiple") {
      renderMultipleChoice(q, answerContainer);
    } else if (q.type === "matching") {
      renderMatching(q, answerContainer);
    } else if (q.type === "short_text") {
      renderShortText(q, answerContainer);
    } else if (q.type === "essay") {
      renderEssay(q, answerContainer);
    } else if (q.type === "essay_dual") {
      renderDualEssay(q, answerContainer);
    }

    // State tombol Sebelumnya & Selanjutnya
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    btnPrev.disabled = appState.currentIndex === 0;
    btnNext.disabled = appState.currentIndex === EXAM_QUESTIONS.length - 1;

    renderNumberGrid();
  }

  function buildStimulusHTML(q) {
    if (q.stimulusType === "none") return "";

    if (q.stimulusType === "poem") {
      const titleHTML = q.stimulusTitle ? `<div class="poem-title">${escapeHTML(q.stimulusTitle)}</div>` : "";
      const stanzasHTML = q.stimulusContent
        .map((stanza) => `<div class="poem-stanza">${escapeHTML(stanza).replace(/\n/g, "<br>")}</div>`)
        .join("");
      return `<div class="poem-box">${titleHTML}${stanzasHTML}</div>`;
    }

    if (q.stimulusType === "text") {
      const titleHTML = q.stimulusTitle ? `<div class="poem-title">${escapeHTML(q.stimulusTitle)}</div>` : "";
      const textHTML = escapeHTML(q.stimulusContent).replace(/\n/g, "<br>");
      return `<div class="reading-box">${titleHTML}${textHTML}</div>`;
    }

    if (q.stimulusType === "illustration_text") {
      const imgHTML = `
        <div class="illustration-box">
          <img src="${q.imageSrc}" alt="${escapeHTML(q.imageCaption || "Ilustrasi soal")}" />
          ${q.imageCaption ? `<div class="illustration-caption">${escapeHTML(q.imageCaption)}</div>` : ""}
        </div>`;
      const textHTML = `<div class="reading-box">${escapeHTML(q.stimulusContent).replace(/\n/g, "<br>")}</div>`;
      return imgHTML + textHTML;
    }

    if (q.stimulusType === "table") {
      const headers = q.tableHeaders.map((h) => `<th>${escapeHTML(h)}</th>`).join(""); const rows = q.tableRows .map((r) => `<tr>${r.map((cell) => `<td>${escapeHTML(cell)}</td>`).join("")}</tr>`)
        .join("");
      return `
        <div class="stimulus-table-wrap">
          <table class="stimulus-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    return "";
  }

  // 1. Pilihan Ganda Biasa
  function renderSingleChoice(q, container) {
    const list = document.createElement("div");
    list.className = "options-list";
    const selected = appState.answers[q.number] || "";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (selected === opt.key ? " selected" : "");
      btn.innerHTML = `
        <span class="option-key">${opt.key}</span>
        <span class="option-text">${escapeHTML(opt.text)}</span>
      `;
      btn.addEventListener("click", () => {
        appState.answers[q.number] = opt.key;
        saveState();
        updateProgressStats();
        renderCurrentQuestion();
      });
      list.appendChild(btn);
    });

    container.appendChild(list);
  }

  // 2. Pilihan Ganda Kompleks (Memilih 2 Jawaban)
  function renderMultipleChoice(q, container) {
    const selectedArr = Array.isArray(appState.answers[q.number]) ? appState.answers[q.number] : [];

    const hint = document.createElement("div");
    hint.className = "complex-hint";
    hint.textContent = `Dipilih: ${selectedArr.length} dari 2 jawaban (klik opsi untuk memilih atau membatalkan)`;
    container.appendChild(hint);

    const list = document.createElement("div");
    list.className = "options-list";

    q.options.forEach((opt) => {
      const isSelected = selectedArr.includes(opt.key);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card" + (isSelected ? " selected" : "");
      btn.innerHTML = `
        <span class="option-key">${isSelected ? "✓" : opt.key}</span>
        <span class="option-text"><strong>${opt.key}.</strong>${escapeHTML(opt.text)}</span>
      `;
      btn.addEventListener("click", () => {
        let updated = [...selectedArr];
        if (updated.includes(opt.key)) {
          updated = updated.filter((k) => k !== opt.key);
        } else {
          if (updated.length >= 2) {
            // Ganti pilihan paling awal jika sudah memilih 2
            updated.shift();
          }
          updated.push(opt.key);
        }
        updated.sort();
        appState.answers[q.number] = updated;
        saveState();
        updateProgressStats();
        renderCurrentQuestion();
      });
      list.appendChild(btn);
    });

    container.appendChild(list);
  }

  // 3. Menjodohkan
  function renderMatching(q, container) {
    const currentMap = typeof appState.answers[q.number] === "object" && appState.answers[q.number] !== null
      ? { ...appState.answers[q.number] }
      : {};

    const wrapper = document.createElement("div");
    wrapper.className = "matching-wrapper";

    // Daftar Pilihan Lajur Kanan sebagai Referensi Jelas
    const refBox = document.createElement("div");
    refBox.className = "matching-reference";
    refBox.innerHTML = `
      <h4>📌 Pilihan Lajur Kanan:</h4>
      <ul class="matching-ref-list">
        ${q.rightOptions.map((ro) => `<li>${escapeHTML(ro.text)}</li>`).join("")}
      </ul>
    `;
    wrapper.appendChild(refBox);

    const rowsWrap = document.createElement("div");
    rowsWrap.className = "matching-rows";

    q.leftItems.forEach((item) => {
      const row = document.createElement("div");
      const chosenKey = currentMap[item.id] || "";
      row.className = "matching-row" + (chosenKey ? " filled" : "");

      const leftLabel = document.createElement("div");
      leftLabel.className = "matching-left";
      leftLabel.textContent = item.text;

      const select = document.createElement("select");
      select.className = "matching-select";
      select.setAttribute("aria-label", `Pasangan untuk ${item.text}`);

      const defaultOpt = document.createElement("option");
      defaultOpt.value = "";
      defaultOpt.textContent = "-- Pilih Pasangan --";
      select.appendChild(defaultOpt);

      q.rightOptions.forEach((ro) => {
        const optEl = document.createElement("option");
        optEl.value = ro.key;
        optEl.textContent = ro.text;
        if (chosenKey === ro.key) optEl.selected = true;
        select.appendChild(optEl);
      });

      select.addEventListener("change", (e) => {
        currentMap[item.id] = e.target.value;
        appState.answers[q.number] = currentMap;
        saveState();
        updateProgressStats();
        row.classList.toggle("filled", Boolean(e.target.value));
      });

      row.appendChild(leftLabel);
      row.appendChild(select);
      rowsWrap.appendChild(row);
    });

    wrapper.appendChild(rowsWrap);
    container.appendChild(wrapper);
  }

  // 4. Isian Singkat
  function renderShortText(q, container) {
    const wrap = document.createElement("div");
    wrap.className = "text-answer-box";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "short-input";
    input.placeholder = q.placeholder || "Ketik jawabanmu di sini...";
    input.value = typeof appState.answers[q.number] === "string" ? appState.answers[q.number] : "";

    input.addEventListener("input", (e) => {
      appState.answers[q.number] = e.target.value;
      saveState();
      updateProgressStats();
    });

    wrap.appendChild(input);
    container.appendChild(wrap);
  }

  // 5A. Uraian Tunggal
  function renderEssay(q, container) {
    const wrap = document.createElement("div");
    wrap.className = "text-answer-box";

    const textarea = document.createElement("textarea");
    textarea.className = "essay-textarea";
    textarea.placeholder = q.placeholder || "Tuliskan jawaban lengkapmu di sini...";
    textarea.value = typeof appState.answers[q.number] === "string" ? appState.answers[q.number] : "";

    textarea.addEventListener("input", (e) => {
      appState.answers[q.number] = e.target.value;
      saveState();
      updateProgressStats();
    });

    wrap.appendChild(textarea);
    container.appendChild(wrap);
  }

  // 5B. Uraian Dua Bagian (No. 17 & No. 20)
  function renderDualEssay(q, container) {
    const currentObj = typeof appState.answers[q.number] === "object" && appState.answers[q.number] !== null
      ? { ...appState.answers[q.number] }
      : {};

    const grid = document.createElement("div");
    grid.className = "dual-essay-grid";

    q.subFields.forEach((sf) => {
      const group = document.createElement("div");
      group.className = "sub-essay-group";

      const label = document.createElement("label");
      label.textContent = sf.label;

      const textarea = document.createElement("textarea");
      textarea.className = "essay-textarea";
      textarea.style.minHeight = "95px";
      textarea.placeholder = sf.placeholder;
      textarea.value = currentObj[sf.id] || "";

      textarea.addEventListener("input", (e) => {
        currentObj[sf.id] = e.target.value;
        appState.answers[q.number] = currentObj;
        saveState();
        updateProgressStats();
      });

      group.appendChild(label);
      group.appendChild(textarea);
      grid.appendChild(group);
    });

    container.appendChild(grid);
  }

  // =========================================================================
  // MODAL KONFIRMASI SELESAI
  // =========================================================================
  function openConfirmModal() {
    const answeredCount = EXAM_QUESTIONS.filter((q) => isQuestionAnswered(q)).length;
    const unansweredCount = EXAM_QUESTIONS.length - answeredCount;

    document.getElementById("modal-answered-count").textContent = `${answeredCount} Soal`; document.getElementById("modal-unanswered-count").textContent = `${unansweredCount} Soal`;

    const warnEl = document.getElementById("modal-warning-text");
    if (unansweredCount > 0) {
      warnEl.textContent = `Masih ada ${unansweredCount} soal yang belum dijawab. Yakin ingin mengakhiri ujian?`;
    } else {
      warnEl.textContent = "Semua 20 soal sudah dijawab! Siap melihat hasil nilaimu?";
    }

    document.getElementById("confirm-modal").classList.remove("hidden");
  }

  function closeConfirmModal() {
    document.getElementById("confirm-modal").classList.add("hidden");
  }

  // =========================================================================
  // PENYELESAIAN UJIAN & KOREKSI OTOMATIS
  // =========================================================================
  function finalizeExam(reason) {
    if (isFinishing || appState.status === "completed") return;
    isFinishing = true;

    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    closeConfirmModal();

    const now = Date.now();
    const effectiveFinish = reason === "timeout" ? appState.endTime : Math.min(now, appState.endTime);
    const elapsedSeconds = Math.max(1, Math.round((effectiveFinish - appState.startTime) / 1000));

    const evaluation = evaluateAllAnswers();

    appState.status = "completed";
    appState.finishReason = reason;
    appState.finishedAt = effectiveFinish;
    appState.result = {
      ...evaluation,
      elapsedSeconds
    };

    saveState();
    showScreen("result");
    renderResultScreen();
  }

  function evaluateAllAnswers() {
    let totalPoints = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let emptyCount = 0;
    const details = [];

    EXAM_QUESTIONS.forEach((q) => {
      const answered = isQuestionAnswered(q);
      const userVal = appState.answers[q.number];
      let earnedPoints = 0;
      let status = "empty"; // "correct" | "wrong" | "empty"
      let userDisplay = "Tidak dijawab";
      let keyDisplay = "";

      if (q.type === "single") {
        const keyOpt = q.options.find((o) => o.key === q.answer);
        keyDisplay = `${q.answer}.${keyOpt ? keyOpt.text : ""}`;

        if (!answered) {
          status = "empty";
          emptyCount++;
        } else {
          const userOpt = q.options.find((o) => o.key === userVal);
          userDisplay = `${userVal}.${userOpt ? userOpt.text : ""}`;
          if (userVal === q.answer) {
            status = "correct";
            earnedPoints = 5;
            correctCount++;
          } else {
            status = "wrong";
            wrongCount++;
          }
        }
      } else if (q.type === "multiple") {
        keyDisplay = q.answer
          .map((k) => {
            const opt = q.options.find((o) => o.key === k);
            return `${k}.${opt ? opt.text : ""}`;
          })
          .join(" & ");

        if (!answered) {
          status = "empty";
          emptyCount++;
        } else {
          userDisplay = userVal
            .map((k) => {
              const opt = q.options.find((o) => o.key === k);
              return `${k}.${opt ? opt.text : ""}`;
            })
            .join(" & ");

          const matched = userVal.filter((k) => q.answer.includes(k)).length;
          if (matched === 2 && userVal.length === 2) {
            status = "correct";
            earnedPoints = 5;
            correctCount++;
          } else if (matched === 1) {
            status = "wrong";
            earnedPoints = 2.5;
            wrongCount++;
          } else {
            status = "wrong";
            wrongCount++;
          }
        }
      } else if (q.type === "matching") {
        const totalPairs = q.leftItems.length;
        keyDisplay = q.leftItems
          .map((item) => `${item.text} →${q.answer[item.id]}`)
          .join(" | ");

        if (!answered) {
          status = "empty";
          emptyCount++;
        } else {
          let rightPairs = 0;
          userDisplay = q.leftItems
            .map((item) => {
              const chosen = userVal[item.id] || "-";
              if (chosen === q.answer[item.id]) rightPairs++;
              return `${item.text} →${chosen}`;
            })
            .join(" | ");

          earnedPoints = Number(((rightPairs / totalPairs) * 5).toFixed(2));
          if (rightPairs === totalPairs) {
            status = "correct";
            correctCount++;
          } else {
            status = "wrong";
            wrongCount++;
          }
        }
      } else if (q.type === "short_text") {
        keyDisplay = q.answerDisplay;

        if (!answered) {
          status = "empty";
          emptyCount++;
        } else {
          userDisplay = userVal.trim();
          const norm = normalizeText(userDisplay);
          const isMatch = q.keywords.some((group) =>
            group.every((kw) => norm.includes(normalizeText(kw)))
          );
          if (isMatch) {
            status = "correct";
            earnedPoints = 5;
            correctCount++;
          } else {
            status = "wrong";
            wrongCount++;
          }
        }
      } else if (q.type === "essay" || q.type === "essay_dual") {
        keyDisplay = q.answerDisplay;

        if (!answered) {
          status = "empty";
          emptyCount++;
        } else {
          if (q.type === "essay") {
            userDisplay = userVal.trim();
          } else {
            userDisplay = q.subFields
              .map((sf) => `${sf.label}${(userVal[sf.id] || "-").trim()}`)
              .join("\n");
          }

          const norm = normalizeText(userDisplay);
          let matchedGroups = 0;
          q.rubricGroups.forEach((group) => {
            if (group.some((kw) => norm.includes(normalizeText(kw)))) {
              matchedGroups++;
            }
          });

          if (matchedGroups === q.rubricGroups.length && norm.length >= 12) {
            status = "correct";
            earnedPoints = 5;
            correctCount++;
          } else if (matchedGroups >= 1) {
            status = "wrong";
            earnedPoints = 2.5;
            wrongCount++;
          } else {
            status = "wrong";
            wrongCount++;
          }
        }
      }

      totalPoints += earnedPoints;
      details.push({
        number: q.number,
        typeLabel: q.typeLabel,
        question: q.question,
        status,
        earnedPoints,
        userDisplay,
        keyDisplay,
        explanation: q.explanation
      });
    });

    const finalScore = Math.min(100, Math.round(totalPoints));

    return {
      finalScore,
      correctCount,
      wrongCount,
      emptyCount,
      details
    };
  }

  function normalizeText(str) {
    return String(str)
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()"'?]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // =========================================================================
  // HALAMAN 3: RENDER HASIL & KOREKSI LENGKAP
  // =========================================================================
  function renderResultScreen() {
    const res = appState.result;
    if (!res) return;

    // Pemberitahuan jika waktu habis otomatis
    const timeoutNotice = document.getElementById("timeout-notice");
    if (appState.finishReason === "timeout") {
      timeoutNotice.classList.remove("hidden");
    } else {
      timeoutNotice.classList.add("hidden");
    }

    // Identitas
    document.getElementById("res-name").textContent = appState.studentName;
    document.getElementById("res-class").textContent = appState.studentClass;
    document.getElementById("res-duration").textContent = formatReadableDuration(res.elapsedSeconds);

    const statusPill = document.getElementById("res-status");
    if (appState.finishReason === "timeout") {
      statusPill.textContent = "WAKTU HABIS";
      statusPill.classList.add("timeout");
    } else {
      statusPill.textContent = "SELESAI";
      statusPill.classList.remove("timeout");
    }

    // Nilai Akhir & Predikat Ramah Anak
    document.getElementById("final-score").textContent = res.finalScore;
    document.getElementById("res-score-card").textContent = res.finalScore;
    document.getElementById("res-correct").textContent = res.correctCount;
    document.getElementById("res-wrong").textContent = res.wrongCount;
    document.getElementById("res-empty").textContent = res.emptyCount;

    const predicateEl = document.getElementById("score-predicate");
    const motivationEl = document.getElementById("result-motivation");
    if (res.finalScore >= 85) {
      predicateEl.textContent = "Luar Biasa! 🌟";
      motivationEl.textContent = "Selamat! Kamu menguasai materi Bahasa Indonesia dengan sangat baik!";
    } else if (res.finalScore >= 70) {
      predicateEl.textContent = "Bagus Sekali! 👍";
      motivationEl.textContent = "Hasil yang bagus! Periksa kembali beberapa nomor untuk belajar lebih teliti.";
    } else {
      predicateEl.textContent = "Tetap Semangat! 💪";
      motivationEl.textContent = "Jangan menyerah! Pelajari pembahasan di bawah ini agar semakin paham.";
    }

    // Render Daftar Koreksi 1–20
    const reviewList = document.getElementById("review-list");
    reviewList.innerHTML = "";

    res.details.forEach((item) => {
      const card = document.createElement("article");
      card.className = `review-card ${item.status}`;

      let badgeText = "⚪ Tidak Dijawab (0 Poin)";
      let userBoxClass = "user-empty";
      if (item.status === "correct") {
        badgeText = `✅ Benar (+${item.earnedPoints} Poin)`;
        userBoxClass = "user-correct";
      } else if (item.status === "wrong") {
        badgeText = item.earnedPoints > 0
          ? `⚠️ Sebagian Benar (+${item.earnedPoints} Poin)`
          : "❌ Salah (0 Poin)";
        userBoxClass = "user-wrong";
      }

      card.innerHTML = `
        <div class="review-card-top">
          <span class="review-num">Soal No. ${item.number} • ${escapeHTML(item.typeLabel)}</span>
          <span class="review-status-badge ${item.status}">${badgeText}</span>
        </div>
        <div class="review-question">${escapeHTML(item.question)}</div>
        <div class="review-answers-box">
          <div class="ans-compare ${userBoxClass}">
            <span class="ans-compare-label">Jawaban Kamu:</span>
            <div>${escapeHTML(item.userDisplay).replace(/\n/g, "<br>")}</div>
          </div>
          <div class="ans-compare key-box">
            <span class="ans-compare-label">Kunci Jawaban Benar:</span>
            <div>${escapeHTML(item.keyDisplay).replace(/\n/g, "<br>")}</div>
          </div>
        </div>
        <div class="explanation-box">
          <strong>💡 Pembahasan:</strong> ${escapeHTML(item.explanation)}
        </div>
      `;

      reviewList.appendChild(card);
    });
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Jalankan Aplikasi
  document.addEventListener("DOMContentLoaded", init);
})();
