(function () {
    const STORAGE_KEY = "rvce_appearance_mode";
    const LIGHT_MODE = "light";
    const DEFAULT_MODE = "default";
    const BUTTON_ID = "appearanceToggleBtn";

    function saveMode(mode) {
        try {
            localStorage.setItem(STORAGE_KEY, mode);
        } catch (e) {
            // Ignore storage errors and keep in-session toggle behavior.
        }
    }

    function readMode() {
        try {
            const mode = localStorage.getItem(STORAGE_KEY);
            return mode === LIGHT_MODE ? LIGHT_MODE : DEFAULT_MODE;
        } catch (e) {
            return DEFAULT_MODE;
        }
    }

    function applyMode(mode) {
        if (!document.body) return;

        const isLight = mode === LIGHT_MODE;
        // Compatibility with existing CSS variants in this project.
        document.body.classList.toggle("appearance-white", isLight);
        document.body.classList.toggle("appearance-light", isLight);
        document.body.classList.toggle("light-mode", isLight);
        document.body.classList.toggle("light-theme", isLight);

        const button = document.getElementById(BUTTON_ID);
        if (button) {
            button.textContent = isLight ? "Default Background" : "White Background";
            button.setAttribute("aria-pressed", String(isLight));
            button.setAttribute("title", isLight ? "Switch to default background" : "Switch to white background");
        }
    }

    function ensureButton() {
        if (!document.body) return;

        let button = document.getElementById(BUTTON_ID);
        if (!button) {
            button = document.createElement("button");
            button.id = BUTTON_ID;
            button.type = "button";
            button.className = "appearance-toggle-btn";
            button.setAttribute("aria-label", "Switch application background appearance");

            button.addEventListener("click", function () {
                const nextMode = document.body.classList.contains("light-mode") ? DEFAULT_MODE : LIGHT_MODE;
                saveMode(nextMode);
                applyMode(nextMode);
            });

            document.body.appendChild(button);
        }

        applyMode(readMode());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", ensureButton);
    } else {
        ensureButton();
    }
})();
