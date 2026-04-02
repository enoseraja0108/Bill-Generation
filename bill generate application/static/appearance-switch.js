(function () {
    const STORAGE_KEY = "rvceAppearanceMode";

    function getMode() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
        } catch (e) {
            return "dark";
        }
    }

    function applyMode(mode) {
        if (!document.body) return;
        document.body.classList.toggle("light-mode", mode === "light");
    }

    function setButtonText(button, mode) {
        if (!button) return;
        button.textContent = mode === "light" ? "Dark Background" : "White Background";
        button.setAttribute("aria-label", button.textContent);
    }

    function initAppearanceSwitch() {
        if (!document.body || document.getElementById("appearanceToggleBtn")) return;

        let mode = getMode();
        applyMode(mode);

        const button = document.createElement("button");
        button.type = "button";
        button.id = "appearanceToggleBtn";
        button.className = "appearance-toggle-btn";
        setButtonText(button, mode);

        button.addEventListener("click", function () {
            mode = mode === "light" ? "dark" : "light";
            try {
                localStorage.setItem(STORAGE_KEY, mode);
            } catch (e) {
                // Ignore storage errors and still switch for this session.
            }
            applyMode(mode);
            setButtonText(button, mode);
        });

        document.body.appendChild(button);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAppearanceSwitch);
    } else {
        initAppearanceSwitch();
    }
})();
