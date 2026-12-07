export const profile = {
  name: 'Sharad Krishna Singh',
  role: 'Computer Science & Engineering · AI & ML',
  intro:
    'I’m a Computer Science & Engineering student specializing in AI & ML, with hands-on experience in full-stack development and AI evaluation. I’m currently building Growing Chapter, a platform designed to help schools support student growth at scale. I want to create practical products that solve real problems for thousands of learners and the organizations around them.',
  image: 'images/profile.png',
  imageAlt: 'Illustration of a lone figure looking out over the sea at sunset',
  resume: 'resume.pdf',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Sharad64i' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sharad-krishna-singh-4376212a1' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Shara64e/' },
  { label: 'X', href: 'https://x.com/Sharad64e' },
];

export const email = 'sharad64e@gmail.com';

export const navItems = [
  { label: 'About', href: '#/about', page: 'about' },
  { label: 'Skills', href: '#/skills', page: 'skills' },
  { label: 'Projects', href: '#/projects', page: 'projects' },
  { label: 'Experience', href: '#/experience', page: 'experience' },
  { label: 'Contact', href: '#/contact', page: 'contact' },
];

export const skills = [
  {
    group: 'Languages',
    items: ['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
    images: [
      { src: 'images/character-collection/shinchan_studying.svg', alt: 'Character studying' },
      { src: 'images/character-collection/blond_warrior_sunset.svg', alt: 'Warrior at sunset' },
    ],
  },
  {
    group: 'AI & Generative AI',
    items: ['LLMs', 'Prompt Engineering', 'RAG', 'LangChain', 'LangGraph', 'AI Agents', 'Tool Calling', 'Embeddings', 'Semantic Search'],
    images: [
      { src: 'images/character-collection/batman_silhouette.svg', alt: 'Batman silhouette' },
      { src: 'images/character-collection/tom_gangster.svg', alt: 'Tom in a gangster outfit' },
    ],
  },
  {
    group: 'Vector Databases & Search',
    items: ['ChromaDB', 'FAISS', 'Vector Search', 'Similarity Search'],
    images: [
      { src: 'images/character-collection/white_dog_with_flowers.svg', alt: 'White dog holding flowers' },
    ],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT Authentication'],
    images: [
      { src: 'images/character-collection/blond_cloaked_warrior.svg', alt: 'Cloaked warrior' },
      { src: 'images/character-collection/tom_and_jerry.svg', alt: 'Tom and Jerry' },
    ],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'Redis'],
    images: [
      { src: 'images/character-collection/snoopy_on_doghouse.svg', alt: 'Snoopy on a doghouse' },
    ],
  },
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS'],
    images: [
      { src: 'images/character-collection/illustrator_girl.svg', alt: 'Illustrator character' },
      { src: 'images/character-collection/snoopy_front.svg', alt: 'Snoopy portrait' },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Git', 'GitHub', 'CI/CD'],
    images: [
      { src: 'images/character-collection/ice_bear_with_coffee.svg', alt: 'Ice Bear with coffee' },
      { src: 'images/character-collection/ramen_shop_customer.svg', alt: 'Ramen shop visitor' },
    ],
  },
];

export const projects = [
  {
    title: 'Growing Chapter',
    subtitle: 'Learning Journey & School Management Platform',
    status: 'In progress',
    description:
      'An educational technology platform for Classes 1–12, designed to bridge traditional school administration and personalized student development. It brings academic operations, intelligent learning assistance, and student progress monitoring into one connected ecosystem.',
    image: 'images/growing-chapter-dashboard.svg',
    imageAlt: 'Concept dashboard connecting learning, wellbeing, and student progress',
    focus: ['Education', 'Personalized learning', 'Academic operations', 'Student development'],
    features: [
      {
        title: 'Personalized Learning & Preparation',
        description: 'Students set academic goals and receive AI-generated preparation roadmaps that break long-term objectives into daily tasks.',
        impact: 'Makes preparation structured, measurable, and accountable.',
      },
      {
        title: 'AI-Powered Student Companion',
        description: 'An interactive AI assistant supports academic questions, personalized guidance, and everyday learning.',
        impact: 'Makes academic assistance more accessible beyond classroom hours.',
      },
      {
        title: 'Centralized Academic Management',
        description: 'Teachers and students share study materials, assignments, exams, marks, and academic records in one workspace.',
        impact: 'Reduces fragmented workflows and improves access to information.',
      },
      {
        title: 'Digital Assessment & Evaluation',
        description: 'Digital answer-sheet submission, scanning, and evaluation workflows keep teachers in the loop.',
        impact: 'Streamlines assessment management and feedback delivery.',
      },
      {
        title: 'Student Performance Intelligence',
        description: 'Progress tracking highlights subject-wise learning gaps and generates performance insights.',
        impact: 'Helps students and educators make informed academic decisions.',
      },
      {
        title: 'Student Well-being',
        description: 'Self-assessment and well-being monitoring add another view of each student’s development.',
        impact: 'Extends student support beyond academic performance alone.',
      },
    ],
    goal: 'Create an ecosystem where schools manage more efficiently and students receive the guidance, structure, and support needed to grow.',
    links: [],
  },
  {
    title: 'Pāne&PDF',
    subtitle: 'Privacy-First PDF & Document Studio',
    description:
      'A privacy-first browser studio for creating blank documents and merging, splitting, reordering, annotating, compressing, or converting files. It can turn images into PDFs and export PDF pages as images while keeping files on your device. Background processing helps the editor stay responsive.',
    tech: ['React', 'Vite', 'PDF.js', 'pdf-lib', 'Web Workers', 'IndexedDB'],
    links: [
      { label: 'Live app', href: 'https://pane-and-pdf.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Sharad64i/Pane-and-pdf' },
    ],
  },
];

export const experience = [
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Big Berry Pharma Pvt. Ltd.',
    period: 'May 2026 – June 2026',
    location: 'Remote',
    points: [
      'Built medicine inventory workflows that streamlined stock operations and routine processes.',
      'Developed an AI-powered chatbot for medicine information and company services.',
      'Built Node.js and Express APIs with MongoDB, and connected Next.js product listings to those services.',
    ],
    tech: ['Next.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    role: 'Freelance AI Trainer & Evaluator',
    company: 'Outlier · UserTesting',
    period: '2024 – 2025',
    location: 'Remote',
    points: [
      'Created, recorded, and refined 1,000+ prompts for Grok AI; corrected transcripts and assessed audio quality.',
      'Senior-reviewed 500+ AI responses across accuracy, instruction following, coherence, safety, and quality; averaged 4.6/5.',
      'Reviewed 5,000+ annotation tasks and ran task-based usability tests of web and mobile apps.',
    ],
    tech: ['Prompt Engineering', 'LLM Evaluation', 'Data Annotation', 'Usability Testing'],
  },
];

export const education = [
  {
    school: 'KIET Group of Institutions',
    detail: 'B.Tech in Computer Science & Engineering (AI & ML) · CGPA 8.11/10',
    period: 'Sep 2024 – Jun 2028',
  },
  { school: 'Lucknow Public School', detail: 'Intermediate (Class 12) · 80%', period: '2023' },
];

export const certifications = [
  { name: 'AWS Certified Solutions Architect – Associate', date: 'Oct 2026' },
  { name: 'AWS Certified Cloud Practitioner', date: 'Dec 2025' },
];
