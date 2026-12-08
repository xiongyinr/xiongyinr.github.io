// =========================================================
// Ethan — Personal Site
// =========================================================

// ==================== TRANSLATIONS ====================
const translations = {
    zh: {
        metaTitle: 'Ethan — 产品经理',
        metaDesc: 'Ethan 的个人主页。产品经理，在技术与人文的交叉点上，把复杂的技术变成好用的产品。',

        navAbout: '关于',
        navJourney: '轨迹',
        navWork: '项目',
        navContent: '内容',
        navSkills: '能力',
        navContact: '联系',

        heroEyebrow: '产品经理 · 2026 届',
        heroTitle: '把技术，<br>翻译成<em>体验</em>。',
        heroLead: '我是 Ethan，一名即将毕业的产品经理。从大语言模型到计算机视觉，我在技术与人文的交叉点上，把复杂的技术变成好用的产品。',
        heroCta1: '查看项目',
        heroCta2: '认识我',
        heroMeta1: '中国海洋大学',
        heroMeta2: '地球信息科学与技术',
        scrollHint: '向下滚动',

        dossierRoleValue: '产品经理',
        dossierClassValue: '2026 届',
        dossierFocusValue: 'AI × 数据 × 体验',
        dossierStatusValue: '寻找机会',

        ticker1: '用户研究',
        ticker2: 'AI 产品设计',
        ticker3: '数据分析',
        ticker4: '大语言模型',
        ticker5: '计算机视觉',
        ticker6: '跨团队协作',
        ticker7: '敏捷交付',
        ticker8: 'Prompt 工程',

        aboutLabel: '关于 / ABOUT',
        aboutHeadline: '把自己当作一款<em>产品</em>来迭代',
        aboutLead: '26 年应届毕业生，地球信息科学与技术专业。相信 AI 不只是工具，更是这个时代重新定义产品的机会。',
        fact1Label: '届别',
        fact1Value: '2026 届',
        fact2Label: '学校',
        fact2Value: '中国海洋大学',
        fact3Label: '专业',
        fact3Value: '地球信息科学与技术',
        interviewTitle: '一次自我访谈',
        q1: '你好！能介绍一下自己吗？',
        a1: '你好！我是一名 26 年应届毕业生，希望用 AI 探索更多可能，渴望成为一名学者，最近开始接触牢 A 和 Web3。',
        q2: '听起来你很喜欢使用 AI 解决问题，可以说说为什么吗？',
        a2: 'AI 的发展已经基本能够替代大多数行业的内容，并且完成的工作基本可以达到 80 分。所以让 AI 作为员工，帮我们创造产品、实现 idea，是非常好的选择——要全面拥抱 AI。',
        q3: '你的核心能力是什么？',
        a3: '从大语言模型到计算机视觉，从用户研究到数据分析，我在技术与人文的交叉点上寻找创新的可能性。',

        journeyLabel: '轨迹 / JOURNEY',
        journeyHeadline: '成长<em>轨迹</em>',
        journeyEduTitle: '中国海洋大学',
        journeyEduMajor: '地球信息科学与技术',
        journeyEduDesc: '系统学习地球信息处理与 3S 技术。',
        journeyTag: '教育',
        journeyNextTitle: '下一站',
        journeyNextDesc: '保持好奇，继续出发。',
        journeyNextTag: '未来',

        workLabel: '项目 / SELECTED WORK',
        workHeadline: '做过的一些<em>尝试</em>',
        work1Title: '智能量化交易系统',
        work1Desc: '基于深度学习的决策交易系统，实现选股、择时、策略优化功能。',
        p1t1: '深度学习',
        p1t2: '量化交易',
        p1t3: '策略优化',
        work2Title: 'SmartTrip',
        work2Desc: '一款智能旅游规划助手 APP。你只需要思考去哪、几人、时间，就可以开始一场说走就走的旅行。',
        p2t1: 'AI 规划',
        p2t2: '旅游助手',
        p2t3: '智能推荐',

        skillsLabel: '能力 / CAPABILITIES',
        skillsHeadline: '我的<em>能力矩阵</em>',
        skill1Title: 'AI 产品设计',
        skill1Desc: '深度理解大语言模型（GPT-4、Claude）、计算机视觉、自然语言处理等前沿技术，将 AI 能力转化为用户价值。',
        skill2Title: '数据驱动决策',
        skill2Desc: '精通 SQL、Python 数据分析，擅长 A/B 测试、用户行为分析，用数据指导产品优化。',
        skill3Title: '用户体验设计',
        skill3Desc: '以用户为中心，熟练使用 Figma 进行原型设计，深入用户研究，打造直观优雅的产品体验。',
        skill4Title: '敏捷项目管理',
        skill4Desc: '熟练运用 Scrum、看板等敏捷方法论，使用 Jira 管理项目，通过 OKR 推动目标达成。',
        skill5Title: '跨团队协作',
        skill5Desc: '连接技术、设计、运营等多个团队，推动高效协同，确保产品顺利落地。',
        skill6Title: '创新与战略',
        skill6Desc: '持续关注 AI 前沿动态，探索产品创新机会，平衡用户价值与商业目标。',

        beliefSide: '我所相信的',
        beliefQuote: '最好的产品<br>是技术与人性的完美结合',
        beliefDeco: '— what I believe',

        contactLabel: '联系 / CONTACT',
        contactTitle: 'Say <em>Hi.</em>',
        contactSub: '期待与你一起探索 AI 的无限可能。',
        contactNote: '如果你也在思考 AI 能带来什么，或者只是想聊聊产品与想法，欢迎来信。',
        contactQuote: '"Stay hungry, stay foolish."<br>— Steve Jobs',
        contactEmailLabel: '邮箱',
        contactBlogLabel: '博客',
        contactWechatLabel: '公众号',
        contactWechatValue: '扫码关注',
        contactGithubLabel: 'GitHub',

        footer: '© 2026 Ethan · Built with passion & AI',
        footerTop: '回到顶部',
        modalTitle: '关注我的公众号',
        modalDesc: '扫码关注，一起聊聊 AI 与产品。'
    },

    en: {
        metaTitle: 'Ethan — Product Manager',
        metaDesc: 'Ethan — a product manager turning complex technology into experiences people love.',

        navAbout: 'About',
        navJourney: 'Journey',
        navWork: 'Work',
        navContent: 'Notes',
        navSkills: 'Skills',
        navContact: 'Contact',

        heroEyebrow: 'PRODUCT MANAGER · CLASS OF 2026',
        heroTitle: 'Making tech<br><em>feel human</em>.',
        heroLead: "I'm Ethan, a 2026 graduate and product manager. From large language models to computer vision, I work at the intersection of technology and humanity — turning complex technology into products people actually enjoy using.",
        heroCta1: 'View Work',
        heroCta2: 'About Me',
        heroMeta1: 'Ocean University of China',
        heroMeta2: 'Geoinformation Science & Technology',
        scrollHint: 'Scroll',

        dossierRoleValue: 'Product Manager',
        dossierClassValue: 'Class of 2026',
        dossierFocusValue: 'AI × Data × Experience',
        dossierStatusValue: 'Open to opportunities',

        ticker1: 'User Research',
        ticker2: 'AI Product Design',
        ticker3: 'Data Analysis',
        ticker4: 'Large Language Models',
        ticker5: 'Computer Vision',
        ticker6: 'Cross-team Collaboration',
        ticker7: 'Agile Delivery',
        ticker8: 'Prompt Engineering',

        aboutLabel: 'ABOUT',
        aboutHeadline: 'I treat myself like a <em>product</em>, always iterating',
        aboutLead: 'A 2026 graduate in geoinformation science. I believe AI is more than a tool — it is a chance to redefine what products can be.',
        fact1Label: 'Class',
        fact1Value: 'Class of 2026',
        fact2Label: 'School',
        fact2Value: 'Ocean University of China',
        fact3Label: 'Major',
        fact3Value: 'Geoinformation Science & Technology',
        interviewTitle: 'A Self-Interview',
        q1: 'Hi! Could you introduce yourself?',
        a1: "Hello! I'm a 2026 graduate hoping to explore more possibilities with AI. I aspire to become a scholar, and I've recently started exploring AI and Web3.",
        q2: 'It sounds like you enjoy using AI to solve problems. Why is that?',
        a2: 'AI can already cover most industries and deliver work that is roughly 80% of the way there. Treating AI as an employee to help us create products and realize ideas is a great choice — we should embrace AI fully.',
        q3: 'What are your core capabilities?',
        a3: 'From large language models to computer vision, from user research to data analysis, I look for innovation at the intersection of technology and humanity.',

        journeyLabel: 'JOURNEY',
        journeyHeadline: 'The road <em>so far</em>',
        journeyEduTitle: 'Ocean University of China',
        journeyEduMajor: 'Geoinformation Science and Technology',
        journeyEduDesc: 'Studied geoinformation processing and 3S technology.',
        journeyTag: 'Education',
        journeyNextTitle: 'Next stop',
        journeyNextDesc: 'Stay curious. Keep going.',
        journeyNextTag: 'Next',

        workLabel: 'SELECTED WORK',
        workHeadline: 'Selected <em>work</em>',
        work1Title: 'Intelligent Quantitative Trading System',
        work1Desc: 'A deep-learning-based decision trading system with stock selection, market timing, and strategy optimization.',
        p1t1: 'Deep Learning',
        p1t2: 'Quant Trading',
        p1t3: 'Strategy Optimization',
        work2Title: 'SmartTrip',
        work2Desc: 'An AI travel planning assistant app. Just decide where, with whom, and when — then take off.',
        p2t1: 'AI Planning',
        p2t2: 'Travel Assistant',
        p2t3: 'Smart Recommendations',

        skillsLabel: 'CAPABILITIES',
        skillsHeadline: 'My <em>capability matrix</em>',
        skill1Title: 'AI Product Design',
        skill1Desc: 'Deep understanding of LLMs (GPT-4, Claude), computer vision, and NLP — translating AI capabilities into user value.',
        skill2Title: 'Data-Driven Decisions',
        skill2Desc: 'Proficient in SQL and Python data analysis, A/B testing, and user behavior analysis, guiding product optimization with data.',
        skill3Title: 'User Experience Design',
        skill3Desc: 'User-centered and proficient in Figma prototyping, with deep user research to craft intuitive, elegant product experiences.',
        skill4Title: 'Agile Project Management',
        skill4Desc: 'Skilled in Scrum, Kanban, and other agile methodologies, managing projects with Jira and driving goals through OKRs.',
        skill5Title: 'Cross-team Collaboration',
        skill5Desc: 'Connecting technology, design, and operations teams to drive efficient collaboration and smooth product delivery.',
        skill6Title: 'Innovation & Strategy',
        skill6Desc: 'Continuously following AI frontiers, exploring product innovation opportunities, and balancing user value with business goals.',

        beliefSide: 'WHAT I BELIEVE',
        beliefQuote: 'The best products<br>are where technology meets humanity.',
        beliefDeco: '— what I believe',

        contactLabel: 'CONTACT',
        contactTitle: 'Say <em>Hi.</em>',
        contactSub: "Let's explore the possibilities of AI together.",
        contactNote: "If you're also thinking about what AI can bring — or simply want to talk products and ideas — my inbox is open.",
        contactQuote: '"Stay hungry, stay foolish."<br>— Steve Jobs',
        contactEmailLabel: 'Email',
        contactBlogLabel: 'Blog',
        contactWechatLabel: 'WeChat',
        contactWechatValue: 'Scan to follow',
        contactGithubLabel: 'GitHub',

        footer: '© 2026 Ethan · Built with passion & AI',
        footerTop: 'Back to top',
        modalTitle: 'Follow my WeChat',
        modalDesc: "Scan the code — let's talk AI and products."
    }
};

// ==================== LANGUAGE ====================
const langButtons = document.querySelectorAll('.lang-option');
let currentLang = 'zh';

function setLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    currentLang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    document.title = dict.metaTitle;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', dict.metaDesc);
    }

    langButtons.forEach(btn => {
        const isActive = btn.dataset.lang === lang;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    try {
        localStorage.setItem('preferredLang', lang);
    } catch (e) {
        /* storage may be unavailable */
    }
}

langButtons.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

const savedLang = (() => {
    try {
        return localStorage.getItem('preferredLang');
    } catch (e) {
        return null;
    }
})();

setLanguage(savedLang === 'en' ? 'en' : 'zh');

// ==================== SCROLL UI ====================
const header = document.getElementById('siteHeader');
const progressBar = document.getElementById('progressBar');
const navLinks = Array.from(document.querySelectorAll('.nav a'));
const sections = Array.from(document.querySelectorAll('main > section'));

let scrollTicking = false;

function updateScrollUI() {
    const y = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(y / scrollable, 1) : 0;

    header.classList.toggle('is-scrolled', y > 10);
    if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`;
    }

    const probe = y + window.innerHeight * 0.4;
    let activeSection = null;
    sections.forEach(section => {
        if (section.offsetTop <= probe) {
            activeSection = section;
        }
    });

    navLinks.forEach(link => {
        const isActive = !!activeSection &&
            link.getAttribute('href') === `#${activeSection.id}`;
        link.classList.toggle('is-active', isActive);
    });
}

function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
    });
}

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate);
updateScrollUI();

// ==================== SCROLL REVEAL ====================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealElements = document.querySelectorAll('.reveal');

if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
} else {
    revealElements.forEach(el => el.classList.add('is-visible'));
}

// Re-run layout-dependent scroll UI after fonts and images settle
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateScrollUI).catch(() => {});
}
window.addEventListener('load', updateScrollUI);

// ==================== WECHAT MODAL ====================
const modal = document.getElementById('wechatModal');
const modalOpenBtn = document.getElementById('wechatBtn');
const modalCloseBtn = modal ? modal.querySelector('.modal-close') : null;
let lastFocusedElement = null;

function openModal() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
}

function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

if (modalOpenBtn) {
    modalOpenBtn.addEventListener('click', openModal);
}

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', event => {
        if (event.target === modal) closeModal();
    });
}

document.addEventListener('keydown', event => {
    if (!modal || !modal.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
        closeModal();
        return;
    }

    if (event.key === 'Tab') {
        const focusable = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

// ==================== CONSOLE NOTE ====================
console.log(
    '%cEthan — 产品经理',
    'font-size: 18px; font-weight: 700; color: #c43a1a;'
);
console.log(
    '%c把技术，翻译成体验。',
    'font-size: 13px; color: #6f6759;'
);
