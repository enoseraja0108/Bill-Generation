(function () {
    const STORAGE_KEY = 'appearance_mode';
    const LIGHT_CLASS = 'light-mode';

    function applySavedMode() {
        const mode = localStorage.getItem(STORAGE_KEY);
        if (mode === 'light') {
            document.body.classList.add(LIGHT_CLASS);
        } else {
            document.body.classList.remove(LIGHT_CLASS);
        }
    }

    function updateButtonLabel(button) {
        const isLight = document.body.classList.contains(LIGHT_CLASS);
        button.textContent = isLight ? 'Dark Background' : 'White Background';
    }

    function createToggleButton() {
        if (document.querySelector('.appearance-toggle-btn')) {
            return;
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'appearance-toggle-btn';
        button.setAttribute('aria-label', 'Switch appearance');
        button.addEventListener('click', function () {
            document.body.classList.toggle(LIGHT_CLASS);
            const isLight = document.body.classList.contains(LIGHT_CLASS);
            localStorage.setItem(STORAGE_KEY, isLight ? 'light' : 'default');
            updateButtonLabel(button);
        });

        updateButtonLabel(button);
        document.body.appendChild(button);
    }

    document.addEventListener('DOMContentLoaded', function () {
        applySavedMode();
        createToggleButton();
    });
})();
