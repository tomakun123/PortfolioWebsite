// src/data/skills.js
// The Skills section on the home page: one row per group, in this order.
// Six skills per group keeps every row at two lines of three.
// Logos come from src/data/techIcons.js by name.

export const SKILL_GROUPS = [
    {
        title: "Programming",
        skills: ["Python", "Java", "JavaScript", "TypeScript", "C++", "SQL"],
    },

    {
        title: "AI, ML and quantum",
        skills: ["scikit-learn", "pandas", "NumPy", "Qiskit", "Claude API", "Qwen 2.5"],
    },

    {
        title: "Web and cloud",
        skills: ["React", "Next.js", "Vue", "Flask", "Supabase", "Google Cloud"],
    },

    {
        title: "Tools",
        skills: ["Git/GitHub", "Linux", "n8n", "Neo4j", "FFmpeg", "JUnit"],
    },
];

export const SPOKEN_LANGUAGES = [
    { name: "English", level: "Native" },
    { name: "French", level: "Fluent" },
    { name: "Japanese", level: "Conversational" },
];
