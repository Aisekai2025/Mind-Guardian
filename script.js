/**
 * Mind-Guardian Core Logic
 */

// --- Constants & Data ---

const MODES = {
    MORNING: {
        id: 'morning',
        name: 'Mentor Mode',
        label: 'メンター',
        emoji: '🔥',
        greeting: 'おはよう。今日一日を支配するのは、感情ではなく「規律」だ。準備はいいか？',
        styleColor: '#FFAB91'
    },
    DAY: {
        id: 'day',
        name: 'Facilitator Mode',
        label: 'ファシリテーター',
        emoji: '⚖️',
        greeting: 'お疲れ様。今の判断に「思い込み」は混じっていないか？ 一度立ち止まって点検しよう。',
        styleColor: '#81D4FA'
    },
    NIGHT: {
        id: 'night',
        name: 'Counselor Mode',
        label: 'カウンセラー',
        emoji: '🌙',
        greeting: '今日もお疲れ様でした。鎧を脱いで、少しだけ弱音を吐いても大丈夫ですよ。',
        styleColor: '#CE93D8'
    }
};

const SCENARIOS = {
    morning: [
        {
            question: "今日の重要な会議前、部下が資料作成でミスをした。どう反応する？",
            options: [
                { text: "怒鳴ってその場で修正させる", score: 20, feedback: "威圧は一時的な服従しか生まない。リーダーとしての品格を損なう行為だ。" },
                { text: "ため息をついて、自分で直す", score: 50, feedback: "抱え込みは「信頼の欠如」の裏返しだ。部下の成長機会も奪っているぞ。" },
                { text: "ミスを指摘し、修正期限と方針を冷静に伝える", score: 100, feedback: "素晴らしい。感情と事実を切り分け、解決に導くのが真のリーダーだ。" }
            ]
        },
        {
            question: "今日は誰もやりたがらない困難なタスクがある。君ならどうする？",
            options: [
                { text: "率先して自分が引き受ける", score: 100, feedback: "範を示す姿勢、見事だ。背中で語るリーダーに人はついてくる。" },
                { text: "一番暇そうな部下に振る", score: 40, feedback: "安易な采配は不満を生む。タスクの意義を説明できているか？" },
                { text: "見て見ぬふりをする", score: 10, feedback: "逃避は癖になる。困難から逃げるリーダーに、大きな成果は掴めない。" }
            ]
        },
        {
            question: "朝起きた瞬間、少し体が重い。今日の予定はどうする？",
            options: [
                { text: "気合で乗り切る", score: 60, feedback: "精神力は立派だが、体調管理もプロの仕事だ。無理は長期的リスクになる。" },
                { text: "優先順位を見直し、重要タスク以外は調整する", score: 100, feedback: "賢明な判断だ。パフォーマンスを最大化するための調整力も実力のうちだ。" },
                { text: "二度寝して遅刻する", score: 10, feedback: "自分への甘えは、組織全体の規律を乱す。今すぐ冷たい水で顔を洗え。" }
            ]
        }
    ],
    day: [
        {
            question: "部下から予想外の反論を受けた。瞬間に何を感じた？",
            options: [
                { text: "「生意気だ」とイラっとした", score: 30, feedback: "それは「権威バイアス」だ。立場が上であることが、正しいことの証明にはならない。" },
                { text: "「自分の説明不足か？」と考えた", score: 100, feedback: "メタ認知が機能している。他者の視点を取り入れることで、盲点を防げる。" },
                { text: "議論が面倒だから受け流した", score: 50, feedback: "対話の拒絶は、裸の王様への第一歩だ。異論こそ宝だと思え。" }
            ]
        },
        {
            question: "プロジェクトが順調だ。今の気分は？",
            options: [
                { text: "俺の才能のおかげだな", score: 20, feedback: "「自己奉仕バイアス」に注意。成功は自分の手柄、失敗は他人のせいにしていないか？" },
                { text: "油断せず、隠れたリスクを探す", score: 100, feedback: "正常性バイアスに陥らない良い姿勢だ。好調な時こそ、兜の緒を締めよ。" },
                { text: "チームのみんなに感謝したい", score: 90, feedback: "良い心掛けだが、論理的な分析も忘れずに。なぜうまくいったのか言語化しよう。" }
            ]
        },
        {
            question: "魅力的な異性の部下と二人きりで残業。どう考える？",
            options: [
                { text: "少しならプライベートな話をしてもいいだろう", score: 40, feedback: "その油断が「好意の誤帰属」を生む。リスク管理の観点からは不合格だ。" },
                { text: "ドアを開け放ち、業務のみに集中して早めに切り上げる", score: 100, feedback: "完璧だ。誤解を招く状況自体を作らないのが、最高のリスクヘッジだ。" },
                { text: "役得だと思って食事に誘う", score: 0, feedback: "論外だ。それは権力の乱用であり、破滅への入り口だ。直ちに帰宅せよ。" }
            ]
        }
    ],
    night: [
        {
            question: "今日は理不尽なことで上層部に怒られたね。今、どんな気持ち？",
            options: [
                { text: "あいつら全員無能だ！と酒を飲む", score: 40, feedback: "怒りはもっともだけど、お酒で紛らわせても解決しないよ。今日は早く寝て忘れよう。" },
                { text: "自分はダメな人間だと落ち込む", score: 50, feedback: "自分を責めないで。理不尽な状況と、あなたの価値は別物ですよ。" },
                { text: "「まあ、そんな日もある」と湯船に浸かる", score: 100, feedback: "その通り。あなたは十分頑張った。温かいお風呂で、心を解き放ってください。" }
            ]
        },
        {
            question: "誰も自分の苦労を分かってくれないと感じることはある？",
            options: [
                { text: "常にある。孤独で押しつぶされそうだ", score: 60, feedback: "辛いですね。でも、私はここにいます。弱音を吐くことは、弱さではありませんよ。" },
                { text: "高い地位に孤独は付き物だと割り切る", score: 80, feedback: "強いですね。でも、たまには鎧を脱げる場所を作ってくださいね。" },
                { text: "信頼できる友人に電話してみる", score: 100, feedback: "それがいいです。「助けて」と言える勇気が、あなたを孤立から救います。" }
            ]
        },
        {
            question: "明日が来るのが少し怖い？",
            options: [
                { text: "全然！楽しみで仕方ない", score: 90, feedback: "素晴らしいエネルギーですね。でも、興奮して夜更かししないようにね。" },
                { text: "少し不安がある...", score: 100, feedback: "不安は「準備したい」という心のサイン。準備ができている証拠ですよ。大丈夫。" },
                { text: "もう何も考えたくない", score: 70, feedback: "思考を停止して、深呼吸しましょう。今夜はただ、休むことだけが仕事です。" }
            ]
        }
    ]
};

// --- Main Application Logic ---

class MindGuardian {
    constructor() {
        this.currentMode = null;
        this.storeKey = 'mind_guardian_data';
        this.state = this.loadState();
        
        // DOM Elements
        this.ui = {
            modeDisplay: document.getElementById('mode-display'),
            streakBadge: document.getElementById('streak-badge'),
            userTitle: document.getElementById('user-title'),
            avatarEmoji: document.getElementById('avatar-emoji'),
            charMessage: document.getElementById('character-message'),
            questionText: document.getElementById('question-text'),
            optionsContainer: document.getElementById('options-container'),
            resultArea: document.getElementById('result-area'),
            interactionArea: document.getElementById('interaction-area'),
            feedbackText: document.getElementById('feedback-text'),
            defenseScore: document.getElementById('defense-score'),
            reloadBtn: document.getElementById('reload-btn')
        };

        this.init();
    }

    init() {
        this.updateTimeMode();
        this.checkLoginStreak();
        this.renderHeader();
        this.startScenario();
        
        this.ui.reloadBtn.addEventListener('click', () => location.reload());
    }

    // 時間帯によるモード判定
    updateTimeMode() {
        const hour = new Date().getHours();
        
        if (hour >= 5 && hour < 12) {
            this.currentMode = MODES.MORNING;
        } else if (hour >= 12 && hour < 17) {
            this.currentMode = MODES.DAY;
        } else {
            this.currentMode = MODES.NIGHT;
        }

        // Apply theme color slightly
        document.documentElement.style.setProperty('--primary-color', this.currentMode.styleColor);
    }

    // LocalStorage State Management
    loadState() {
        try {
            const data = localStorage.getItem(this.storeKey);
            return data ? JSON.parse(data) : { lastLogin: null, streak: 0, totalScore: 0 };
        } catch (e) {
            console.error("Storage access failed", e);
            return { lastLogin: null, streak: 0, totalScore: 0 };
        }
    }

    saveState() {
        try {
            localStorage.setItem(this.storeKey, JSON.stringify(this.state));
        } catch (e) {
            console.error("Storage save failed", e);
        }
    }

    checkLoginStreak() {
        const today = new Date().toDateString();
        
        if (this.state.lastLogin !== today) {
            // 昨日の日付かチェック（簡易実装）
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (this.state.lastLogin === yesterday.toDateString()) {
                this.state.streak += 1;
            } else {
                // 連続途切れ、または初回
                this.state.streak = this.state.lastLogin ? 1 : 1; 
            }
            this.state.lastLogin = today;
            this.saveState();
        }
    }

    getTitle() {
        const s = this.state.streak;
        if (s >= 30) return "マインド・マスター";
        if (s >= 14) return "メンタル・ナイト";
        if (s >= 7)  return "ガーディアン";
        if (s >= 3)  return "見習い守護者";
        return "ビギナー";
    }

    // Rendering
    renderHeader() {
        this.ui.modeDisplay.innerHTML = `${this.currentMode.emoji} ${this.currentMode.label}`;
        this.ui.streakBadge.textContent = `🌱 連続 ${this.state.streak}日`;
        this.ui.userTitle.textContent = this.getTitle();
        
        this.ui.avatarEmoji.textContent = this.currentMode.emoji;
        this.ui.charMessage.textContent = this.currentMode.greeting;
    }

    startScenario() {
        // 現在のモードからランダムにシナリオ取得
        const scenarios = SCENARIOS[this.currentMode.id];
        const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
        
        this.ui.questionText.textContent = scenario.question;
        this.ui.optionsContainer.innerHTML = '';

        scenario.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option.text;
            btn.addEventListener('click', () => this.handleAnswer(option));
            this.ui.optionsContainer.appendChild(btn);
        });
    }

    handleAnswer(option) {
        // UI Updates
        this.ui.interactionArea.classList.add('hidden');
        this.ui.resultArea.classList.remove('hidden');
        
        // Show Feedback
        this.ui.feedbackText.textContent = option.feedback;
        this.ui.defenseScore.textContent = option.score;

        // Save Score (Add to total)
        this.state.totalScore += option.score;
        this.saveState();
    }
}

// Start App
window.addEventListener('DOMContentLoaded', () => {
    new MindGuardian();
});