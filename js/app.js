/* ===========================================================
   PORTFOLIO APPLICATION
   File: js/app.js
   Part 1 / 3
   =========================================================== */

"use strict";

/* ===========================================================
   APP
   =========================================================== */

const App = {

    sections: [

        "about",
        "experience",
        "skills",
        "projects",
        "education",
        "contact"

    ],

    loaded: 0,

    init() {

        this.cache();

        this.bind();

        this.navigation();

        this.loadSections();

    },

    cache() {

        this.main = document.querySelector("main");

        this.nav = document.querySelector("nav");

        this.progress = document.getElementById("progress");

        this.backToTop = document.getElementById("backToTop");

    },

    bind() {

        window.addEventListener(

            "scroll",

            this.handleScroll.bind(this)

        );

        window.addEventListener(

            "resize",

            this.handleResize.bind(this)

        );

        window.addEventListener(

            "popstate",

            this.handleRouteChange.bind(this)

        );

    },

    handleResize() {

        this.updateProgress();

    },

    handleRouteChange() {

        this.loadSections();

    },

    handleScroll() {

        this.updateProgress();

        this.updateBackButton();

    }

};

/* ===========================================================
   LOAD HTML PAGES
   =========================================================== */

App.getCurrentPage = function () {

    const params = new URLSearchParams(window.location.search);

    const requested = params.get("page");

    if (requested && this.sections.includes(requested)) {

        return requested;

    }

    return "home";

};

App.loadSections = async function () {

    const container = document.getElementById("pages");

    if (!container) {

        this.afterLoad();

        return;

    }

    container.innerHTML = "";

    const page = this.getCurrentPage();

    if (page === "home") {

        for (const section of this.sections) {

            await this.loadPageContent(container, section);

        }

    }

    else {

        await this.loadPageContent(container, page);

    }

    this.afterLoad();

};

App.loadPageContent = async function (container, page) {

    try {

        const response = await fetch(

            `pages/${page}.html`

        );

        const html = await response.text();

        container.insertAdjacentHTML(

            "beforeend",

            html

        );

    }

    catch (error) {

        console.error(

            page,

            error

        );

    }

};

/* ===========================================================
   AFTER LOAD
   =========================================================== */

App.afterLoad = function () {

    this.observe();

    this.counters();

    this.lazyImages();

    this.currentYear();

    this.renderPortfolio();

    this.activeMenu();

    this.forceVisibleAnimation();

};

/* ===========================================================
   SCROLL PROGRESS
   =========================================================== */

App.updateProgress = function () {

    if (!this.progress) {

        return;

    }

    const height =

        document.documentElement.scrollHeight -

        window.innerHeight;

    const percent =

        window.scrollY / height * 100;

    this.progress.style.width =

        percent + "%";

};

/* ===========================================================
   BACK TO TOP
   =========================================================== */

App.updateBackButton = function () {

    if (!this.backToTop) {

        return;

    }

    if (window.scrollY > 500) {

        this.backToTop.classList.add(

            "visible"

        );

    }

    else {

        this.backToTop.classList.remove(

            "visible"

        );

    }

};

App.scrollTop = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

/* ===========================================================
   INTERSECTION OBSERVER
   =========================================================== */

App.forceVisibleAnimation = function () {

    document.querySelectorAll(

        ".fade-up,.fade-left,.fade-right,.zoom,.blur-in,.timeline-item"

    ).forEach(element => {

        element.classList.add("visible");

    });

};

App.observe = function () {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(

                entry => {

                    if (!entry.isIntersecting) {

                        return;

                    }

                    entry.target.classList.add(

                        "visible"

                    );

                    observer.unobserve(

                        entry.target

                    );

                }

            );

        },

        {

            threshold: .15

        }

    );

    document

        .querySelectorAll(

            ".fade-up,.fade-left,.fade-right,.zoom,.blur-in,.timeline-item"

        )

        .forEach(

            element => observer.observe(

                element

            )

        );

};

/* ===========================================================
   NAVIGATION
   =========================================================== */

App.navigation = function () {

    const links = [

        ...document.querySelectorAll(

            'nav a[data-page], .mobile-menu a[data-page]'

        )

    ];

    links.forEach(

        link => {

            link.addEventListener(

                "click",

                event => {

                    event.preventDefault();

                    const href = link.getAttribute("href") || "";

                    if (href.startsWith("pages/") || href.endsWith(".html")) {

                        window.location.assign(href);

                        return;

                    }

                    const page =

                        link.getAttribute(

                            "data-page"

                        ) || "home";

                    const url = page === "home"

                        ? window.location.pathname

                        : `${window.location.pathname}?page=${page}`;

                    window.history.pushState(

                        {},

                        "",

                        url

                    );

                    this.loadSections();

                    window.scrollTo({

                        top: 0,

                        behavior: "smooth"

                    });

                }

            );

        }

    );

};

/* ===========================================================
   ACTIVE MENU
   =========================================================== */

App.activeMenu = function () {

    const links =

        document.querySelectorAll(

            'nav a[data-page], .mobile-menu a[data-page]'

        );

    const currentPage = this.getCurrentPage();

    links.forEach(

        link => {

            link.classList.remove(

                "active"

            );

            if (

                link.getAttribute(

                    "data-page"

                ) === currentPage

            ) {

                link.classList.add(

                    "active"

                );

            }

        }

    );

};

window.addEventListener(

    "scroll",

    () => App.activeMenu()

);

/* ===========================================================
   PART 2 / 3
   =========================================================== */

/* ===========================================================
   MOBILE MENU
   =========================================================== */

App.mobileMenu = function () {

    const button = document.getElementById("menuButton");

    const menu = document.getElementById("mobileMenu");

    if (!button || !menu) {

        return;

    }

    button.addEventListener("click", () => {

        menu.classList.toggle("open");

        button.classList.toggle("active");

        document.body.classList.toggle("overflow-hidden");

    });

    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("open");

            button.classList.remove("active");

            document.body.classList.remove("overflow-hidden");

        });

    });

};

/* ===========================================================
   COUNTERS
   =========================================================== */

App.counters = function () {

    const counters = document.querySelectorAll("[data-counter]");

    if (!counters.length) {

        return;

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {

                return;

            }

            const el = entry.target;

            const value = Number(el.dataset.counter);

            let current = 0;

            const duration = 1500;

            const increment = value / (duration / 16);

            function update() {

                current += increment;

                if (current >= value) {

                    el.textContent = value;

                    observer.unobserve(el);

                    return;

                }

                el.textContent = Math.floor(current);

                requestAnimationFrame(update);

            }

            update();

        });

    });

    counters.forEach(counter => observer.observe(counter));

};

/* ===========================================================
   LAZY IMAGES
   =========================================================== */

App.lazyImages = function () {

    const images = document.querySelectorAll("img[data-src]");

    if (!images.length) {

        return;

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {

                return;

            }

            const img = entry.target;

            img.src = img.dataset.src;

            img.removeAttribute("data-src");

            observer.unobserve(img);

        });

    });

    images.forEach(image => observer.observe(image));

};

/* ===========================================================
   CURRENT YEAR
   =========================================================== */

App.currentYear = function () {

    const year = document.getElementById("year");

    if (!year) {

        return;

    }

    year.textContent = new Date().getFullYear();

};

/* ===========================================================
   RENDER PORTFOLIO DATA
   =========================================================== */

App.renderPortfolio = function () {

    if (typeof Portfolio === "undefined") {

        return;

    }

    document.querySelectorAll("[data-name]").forEach(el => {

        el.textContent = Portfolio.personal.fullName;

    });

    document.querySelectorAll("[data-title]").forEach(el => {

        el.textContent = Portfolio.personal.title;

    });

    document.querySelectorAll("[data-subtitle]").forEach(el => {

        el.textContent = Portfolio.personal.subtitle;

    });

    document.querySelectorAll("[data-email]").forEach(el => {

        el.textContent = Portfolio.personal.email;

        if (el.tagName === "A") {

            el.href = "mailto:" + Portfolio.personal.email;

        }

    });

    document.querySelectorAll("[data-location]").forEach(el => {

        el.textContent = Portfolio.personal.location;

    });

};

/* ===========================================================
   COPY EMAIL
   =========================================================== */

App.copyEmail = function () {

    navigator.clipboard.writeText(

        Portfolio.personal.email

    ).then(() => {

        console.log("Email copied");

    });

};

/* ===========================================================
   DOWNLOAD CV
   =========================================================== */

App.downloadCV = function (type = "general") {

    const file = Portfolio.cv[type];

    if (!file) {

        return;

    }

    window.open(file, "_blank");

};

/* ===========================================================
   KEYBOARD SHORTCUTS
   =========================================================== */

App.shortcuts = function () {

    document.addEventListener("keydown", event => {

        if (event.key === "/") {

            event.preventDefault();

            document.getElementById("contact")
                ?.scrollIntoView({

                    behavior: "smooth"

                });

        }

        if (event.key.toLowerCase() === "t") {

            document.getElementById("themeToggle")
                ?.click();

        }

        if (event.key.toLowerCase() === "h") {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

    });

};

/* ===========================================================
   ACCESSIBILITY
   =========================================================== */

App.accessibility = function () {

    document.querySelectorAll("button").forEach(button => {

        if (!button.getAttribute("aria-label")) {

            button.setAttribute(

                "aria-label",

                button.innerText.trim()

            );

        }

    });

};

/* ===========================================================
   EXTERNAL LINKS
   =========================================================== */

App.externalLinks = function () {

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.rel = "noopener noreferrer";

    });

};

/* ===========================================================
   PRELOAD PROFILE
   =========================================================== */

App.preloadImage = function () {

    const image = new Image();

    image.src = Portfolio.personal.image;

};

/* ===========================================================
   PART 3 / 3
   =========================================================== */

/* ===========================================================
   PARALLAX
   =========================================================== */

App.parallax = function () {

    const elements = document.querySelectorAll("[data-parallax]");

    if (!elements.length) {

        return;

    }

    const update = () => {

        const scroll = window.scrollY;

        elements.forEach(element => {

            const speed = Number(

                element.dataset.parallax || .15

            );

            element.style.transform =
                `translate3d(0, ${scroll * speed}px, 0)`;

        });

    };

    update();

    window.addEventListener(

        "scroll",

        update,

        {

            passive: true

        }

    );

};

/* ===========================================================
   TYPING EFFECT
   =========================================================== */

App.typeWriter = function () {

    const element = document.querySelector("[data-typewriter]");

    if (!element) {

        return;

    }

    const text = element.textContent.trim();

    let index = 0;

    element.textContent = "";

    const interval = setInterval(() => {

        element.textContent += text[index];

        index++;

        if (index >= text.length) {

            clearInterval(interval);

        }

    }, 40);

};

/* ===========================================================
   STATS ANIMATION
   =========================================================== */

App.animateStats = function () {

    document.querySelectorAll(".stat").forEach((card, index) => {

        card.style.transitionDelay = `${index * 80}ms`;

        card.classList.add("fade-up");

    });

};

/* ===========================================================
   REVEAL ON HOVER
   =========================================================== */

App.hoverCards = function () {

    document.querySelectorAll(

        ".card,.project-card,.skill-card"

    ).forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("pulse");

        });

        card.addEventListener("mouseleave", () => {

            card.classList.remove("pulse");

        });

    });

};

/* ===========================================================
   SCROLL INDICATOR
   =========================================================== */

App.scrollIndicator = function () {

    const indicator = document.getElementById(

        "scrollIndicator"

    );

    if (!indicator) {

        return;

    }

    window.addEventListener(

        "scroll",

        () => {

            indicator.style.opacity =

                window.scrollY > 120

                    ? "0"

                    : "1";

        },

        {

            passive: true

        }

    );

};

/* ===========================================================
   ACTIVE SECTION URL
   =========================================================== */

App.history = function () {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {

                    return;

                }

                history.replaceState(

                    {},

                    "",

                    "#" + entry.target.id

                );

            });

        },

        {

            threshold: .55

        }

    );

    document.querySelectorAll("section[id]")

        .forEach(section => observer.observe(section));

};

/* ===========================================================
   PERFORMANCE
   =========================================================== */

App.performance = function () {

    document.querySelectorAll("img").forEach(image => {

        image.loading = "lazy";

        image.decoding = "async";

    });

};

/* ===========================================================
   PREFETCH LINKS
   =========================================================== */

App.prefetch = function () {

    document.querySelectorAll("a[href]").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) {

            return;

        }

        if (

            href.startsWith("#") ||

            href.startsWith("mailto:")

        ) {

            return;

        }

        link.addEventListener(

            "mouseenter",

            () => {

                const preload = document.createElement(

                    "link"

                );

                preload.rel = "prefetch";

                preload.href = href;

                document.head.appendChild(preload);

            },

            {

                once: true

            }

        );

    });

};

/* ===========================================================
   EASTER EGG
   =========================================================== */

App.easterEgg = function () {

    let buffer = "";

    document.addEventListener(

        "keydown",

        event => {

            buffer += event.key.toLowerCase();

            buffer = buffer.slice(-7);

            if (buffer === "angular") {

                console.log(

                    "%cAngular ❤️",

                    "font-size:22px;color:#dd0031;font-weight:bold"

                );

            }

        }

    );

};

/* ===========================================================
   INIT EXTENSIONS
   =========================================================== */

App.extensions = function () {

    this.mobileMenu();

    this.shortcuts();

    this.accessibility();

    this.externalLinks();

    this.preloadImage();

    this.hoverCards();

    this.parallax();

    this.typeWriter();

    this.animateStats();

    this.scrollIndicator();

    this.history();

    this.performance();

    this.prefetch();

    this.easterEgg();

};

/* ===========================================================
   READY
   =========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        App.init();

        App.extensions();

    }

);

/* ===========================================================
   EXPORT
   =========================================================== */

window.PortfolioApp = App;

/* ===========================================================
   VERSION
   =========================================================== */

console.info(

    "%cPortfolio v1.0",

    "color:#2563eb;font-size:14px;font-weight:bold"

);

console.info(

    "%cDesigned & Developed by Anatoliy Ganzin",

    "color:#9333ea"

);

/* ===========================================================
   END OF FILE
   =========================================================== */