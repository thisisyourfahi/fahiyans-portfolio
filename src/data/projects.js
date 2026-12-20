// All project content lives here. To add a project, add an object to this array.
//
//   image:  path under /public (e.g. "/projects/mu-whatsleft.png", 16:9, ~1280x720).
//           Leave null to show a placeholder.
//   live:   deployed URL, or null if there isn't one (the Live button is hidden).
//   github: repo URL (always shown).

const projects = [
    {
        slug: "metro-archive",
        title: "MUArchive",
        tagline: "A university resource hub for notes, past papers and faculty reviews.",
        image: "/projects/metro-archive.webp",
        tags: ["Next.js", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS", "Zod"],
        bullets: [
            "Web course project built with a team of two.",
            "Register and log in with your university ID, with JWT session cookies and bcrypt-hashed passwords.",
            "Browse, search and upvote faculty (one vote per user), with admin-only add, edit and delete.",
            "REST API and server actions with Zod validation, plus a logged-in dashboard and dark/light mode.",
            "Documented with a full Software Requirements Specification.",
        ],
        live: "https://muarchive.netlify.app/",
        github: "https://github.com/fah20im04/Metro-Archive",
    },
    {
        slug: "mu-whatsleft",
        title: "MU What's Left",
        tagline: "A public deadline board for university batches.",
        image: "/projects/mu-whatsleft.webp",
        tags: ["Next.js", "TypeScript", "MongoDB", "Better Auth", "Tailwind CSS", "Vercel"],
        bullets: [
            "One public board per batch and semester, showing every pending task in deadline order with live countdowns.",
            "No account needed to view or tick tasks; Google sign-in only for creating and editing boards.",
            "Role-based editing (creator and editors), board archiving, and a report flow with an admin moderation page.",
            "Boards update live for viewers by polling a lightweight version number.",
            "Accessibility, security headers and 600+ automated tests.",
        ],
        live: "https://mu-whatsleft.vercel.app",
        github: "https://github.com/thisisyourfahi/mu-whatsleft",
    },
    {
        slug: "solid",
        title: "SOLID Principles in Java",
        tagline: "Before/after demos with plain-English explanations.",
        image: null,
        tags: ["Java", "OOP", "Design Principles"],
        bullets: [
            "Covers four principles: Single Responsibility, Open/Closed, Liskov Substitution and Interface Segregation.",
            "Each principle has a 'before' version that breaks it and an 'after' version that fixes it, in runnable code.",
            "Every demo comes with a README: the idea, a real-life analogy and a walkthrough of the refactor.",
        ],
        live: null,
        github: "https://github.com/thisisyourfahi/SOLID",
    },
    {
        slug: "codeforces-solutions",
        title: "CodeForces Solutions",
        tagline: "Competitive programming practice, organised by difficulty.",
        image: null,
        tags: ["C++", "Algorithms", "Problem Solving"],
        bullets: [
            "180+ solved Codeforces problems written in C++.",
            "Sorted into folders by difficulty rating, from 800 up to 1500.",
            "Most of the solutions (100+) are at the 800 rating level, with harder ones added as I improve.",
        ],
        live: null,
        github: "https://github.com/thisisyourfahi/CodeForces-Solutions",
    },
    {
        slug: "icpc-assiut-university",
        title: "ICPC Assiut University Sheets",
        tagline: "Training sheet solutions for ICPC-style contests.",
        image: null,
        tags: ["C", "C++", "Python", "Algorithms"],
        bullets: [
            "Solutions to the ICPC Assiut University training sheets (sheets 1 to 5 and 7).",
            "70+ solutions in C, C++ and Python, with one file per problem.",
            "Organised by sheet, with one file per problem letter (A, B, C, ...).",
        ],
        live: null,
        github: "https://github.com/thisisyourfahi/ICPC-Assiut-University",
    },
];

export default projects;
