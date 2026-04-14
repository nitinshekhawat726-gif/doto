document.addEventListener('DOMContentLoaded', () => {
    // Navigation Buttons
    const navCreate = document.getElementById('nav-create-btn');
    const navJoin = document.getElementById('nav-join-btn');
    const launchBtn = document.getElementById('launch-room-btn');
    const backBtn = document.getElementById('back-btn');
    const backToGate = document.getElementById('back-to-gate');
    const sendBtn = document.getElementById('send-btn');
    
    // Screens
    const gatekeeper = document.getElementById('gatekeeper');
    const roomSetup = document.getElementById('room-setup');
    const chatRoom = document.getElementById('chat-room');
    const actionChoice = document.getElementById('action-choice');
    const joinForm = document.getElementById('join-form');

    // SVGs
    const micSVG = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`;
    const sendSVG = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;

    // 1. Navigation Logic
    navJoin.onclick = () => { actionChoice.classList.add('hidden'); joinForm.classList.remove('hidden'); };
    backBtn.onclick = () => { joinForm.classList.add('hidden'); actionChoice.classList.remove('hidden'); };
    navCreate.onclick = () => { gatekeeper.classList.add('hidden'); roomSetup.classList.remove('hidden'); generateCode(); };
    backToGate.onclick = () => { roomSetup.classList.add('hidden'); gatekeeper.classList.remove('hidden'); };

    function generateCode() {
        const code = "DOTO-" + Math.floor(1000 + Math.random() * 8999);
        document.getElementById('generated-code').innerText = code;
    }
    document.getElementById('regen-btn').onclick = generateCode;

    // 2. Launch Chat
    launchBtn.onclick = () => {
        const name = document.getElementById('setup-name').value || "SECURE_ROOM";
        const logo = document.getElementById('setup-logo').value || "💬";
        const code = document.getElementById('generated-code').innerText;
        
        document.getElementById('display-name').innerText = name;
        document.getElementById('display-name-header').innerText = name;
        document.getElementById('display-logo').innerText = logo;
        document.getElementById('active-code-display').innerText = code;

        roomSetup.classList.add('hidden');
        chatRoom.classList.remove('hidden');
    };

    // 3. Redesigned Message Box Logic
    const msgInput = document.getElementById('msg-input');
    msgInput.addEventListener('input', () => {
        if (msgInput.value.trim().length > 0) {
            sendBtn.innerHTML = sendSVG;
            sendBtn.classList.add('ready');
        } else {
            sendBtn.innerHTML = micSVG;
            sendBtn.classList.remove('ready');
        }
    });

    function sendMessage() {
        const text = msgInput.value.trim();
        if (text) {
            const chatViewport = document.getElementById('chat-messages');
            const row = document.createElement('div');
            row.className = 'bubble sent';
            row.innerText = text;
            chatViewport.appendChild(row);
            
            msgInput.value = "";
            sendBtn.innerHTML = micSVG;
            sendBtn.classList.remove('ready');
            chatViewport.scrollTop = chatViewport.scrollHeight;
        }
    }

    sendBtn.onclick = sendMessage;
    msgInput.onkeypress = (e) => { if (e.key === 'Enter') sendMessage(); };
});