/* Penyimpanan progres ujian di LocalStorage */
const ExamStorage = {
  get() { try { const r = localStorage.getItem(EXAM_CONFIG.storageKey); return r ? JSON.parse(r) : null; } catch (e) { return null; } },
  save(s) { try { localStorage.setItem(EXAM_CONFIG.storageKey, JSON.stringify(s)); return true; } catch (e) { return false; } },
  clear() { try { localStorage.removeItem(EXAM_CONFIG.storageKey); } catch (e) {} }
};
