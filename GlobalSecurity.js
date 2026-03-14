(function() {
    const redirectURL = "https://www.youtube.com/@sh4lu_z";

    // 1. NUKE: සම්පූර්ණයෙන් බ්ලොක් කිරීම
    function nuke() {
        document.documentElement.innerHTML = ""; // මුළු HTML එකම මකනවා
        window.location.replace(redirectURL);
    }

    // 2. REVEAL: සියලුම checks පාස් වුණොත් විතරක් පේජ් එක පෙන්වනවා
    function revealPage() {
        const style = document.createElement('style');
        style.innerHTML = 'html { display: block !important; }';
        document.head.appendChild(style);
    }

    // 3. BROWSER LOGIN CHECK (Hard Validation)
    function validateAndReveal() {
        const img = new Image();
        // Google ලොග් වෙලා ඉන්න අයට විතරක් වැඩ කරන image URL එකක්
        img.src = "https://accounts.google.com/CheckCookie?continue=https%3A%2F%2Fwww.google.com%2Ffavicon.ico&time=" + new Date().getTime();

        img.onload = function() {
            // පින්තූරය ලෝඩ් වුණා කියන්නේ මූ ලොග් වෙලා ඉන්නේ
            revealPage(); 
        };

        img.onerror = function() {
            // Guest mode හෝ ලොග් වෙලා නැතිනම් කෙලින්ම nuke කරනවා
            console.log("Access Denied: Not signed into browser.");
            nuke();
        };

        // තත්පර 3ක් ඇතුළත image එක load වුණේ නැත්නම් (slow connection හෝ blocked නම්) nuke කරනවා
        setTimeout(() => {
            if (document.head.querySelector('style')?.innerHTML !== 'html { display: block !important; }') {
                nuke();
            }
        }, 3000);
    }

    // 4. BOT DETECTION (කෙලින්ම බලනවා)
    if (navigator.webdriver || !navigator.languages || navigator.languages.length === 0) {
        nuke();
        return; // මෙතනින්ම නතර කරනවා
    }

    // 5. ANTI-DEBUGGER & OTHER CHECKS
    setInterval(function() {
        const start = new Date();
        debugger; 
        if (new Date() - start > 100) nuke();
    }, 1000);

    window.addEventListener('resize', () => {
        if ((window.outerWidth - window.innerWidth) > 160) nuke();
    });

    document.addEventListener('keydown', (e) => {
        if (e.keyCode == 123 || (e.ctrlKey && e.shiftKey && e.keyCode == 73) || (e.ctrlKey && e.keyCode == 85)) {
            e.preventDefault();
            nuke();
        }
    });

    document.addEventListener('contextmenu', e => e.preventDefault());

    // START PROTECTION: ඉස්සෙල්ලාම බලන්නේ ලොගින් එක
    validateAndReveal();

})();
