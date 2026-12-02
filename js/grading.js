/* Penilaian otomatis. Nilai = total poin / poin maksimal x 100 */
const ExamGrading = {
  norm(t) { return String(t == null ? "" : t).toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(); },
  isAnswered(q, a) {
    if (q.type === "PG") return Number.isInteger(a);
    if (q.type === "MJ") return Array.isArray(a) && a.some(v => v);
    return this.norm(a) !== "";
  },
  grade(q, a) {
    const max = q.points; let earned = 0; const answered = this.isAnswered(q, a);
    if (answered) {
      if (q.type === "PG") earned = a === q.answer ? max : 0;
      else if (q.type === "MJ") q.pairs.forEach((p, i) => { if (a[i] === p.answer) earned += max / q.pairs.length; });
      else if (q.type === "IS") { const n = " " + this.norm(a) + " "; earned = q.accept.some(k => n.includes(" " + this.norm(k) + " ")) ? max : 0; }
      else { const n = this.norm(a); const hit = q.rubric.elements.filter(e => e.keys.some(k => n.includes(this.norm(k)))).length;
             earned = Math.min(hit, q.rubric.need) / q.rubric.need * max; }
    }
    earned = Math.round(earned * 100) / 100;
    const status = !answered ? "kosong" : earned >= max - 1e-9 ? "benar" : earned > 0 ? "sebagian" : "salah";
    return { earned, max, status, answered };
  },
  gradeAll(questions, answers, manual) {
    manual = manual || {};
    const items = questions.map(q => {
      const g = this.grade(q, answers[q.no]);
      if (q.type === "UR" && manual[q.no] != null && manual[q.no] !== "") {
        const m = Math.max(0, Math.min(q.points, Number(manual[q.no]) || 0));
        g.earned = m; g.manual = true;
        g.status = m >= q.points ? "benar" : m > 0 ? "sebagian" : (g.answered ? "salah" : "kosong");
      }
      return Object.assign({ q, a: answers[q.no] }, g);
    });
    const total = Math.round(items.reduce((s, i) => s + i.earned, 0) * 100) / 100;
    const max = items.reduce((s, i) => s + i.max, 0);
    const score = Math.min(100, Math.max(0, Math.round(total / max * 1000) / 10));
    const counts = { benar: 0, sebagian: 0, salah: 0, kosong: 0 };
    items.forEach(i => counts[i.status]++);
    return { items, total, max, score, counts };
  }
};
