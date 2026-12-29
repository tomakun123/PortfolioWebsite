// src/data/projects.js

// Set this once and reuse it everywhere
export const GITHUB_USERNAME = "tomakun123";

// The three tiles in the Projects band. Facts come from the resume PDF.
//   id         - also picks the illustration in src/components/ProjectsBand.jsx
//   repo       - adds a "View code" link; leave it out for private projects
//   artCaption - what the illustration shows; say so when its data is made up
export const MAIN_PROJECTS = [
    {
        id: "quantum-svm",
        name: "Quantum vs. classical SVM",
        summary:
            "A quantum kernel against a classical one on breast cancer diagnosis: 89% against 95% accuracy with 100 training samples.",
        stack: ["Python", "Qiskit"],
        repo: "https://github.com/tomakun123/Quantum_Programming_Project",
        artCaption: "The circuit that encodes the data, on two qubits",
    },

    {
        id: "etf-classifier",
        name: "Next-day ETF classifier",
        summary:
            "72 models tuned on 2,082 trading days. The best reached 57.1% validation accuracy against a 54.8% baseline.",
        stack: ["Python", "scikit-learn", "pandas"],
        repo: "https://github.com/tomakun123/Machine_Learning_Project",
        artCaption: "Up days in black, down days in white (sample)",
    },

    {
        id: "video-pipeline",
        name: "Automated video pipeline",
        summary:
            "Makes and posts short videos by itself: 700+ so far, with render time cut from about 19 minutes to 17 seconds.",
        stack: ["Python", "n8n", "FFmpeg", "Qwen 2.5", "NVIDIA"],
        artCaption: "700 frames, for the 700+ videos it has made",
    },
];

// The short list under the tiles
export const SMALL_PROJECTS = [
    {
        name: "Caffeinated Windows",
        summary: "Tray app that keeps a PC awake",
        repo: "https://github.com/tomakun123/caffeinated-windows",
    },
    {
        name: "Air Ticket Reservation",
        summary: "Flight search and booking prototype",
        repo: "https://github.com/evandong1976/Air-Ticket-Reservation",
    },
    {
        name: "YouTube Video Transformation",
        summary: "Turns long videos into posts and reels",
        repo: "https://github.com/Manasee27/Youtube-Video-Transformation-and-Recommendations-Algorithm",
    },
    {
        name: "Education hackathon winner",
        summary: "Built within the time limit",
        repo: "https://github.com/tomakun123/hackathon5.22",
    },
];

// ---------------------------------------------------------------------------
// Everything below is for the old Projects page only and is removed with it.
// ---------------------------------------------------------------------------

// Category tabs on the Projects page. A project can be in several.
export const CATEGORIES = [
  { id: "ai", label: "AI & Automation" },
  { id: "web", label: "Full Stack & Web" },
  { id: "tools", label: "Apps & Tools" },
];

// Curated projects. Keep cards short:
//   tagline - one line
//   points  - max 3 bullets; wrap key numbers/tech in **double asterisks**
//   stack   - names from src/data/techIcons.js get a logo; others a letter tile
//   links   - [{ label, href }]; the first link is the big primary button.
//             If the project has a public `repo`, a GitHub button is added last.
//   repo/owner - optional GitHub repo; owner defaults to GITHUB_USERNAME
export const PROJECTS = [

    {
        id: "Ancad",
        name: "Ancad — AI Networking Platform",
        tagline: "AI networking platform for students",
        categories: ["ai", "web"],
        points: [
            "Captures contacts from LinkedIn with a **published Chrome extension** and finds a verified email",
            "Claude drafts **one personal email per person**, opened as a Gmail draft the student sends",
            "Public internship pages fed by **9,000+ US listings**, refreshed every 6 hours",
        ],
        stack: ["Next.js", "TypeScript", "Supabase", "Anthropic API", "Stripe", "Playwright", "Chrome Extensions API", "Docker", "Railway"],
        links: [
            { label: "Visit ancad.org", href: "https://ancad.org" },
            { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/ancad-prospect-capture/dmoabonppnnejlfhjphpjlcpjfjclkje" },
        ],
        featured: true,
        year: 2026,
    },

    {
        id: "n8nContentAutomation",
        repo: "InstagramContent",
        name: "AI Content Generation & Publishing",
        tagline: "Unattended AI pipeline that writes, renders and publishes short-form videos",
        categories: ["ai"],
        points: [
            "**700+ videos** on YouTube and Instagram, **100,000+ views**, no manual editing",
            "Local **Qwen 2.5 14B** writes stories; TTS, Whisper and FFmpeg render each video",
            "Self-hosted **n8n** schedules runs; rendering on FFmpeg with NVIDIA NVENC cut render time **~70x**",
        ],
        stack: ["Python", "n8n", "Qwen 2.5 14B", "Whisper", "MoviePy", "FFmpeg", "YouTube API", "Cloudflare"],
        featured: true,
        year: 2025,
    },

    {
        id: "AirTicketReservation",
        repo: "Air-Ticket-Reservation",
        owner: "evandong1976",
        name: "Air Ticket Reservation",
        tagline: "Flight search and booking web app prototype",
        categories: ["web"],
        points: [
            "Search flights, compare results and book through a full checkout flow",
            "**Next.js App Router** in TypeScript with shared typed models",
            "Reservations stored in **Supabase (PostgreSQL)**",
        ],
        stack: ["Next.js", "TypeScript", "React", "Supabase", "PostgreSQL"],
        featured: false,
        year: 2025,
    },

    {
        id: "CaffeinatedWin",
        repo: "caffeinated-windows",
        name: "Caffeinated Windows",
        tagline: "Windows tray app that keeps your PC awake",
        categories: ["tools"],
        points: [
            "One click blocks sleep, with an optional keep-display-on mode",
            "**30/60/120-minute timers** with saved preferences",
            "Native **WinAPI** calls, shipped as an **Inno Setup** installer",
        ],
        stack: ["Python", "Inno Setup"],
        featured: false,
        year: 2026,
    },

    {
        id: "YouTubeVideoTransformationRecs",
        repo: "Youtube-Video-Transformation-and-Recommendations-Algorithm",
        owner: "Manasee27",
        name: "YouTube Video Transformation & Recommendations",
        tagline: "Turns long YouTube videos into blog posts and short-form reels",
        categories: ["ai", "web"],
        points: [
            "Suggests **headlines, descriptions and hashtags** from what makes videos go viral",
            "**Exploratory data analysis** on retention drives the recommendations",
            "React client + **Express** API, with Python processing scripts",
        ],
        stack: ["Python", "React", "Node.js", "Express", "YouTube API", "OpenAI"],
        featured: false,
        year: 2023,
    },

    {
        id: "TextTranscriber",
        repo: "Text-Transcriber",
        name: "Text Transcriber",
        tagline: "Text extraction and word detection tool",
        categories: ["tools"],
        points: [
            "Extracts and transcribes text into clean, structured output",
            "**WordDetector** and split-word handling, then an **auto-correct** pass",
            "Small **Flask** web interface",
        ],
        stack: ["Python", "Flask"],
        featured: false,
        year: 2023,
    },

    {
        id: "PortfolioWebsite",
        repo: "PortfolioWebsite",
        name: "Portfolio Website",
        tagline: "This site: projects, experience and resume in one place",
        categories: ["web"],
        points: [
            "Three pages with **React Router**; content lives in plain data files",
            "Dark glass design in **Tailwind CSS** with live repo dates from the **GitHub API**",
            "Static build hosted on **Hostinger**",
        ],
        stack: ["React", "Vite", "Tailwind CSS", "React Router"],
        links: [
            { label: "Live site", href: "https://thomasmotaisportfolio.net" },
        ],
        featured: false,
        year: 2026,
    },

    {
        id: "Hackathon522",
        repo: "hackathon5.22",
        name: "Hackathon (Education)",
        tagline: "Hackathon-winning education app built against the clock",
        categories: ["tools"],
        points: [
            "**Won** an education-themed hackathon with a working demo",
            "Python app with logic split from a simple UI layer",
            "Built and iterated within the competition time limit",
        ],
        stack: ["Python"],
        featured: false,
        year: 2022,
    },

];
