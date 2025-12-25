// This script detects the current system color mode (light or dark)


// Function to get current system color mode
function getSystemColorMode() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    } else {
        return 'light';
    }
}

function applyThemeToBody(currentMode) {
    if (currentMode === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}

// Also toggle `dark-mode` on header and fieldset elements (CSS defines these selectors)
function syncElementDarkMode(currentMode) {
    const header = document.querySelector('header');
    const fieldsets = document.querySelectorAll('fieldset');

    if (header) {
        if (currentMode === 'dark') header.classList.add('dark-mode');
        else header.classList.remove('dark-mode');
    }

    fieldsets.forEach(fs => {
        if (currentMode === 'dark') fs.classList.add('dark-mode');
        else fs.classList.remove('dark-mode');
    });
}

// Apply theme after DOM is ready so elements exist
window.addEventListener('DOMContentLoaded', () => {
    let currentMode = getSystemColorMode();

    // Theme preference: 'system' | 'light' | 'dark'
    const themeSelect = document.getElementById('theme-select');
    const savedPref = localStorage.getItem('theme-preference') || 'system';
    if (themeSelect) themeSelect.value = savedPref;

    function applyPreference(pref) {
        if (pref === 'system') {
            currentMode = getSystemColorMode();
        } else {
            currentMode = pref;
        }
        console.log(`Applying theme preference: ${pref} -> ${currentMode}`);
        applyThemeToBody(currentMode);
        syncElementDarkMode(currentMode);
    }

    // Apply initial preference
    applyPreference(savedPref);

    // When user changes the select
    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
            const pref = e.target.value;
            localStorage.setItem('theme-preference', pref);
            applyPreference(pref);
        });
    }

    // Listen for changes in system color mode, but only apply them when user preference is 'system'
    if (window.matchMedia) {
        const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

        // Event listener for modern browsers
        darkModeQuery.addEventListener('change', (event) => {
            const pref = localStorage.getItem('theme-preference') || 'system';
            if (pref !== 'system') return;
            currentMode = event.matches ? 'dark' : 'light';
            console.log(`System color mode changed to: ${currentMode}`);
            applyThemeToBody(currentMode);
            syncElementDarkMode(currentMode);
        });

        // Fallback for older browsers (Safari < 14)
        if (typeof darkModeQuery.addListener === 'function') {
            darkModeQuery.addListener((event) => {
                const pref = localStorage.getItem('theme-preference') || 'system';
                if (pref !== 'system') return;
                currentMode = event.matches ? 'dark' : 'light';
                console.log(`System color mode changed to: ${currentMode}`);
                applyThemeToBody(currentMode);
                syncElementDarkMode(currentMode);
            });
        }
    }
});