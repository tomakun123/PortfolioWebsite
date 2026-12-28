// src/data/works.js
//
// Jobs on the home page roadmap, newest first. Facts come from the resume PDF.
//   logoDark   - file in public/logos/ for white pages; without one the name is shown
//   highlights - 2 to 4 results; wrap key words in **double asterisks** for bold
//   stack      - tools, shown as one line of text
//   current    - fills the dot on the line green
//   artCaption - line under the illustration (pictures live in src/components/Roadmap.jsx)
//   other      - leaves the role off the roadmap
//
// Old Work page only, removed with it: logo, wordmark, summary, links, other

// The last stop on the roadmap
export const EDUCATION = {
    school: "New York University, Tandon School of Engineering",
    degree: "B.S. in Computer Science, minors in Mathematics and Quantum Technology",
    date: "Sep 2024 – Dec 2027",
    gpa: "3.5",
};

export const WORKS = [
    {
        id: "ancad",
        company: "Ancad",
        role: "Co-Founder & Founding Engineer",
        location: "New Jersey",
        date: "Jul 2026 – Present",
        logo: "/logos/ancad.png",
        logoDark: "/logos/ancad-dark.png",
        current: true,
        summary:
            "Building an AI networking platform that helps students network for internships.",
        highlights: [
            "Launched a production platform and Chrome extension that help students network for internships, with **9,000+ listings**.",
            "Built Stripe billing that repairs itself: an hourly job catches **missed payment events** and corrects them.",
            "Closed **two security gaps** that let users reach each other’s data.",
            "Built the Claude pipeline that writes each outreach email from verified contact details.",
        ],
        stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Claude API"],
        artCaption: "Illustration with a sample name",
        links: [
            { label: "View project", href: "/projects" },
            { label: "ancad.org", href: "https://ancad.org" },
        ],
    },

    {
        id: "equal-experts-swe",
        company: "Equal Experts",
        role: "Software Engineer Intern",
        location: "London, UK",
        date: "Aug 2026",
        logo: "/logos/equal-experts.svg",
        logoDark: "/logos/equal-experts-dark.svg",
        summary:
            "Extended an internal timesheet reminder system with Slack notifications, from the data layer to the admin UI.",
        highlights: [
            "Added **Slack delivery** to the timesheet reminder service used by the company’s consultants.",
            "Matched employees to Slack accounts in Neo4j and rejected unclear matches, so reminders don’t go to the wrong person.",
            "Worked test-first and resolved **12 review findings**, 5 of them high-severity, before release.",
        ],
        stack: ["Python", "Java", "Vue", "TypeScript", "Google Cloud Functions", "Neo4j"],
        artCaption: "Illustration with sample messages",
    },

    {
        id: "gameon-scheduler-sde",
        company: "GameOn Scheduler",
        role: "Software Developer Intern",
        location: "Remote",
        date: "Jan 2026 – May 2026",
        wordmark: "gameon",
        summary:
            "Built AI calling agents and data tooling for a scheduling startup.",
        highlights: [
            "Built **AI phone agents** that make outbound calls and book product demos across five types of facility.",
            "Designed conversation logic that adapts to the client in real time and sends SMS reminders.",
            "Cut contact-list preparation from **20–30 minutes to about 5** per file.",
        ],
        stack: ["Vapi", "Twilio"],
        artCaption: "Illustration with a sample line",
    },

    {
        id: "giorgio-armani-it",
        company: "Giorgio Armani",
        role: "IT Intern",
        location: "New York, NY",
        date: "Jun 2025 – Jul 2025",
        logo: "/logos/armani.svg",
        logoDark: "/logos/armani-dark.svg",
        summary:
            "Supported IT operations for Armani's retail stores across the Americas.",
        highlights: [
            "Set up the technology for **9 Macy’s store locations**, from laptops and iPads to printers and RFID scanners.",
            "Managed accounts, devices and licenses across the Americas.",
        ],
        stack: ["Azure", "Active Directory", "Microsoft 365"],
    },

    {
        id: "flemings-host",
        company: "Fleming’s Prime Steakhouse",
        role: "Host",
        location: "Edgewater, NJ",
        date: "Jun 2024 – Sep 2025",
        other: true,
        summary:
            "Ran guest flow for 200–400+ guests a night and trained a new host.",
        highlights: [
            "Managed guest flow, seating logistics, and waitlists during both low-volume weekdays and high-volume weekend and holiday service (200–400+ guests/night).",
            "Coordinated in real time with 2–3 other hosts to maintain smooth operations during peak service periods without reservation prioritization.",
            "Handled first-come, first-served seating policies while tracking arrivals, walk-ins, and wait times to ensure fairness and efficiency.",
            "Served as the primary point of contact for in-person guests and phone inquiries, including reservations, takeout coordination, and general service questions.",
            "Trained and onboarded a new host, explaining workflows, guest communication standards, and high-pressure service expectations.",
            "Supported front-of-house operations beyond seating, including coat check management and coordinating prepared orders for delivery services."
        ],
        stack: [
            "Operations & Logistics",
            "Customer Coordination",
            "Team Collaboration",
            "High-Pressure Environments",
            "Communication"
        ]
    },

    {
        id: "aicamp",
        company: "AI Camp",
        role: "Software Engineering Intern (Guided Program)",
        location: "Remote",
        date: "Sep 2023 – Dec 2023",
        other: true,
        summary:
            "Built an AI pipeline that turns long YouTube videos into short clips and article drafts (Whisper, EDA).",
        highlights: [
            "Built an AI-assisted content transformation pipeline to convert long-form YouTube videos into short-form clips and article drafts.",
            "Analyzed YouTube retention and engagement data using exploratory data analysis to identify viral patterns and inform content recommendations.",
            "Developed a speech-to-text transcription pipeline using OpenAI Whisper, including dataset preparation and batch processing for long videos.",
            "Integrated transcription outputs into downstream NLP workflows for automated headline, description, and hashtag generation.",
            "Collaborated in a guided engineering environment to design, iterate, and demonstrate a working end-to-end prototype."
        ],
        stack: [
            "Python",
            "OpenAI Whisper",
            "Exploratory Data Analysis (EDA)",
            "Batch Processing",
            "NLP Pipelines",
            "React",
            "HTML",
        ],
        links: [
            { label: "Repo", href: "https://github.com/Manasee27/Youtube-Video-Transformation-and-Recommendations-Algorithm" },
        ],
    }


];
