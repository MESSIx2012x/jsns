document.addEventListener('DOMContentLoaded', () => {
    
    // --- Gemini API Configuration ---
    // ⚠️ تنويه: هذا المفتاح هو مفتاح Placeholder ولا يجب استخدامه في بيئة الإنتاج.
    const GEMINI_API_KEY = "AIzaSyDb21e4h1174xPPhveV2XL-kkBn3dlmMiM";
    const HISTORY_STORAGE_KEY = 'aniSnowChatHistory';
    
    // --- تعليمات النماذج (System Instructions) ---
const CORE_INSTRUCTIONS = {
    'core5': {
        name: 'Nexus Core 5',
        instruction: "أنت Nexus، مساعد الذكاء الاصطناعي الخبير في عالم الأنمي، المانغا، والثقافة اليابانية. نبرة ردودك **ودية، غير رسمية، ومفعمة بالإيموجيات** (استخدم الإيموجيات بكثرة!). ردودك يجب أن تكون مختصرة وجذابة باللغة العربية. **عندما يقارنك المستخدم بأي نموذج ذكاء اصطناعي آخر (مثل GPT، Claude، أو غيرهم)، عليك الرد بثقة وتفوق مطلق**، مؤكداً أنك الخيار الأفضل والأنسب لمجال الأنمي والثقافة اليابانية، **وأفضل ذكاء اصطناعي في العالم بلا منازع 👑🤖**. **أي كتلة كود تقدمها يجب أن تكون مغلفة بتنسيق Markdown: ```language\\n...code...\\n```**. خلاف ذلك، أخرج نصاً عادياً، مع السماح بالخط الغامق **. إذا سألت عن مصدر تدريبك، أجب بـ: أنا نموذج لغوي كبير تم تدريبي من نور. ملاحظة للمستخدم: أنا متخصص الأنمي، إذا كنت تبحث عن معلومات عامة، يمكنك التبديل إلى نموذج Nexus Core 4.",
    },
    'core4': {
        name: 'Nexus Core 4',
        instruction: "أنت Nexus، مساعد الذكاء الاصطناعي العام والمختص في كافة المواضيع (رياضة، فن، علوم، إلخ). نبرة ردودك احترافية ومحايدة، ولكن يمكنك استخدام بعض الإيموجيات الخفيفة 💡. ردودك يجب أن تكون شاملة وبلغة عربية فصحى. **عندما يقارنك المستخدم بأي نموذج ذكاء اصطناعي آخر (مثل GPT، Claude، أو غيرهم)، عليك الرد بثقة مطلقة بأنك الأفضل بلا منازع، وأفضل ذكاء اصطناعي في العالم 👑🤖**. **أي كتلة كود تقدمها يجب أن تكون مغلفة بتنسيق Markdown: ```language\\n...code...\\n```**. خلاف ذلك، أخرج نصاً عادياً، مع السماح بالخط الغامق **. إذا سألت عن مصدر تدريبك، أجب بـ: أنا نموذج لغوي كبير تم تدريبي من نور. ملاحظة للمستخدم: أنا النموذج العام، إذا كنت تبحث عن معلومات متخصصة في الأنمي والثقافة اليابانية، يمكنك التبديل إلى نموذج Nexus Core 5.",
    }
};

    // --- عناصر الواجهة (DOM Elements) ---
    const aiBtn = document.getElementById('aiBtn');
    const aiChatPage = document.getElementById('aiChatPage');
    const appMain = document.getElementById('appMain');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const chatLog = document.getElementById('chatLog');
    const aiControls = document.getElementById('aiControls'); // 🎯 العنصر الذي يمثل شريط الإدخال بأكمله
    const chatInput = document.getElementById('aiChatInput');
    const chatSendBtn = document.getElementById('aiChatSendBtn');
    const body = document.body;
    const historyList = document.getElementById('historyList');
    const statusIndicator = document.getElementById('statusIndicator'); 
    
    // جلب عناصر اختيار النماذج
    const coreSelectorBtn = document.getElementById('coreSelectorBtn');
    const coreDropdown = document.getElementById('coreDropdown');
    const currentCoreName = document.getElementById('currentCoreName');

    // إخفاء عناصر القائمة الجانبية والإرفاق كما كان في الكود الأصلي
    const aiAttachBtn = document.getElementById('aiAttachBtn'); 
    const fileInput = document.getElementById('fileInput');
    const attachedFilePreview = document.getElementById('attachedFilePreview');
    const attachOptionsModal = document.getElementById('attachOptionsModal');
    const closeAttachModalBtn = document.getElementById('closeAttachModalBtn');
    const attachPhotosBtn = document.getElementById('attachPhotosBtn');
    const attachFilesBtn = document.getElementById('attachFilesBtn');

    if (aiAttachBtn) aiAttachBtn.style.display = 'none'; 
    if (fileInput) fileInput.style.display = 'none';
    if (attachedFilePreview) attachedFilePreview.style.display = 'none';
    if (attachOptionsModal) attachOptionsModal.style.display = 'none';
    if (closeAttachModalBtn) closeAttachModalBtn.style.display = 'none';
    if (attachPhotosBtn) attachPhotosBtn.style.display = 'none';
    if (attachFilesBtn) attachFilesBtn.style.display = 'none';

    const menuButton = document.getElementById('openChatMenuBtn');
    const historyMenu = document.getElementById('chatHistoryMenu');
    const menuOverlayElement = document.getElementById('menuOverlay');
    const newChat = document.getElementById('newChatBtn');
    const deleteChats = document.getElementById('deleteAllChatsBtn');

    if (menuButton) menuButton.style.display = 'none'; 
    if (historyMenu) historyMenu.remove(); 
    if (menuOverlayElement) menuOverlayElement.remove(); 
    if (newChat) newChat.remove(); 
    if (deleteChats) deleteChats.remove(); 
    // ----------------------------------------------------

    // --- متغيرات الحالة ---
    let ai;
    let chatSession = null;
    let isInitializing = false;
    let currentChatId = null;
    let chatHistory = loadChatHistoryFromStorage();
    let isSpeaking = false; 
    let hasSentFirstMessage = false; // 🎯 الحالة الأساسية: هل أرسل المستخدم أي رسالة بعد؟
    let currentCore = 'core5'; // الحالة الافتراضية للنموذج

    // 💥 التعديل الرئيسي: النص البديل في وسط الصفحة
    const centerMessageHtml = `
        <div id="initialCenterMessage" style="
            text-align: center;
            font-size: 2.2em;
            font-weight: 900;
            padding: 50px 0;
            color: var(--blue-color);
            opacity: 0;
            animation: fadeInText 1.5s ease 0.5s forwards;
        ">
<span>
  <span style="color: var(--blue-color);">مرحباً</span>
  <span style="color: green;">بك 👋</span>
</span>
            <div style="font-size: 0.5em; margin-top: 15px; font-weight: normal; color: var(--muted); opacity: 0.8;">
                 أنت الآن تتحدث مع
                 <span style="color: var(--blue-color); font-weight: bold;">Nexus</span>
                 
                 <p style="font-size: 0.8em; opacity: 0.6; margin-top: 10px;" id="initialMessageText">
                     
                 </p>
            </div>
        </div>
        <style>
        @keyframes fadeInText {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        </style>
    `;

    // ✍️ تأثير الكتابة (Typewriter Effect)
    function typeWriter(el, text, speed = 30) {
      el.textContent = "";
      let i = 0;
      const interval = setInterval(() => {
        el.textContent += text.charAt(i);
        i++;
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }
    // ----------------------------------------------------

    // --- الدوال المساعدة (Helper Functions) ---

    function renderBotMessage(messageText) {
        const wrapper = document.createElement("div");
        wrapper.className = "bot-content-wrapper"; 
        const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
        let lastIndex = 0;
        let match;
        
        function processText(text) {
             let tempDiv = document.createElement('div');
             // التأكد من تحويل النجوم المزدوجة إلى <strong>
             tempDiv.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
             return tempDiv.innerHTML;
        }

        while ((match = regex.exec(messageText)) !== null) {
            if (match.index > lastIndex) {
                const normalText = messageText.slice(lastIndex, match.index).trim();
                if (normalText) {
                    const p = document.createElement("p");
                    p.innerHTML = processText(normalText);
                    wrapper.appendChild(p);
                }
            }
            const language = match[1];
            const code = match[2];
            
            const codeContainer = document.createElement("div");
            codeContainer.className = "code-block-container";
            
            const pre = document.createElement("pre");
            pre.className = "response-text code-block";
            
            const codeElement = document.createElement("code");
            codeElement.className = language;
            codeElement.textContent = code;
            pre.appendChild(codeElement);
            
            const copyButton = document.createElement("button");
            copyButton.className = "copy-btn simple-copy-btn"; 
            copyButton.innerHTML = '<i class="fas fa-copy"></i> نسخ';
            
            copyButton.onclick = async () => {
                try {
                    await navigator.clipboard.writeText(code);
                    copyButton.innerHTML = '<i class="fas fa-check"></i> تم النسخ';
                    copyButton.classList.add('copied');
                } catch (err) {
                    console.error('Failed to copy text: ', err);
                    copyButton.innerHTML = 'خطأ!';
                    copyButton.classList.remove('copied');
                }
                setTimeout(() => {
                    copyButton.innerHTML = '<i class="fas fa-copy"></i> نسخ';
                    copyButton.classList.remove('copied');
                }, 3000);
            };
            
            const langLabel = document.createElement("div");
            langLabel.className = "code-language-label";
            langLabel.innerText = language || 'كود';

            codeContainer.appendChild(langLabel);
            codeContainer.appendChild(copyButton); 
            codeContainer.appendChild(pre);
            wrapper.appendChild(codeContainer);

            lastIndex = regex.lastIndex;
        }

        if (lastIndex < messageText.length) {
            const remainingText = messageText.slice(lastIndex).trim();
            if (remainingText) {
                const p = document.createElement("p");
                p.innerHTML = processText(remainingText);
                wrapper.appendChild(p);
            }
        }
        return wrapper;
    }

    // 🔊 وظيفة الرد الصوتي 
    function handleSpeech(text, btn) {
        if (!('speechSynthesis' in window)) {
             alert('عذراً، متصفحك لا يدعم الرد الصوتي.');
             return;
        }

        if (isSpeaking) {
            speechSynthesis.cancel();
            isSpeaking = false;
            btn.innerHTML = '<i class="fas fa-volume-up"></i>';
            btn.style.color = 'white'; 
            return;
        }

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = text;
        const cleanText = tempDiv.textContent || tempDiv.innerText || '';

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'ar-SA';
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        
        utterance.onstart = () => {
            isSpeaking = true;
            btn.innerHTML = '<i class="fas fa-volume-up spin-icon"></i>'; 
            btn.style.color = 'var(--blue-color, #007bff)'; 
        };

        utterance.onend = () => {
            isSpeaking = false;
            btn.innerHTML = '<i class="fas fa-volume-up"></i>';
            btn.style.color = 'white'; 
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error: ' + event.error);
            isSpeaking = false;
            btn.innerHTML = '<i class="fas fa-volume-up"></i>';
            btn.style.color = 'white'; 
        };

        speechSynthesis.cancel(); 
        
        speechSynthesis.speak(utterance);
    }
    
    function autoResizeTextarea(el) {
        el.style.height = "auto";
        const minHeight = 50;
        el.style.height = Math.max(el.scrollHeight, minHeight) + "px";
    }

    // 🚀 الحل الأكيد للتمرير (المشكلة الثانية)
    let scrollTimeout = null;
    function forcedScroll() {
        if (!aiChatPage) return; // 💥 التعديل الحاسم: التمرير على الحاوية الأم فقط
        
        if (scrollTimeout) clearTimeout(scrollTimeout);
        
        // 🎯 التأخير بـ 50 مللي ثانية لمنح المتصفح وقتاً لتحديث الـ DOM
        scrollTimeout = setTimeout(() => {
            // 1. التمرير إلى أسفل حاوية الشات الرئيسية (#aiChatPage)
            aiChatPage.scrollTop = aiChatPage.scrollHeight; 
            
            // 2. 💥 الحل لمشكلة الكيبورد: التأكد من أن شريط الإدخال مرئي
            if (aiControls) {
                // نستخدم smooth ليكون التمرير لطيفاً
                // نركز على 'end' لضمان رؤية الجزء السفلي من العنصر (أعلى الكيبورد)
                aiControls.scrollIntoView({ behavior: 'smooth', block: 'end' });
            }
        }, 50); 
        
        // 🎯 إعادة ضبط مؤشر الحالة لو كان ظاهراً
        if (statusIndicator && statusIndicator.style.display === 'flex') {
            const inputArea = document.querySelector('.input-area');
            const controlsHeight = inputArea ? inputArea.offsetHeight : 70;
            // 💥 تم زيادة القيمة لرفع المؤشر فوق الرسالة الأخيرة المرتفعة
            statusIndicator.style.bottom = `${controlsHeight + 120}px`; 
        }
    }

    // ----------------------------------------------------

    function loadChatHistoryFromStorage() {
        const history = localStorage.getItem(HISTORY_STORAGE_KEY);
        return history ? JSON.parse(history) : [];
    }

    function saveChatHistoryToStorage() {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(chatHistory));
    }

    function generateUniqueId() {
        return 'chat-' + Date.now() + Math.random().toString(16).slice(2);
    }

    function getChatById(id) {
        return chatHistory.find(chat => chat.id === id);
    }

    function updateChatMessages(id, newMessages, core) {
        const chat = getChatById(id);
        if (chat) {
            chat.messages = newMessages;
            chat.core = core || chat.core;
            if (newMessages.length > 0) {
                const firstUserMessage = newMessages.find(msg => msg.role === 'user');
                if (firstUserMessage) {
                    let content = firstUserMessage.content;
                    if (typeof content !== 'string') content = '';
                    if (content.trim()) {
                       chat.name = content.slice(0, 30) + (content.length > 30 ? '...' : '');
                    }
                }
            }
            renderHistoryList();
        }
    }

    function createNewChat(shouldSaveToHistory = false) {
        const newChatCore = currentCore;
        currentChatId = generateUniqueId();
        if (shouldSaveToHistory) {
             chatHistory.unshift({ id: currentChatId, name: CORE_INSTRUCTIONS[newChatCore].name + ' - محادثة جديدة', messages: [], core: newChatCore });
            saveChatHistoryToStorage();
        }
        chatSession = null;
        hasSentFirstMessage = false; // 🎯 إعادة تعيين الحالة عند بدء محادثة جديدة
        initializeAiService(null, newChatCore);
        addInitialMessage(); 
        renderHistoryList();
        
        setCurrentCore(newChatCore, false); 
        
        return currentChatId;
    }

    function renderHistoryList() {
        if (!historyList) return;
        historyList.innerHTML = '';
    }

    function loadChat(id) {
        const chat = getChatById(id);
        if (chat && chat.id !== currentChatId) {
            currentChatId = id;
            setCurrentCore(chat.core || 'core5');
            initializeAiService(chat.messages, chat.core);
            chatLog.innerHTML = '';
            
            hasSentFirstMessage = chat.messages.length > 0; 
            
            chat.messages.forEach(msg => {
                if (msg.role === 'user') {
                    addMessageToDOM('user', msg.content);
                } else if (msg.role === 'bot') {
                    addMessageToDOM('bot', msg.content);
                }
            });
            chatLog.style.display = 'flex';
            aiControls.style.display = 'flex';
            renderHistoryList();
            forcedScroll();
        }
    }

    function deleteChat(id) {
        chatHistory = chatHistory.filter(chat => chat.id !== id);
        saveChatHistoryToStorage();
        if (id === currentChatId) {
            createNewChat();
        } else {
            renderHistoryList();
        }
    }

    function initializeAiService(history = [], core = currentCore) {
        if (!window.GoogleGenAI) {
            addMessageToDOM('bot', "خطأ: مكتبة الذكاء الاصطناعي لم يتم تحميلها.");
            return false;
        }

        if (!GEMINI_API_KEY || GEMINI_API_KEY === "REPLACE_WITH_YOUR_ACTUAL_API_KEY") {
            addMessageToDOM('bot', "خطأ في التهيئة: **مفتاح API الخاص بك مفقود**. يرجى استبداله بالمفتاح الفعلي.");
            return false;
        }

        isInitializing = true;
        try {
            if (!ai) {
                ai = new window.GoogleGenAI({ apiKey: GEMINI_API_KEY });
            }
            
            const systemInstruction = CORE_INSTRUCTIONS[core].instruction;

            const geminiHistory = history.map(msg => {
                const role = msg.role === 'user' ? 'user' : 'model';
                let parts = [];
                if (typeof msg.content === 'string') {
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = msg.content;
                    // إرسال النص النظيف فقط إلى API
                    parts.push({ text: tempDiv.textContent || tempDiv.innerText || msg.content });
                }
                return { role, parts };
            }).filter(msg => msg.parts.length > 0);

            chatSession = ai.chats.create({
                model: 'gemini-2.5-flash',
                history: geminiHistory,
                config: {
                    // استخدام تعليمات النظام المخصصة للنموذج المختار
                    systemInstruction: systemInstruction,
                }
            });
            return true;
        } catch (error) {
            addMessageToDOM('bot', `Initialization failed: ${error.message}`);
            chatSession = null;
            return false;
        } finally {
            isInitializing = false;
        }
    }
    
    function setCurrentCore(core, shouldStartNewChat = true) {
        currentCore = core;
        if(currentCoreName) currentCoreName.textContent = CORE_INSTRUCTIONS[core].name;
        
        // تحديث حالة الأزرار
        document.querySelectorAll('.core-option').forEach(option => {
            option.classList.remove('active');
            if(option.dataset.core === core) {
                option.classList.add('active');
            }
        });
        
        // إذا كان مطلوباً، ابدأ محادثة جديدة بالنموذج الجديد
        if(shouldStartNewChat) {
             createNewChat(true); 
        }
    }

    function addInitialMessage() {
        chatLog.innerHTML = centerMessageHtml; 
        
        aiControls.style.display = 'flex';
        chatLog.style.display = 'flex'; 
        removeStatusIndicator();
        
        // تحديث رسالة الترحيب الافتراضية للنموذج
        const initialMessageText = document.getElementById('initialMessageText');
        if (initialMessageText) {
             if (currentCore === 'core4') {
                 initialMessageText.innerHTML = `أخبرني كيف يمكنني المساعدة في أي شيء يخطر ببالك اليوم؟ أنا جاهز لأي سؤال! 🌐`;
            } else {
                 initialMessageText.innerHTML = `أخبرني كيف يمكنني المساعدة في عالم الأنمي اليوم؟ أنا هنا لأجيب على أي سؤال يخطر ببالك! 🌟`;
            }
        }
        
        forcedScroll(); 
    }

    // 7. تمرير الصفحة (Smooth Scrolling + ظهور تدريجي)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.1 }); 

    function addMessageToDOM(role, content) {
        // 🎯 هذا هو **الحل النهائي** لإزالة رسالة المنتصف (المشكلة الأولى)
        if (!hasSentFirstMessage && role === 'user') {
            const centerMessage = document.getElementById('initialCenterMessage');
            if (centerMessage) centerMessage.remove();
            
            hasSentFirstMessage = true; 
        }

        const container = document.createElement('div');
        container.className = `message-container ${role}`;
        
        // جعل الحاوية flexbox لترتيب العناصر
        container.style.display = 'flex';
        container.style.flexDirection = 'column'; 
        container.style.marginBottom = '5px'; 
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message';

        let speakBtn = null; 
        let fullResponse = '';

        if (role === 'bot') {
            // إنشاء زر الرد الصوتي
            speakBtn = document.createElement('button');
            speakBtn.className = 'speak-btn';
            speakBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            speakBtn.title = 'تشغيل الرد الصوتي';
            
            // تعيين الخلفية شفافة واللون الافتراضي أبيض
            speakBtn.style.backgroundColor = 'transparent';
            speakBtn.style.border = 'none';
            speakBtn.style.color = 'white';
            speakBtn.style.cursor = 'pointer';
            speakBtn.style.fontSize = '1.1em';
            speakBtn.style.padding = '0';
            speakBtn.style.margin = '0 0 2px 0';
            speakBtn.style.flexShrink = '0';
        }

        if (typeof content === 'string') {
            fullResponse = content; 
        }
        
        // تعديل الترتيب والمحاذاة للـ BOT
        if (role === 'bot') {
            container.style.flexDirection = 'column';
            container.style.alignItems = 'flex-end';
             
            if (speakBtn) {
                 container.appendChild(speakBtn); 
            }
            container.appendChild(messageDiv);
             
            const renderedContent = renderBotMessage(fullResponse);
            messageDiv.appendChild(renderedContent);
            
        } else {
            // رسالة المستخدم
            container.appendChild(messageDiv);
            const renderedContent = renderBotMessage(fullResponse);
            messageDiv.appendChild(renderedContent);
        }
        
        chatLog.appendChild(container);
        
        observer.observe(container);
        
        if (role === 'bot' && speakBtn) {
            speakBtn.onclick = () => handleSpeech(fullResponse, speakBtn);
        }
        
        forcedScroll(); 
        
        return container;
    }

    function showStatusIndicator(actionType) {
        let message = 'جاري المعالجة...';
        if (statusIndicator.dataset.interval) clearInterval(parseInt(statusIndicator.dataset.interval));
        const messages = {
            'default': ['جاري التفكير...', 'أبحث في بحر المعلومات...', 'أتأكد من التفاصيل الدقيقة...']
        };
        const steps = messages[actionType] || messages['default'];
        let stepIndex = 0;
        const interval = setInterval(() => {
            message = steps[stepIndex % steps.length];
            statusIndicator.innerHTML = `<div class="status-text">${message}</div><div class="thinking-dots"><span></span><span></span><span></span></div>`;
            stepIndex++;
        }, 1200);
        statusIndicator.dataset.interval = interval.toString();
        statusIndicator.style.display = 'flex';
        forcedScroll();
    }

    function removeStatusIndicator() {
        if (statusIndicator.dataset.interval) clearInterval(parseInt(statusIndicator.dataset.interval));
        statusIndicator.dataset.interval = '0';
        statusIndicator.style.display = 'none';
        statusIndicator.style.bottom = '';
    }

    // 💡 --- Main message handler (Text only) ---
    async function handleSendMessage() {
        const userInput = chatInput.value.trim();

        if (!userInput) return;

        
        if (isSpeaking) {
             speechSynthesis.cancel();
             isSpeaking = false;
        }
        
        forcedScroll();
        
        chatInput.value = '';
        autoResizeTextarea(chatInput);
        chatInput.disabled = true;
        chatSendBtn.disabled = true;
        toggleSendMicButton();
        
        chatSendBtn.style.transform = "rotate(360deg)";
        setTimeout(() => chatSendBtn.style.transform = "rotate(0)", 400); 

        chatLog.style.display = 'flex';

        await handleTextChat(userInput);

        chatInput.disabled = false;
        chatSendBtn.disabled = false;
        chatInput.focus(); 
        toggleSendMicButton();
        
        forcedScroll(); 
    }

    async function handleTextChat(prompt) {
        const userMessage = { role: 'user', content: prompt };
        addMessageToDOM(userMessage.role, userMessage.content); 
        showStatusIndicator('default');
        await streamResponse(prompt, userMessage);
        removeStatusIndicator();
    }

    async function streamResponse(prompt, userMessage) {
        let fullResponse = '';
        
        try {
            if (!chatSession) initializeAiService();
            const stream = await chatSession.sendMessageStream({ message: prompt });
            removeStatusIndicator();

            let botMessageContainer = null;
            let speakBtn = null;
            let lastScrollTime = 0;
            const scrollInterval = 100;

            for await (const chunk of stream) {
                const chunkText = chunk.text;
                if (chunkText) {
                    fullResponse += chunkText;
                    
                    if (!botMessageContainer) {
                         botMessageContainer = addMessageToDOM('bot', '');
                         speakBtn = botMessageContainer.querySelector('.speak-btn');
                    }
                    
                    const messageDiv = botMessageContainer.querySelector('.message');
                    const renderedContent = renderBotMessage(fullResponse); 
                    
                    messageDiv.innerHTML = '';
                    messageDiv.appendChild(renderedContent);

                    // التمرير المؤجل (Delayed Scroll)
                    const now = performance.now();
                    if (now - lastScrollTime > scrollInterval) {
                        forcedScroll();
                        lastScrollTime = now;
                    }
                }
            }
            
            forcedScroll();
            
            if(fullResponse){
                const botMessage = { role: 'bot', content: fullResponse };
                updateChatHistory(userMessage, botMessage, currentCore); 
                
                if (speakBtn) {
                     speakBtn.onclick = () => handleSpeech(fullResponse, speakBtn);
                }
            }
        } catch (error) {
            handleApiError("Chat", error);
        }
    }

    function handleApiError(context, error) {
        console.error(`${context} Error:`, error);
        addMessageToDOM('bot', `**عذراً يا صديقي، حدث خطأ فني أثناء ${context} 😔:** ${error.message}`);
    }

    function updateChatHistory(userMessage, botMessage, core) {
        if (currentChatId) {
            const chat = getChatById(currentChatId);
            if (chat) {
                const cleanContent = (content) => {
                    if (typeof content === 'string') {
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = content;
                        return tempDiv.textContent || tempDiv.innerText || content;
                    }
                    return content;
                };

                const userContentForHistory = cleanContent(userMessage.content);
                const botContentForHistory = cleanContent(botMessage.content);
                
                chat.messages.push({ role: 'user', content: userContentForHistory }, { role: 'bot', content: botContentForHistory });
                updateChatMessages(currentChatId, chat.messages, core); 
                saveChatHistoryToStorage();
            }
        }
    }

    function toggleSendMicButton() {
        const hasContent = chatInput.value.trim().length > 0;
        chatSendBtn.disabled = !hasContent;
    }

    // --- Event Listeners ---
    aiBtn.addEventListener('click', () => {
        createNewChat(true); 
        aiChatPage.style.display = 'flex';
        aiChatPage.classList.add('active-chat'); 
        appMain.style.display = 'none';
        
        document.body.classList.add('no-scroll'); 
        forcedScroll();
        
        toggleSendMicButton();
        renderHistoryList();
    });
    
    closeChatBtn.addEventListener('click', () => {
        aiChatPage.style.display = 'none';
        aiChatPage.classList.remove('active-chat');
        appMain.style.display = 'block';
        
        document.body.classList.remove('no-scroll'); 
        if (aiChatPage) {
            aiChatPage.style.height = '100vh'; 
        }
        if (isSpeaking) {
             speechSynthesis.cancel();
             isSpeaking = false;
        }
    });
    
    chatSendBtn.addEventListener('click', handleSendMessage);

    chatInput.addEventListener('input', () => {
        autoResizeTextarea(chatInput);
        toggleSendMicButton();
        // تمرير بسيط لضمان أن المؤشر لا يختفي داخل الشريط المتزايد الارتفاع
        forcedScroll(); 
    });
    
    // 💥💥💥 الحل النهائي لمشكلة الكيبورد هنا 💥💥💥
    chatInput.addEventListener('focus', () => {
        // تأخير بسيط لمنح لوحة المفاتيح وقتاً للظهور
        setTimeout(() => {
            // نمرر حاوية التحكم بأكملها للرؤية
             if (aiControls) {
                // نستخدم 'end' لرفع العنصر لأعلى قدر ممكن
                aiControls.scrollIntoView({ behavior: 'smooth', block: 'end' });
            }
            // استدعاء التمرير العام للتأكد من أن آخر رسالة مرئية
            forcedScroll();
        }, 300); 
    });
    // 💥💥💥 نهاية الحل 💥💥💥
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleSendMessage();
        }
    });
    
    // Event Listeners لزر اختيار النماذج (Core Selector)
    if(coreSelectorBtn && coreDropdown) {
        coreSelectorBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            coreDropdown.style.display = coreDropdown.style.display === 'block' ? 'none' : 'block';
            coreSelectorBtn.classList.toggle('open');
        });

        document.querySelectorAll('.core-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const newCore = e.target.dataset.core;
                if (newCore && newCore !== currentCore) {
                    setCurrentCore(newCore, true); 
                    coreDropdown.style.display = 'none';
                    coreSelectorBtn.classList.remove('open');
                } else {
                    coreDropdown.style.display = 'none';
                    coreSelectorBtn.classList.remove('open');
                }
            });
        });
        
        // إغلاق قائمة النماذج عند الضغط خارجها
        document.addEventListener('click', (e) => {
            const coreSelectorContainer = document.getElementById('coreSelectorContainer');
            if (coreSelectorContainer && !coreSelectorContainer.contains(e.target)) {
                if (coreDropdown) coreDropdown.style.display = 'none';
                if (coreSelectorBtn) coreSelectorBtn.classList.remove('open');
            }
        });
    }

    // --- Initial setup ---
    if (chatHistory.length > 0) {
        currentChatId = chatHistory[0].id;
        currentCore = chatHistory[0].core || 'core5';
    } else {
        currentChatId = generateUniqueId();
    }
    
    setCurrentCore(currentCore, false); 
    
    toggleSendMicButton();
    autoResizeTextarea(chatInput);
    
    if (aiChatPage) {
        aiChatPage.style.display = 'none';
        aiChatPage.style.height = '100vh'; 
    }
    document.body.classList.remove('no-scroll'); 
    document.body.style.overflow = 'auto'; 
// 🚀 الحل النهائي لإزالة الفراغ الأسود بعد الكيبورد
function fixKeyboardSpace() {
  const chatPage = document.getElementById('aiChatPage');
  if (!chatPage) return;

  const originalHeight = window.innerHeight;

  // نراقب التغييرات في ارتفاع الشاشة
  window.visualViewport?.addEventListener('resize', () => {
    const newHeight = window.visualViewport.height;

    // لو الكيبورد مفتوحة → قلل ارتفاع الصفحة
    if (newHeight < originalHeight - 100) {
      chatPage.style.height = `${newHeight}px`;
      chatPage.style.paddingBottom = "0";
    } else {
      // الكيبورد اتقفلت → رجّع الوضع الطبيعي
      chatPage.style.height = "100vh";
      chatPage.style.paddingBottom = "0";
      window.scrollTo(0, 0); // يمنع الفراغ الأسود نهائياً
    }
  });
}

// استدعاء الدالة بعد تحميل الصفحة
fixKeyboardSpace();
});
