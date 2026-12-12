export const PROFILE = {
  name: 'MUTHUKUMAR VIGNESH',
  firstWord: 'MUTHUKUMAR',
  lastWord: 'VIGNESH',
  initials: 'MV',
  role: 'Computer Science & IoT Engineer',
  institution: 'Sri Sai Ram Engineering College',
  location: 'Chennai, India',
  timezone: 'IST (UTC+5:30)',
  degree: 'B.E. Computer Science and Engineering (IoT)',
  yearStanding: 'PRE FINAL YEAR',
  graduationPeriod: '2024 – 2028',
  cgpa: '8.88',
  email: 'muthukumarvignesh1587@gmail.com',
  phone: '+918838990058',
  linkedin:
    'https://www.linkedin.com/in/muthukumar-vignesh-s-085756326?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: 'https://github.com/sec24ci039',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Muthukumar_Vignesh_Resume.pdf',
};

export const HERO_ROTATING_WORDS = ['CONNECT', 'AUTOMATE', 'SENSE', 'SCALE'];

export const HERO_CREDENTIALS = [
  {
    value: '8.88',
    badge: 'CGPA',
    badgeTone: 'bg-[#323232] text-[#fedc00] dark:bg-[#241b4b] dark:text-[#8481f8]',
    title: 'Academic Standing',
    subtitle: 'B.E. CSE (IoT) • PRE FINAL YEAR',
  },
  {
    value: '05+',
    badge: 'BUILT',
    badgeTone: 'bg-[#fedc00] text-[#323232] dark:bg-[#7163f1] dark:text-black',
    title: 'Core Engineering Builds',
    subtitle: 'IoT Hardware, AI & Vision',
  },
];

export const OUTCOME_TAGS = [
  'Embedded IoT',
  'Computer Vision',
  'ESP32 & Arduino',
  'Machine Learning',
  'Cloud Telemetry',
  'OpenCV Pipelines',
  'Full-Stack Web',
  'Core CS & DSA',
];

export const PROJECTS = [
  {
    id: 'signify-smart-glove',
    title: 'Signify — Smart Glove translating hand gestures into real-time speech',
    shortTitle: 'Signify Smart Glove',
    category: 'IoT & Hardware',
    tags: 'ARDUINO, IOT, SENSORS, EMBEDDED SYSTEMS',
    year: '2025',
    featured: true,
    palette: 'from-[#18181b] via-[#241b4b] to-[#09090b]',
    accentHex: '#7163f1',
    tech: ['Arduino', 'IoT', 'Sensors', 'Embedded Systems'],
    summary:
      'Wearable assistive prototype that interprets finger flex gestures and synthesizes clear speech output for non-verbal communication.',
    bullets: [
      'Interprets hand gestures accurately using calibrated flex sensors wired to an embedded microcontroller.',
      'Pairs microcontroller classification logic with audio synthesis modules for real-time speech output.',
    ],
    stats: [
      { value: '2025', label: 'prototype built & pitched at hackathons' },
      { value: '4+', label: 'sensor & audio hardware stages integrated' },
    ],
    architecture: [
      'Flex Sensors → Analog Signal Conditioning',
      'Arduino Microcontroller → Gesture Classification Mapping',
      'Audio Synthesizer Module → Real-Time Speech Output',
    ],
    github: 'https://github.com/sec24ci039',
  },
  {
    id: 'smart-manure-system',
    title: 'Smart IoT Automatic Manure System powered by live soil feedback',
    shortTitle: 'Automatic Manure IoT',
    category: 'IoT & Hardware',
    tags: 'ESP32, IOT, SENSORS, AUTOMATION',
    year: '2025',
    featured: true,
    palette: 'from-[#0b1f1a] via-[#132f28] to-[#09090b]',
    accentHex: '#72e3a1',
    tech: ['IoT', 'ESP32', 'Sensors', 'Automation'],
    summary:
      'Agricultural automation platform using ESP32 telemetry to schedule and dispense nutrients based on real-time soil feedback.',
    bullets: [
      'Automates organic manure dosing to improve agricultural consistency and cut manual field effort.',
      'Uses continuous soil feedback via ESP32 microcontrollers to schedule precision nutrient release.',
    ],
    stats: [
      { value: 'ESP32', label: 'real-time telemetry & actuator controller' },
      { value: '100%', label: 'automated soil-feedback dosing schedule' },
    ],
    architecture: [
      'Soil Condition Sensors → ESP32 Telemetry Node',
      'Threshold & Scheduling Logic → Automated Actuator Control',
      'Precision Nutrient Dosing → Agricultural Field Output',
    ],
    github: 'https://github.com/sec24ci039',
  },
  {
    id: 'heatwave-prediction',
    title: 'Heatwave Prediction Dashboard visualizing climate risk & anomalies',
    shortTitle: 'Heatwave ML Dashboard',
    category: 'AI & Vision',
    tags: 'PYTHON, MACHINE LEARNING, DASHBOARD',
    year: '2025',
    featured: false,
    palette: 'from-[#1f162e] via-[#2b1d42] to-[#09090b]',
    accentHex: '#8481f8',
    tech: ['Python', 'Machine Learning', 'Dashboard'],
    summary:
      'AI forecasting dashboard trained on meteorological records to classify localized heatwave risk and surface temperature trends.',
    bullets: [
      'Trained machine learning models on meteorological data to predict heatwave-prone weather conditions.',
      'Surfaces localized risk levels and climate trend visualizations inside an interactive analytics view.',
    ],
    stats: [
      { value: 'ML', label: 'predictive weather risk modeling pipeline' },
      { value: '2025', label: 'meteorological analytics dashboard built' },
    ],
    architecture: [
      'Meteorological Dataset → Feature Engineering Pipeline',
      'ML Predictive Model → Risk & Anomaly Classification',
      'Interactive Dashboard → Localized Risk Visualization',
    ],
    github: 'https://github.com/sec24ci039',
  },
  {
    id: 'fish-tank-purification',
    title: 'IoT Fish Tank Water Purification & live Blynk cloud alert system',
    shortTitle: 'Aquatic Water Monitor',
    category: 'IoT & Hardware',
    tags: 'ESP32, SENSORS, BLYNK, IOT',
    year: '2024',
    featured: false,
    palette: 'from-[#0f172a] via-[#1e293b] to-[#09090b]',
    accentHex: '#7163f1',
    tech: ['ESP32', 'Sensors', 'Blynk', 'IoT'],
    summary:
      'Continuous aquatic parameter monitor tracking pH, turbidity, and temperature with automated mobile threshold alerts.',
    bullets: [
      'Tracks aquatic water quality metrics (pH, turbidity, temperature) and flags purification cycles automatically.',
      'Streams live telemetry to a Blynk cloud dashboard with instant mobile warning notifications.',
    ],
    stats: [
      { value: '3', label: 'water quality parameters tracked live' },
      { value: 'Blynk', label: 'cloud telemetry & mobile threshold alerts' },
    ],
    architecture: [
      'pH, Turbidity & Temp Probes → ESP32 Acquisition',
      'Wi-Fi Telemetry → Blynk Cloud Dashboard',
      'Threshold Engine → Automated Mobile Alerts',
    ],
    github: 'https://github.com/sec24ci039',
  },
  {
    id: 'virtual-mouse-opencv',
    title: 'Touchless Virtual Mouse powered by real-time OpenCV hand tracking',
    shortTitle: 'OpenCV Virtual Mouse',
    category: 'AI & Vision',
    tags: 'PYTHON, OPENCV, COMPUTER VISION',
    year: '2024',
    featured: false,
    palette: 'from-[#18181b] via-[#27272a] to-[#09090b]',
    accentHex: '#72e3a1',
    tech: ['Python', 'OpenCV', 'Computer Vision'],
    summary:
      'Computer-vision human-computer interface converting webcam hand landmarks and contours into desktop cursor and click actions.',
    bullets: [
      'Enables touchless desktop cursor control and click gestures via a standard webcam stream.',
      'Uses real-time hand landmark analysis and contour detection for smooth pointer precision.',
    ],
    stats: [
      { value: 'OpenCV', label: 'real-time hand landmark & contour engine' },
      { value: '0', label: 'physical touch hardware peripherals needed' },
    ],
    architecture: [
      'Webcam Video Stream → Frame Preprocessing',
      'OpenCV Hand Landmark & Contour Detection → Gesture Mapping',
      'OS Cursor Controller → Touchless Pointer & Click Actions',
    ],
    github: 'https://github.com/sec24ci039',
  },
];

export const ENGINEERING_PILLARS = [
  {
    audience: 'FOR HARDWARE & IOT',
    title: 'Embedded & Telemetry',
    bullets: [
      'Microcontroller interfacing with Arduino and ESP32 nodes.',
      'Multi-sensor data acquisition for environmental and assistive hardware.',
      'Cloud telemetry dashboards & automated alert triggers via Blynk.',
    ],
  },
  {
    audience: 'FOR SOFTWARE & WEB',
    title: 'Core CS & Full-Stack',
    bullets: [
      'Clean algorithmic problem solving in Python, C, Java, and JavaScript.',
      'Responsive interfaces built with HTML, CSS, React, and Tailwind CSS.',
      'Structured relational database design using SQL and MySQL.',
    ],
  },
];

export const FEATURED_PILLAR = {
  tag: 'END-TO-END SYSTEMS',
  period: 'IOT + AI',
  title: 'Intelligent Prototypes',
  bullets: [
    'Combine embedded sensor hardware with OpenCV and ML pipelines.',
    'Rapidly prototype from schematic and breadboard to working demo in hackathon sprints.',
    'Deliver maintainable repositories backed by Git, GitHub, and Linux tooling.',
  ],
};

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Problem & Hardware Mapping',
    description: 'Define real-world constraints, sensor specs, and microcontroller pin architecture.',
  },
  {
    num: '02',
    title: 'Firmware & Core Logic',
    description: 'Write reliable C/Python logic for signal acquisition, filtering, and actuation.',
  },
  {
    num: '03',
    title: 'AI & Cloud Telemetry',
    description: 'Connect OpenCV/ML inference and live dashboards for actionable insights.',
  },
  {
    num: '04',
    title: 'Test, Pitch & Ship',
    description: 'Benchmark edge cases, document clearly on GitHub, and present live prototypes.',
  },
];

export const SKILL_TAGS = [
  'Python',
  'C',
  'Java',
  'JavaScript',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'SQL',
  'MySQL',
  'Arduino',
  'ESP32',
  'Sensors',
  'IoT Systems',
  'Machine Learning',
  'OpenCV',
  'CNN',
  'Git & GitHub',
  'VS Code',
  'Linux',
];

export const EXPERIENCES = [
  {
    role: 'Hackathon Participant & Innovator',
    organization: 'National & Institutional Hackathons',
    period: '2024 – Present',
    category: 'Competitions & Prototyping',
    bullets: [
      'Collaborated in multi-disciplinary teams to conceptualize and build functional IoT hardware and AI solutions within 24–48 hour sprints.',
      'Pitched the Signify sign language glove and smart agricultural fertigation prototypes to technical review panels.',
    ],
  },
  {
    role: 'IEEE Student Member & Project Contributor',
    organization: 'IEEE Student Branch, Sri Sai Ram Engineering College',
    period: '2024 – Present',
    category: 'Professional Society',
    bullets: [
      'Actively engaged in technical research paper discussions, IoT hardware workshops, and IEEE project proposal drafting.',
      'Contributed to IEEE-funded project initiatives focusing on embedded water purification and environmental sensor networks.',
    ],
  },
  {
    role: 'Technical Event Management Coordinator',
    organization: 'Department of CSE (IoT), Sri Sai Ram Engineering College',
    period: '2024 – Present',
    category: 'Student Leadership',
    bullets: [
      'Coordinated departmental technical symposiums, hands-on Arduino/ESP32 coding workshops, and guest lectures.',
      'Managed event logistics, venue technical setup, and participant registrations for department-wide events.',
    ],
  },
  {
    role: 'Technical Volunteer & Peer Team Lead',
    organization: 'Campus IoT & Coding Community',
    period: '2024 – Present',
    category: 'Peer Mentorship',
    bullets: [
      'Guided first-year engineering students in Python programming, C logic building, and microcontroller pin interfacing.',
      'Led project documentation and repository workflows for college team software submissions.',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    highlight: 'IEEE-funded project contributor',
    rest: 'focused on IoT water purification and environmental sensor telemetry proposals.',
    name: 'IEEE Student Branch',
    meta: 'IEEE Sponsored',
  },
  {
    highlight: '8.88 / 10 CGPA distinction',
    rest: 'maintained consistently across B.E. Computer Science & Engineering (IoT) coursework.',
    name: 'Sri Sai Ram Engineering College',
    meta: '2024 – 2028',
  },
  {
    highlight: 'National & state hackathon finalist',
    rest: 'delivering rapid hardware-software prototypes for assistive & agricultural IoT.',
    name: 'Hackathons & Symposiums',
    meta: 'Finalist & Winner',
  },
];

export const COURSEWORK = [
  'Object-Oriented Programming (Java/Python)',
  'Data Structures & Algorithms',
  'IoT Architecture & Protocols',
  'Sensors & Embedded Hardware',
  'Computer Vision & OpenCV',
  'Database Management Systems (MySQL)',
  'Computer Networks & Security',
  'Machine Learning Fundamentals',
];

export const CERTIFICATIONS_AND_PROFILES = [
  {
    id: 'nptel',
    question: 'NPTEL Online Certification — Introduction to IoT & Programming',
    answer: 'Issued by NPTEL / IIT (2024 – 2025). Credential ID: NPTEL24CS-IOT88.',
    link: 'https://nptel.ac.in/',
    linkLabel: 'NPTEL Portal',
  },
  {
    id: 'hackerrank',
    question: 'HackerRank Verified Certifications (Problem Solving, Python & SQL)',
    answer: 'Verified profile (@sec24ci039) covering Problem Solving, Python, and SQL fundamentals. Credential ID: HR-PS-PY-SQL.',
    link: 'https://www.hackerrank.com/profile/sec24ci039',
    linkLabel: 'View HackerRank Profile',
  },
  {
    id: 'gcloud',
    question: 'Google Cloud & Coursera Specialization Modules',
    answer: 'Completed specialization modules in cloud & IoT workflows (2025). Credential ID: GC-COURSERA-IOT.',
    link: 'https://www.coursera.org/',
    linkLabel: 'Coursera',
  },
  {
    id: 'mslearn',
    question: 'Microsoft Learn Student Certifications & LinkedIn Learning',
    answer: 'Completed Microsoft Learn Azure modules (MS-LEARN-AZURE, 2025) and LinkedIn Learning IoT & Software Engineering certificates (LIL-CERT-88, 2024).',
    link: 'https://learn.microsoft.com/',
    linkLabel: 'Microsoft Learn',
  },
  {
    id: 'leetcode',
    question: 'LeetCode & GeeksforGeeks Problem Solving Profiles',
    answer: 'Active DSA, C/Java/Python coding, and CS core practice under handle sec24ci039 (plus SkillRack institutional profile 24CI039).',
    link: 'https://leetcode.com/u/sec24ci039/',
    linkLabel: 'View LeetCode Profile',
  },
  {
    id: 'github',
    question: 'GitHub Open-Source & IoT Repositories (@sec24ci039)',
    answer: 'Source code for IoT hardware prototypes, OpenCV computer vision utilities, and ML dashboards.',
    link: 'https://github.com/sec24ci039',
    linkLabel: 'Visit GitHub',
  },
];

export const CODING_PROFILES = [
  {
    name: 'GitHub',
    handle: '@sec24ci039',
    url: 'https://github.com/sec24ci039',
  },
  {
    name: 'LeetCode',
    handle: 'sec24ci039',
    url: 'https://leetcode.com/u/sec24ci039/',
  },
  {
    name: 'HackerRank',
    handle: 'sec24ci039',
    url: 'https://www.hackerrank.com/profile/sec24ci039',
  },
  {
    name: 'GeeksforGeeks',
    handle: 'sec24ci039',
    url: 'https://www.geeksforgeeks.org/user/sec24ci039/',
  },
  {
    name: 'SkillRack',
    handle: '24CI039',
    url: 'https://www.skillrack.com/',
  },
];
