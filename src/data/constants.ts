export interface Skill {
  name: string;
  image: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface Experience {
  id: number;
  img: string;
  role: string;
  company: string;
  date: string;
  desc: string;
  skills: string[];
}

export interface Education {
  id: number;
  img: string;
  school: string;
  date: string;
  grade: string;
  desc: string;
  degree: string;
}

export interface Project {
  id: number;
  title: string;
  date: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  github: string;
  webapp: string;
  member?: { img: string }[];
}

export interface BioType {
  name: string;
  roles: string[];
  description: string;
  github: string;
  resume: string;
  linkedin: string;
  twitter: string;
  threads: string;
  insta: string;
  facebook: string;
  whatsapp: string;
  email: string;
}
export const Bio = {
  name: "Samy Shaawat",
  roles: [
    "Teaching Assistant at EJUST",
    "Odoo Developer",
    "Software Engineer",
  ],
  description:
    "I graduated from the Egypt-Japan University of Science and Technology (E-JUST) in Computer Science and Engineering (CSE) in 2024. I work as a Teaching Assistant and Researcher at the university while developing Odoo-based business solutions and web applications, bridging academic knowledge with real-world software engineering.",
  github: "https://github.com/SamyShaawat",
  resume:
    "https://drive.google.com/file/d/1GgOxu1bm541_Ku9lUqDWfHPF9fRyq2o8/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/samyshaawat/",
  twitter: "https://x.com/Samy_Shaawat",
  threads: "https://www.threads.com/@samyshaawat",
  insta: "https://www.instagram.com/samyshaawat/",
  facebook: "https://www.facebook.com/samyshaawat/",
  whatsapp: "https://wa.me/201091539396",
  email: "mailto:samyshaawat@gmail.com",
};

export const skills = [
  {
    title: "Frontend",
    skills: [
      {
        name: "React Js",
        image: "/img/skills/react.svg",
      },

      {
        name: "HTML",
        image: "/img/skills/html.svg",
      },
      {
        name: "CSS",
        image: "/img/skills/css.svg",
      },
      {
        name: "JavaScript",
        image: "/img/skills/js.svg",
      },
      {
        name: "TypeScript",
        image: "/img/skills/typescript.svg",
      },
      {
        name: "Bootstrap",
        image: "/img/skills/bootstrap.svg",
      },
      {
        name: "Tailwind",
        image: "/img/skills/tailwind.svg",
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Node Js",
        image: "/img/skills/nodejs.svg",
      },
      {
        name: "Express Js",
        image: "/img/skills/expressjs.svg",
      },
      {
        name: "NestJS",
        image: "/img/skills/nestjs.svg",
      },
      {
        name: "Python",
        image: "/img/skills/python.svg",
      },

      {
        name: "MySQL",
        image: "/img/skills/mysql.svg",
      },
      {
        name: "PostgreSQL",
        image: "/img/skills/postgresql.svg",
      },
      {
        name: "Prisma",
        image: "/img/skills/prisma.svg",
      },
      {
        name: "Odoo",
        image: "/img/skills/odoo.svg",
      },
      {
        name: "SQLite",
        image: "/img/skills/sqlite.svg",
      },

      {
        name: "MongoDB",
        image: "/img/skills/mongodb.svg",
      },
      {
        name: "Firebase",
        image: "/img/skills/firebase.svg",
      },
    ],
  },

  {
    title: "Machine Learning",
    skills: [
      {
        name: "Python",
        image: "/img/skills/python.svg",
      },
      {
        name: "TensorFlow",
        image: "/img/skills/tensorflow.svg",
      },
      {
        name: "Keras",
        image: "/img/skills/keras.svg",
      },
      {
        name: "Jupyter",
        image: "/img/skills/jupyter.svg",
      },
      {
        name: "Kaggle",
        image: "/img/logos/kaggle2.webp",
      },
      // {
      //   name: "Google Colab",
      //   image:
      //     "https://assets.stickpng.com/images/63c2e4c9c4baad4ce22bf9ef.png",
      // },
      {
        name: "Sk Learn Kit",
        image: "/img/skills/sklearn.svg",
      },
      {
        name: "Pandas",
        image: "/img/skills/pandas.svg",
      },
      {
        name: "PyTorch",
        image: "/img/skills/pytorch.svg",
      },
    ],
  },
  {
    title: "Others",
    skills: [
      {
        name: "Git",
        image: "/img/skills/git.svg",
      },
      {
        name: "GitHub",
        image: "/img/skills/github.svg",
      },

      {
        name: "VS Code",
        image: "/img/skills/vscode.svg",
      },
      {
        name: "Postman",
        image: "/img/skills/postman.svg",
      },
      {
        name: "Linux",
        image: "/img/skills/linux.svg",
      },
      {
        name: "C",
        image: "/img/skills/c.svg",
      },
      {
        name: "C++",
        image: "/img/skills/cpp.svg",
      },
      {
        name: "LaTeX",
        image: "/img/skills/latex.svg",
      },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: "/img/logos/ejust.webp",
    role: "Teaching Assistant (Full-time)",
    company: "Egypt-Japan University of Science and Technology - E-JUST",
    date: "Oct 2025 - Present",
    desc: "Full-time Teaching Assistant at E-JUST, supporting computer science courses by guiding students, running labs and tutorials, and grading assignments with personalized feedback.",
    skills: ["Collaboration", "Communication", "Teaching", "Technical Support"],
  },
  {
    id: 1,
    img: "/img/logos/gamiviz.webp",
    role: "Full Stack Engineer",
    company: "Gamivize",
    date: "Oct 2025 - Aug 2026",
    desc: "Worked as a Full Stack Engineer at Gamivize, building and maintaining web application features across the frontend and backend.",
    skills: ["Prisma", "NestJS", "TypeScript", "React Js", "PostgreSQL"],
  },
  {
    id: 2,
    img: "/img/logos/smart-scientific-solutions.webp",
    role: "Odoo Developer",
    company: "Smart Scientific Solutions",
    date: "Aug 2025 - Present",
    desc: "Building and customizing Odoo modules for clients, mostly in healthcare: clinic and hospital management systems (bookings, insurance, cashier, lab). I also work on HR, payroll and inventory, and review production code.",
    skills: ["Odoo", "Python", "OOP", "XML", "Odoo OWL"],
  },
  {
    id: 3,
    img: "/img/logos/smart-scientific-solutions.webp",
    role: "Odoo Developer Intern",
    company: "Smart Scientific Solutions",
    date: "Mar 2025 - Jul 2025",
    desc: "Internship focused on Odoo development at Smart Scientific Solutions, which led to my current Odoo Developer role.",
    skills: ["Odoo", "Python", "OOP", "XML", "Odoo OWL"],
  },
  {
    id: 4,
    img: "/img/logos/route.webp",
    role: "Backend Developer Trainee",
    company: "Route",
    date: "Oct 2024 - Mar 2025",
    desc: "Backend development training at Route, covering server-side programming, APIs and databases.",
    skills: ["Backend Development", "Node Js", "Databases"],
  },
  {
    id: 5,
    img: "/img/logos/itida.webp",
    role: "Cyber Security Trainee",
    company: "ITIDA - Information Technology Industry Development Agency",
    date: "Jul 2024 - Aug 2024",
    desc: "Cyber security training program run by the Information Technology Industry Development Agency (ITIDA).",
    skills: ["Cyber Security"],
  },
  {
    id: 6,
    img: "/img/logos/self-emplyed.webp",
    role: "Web Developer",
    company: "Freelancer - Self employed",
    date: "Apr 2024 - Nov 2024",
    desc: "Worked as a self-employed web developer, building websites and web applications for clients.",
    skills: ["Web Development", "React Js", "JavaScript"],
  },
  {
    id: 7,
    img: "/img/logos/ejust.webp",
    role: "Teaching Assistant (Part-time)",
    company: "Egypt-Japan University of Science and Technology - E-JUST",
    date: "Apr 2024 - Sep 2025",
    desc: "In my part-time role as a Teaching Assistant (TA), I navigated the dynamic realm of computer science education with passion and purpose. Guiding students through intricate concepts, from debugging code to exploring algorithmic principles, I fostered an environment where learning thrived. Grading assignments was not just about assessment but about nurturing growth through personalized feedback, ensuring each student's journey was supported and enriched. As a TA, I embraced the opportunity to empower future tech leaders, one classroom session at a time.",
    skills: [
      "Collaboration",
      "Communication",
      "Adaptability",
      "Technical Support",
    ],
  },

  {
    id: 8,
    img: "/img/logos/digital_egypt_pioneers_initiative_depi_logo.webp",
    role: "Machine Learning Trainee",
    company: "Digital Egypt Pioneers Initiative - DEPI",
    date: "Apr 2024 - Oct 2024",
    desc: "In this training, I dove into machine learning, deep learning, and generative AI models. I learned to use tools like MLflow and Hugging Face for managing machine learning operations. Hands-on projects included building Generative Adversarial Networks (GANs) and working with attention models for natural language processing. It was a practical journey that deepened my understanding and skills in cutting-edge data science techniques.",
    skills: [
      "Generative Neural Networks",
      "TensorFlow",
      "Machine Learning",
      "Deep Learning",
      "Neural Networks and Deep Learning",
      "Kaggle",
      "Keras",
    ],
  },
  {
    id: 9,
    img: "/img/logos/NTI.webp",
    role: "Frontend Developer Intern",
    company: "NTI - National Telecommunication Institute",
    date: "Oct 2023 - Nov 2023",
    desc: "During this training, I gained practical experience with HTML5, CSS3, and JavaScript, specializing in developing responsive web pages that seamlessly adapt to different devices. Using Bootstrap, I enhanced interactivity and user-friendliness, solidifying my understanding of web development principles and responsive design techniques. This training equipped me with the skills needed to confidently undertake diverse web development projects.",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
  {
    id: 10,
    img: "/img/logos/ALX.webp",
    role: "Machine Learning Intern",
    company:
      "Summer Training at Alexandria University - Under Supervision of Prof. Marwan Torki",
    date: "Jul 2023 - Sep 2023",
    desc: "During this internship, I completed the Deep Learning Specialization on Coursera, mastering fundamental concepts, neural networks, and practical machine learning applications across five comprehensive courses. Additionally, I applied this knowledge in the Ultrasound Nerve Segmentation competition on Kaggle, successfully identifying nerve structures in ultrasound images of the neck. This experience not only enhanced my deep learning skills but also demonstrated my ability to solve real-world medical imaging challenges, showcasing proficiency in both learning and applying advanced AI techniques.",
    skills: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Kaggle",
      "Keras",
      "Machine Learning",
      "Deep Learning",
    ],
  },
  {
    id: 11,
    img: "/img/logos/smart_system_logo.webp",
    role: "Software Engineer Intern",
    company: "Smart System - IT Company",
    date: "Jul 2022 - Oct 2022",
    desc: "During this internship, I gained hands-on expertise in designing Entity-Relationship Diagrams (ERD) using IBM Cognos Framework Manager, implementing IBM Maximo for Enterprise Asset Management (EAM), and crafting SQL-based queries with IBM Cognos Analytics 11.0. I contributed to the HCWW project by developing analytics reports that enhanced operational efficiencies and provided actionable insights, showcasing my ability to apply theoretical knowledge to real-world challenges in data management and analytics.",
    skills: [
      "IBM Cognos Analytics",
      "IBM Maximo",
      "Database Management",
      "SQL",
      "Entity-Relationship Diagrams - ERD",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: "/img/logos/ejust.webp",
    school:
      "Egypt-Japan University of Science and Technology, Alexandria, Egypt",
    date: "Sep 2025 - Present",
    grade: " In progress",
    desc: "Master's studies in Computer Science and Engineering at the Egypt-Japan University of Science and Technology (E-JUST).",
    degree: "Master's degree, Computer Science and Engineering",
  },
  {
    id: 1,
    img: "/img/logos/ejust.webp",
    school:
      "Egypt-Japan University of Science and Technology, Alexandria, Egypt",
    date: "Sep 2019 - Feb 2024",
    grade: " 3.02 / 4.00 GPA (Very Good)",
    desc: "I graduated from the Egypt-Japan University of Science and Technology (E-JUST) in Computer Science and Engineering (CSE) in 2024 have a GPA of 3.02 (VeryGood). I have taken courses in Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks, among others.",
    degree: "Bachelor of Sciences - B.Sc, Computer Science and Engineering",
  },
  {
    id: 2,
    img: "/img/logos/victory_college-removebg-preview.webp",
    school: "Victoria College, Alexandria, Egypt",
    date: "Sep 2005 - Aug 2019",
    grade: " 93.9%",
    desc: "I completed my high school education at Victoria College in Alexandria, Egypt, where I concentrated on Mathematics, finishing my entire school journey at this school. I graduated with grade of 93.9%.",
    degree:
      "General Certificate of Secondary Education -GCSE, Mathematics Division",
  },
];

export const TimeLineData = [
  { year: 2017, text: "Started my journey" },
  { year: 2018, text: "Worked as a freelance developer" },
  { year: 2019, text: "Founded JavaScript Mastery" },
  { year: 2020, text: "Shared my projects with the world" },
  { year: 2021, text: "Started my own platform" },
];

export const projects = [
  {
    id: 1,
    title: "FlowDesk",
    description:
      "Custom Odoo 19 module built from real client needs. It covers business operations from lead to paid invoice across CRM, Sales, Purchase, Inventory, Accounting, HR, Helpdesk and Fleet.",
    image: "/img/projects/flowdesk.webp",
    still: "/img/projects/flowdesk-still.webp",
    tags: ["Odoo 19", "Python", "XML", "OOP"],
    github: "https://github.com/SamyShaawat/flowdesk",
    webapp: "",
    date: "Jul 2026",
    category: "Odoo Modules",
  },
  {
    id: 2,
    title: "Hospital Management System",
    description:
      "A custom Odoo module for managing hospital operations, including patient records, appointments, and medical history.",
    image: "/img/projects/my_hospital.webp",
    tags: ["Odoo", "Python", "XML", "OOP"],
    github: "https://github.com/SamyShaawat/my_hospital",
    webapp: "",
    date: "Aug 2025",
    category: "Odoo Modules",
  },
  {
    id: 3,
    title: "CuraLink Dashboard",
    description:
      "A modern, responsive React application that provides a clean and intuitive interface for a healthcare network management system.",
    image: "/img/projects/curalink.webp",
    still: "/img/projects/curalink-still.webp",
    tags: ["React JS", "TypeScript", "Dashboard"],
    github: "https://github.com/SamyShaawat/curalink",
    webapp: "https://samyshaawat.github.io/curalink/",
    date: "Mar 2026",
    category: "Web App",
  },
  {
    id: 4,
    title: "Class Tracker",
    description:
      "A simple and responsive Student List application built with React and TypeScript. Easily manage and display student records with a clean UI and modular code structure.",
    image: "/img/projects/class-tracker.webp",
    still: "/img/projects/class-tracker-still.webp",
    tags: ["React JS", "TypeScript"],
    github: "https://github.com/SamyShaawat/Class-Tracker",
    webapp: "",
    date: "May 2025",
    category: "Web App",
  },
  {
    id: 5,
    title: "BCME - Marine Electronics Platform",
    description:
      "Platform for BC Marine Electronics Inc., providing GMDSS & NAVCOM services for the maritime industry, as required by ships' classification societies, recognized organizations, and flag states.",
    image: "/img/projects/bcme.webp",
    still: "/img/projects/bcme-still.webp",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "", // private repo
    webapp: "https://www.img-bcme.com/",
    date: "Mar 2024",
    category: "Company Website",
  },
  {
    id: 6,
    title: "Nofa Floors",
    description:
      "Website for Nofa Floors, a wood flooring company founded in 1950 in Downtown Alexandria that emphasizes the artistry of wood flooring.",
    image: "/img/projects/nofafloor.webp",
    still: "/img/projects/nofafloor-still.webp",
    tags: ["JavaScript", "Web Development"],
    github: "", // private repo
    webapp: "https://nofafloor.rowad.com/",
    date: "Jul 2024",
    category: "Company Website",
  },
  {
    id: 7,
    title: "URL Phishing Detection Using LLaMA-2",
    description:
      "A URL phishing detection model built on Meta AI's LLaMA-2 large language model, identifying malicious links disguised as legitimate websites.",
    image: "/img/projects/phishing.webp",
    tags: ["Python", "LLaMA-2", "Machine Learning", "Jupyter"],
    github:
      "https://github.com/SamyShaawat/URL-Phishing-Detection-Using-LLaMA-2",
    webapp: "",
    date: "Dec 2023",
    category: "Machine Learning",
  },
  {
    id: 8,
    title: "Network Analysis of the Egyptian Reddit Community",
    description:
      "Analyzes the network structure and dynamics of Reddit users who follow Egyptian subreddits, using a network built from 23,185 usernames and 105 subreddits.",
    image: "/img/projects/network.webp",
    tags: ["Python", "Network Analysis", "Data Science", "Jupyter"],
    github:
      "https://github.com/SamyShaawat/Network-Analysis-of-the-Egyptian-Reddit-Community",
    webapp: "",
    date: "May 2023",
    category: "Machine Learning",
  },
  {
    id: 9,
    title: "Saraha - Anonymous Messaging",
    description:
      "An anonymous messaging platform for honest feedback and private communication. Full-stack Nx monorepo with NestJS, React, Prisma and PostgreSQL.",
    image: "/img/projects/saraha.webp",
    still: "/img/projects/saraha-still.webp",
    tags: ["NestJS", "React JS", "Prisma", "PostgreSQL", "Nx"],
    github: "https://github.com/SamyShaawat/Saraha",
    webapp: "",
    date: "Apr 2026",
    category: "Web App",
  },
  {
    id: 10,
    title: "Intertek Group Website",
    description:
      "Website for Intertek Group, built in an Nx workspace with TypeScript.",
    image: "/img/projects/intertek.webp",
    still: "/img/projects/intertek-still.webp",
    tags: ["TypeScript", "Nx", "React JS"],
    github: "", // private repo
    webapp: "https://intertekgroup.org/",
    date: "Jun 2026",
    category: "Company Website",
  },
  {
    id: 11,
    title: "Rowad for Software Development",
    description:
      "Website for Rowad Tech Company, which offers reliable and secure website hosting, development and deployment of responsive websites, and digital marketing strategies.",
    image: "/img/projects/rowad.webp",
    still: "/img/projects/rowad-still.webp",
    tags: ["TypeScript", "Web Development"],
    github: "", // private repo
    webapp: "https://rowad.com/",
    date: "Jun 2024",
    category: "Company Website",
  },
  {
    id: 12,
    title: "ClassCraft - Education Management",
    description:
      "An Odoo module for schools and training centers, covering enrollment to graduation in one place. Built from practice tasks written like real client requests.",
    image: "/img/projects/classcraft.webp",
    tags: ["Odoo", "Python", "XML", "OOP"],
    github: "https://github.com/SamyShaawat/classcraft",
    webapp: "",
    date: "Jul 2026",
    category: "Odoo Modules",
  },
  {
    id: 13,
    title: "CarePulse - Clinic Management",
    description:
      "An Odoo module for clinics and hospitals, from patient to payment. Built from practice tasks written like real client requests.",
    image: "/img/projects/carepulse.webp",
    tags: ["Odoo", "Python", "XML", "OOP"],
    github: "https://github.com/SamyShaawat/carepulse",
    webapp: "",
    date: "Jul 2026",
    category: "Odoo Modules",
  },
  {
    id: 14,
    title: "KeyNest - Real Estate Management",
    description:
      "An Odoo module for real estate agencies, from listing to closed deal. Built from practice tasks written like real client requests.",
    image: "/img/projects/keynest.webp",
    tags: ["Odoo", "Python", "XML", "OOP"],
    github: "https://github.com/SamyShaawat/keynest",
    webapp: "",
    date: "Jul 2026",
    category: "Odoo Modules",
  },
  {
    id: 15,
    title: "Optical Shop Management System",
    description: "An optical shop management system built with Python.",
    image: "/img/projects/optical.webp",
    still: "/img/projects/optical-still.webp",
    tags: ["Python"],
    github: "https://github.com/SamyShaawat/Optical-Shop-Management-System",
    webapp: "",
    date: "Jun 2024",
    category: "Desktop App",
  },
  {
    id: 16,
    title: "Pharmacy Management System",
    description:
      "A pharmacy management system built with Python and a Tkinter GUI.",
    image: "/img/projects/pharmacy.webp",
    still: "/img/projects/pharmacy-still.webp",
    tags: ["Python", "Tkinter"],
    github: "https://github.com/SamyShaawat/Pharmacy-Management-System",
    webapp: "",
    date: "Dec 2022",
    category: "Desktop App",
  },
  {
    id: 17,
    title: "Preview Mode for Odoo",
    description:
      "See what a button click will do before it does it: an Odoo popup showing what is created, changed or deleted, and where. Nothing is saved until you run it.",
    image: "/img/projects/preview-mode.webp",
    still: "/img/projects/preview-mode-still.webp",
    tags: ["Odoo", "Python", "JavaScript", "XML"],
    github: "https://github.com/SamyShaawat/preview_mode",
    webapp: "",
    date: "Nov 2026",
    category: "Odoo Modules",
  },
  {
    id: 18,
    title: "Engineering Audit Skill",
    description:
      "A skill for AI coding agents that maps a codebase, checks only the engineering fundamentals it needs, from 35 items covering 107 topics, and turns each gap into its own pull request.",
    image: "/img/projects/engineering-audit.webp",
    still: "/img/projects/engineering-audit-still.webp",
    tags: ["AI Agents", "Claude Code", "Python"],
    github: "https://github.com/SamyShaawat/engineering-audit-skill",
    webapp: "",
    date: "Dec 2026",
    category: "AI Tools",
  },
  {
    id: 19,
    title: "Al Masry Office",
    description:
      "Website for Al Masry Office for Industrial Services in Alexandria, covering hydraulic, pneumatic and sealing systems.",
    image: "/img/projects/almasry.webp",
    still: "/img/projects/almasry-still.webp",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "", // private repo
    webapp: "https://almasry-office.com/",
    date: "Dec 2026",
    category: "Company Website",
  },
  {
    id: 20,
    title: "Portfolio",
    description:
      "This website. A responsive portfolio built with React and TypeScript, deployed automatically with GitHub Actions.",
    image: "/img/projects/portfolio.webp",
    still: "/img/projects/portfolio-still.webp",
    tags: ["React JS", "TypeScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/SamyShaawat/portfolio",
    webapp: "https://samy.rowad.com/",
    date: "Jul 2024",
    category: "Web App",
  },
  {
    id: 21,
    title: "Job Search App",
    description:
      "Lets users search for jobs in their field, with company profiles, applications, authentication and real-time chat. Built with Node.js, Express, MongoDB, GraphQL and Socket.io.",
    image: "/img/projects/jobsearch.webp",
    still: "/img/projects/jobsearch-still.webp",
    tags: ["Node Js", "Express", "MongoDB", "GraphQL", "React JS"],
    github: "https://github.com/SamyShaawat/JobSearchApp",
    webapp: "",
    date: "Feb 2025",
    category: "Web App",
  },
  {
    id: 22,
    title: "Real Estate Marketplace",
    description:
      "A marketplace for listing properties for sale or rent, with email and Google sign-in, user profiles and image uploads.",
    image: "/img/projects/realestate.webp",
    still: "/img/projects/realestate-still.webp",
    tags: ["React JS", "Redux", "Node Js", "MongoDB", "Firebase"],
    github: "https://github.com/SamyShaawat/Real-Estate-Market-Place",
    webapp: "",
    date: "Jan 2024",
    category: "Web App",
  },
  {
    id: 23,
    title: "Toys Shop",
    description:
      "An e-commerce store for toys with sign-up and login, search, brand and price filters, product details and a shopping cart.",
    image: "/img/projects/toys.webp",
    still: "/img/projects/toys-still.webp",
    tags: ["React JS", "Node Js", "Express", "MySQL"],
    github: "https://github.com/SamyShaawat/Toys-Shop-Website",
    webapp: "",
    date: "Jan 2023",
    category: "Web App",
  },
  {
    id: 24,
    title: "Calculator",
    description:
      "A desktop calculator built with Python and Tkinter, with keyboard support plus square and square root.",
    image: "/img/projects/calculator.webp",
    still: "/img/projects/calculator-still.webp",
    tags: ["Python", "Tkinter"],
    github: "https://github.com/SamyShaawat/Calculator-GUI-Tkinter",
    webapp: "",
    date: "Jun 2023",
    category: "Desktop App",
  },
  {
    id: 25,
    title: "Banking System",
    description:
      "Bank account management in Python, with several account types, deposits, withdrawals, transfers and error handling.",
    image: "/img/projects/banking.webp",
    still: "/img/projects/banking-still.webp",
    tags: ["Python", "OOP"],
    github: "https://github.com/SamyShaawat/Banking-System",
    webapp: "",
    date: "Jun 2024",
    category: "Learning",
  },
  {
    id: 26,
    title: "LeetCode Answers",
    description:
      "My solutions to LeetCode problems, including the daily questions, written in Python.",
    image: "/img/projects/leetcode.webp",
    still: "/img/projects/leetcode-still.webp",
    tags: ["Python", "Algorithms", "Data Structures"],
    github: "https://github.com/SamyShaawat/LeetCode-Answers",
    webapp: "",
    date: "Dec 2023",
    category: "Learning",
  },
  {
    id: 27,
    title: "Route Node.js Training",
    description:
      "Practices, tasks, assignments and projects from the Node.js track at Route.",
    image: "/img/projects/route-training.webp",
    still: "/img/projects/route-training-still.webp",
    tags: ["Node Js", "JavaScript"],
    github: "https://github.com/SamyShaawat/Route-Node.js-Training",
    webapp: "",
    date: "Dec 2024",
    category: "Learning",
  },
];

export const menuItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
];

export const googleScholar =
  "https://scholar.google.com/citations?user=jQpkdPwAAAAJ&hl=en";

export const publications = [
  {
    title: "Network Analysis of the Egyptian Reddit Community",
    venue:
      "20th International Conference on Informatics in Control, Automation and Robotics (ICINCO 2023)",
    date: "Nov 4, 2023",
    description:
      "This paper presents a network analysis of the Reddit community focused on Egypt. We collected and constructed a comprehensive dataset consisting of 23,185 users and 105 Egyptian subreddits, then analyzed its structure and dynamics through network analysis.",
    link: "https://www.scitepress.org/PublicationsDetail.aspx?ID=wIc6do3deu0%3d&t=1",
    github:
      "https://github.com/SamyShaawat/Network-Analysis-of-the-Egyptian-Reddit-Community",
    authors: [
      { name: "Samy Shaawat", image: "/img/authors/samy.webp", link: "https://www.linkedin.com/in/samyshaawat/" },
      { name: "Mina Thabet", image: "/img/authors/mina.webp", link: "https://www.linkedin.com/in/mina-thabet-0b325b200/" },
      { name: "Adham Hammad", image: "/img/authors/adham.webp", link: "https://www.linkedin.com/in/adhamhammad/" },
      { name: "Kareem Farhat", image: "/img/authors/kareem.webp", link: "https://www.linkedin.com/in/kareem-farhat-23640b207/" },
      { name: "Walid Gomaa", image: "/img/authors/walid.webp", link: "https://www.linkedin.com/in/walid-gomaa-40a45926/" },
    ],
  },
];
