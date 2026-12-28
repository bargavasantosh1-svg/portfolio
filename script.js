
/* =========================================
   PORTFOLIO - CONTENT CONFIGURATION
========================================= */

const githubBase = "https://github.com/bargavasantosh1-svg/";

function certificate(category, title, filename, issuer = "", badge = "") {
    return {
        title,
        issuer: issuer || "Course Certification",
        file: filename
            ? `certificates/${category}/${encodeURIComponent(filename)}`
            : "",
        badge
    };
}

const portfolioData = {

    /* =====================================
       SOFTWARE & AI
    ===================================== */

    software: {
        role: "Software & AI Developer",

        description:
            "Building intelligent software, AI-powered applications and meaningful digital experiences.",

        sceneLabel: "01 / SOFTWARE & AI",

        aboutTitle: "Building intelligent solutions.",

        aboutDescription:
            "I'm a final-year B.Tech student specializing in Artificial Intelligence and Data Science at Vignan Institute of Technology and Science. I have hands-on experience in Python, machine learning, artificial intelligence and software development. My projects include intelligent agricultural systems, privacy-focused academic AI assistants and personal desktop AI applications. Currently, I'm working as an AI Product Evaluator Intern at Oxyzen AI, evaluating AI-generated responses for accuracy, relevance and reliability. I'm passionate about building practical, user-focused applications and continuously improving my technical expertise.",

        projectDescription:
            "A collection of software applications, intelligent systems and AI-powered solutions built through hands-on development.",

        projectCategory: "SOFTWARE & AI PROJECTS",

        certificateDescription:
            "Certifications in artificial intelligence, programming, data science and software development.",

        resumeTitle: "Software & AI",

        resume: "resumes/software/Kandregula_Bargava_Resume.pdf",

        resumeView: "",

        projects: [
            {
                title: "SOUL AI",
                description:
                    "A personal desktop AI assistant designed to simplify everyday digital tasks. Features include conversational AI, voice interaction, Gmail integration, intelligent reminders, notes and real-time system monitoring through a dedicated desktop dashboard.",
                tags: [
                    "Python",
                    "FastAPI",
                    "Electron",
                    "SQLite",
                    "LLMs",
                    "Voice AI",
                    "REST APIs"
                ],
                symbol: "AI",
                status: "Active Development",
                link: githubBase + "Soul-AI"
            },
            {
                title: "CampusMindAI",
                description:
                    "A privacy-focused academic AI assistant that answers questions from university curriculum PDFs with page-level citations. Uses local language model inference and retrieval-augmented generation. Achieved 92% reviewed accuracy across 25 development test questions.",
                tags: [
                    "Python",
                    "FastAPI",
                    "RAG",
                    "Ollama",
                    "Qwen 2.5",
                    "TF-IDF"
                ],
                symbol: "CM",
                status: "Completed Prototype",
                link: githubBase + "CampusMindAI"
            },
            {
                title: "AI Farm Management Platform",
                description:
                    "An AI-powered agricultural management platform designed to help farmers make informed decisions. Includes crop yield prediction with 98.01% R\u00B2 on 19,689 records and a soil health classifier achieving 99% test accuracy on synthetic data. Additional agricultural advisory modules are under development.",
                tags: [
                    "Python",
                    "Machine Learning",
                    "Deep Learning",
                    "Random Forest",
                    "FastAPI",
                    "React.js",
                    "SQLite"
                ],
                symbol: "ML",
                status: "Under Development",
                link: githubBase + "AI-Farm-Management-Platform"
            },
            {
                title: "CareerPilot AI",
                description:
                    "An intelligent recruitment management platform connecting candidates, HR professionals and startups. Designed with dedicated dashboards for job postings, applications, interview management and recruitment analytics. AI-based vacancy prediction is planned as part of its development.",
                tags: [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Node.js",
                    "Express.js",
                    "MongoDB"
                ],
                symbol: "CP",
                status: "Under Development",
                link: githubBase + "AI-Vacancy-Prediction-System"
            },
            {
                title: "PhishGuard AI",
                description:
                    "An AI-based cybersecurity project focused on identifying potentially suspicious emails and phishing attempts to improve digital safety and awareness.",
                tags: [
                    "Artificial Intelligence",
                    "Cybersecurity",
                    "Phishing Detection"
                ],
                symbol: "PG",
                status: "Personal Project",
                link: ""
            }
        ],

        skills: [
            {
                title: "Programming",
                items: [
                    "Python",
                    "SQL",
                    "Java",
                    "C",
                    "JavaScript",
                    "Data Structures",
                    "Algorithms",
                    "OOP",
                    "Problem Solving"
                ]
            },
            {
                title: "Data Science & Machine Learning",
                items: [
                    "Machine Learning",
                    "Deep Learning",
                    "Random Forest",
                    "Predictive Modeling",
                    "Dataset Analysis",
                    "Model Evaluation",
                    "Accuracy",
                    "F1 Score",
                    "MAE",
                    "RMSE",
                    "R\u00B2"
                ]
            },
            {
                title: "LLMs & Artificial Intelligence",
                items: [
                    "Gemini API",
                    "AI Assistants",
                    "AI Output Evaluation",
                    "Conversation Memory",
                    "Image-based Disease Detection",
                    "RAG",
                    "Ollama",
                    "Local AI Inference"
                ]
            },
            {
                title: "Web Development & APIs",
                items: [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "React.js",
                    "FastAPI",
                    "REST APIs",
                    "Node.js",
                    "Express.js"
                ]
            },
            {
                title: "Data & Databases",
                items: [
                    "SQL",
                    "SQLite",
                    "MongoDB",
                    "Dashboards",
                    "Pydantic",
                    "Data Validation"
                ]
            },
            {
                title: "Development Tools",
                items: [
                    "Git",
                    "GitHub",
                    "VS Code",
                    "Documentation"
                ]
            },
            {
                title: "Professional Skills",
                items: [
                    "Analytical Thinking",
                    "Communication",
                    "Problem Solving",
                    "Attention to Detail",
                    "Quick Learner"
                ]
            }
        ],

        certificates: [

            certificate(
                "software",
                "Foundations of Agentic AI in GitHub",
                "",
                "GitHub",
                "https://learn.microsoft.com/en-in/users/kandregulabargava-2020/achievements/2s4gelev?ref=https%3A%2F%2Fwww.credly.com%2F"
            ),

            certificate(
                "software",
                "Plan and Prepare to Develop AI Solutions on Azure",
                "",
                "Microsoft Learn",
                "https://learn.microsoft.com/en-in/users/kandregulabargava-2020/achievements/7je5kvwz?ref=https%3A%2F%2Fwww.credly.com%2F"
            ),

            certificate(
                "software",
                "Explore Microsoft Copilot Studio and Agent Harnesses",
                "",
                "Microsoft Learn",
                "https://learn.microsoft.com/api/achievements/share/en-in/KandregulaBargava-2020/PCT3SC94?sharingId=143103777331A595"
            ),

            certificate(
                "software",
                "Building with the Claude API",
                "",
                "Claude Academy",
                "https://academy.claude.com/verify/2fd2bce21a7c91b402d49d58a7575a0d"
            ),

            certificate(
                "software",
                "Building AI-Powered Search with MongoDB Vector Search",
                "",
                "MongoDB",
                "https://www.credly.com/badges/c8c88620-1ac6-46dc-9c3f-fe27841f5ce3/public_url"
            ),

            certificate(
                "software",
                "Ethical AI",
                "Ethical AI.pdf"
            ),

            certificate(
                "software",
                "Introduction to Artificial Intelligence",
                "Introduction to Arti cial Intelligence.pdf"
            ),

            certificate(
                "software",
                "Introduction to OpenAI GPT Models",
                "Introduction to OpenAI GPT Models.pdf"
            ),

            certificate(
                "software",
                "Explore Machine Learning Using Python",
                "Explore Machine Learning using Python.pdf"
            ),

            certificate(
                "software",
                "Introduction to Deep Learning",
                "Introduction to Deep Learning infosys.pdf",
                "Infosys Springboard"
            ),

            certificate(
                "software",
                "Introduction to Natural Language Processing",
                "Introduction to Natural Language Processing infosys.pdf",
                "Infosys Springboard"
            ),

            certificate(
                "software",
                "Introduction to Data Science",
                "Introduction to Data Science infosys.pdf",
                "Infosys Springboard"
            ),

            certificate(
                "software",
                "Exploratory Data Analysis",
                "Exploratory Data Analysis.pdf"
            ),

            certificate(
                "software",
                "Python for Data Science",
                "Python for Data Science.pdf"
            ),

            certificate(
                "software",
                "Python for Data Science",
                "",
                "Digital Credential",
                "https://www.credly.com/badges/2914a2ef-15ce-4a6c-8eaa-395ae99c4418/public_url"
            ),

            certificate(
                "software",
                "Python for Data Science",
                "python for data science (GREAT LERARNING).pdf",
                "Great Learning"
            ),

            certificate(
                "software",
                "Python Fundamentals for Beginners",
                "python fundamentals for beginners (GREAT LERARNING).pdf",
                "Great Learning"
            ),

            certificate(
                "software",
                "Data Visualisation Using Python",
                "Data Visualisation using Python.pdf"
            ),

            certificate(
                "software",
                "Data Visualization Using Python",
                "data visualization using python (GREAT LERARNING).pdf",
                "Great Learning"
            ),

            certificate(
                "software",
                "Java Essentials",
                "Java Essentials.pdf"
            ),

            certificate(
                "software",
                "Java for Beginners",
                "Java for Beginners infosys.pdf",
                "Infosys Springboard"
            ),

            certificate(
                "software",
                "Java Programming",
                "java programming (GREAT LERARNING).pdf",
                "Great Learning"
            ),

            certificate(
                "software",
                "C for Beginners",
                "C for beginners.pdf"
            ),

            certificate(
                "software",
                "C for Beginners",
                "c for beginners (GREAT LERARNING).pdf",
                "Great Learning"
            )
        ]
    },

    /* =====================================
       GAMING
    ===================================== */

    gaming: {

        role: "Unity Game Developer & Aspiring Game QA Engineer",

        description:
            "Creating interactive experiences through gameplay programming, creative mechanics and a passion for video games.",

        sceneLabel: "02 / GAME DEVELOPMENT",

        aboutTitle:
            "Turning imagination into interactive experiences.",

        aboutDescription:
            "I'm a passionate Unity Game Developer and aspiring Game Quality Assurance Engineer currently pursuing a B.Tech in Artificial Intelligence and Data Science. I enjoy developing 2D and 3D games using Unity and C#, implementing gameplay mechanics, collision systems, user interfaces and interactive environments. I'm equally interested in game testing, identifying bugs and improving the overall player experience. Currently, I'm expanding my knowledge of Unreal Engine, software testing methodologies and modern game development tools. My goal is to contribute to the gaming industry by building engaging, reliable and memorable interactive experiences.",

        projectDescription:
            "A collection of interactive games, gameplay systems and personal game development projects.",

        projectCategory: "GAME DEVELOPMENT PROJECTS",

        certificateDescription:
            "Certifications in game development, software testing and quality assurance.",

        resumeTitle: "Game Development",

        resume: "resumes/gamedev/Kandregula_Bargava_Resume_Game.pdf",

        resumeView: "",

        projects: [
            {
                title: "Bird Escape",
                description:
                    "A 2D endless arcade game developed using Unity and C#. Features obstacle avoidance, player movement, collision detection, score tracking, persistent high scores, a main menu and game-over mechanics.",
                tags: [
                    "Unity",
                    "C#",
                    "2D Game Development",
                    "Game Physics",
                    "PlayerPrefs",
                    "Visual Studio"
                ],
                symbol: "2D",
                status: "Completed",
                link: githubBase + "Bird-Escape"
            },
            {
                title: "The Endless Path \u2014 Forest Railway",
                description:
                    "A 3D endless railway runner being developed in Unity. Features lane-based player movement, dynamic environment spawning, distance tracking and gameplay progression. Additional gameplay mechanics and environment improvements are under development.",
                tags: [
                    "Unity",
                    "C#",
                    "3D Game Development",
                    "Gameplay Programming",
                    "Procedural Spawning"
                ],
                symbol: "3D",
                status: "Under Development",
                link: ""
            }
        ],

        skills: [
            {
                title: "Programming",
                items: [
                    "C#",
                    "Python",
                    "Java",
                    "C",
                    "Object-Oriented Programming"
                ]
            },
            {
                title: "Game Development",
                items: [
                    "Unity Hub",
                    "Unity Engine Basics",
                    "2D Game Development",
                    "3D Game Development",
                    "Gameplay Programming",
                    "Gameplay Analysis",
                    "Game Physics",
                    "Collision Detection",
                    "Animation Basics"
                ]
            },
            {
                title: "Game Testing & QA",
                items: [
                    "Manual Testing",
                    "Automation Testing",
                    "SDLC",
                    "STLC",
                    "Smoke Testing",
                    "Bug Reporting",
                    "Regression Testing",
                    "Functional Testing",
                    "Exploratory Testing",
                    "Test Case Design"
                ]
            },
            {
                title: "Development Tools",
                items: [
                    "Git",
                    "GitHub",
                    "VS Code",
                    "Visual Studio",
                    "Unity Hub",
                    "Unreal Engine (Basics)"
                ]
            },
            {
                title: "Currently Learning",
                items: [
                    "Jira",
                    "API Testing",
                    "Playwright"
                ]
            },
            {
                title: "Areas of Interest",
                items: [
                    "Game Development",
                    "Game Testing",
                    "Quality Assurance",
                    "Manual Testing",
                    "Bug Reporting",
                    "Game Mechanics",
                    "Level Design",
                    "Game Storytelling",
                    "Player Experience"
                ]
            },
            {
                title: "Professional Skills",
                items: [
                    "Problem Solving",
                    "Attention to Detail",
                    "Communication",
                    "Team Collaboration",
                    "Adaptability",
                    "Continuous Learning"
                ]
            }
        ],

        certificates: [

            certificate(
                "gamedev",
                "2D Game Programming in Unity",
                "2D Game Programming in Unity.pdf",
                "Infosys Springboard"
            ),

            certificate(
                "gamedev",
                "Android Game Development for Beginners",
                "Android Game Development for Beginners.pdf"
            ),

            certificate(
                "gamedev",
                "Introduction to Software Testing",
                "Introduction to Software Testing.pdf",
                "Simplilearn"
            ),

            certificate(
                "gamedev",
                "Free Automation \u2014 Testing for Beginners",
                "Free Automation - Testing for Beginners.pdf",
                "Simplilearn"
            ),

            certificate(
                "gamedev",
                "Software Testing Methodologies",
                "Software Testing Methodologies.pdf"
            )
        ]
    }
};

/* =========================================
   CONTACT INFORMATION
========================================= */

const contactLinks = {
    email: "bargavasantosh1@gmail.com",
    linkedin: "https://www.linkedin.com/in/kandregula-bargava",
    github: "https://github.com/bargavasantosh1-svg"
};

/* =========================================
   CORE SETTINGS
========================================= */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const hasGSAP = typeof window.gsap !== "undefined";

const hasScrollTrigger =
    typeof window.ScrollTrigger !== "undefined";

let currentMode = "software";
let revealAnimations = [];
let lenis = null;
let sceneController = null;
let switching = false;

const $ = selector => document.querySelector(selector);

const $$ = selector => document.querySelectorAll(selector);

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function escapeHTML(value) {
    return String(value).replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );
}

function safeLink(value) {

    if (!value) return "";

    try {

        const url = new URL(value, document.baseURI);

        if (
            url.protocol === "https:" ||
            url.protocol === "http:" ||
            url.protocol === "mailto:"
        ) {
            return escapeHTML(url.href);
        }

    } catch (error) {
        return "";
    }

    return "";
}

/* =========================================
   PROJECT COVER IMAGES
========================================= */

const projectCovers = {
    "SOUL AI":
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&q=85&fit=crop",

    "CampusMindAI":
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85&fit=crop",

    "AI Farm Management Platform":
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&q=85&fit=crop",

    "CareerPilot AI":
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85&fit=crop",

    "PhishGuard AI":
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&q=85&fit=crop",

    "Bird Escape":
        "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1000&q=85&fit=crop",

    "The Endless Path \u2014 Forest Railway":
        "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1000&q=85&fit=crop"
};

function initProjectCoverStyles() {

    if (document.getElementById("projectCoverStyles")) {
        return;
    }

    const coverStyles = document.createElement("style");

    coverStyles.id = "projectCoverStyles";

    coverStyles.textContent = `
        .project-cover {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform .8s cubic-bezier(.22,1,.36,1);
            cursor: zoom-in;
        }

        .project-card:hover .project-cover {
            transform: scale(1.07);
        }

        .project-visual.has-cover::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                180deg,
                rgba(0,0,0,.5),
                transparent 35%,
                transparent 65%,
                rgba(0,0,0,.5)
            );
            pointer-events: none;
        }

        .project-visual.has-cover .project-object {
            display: none;
        }

        .project-visual .project-number,
        .project-visual .project-status {
            z-index: 3;
            color: white;
        }

        .project-visual .project-number {
            background: rgba(0,0,0,.45);
            padding: 5px 10px;
            border-radius: 6px;
        }

        @media (prefers-reduced-motion: reduce) {
            .project-cover {
                transition: none;
            }

            .project-card:hover .project-cover {
                transform: none;
            }
        }
    `;

    document.head.appendChild(coverStyles);
}

function updateProjectCovers() {

    document.querySelectorAll(".project-card").forEach(card => {

        const title = card.querySelector(".project-content h3");

        const visual = card.querySelector(".project-visual");

        if (!title || !visual) return;

        if (visual.querySelector(".project-cover")) return;

        const url = projectCovers[title.textContent.trim()];

        if (!url) return;

        const image = document.createElement("img");

        image.className = "project-cover";

        image.alt = title.textContent.trim() + " illustrative cover";

        image.loading = "lazy";

        image.decoding = "async";

        image.addEventListener("load", () => {
            visual.classList.add("has-cover");
        });

        image.addEventListener("error", () => {
            image.remove();
            visual.classList.remove("has-cover");
        });

        image.addEventListener("click", () => {
            window.open(
                url,
                "_blank",
                "noopener,noreferrer"
            );
        });

        image.src = url;

        visual.prepend(image);
    });
}

/* =========================================
   PROJECTS
========================================= */

function renderProjects(projects) {

    const grid = $("#projectsGrid");

    if (!grid) return;

    grid.innerHTML = projects.map((project, index) => {

        const link = safeLink(project.link);

        return `
            <article class="project-card reveal">

                <div class="project-visual">

                    <span class="project-number">
                        PROJECT ${String(index + 1).padStart(2, "0")}
                    </span>

                    <div class="project-object">
                        ${escapeHTML(project.symbol)}
                    </div>

                    <span class="project-status">
                        ${escapeHTML(project.status)}
                    </span>

                </div>

                <div class="project-content">

                    <h3>
                        ${escapeHTML(project.title)}
                    </h3>

                    <p>
                        ${escapeHTML(project.description)}
                    </p>

                    <div class="tags">

                        ${project.tags.map(tag => `
                            <span class="tag">
                                ${escapeHTML(tag)}
                            </span>
                        `).join("")}

                    </div>

                    ${link ? `

                        <a class="project-link"
                           href="${link}"
                           target="_blank"
                           rel="noopener noreferrer">

                            View on GitHub \u2197

                        </a>

                    ` : `

                        <span class="project-unavailable">
                            Repository link not available
                        </span>

                    `}

                </div>

            </article>
        `;

    }).join("");

    setText(
        "projectCount",
        `${String(projects.length).padStart(2, "0")} / PROJECTS`
    );

    updateProjectCovers();
}

/* =========================================
   SKILLS
========================================= */

function renderSkills(skills) {

    const grid = $("#skillsGrid");

    if (!grid) return;

    grid.innerHTML = skills.map((skill, index) => `

        <article class="panel skill-card reveal">

            <span class="skill-index">
                / ${String(index + 1).padStart(2, "0")}
            </span>

            <h3>
                ${escapeHTML(skill.title)}
            </h3>

            <div class="tags">

                ${skill.items.map(item => `

                    <span class="tag">
                        ${escapeHTML(item)}
                    </span>

                `).join("")}

            </div>

        </article>

    `).join("");
}

/* =========================================
   CERTIFICATES & BADGES
========================================= */

function renderCertificates(certificates) {

    const grid = $("#certificatesGrid");

    if (!grid) return;

    grid.innerHTML = certificates.map(item => {

        const file = safeLink(item.file);

        const badge = safeLink(item.badge);

        return `

            <article class="panel certificate-card reveal">

                <div class="certificate-icon">
                    \u2727
                </div>

                <h3>
                    ${escapeHTML(item.title)}
                </h3>

                <p>
                    ${escapeHTML(item.issuer)}
                </p>

                ${file || badge ? `

                    <div class="certificate-actions">

                        ${badge ? `

                            <a class="certificate-link badge-link"
                               href="${badge}"
                               target="_blank"
                               rel="noopener noreferrer">

                                View badge \u2197

                            </a>

                        ` : ""}

                        ${file ? `

                            <a class="certificate-link"
                               href="${file}"
                               target="_blank"
                               rel="noopener noreferrer">

                                ${badge
                                    ? "View PDF \u2197"
                                    : "View certificate \u2197"}

                            </a>

                        ` : ""}

                    </div>

                ` : `

                    <span class="muted">
                        PDF coming soon
                    </span>

                `}

            </article>

        `;

    }).join("");
}

/* =========================================
   RESUME
========================================= */

function renderResume(data) {

    const title = $("#resumeTitle");

    const actions = $("#resumeActions");

    const resumeArt = $("#resumeArtLink");

    if (title) {

        title.innerHTML =
            `${escapeHTML(data.resumeTitle)} <span>Resume.</span>`;
    }

    const file = safeLink(data.resume);

    const viewFile = safeLink(
        data.resumeView || data.resume
    );

    if (resumeArt) {

        const destination = data.resumeView || data.resume;

        if (viewFile) {

            resumeArt.href = new URL(
                destination,
                document.baseURI
            ).href;

            resumeArt.removeAttribute("aria-disabled");

        } else {

            resumeArt.removeAttribute("href");

            resumeArt.setAttribute(
                "aria-disabled",
                "true"
            );
        }
    }

    if (!actions) return;

    if (!viewFile) {

        actions.innerHTML = `

            <button class="btn btn-primary" disabled>
                Resume coming soon
            </button>

        `;

        return;
    }

    actions.innerHTML = `

        <a class="btn btn-primary"
           href="${viewFile}"
           target="_blank"
           rel="noopener noreferrer">

            View resume \u2197

        </a>

        ${file ? `

            <a class="btn btn-secondary"
               href="${file}"
               download>

                Download PDF \u2193

            </a>

        ` : ""}

    `;
}

/* =========================================
   CONTACT LINKS
========================================= */

function renderContacts() {

    const container = $("#socialLinks");

    if (!container) return;

    const links = [
        {
            title: "Email",
            url: contactLinks.email
                ? `mailto:${contactLinks.email}`
                : ""
        },
        {
            title: "LinkedIn",
            url: contactLinks.linkedin
        },
        {
            title: "GitHub",
            url: contactLinks.github
        }
    ];

    container.innerHTML = links.map(item => {

        const url = safeLink(item.url);

        if (!url) return "";

        return `

            <a href="${url}"
               ${item.title !== "Email"
                   ? 'target="_blank" rel="noopener noreferrer"'
                   : ""}>

                ${escapeHTML(item.title)} \u2197

            </a>

        `;

    }).join("");
}

/* =========================================
   PORTFOLIO MODE
========================================= */

function applyMode(mode) {

    if (!portfolioData[mode]) return;

    currentMode = mode;

    const data = portfolioData[mode];

    document.documentElement.dataset.mode = mode;

    $$(".mode-btn").forEach(button => {

        const active = button.dataset.mode === mode;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );
    });

    setText("heroRole", data.role);

    setText("heroDescription", data.description);

    setText("sceneLabel", data.sceneLabel);

    setText("aboutTitle", data.aboutTitle);

    setText("aboutDescription", data.aboutDescription);

    setText(
        "projectDescription",
        data.projectDescription
    );

    setText(
        "projectCategory",
        data.projectCategory
    );

    setText(
        "certificateDescription",
        data.certificateDescription
    );

    renderProjects(data.projects);

    renderSkills(data.skills);

    renderCertificates(data.certificates);

    renderResume(data);

    if (sceneController) {
        sceneController.setMode(mode);
    }

    initRevealAnimations();

    if (lenis && typeof lenis.resize === "function") {
        lenis.resize();
    }

    updateScroll();
}

/* =========================================
   MODE SWITCH ANIMATION
========================================= */

function switchMode(mode) {

    if (
        mode === currentMode ||
        switching ||
        !portfolioData[mode]
    ) {
        return;
    }

    if (!hasGSAP || reducedMotion) {

        applyMode(mode);

        return;
    }

    switching = true;

    const targets = [
        "#heroRole",
        "#heroDescription",
        "#sceneLabel"
    ];

    window.gsap.to(targets, {

        opacity: 0,
        y: -6,
        duration: .18,
        ease: "power2.in",

        onComplete: () => {

            applyMode(mode);

            window.gsap.fromTo(
                targets,
                {
                    opacity: 0,
                    y: 8
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: .45,
                    ease: "power2.out",

                    onComplete: () => {
                        switching = false;
                    }
                }
            );
        }
    });
}

function initModeButtons() {

    $$(".mode-btn").forEach(button => {

        button.addEventListener("click", () => {

            switchMode(button.dataset.mode);
        });
    });
}

/* =========================================
   SMOOTH SCROLL
========================================= */

function initSmoothScroll() {

    if (
        reducedMotion ||
        typeof window.Lenis === "undefined"
    ) {
        return;
    }

    try {

        lenis = new window.Lenis({

            duration: 1.1,

            easing: t =>
                Math.min(
                    1,
                    1.001 - Math.pow(2, -10 * t)
                ),

            smoothWheel: true,

            syncTouch: false

        });

        lenis.on("scroll", () => {

            updateScroll();

            if (hasScrollTrigger) {
                window.ScrollTrigger.update();
            }
        });

        if (hasGSAP) {

            window.gsap.ticker.add(time => {
                lenis.raf(time * 1000);
            });

            window.gsap.ticker.lagSmoothing(0);

        } else {

            function raf(time) {

                lenis.raf(time);

                requestAnimationFrame(raf);
            }

            requestAnimationFrame(raf);
        }

    } catch (error) {

        console.warn(
            "Smooth scrolling could not be initialized:",
            error
        );

        lenis = null;
    }
}

/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

function initRevealAnimations() {

    revealAnimations.forEach(animation => {

        if (animation.scrollTrigger) {
            animation.scrollTrigger.kill();
        }

        animation.kill();
    });

    revealAnimations = [];

    const elements = Array.from($$(".reveal"));

    if (
        reducedMotion ||
        !hasGSAP ||
        !hasScrollTrigger
    ) {

        elements.forEach(element => {

            element.style.opacity = "1";

            element.style.transform = "";
        });

        return;
    }

    elements.forEach(element => {

        window.gsap.set(element, {
            opacity: 1,
            y: 0
        });

        const bounds = element.getBoundingClientRect();

        if (bounds.top < window.innerHeight * .94) {
            return;
        }

        const animation = window.gsap.fromTo(

            element,

            {
                opacity: 0,
                y: 32
            },

            {
                opacity: 1,
                y: 0,
                duration: .85,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: element,
                    start: "top 94%",
                    once: true
                }
            }
        );

        revealAnimations.push(animation);
    });

    window.ScrollTrigger.refresh();
}

/* =========================================
   THREE.JS INTERACTIVE HERO SCENE

   SOFTWARE: AI PROCESSOR
   GAMING: 3D GAME CONTROLLER
========================================= */

function initThreeScene() {

    const container = $("#heroScene");

    if (!container) return null;

    if (
        reducedMotion ||
        typeof window.THREE === "undefined"
    ) {

        container.classList.add("fallback");

        return null;
    }

    const THREE = window.THREE;

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({

            alpha: true,

            antialias: true,

            powerPreference: "low-power"

        });

    } catch (error) {

        container.classList.add("fallback");

        return null;
    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        40,
        1,
        .1,
        100
    );

    camera.position.set(0, 0, 8.5);

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5)
    );

    renderer.setClearColor(0x000000, 0);

    renderer.outputEncoding = THREE.sRGBEncoding;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.25;

    const canvas = renderer.domElement;

    canvas.style.width = "100%";

    canvas.style.height = "100%";

    canvas.style.display = "block";

    container.appendChild(canvas);

    container.classList.remove("fallback");

    /* =====================================
       MATERIALS
    ===================================== */

    function createMaterial(
        color,
        metalness = .4,
        roughness = .35,
        emissive = 0x000000,
        emissiveIntensity = 0
    ) {

        return new THREE.MeshStandardMaterial({

            color,

            metalness,

            roughness,

            emissive,

            emissiveIntensity

        });
    }

    const chipBodyMaterial = createMaterial(
        0x242333, .7, .3
    );

    const chipTopMaterial = createMaterial(
        0x51466f, .65, .25
    );

    const purpleGlowMaterial = createMaterial(
        0xb6a5ff, .3, .25, 0x9275ff, 1.8
    );

    const silverMaterial = createMaterial(
        0xb7b5cf, .85, .25
    );

    const controllerMaterial = createMaterial(
        0x242424, .35, .32
    );

    const controllerPanelMaterial = createMaterial(
        0x353535, .4, .3
    );

    const buttonMaterial = createMaterial(
        0x111111, .15, .5
    );

    const orangeGlowMaterial = createMaterial(
        0xffad60, .25, .3, 0xff7b20, 1.6
    );

    /* =====================================
       GEOMETRY HELPERS
    ===================================== */

    function addBox(
        parent,
        width,
        height,
        depth,
        material,
        x = 0,
        y = 0,
        z = 0
    ) {

        const mesh = new THREE.Mesh(

            new THREE.BoxGeometry(
                width,
                height,
                depth
            ),

            material
        );

        mesh.position.set(x, y, z);

        parent.add(mesh);

        return mesh;
    }

    function roundedBox(
        width,
        height,
        depth,
        radius,
        material
    ) {

        radius = Math.min(
            radius,
            width / 2,
            height / 2
        );

        const shape = new THREE.Shape();

        const x = -width / 2;

        const y = -height / 2;

        shape.moveTo(
            x + radius,
            y
        );

        shape.lineTo(
            x + width - radius,
            y
        );

        shape.quadraticCurveTo(
            x + width,
            y,
            x + width,
            y + radius
        );

        shape.lineTo(
            x + width,
            y + height - radius
        );

        shape.quadraticCurveTo(
            x + width,
            y + height,
            x + width - radius,
            y + height
        );

        shape.lineTo(
            x + radius,
            y + height
        );

        shape.quadraticCurveTo(
            x,
            y + height,
            x,
            y + height - radius
        );

        shape.lineTo(
            x,
            y + radius
        );

        shape.quadraticCurveTo(
            x,
            y,
            x + radius,
            y
        );

        shape.closePath();

        const bevel = Math.min(
            .035,
            width / 5,
            height / 5,
            depth / 2
        );

        const geometry = new THREE.ExtrudeGeometry(

            shape,

            {
                depth,

                bevelEnabled: true,

                bevelThickness: bevel,

                bevelSize: bevel,

                bevelSegments: 3,

                curveSegments: 12,

                steps: 1
            }
        );

        geometry.translate(
            0,
            0,
            -depth / 2
        );

        return new THREE.Mesh(
            geometry,
            material
        );
    }

    function addRoundedBox(
        parent,
        width,
        height,
        depth,
        radius,
        material,
        x = 0,
        y = 0,
        z = 0
    ) {

        const mesh = roundedBox(
            width,
            height,
            depth,
            radius,
            material
        );

        mesh.position.set(x, y, z);

        parent.add(mesh);

        return mesh;
    }

    function addCylinder(
        parent,
        radius,
        depth,
        material,
        x,
        y,
        z
    ) {

        const mesh = new THREE.Mesh(

            new THREE.CylinderGeometry(
                radius,
                radius,
                depth,
                32
            ),

            material
        );

        mesh.rotation.x = Math.PI / 2;

        mesh.position.set(x, y, z);

        parent.add(mesh);

        return mesh;
    }

    function addRing(
        parent,
        radius,
        thickness,
        material,
        x,
        y,
        z
    ) {

        const mesh = new THREE.Mesh(

            new THREE.TorusGeometry(
                radius,
                thickness,
                10,
                48
            ),

            material
        );

        mesh.position.set(x, y, z);

        parent.add(mesh);

        return mesh;
    }

    function addSphere(
        parent,
        radius,
        material,
        x,
        y,
        z
    ) {

        const mesh = new THREE.Mesh(

            new THREE.SphereGeometry(
                radius,
                16,
                12
            ),

            material
        );

        mesh.position.set(x, y, z);

        parent.add(mesh);

        return mesh;
    }

    function addTrace(
        parent,
        points,
        color
    ) {

        const geometry =
            new THREE.BufferGeometry().setFromPoints(

                points.map(point =>
                    new THREE.Vector3(...point)
                )
            );

        const material =
            new THREE.LineBasicMaterial({

                color,

                transparent: true,

                opacity: .85

            });

        const line = new THREE.Line(
            geometry,
            material
        );

        parent.add(line);

        return line;
    }

    /* =====================================
       GENERATED TEXT TEXTURES
    ===================================== */

    function createText(
        text,
        color,
        width,
        height
    ) {

        const textureCanvas =
            document.createElement("canvas");

        textureCanvas.width = 512;

        textureCanvas.height = 256;

        const ctx = textureCanvas.getContext("2d");

        if (!ctx) {

            return new THREE.Mesh(

                new THREE.PlaneGeometry(width, height),

                new THREE.MeshBasicMaterial({
                    visible: false
                })
            );
        }

        ctx.clearRect(
            0,
            0,
            512,
            256
        );

        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        ctx.font = "bold 125px Arial, sans-serif";

        ctx.fillStyle = color;

        ctx.shadowColor = color;

        ctx.shadowBlur = 18;

        ctx.fillText(
            text,
            256,
            128,
            480
        );

        const texture =
            new THREE.CanvasTexture(textureCanvas);

        texture.encoding = THREE.sRGBEncoding;

        const material =
            new THREE.MeshBasicMaterial({

                map: texture,

                transparent: true,

                depthWrite: false

            });

        return new THREE.Mesh(

            new THREE.PlaneGeometry(
                width,
                height
            ),

            material
        );
    }

    /* =====================================
       AI PROCESSOR MODEL
    ===================================== */

    function createAIProcessor() {

        const processor = new THREE.Group();

        /* Main processor substrate */

        addRoundedBox(
            processor,
            2.65, 2.65, .23,
            .15,
            chipBodyMaterial
        );

        /* Illuminated border */

        addRoundedBox(
            processor,
            2.42, 2.42, .055,
            .12,
            purpleGlowMaterial,
            0, 0, .145
        );

        /* Upper circuit board */

        addRoundedBox(
            processor,
            2.32, 2.32, .12,
            .1,
            chipBodyMaterial,
            0, 0, .19
        );

        /* Central metallic chip */

        addRoundedBox(
            processor,
            1.45, 1.45, .12,
            .09,
            silverMaterial,
            0, 0, .3
        );

        addRoundedBox(
            processor,
            1.32, 1.32, .1,
            .08,
            purpleGlowMaterial,
            0, 0, .38
        );

        addRoundedBox(
            processor,
            1.22, 1.22, .12,
            .08,
            chipTopMaterial,
            0, 0, .45
        );

        /* AI lettering */

        const label = createText(
            "AI",
            "#ded5ff",
            1.05,
            .62
        );

        label.position.set(
            0,
            .08,
            .56
        );

        processor.add(label);

        /* Central processor accents */

        for (let i = 0; i < 3; i++) {

            addBox(
                processor,
                .52 - i * .1,
                .025,
                .012,
                purpleGlowMaterial,
                0,
                -.25 - i * .09,
                .56
            );
        }

        /* Metallic processor pins */

        for (let i = 0; i < 12; i++) {

            const position = -1.13 + i * .205;

            addBox(
                processor,
                .085, .34, .12,
                silverMaterial,
                position, 1.43, -.015
            );

            addBox(
                processor,
                .085, .34, .12,
                silverMaterial,
                position, -1.43, -.015
            );

            addBox(
                processor,
                .34, .085, .12,
                silverMaterial,
                1.43, position, -.015
            );

            addBox(
                processor,
                .34, .085, .12,
                silverMaterial,
                -1.43, position, -.015
            );
        }

        /* Animated circuit traces */

        const circuitLights = [];

        for (let side = 0; side < 4; side++) {

            const circuits = new THREE.Group();

            circuits.rotation.z =
                side * Math.PI / 2;

            for (let i = 0; i < 6; i++) {

                const x = -.52 + i * .208;

                const endX =
                    x + (i < 3 ? -.15 : .15);

                const points = [
                    [x, .73, .295],
                    [x, .87, .295],
                    [endX, 1.01, .295],
                    [endX, 1.13, .295]
                ];

                addTrace(
                    circuits,
                    points,
                    0xb6a5ff
                );

                addSphere(
                    circuits,
                    .025,
                    purpleGlowMaterial,
                    endX,
                    1.13,
                    .3
                );

                const signal = addSphere(
                    circuits,
                    .025,
                    purpleGlowMaterial,
                    x,
                    .73,
                    .31
                );

                circuitLights.push({

                    mesh: signal,

                    points: points.map(point =>
                        new THREE.Vector3(
                            point[0],
                            point[1],
                            point[2] + .015
                        )
                    ),

                    offset: Math.random()
                });
            }

            processor.add(circuits);
        }

        /* Corner components */

        for (const x of [-.96, .96]) {

            for (const y of [-.96, .96]) {

                addRoundedBox(
                    processor,
                    .19, .19, .07,
                    .025,
                    silverMaterial,
                    x, y, .29
                );

                addSphere(
                    processor,
                    .035,
                    purpleGlowMaterial,
                    x, y, .35
                );
            }
        }

        /* Additional board components */

        for (let side = 0; side < 4; side++) {

            const components = new THREE.Group();

            components.rotation.z =
                side * Math.PI / 2;

            for (let i = 0; i < 4; i++) {

                addBox(
                    components,
                    .08, .12, .055,
                    silverMaterial,
                    -.27 + i * .18,
                    1.22,
                    .28
                );
            }

            processor.add(components);
        }

        /* Rear processor contact plate */

        addRoundedBox(
            processor,
            1.85, 1.85, .07,
            .1,
            silverMaterial,
            0, 0, -.17
        );

        for (let row = 0; row < 7; row++) {

            for (let col = 0; col < 7; col++) {

                addBox(
                    processor,
                    .105, .105, .035,
                    chipTopMaterial,
                    -.72 + col * .24,
                    -.72 + row * .24,
                    -.23
                );
            }
        }

        processor.userData.circuitLights =
            circuitLights;

        processor.scale.setScalar(1.05);

        return processor;
    }

    /* =====================================
       GAMING CONTROLLER MODEL
    ===================================== */

    function createGamingController() {

        const controller = new THREE.Group();

        const shape = new THREE.Shape();

        /* Main controller silhouette */

        shape.moveTo(-1.48, .65);

        shape.bezierCurveTo(
            -1.85, .6,
            -1.98, -.2,
            -2, -.8
        );

        shape.bezierCurveTo(
            -2.05, -1.3,
            -1.65, -1.55,
            -1.3, -1.25
        );

        shape.lineTo(-.7, -.55);

        shape.quadraticCurveTo(
            0, -.35,
            .7, -.55
        );

        shape.lineTo(1.3, -1.25);

        shape.bezierCurveTo(
            1.65, -1.55,
            2.05, -1.3,
            2, -.8
        );

        shape.bezierCurveTo(
            1.98, -.2,
            1.85, .6,
            1.48, .65
        );

        shape.quadraticCurveTo(
            .8, .9,
            0, .8
        );

        shape.quadraticCurveTo(
            -.8, .9,
            -1.48, .65
        );

        shape.closePath();

        const bodyGeometry =
            new THREE.ExtrudeGeometry(

                shape,

                {
                    depth: .43,

                    bevelEnabled: true,

                    bevelThickness: .16,

                    bevelSize: .12,

                    bevelSegments: 6,

                    curveSegments: 24,

                    steps: 1
                }
            );

        bodyGeometry.translate(
            0,
            0,
            -.215
        );

        const body = new THREE.Mesh(
            bodyGeometry,
            controllerMaterial
        );

        controller.add(body);

        /* Orange illuminated outline */

        const outlinePoints =
            shape.getPoints(100);

        const outlineGeometry =
            new THREE.BufferGeometry()
                .setFromPoints(

                    outlinePoints.map(point =>
                        new THREE.Vector3(
                            point.x,
                            point.y,
                            .38
                        )
                    )
                );

        const outline = new THREE.LineLoop(

            outlineGeometry,

            new THREE.LineBasicMaterial({

                color: 0xffa657,

                transparent: true,

                opacity: .95

            })
        );

        controller.add(outline);

        /* Central controller panel */

        addRoundedBox(
            controller,
            .88, .48, .07,
            .09,
            controllerPanelMaterial,
            0, .38, .37
        );

        /* Central illuminated indicator */

        addRoundedBox(
            controller,
            .54, .045, .035,
            .02,
            orangeGlowMaterial,
            0, .7, .4
        );

        /* D-pad base */

        addCylinder(
            controller,
            .35, .055,
            buttonMaterial,
            -1.17, .25, .38
        );

        addRing(
            controller,
            .35, .018,
            orangeGlowMaterial,
            -1.17, .25, .42
        );

        /* Directional pad */

        addRoundedBox(
            controller,
            .55, .18, .11,
            .035,
            controllerPanelMaterial,
            -1.17, .25, .45
        );

        addRoundedBox(
            controller,
            .18, .55, .11,
            .035,
            controllerPanelMaterial,
            -1.17, .25, .45
        );

        /* Action buttons */

        const actionButtons = [

            {
                label: "Y",
                x: 1.17,
                y: .52
            },

            {
                label: "B",
                x: 1.44,
                y: .25
            },

            {
                label: "A",
                x: 1.17,
                y: -.02
            },

            {
                label: "X",
                x: .9,
                y: .25
            }
        ];

        actionButtons.forEach(button => {

            addCylinder(
                controller,
                .125, .12,
                buttonMaterial,
                button.x,
                button.y,
                .43
            );

            addRing(
                controller,
                .112, .013,
                orangeGlowMaterial,
                button.x,
                button.y,
                .5
            );

            const label = createText(
                button.label,
                "#ffbd83",
                .19,
                .16
            );

            label.position.set(
                button.x,
                button.y,
                .515
            );

            controller.add(label);
        });

        /* Dual analog sticks */

        for (const x of [-.58, .58]) {

            addCylinder(
                controller,
                .28, .08,
                buttonMaterial,
                x, -.29, .4
            );

            addRing(
                controller,
                .27, .023,
                orangeGlowMaterial,
                x, -.29, .46
            );

            addCylinder(
                controller,
                .13, .15,
                controllerPanelMaterial,
                x, -.29, .49
            );

            addCylinder(
                controller,
                .215, .12,
                buttonMaterial,
                x, -.29, .61
            );

            addRing(
                controller,
                .17, .015,
                controllerPanelMaterial,
                x, -.29, .68
            );
        }

        /* Center buttons */

        for (const x of [-.23, .23]) {

            addRoundedBox(
                controller,
                .17, .09, .07,
                .035,
                buttonMaterial,
                x, -.01, .4
            );
        }

        /* Power button */

        addCylinder(
            controller,
            .115, .07,
            controllerPanelMaterial,
            0, -.22, .4
        );

        addRing(
            controller,
            .085, .015,
            orangeGlowMaterial,
            0, -.22, .45
        );

        /* Shoulder buttons and triggers */

        for (const x of [-1.15, 1.15]) {

            addRoundedBox(
                controller,
                .72, .19, .25,
                .08,
                buttonMaterial,
                x, .77, -.03
            );

            addRoundedBox(
                controller,
                .57, .22, .25,
                .08,
                controllerPanelMaterial,
                x, .72, -.34
            );
        }

        /* Illuminated grip accents */

        for (const side of [-1, 1]) {

            const grip = addRoundedBox(
                controller,
                .075, .66, .035,
                .035,
                orangeGlowMaterial,
                side * 1.62,
                -.68,
                .39
            );

            grip.rotation.z =
                side * -.2;
        }

        /* Rear controller panel */

        addRoundedBox(
            controller,
            .9, .48, .05,
            .1,
            controllerPanelMaterial,
            0, .15, -.39
        );

        controller.position.y = .2;

        controller.scale.setScalar(.94);

        return controller;
    }

    /* =====================================
       MAIN SCENE MODELS
    ===================================== */

    const group = new THREE.Group();

    scene.add(group);

    const processor = createAIProcessor();

    const controller = createGamingController();

    group.add(processor);

    group.add(controller);

    const models = {

        software: processor,

        gaming: controller
    };

    let activeMode = models[currentMode]
        ? currentMode
        : "software";

    let requestedMode = activeMode;

    processor.visible =
        activeMode === "software";

    controller.visible =
        activeMode === "gaming";

    group.rotation.set(
        -.25,
        .35,
        -.08
    );

    /* =====================================
       SCENE LIGHTING
    ===================================== */

    const ambientLight =
        new THREE.AmbientLight(
            0xffffff,
            .85
        );

    scene.add(ambientLight);

    const keyLight =
        new THREE.DirectionalLight(
            0xb6a5ff,
            3
        );

    keyLight.position.set(
        3,
        4,
        5
    );

    scene.add(keyLight);

    const rimLight =
        new THREE.PointLight(
            0x7655ff,
            3.5,
            20
        );

    rimLight.position.set(
        -3,
        -1,
        3
    );

    scene.add(rimLight);

    const fillLight =
        new THREE.DirectionalLight(
            0xffffff,
            1.8
        );

    fillLight.position.set(
        -2,
        3,
        -4
    );

    scene.add(fillLight);

    const frontLight =
        new THREE.PointLight(
            0xffffff,
            1.1,
            15
        );

    frontLight.position.set(
        0,
        0,
        6
    );

    scene.add(frontLight);

    /* =====================================
       FLOATING PARTICLES
    ===================================== */

    const particleCount = 140;

    const particlePositions =
        new Float32Array(
            particleCount * 3
        );

    for (
        let i = 0;
        i < particlePositions.length;
        i++
    ) {

        particlePositions[i] =
            (Math.random() - .5) * 9;
    }

    const particleGeometry =
        new THREE.BufferGeometry();

    particleGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            particlePositions,
            3
        )
    );

    const particleMaterial =
        new THREE.PointsMaterial({

            color: 0xb6a5ff,

            size: .035,

            transparent: true,

            opacity: .65,

            depthWrite: false

        });

    const particles = new THREE.Points(
        particleGeometry,
        particleMaterial
    );

    scene.add(particles);

    /* =====================================
       THEME COLORS
    ===================================== */

    const themes = {

        software: {

            key: new THREE.Color(0xb6a5ff),

            rim: new THREE.Color(0x7655ff),

            particles: new THREE.Color(0xb6a5ff)
        },

        gaming: {

            key: new THREE.Color(0xffb86b),

            rim: new THREE.Color(0xe66b30),

            particles: new THREE.Color(0xffb86b)
        }
    };

    let activeTheme = themes[activeMode];

    /* =====================================
       INTERACTION SETTINGS
    ===================================== */

    let visible = true;

    let contextLost = false;

    let dragging = false;

    let activePointerId = null;

    let lastX = 0;

    let lastY = 0;

    let rotationX = -.25;

    let rotationY = .35;

    let hoverX = 0;

    let hoverY = 0;

    let lastInteraction = performance.now();

    let transitionScale = 1;

    const clock = new THREE.Clock();

    /* =====================================
       INTERACTION HINT
    ===================================== */

    const hint = document.createElement("div");

    hint.textContent = "DRAG TO ROTATE";

    Object.assign(hint.style, {

        position: "absolute",

        bottom: "7%",

        left: "50%",

        transform: "translateX(-50%)",

        fontSize: "10px",

        fontWeight: "500",

        letterSpacing: ".18em",

        color: "var(--accent)",

        opacity: ".65",

        whiteSpace: "nowrap",

        pointerEvents: "none",

        userSelect: "none"
    });

    container.appendChild(hint);

    /* =====================================
       MOUSE & TOUCH INTERACTION AREA
    ===================================== */

    const interactionArea =
        document.createElement("div");

    interactionArea.setAttribute(
        "aria-label",
        "Interactive 3D model. Drag or use arrow keys to rotate. Press Home to reset."
    );

    interactionArea.setAttribute(
        "role",
        "group"
    );

    interactionArea.setAttribute(
        "data-lenis-prevent",
        ""
    );

    interactionArea.tabIndex = 0;

    Object.assign(interactionArea.style, {

        position: "absolute",

        zIndex: "2",

        right: "0",

        top: "12%",

        width: "48%",

        height: "76%",

        cursor: "grab",

        touchAction: "pan-y",

        outlineOffset: "-4px",

        background: "transparent",

        userSelect: "none"
    });

    const hero =
        container.closest(".hero") ||
        container.parentElement;

    hero.appendChild(interactionArea);

    function resizeInteractionArea() {

        if (window.innerWidth <= 800) {

            interactionArea.style.width = "32%";

            interactionArea.style.height = "40%";

            interactionArea.style.top = "15%";

        } else {

            interactionArea.style.width = "48%";

            interactionArea.style.height = "76%";

            interactionArea.style.top = "12%";
        }
    }

    resizeInteractionArea();

    /* Mouse-follow rotation */

    function handlePointerMove(event) {

        if (event.pointerType === "touch") {
            return;
        }

        hoverX =
            (event.clientX / window.innerWidth)
            * 2 - 1;

        hoverY =
            (event.clientY / window.innerHeight)
            * 2 - 1;
    }

    window.addEventListener(

        "pointermove",

        handlePointerMove,

        { passive: true }
    );

    document.documentElement.addEventListener(

        "pointerleave",

        () => {

            hoverX = 0;

            hoverY = 0;
        }
    );

    /* Start manual rotation */

    interactionArea.addEventListener(

        "pointerdown",

        event => {

            if (
                event.pointerType === "mouse" &&
                event.button !== 0
            ) {
                return;
            }

            if (dragging) return;

            dragging = true;

            activePointerId = event.pointerId;

            lastX = event.clientX;

            lastY = event.clientY;

            lastInteraction = performance.now();

            rotationX = group.rotation.x;

            rotationY = group.rotation.y;

            interactionArea.style.cursor =
                "grabbing";

            hint.textContent = "ROTATING";

            try {

                interactionArea.setPointerCapture(
                    event.pointerId
                );

            } catch (error) {

                console.warn(
                    "Pointer capture unavailable:",
                    error
                );
            }
        }
    );

    /* Drag to rotate */

    interactionArea.addEventListener(

        "pointermove",

        event => {

            if (
                !dragging ||
                event.pointerId !== activePointerId
            ) {
                return;
            }

            const deltaX =
                event.clientX - lastX;

            const deltaY =
                event.clientY - lastY;

            rotationY += deltaX * .009;

            rotationX += deltaY * .009;

            lastX = event.clientX;

            lastY = event.clientY;

            lastInteraction = performance.now();
        }
    );

    /* Finish manual rotation */

    function stopDragging(event) {

        if (
            event &&
            activePointerId !== null &&
            event.pointerId !== undefined &&
            event.pointerId !== activePointerId
        ) {
            return;
        }

        if (!dragging) return;

        dragging = false;

        const pointerId = activePointerId;

        activePointerId = null;

        if (
            pointerId !== null &&
            interactionArea.hasPointerCapture(pointerId)
        ) {

            interactionArea.releasePointerCapture(
                pointerId
            );
        }

        interactionArea.style.cursor = "grab";

        hint.textContent = "DRAG TO ROTATE";

        lastInteraction = performance.now();
    }

    interactionArea.addEventListener(
        "pointerup",
        stopDragging
    );

    interactionArea.addEventListener(
        "pointercancel",
        stopDragging
    );

    interactionArea.addEventListener(
        "lostpointercapture",
        stopDragging
    );

    window.addEventListener(
        "pointerup",
        stopDragging
    );

    window.addEventListener(
        "blur",
        () => stopDragging()
    );

    /* Reset model rotation */

    function resetRotation() {

        rotationX = -.25;

        rotationY = .35;

        group.rotation.set(
            rotationX,
            rotationY,
            -.08
        );

        lastInteraction = performance.now();
    }

    interactionArea.addEventListener(

        "dblclick",

        resetRotation
    );

    /* Keyboard accessibility */

    interactionArea.addEventListener(

        "keydown",

        event => {

            const step = .2;

            switch (event.key) {

                case "ArrowLeft":

                    rotationY -= step;

                    break;

                case "ArrowRight":

                    rotationY += step;

                    break;

                case "ArrowUp":

                    rotationX -= step;

                    break;

                case "ArrowDown":

                    rotationX += step;

                    break;

                case "Home":

                    resetRotation();

                    break;

                default:

                    return;
            }

            event.preventDefault();

            lastInteraction = performance.now();
        }
    );

    /* =====================================
       RESPONSIVE CANVAS
    ===================================== */

    function resize() {

        const width = Math.max(
            container.clientWidth,
            1
        );

        const height = Math.max(
            container.clientHeight,
            1
        );

        camera.aspect = width / height;

        const verticalDistance = 8.5;

        const horizontalDistance =
            4.8 /
            (
                2 *
                Math.tan(
                    THREE.MathUtils.degToRad(20)
                ) *
                camera.aspect
            );

        camera.position.z = Math.max(
            verticalDistance,
            horizontalDistance
        );

        camera.updateProjectionMatrix();

        renderer.setSize(
            width,
            height,
            false
        );

        resizeInteractionArea();
    }

    window.addEventListener(

        "resize",

        resize,

        { passive: true }
    );

    if (
        typeof ResizeObserver !== "undefined"
    ) {

        const resizeObserver =
            new ResizeObserver(resize);

        resizeObserver.observe(container);
    }

    resize();

    /* =====================================
       PERFORMANCE OPTIMIZATION
    ===================================== */

    if (
        typeof IntersectionObserver !== "undefined"
    ) {

        const observer =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        visible =
                            entry.isIntersecting;
                    });
                },

                {
                    threshold: 0
                }
            );

        observer.observe(container);
    }

    /* =====================================
       WEBGL FALLBACK
    ===================================== */

    canvas.addEventListener(

        "webglcontextlost",

        event => {

            event.preventDefault();

            contextLost = true;

            stopDragging();

            canvas.style.display = "none";

            interactionArea.style.display = "none";

            hint.style.display = "none";

            container.classList.add("fallback");
        }
    );

    canvas.addEventListener(

        "webglcontextrestored",

        () => {

            contextLost = false;

            canvas.style.display = "block";

            interactionArea.style.display = "";

            hint.style.display = "";

            container.classList.remove("fallback");

            resize();
        }
    );

    /* =====================================
       ANIMATION LOOP
    ===================================== */

    function animate() {

        requestAnimationFrame(animate);

        const delta = Math.min(
            clock.getDelta(),
            .05
        );

        const time = clock.elapsedTime;

        if (
            !visible ||
            contextLost ||
            document.hidden
        ) {
            return;
        }

        /* Smooth model switching */

        if (activeMode !== requestedMode) {

            transitionScale = Math.max(
                0,
                transitionScale - delta * 3.8
            );

            if (transitionScale <= .01) {

                models[activeMode].visible = false;

                activeMode = requestedMode;

                models[activeMode].visible = true;

                resetRotation();
            }

        } else {

            transitionScale = Math.min(
                1,
                transitionScale + delta * 2.8
            );
        }

        const easedScale =
            transitionScale *
            transitionScale *
            (3 - 2 * transitionScale);

        group.scale.setScalar(
            Math.max(.001, easedScale)
        );

        /* Automatic rotation after inactivity */

        const idle =
            performance.now() -
            lastInteraction > 3000;

        if (!dragging && idle) {

            rotationY += delta * .22;

            const targetTilt =
                -.25 +
                Math.round(
                    (rotationX + .25) /
                    (Math.PI * 2)
                ) *
                Math.PI * 2;

            rotationX += (
                targetTilt - rotationX
            ) * Math.min(1, delta * 1.5);
        }

        /* Mouse-follow rotation */

        const targetX =
            rotationX +
            (dragging ? 0 : -hoverY * .22);

        const targetY =
            rotationY +
            (dragging ? 0 : hoverX * .3);

        const smoothing =
            1 - Math.exp(-delta * 10);

        group.rotation.x += (
            targetX - group.rotation.x
        ) * smoothing;

        group.rotation.y += (
            targetY - group.rotation.y
        ) * smoothing;

        group.rotation.z =
            -.08 +
            Math.sin(time * .6) * .04;

        /* Floating animation */

        group.position.y =
            Math.sin(time * 1.25) * .14;

        /* Pulsing processor lights */

        purpleGlowMaterial.emissiveIntensity =
            1.5 +
            Math.sin(time * 1.8) * .35;

        /* Pulsing controller lights */

        orangeGlowMaterial.emissiveIntensity =
            1.4 +
            Math.sin(time * 1.6) * .25;

        /* Moving circuit signals */

        if (processor.visible) {

            processor.userData.circuitLights.forEach(signal => {

                const progress =
                    ((time * .65 + signal.offset) % 1) *
                    (signal.points.length - 1);

                const index = Math.min(

                    Math.floor(progress),

                    signal.points.length - 2
                );

                const fraction =
                    progress - index;

                signal.mesh.position.lerpVectors(

                    signal.points[index],

                    signal.points[index + 1],

                    fraction
                );
            });
        }

        /* Floating particles */

        particles.rotation.y =
            time * .035;

        particles.rotation.x =
            Math.sin(time * .2) * .08;

        /* Smooth theme transition */

        const colorBlend =
            1 - Math.exp(-delta * 3);

        keyLight.color.lerp(

            activeTheme.key,

            colorBlend
        );

        rimLight.color.lerp(

            activeTheme.rim,

            colorBlend
        );

        particleMaterial.color.lerp(

            activeTheme.particles,

            colorBlend
        );

        renderer.render(

            scene,

            camera
        );
    }

    animate();

    /* =====================================
       PUBLIC SCENE CONTROLLER
    ===================================== */

    return {

        setMode(mode) {

            requestedMode =
                models[mode]
                    ? mode
                    : "software";

            activeTheme =
                themes[requestedMode];
        },

        resize
    };
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

function closeMobileMenu() {

    const menu = $("#navLinks");

    const toggle = $("#menuToggle");

    if (menu) {

        menu.classList.remove("open");
    }

    if (toggle) {

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }
}

function initMobileNavigation() {

    const menu = $("#navLinks");

    const toggle = $("#menuToggle");

    if (!menu || !toggle) return;

    toggle.addEventListener("click", () => {

        const isOpen =
            menu.classList.toggle("open");

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener(

            "click",

            closeMobileMenu
        );
    });

    document.addEventListener("click", event => {

        if (
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {

            closeMobileMenu();
        }
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 800) {

            closeMobileMenu();
        }

    }, { passive: true });
}

/* =========================================
   ANCHOR NAVIGATION
========================================= */

function initAnchorNavigation() {

    document.addEventListener("click", event => {

        const link = event.target.closest(
            'a[href^="#"]'
        );

        if (!link) return;

        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.getElementById(
            href.slice(1)
        );

        if (!target) return;

        event.preventDefault();

        closeMobileMenu();

        if (lenis && !reducedMotion) {

            lenis.scrollTo(target, {

                offset: href === "#home" ? 0 : -100,

                duration: 1.2
            });

        } else {

            target.scrollIntoView({

                behavior: reducedMotion
                    ? "auto"
                    : "smooth",

                block: "start"
            });
        }
    });
}

/* =========================================
   SCROLL PROGRESS & ACTIVE NAVIGATION
========================================= */

function updateScroll() {

    const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        0;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0

        ? Math.min(
            100,
            Math.max(
                0,
                (scrollTop / scrollHeight) * 100
            )
        )

        : 0;

    const progressBar = $("#scrollProgress");

    if (progressBar) {

        progressBar.style.width =
            `${progress}%`;
    }

    const sections = $$("main section[id]");

    let activeSection = "home";

    sections.forEach(section => {

        const bounds =
            section.getBoundingClientRect();

        if (bounds.top <= 160) {

            activeSection = section.id;
        }
    });

    $$(".nav-links a").forEach(link => {

        const active =
            link.getAttribute("href") ===
            `#${activeSection}`;

        link.classList.toggle(
            "active",
            active
        );

        if (active) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute(
                "aria-current"
            );
        }
    });
}

/* =========================================
   PDF VIEWER
========================================= */

function openPDF(file, title = "Document") {

    const url = safeLink(file);

    if (!url) return;

    const dialog = $("#pdfDialog");

    const frame = $("#pdfFrame");

    const titleElement = $("#pdfTitle");

    if (
        window.innerWidth <= 800 ||
        !dialog ||
        !frame ||
        typeof dialog.showModal !== "function"
    ) {

        window.open(

            new URL(
                file,
                document.baseURI
            ).href,

            "_blank",

            "noopener,noreferrer"
        );

        return;
    }

    if (titleElement) {

        titleElement.textContent = title;
    }

    frame.src = new URL(

        file,

        document.baseURI

    ).href;

    if (!dialog.open) {

        dialog.showModal();
    }

    if (lenis) {

        lenis.stop();
    }
}

function initPDFViewer() {

    const dialog = $("#pdfDialog");

    const frame = $("#pdfFrame");

    const closeButton = $("#closePdf");

    if (!dialog) return;

    if (closeButton) {

        closeButton.addEventListener("click", () => {

            if (dialog.open) {

                dialog.close();
            }
        });
    }

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            dialog.close();
        }
    });

    dialog.addEventListener("close", () => {

        if (frame) {

            frame.src = "about:blank";
        }

        if (lenis) {

            lenis.start();
        }
    });

    document.addEventListener("click", event => {

        const trigger =
            event.target.closest("[data-pdf]");

        if (!trigger) return;

        event.preventDefault();

        openPDF(

            trigger.dataset.pdf,

            trigger.dataset.title || "Document"
        );
    });
}

/* =========================================
   REDUCED MOTION SUPPORT
========================================= */

function initReducedMotion() {

    if (!reducedMotion) return;

    $$(".about-visual svg").forEach(svg => {

        if (typeof svg.pauseAnimations === "function") {

            svg.pauseAnimations();
        }
    });
}

/* =========================================
   INITIALIZATION
========================================= */

function init() {

    setText(

        "year",

        new Date().getFullYear()
    );

    if (hasGSAP && hasScrollTrigger) {

        window.gsap.registerPlugin(
            window.ScrollTrigger
        );
    }

    initProjectCoverStyles();

    initSmoothScroll();

    initModeButtons();

    initMobileNavigation();

    initAnchorNavigation();

    initPDFViewer();

    initReducedMotion();

    renderContacts();

    applyMode("software");

    try {

        sceneController = initThreeScene();

    } catch (error) {

        console.warn(
            "3D scene could not be initialized:",
            error
        );

        const heroScene = $("#heroScene");

        if (heroScene) {

            heroScene.classList.add("fallback");

            const canvas = heroScene.querySelector("canvas");

            if (canvas) {
                canvas.remove();
            }
        }

        sceneController = null;
    }

    if (sceneController) {

        sceneController.setMode(currentMode);
    }

    window.addEventListener(

        "scroll",

        updateScroll,

        { passive: true }
    );

    window.addEventListener(

        "resize",

        updateScroll,

        { passive: true }
    );

    updateScroll();

    window.addEventListener("load", () => {

        if (
            lenis &&
            typeof lenis.resize === "function"
        ) {

            lenis.resize();
        }

        if (sceneController) {

            sceneController.resize();
        }

        if (hasScrollTrigger) {

            window.ScrollTrigger.refresh();
        }

        updateScroll();
    });
}

/* =========================================
   START PORTFOLIO
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        init,

        { once: true }
    );

} else {

    init();
}
