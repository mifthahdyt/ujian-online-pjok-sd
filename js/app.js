/* SMART EXAM - pengelolaan tampilan, navigasi, dan alur ujian */
let S = null;               // state sesi ujian (disimpan di LocalStorage)
const $ = id => document.getElementById(id);
const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nl = t => esc(t).replace(/\n/g, "<br>");
const LET = "ABCDEFGH";
const TYPE_NAME = { PG: "Pilihan Ganda", MJ: "Menjodohkan", IS: "Isian Singkat", UR: "Uraian" };
let toastTimer = null, saveWarned = false;

function toast(msg, ms) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), ms || 3500);
}
function persist() { if (!ExamStorage.save(S) && !saveWarned) { saveWarned = true; toast("Penyimpanan browser tidak tersedia. Jangan menutup atau me-refresh halaman."); } }

function confirmBox(o) {
  const m = $("modal");
  m.innerHTML = `<div class="card" role="dialog" aria-modal="true"><h2 style="margin-top:0;color:var(--blue-d)">${o.title}</h2><div>${o.body}</div>
    <div class="row"><button class="btn ghost" id="mNo">${o.cancel || "Batal"}</button><button class="btn ${o.danger ? "red" : "green"}" id="mYes">${o.ok}</button></div></div>`;
  m.hidden = false;
  $("mNo").onclick = () => { m.hidden = true; };
  $("mYes").onclick = () => { m.hidden = true; o.onOk(); };
}

/* ---------- LANDING ---------- */
const ART = `<svg class="art float" viewBox="0 0 240 200" role="img" aria-label="Buku, pensil, dan bintang"><ellipse cx="120" cy="185" rx="90" ry="9" fill="#dbeafe"/><path d="M30 60 L120 80 L210 60 L210 160 L120 180 L30 160Z" fill="#1d4ed8"/><path d="M40 68 L120 86 L200 68 L200 152 L120 170 L40 152Z" fill="#fff"/><path d="M120 86 V170" stroke="#93c5fd" stroke-width="3"/><g stroke="#bfdbfe" stroke-width="4" stroke-linecap="round"><path d="M55 95 L105 106"/><path d="M55 115 L105 126"/><path d="M135 106 L185 95"/><path d="M135 126 L185 115"/></g><g transform="rotate(28 190 60)"><rect x="180" y="6" width="16" height="78" rx="3" fill="#fbbf24"/><path d="M180 84 L188 100 L196 84Z" fill="#fde68a"/><rect x="180" y="6" width="16" height="10" fill="#f87171"/></g><path d="M52 30 l6 14 15 1 -11 10 4 15 -14 -8 -14 8 4 -15 -11 -10 15 -1z" fill="#fbbf24"/></svg>`;

function viewLanding() {
  const C = EXAM_CONFIG;
  $("app").innerHTML = `<main class="view hero">
    <section><div class="logo">${"📘"} ${C.app} <span class="badge">Interactive Learning &amp; Online Examination</span></div>
      <h1>SELAMAT DATANG, PEJUANG PRESTASI!</h1>
      <p style="margin:0;color:#334155"><b>${C.mapel}</b><br>Kelas ${C.kelas} · Semester ${C.semester} · TP ${C.tahun}</p>
      <div class="facts"><div class="fact"><b>${QUESTIONS.length}</b><span>Jumlah soal</span></div><div class="fact"><b>${C.durasiMenit} menit</b><span>Durasi</span></div><div class="fact"><b>${C.nilaiMaks}</b><span>Nilai maksimal</span></div><div class="fact"><b>4 jenis</b><span>PG, Jodoh, Isian, Uraian</span></div></div>
      ${ART}</section>
    <section class="card"><h2 style="margin-top:0;color:var(--blue-d)">Petunjuk Pengerjaan</h2>
      <ol class="rules"><li>Isi nama dan kelasmu, lalu tekan <b>MULAI UJIAN</b>.</li><li>Waktu mulai berjalan setelah tombol ditekan.</li><li>Satu soal tampil satu per satu. Jawaban bisa diubah sebelum ujian selesai.</li><li>Jawaban tersimpan otomatis, aman walau halaman dimuat ulang.</li><li>Tekan <b>SELESAI UJIAN</b> jika sudah yakin. Ujian otomatis berakhir saat waktu habis.</li></ol>
      <label class="field">Nama Peserta<input id="inName" maxlength="40" autocomplete="off" placeholder="Tulis namamu"></label>
      <label class="field">Kelas<input id="inKelas" maxlength="10" value="${C.kelas}" placeholder="Contoh: 4A"></label>
      <p class="err" id="err"></p>
      <button class="btn yellow" style="width:100%;font-size:1.1rem" onclick="startExam()">MULAI UJIAN ▶</button></section></main>`;
  $("inName").addEventListener("keydown", e => { if (e.key === "Enter") startExam(); });
}

function startExam() {
  const name = $("inName").value.trim().replace(/\s+/g, " "), kelas = $("inKelas").value.trim();
  if (name.length < 2) { $("err").textContent = "Nama harus diisi (minimal 2 huruf)."; $("inName").focus(); return; }
  if (!kelas) { $("err").textContent = "Kelas harus diisi."; $("inKelas").focus(); return; }
  const now = Date.now();
  S = { name, kelas, startTs: now, endTs: now + EXAM_CONFIG.durasiMenit * 60000, answers: {}, cur: 0, status: "berjalan", manual: {} };
  persist(); viewExam();
}

/* ---------- UJIAN ---------- */
function viewExam() {
  const C = EXAM_CONFIG;
  $("app").innerHTML = `<div class="view"><header class="top"><div class="who">${esc(S.name)}<small>${C.mapel.split("(")[0].trim()} · Kelas ${esc(S.kelas)}</small></div><div class="timer" id="tm" aria-label="Sisa waktu">--</div><div class="bar" title="Progres"><i id="pb"></i></div></header>
    <div class="layout"><section class="card" id="qcard"></section>
    <aside class="card side"><h3>Daftar Soal</h3><div class="grid" id="grid"></div>
      <div class="stats"><div class="st"><b id="sTot">0</b><span>Total soal</span></div><div class="st"><b id="sDone">0</b><span>Sudah dijawab</span></div><div class="st"><b id="sLeft">0</b><span>Belum dijawab</span></div></div>
      <button class="btn red" style="width:100%" onclick="askFinish()">SELESAI UJIAN</button></aside></div></div>`;
  $("grid").innerHTML = QUESTIONS.map((q, i) => `<button class="n" id="g${i}" onclick="go(${i})" aria-label="Soal ${q.no}">${q.no}</button>`).join("");
  renderQuestion(); updateMeta();
  ExamTimer.start(S.endTs, left => {
    const el = $("tm"); if (!el) return;
    el.textContent = ExamTimer.fmt(left);
    el.className = "timer" + (left <= 60000 ? " danger" : left <= 300000 ? " warn" : "");
  }, () => { toast("Waktu habis! Jawabanmu dikumpulkan otomatis.", 5000); finish("waktu"); },
  m => toast(m === 5 ? "⏰ Sisa waktu 5 menit lagi!" : "⚠️ Sisa waktu 1 menit! Segera selesaikan.", 5000));
}

function renderQuestion() {
  const q = QUESTIONS[S.cur], a = S.answers[q.no]; let body = "";
  if (q.type === "PG") body = q.options.map((o, i) => `<button class="opt${a === i ? " sel" : ""}" onclick="pick(${q.no},${i})"><span class="l">${LET[i]}</span><span>${esc(o)}</span></button>`).join("");
  else if (q.type === "MJ") body = q.pairs.map((p, i) => `<div class="pair"><b>${i + 1}. ${esc(p.item)}</b><select aria-label="Pasangan ${esc(p.item)}" onchange="setMJ(${q.no},${i},this.value)"><option value="">— pilih pasangan —</option>${q.choices.map(c => `<option value="${esc(c)}"${a && a[i] === c ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></div>`).join("");
  else if (q.type === "IS") body = `<input class="ans" maxlength="80" autocomplete="off" placeholder="Ketik jawabanmu di sini" value="${esc(a || "")}" oninput="setText(${q.no},this.value)">`;
  else body = `<textarea maxlength="800" placeholder="Tulis jawabanmu di sini" oninput="setText(${q.no},this.value)">${esc(a || "")}</textarea>`;
  $("qcard").innerHTML = `<div class="qhead"><span class="qno">Soal ${q.no}</span><span class="tag">${TYPE_NAME[q.type]}</span><span class="tag">Bobot ${q.points}</span></div>
    <p class="qtext">${esc(q.text)}</p>${body}
    <div class="nav"><button class="btn ghost" onclick="go(${S.cur - 1})" ${S.cur === 0 ? "disabled" : ""}>◀ Sebelumnya</button><button class="btn" onclick="go(${S.cur + 1})" ${S.cur === QUESTIONS.length - 1 ? "disabled" : ""}>Selanjutnya ▶</button></div>`;
}

function updateMeta() {
  const done = QUESTIONS.filter(q => ExamGrading.isAnswered(q, S.answers[q.no])).length, n = QUESTIONS.length;
  $("sTot").textContent = n; $("sDone").textContent = done; $("sLeft").textContent = n - done;
  $("pb").style.width = (done / n * 100) + "%";
  QUESTIONS.forEach((q, i) => { const b = $("g" + i); if (b) b.className = "n" + (ExamGrading.isAnswered(q, S.answers[q.no]) ? " done" : "") + (i === S.cur ? " cur" : ""); });
}

function live() { if (!S || S.status !== "berjalan") return false; if (Date.now() >= S.endTs) { finish("waktu"); return false; } return true; }
function go(i) { if (!live() || i < 0 || i >= QUESTIONS.length) return; S.cur = i; persist(); renderQuestion(); updateMeta(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function pick(no, i) { if (!live()) return; S.answers[no] = i; persist(); renderQuestion(); updateMeta(); }
function setMJ(no, idx, v) { if (!live()) return; const q = QUESTIONS[no - 1], arr = S.answers[no] || q.pairs.map(() => ""); arr[idx] = v; S.answers[no] = arr; persist(); updateMeta(); }
function setText(no, v) { if (!live()) return; S.answers[no] = v; persist(); updateMeta(); }

function askFinish() {
  if (!live()) return;
  const done = QUESTIONS.filter(q => ExamGrading.isAnswered(q, S.answers[q.no])).length, left = QUESTIONS.length - done;
  confirmBox({ title: "Selesaikan ujian?", body: `<p>Soal terjawab: <b>${done}</b><br>Soal belum terjawab: <b style="color:var(--red)">${left}</b></p><p>Setelah diselesaikan, jawaban dikunci dan tidak dapat diubah.</p>`,
    ok: "Ya, Selesai", cancel: "Kembali Mengerjakan", onOk: () => finish("selesai") });
}

function finish(reason) {
  if (!S || S.status === "selesai") return;
  ExamTimer.stop(); $("modal").hidden = true;
  S.status = "selesai"; S.reason = reason; S.finishedAt = Math.min(Date.now(), S.endTs);
  persist(); viewResult();
}

/* ---------- HASIL ---------- */
function fmtAns(q, a) {
  if (!ExamGrading.isAnswered(q, a)) return "<i>(tidak dijawab)</i>";
  if (q.type === "PG") return `${LET[a]}. ${esc(q.options[a])}`;
  if (q.type === "MJ") return q.pairs.map((p, i) => `${esc(p.item)} → ${a[i] ? esc(a[i]) : "<i>(kosong)</i>"}`).join("<br>");
  return nl(a);
}
function fmtKey(q) {
  if (q.type === "PG") return `${LET[q.answer]}. ${esc(q.options[q.answer])}`;
  if (q.type === "MJ") return q.pairs.map(p => `${esc(p.item)} → ${esc(p.answer)}`).join("<br>");
  return esc(q.keyText);
}
const dur = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + " menit " + (s % 60) + " detik"; };

function viewResult() {
  ExamTimer.stop();
  const R = ExamGrading.gradeAll(QUESTIONS, S.answers, S.manual), URs = QUESTIONS.filter(q => q.type === "UR");
  const verified = URs.every(q => S.manual && S.manual[q.no] != null && S.manual[q.no] !== "");
  const notes = verified ? "✅ Nilai uraian sudah diperiksa dan diisi guru." : "ℹ️ <b>Nilai sementara.</b> Soal uraian (no. " + URs.map(q => q.no).join(" dan ") + ") dinilai otomatis dengan kata kunci, sehingga belum tentu mewakili penilaian guru. Guru dapat mengubahnya pada panel “Koreksi Guru” di bawah.";
  $("app").innerHTML = `<main class="view">
    <div class="logo" style="margin-bottom:10px">📘 ${EXAM_CONFIG.app}</div>
    <section class="score"><div>HASIL UJIAN ANDA</div><div class="big"><span id="sc">0</span><small> / ${EXAM_CONFIG.nilaiMaks}</small></div><div>${R.score >= 75 ? "🏆 Hebat! Pertahankan ya!" : R.score >= 50 ? "⭐ Bagus! Terus belajar!" : "💪 Jangan menyerah, ayo belajar lagi!"}</div></section>
    <p class="note">${notes}</p>
    <section class="card"><div class="kv"><b>Nama:</b> ${esc(S.name)} &nbsp; <b>Kelas:</b> ${esc(S.kelas)}</div><div class="kv"><b>Mata pelajaran:</b> ${EXAM_CONFIG.mapel}</div>
      <div class="kv"><b>Status:</b> ${S.reason === "waktu" ? "Selesai otomatis (waktu habis)" : "Diselesaikan peserta"} &nbsp; <b>Waktu pengerjaan:</b> ${dur(S.finishedAt - S.startTs)}</div>
      <div class="rstats"><div class="rs g"><b>${R.counts.benar}</b>Benar</div><div class="rs y"><b>${R.counts.sebagian}</b>Sebagian</div><div class="rs r"><b>${R.counts.salah}</b>Salah</div><div class="rs k"><b>${R.counts.kosong}</b>Tidak dijawab</div></div>
      <div class="kv">Total soal: <b>${QUESTIONS.length}</b> · Poin: <b>${R.total} / ${R.max}</b> · Nilai akhir: <b>${R.score}</b></div></section>
    <div class="actions noprint"><button class="btn" onclick="$('koreksi').scrollIntoView({behavior:'smooth'})">LIHAT KOREKSI</button><button class="btn yellow" onclick="window.print()">CETAK HASIL</button><button class="btn ghost" onclick="backHome()">KEMBALI KE BERANDA</button></div>
    <details class="teacher card"><summary>🧑‍🏫 Koreksi Guru (soal uraian)</summary>
      <p style="font-size:.9rem">Isi nilai 0 sampai bobot maksimal tiap soal uraian. Nilai ini menggantikan nilai otomatis.</p>
      ${URs.map(q => { const it = R.items[q.no - 1]; return `<label class="field">Soal ${q.no} (maks ${q.points}) — otomatis: ${ExamGrading.grade(q, S.answers[q.no]).earned.toFixed(2)}<input type="number" id="man${q.no}" min="0" max="${q.points}" step="0.5" value="${it.manual ? it.earned : ""}" placeholder="kosongkan untuk pakai nilai otomatis"></label>`; }).join("")}
      <button class="btn green" onclick="applyTeacher()">Terapkan Nilai Guru</button></details>
    <h2 id="koreksi" style="color:var(--blue-d)">Koreksi &amp; Pembahasan</h2>
    ${R.items.map(it => { const q = it.q; return `<article class="card rev ${it.status}"><span class="pill ${it.status}">${{ benar: "Benar", salah: "Salah", sebagian: "Sebagian", kosong: "Tidak dijawab" }[it.status]} · ${it.earned}/${it.max}</span>
      <div class="qhead"><span class="qno">${q.no}</span><span class="tag">${TYPE_NAME[q.type]}</span></div><p class="qtext" style="font-size:1rem">${esc(q.text)}</p>
      <div class="kv"><b>Jawabanmu:</b><br>${fmtAns(q, it.a)}</div><div class="kv"><b>Kunci jawaban:</b><br>${fmtKey(q)}</div>
      ${q.type === "UR" ? `<div class="kv"><small>${esc(q.rubric.note)}</small></div>` : ""}
      <div class="exp"><b>Pembahasan:</b> ${esc(q.explanation)}</div></article>`; }).join("")}
  </main>`;
  const el = $("sc"), t0 = performance.now();
  (function anim(t) { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(R.score * p * 10) / 10; if (p < 1) requestAnimationFrame(anim); else el.textContent = R.score; })(t0);
}

function applyTeacher() {
  if (!S || S.status !== "selesai") return;
  S.manual = S.manual || {};
  QUESTIONS.filter(q => q.type === "UR").forEach(q => {
    const v = $("man" + q.no).value.trim();
    if (v === "") delete S.manual[q.no]; else S.manual[q.no] = Math.max(0, Math.min(q.points, Number(v) || 0));
  });
  persist(); viewResult(); toast("Nilai guru diterapkan.");
}

function backHome() {
  confirmBox({ title: "Kembali ke beranda?", body: "<p>Sesi ini akan dihapus dari perangkat dan sesi baru dapat dimulai. Cetak hasil terlebih dahulu jika diperlukan.</p>", ok: "Ya, Hapus Sesi", danger: true, cancel: "Batal",
    onOk: () => { ExamTimer.stop(); ExamStorage.clear(); S = null; viewLanding(); window.scrollTo(0, 0); } });
}

/* ---------- START ---------- */
function boot() {
  S = ExamStorage.get();
  if (S && S.status === "selesai") return viewResult();
  if (S && S.status === "berjalan") { if (Date.now() >= S.endTs) { finish("waktu"); return; } return viewExam(); }
  viewLanding();
}
boot();
