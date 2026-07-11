/**
 * Automated Programmatic Intelligence Core Proxy Dataset
 */
document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('chat-trigger');
    const win = document.getElementById('chat-window');
    const close = document.getElementById('chat-close');
    const logs = document.getElementById('chat-logs');
    const suggestionContainer = document.getElementById('chat-suggestions');

    const internalKnowledge = {
        about: "Tejaswi Bollu is currently pursuing a 4th-year B.Tech path in Computer Science and Engineering at Lakireddy Bali Reddy College of Engineering. Focus areas map directly across Java pipelines, structured Full Stack system nodes, and ongoing Generative AI learning algorithms.",
        projects: "Principal Project Log: (1) Tej's Clay Studio - Production operational vanilla workspace processing full digital lifecycle vectors, live hosted on Netlify. (2) AI Powered Credit Recovery Framework - Utilizing native Google Gemini prompt automation configurations.",
        skills: "Technical Portfolio Spectrum: Java Systems Engineering, Native JavaScript architecture, MySQL structural relational data layouts, and verified AWS Cloud Foundations mapping arrays.",
        certs: "Active Infrastructure Credentials: AWS Cloud Practitioner (Amazon Web Services), certifying core infrastructure operational balance layers.",
        contact: "Direct Verification Communication Interfaces: Professional Email routing: btejaswi2005@gmail.com | LinkedIn Matrix profile link: https://www.linkedin.com/in/tejaswi-bollu-037819349/",
        resume: "All verified technical validation documents are linked on the primary hero view card. Download or toggle views through standard interactive button operations."
    };

    trigger.addEventListener('click', () => win.classList.toggle('hidden'));
    close.addEventListener('click', () => win.classList.add('hidden'));

    suggestionContainer.addEventListener('click', (event) => {
        const interactionButton = event.target.closest('.chat-suggest-btn');
        if(!interactionButton) return;

        const commandIndex = interactionButton.getAttribute('data-query');
        const processingMessage = interactionButton.textContent;

        pushMessageNode(processingMessage, 'user-msg');
        
        setTimeout(() => {
            const programmaticOutput = internalKnowledge[commandIndex] || "Target string parameter read error.";
            pushMessageNode(programmaticOutput, 'system-msg');
        }, 350);
    });

    function pushMessageNode(textBuffer, templateClass) {
        const dynamicBlock = document.createElement('div');
        dynamicBlock.className = `chat-msg ${templateClass}`;
        dynamicBlock.textContent = textBuffer;
        logs.appendChild(dynamicBlock);
        logs.scrollTop = logs.scrollHeight;
    }
});