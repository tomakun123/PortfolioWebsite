// src/data/profile.js
// Name, intro, photo and contact links. Facts come from the resume PDF.

export const PROFILE = {
    name: "Thomas Motais De Narbonne",
    shortName: "Thomas Motais", // top-left of the page
    nameLines: ["Thomas Motais", "De Narbonne"], // line break in the big heading
    // One sentence under the name; words in **double asterisks** are blue
    intro: "Software engineer building **AI-powered products** and exploring **machine learning** and **quantum computing**.",
    // Quick facts under the intro, one line each
    facts: [
        { label: "Now", value: "Co-founder and founding engineer at Ancad" },
        { label: "Before", value: "Equal Experts, GameOn Scheduler, Giorgio Armani" },
        { label: "School", value: "Computer Science at NYU Tandon, graduating December 2027, a semester early" },
    ],
    photo: "/ProfilePicture.png",

    // Old dark design only. Removed with the old pages.
    eyebrow: "Software Engineer · Co-Founder of Ancad",
    school: "Computer Science @ NYU Tandon School of Engineering · Sep 2024 - Dec 2027",
    degree: "Minors in Mathematics & Quantum Technology",
    about:
        "I'm a Computer Science student at NYU Tandon who builds AI-powered products and the automation behind them. I co-founded Ancad, an AI networking platform for students, and I've shipped software as an intern at Equal Experts and GameOn Scheduler. I like systems that run unattended in production: reliable pipelines, clean interfaces, and code that's tested end-to-end. I speak English (native), French (fluent) and Japanese (conversational).",
    // Logo tiles under About Me. `logo` is a file in public/logos/;
    // GameOn Scheduler has no logo file, so it renders a wordmark instead.
    experience: [
        { company: "Equal Experts", role: "Software Engineer Intern", logo: "/logos/equal-experts.svg", to: "/work#equal-experts-swe" },
        { company: "GameOn Scheduler", role: "Software Developer Intern", wordmark: "gameon", to: "/work#gameon-scheduler-sde" },
        { company: "Ancad", role: "Co-Founder & Founding Engineer", logo: "/logos/ancad.png", to: "/work#ancad" },
        { company: "Giorgio Armani", role: "IT Intern", logo: "/logos/armani.svg", to: "/work#giorgio-armani-it" },
    ],
};

export const CONTACT = {
    email: "tsm6956@nyu.edu",
    github: "https://github.com/tomakun123",
    linkedin: "https://www.linkedin.com/in/thomas-motais-de-narbonne/",
    resume: "/Thomas Motais De Narbonne Resume.pdf",
    resumeFileName: "Thomas_Motais_De_Narbonne_Resume.pdf",
};
