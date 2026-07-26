/**
 * Hafal Matematika Dasar - Premium Learning App
 * Vanilla JS Implementation
 */

// --- Audio System (Web Audio API) ---
const AudioEngine = {
    ctx: null,
    muted: false,
    
    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        const saved = localStorage.getItem('math_muted');
        if (saved) this.muted = saved === 'true';
        this.updateIcon();
    },
    
    playTone(freq, type, duration, vol=0.1) {
        if (this.muted) return;
        if (!this.ctx) this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    },
    
    correct() { this.playTone(600, 'sine', 0.1, 0.2); setTimeout(() => this.playTone(800, 'sine', 0.2, 0.2), 100); },
    wrong() { this.playTone(150, 'sawtooth', 0.3, 0.2); },
    levelUp() {
        [400, 500, 600, 800, 1000].forEach((f, i) => {
            setTimeout(() => this.playTone(f, 'square', 0.1, 0.1), i * 100);
        });
    },
    toggle() {
        this.muted = !this.muted;
        localStorage.setItem('math_muted', this.muted);
        this.updateIcon();
    },
    updateIcon() {
        const btn = document.getElementById('btn-mute');
        if(btn) btn.textContent = this.muted ? '🔇' : '🔊';
    }
};

// --- State Management ---
const StorageKey = 'math_premium_data';
const defaultState = {
    xp: 0,
    level: 1,
    streakDays: 0,
    lastPlayedDate: null,
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    categoryStats: {}, // { categoryId: { correct, wrong } }
    srsQueue: [] 
};

const State = {
    data: null,
    
    load() {
        const saved = localStorage.getItem(StorageKey);
        if (saved) {
            this.data = { ...defaultState, ...JSON.parse(saved) };
        } else {
            this.data = JSON.parse(JSON.stringify(defaultState));
        }
        this.checkStreak();
    },
    
    save() {
        localStorage.setItem(StorageKey, JSON.stringify(this.data));
        UI.updateTopBar();
    },
    
    checkStreak() {
        const today = new Date().toDateString();
        if (this.data.lastPlayedDate !== today) {
            // Check if it was yesterday
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (this.data.lastPlayedDate === yesterday.toDateString()) {
                // Keep streak
            } else if (this.data.lastPlayedDate) {
                // Missed a day
                this.data.streakDays = 0;
            }
        }
    },
    
    addPlayToday() {
        const today = new Date().toDateString();
        if (this.data.lastPlayedDate !== today) {
            this.data.streakDays++;
            this.data.lastPlayedDate = today;
            this.save();
        }
    },
    
    addXP(amount) {
        this.data.xp += amount;
        const nextLevelXP = this.data.level * 100;
        if (this.data.xp >= nextLevelXP) {
            this.data.xp -= nextLevelXP;
            this.data.level++;
            AudioEngine.levelUp();
            Confetti.burst();
            alert(`Selamat! Anda naik ke Level ${this.data.level}!`);
        }
        this.save();
    },
    
    recordAnswer(category, isCorrect) {
        this.data.totalQuestions++;
        if (isCorrect) this.data.correctAnswers++;
        else this.data.wrongAnswers++;
        
        if (!this.data.categoryStats[category]) {
            this.data.categoryStats[category] = { correct: 0, wrong: 0 };
        }
        if (isCorrect) this.data.categoryStats[category].correct++;
        else this.data.categoryStats[category].wrong++;
        
        this.save();
    },
    
    getLevelName() {
        const l = this.data.level;
        if (l < 3) return "Pemula";
        if (l < 5) return "Pelajar";
        if (l < 10) return "Cepat";
        if (l < 20) return "Master Hitung";
        return "Legenda Numerik";
    }
};

// --- Question Generators ---
const Utils = {
    rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },
    pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
};

const Generators = {
    perkalian() {
        const a = Utils.rand(1, 15);
        const b = Utils.rand(1, 15);
        return { text: `${a} × ${b} = ?`, answer: (a * b).toString(), category: 'perkalian' };
    },
    pembagian() {
        const b = Utils.rand(1, 15);
        const ans = Utils.rand(1, 15);
        const a = b * ans;
        return { text: `${a} ÷ ${b} = ?`, answer: ans.toString(), category: 'pembagian' };
    },
    kuadrat() {
        const a = Utils.rand(1, 100);
        return { text: `${a}² = ?`, answer: (a * a).toString(), category: 'kuadrat' };
    },
    akar() {
        const a = Utils.rand(1, 100);
        const sq = a * a;
        return { text: `√${sq} = ?`, answer: a.toString(), category: 'akar' };
    },
    pangkat() {
        const bases = [2,3,4,5,10];
        const a = Utils.pick(bases);
        let maxExp = 3;
        if(a === 2) maxExp = 10;
        if(a === 3) maxExp = 6;
        if(a === 4) maxExp = 5;
        if(a === 5) maxExp = 4;
        if(a === 10) maxExp = 5;
        
        const b = Utils.rand(2, maxExp);
        
        const superscripts = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
        const bStr = b.toString().split('').map(char => superscripts[char]).join('');
        
        return { text: `${a}${bStr} = ?`, answer: Math.pow(a, b).toString(), category: 'pangkat' };
    },
    pecahan() {
        const den = Utils.rand(1, 10);
        const num = Utils.rand(1, den);
        
        const type = Utils.pick(['decimal', 'percent']);
        if (type === 'percent') {
            const pct = (num / den) * 100;
            const val = Number.isInteger(pct) ? pct : parseFloat(pct.toFixed(2));
            return { text: `${num}/${den} = ... %`, answer: val.toString(), category: 'pecahan' };
        } else {
            const dec = (num / den);
            const val = Number.isInteger(dec) ? dec : parseFloat(dec.toFixed(3));
            return { text: `${num}/${den} = ? (Desimal)`, answer: val.toString().replace('.',','), altAnswer: val.toString(), category: 'pecahan' };
        }
    },
    persen() {
        const pct = Utils.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 100]);
        const type = Utils.pick(['toDec', 'fromDec']);
        if (type === 'toDec') {
            return { text: `${pct}% = ? (Desimal)`, answer: (pct/100).toString().replace('.',','), altAnswer: (pct/100).toString(), category: 'persen' };
        } else {
            const dec = (pct/100).toString().replace('.',',');
            return { text: `${dec} = ... %`, answer: pct.toString(), category: 'persen' };
        }
    },
    campuran() {
        const keys = Object.keys(Generators).filter(k => k !== 'campuran');
        const k = Utils.pick(keys);
        return Generators[k]();
    }
};

// --- Menus Definition ---
const Menus = [
    { id: 'perkalian', title: 'Perkalian', icon: '×', desc: '1×1 sampai 15×15' },
    { id: 'pembagian', title: 'Pembagian', icon: '÷', desc: 'Kebalikan perkalian' },
    { id: 'kuadrat', title: 'Kuadrat', icon: 'x²', desc: '1² sampai 100²' },
    { id: 'akar', title: 'Akar Kuadrat', icon: '√', desc: 'Dari kuadrat sempurna' },
    { id: 'pangkat', title: 'Pangkat', icon: 'xⁿ', desc: 'Eksponen dasar' },
    { id: 'pecahan', title: 'Pecahan', icon: '½', desc: 'Desimal dan Persen' },
    { id: 'persen', title: 'Persen', icon: '%', desc: 'Konversi ke desimal' },
    { id: 'campuran', title: 'Campuran', icon: '🎲', desc: 'Semua materi diacak' }
];

// --- Quiz Logic ---
const Quiz = {
    active: false,
    category: '',
    config: { mode: 'learn', difficulty: 'easy', timer: 0 },
    questions: [],
    currentIndex: 0,
    score: 0,
    combo: 0,
    timerInt: null,
    timeLeft: 0,
    srsQueue: [],
    
    start(category, config) {
        this.category = category;
        this.config = config;
        this.active = true;
        this.score = 0;
        this.combo = 0;
        this.currentIndex = 0;
        this.questions = [];
        this.srsQueue = [];
        
        let qCount = 20;
        if(config.difficulty === 'extreme') qCount = 50;
        
        for(let i=0; i<qCount; i++) {
            this.questions.push(this.generateQuestion());
        }
        
        State.addPlayToday();
        UI.renderQuizStart();
        this.showQuestion();
    },
    
    generateQuestion() {
        return Generators[this.category]();
    },
    
    showQuestion() {
        if (this.currentIndex >= this.questions.length && this.srsQueue.length === 0) {
            this.end();
            return;
        }
        
        let q;
        if (this.srsQueue.length > 0 && Math.random() > 0.6) {
            q = this.srsQueue.shift();
        } else if (this.currentIndex < this.questions.length) {
            q = this.questions[this.currentIndex];
            this.currentIndex++;
        } else {
            q = this.srsQueue.shift();
        }
        
        this.currentQ = q;
        UI.renderQuestion(q, this.currentIndex, this.questions.length);
        
        if (this.config.timer > 0) {
            this.timeLeft = this.config.timer;
            UI.updateTimer(this.timeLeft);
            clearInterval(this.timerInt);
            this.timerInt = setInterval(() => {
                this.timeLeft--;
                UI.updateTimer(this.timeLeft);
                if(this.timeLeft <= 0) {
                    clearInterval(this.timerInt);
                    this.checkAnswer(null); // timeout
                }
            }, 1000);
        }
    },
    
    checkAnswer(ans) {
        clearInterval(this.timerInt);
        const q = this.currentQ;
        let isCorrect = false;
        
        if (ans !== null) {
            ans = ans.toString().trim().replace(/\s/g,'');
            if (ans === q.answer || ans === q.altAnswer) isCorrect = true;
        }
        
        if (this.config.mode !== 'exam') {
            State.recordAnswer(q.category, isCorrect);
        }
        
        if (isCorrect) {
            AudioEngine.correct();
            this.score++;
            this.combo++;
            
            let xpEarned = 10;
            if(this.combo === 10) { xpEarned += 20; UI.showFeedback("Combo x10! +20 XP Bonus", true); }
            if(this.combo === 20) { xpEarned += 50; UI.showFeedback("Combo x20! +50 XP Bonus", true); }
            
            if (this.config.mode !== 'exam') {
                State.addXP(xpEarned);
            }
            
            UI.playCorrectAnim();
            
            if (this.config.difficulty === 'extreme') {
                this.showQuestion(); // no delay
            } else {
                setTimeout(() => this.showQuestion(), 600);
            }
        } else {
            AudioEngine.wrong();
            this.combo = 0;
            
            if (this.config.mode !== 'exam') {
                // Spaced Repetition: push back to queue if wrong
                this.srsQueue.push({...q}); // re-ask later
            }
            
            UI.playWrongAnim(q.answer);
            
            if (this.config.mode === 'exam') {
                setTimeout(() => this.showQuestion(), 800);
            } else {
                // In learn mode, give time to read correct answer
                setTimeout(() => this.showQuestion(), 1500);
            }
        }
        
        UI.updateCombo(this.combo);
    },
    
    end() {
        this.active = false;
        clearInterval(this.timerInt);
        UI.showResult(this.score, this.questions.length);
    }
};

// --- Confetti FX ---
const Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    
    init() {
        this.canvas = document.getElementById('confetti');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.loop();
    },
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },
    burst() {
        for(let i=0; i<100; i++) {
            this.particles.push({
                x: this.canvas.width/2,
                y: this.canvas.height/2,
                r: Math.random()*6+2,
                dx: Math.random()*10-5,
                dy: Math.random()*-10-5,
                c: Utils.pick(['#3B82F6', '#22C55E', '#EF4444', '#F59E0B', '#A855F7'])
            });
        }
    },
    loop() {
        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height);
        for(let i=0; i<this.particles.length; i++) {
            let p = this.particles[i];
            p.dy += 0.2; // gravity
            p.x += p.dx;
            p.y += p.dy;
            
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
            this.ctx.fillStyle = p.c;
            this.ctx.fill();
        }
        this.particles = this.particles.filter(p => p.y < this.canvas.height);
        requestAnimationFrame(() => this.loop());
    }
};

// --- UI Controller ---
const UI = {
    init() {
        this.renderMenu();
        this.attachListeners();
        this.updateTopBar();
        Confetti.init();
    },
    
    navigate(viewId) {
        document.querySelectorAll('.view').forEach(el => el.classList.add('hidden'));
        document.getElementById(`view-${viewId}`).classList.remove('hidden');
    },
    
    updateTopBar() {
        document.getElementById('streak-top').textContent = State.data.streakDays;
        document.getElementById('xp-top').textContent = State.data.xp + ' XP';
        document.getElementById('level-top').textContent = `Lvl ${State.data.level}`;
    },
    
    renderMenu() {
        const grid = document.querySelector('.menu-grid');
        grid.innerHTML = '';
        Menus.forEach(m => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="menu-icon">${m.icon}</div>
                <div class="menu-title">${m.title}</div>
                <div class="menu-desc">${m.desc}</div>
            `;
            card.onclick = (e) => {
                this.addRipple(e, card);
                setTimeout(() => this.openSetup(m.id, m.title), 300);
            };
            grid.appendChild(card);
        });
    },
    
    addRipple(event, element) {
        const circle = document.createElement('span');
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;
        
        const rect = element.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple');
        
        const existing = element.querySelector('.ripple');
        if(existing) existing.remove();
        
        element.appendChild(circle);
    },
    
    openSetup(categoryId, title) {
        this.selectedCategory = categoryId;
        document.getElementById('setup-title').textContent = `Latihan: ${title}`;
        this.navigate('setup');
    },
    
    attachListeners() {
        // Radio buttons setup
        document.querySelectorAll('.radio-group').forEach(group => {
            group.querySelectorAll('.btn-radio').forEach(btn => {
                btn.onclick = () => {
                    group.querySelectorAll('.btn-radio').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                };
            });
        });
        
        document.getElementById('btn-start-quiz').onclick = () => {
            const mode = document.querySelector('#group-mode .active').dataset.val;
            const difficulty = document.querySelector('#group-difficulty .active').dataset.val;
            const timer = parseInt(document.querySelector('#group-timer .active').dataset.val);
            
            Quiz.start(this.selectedCategory, { mode, difficulty, timer });
        };
        
        const inp = document.getElementById('quiz-input');
        const submitBtn = document.getElementById('btn-submit-answer');
        
        const submitAns = () => {
            if (inp.value === '' && Quiz.config.timer === 0) return;
            Quiz.checkAnswer(inp.value);
            inp.value = '';
            inp.focus();
        };
        
        submitBtn.onclick = submitAns;
        inp.onkeypress = (e) => { if(e.key === 'Enter') submitAns(); };
        
        document.getElementById('btn-stats').onclick = () => this.showStatsView();
        
        document.getElementById('btn-mute').onclick = () => AudioEngine.toggle();
    },
    
    renderQuizStart() {
        this.navigate('quiz');
        const inp = document.getElementById('quiz-input');
        inp.value = '';
        inp.focus();
        
        const timerEl = document.getElementById('quiz-timer');
        if(Quiz.config.timer > 0) timerEl.classList.remove('hidden');
        else timerEl.classList.add('hidden');
    },
    
    renderQuestion(q, currentIndex, total) {
        const qEl = document.getElementById('quiz-question');
        qEl.textContent = q.text;
        qEl.classList.remove('correct-anim', 'wrong-anim');
        
        document.getElementById('quiz-feedback').textContent = '';
        document.getElementById('quiz-input').style.borderColor = 'var(--border)';
        
        document.getElementById('quiz-question-counter').textContent = `${currentIndex}/${total}`;
        document.getElementById('quiz-progress').style.width = `${(currentIndex/total)*100}%`;
    },
    
    updateTimer(val) {
        document.getElementById('time-left').textContent = val;
    },
    
    updateCombo(val) {
        document.getElementById('quiz-combo').textContent = `Combo: ${val}`;
        if(val > 0) document.getElementById('quiz-combo').classList.add('text-warning');
        else document.getElementById('quiz-combo').classList.remove('text-warning');
    },
    
    playCorrectAnim() {
        const qEl = document.getElementById('quiz-question');
        qEl.classList.add('correct-anim');
        document.getElementById('quiz-input').style.borderColor = 'var(--success)';
    },
    
    playWrongAnim(correctAnswer) {
        const qEl = document.getElementById('quiz-question');
        const card = document.querySelector('.quiz-card');
        qEl.classList.add('wrong-anim');
        card.classList.add('shake');
        setTimeout(() => card.classList.remove('shake'), 400);
        
        document.getElementById('quiz-input').style.borderColor = 'var(--danger)';
        if (Quiz.config.mode !== 'exam') {
            document.getElementById('quiz-feedback').textContent = `Jawaban: ${correctAnswer}`;
            document.getElementById('quiz-feedback').classList.add('text-danger');
        }
    },
    
    showFeedback(msg, isSuccess) {
        const fb = document.getElementById('quiz-feedback');
        fb.textContent = msg;
        fb.className = 'feedback-text ' + (isSuccess ? 'text-success' : 'text-danger');
    },
    
    showResult(score, total) {
        this.navigate('result');
        const pct = Math.round((score/total)*100);
        document.getElementById('result-score').textContent = `${pct}%`;
        document.getElementById('res-correct').textContent = score;
        document.getElementById('res-wrong').textContent = total - score;
        
        let xp = score * 10;
        if(Quiz.config.mode === 'exam') xp = 0; 
        
        document.getElementById('res-xp').textContent = `+${xp} XP`;
        if (pct >= 80) Confetti.burst();
    },
    
    showStatsView() {
        this.navigate('stats');
        
        document.getElementById('stat-total-q').textContent = State.data.totalQuestions;
        const acc = State.data.totalQuestions ? Math.round((State.data.correctAnswers / State.data.totalQuestions)*100) : 0;
        document.getElementById('stat-accuracy').textContent = `${acc}%`;
        document.getElementById('stat-level').textContent = `${State.getLevelName()} (${State.data.level})`;
        document.getElementById('stat-xp').textContent = State.data.xp;
        
        const catList = document.getElementById('category-stats');
        catList.innerHTML = '';
        
        Object.keys(State.data.categoryStats).forEach(key => {
            const stat = State.data.categoryStats[key];
            const total = stat.correct + stat.wrong;
            const cAcc = total ? Math.round((stat.correct / total)*100) : 0;
            
            const div = document.createElement('div');
            div.className = 'cat-stat-item';
            div.innerHTML = `
                <div style="font-weight:600; text-transform:capitalize;">${key}</div>
                <div>${cAcc}% (${stat.correct}/${total})</div>
            `;
            catList.appendChild(div);
        });
    }
};

// Global for inline HTML calls
const app = {
    navigate: (id) => UI.navigate(id),
    endQuiz: () => Quiz.end()
};

// --- Boot ---
document.addEventListener('DOMContentLoaded', () => {
    AudioEngine.init();
    State.load();
    UI.init();
});
