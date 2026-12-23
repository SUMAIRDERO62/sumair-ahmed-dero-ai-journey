// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file, not the UI.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sumair Ahmed Dero',
  shortName: 'Sumair Ahmed',
  initials: 'SD',
  role: 'AI/ML Developer',
  headline: 'AI/ML Developer | Python, NLP & Computer Vision | AI Research',
  tagline:
    'Building intelligent systems that move from research to real-world software.',
  email: 'sumairdero62@gmail.com',
  location: 'Hyderabad, Sindh, Pakistan',
  github: 'SUMAIRDERO62',
  githubUrl: 'https://github.com/SUMAIRDERO62',
  linkedinUrl: 'https://www.linkedin.com/in/sumair-ahmed-dero-70ba852a0',
  // GitHub avatar — falls back to initials if it fails to load.
  // To use your own photo instead: put it in /public/Profileimage.jpeg and set avatar: '/Profileimage.jpeg'
  avatar: 'https://avatars.githubusercontent.com/u/189377018?v=4',
};

export const resumes = [
  {
    title: 'AI / ML Engineer',
    audience: 'AI engineering roles',
    description: 'Python, machine learning, APIs, software engineering, research and selected AI projects.',
    file: '/Sumair_Ahmed_Dero_AI_ML_Resume_2027.pdf',
    filename: 'Sumair_Ahmed_Dero_AI_ML_Resume_2027.pdf',
    primary: true,
  },
  {
    title: 'AI Research & NLP',
    audience: 'Research and language technology',
    description: 'Applied AI research, the co-authored MLOps paper, Sindhi NLP and research-oriented projects.',
    file: '/Sumair_Ahmed_Dero_AI_Research_NLP_Resume_2027.pdf',
    filename: 'Sumair_Ahmed_Dero_AI_Research_NLP_Resume_2027.pdf',
  },
  {
    title: 'Computer Vision',
    audience: 'Computer vision and deep learning',
    description: 'Object detection, face recognition, CNNs, PyTorch, OpenCV and vision projects.',
    file: '/Sumair_Ahmed_Dero_Computer_Vision_Resume_2027.pdf',
    filename: 'Sumair_Ahmed_Dero_Computer_Vision_Resume_2027.pdf',
  },
  {
    title: 'Data Science Intern',
    audience: 'Data and analytics internships',
    description: 'Python, SQL, data analysis, predictive modeling, REST APIs and tested applications.',
    file: '/Sumair_Ahmed_Dero_Data_Science_Intern_Resume_2027.pdf',
    filename: 'Sumair_Ahmed_Dero_Data_Science_Intern_Resume_2027.pdf',
  },
];

export const about = {
  summary: [
    'I am a BS Artificial Intelligence student at the University of Sindh, focused on building practical machine-learning systems and learning how to evaluate them responsibly.',
    'My projects span computer vision, NLP, data-driven applications, and AI engineering. I aim to take work beyond a model or notebook by documenting experiments and building usable interfaces, APIs, and tests where they fit.',
    'I am especially interested in low-resource language technology, including Sindhi NLP, and in research-minded AI projects. I am open to internships, research discussions, and thoughtful technical collaboration.',
  ],
  philosophy:
    'Evaluate models responsibly, document experiments, and build usable interfaces, APIs, and tests where they fit.',
  focus: [
    {
      title: 'Machine Learning',
      icon: 'brain',
      desc: 'Scikit-learn, XGBoost, Random Forest and CNN/LSTM models with proper evaluation and testing.',
    },
    {
      title: 'Computer Vision',
      icon: 'cpu',
      desc: 'YOLOv8 detection and tracking, OpenCV pipelines, face recognition and CNN classifiers in PyTorch.',
    },
    {
      title: 'Language AI',
      icon: 'sparkles',
      desc: 'Sindhi text-processing tools, language applications, and research workflows that keep citations connected to sources.',
    },
    {
      title: 'AI Engineering',
      icon: 'server',
      desc: 'Turning experiments into documented applications with APIs, databases, dashboards, and automated tests.',
    },
  ],
  currently: [
    'Building practical, tested and documented AI applications',
    'Improving model evaluation, explainability and deployment workflows',
    'Exploring Microsoft Azure for AI and cloud-based software',
  ],
};

export const research = {
  intro:
    'My current research interests center on language technology for underrepresented languages, especially Sindhi, and on careful evaluation of applied AI systems. I treat the projects below as learning and research work, not as claims of production readiness.',
  methodology: [
    'Define the research question and document the data and assumptions.',
    'Establish a baseline before comparing approaches.',
    'Evaluate with relevant metrics and record limitations.',
    'Keep experiments and implementation details reproducible.',
  ],
  publication: {
    title: 'An Automated Data Quality and Drift Remediation Pipeline for Production Machine Learning Systems',
    citation: 'Spectrum of Engineering Sciences, 4(3), 4935–4956 · 2026',
    role: 'Co-author',
    doi: '10.5281/zenodo.21847973',
    url: 'https://doi.org/10.5281/zenodo.21847973',
  },
  projects: [
    {
      title: 'Sindhi NLP Toolkit (Offline)',
      focus: 'Unicode normalization, tokenization, stopword removal, rule-based stemming and lexicon-based sentiment analysis.',
      url: 'https://github.com/SUMAIRDERO62/Sindhi-nlp-toolkit-offline',
    },
    {
      title: 'FireSight AI',
      focus: 'Research-oriented comparison of U-Net and YOLO11-seg for fire and smoke segmentation.',
      url: 'https://github.com/SUMAIRDERO62/FireSight-AI-Fire-Smoke-Segmentation',
    },
  ],
  interests: [
    'Low-resource NLP (Sindhi)',
    'Text processing & evaluation',
    'Computer vision segmentation',
    'Applied ML experiments',
    'AI system reliability',
    'Explainable & responsible AI',
  ],
};

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'AI / Machine Learning',
    items: [
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'CNN',
      'LSTM',
      'XGBoost',
      'Random Forest',
      'Logistic Regression',
      'Collaborative Filtering',
    ],
  },
  {
    group: 'Computer Vision & NLP',
    items: [
      'OpenCV',
      'YOLOv8',
      'Face Recognition',
      'TF-IDF',
      'Tokenization',
      'Unicode Normalization',
      'Sentiment Analysis',
    ],
  },
  {
    group: 'Data',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Jupyter'],
  },
  {
    group: 'Backend & Databases',
    items: ['Flask', 'FastAPI', 'REST APIs', 'WebSockets', 'SQLite', 'SQLAlchemy', 'PostgreSQL'],
  },
  {
    group: 'Tools & Cloud',
    items: ['Git', 'GitHub Actions', 'Pytest', 'Streamlit', 'Docker', 'VS Code', 'Microsoft Azure (learning)'],
  },
];

export const education = [
  {
    title: 'BS Artificial Intelligence',
    place: 'University of Sindh, Jamshoro',
    date: '2024 – 2027 · Final year, expected graduation 2027',
    desc: 'Current CGPA: 3.32',
  },
  {
    title: 'Associate Degree (A.D.), Arts, Humanities & Social Sciences',
    place: 'Shaheed Benazir Bhutto University',
    date: '2024 – 2026 · Completed',
    desc: '',
  },
  {
    title: 'HSSC — Pre-Engineering',
    place: 'Government Boys Degree College, Shahdadpur',
    date: '2021 – 2023',
    desc: '',
  },
];

export const experience = [
  {
    title: 'AI & ML Intern',
    place: 'Next Gen Software Hub Pvt. Ltd. (Remote)',
    date: 'Oct 2026 – Present',
    desc: 'Applying AI/ML concepts to practical tasks and projects in a structured, mentor-led environment; strengthening Python, analytical and problem-solving skills, documentation and deadline management.',
  },
  {
    title: 'Artificial Intelligence Intern',
    place: 'Syntecxhub (Remote)',
    date: 'Sep 2026 – Present',
    desc: 'Applying AI and ML concepts to real-world projects, building practical projects and following industry-oriented development practices.',
  },
  {
    title: 'Data Science & Analytics Intern',
    place: 'Zidio Development (Remote)',
    date: 'Sep 2026 – Present',
    desc: 'Three-month remote internship applying Python, data analysis, machine learning and AI to real-world data-driven tasks under a technical team.',
  },
  {
    title: 'Data Science Intern',
    place: 'Axlero Innovative Solutions',
    date: 'Sep 2026 – Present',
    desc: 'Collecting, cleaning and analysing datasets, assisting with predictive modelling, writing SQL queries, and building reports and visualisations.',
  },
  {
    title: 'Python Development Intern',
    place: 'Auspify Technologies (Remote)',
    date: 'Sep 2026 – Present',
    desc: 'Python development internship focused on building and shipping practical software.',
  },
  {
    title: 'Python Intern',
    place: 'The Developers Arena (Remote)',
    date: 'Jul 2026 – Jan 2027',
    desc: 'Six-month Python internship working on hands-on development tasks.',
  },
  {
    title: 'Research Assistant',
    place: 'ORIC / BBSHRRDB / PMU, University of Sindh',
    date: 'Apr 2026 – Present',
    desc: 'Supporting applied research under the Office of Research, Innovation & Commercialization; contributing AI-driven methodologies to institutional projects and assisting with data analysis and documentation.',
  },
  {
    title: 'Machine Learning Intern Developer',
    place: 'ARCH Technologies (SAP Consulting Partner)',
    date: 'Dec 2024 – Jan 2025',
    desc: 'Built end-to-end ML models from raw data collection to prediction using Python and Scikit-learn; automated data collection via web scraping and Google Forms, with data cleaning and feature engineering.',
  },
];

export const training = [
  { title: 'AI Intern', place: 'DecodeLabs', date: 'Apr – May 2026' },
  { title: 'Machine Learning Internship', place: 'CodeAlpha', date: 'May – Aug 2025' },
  { title: 'Python Programming Internship', place: 'CodeAlpha', date: 'Jan – Apr 2025' },
  { title: 'Artificial Intelligence Internship', place: 'CodeAlpha', date: 'Feb 2025' },
];

export const certifications = [
  { title: 'Elements of AI Agents', issuer: 'Certificate', date: '', code: '' },
  { title: 'AI Architect — Certificate of Completion', issuer: 'PMU-ORIC, University of Sindh / BBSHRRDB, Phase XIV, Government of Sindh (Batch I)', date: 'Sep 2025 – Mar 2026', code: '' },
  { title: 'Vibe Engineering with AI Agents', issuer: 'Saylani Welfare International Trust / Emra Skills', date: '', code: '' },
  { title: 'Google AI Essentials', issuer: 'Google · Coursera', date: 'Aug 2025', code: '1IHOTLMC2PKG' },
  { title: 'Google Prompting Essentials', issuer: 'Google · Coursera', date: 'Aug 2025', code: '4J7KIYIYMG4I' },
  { title: 'Google IT Automation with Python', issuer: 'Google · Coursera', date: 'Sep 2025', code: '0500PAH8WNFU' },
  { title: 'Google Cybersecurity', issuer: 'Google · Coursera', date: 'Sep 2025', code: 'ABGETF1SRWI4' },
  { title: 'Google UX Design', issuer: 'Google · Coursera', date: 'Sep 2025', code: '62YTVQF1WZ1B' },
];

const gh = (repo) => `https://github.com/SUMAIRDERO62/${repo}`;
// Repos not yet confirmed: open his own GitHub profile filtered by name, so the link always lands on his profile.
const ghFind = (q) => `https://github.com/SUMAIRDERO62?tab=repositories&q=${encodeURIComponent(q)}`;

// category: 'Computer Vision' | 'NLP & GenAI' | 'Machine Learning' | 'Data & Dashboards' | 'Full-Stack & Tools'
export const projects = [
  {
    name: 'Real-Time Vehicle Detection',
    category: 'Computer Vision',
    featured: true,
    priority: 2,
    desc: 'YOLOv8-based vehicle detection, tracking and unique counting, delivered through a Streamlit interface.',
    tags: ['YOLOv8', 'OpenCV', 'Streamlit', 'Python'],
    repo: 'real-time-vehicle-detection',
    url: gh('real-time-vehicle-detection'),
  },
  {
    name: 'Face Recognition Attendance System',
    category: 'Computer Vision',
    featured: true,
    desc: 'Face-recognition attendance with SQLite persistence, duplicate prevention and automated tests.',
    tags: ['Face Recognition', 'SQLite', 'Pytest', 'Python'],
    repo: 'face-recognition-attendance-system',
    url: gh('face-recognition-attendance-system'),
  },
  {
    name: 'Autonomous AI Research Agent',
    category: 'NLP & GenAI',
    featured: true,
    priority: 1,
    desc: 'Research workflow that searches, reads, verifies and cites its sources inside generated reports.',
    tags: ['LLM Agents', 'Web Search', 'Citations', 'Python'],
    repo: 'Autonomous-AI-Research-Agent',
    url: gh('Autonomous-AI-Research-Agent'),
  },
  {
    name: 'Memory Chat AI',
    category: 'NLP & GenAI',
    featured: true,
    desc: 'Conversational AI with long-term memory, personas, streaming responses and token-budget management.',
    tags: ['LLM', 'Streaming', 'Memory', 'Python'],
    repo: 'memory-chat-token-budgeted-ai',
    url: gh('memory-chat-token-budgeted-ai'),
  },
  {
    name: 'Speech Emotion Recognition',
    category: 'Machine Learning',
    featured: true,
    priority: 4,
    desc: 'CNN-LSTM deep-learning model that recognises emotion from audio.',
    tags: ['CNN', 'LSTM', 'Audio', 'Deep Learning'],
    repo: 'speech-emotion-recognition',
    url: gh('speech-emotion-recognition'),
  },
  {
    name: 'AI-Powered Code Review Bot',
    category: 'Full-Stack & Tools',
    featured: true,
    priority: 3,
    desc: 'AST-based static analysis that computes cyclomatic complexity, detects dead code and scores quality, with HTML reports and a Streamlit dashboard.',
    tags: ['AST', 'Pytest', 'Streamlit', 'Python'],
    repo: '-AI-Powered-Code-Review-Bot',
    url: gh('-AI-Powered-Code-Review-Bot'),
  },
  {
    name: 'Studyforge AI',
    category: 'Full-Stack & Tools',
    featured: true,
    desc: 'Full-stack learning platform with authentication, quizzes and AI assistance.',
    tags: ['Full-Stack', 'Auth', 'Quizzes', 'AI'],
    repo: 'Studyforge-AI',
    url: gh('Studyforge-AI'),
  },
  {
    name: 'AI-Powered Resume Builder',
    category: 'NLP & GenAI',
    featured: true,
    desc: 'Constraint-aware AI generation for creating structured, genuinely useful resumes.',
    tags: ['GenAI', 'Prompting', 'Python'],
    repo: 'AI-Powered-Resume-Builder',
    url: gh('AI-Powered-Resume-Builder'),
  },
  {
    name: 'HireLens AI',
    category: 'NLP & GenAI',
    featured: true,
    priority: 5,
    desc: 'Evaluates CVs like a professional recruiter — structured scoring, ATS compatibility analysis, keyword optimisation and actionable feedback.',
    tags: ['NLP', 'ATS', 'Scoring', 'Python'],
    repo: 'HireLens-AI',
    url: gh('HireLens-AI'),
  },
  {
    name: 'Sindhi NLP Toolkit (Offline)',
    category: 'NLP & GenAI',
    featured: true,
    desc: 'Offline NLP toolkit for Sindhi (Perso-Arabic script): Unicode normalisation, tokenisation, stopword removal, rule-based stemming and lexicon-based sentiment — for a language with minimal NLP tooling.',
    tags: ['Low-resource NLP', 'Sindhi', 'Unicode', 'Python'],
    repo: 'Sindhi-nlp-toolkit-offline',
    url: gh('Sindhi-nlp-toolkit-offline'),
  },
  {
    name: 'FireSight AI',
    category: 'Computer Vision',
    featured: true,
    desc: 'Research-oriented fire and smoke segmentation project comparing a two-channel U-Net semantic segmenter with YOLO11-seg; includes a FastAPI backend and React interface for local experimentation.',
    tags: ['U-Net', 'YOLO11-seg', 'PyTorch', 'FastAPI'],
    repo: 'FireSight-AI-Fire-Smoke-Segmentation',
    url: gh('FireSight-AI-Fire-Smoke-Segmentation'),
  },
  {
    name: 'SENTINEL — IoT Traffic Classification',
    category: 'Machine Learning',
    featured: true,
    demo: 'https://io-t-attack-detection.vercel.app/',
    desc: 'Academic network-flow classification project comparing tree-based models on CIC-IoT2023 data, with an XGBoost research dashboard. A prototype for research and demonstration, not a production security system.',
    tags: ['XGBoost', 'CIC-IoT2023', 'Model Evaluation', 'Streamlit'],
    repo: 'IoT_Attack_Detection',
    url: gh('IoT_Attack_Detection'),
  },
  {
    name: 'Wikipedia Knowledge Graph Builder',
    category: 'NLP & GenAI',
    desc: 'Extracts entities from Wikipedia articles, builds semantic knowledge graphs and discovers relationships and degrees of separation between concepts.',
    tags: ['Knowledge Graph', 'Entities', 'NLP', 'Python'],
    repo: 'Wikipedia-Knowledge-Graph-Builder',
    url: gh('Wikipedia-Knowledge-Graph-Builder'),
  },
  {
    name: 'Crop Disease Detection (CNN)',
    category: 'Computer Vision',
    desc: 'PyTorch CNN classifier that detects disease in wheat and cotton crops, with a Streamlit upload-and-predict interface and automated tests.',
    tags: ['PyTorch', 'CNN', 'Streamlit', 'Agriculture'],
    repo: 'Crop-Disease-Detection-CNN',
    url: ghFind('crop'),
  },
  {
    name: 'Product Recommendation Engine',
    category: 'Machine Learning',
    desc: 'Recommender combining collaborative filtering and item-similarity, served through a Flask REST API with a popularity fallback for cold-start users.',
    tags: ['Scikit-learn', 'Flask', 'Collaborative Filtering'],
    repo: 'Product-Recommendation-Engine',
    url: ghFind('recommendation'),
  },
  {
    name: 'Real-Time Stock Price Tracker',
    category: 'Data & Dashboards',
    desc: 'Live stock dashboard with candlestick charts, RSI, moving averages and portfolio tracking using Yahoo Finance data.',
    tags: ['Streamlit', 'Plotly', 'Pandas', 'RSI'],
    repo: 'Real-Time-Stock-Price-Tracker',
    url: gh('Real-Time-Stock-Price-Tracker'),
  },
  {
    name: 'COVID-19 Data Explorer',
    category: 'Data & Dashboards',
    desc: 'Interactive analytics dashboard on the disease.sh API with live data, offline fallback, country comparisons, vaccination analysis and automated tests.',
    tags: ['Streamlit', 'Plotly', 'API', 'Pytest'],
    repo: 'Covid19-data-explorer',
    url: gh('Covid19-data-explorer'),
  },
  {
    name: 'Sales Analytics Dashboard',
    category: 'Data & Dashboards',
    desc: 'Business-intelligence dashboard for KPI tracking, revenue analysis and data visualisation.',
    tags: ['Streamlit', 'Pandas', 'Plotly', 'BI'],
    repo: 'Real-business-intelligence-application',
    url: gh('Real-business-intelligence-application'),
  },
  {
    name: 'SQL Query Optimizer',
    category: 'Full-Stack & Tools',
    desc: 'Analyses queries with EXPLAIN QUERY PLAN to detect anti-patterns and recommend indexes, benchmarking performance before and after.',
    tags: ['SQLite', 'Query Optimisation', 'Python'],
    repo: 'sql-query-optimizer',
    url: ghFind('sql'),
  },
  {
    name: 'Personal Finance Manager',
    category: 'Full-Stack & Tools',
    featured: true,
    priority: 6,
    desc: 'Production-ready command-line app to track income, expenses, budgets and savings goals and generate financial reports.',
    tags: ['SQLAlchemy', 'Pandas', 'CLI', 'Python'],
    repo: 'Personal-Finance-Manager',
    url: gh('Personal-Finance-Manager'),
  },
];

export const categories = [
  'All',
  'Computer Vision',
  'NLP & GenAI',
  'Machine Learning',
  'Data & Dashboards',
  'Full-Stack & Tools',
  'More Work',
];
