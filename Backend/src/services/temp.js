const selfDescription = `I am a Computer Science undergraduate with a strong passion for software development and problem-solving. I enjoy tackling challenging algorithmic problems and have built a solid foundation in Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, and Operating Systems. Alongside competitive programming, I have experience developing full-stack web applications using modern technologies such as React, Node.js, Express.js, and MongoDB.
I am a quick learner who enjoys exploring new technologies and continuously improving my technical skills. I value writing clean, efficient, and maintainable code while collaborating effectively within a team. I am eager to apply my knowledge to real-world projects, contribute to impactful software solutions, and grow as a software engineer through hands-on industry experience.`;

const jobDescription = `Company: TechNova Solutions Pvt. Ltd.
Duration: May 2026 – July 2026

Job Description:

Designed and developed scalable web application features using React.js, Node.js, Express.js, and MongoDB.
Built and maintained RESTful APIs to support frontend functionality and third-party integrations.
Collaborated with cross-functional teams to implement new features, resolve bugs, and improve application performance.
Optimized database queries and backend logic, reducing API response times and enhancing system efficiency.
Implemented user authentication and authorization using JWT and role-based access control.
Participated in code reviews, unit testing, and debugging to ensure high-quality, maintainable code.
Utilized Git and GitHub for version control and followed Agile development practices during sprint planning and implementation.
Contributed to technical documentation and assisted in deploying application updates to staging environments.`;

const resumeData = {
    name: "Arjun Sharma",
    location: "Pune, Maharashtra, India",
    email: "arjun.sharma.dev@gmail.com",
    phone: "+91 98765 43210",
    linkedin: "linkedin.com/in/arjunsharma-dev",
    github: "github.com/arjunsharma-dev",
    professionalSummary: `Computer Science undergraduate with a strong foundation in Data Structures & Algorithms, Full Stack Development, and Machine Learning. Passionate about building scalable applications and solving challenging algorithmic problems. Experienced in developing end-to-end web applications, REST APIs, and implementing efficient algorithms. Looking for Software Development Engineer Internship opportunities.`,
    education: {
        degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
        institution: "Indian Institute of Information Technology, Nagpur",
        duration: "August 2023 – May 2027 (Expected)",
        cgpa: "8.91/10",
        coursework: [
            "Data Structures", "Algorithms", "Operating Systems", "DBMS",
            "Computer Networks", "Object-Oriented Programming", "Machine Learning"
        ]
    },
    technicalSkills: {
        languages: ["C++", "Java", "Python", "JavaScript", "SQL"],
        frontend: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
        backend: ["Node.js", "Express.js"],
        database: ["MongoDB", "MySQL"],
        tools: ["Git", "GitHub", "VS Code", "Postman", "Docker (Basics)", "Linux"],
        coreCS: ["Data Structures & Algorithms", "OOP", "DBMS", "OS", "CN"]
    },
    projects: [
        {
            name: "CampusConnect – Student Collaboration Platform",
            techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
            highlights: [
                "Built a platform where students can create study groups, share notes, and discuss academic topics.",
                "Implemented secure authentication using JWT and password hashing with bcrypt.",
                "Developed REST APIs for user management, posts, comments, and notifications.",
                "Reduced API response time by optimizing MongoDB queries and indexing frequently accessed collections."
            ]
        },
        {
            name: "Expense Tracker",
            techStack: ["React.js", "Node.js", "MongoDB"],
            highlights: [
                "Developed a full-stack expense management application supporting income and expense tracking.",
                "Added category-wise analytics and monthly spending reports.",
                "Implemented responsive UI for desktop and mobile devices.",
                "Integrated protected routes and user authentication."
            ]
        },
        {
            name: "Movie Recommendation System",
            techStack: ["Python", "Scikit-learn", "Pandas"],
            highlights: [
                "Built a recommendation engine using content-based filtering techniques.",
                "Processed over 5,000 movie records and generated personalized recommendations.",
                "Improved recommendation quality through feature engineering and similarity optimization."
            ]
        }
    ],
    internship: {
        role: "Software Development Intern",
        company: "TechNova Solutions Pvt. Ltd.",
        duration: "May 2026 – July 2026",
        highlights: [
            "Developed backend APIs using Node.js and Express.js.",
            "Fixed production bugs and improved application performance by optimizing database queries.",
            "Worked with MongoDB for data modeling and CRUD operations.",
            "Collaborated with a team of six developers using Git and GitHub workflows."
        ]
    },
    achievements: [
        "Solved 900+ Data Structures & Algorithms problems across LeetCode, Codeforces, and CodeChef.",
        "Maximum Codeforces Rating: 1632 (Expert)",
        "LeetCode Rating: 1958",
        "Global Rank 412 in Codeforces Round #1024 (Div. 2).",
        "Finalist in the college-level Smart India Hackathon internal hackathon.",
        "Selected for a competitive Machine Learning Summer School program."
    ],
    certifications: [
        "Data Structures and Algorithms – Udemy",
        "Machine Learning Specialization – Coursera",
        "SQL for Data Science – Coursera"
    ],
    positionsOfResponsibility: {
        role: "Technical Coordinator – Coding Club",
        duration: "August 2025 – Present",
        highlights: [
            "Organized weekly coding contests for over 150 students.",
            "Conducted workshops on STL, Graph Algorithms, and Dynamic Programming.",
            "Mentored first-year students in competitive programming."
        ]
    },
    languages: ["English (Professional)", "Hindi (Native)", "Marathi (Professional)"],
    interests: ["Competitive Programming", "Backend Development", "Machine Learning", "Open Source", "System Design"]
};

module.exports = {
    selfDescription,
    jobDescription,
    resumeData
};