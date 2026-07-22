/* ===========================================================
   THEME
   Dark / Light Mode
   =========================================================== */

const STORAGE_KEY = "portfolio-theme";

const html = document.documentElement;

const themeButton = document.getElementById("themeToggle");

/* ===========================================================
   Initial Theme
   =========================================================== */

function getPreferredTheme() {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {

        return saved;

    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

}

function applyTheme(theme) {

    if (theme === "dark") {

        html.classList.add("dark");

    } else {

        html.classList.remove("dark");

    }

    localStorage.setItem(STORAGE_KEY, theme);

    updateButton(theme);

    updateThemeColor(theme);

}

function updateButton(theme) {

    if (!themeButton) {

        return;

    }

    themeButton.innerHTML =
        theme === "dark"
            ? "☀️"
            : "🌙";

    themeButton.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

}

function updateThemeColor(theme) {

    let meta = document.querySelector('meta[name="theme-color"]');

    if (!meta) {

        meta = document.createElement("meta");

        meta.name = "theme-color";

        document.head.appendChild(meta);

    }

    meta.content =
        theme === "dark"
            ? "#020617"
            : "#f8fafc";

}

/* ===========================================================
   Toggle
   =========================================================== */

function toggleTheme() {

    const dark = html.classList.contains("dark");

    applyTheme(

        dark
            ? "light"
            : "dark"

    );

}

/* ===========================================================
   Listen
   =========================================================== */

themeButton?.addEventListener(

    "click",

    toggleTheme

);

/* ===========================================================
   System Theme Changes
   =========================================================== */

window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener(

        "change",

        event => {

            if (!localStorage.getItem(STORAGE_KEY)) {

                applyTheme(

                    event.matches
                        ? "dark"
                        : "light"

                );

            }

        }

    );

/* ===========================================================
   Init
   =========================================================== */

applyTheme(

    getPreferredTheme()

);