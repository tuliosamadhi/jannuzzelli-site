// ====================== JANNUZZELLI COGNITIVE SYSTEM v2.0 ======================
// Terminal inteligente sem IA — base de conhecimento estruturada, bilíngue

import { updateProfile, getUserType } from './js/profile-engine.js';

// ====================== LANGUAGE ======================
const isEnglishPage = window.location.pathname.includes('/en/') || document.documentElement.lang === 'en';

// ====================== MEMORY ======================
let memory = [];
let lastTopics = [];
let interactionCount = 0;

let cognitiveState = {
    intensity: 1,
    depth: 1
};

// ====================== DESIGN TOKENS ======================
const UI = {
    accent: "#00F0FF",
    text: "#E6F7FF",
    danger: "#FF3B3B",
    warning: "#FFD166"
};

// ====================== LOADER ======================
const loaderText = document.getElementById("loader-text");

const sequence = isEnglishPage
    ? [
        "INITIALIZING SYSTEM...",
        "Mapping Cognitive Layers...",
        "Synchronizing Intelligence...",
        "Calibrating Strategic Perception...",
        "Ready"
    ]
    : [
        "INICIALIZANDO SISTEMA...",
        "Mapeando Camadas Cognitivas...",
        "Sincronizando Inteligência...",
        "Calibrando Percepção Estratégica...",
        "Pronto"
    ];

let step = 0;

function runLoader() {
    if (loaderText && step < sequence.length) {
        loaderText.textContent = sequence[step++];
        setTimeout(runLoader, 700);
    } else {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(() => loader.style.display = "none", 900);
        }
    }
}

if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", runLoader); } else { runLoader(); }

// ====================== PROFILE ======================
updateProfile();

// ====================== LANGUAGE DETECTION ======================
function detectLanguage(query) {
    const q = query.toLowerCase();

    // English indicators
    const enWords = ['the', 'is', 'are', 'how', 'what', 'why', 'who', 'when', 'where', 'do', 'does', 'can', 'you', 'your', 'work', 'this', 'that', 'with', 'and', 'for'];
    const ptWords = ['o', 'a', 'como', 'por', 'qual', 'você', 'seu', 'sua', 'que', 'de', 'da', 'do', 'em', 'para', 'com', 'não', 'mas', 'isso', 'esse', 'essa', 'é'];

    const enMatches = enWords.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(q)).length;
    const ptMatches = ptWords.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(q)).length;

    if (enMatches > ptMatches) return 'en';
    if (ptMatches > enMatches) return 'pt';

    return isEnglishPage ? 'en' : 'pt';
}

// ====================== KNOWLEDGE BASE — BILINGUE ======================
const KB = {
    // Método (descrição pública; sem nomes internos)
    aram: {
        pt: [
            "A Arquitetura Cognitiva Estratégica é o jeito como a Jannuzzelli mapeia e redesenha a forma de uma empresa perceber, decidir e aprender quando muda de escala. Ela parte de decisões reais, não do organograma.\n\n→ Qual decisão da sua empresa você gostaria de ver mapeada?",
            "Na prática: reconstruo como algumas decisões recentes foram tomadas — quem propôs, quem concordou, quem decidiu, quem executou — e comparo com o que está no papel. O resultado é um mapa de uma página.\n\n→ Quer ver o caminho que uma decisão percorre? Está logo acima, no fluxo.",
            "O método não substitui a sua estratégia nem decide por você. Ele torna visível como a empresa decide hoje, para que a próxima escala não herde os mesmos atritos.\n\n→ Isso ressoa com algo no seu ambiente atual?"
        ],
        en: [
            "Cognitive Strategic Architecture is how Jannuzzelli maps and redesigns the way a company perceives, decides, and learns when it changes scale. It starts from real decisions, not from the org chart.\n\n→ Which decision in your company would you like to see mapped?",
            "In practice: I reconstruct how a few recent decisions were made — who proposed, who agreed, who decided, who executed — and compare that with what is on paper. The result is a one-page map.\n\n→ Want to see the path a decision travels? It is right above, in the flow.",
            "The method does not replace your strategy or decide for you. It makes visible how the company decides today, so the next scale does not inherit the same friction.\n\n→ Does this resonate with something in your current environment?"
        ]
    },

    // Strategy / Estratégia
    strategy: {
        pt: [
            "Arquitetura estratégica não é sobre fazer mais planos — é sobre identificar por que os planos existentes não estão sendo executados. A variável de controle raramente está onde parece.\n\n→ Qual decisão estratégica está travada no seu contexto agora?",
            "O problema não é falta de estratégia. É excesso de complexidade não estruturada operando no mesmo espaço de decisão. Isso cria ruído que anula capacidade de execução.\n\n→ Você consegue identificar onde o ruído começa no seu sistema?",
            "Estratégia sem arquitetura cognitiva é velocidade sem direção. O que separa ambientes que avançam dos que ficam em plateau é a qualidade da estrutura de decisão — não a qualidade das ideias.\n\n→ Como funciona o seu processo atual de priorização estratégica?"
        ],
        en: [
            "Strategic architecture isn't about making more plans — it's about identifying why existing plans are not being executed. The control variable is rarely where it appears to be.\n\n→ What strategic decision is currently stuck in your context?",
            "The problem isn't lack of strategy. It's unstructured complexity operating within the same decision space. This creates noise that cancels execution capacity.\n\n→ Can you identify where the noise starts in your system?",
            "Strategy without cognitive architecture is speed without direction. What separates advancing environments from plateauing ones is the quality of decision structure — not the quality of ideas.\n\n→ How does your current strategic prioritization process work?"
        ]
    },

    // Decision / Decisão
    decision: {
        pt: [
            "Decisões raramente travam por falta de dados. Mais comum: ninguém sabe quem tem a palavra final, cada pessoa responde a uma pergunta diferente, ou a decisão muda de forma até chegar a quem executa.\n\n→ A sua decisão parada precisa de mais informação ou de mais clareza sobre quem decide?",
            "Existe diferença entre decisão adiada e decisão sem dono. A adiada pede data e prioridade. A sem dono pede que alguém seja nomeado, com critério e prazo.\n\n→ O que acontece quando alguém tenta fechar essa decisão?",
            "Um bom começo é contar uma decisão que travou: quem trouxe o assunto, quem opinou, quem poderia ter dito sim, onde ela parou.\n\n→ Se quiser, marque no fluxo acima o passo em que ela costuma travar."
        ],
        en: [
            "Decisions rarely stall for lack of data. More often: nobody knows who has the final word, each person answers a different question, or the decision changes shape on its way to whoever executes.\n\n→ Does your stuck decision need more information, or more clarity on who decides?",
            "There is a difference between a postponed decision and an ownerless one. A postponed one needs a date and a priority. An ownerless one needs someone named, with criteria and a deadline.\n\n→ What happens when someone tries to close this decision?",
            "A good starting point is to tell the story of a decision that got stuck: who raised it, who weighed in, who could have said yes, where it stopped.\n\n→ If you like, mark on the flow above the step where it tends to get stuck."
        ]
    },

    // Price / Preço
    price: {
        pt: [
            "Ainda não publico preço. O valor depende da decisão em foco e do porte da empresa, e só faz sentido depois de uma primeira conversa.\n\n→ Para começar: intelligence@jannuzzelli.pro",
            "A primeira conversa serve para ver se o diagnóstico faz sentido para você. Se fizer, o escopo e as condições ficam claros antes de qualquer compromisso.\n\n→ Use as perguntas abaixo ou escreva direto: intelligence@jannuzzelli.pro",
            "Prefiro não dar um número solto: sem conhecer a decisão e o contexto, ele seria um chute.\n\n→ Quer descrever brevemente o seu caso nas perguntas abaixo?"
        ],
        en: [
            "I do not publish a price yet. The value depends on the decision in focus and the size of the company, and only makes sense after a first conversation.\n\n→ To start: intelligence@jannuzzelli.pro",
            "The first conversation is to see whether the diagnostic makes sense for you. If it does, scope and terms become clear before any commitment.\n\n→ Use the questions below or write directly: intelligence@jannuzzelli.pro",
            "I prefer not to give a loose number: without knowing the decision and the context, it would be a guess.\n\n→ Would you like to briefly describe your case in the questions below?"
        ]
    },

    // Process / Como Funciona
    process: {
        pt: [
            "O ponto de partida é uma decisão concreta da sua empresa. A partir dela, conversamos com as pessoas que participaram, reconstruímos o caminho e comparamos o que está no papel com o que acontece de fato.\n\nO resultado é um mapa de uma página e três passos para os 30 dias seguintes.",
            "1. Uma primeira conversa para escolher a decisão.\n2. Conversas individuais com quem participou dela.\n3. O mapa: quem decide, como e onde trava.\n4. Uma devolutiva, com três passos para os 30 dias seguintes.\n\n→ Em qual desses passos você tem mais dúvida?",
            "A decisão continua sendo da sua empresa. O mapa mostra onde a forma de decidir precisa mudar; executar a mudança é com você.\n\n→ O que você já tentou que não funcionou?"
        ],
        en: [
            "The starting point is one concrete decision in your company. From there, we talk with the people who took part, reconstruct the path, and compare what is on paper with what actually happens.\n\nThe result is a one-page map and three steps for the next 30 days.",
            "1. A first conversation to choose the decision.\n2. Individual conversations with those who took part in it.\n3. The map: who decides, how, and where it gets stuck.\n4. A debrief, with three steps for the next 30 days.\n\n→ Which of these steps do you have the most questions about?",
            "The decision stays with your company. The map shows where the way of deciding has to change; carrying out the change is up to you.\n\n→ What have you tried that did not work?"
        ]
    },

    // Experience / Experiência
    experience: {
        pt: [
            "Sou mentor no NASA International Space Apps Challenge Brasil e no Techstars Startup Weekend Ouro Preto, e palestrante no NASA Talks. Há mais detalhes no currículo interativo.",
            "O diferencial não é o histórico: é a capacidade de ver o que a empresa não enxerga de dentro, olhando como as decisões realmente são tomadas.",
            "As situações mostradas no site são ilustrativas, compostas a partir de padrões gerais. Não são clientes nem resultados.\n\n→ Qual tipo de situação é mais próximo do seu contexto?"
        ],
        en: [
            "I am a mentor at NASA International Space Apps Challenge Brazil and Techstars Startup Weekend Ouro Preto, and a speaker at NASA Talks. More detail is in the interactive CV.",
            "The differentiator is not the track record: it is the ability to see what a company cannot see from the inside, by looking at how decisions are actually made.",
            "The situations shown on this site are illustrative, composed from general patterns. They are not clients or results.\n\n→ Which kind of situation is closest to your context?"
        ]
    },

    // Contact / Contato
    contact: {
        pt: [
            "Para falar comigo:\n→ intelligence@jannuzzelli.pro\n→ WhatsApp: +55 12 98121-6006\n\nOu use as perguntas abaixo — suas respostas são lidas antes do primeiro contato.",
            "O primeiro contato não é uma call de vendas. É um mapeamento inicial do seu contexto para avaliar se e como uma intervenção faz sentido.\n\n→ Use o formulário abaixo ou escreva diretamente: intelligence@jannuzzelli.pro",
            "Se você chegou até aqui, provavelmente há algo no seu sistema que precisa de reconfiguração. O próximo passo é uma conversa — sem compromisso, com precisão.\n\n→ intelligence@jannuzzelli.pro | +55 12 98121-6006"
        ],
        en: [
            "To reach me:\n→ intelligence@jannuzzelli.pro\n→ WhatsApp: +55 12 98121-6006\n\nOr use the questions below — your answers are read before the first contact.",
            "The first contact is not a sales call. It's an initial mapping of your context to assess if and how an intervention makes sense.\n\n→ Use the form below or write directly: intelligence@jannuzzelli.pro",
            "If you've gotten here, there's likely something in your system that needs reconfiguration. The next step is a conversation — no commitment, with precision.\n\n→ intelligence@jannuzzelli.pro | +55 12 98121-6006"
        ]
    },

    // Complexity / Complexidade
    complexity: {
        pt: [
            "Quando a empresa cresce, o número de decisões e de pessoas envolvidas cresce junto. O que se resolvia no corredor passa a pedir regra: quem propõe, quem concorda, quem decide.\n\n→ Como isso está acontecendo na sua empresa hoje?",
            "Complexidade não é só informação demais: é decisão que depende de muita gente sem que esteja claro o papel de cada um. Com os papéis claros, os mesmos dados levam a decisões mais rápidas.\n\n→ Qual é a sua maior fonte de confusão de papéis agora?",
            "O que funciona com 15 pessoas costuma não funcionar com 40. O mapa mostra o que precisa ser reescrito antes que o atrito vire rotina.\n\n→ Em que faixa de tamanho a sua empresa está?"
        ],
        en: [
            "When a company grows, the number of decisions and of people involved grows with it. What used to be settled in the hallway now needs rules: who proposes, who agrees, who decides.\n\n→ How is that playing out in your company today?",
            "Complexity is not just too much information: it is a decision that depends on many people without each role being clear. With clear roles, the same data leads to faster decisions.\n\n→ What is your biggest source of role confusion right now?",
            "What works with 15 people often does not work with 40. The map shows what needs rewriting before the friction becomes routine.\n\n→ What size range is your company in?"
        ]
    },

    // Default / Fallback
    fallback: {
        pt: [
            "Não reconheci o que você digitou, mas vale conversar.\n\nTente: 'método', 'como funciona', 'preço', 'estratégia', 'decisão', 'contato'\n\nOu descreva, com suas palavras, qual decisão está parada na sua empresa.",
            "Para navegar por aqui:\n\n→ 'método' — o que é e como funciona\n→ 'processo' — como funciona na prática\n→ 'casos' — situações ilustrativas\n→ 'contato' — próximo passo\n→ 'preço' — como falo de valores",
            "Seja mais específico sobre o que você procura: o método, o processo, ou quer começar pela decisão que está parada?"
        ],
        en: [
            "I did not recognize what you typed, but it is worth a conversation.\n\nTry: 'method', 'how it works', 'price', 'strategy', 'decision', 'contact'\n\nOr describe, in your own words, which decision is stuck in your company.",
            "To navigate here:\n\n→ 'method' — what it is and how it works\n→ 'process' — how it works in practice\n→ 'cases' — illustrative situations\n→ 'contact' — next step\n→ 'price' — how I talk about fees",
            "Be more specific about what you are looking for: the method, the process, or would you rather start with the decision that is stuck?"
        ]
    },

    // Language redirect
    langRedirect: {
        // When EN user types PT
        switchToPT: "Detected input in Portuguese.\n\nFor a full experience in your language:\n→ www.jannuzzelli.com.br\n\nContinuing in English...",
        // When PT user types EN
        switchToEN: "Input em inglês detectado.\n\nPara uma experiência completa em inglês:\n→ www.jannuzzelli.com.br/en/\n\nContinuando em português..."
    }
};

// ====================== TOPIC DETECTION ======================
function detectTopic(query) {
    const q = query.toLowerCase();

    if (/aram|método|method|framework/.test(q)) return 'aram';
    if (/preço|valor|custo|investimento|quanto|cobr|price|cost|fee|invest|budget/.test(q)) return 'price';
    if (/como funciona|processo|etapa|fase|format|how (does|it|do)|process|phase|step/.test(q)) return 'process';
    if (/estratégia|estratégic|strategy|strategic|planejamento|planning/.test(q)) return 'strategy';
    if (/decisão|decis|travad|bloqueio|stuck|blocked|decision/.test(q)) return 'decision';
    if (/complex|ambigü|incertez|uncertain|chaos/.test(q)) return 'complexity';
    if (/experiência|casos|cases|resultado|result|client|clientes|histórico|track|Mit|NASA|Google/.test(q)) return 'experience';
    if (/contato|contact|email|whatsapp|falar|talk|reach|agendar|schedule|conversa|chat/.test(q)) return 'contact';

    return 'fallback';
}

// ====================== RESPONSE GENERATOR ======================
function generateResponse(query) {
    const lang = detectLanguage(query);
    const topic = detectTopic(query);

    // Language mismatch detection
    if (!isEnglishPage && lang === 'en') {
        memory.push({ query, lang, topic });
        return KB.langRedirect.switchToEN;
    }
    if (isEnglishPage && lang === 'pt') {
        memory.push({ query, lang, topic });
        return KB.langRedirect.switchToPT;
    }

    // Pick variation, avoid repeating same topic consecutively
    const variations = KB[topic][lang];
    let varIndex = 0;

    if (lastTopics.includes(topic)) {
        // Advance to next variation
        const pastCount = lastTopics.filter(t => t === topic).length;
        varIndex = pastCount % variations.length;
    }

    lastTopics.push(topic);
    if (lastTopics.length > 12) lastTopics.shift();

    memory.push({ query, lang, topic });
    interactionCount++;
    cognitiveState.intensity = Math.min(cognitiveState.intensity + 0.3, 5);

    let response = variations[varIndex];

    // Add CTA after 2+ interactions
    if (interactionCount >= 2 && topic !== 'contact') {
        const ctaLines = {
            pt: '\n\n— Para iniciar um diagnóstico real: use o protocolo de acesso abaixo.',
            en: '\n\n— To initiate a real diagnostic: use the access protocol below.'
        };
        if (!response.includes('→')) {
            response += ctaLines[lang];
        }
    }

    return response;
}

// ====================== TERMINAL ======================
const terminalInput = document.getElementById('ai-terminal-input');
const terminalOutput = document.getElementById('ai-terminal-output');
const aiLoader = document.getElementById('ai-loader');
const terminalSubmitBtn = document.getElementById('ai-terminal-submit');

function addTerminalLine(prefix, text, cssClass) {
    if (!terminalOutput) return;
    const line = document.createElement('div');
    line.className = 'terminal-line';

    if (prefix) {
        const pre = document.createElement('span');
        pre.className = 'terminal-line-prefix';
        pre.textContent = prefix;
        line.appendChild(pre);
    }

    const content = document.createElement('span');
    content.className = cssClass || 'terminal-line-sys';
    content.style.whiteSpace = 'pre-wrap';
    line.appendChild(content);

    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    return content;
}

function typeEffect(text, container) {
    return new Promise(resolve => {
        let i = 0;
        const chars = text.split('');
        const interval = setInterval(() => {
            container.textContent += chars[i++];
            if (terminalOutput) terminalOutput.scrollTop = terminalOutput.scrollHeight;
            if (i >= chars.length) {
                clearInterval(interval);
                resolve();
            }
        }, 12);
    });
}

async function processTerminalCommand() {
    if (!terminalInput) return;
    const query = terminalInput.value.trim();
    if (!query) return;

    terminalInput.value = '';
    if (terminalSubmitBtn) terminalSubmitBtn.disabled = true;

    // Add divider
    const divider = document.createElement('div');
    divider.className = 'terminal-divider';
    divider.style.margin = '8px 28px';
    if (terminalOutput) terminalOutput.after ? null : terminalOutput.appendChild(divider);

    // User line
    addTerminalLine('>>', query, 'terminal-line-user');

    // Loader
    if (aiLoader) aiLoader.style.display = 'block';

    // Wait for response
    await new Promise(r => setTimeout(r, 600 + Math.random() * 400));

    if (aiLoader) aiLoader.style.display = 'none';

    const response = generateResponse(query);
    const contentEl = addTerminalLine('SYS', '', 'terminal-line-sys');
    if (contentEl) {
        await typeEffect(response, contentEl);
    }

    if (terminalSubmitBtn) terminalSubmitBtn.disabled = false;
    if (terminalInput && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        terminalInput.focus();
    }
}

// ====================== EVENTS — TERMINAL ======================
if (terminalInput) {
    terminalInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') processTerminalCommand();
    });
}

if (terminalSubmitBtn) {
    terminalSubmitBtn.addEventListener('click', processTerminalCommand);
}

// Hint chips click
document.querySelectorAll('.term-hint-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        if (terminalInput) {
            terminalInput.value = chip.dataset.cmd || chip.textContent.trim();
            processTerminalCommand();
        }
    });
});

// ====================== WHATSAPP ======================
function buildWhatsAppMessage() {
    const type = getUserType();
    const lastEntry = memory.length ? memory[memory.length - 1] : null;
    const lang = lastEntry ? lastEntry.lang : (isEnglishPage ? 'en' : 'pt');
    const lastInput = lastEntry ? lastEntry.query : '';
    const intensity = Math.round(cognitiveState.intensity);

    let msg = lang === 'en'
        ? "Access initiated.\n"
        : "Acesso iniciado.\n";

    if (lastInput) {
        msg += `\nContext: "${lastInput.substring(0, 120)}"`;
    }

    msg += `\n\n[SYS DATA]\nIntensity: ${intensity}\nType: ${type}\nInteractions: ${interactionCount}`;

    return msg;
}

// ====================== CTA HANDLER ======================
function handleCTA(e) {
    e.preventDefault();

    const out = document.getElementById('ai-terminal-output');
    if (out) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = isEnglishPage
            ? '<span class="terminal-line-prefix">SYS</span><span class="terminal-line-sys">Opening channel...</span>'
            : '<span class="terminal-line-prefix">SYS</span><span class="terminal-line-sys">Abrindo canal...</span>';
        out.appendChild(line);
        out.scrollTop = out.scrollHeight;
    }

    setTimeout(() => {
        cognitiveState.intensity = Math.min(cognitiveState.intensity + 1, 5);
        const msg = buildWhatsAppMessage();
        window.open(`https://wa.me/5512981216006?text=${encodeURIComponent(msg)}`, '_blank');
    }, 700);
}

// ====================== CURSOR ======================
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorDot && cursorRing) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    let animId;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        cursorDot.style.left = mx + 'px';
        cursorDot.style.top = my + 'px';
    });

    function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        cursorRing.style.left = rx + 'px';
        cursorRing.style.top = ry + 'px';
        animId = requestAnimationFrame(animRing);
    }
    animRing();

    document.querySelectorAll('a, button, .cta, .asm-option, .case-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorRing.style.width = '48px';
            cursorRing.style.height = '48px';
            cursorRing.style.borderColor = 'rgba(0,196,255,0.6)';
        });
        el.addEventListener('mouseleave', () => {
            cursorRing.style.width = '34px';
            cursorRing.style.height = '34px';
            cursorRing.style.borderColor = 'rgba(0,196,255,0.35)';
        });
    });
}

// ====================== HERO CTA — leva ao diagnostico ======================
function handleHeroCTA(e) {
    const target = document.getElementById('assessment');
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
}

// ====================== BIND CTAs ======================
document.querySelectorAll('.cta').forEach(btn => {
    btn.addEventListener('click', btn.id === 'cta-main' ? handleHeroCTA : handleCTA);
});

// ====================== REVEAL ON SCROLL ======================
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.profile-section, .journey-section, .content-enhancement-section, .ai-terminal-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        obs.observe(el);
    });

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.visible').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    });
}

// CSS animation helper
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);
});

// ====================== ACESSIBILIDADE (teclado e leitor de tela) ======================
(function a11yEnhancers() {
    const en = isEnglishPage;
    const setIf = (el, k, v) => { if (el && !el.hasAttribute(k)) el.setAttribute(k, v); };

    // Terminal de consulta
    setIf(document.getElementById('ai-terminal-input'), 'aria-label',
        en ? 'Type your strategic context' : 'Digite seu contexto estratégico');
    const tOut = document.getElementById('ai-terminal-output');
    setIf(tOut, 'role', 'log');
    setIf(tOut, 'aria-live', 'polite');
    document.querySelectorAll('.term-hint-chip').forEach(chip => {
        setIf(chip, 'role', 'button');
        setIf(chip, 'tabindex', '0');
        chip.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chip.click(); }
        });
    });

    // Diagnostico: opcoes viram um grupo de radio navegavel por teclado
    document.querySelectorAll('.asm-question').forEach((q, qi) => {
        const group = q.querySelector('.asm-options');
        const label = q.querySelector('.asm-q-text');
        if (!group) return;
        if (label && !label.id) label.id = 'asm-q-text-' + qi;
        group.setAttribute('role', 'radiogroup');
        if (label) group.setAttribute('aria-labelledby', label.id);
        const opts = Array.from(group.querySelectorAll('.asm-option'));
        const sync = () => {
            const sel = opts.find(o => o.classList.contains('selected'));
            opts.forEach((o, i) => {
                o.setAttribute('aria-checked', o === sel ? 'true' : 'false');
                o.tabIndex = (sel ? o === sel : i === 0) ? 0 : -1;
            });
        };
        opts.forEach((o, i) => {
            o.setAttribute('role', 'radio');
            o.addEventListener('click', sync);
            o.addEventListener('keydown', e => {
                if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); o.click(); return; }
                let t = null;
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') t = opts[(i + 1) % opts.length];
                else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') t = opts[(i - 1 + opts.length) % opts.length];
                if (t) { e.preventDefault(); t.focus(); t.click(); }
            });
        });
        sync();
    });

    // Cards de sinais: o foco do teclado revela como o mouse
    document.querySelectorAll('.case-card').forEach(card => {
        const tag = card.querySelector('.case-tag');
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'group');
        if (tag) card.setAttribute('aria-label', tag.textContent.trim());
        card.addEventListener('focus', () => {
            let kb = true;
            try { kb = card.matches(':focus-visible'); } catch (_) { }
            if (kb && window.revealCase) window.revealCase(card);
        });
        card.addEventListener('blur', () => { if (window.hideCase) window.hideCase(card); });
        card.addEventListener('keydown', e => { if (e.key === 'Escape' && window.hideCase) window.hideCase(card); });
    });

    // Formulario de acesso
    const ta = document.getElementById('intake-textarea');
    if (ta && !ta.hasAttribute('aria-labelledby')) ta.setAttribute('aria-labelledby', 'active-q-label active-q-text');
    const iOut = document.getElementById('intake-output');
    setIf(iOut, 'role', 'log');
    setIf(iOut, 'aria-live', 'polite');
    setIf(document.getElementById('intake-success'), 'role', 'status');
})();

console.log("🧠 Cognitive System v2.0 ACTIVE");