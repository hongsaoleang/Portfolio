export const myInfo = {
  name: "Hong Saoleang",
  title: "Software Engineering",
  about:
    "I am a software engineering student dedicated to building dependable digital systems from the database architecture to the user interface. I specialize in developing full-stack web and mobile solutions, designing normalized database structures, and integrating robust APIs. Additionally, I translate complex enterprise data into actionable business intelligence dashboards using Oracle SQL and Power BI",
};

export const frameworks = [
    { src: '/images/Vue.js.png', alt: 'Vue.js', color: '#42b883' },
    { src: '/images/React.png', alt: 'React', color: '#61dafb' },
    { src: '/images/Laravel.png', alt: 'Laravel', color: '#ff2d20' },
    { src: '/images/Django.png', alt: 'Django', color: '#092e20' },
    { src: '/images/Flutter.png', alt: 'Flutter', color: '#02569b' },
    { src: '/images/Bootstrap.png', alt: 'Bootstrap', color: '#7952b3' },
    { src: '/images/Firebase.png', alt: 'Firebase', color: '#ffca28' }
];

export const languages = [
    { src: '/images/python.png', alt: 'Python', color: '#3776ab' },
    { src: '/images/php.png', alt: 'PHP', color: '#777bb4' },
    { src: '/images/JavaScript.png', alt: 'JavaScript', color: '#f7df1e' },
    { src: '/images/c-.png', alt: 'C++', color: '#00599c' },
    { src: '/images/c-sharp.png', alt: 'C#', color: '#239120' },
    { src: '/images/oracle.png', alt: 'Oracle', color: '#f80000' }
];

export const ideTools = [
    { src: '/images/Visual_Studio_Code.png', alt: 'VS Code' },
    { src: '/images/IntelliJ_IDEA.png', alt: 'IntelliJ' },
    { src: '/images/Android_Studio.png', alt: 'Android Studio' },
    { src: '/images/GitHub.png', alt: 'GitHub' },
    { src: '/images/Figma.png', alt: 'Figma' }
];

export const studyJourney = [
  {
    date: "Oct 2024",
    title: "Academic Excellence",
    highlight: "BACII Grade A",
    desc: "Crossed the high school finish line by achieving a Grade A on the national BACII examination, a milestone that opened every door that followed.",
    skills: ["Discipline", "Academic focus", "Problem solving"]
  },
  {
    date: "Dec 2024",
    title: "University Foundations",
    highlight: "Computer Science & Engineering",
    desc: "Stepped into ACLEDA University of Business to pursue Computer Science & Engineering, writing my first lines of code and building a professional software engineering mindset.",
    skills: ["Programming basics", "Algorithms", "Engineering mindset"]
  },
  {
    date: "Jan 2025",
    title: "Multilingual & Communication Training",
    highlight: "English and Mandarin Chinese",
    desc: "Enrolled at Spring Education School for advanced English and began Mandarin Chinese at Stanford American School, improving communication alongside technical growth.",
    skills: ["English", "Mandarin", "Presentation"]
  },
  {
    date: "Feb 2025",
    title: "Enterprise IT Support Internship",
    highlight: "ACLEDA University of Business",
    desc: "Joined ACLEDA University of Business as an IT Support Intern, gaining hands-on experience with network troubleshooting, hardware maintenance, and live corporate technology operations.",
    skills: ["Network support", "Hardware systems", "User support"]
  },
  {
    date: "Dec 2025 - May 2026",
    title: "Professional Mobile & Web Training",
    highlight: "ETEC Center",
    desc: "Completed intensive hands-on training in cross-platform mobile development with Flutter and enterprise web application development with Laravel.",
    skills: ["Flutter", "Laravel", "API integration"]
  },
  {
    date: "Present",
    title: "Full-Stack & Payment System Engineering",
    highlight: "Enterprise backend and KHQR payment systems",
    desc: "Continuing through self-learning to master Spring Boot, Node.js, and Django backends while building interactive frontends with React and Vue.js. Successfully engineered local financial solutions by integrating the dynamic Bakong KHQR payment API system.",
    skills: ["Spring Boot", "Node.js", "Django", "Vue.js", "React", "Bakong KHQR"]
  },
  {
    date: "Present",
    title: "Database Design & Business Intelligence",
    highlight: "Oracle, normalization, and Power BI dashboards",
    desc: "Practicing software engineering beyond coding by designing normalized relational databases, writing SQL queries, working with Oracle, and preparing business reports in Power BI with graph and chart dashboards for clearer decision-making.",
    skills: ["Database normalization", "Oracle SQL", "ERD design", "Power BI", "Charts", "Reports"]
  }
];

export const GPA = [
  { id: "y1s1", semester: "Year 1 - Sem 1", score: "3.60", image: "/gpa/Y1S1.png" },
  { id: "y1s2", semester: "Year 1 - Sem 2", score: "2.80", image: "/gpa/Y1S2.png" },
  { id: "y2s1", semester: "Year 2 - Sem 1", score: "4.00", image: "/gpa/Y2S1.png" },
  { id: "y2s2", semester: "Year 2 - Sem 2", score: "4.00", image: "/gpa/Y2S2.png" },
  // Add more as you go...
];
export const myProjects = [
  {
    id: 1,
    name: "Android E-Commerce App",
    tech: ["Kotlin", "Jetpack Compose", "Bakong KHQR", "Android"],
    desc: "A native Android application for seamless online shopping, engineered with Jetpack Compose for modern UI components and integrated with the Bakong KHQR API for instant scan-to-pay functionality.",
    link: "#",
    repository: "https://github.com/hongsaoleang/E-Commerce.git",
  },
  {
    id: 2,
    name: "Mobile App Cross Platform",
    tech: ["Flutter", "Dart", "Firebase", "Laravel"],
    desc: "Seamless cross-platform experience with real-time database synchronization.",
    link: "#",
    repository: "https://github.com/hongsaoleang/Final-ETEC-App-Customer.git",
  },
  {
    id: 3,
    name: "Vuejs Authenticantion",
    tech: ["Vue.js", "API", "Postman"],
    desc: "Seamless cross-platform experience with real-time database synchronization.",
    link: "#",
    repository: "https://github.com/hongsaoleang/Vuejs-API.git",
  },
  {
    id: 4,
    name: "Oracle Analytics Dashboard",
    tech: ["Oracle", "SQL", "Power BI", "Data Modeling"],
    desc: "Designed a normalized Oracle database, prepared SQL datasets, and built Power BI chart dashboards to show business performance, trends, and report insights.",
    link: "#",
    repository: "#",
  },
  {
    id: 5,
    name: "Web Design",
    tech: ["HTML", "CSS3", "Bootstrap"],
    desc: "Responsive product website focused on clean layout, reusable components, and user-friendly presentation for selling products online.",
    link: "#",
    repository: "#",
  },
  {
    id: 6,
    name: "Database Normalization Project",
    tech: ["ERD", "SQL", "Oracle", "Normalization"],
    desc: "Structure raw business data into normalized tables, reduced duplication, defined relationships, and improved query clarity for maintainable database systems.",
    link: "#",
    repository: "#",
  }
];
