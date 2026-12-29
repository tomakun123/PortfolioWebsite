// src/data/coursework.js
// The Education section on the home page.

export const EDUCATION = {
  school: "NYU Tandon School of Engineering",
  degree: "B.S. in Computer Science",
  date: "Sep 2024 – Dec 2027",
  gpa: "3.5",
};

// CURRENT_TERM, DEGREE, SCHOOL_LINE, status and icon are only for the old
// Projects page and are removed with it.

// The semester labeled "This semester" on the Projects & Coursework page
export const CURRENT_TERM = "Fall 2026";

export const DEGREE =
  "B.S. Computer Science · Minors in Mathematics & Quantum Technology";

export const SCHOOL_LINE = "NYU Tandon · Sep 2024 – Dec 2027";

// Courses, grouped by major or minor. `kind` is the small label above the name.
// The home page shows only courses with `highlight`, under that shorter name.
// Set status: "in-progress" for current-semester
// courses; anything without a status counts as completed.
// icon: "code" | "atom" | "sigma" picks the small tile next to the category title.
export const COURSEWORK = [
    {
        category: "Computer Science",
        kind: "Major",
        icon: "code",
        courses: [
            { name: "Data Structures & Algorithms" },
            { name: "Design & Analysis of Algorithms", highlight: "Algorithms", status: "in-progress" },
            { name: "Machine Learning", highlight: "Machine Learning", status: "in-progress" },
            { name: "Operating Systems" },
            { name: "Computer Architecture" },
            { name: "Applied Cryptography", highlight: "Applied Cryptography" },
            { name: "Databases" },
        ],
    },

    {
        category: "Quantum Technology",
        kind: "Minor",
        icon: "atom",
        courses: [
            { name: "Math Foundations for Quantum Computing", highlight: "Quantum Computing", status: "in-progress" },
            { name: "Quantum Programming", highlight: "Quantum Programming", status: "in-progress" },
            { name: "Quantum Science", highlight: "Quantum Science" },
        ],
    },

    {
        category: "Mathematics",
        kind: "Minor",
        icon: "sigma",
        courses: [
            { name: "Probability & Statistics", highlight: "Probability & Statistics" },
            { name: "Linear Algebra & Differential Equations", highlight: "Linear Algebra" },
            { name: "Discrete Mathematics", highlight: "Discrete Math" },
        ],
    },
];
