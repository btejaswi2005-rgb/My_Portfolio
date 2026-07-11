/**
 * Portfolio Operational Lifecycle Controller
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Expansion Management
    const mobileTriggerButton = document.getElementById('mobile-toggle');
    const navLinkRack = document.querySelector('.nav-links');

    mobileTriggerButton.addEventListener('click', () => {
        mobileTriggerButton.classList.toggle('active');
        navLinkRack.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(anchorNode => {
        anchorNode.addEventListener('click', () => {
            mobileTriggerButton.classList.remove('active');
            navLinkRack.classList.remove('active');
        });
    });

    // 2. Active Structural Page Scroll Spy & Linear Progress Tracking
    const structuralBlocks = document.querySelectorAll('header, section');
    const internalNavLinks = document.querySelectorAll('.nav-link');
    const trackBar = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        // Track Progress Calculations
        const displacementY = document.documentElement.scrollTop;
        const netScrollScope = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const totalProgressPercent = (displacementY / netScrollScope) * 100;
        if(trackBar) trackBar.style.width = `${totalProgressPercent}%`;

        // Scroll Spy Map Management
        let visibleSectionSignature = "";
        structuralBlocks.forEach(block => {
            const itemOffset = block.offsetTop;
            if (window.pageYOffset >= itemOffset - 140) {
                visibleSectionSignature = block.getAttribute('id');
            }
        });

        internalNavLinks.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${visibleSectionSignature}`) {
                item.classList.add('active');
            }
        });
    });
});