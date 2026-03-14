/**
 * Syntiox Global Security System v2.0
 * Features: Anti-Debug, Bot Redirect, No-JS Block, Login Detection
 */
(function() {
    const redirectURL = "https://www.youtube.com/@sh4lu_z";

    // 1. NUKE: පිටුව සම්පූර්ණයෙන් මකා රී-ඩිරෙක්ට් කිරීම
    function nuke() {
        document.body.innerHTML = "";
        window.location.replace(redirectURL);
    }

    // 2. PAGE REVEAL: JS On නම් විතරක් පේජ් එක පෙන්වීම
    const revealPage = () => {
        const style = document.createElement('style');
        style.innerHTML = 'html { display: block !important; }';
        document.head.appendChild(style);
    };

    // 3. BROWSER SIGN-IN DETECTION (The Google Trick)
    function checkBrowserLogin() {
        const img = new Image();
        img.src = "https://accounts.google.com/CheckCookie?continue=https%3A%2F%2Fwww.google.com%2Ffavicon.ico";
        img.onerror = function() {
            console.warn("User might not be signed into a browser account.");
            // අවශ්‍ය නම් මෙතනදී nuke() කළ හැක.
        };
    }

    // 4. BOT DETECTION
    if (navigator.webdriver || !navigator.languages || navigator.languages.length === 0) {
        nuke();
    }

    // 5. ANTI-DEBUGGER (Timer based)
    setInterval(function() {
        const start = new Date();
        debugger; 
        if (new Date() - start > 100) nuke();
    }, 1000);

    // 6. WINDOW RESIZE CHECK (Inspect Element Detection)
    window.addEventListener('resize', function() {
        if ((window.outerWidth - window.innerWidth) > 160 || (window.outerHeight - window.innerHeight) > 160) {
            nuke();
        }
    });

    // 7. KEYBOARD PROTECTION (F12, Ctrl+U, Ctrl+Shift+I/J/C)
    document.addEventListener('keydown', function(e) {
        if (
            e.keyCode == 123 || // F12
            (e.ctrlKey && e.shiftKey && (e.keyCode == 73 || e.keyCode == 74 || e.keyCode == 67)) || 
            (e.ctrlKey && e.keyCode == 85) // Ctrl+U
        ) {
            e.preventDefault();
            nuke();
        }
    });

    // 8. CONTEXT MENU BLOCK (Right Click)
    document.addEventListener('contextmenu', event => event.preventDefault());

    // START PROTECTION
    checkBrowserLogin();
    revealPage(); // සියලුම checks වලින් පස්සේ පේජ් එක පෙන්වයි.

})();
