// src/data/projects.js
//
// Every project on the Projects page, in this order. Facts come from the resume
// PDF where the project is on it.
//   id        - picks the picture in src/components/art/projectArt.js, and is
//               the link to it: /projects#id
//   featured  - big row at the top of the page, with points and a date
//   hackathon - listed under "Hackathons" at the end of the page
//   homeResult - puts the project under the home page preview, with this line
//   summary   - one or two sentences
//   points    - featured only; wrap key results in **double asterisks** for bold
//   stack     - tools, shown as logos from src/data/techIcons.js
//   artNote   - small line under the picture; use it when a picture has made-up data
//   demo      - featured only; a video in public/demos, opened by a button.
//               size is [width, height], [9, 16] if left out
//   links     - [{ label, href, icon }]; icon is a name in src/components/LinkIcon.jsx

const github = (repo, owner = "tomakun123") => ({
    label: "View code",
    href: `https://github.com/${owner}/${repo}`,
    icon: "github",
});

const report = (href) => ({ label: "Read the report", href, icon: "report" });

export const PROJECTS = [
    {
        id: "ancad",
        name: "Ancad",
        date: "Jul 2026 – Present",
        featured: true,
        homeResult: "9,000+ internship listings in one place, and a personal email drafted for each contact.",
        summary: "An AI networking platform that helps students reach out for internships.",
        points: [
            "Aggregates **9,000+ internship listings** in one place.",
            "Claude drafts **one personal email per contact**, based on verified details.",
            "Billing runs on Stripe, with an hourly job that repairs missed payment events.",
        ],
        stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Claude API"],
        demo: {
            label: "Watch how it works",
            src: "/demos/ancad.mp4",
            poster: "/demos/ancad.jpg",
            caption: "Fill in a profile once, choose the kind of email, and Claude drafts one for each contact. The names are samples.",
            size: [756, 1068],
        },
        links: [{ label: "Visit ancad.org", href: "https://ancad.org", icon: "visit" }],
    },

    {
        id: "quantum-svm",
        name: "Quantum vs. classical SVM",
        date: "Sep 2026 – Dec 2026",
        featured: true,
        homeResult: "89% accuracy against 95% for the classical model, with only 100 training samples.",
        summary: "Can a quantum model diagnose breast cancer as well as a classical one when there is very little data?",
        points: [
            "Built a quantum SVM in Qiskit on 2 to 4 qubits and benchmarked it against a classical RBF SVM.",
            "With 100 training samples it reached **89% accuracy against 95%** for the classical model.",
            "Raised accuracy with only 10 samples from **63% to 74%** by cross-validating feature scaling.",
            "Simulated hardware noise: 4-qubit accuracy fell from **84% to 73%** at 3% CNOT error.",
        ],
        stack: ["Python", "Qiskit"],
        links: [github("Quantum_Programming_Project"), report("/reports/quantum-kernel-report.pdf")],
    },

    {
        id: "video-pipeline",
        name: "Automated video pipeline",
        date: "Apr 2025 – Present",
        featured: true,
        homeResult: "700+ videos and 100,000+ views, with each video rendered in about 17 seconds.",
        summary: "Writes, renders and publishes short videos on its own, using self-hosted language models.",
        points: [
            "Published **700+ videos** with **100,000+ views** across three platforms.",
            "Cut render time from about **19 minutes to 17 seconds** per video with FFmpeg and NVIDIA encoding.",
            "Designed a 64-node publishing workflow with parallel runs and separate rate limits per platform.",
        ],
        stack: ["Python", "n8n", "FFmpeg", "Qwen 2.5", "NVIDIA"],
        demo: {
            label: "Watch a finished video",
            src: "/demos/video-pipeline.mp4",
            poster: "/demos/video-pipeline.jpg",
            caption: "“The Mysterious Crate 30”, written, narrated, rendered and posted by the pipeline.",
        },
        links: [github("InstagramContent")],
    },

    {
        id: "etf-classifier",
        name: "Next-day ETF classifier",
        date: "Sep 2026 – Present",
        featured: true,
        homeResult: "72 models tuned on 2,082 trading days. None beat always guessing “up” on new data.",
        summary: "Will an AI and technology ETF close higher or lower tomorrow?",
        points: [
            "Engineered 13 features, such as momentum, volatility and RSI, from **2,082 trading days**.",
            "Tuned **72 models** on a chronological split to prevent look-ahead bias.",
            "The best reached **57.1% in validation** against a 54.8% baseline.",
            "On the final test it scored **52.9%, below the 55.3%** from always guessing up: past prices alone did not predict the next day.",
            "Caught overfitting in complex models that scored 100% in training but under 55% in validation.",
        ],
        stack: ["Python", "scikit-learn", "pandas"],
        artNote: "The prices are a sample. The scores are from the final test.",
        links: [
            github("Machine_Learning_Project"),
            report("https://github.com/tomakun123/Machine_Learning_Project/blob/main/Report/writeup.pdf"),
        ],
    },

    {
        id: "encrypted-analytics",
        name: "Analytics on encrypted data",
        date: "2026",
        summary: "Computes averages and risk scores on 7,000 synthetic employee records while they stay encrypted.",
        stack: ["Python", "Flask", "pandas"],
        links: [github("AppliedCryptographyProject3", "Sahanasrajan")],
    },

    {
        id: "aes-advisor",
        name: "AES mode advisor",
        date: "2026",
        summary: "A short quiz that recommends one of seven AES encryption modes, using a decision tree built with ID3.",
        stack: ["Python", "React", "Vite"],
        links: [github("AppliedCryptographyProject2", "lin-raymond-dev")],
    },

    {
        id: "one-time-pad",
        name: "Four-party one-time pad",
        date: "2026",
        summary: "Lets four people share one encryption pad and never reuse a key, with a written proof and simulations.",
        stack: ["Python"],
        links: [github("AppliedCryptograpyProject1")],
    },

    {
        id: "air-ticket",
        name: "Air Ticket Reservation",
        date: "2025",
        summary: "Team project for booking flights: search, buy tickets and leave reviews, with a separate side for airline staff.",
        stack: ["Next.js", "TypeScript", "Supabase"],
        links: [github("Air-Ticket-Reservation", "evandong1976")],
    },

    {
        id: "caffeinated-windows",
        name: "Caffeinated Windows",
        date: "2026",
        summary: "Tray app that keeps a PC awake with one click, or on a 30, 60 or 120 minute timer. Cat mode locks the keyboard.",
        stack: ["Python"],
        links: [github("caffeinated-windows")],
    },

    {
        id: "youtube-transformation",
        name: "YouTube Video Transformation",
        date: "2023",
        summary: "Turns long videos into blog posts and short reels, and suggests headlines and hashtags.",
        stack: ["Python", "React", "Node.js", "Express"],
        links: [github("Youtube-Video-Transformation-and-Recommendations-Algorithm", "Manasee27")],
    },

    {
        id: "text-transcriber",
        name: "Text Transcriber",
        date: "2023",
        summary: "Turns photos of handwriting into text, cleaned up by auto-correct, and reads it aloud. Built by a team of six students.",
        stack: ["Python", "Flask"],
        links: [github("Text-Transcriber")],
    },

    {
        id: "portfolio",
        name: "This website",
        date: "2026",
        summary: "Designed and built from scratch. Every illustration on it is drawn in code.",
        stack: ["React", "Vite", "Tailwind CSS"],
        links: [github("PortfolioWebsite")],
    },

    {
        id: "sprout",
        name: "Sprout",
        date: "2026",
        hackathon: true,
        summary: "AI learning app for kids. Built the backend: login, chat with a plant character and an animal quiz made by AI.",
        stack: ["Python", "FastAPI", "Supabase", "LangGraph"],
    },

    {
        id: "hackathon",
        name: "Keylogger for schools",
        date: "2022",
        hackathon: true,
        summary: "Won a drone at an education hackathon. Schools list the words they ban, and typing one closes the browser.",
        stack: ["Python"],
        links: [github("hackathon5.22")],
    },
];
