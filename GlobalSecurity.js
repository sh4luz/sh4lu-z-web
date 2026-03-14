/**
 * Syntiox Ultimate Global Security v5.0
 * Logic: Bot Detection & Inspect Protection
 */
(function() {
    // --- 1. CONFIGURATION: උඹේ URL 2 මෙතනට දාන්න ---
    const TARGETS = {
        BOT: "https://sh4lu-z.vercel.app/images/bot.png",       // බොට්ලා යන තැන
        INSPECT: "https://sh4lu-z.vercel.app/images/Inspect&Keys.png" // Inspect/Keys කරන අය යන තැන
    };

    function nuke(url) {
        document.documentElement.innerHTML = "";
        window.location.replace(url);
    }

    // සියලුම පරීක්ෂණ සාර්ථක නම් පේජ් එක පෙන්වන function එක
    function unlockPage() {
        const style = document.createElement('style');
        style.innerHTML = 'html { display: block !important; }';
        document.head.appendChild(style);
    }

    // --- 2. BOT DETECTION ---
    const isBot = navigator.webdriver || !navigator.languages || navigator.languages.length === 0;
    if (isBot) {
        nuke(TARGETS.BOT);
        return;
    }

    // --- 3. INSPECT & KEYBOARD PROTECTION ---
    
    // Anti-Debugger Loop
    setInterval(function() {
        const start = new Date();
        debugger; 
        if (new Date() - start > 100) nuke(TARGETS.INSPECT);
    }, 1000);

    // Window Resize Detection (Inspect open කළහොත්)
    window.addEventListener('resize', function() {
        if ((window.outerWidth - window.innerWidth) > 160 || (window.outerHeight - window.innerHeight) > 160) {
            nuke(TARGETS.INSPECT);
        }
    });

    // Shortcuts (F12, Ctrl+Shift+I, Ctrl+U)
    document.addEventListener('keydown', function(e) {
        if (
            e.keyCode == 123 || // F12
            (e.ctrlKey && e.shiftKey && (e.keyCode == 73 || e.keyCode == 74 || e.keyCode == 67)) || 
            (e.ctrlKey && e.keyCode == 85) // Ctrl+U
        ) {
            e.preventDefault();
            nuke(TARGETS.INSPECT);
        }
    });

    // Right Click (Context Menu) Block
    document.addEventListener('contextmenu', e => e.preventDefault());

    // හැමදේම හරි නම් දොර අරින්න
    unlockPage();

})();
