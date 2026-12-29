// src/data/coursework.js
// The Education section on the home page.

export const EDUCATION = {
  school: "NYU Tandon School of Engineering",
  degree: "B.S. in Computer Science",
  date: "Sep 2024 – Dec 2027",
  gpa: "3.5",
};

// Courses, grouped by major or minor. `kind` is the small label above the name.
// The home page shows only courses with `highlight`, under that shorter name.
export const COURSEWORK = [
    {
        category: "Computer Science",
        kind: "Major",
        courses: [
            { name: "Data Structures & Algorithms" },
            { name: "Design & Analysis of Algorithms", highlight: "Algorithms" },
            { name: "Machine Learning", highlight: "Machine Learning" },
            { name: "Operating Systems" },
            { name: "Computer Architecture" },
            { name: "Applied Cryptography", highlight: "Applied Cryptography" },
            { name: "Databases" },
        ],
    },

    {
        category: "Quantum Technology",
        kind: "Minor",
        courses: [
            { name: "Math Foundations for Quantum Computing", highlight: "Quantum Computing" },
            { name: "Quantum Programming", highlight: "Quantum Programming" },
            { name: "Quantum Science", highlight: "Quantum Science" },
        ],
    },

    {
        category: "Mathematics",
        kind: "Minor",
        courses: [
            { name: "Probability & Statistics", highlight: "Probability & Statistics" },
            { name: "Linear Algebra & Differential Equations", highlight: "Linear Algebra" },
            { name: "Discrete Mathematics", highlight: "Discrete Math" },
        ],
    },
];
