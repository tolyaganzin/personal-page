/* ===========================================================
   PORTFOLIO DATA
   File: js/data.js
   Centralized content used across the website.
   =========================================================== */

const Portfolio = {

    personal: {

        firstName: "Anatoliy",

        lastName: "Ganzin",

        fullName: "Anatoliy Ganzin",

        title: "Senior Frontend Engineer",

        subtitle: "Team Lead • Product Management",

        experience: "10+ Years",

        location: "Zaporizhzhia, Ukraine",

        workMode: "Remote • Hybrid • Relocation",

        email: "tolyaganzin@gmail.com",

        image: "assets/img/profile.jpg",

        heroDescription:
            "Senior Frontend Engineer, Team Lead and Product Management professional with over 10 years of experience building enterprise SaaS platforms, scalable web applications and leading engineering teams."

    },

    social: {

        github: "https://github.com/tolyaganzin",

        linkedin: "https://www.linkedin.com/in/anatoliy-ganzin-9b4152254/",

        dou: "https://dou.ua/users/anatoliy-ganzin/",

        djinni: "https://djinni.co/q/ee4ffe2335/",

        email: "mailto:tolyaganzin@gmail.com"

    },

    stats: [

        {

            value: "10+",

            title: "Years Experience"

        },

        {

            value: "2000+",

            title: "Enterprise Users"

        },

        {

            value: "30%",

            title: "Operational Cost Reduction"

        },

        {

            value: "20+",

            title: "Engineers Collaborated"

        }

    ],

    experience: [

        {

            company: "Tribeloo",

            role: "Senior Frontend Engineer • Team Lead",

            period: "2017 – Present",

            description:
                "Leading development of an enterprise workplace management platform with thousands of active users.",

            achievements: [

                "Angular enterprise architecture",

                "Technical leadership",

                "Microsoft Teams integration",

                "Outlook integration",

                "Interactive office maps",

                "RFID booking",

                "PWA",

                "30% cost reduction"

            ]

        },

        {

            company: "Syncify",

            role: "Senior Frontend Engineer",

            period: "Contract",

            description:
                "Frontend development for Shopify ecosystem with payment and shipping integrations."

        },

        {

            company: "Ivoflow",

            role: "Technical Consultant",

            period: "Architecture Audit",

            description:
                "Reviewed Angular architecture, Nx monorepo and engineering processes for enterprise platform."

        }

    ],

    skills: {

        frontend: [

            "Angular",

            "TypeScript",

            "JavaScript",

            "HTML5",

            "CSS3",

            "SCSS",

            "SASS",

            "Tailwind CSS",

            "Angular Material",

            "PrimeNG"

        ],

        architecture: [

            "Enterprise Architecture",

            "SSR",

            "PWA",

            "REST API",

            "RxJS",

            "Signals",

            "Nx",

            "Performance",

            "Code Splitting",

            "Lazy Loading"

        ],

        management: [

            "Team Leadership",

            "Product Management",

            "Roadmaps",

            "Mentoring",

            "Scrum",

            "Agile",

            "Cross-functional Communication",

            "Technical Interviews",

            "Architecture Reviews"

        ],

        ai: [

            "Claude Code",

            "Cursor",

            "Codex",

            "GitHub Copilot",

            "Gemini"

        ]

    },

    technologies: [

        "Angular",

        "TypeScript",

        "JavaScript",

        "HTML",

        "CSS",

        "SCSS",

        "Tailwind",

        "PrimeNG",

        "Angular Material",

        "Bootstrap",

        "RxJS",

        "Signals",

        "Node.js",

        "Nx",

        "Docker",

        "Git",

        "GitHub",

        "GitLab",

        "Azure DevOps",

        "Jira",

        "Confluence",

        "Postman",

        "Figma",

        "REST API",

        "PWA",

        "SSR",

        "CI/CD",

        "Jest",

        "Webpack",

        "Vite"

    ],

    aiExperience: [

        {

            tool: "GitHub Copilot",

            years: 4

        },

        {

            tool: "Gemini",

            years: 2

        },

        {

            tool: "Claude Code",

            years: 1

        },

        {

            tool: "Cursor",

            years: 1

        },

        {

            tool: "Codex",

            years: 1

        }

    ],

    cv: {

        general: "assets/pdf/Anatoliy_Ganzin_General.pdf",

        frontend: "assets/pdf/Anatoliy_Ganzin_Frontend.pdf",

        teamlead: "assets/pdf/Anatoliy_Ganzin_TeamLead.pdf",

        product: "assets/pdf/Anatoliy_Ganzin_Product.pdf"

    },

    seo: {

        title:
            "Anatoliy Ganzin | Senior Frontend Engineer | Team Lead",

        description:
            "Senior Frontend Engineer with 10+ years of experience building enterprise Angular applications, leading teams and delivering scalable SaaS products.",

        keywords: [

            "Angular",

            "Frontend Engineer",

            "TypeScript",

            "JavaScript",

            "Team Lead",

            "Product Management",

            "Senior Software Engineer",

            "Remote",

            "Ukraine",

            "Angular Developer",

            "Frontend",

            "Tailwind",

            "SSR",

            "Enterprise"

        ]

    }

};

/* ===========================================================
   Freeze
   =========================================================== */

Object.freeze(Portfolio);