/**
 * Centralized portfolio configuration for ECHO (Enitan Cornelius Oluwasemilore).
 * Update your GitHub URL or add future projects, certifications, and write-ups here
 * before pushing to GitHub Pages.
 */
import heroSecurityDeskImg from '../assets/images/echo_hero_security_desk_1798465794879.jpg';
import projectSmirkImg from '../assets/images/echo_project_smirk_1798465794438.jpg';
import projectCyviaImg from '../assets/images/echo_project_cyvia_1798465794740.jpg';

import type {
  AboutContent,
  CredentialItem,
  EducationItem,
  PortfolioProfile,
  ProjectFilter,
  ProjectItem,
  SkillGroup,
  WritingNote,
} from '../types/portfolio';

// Replace with your exact GitHub profile URL if your username differs.
const GITHUB_PROFILE_URL = 'https://github.com/enitancornelius';
const LINKEDIN_PROFILE_URL =
  'https://www.linkedin.com/in/enitan-cornelius-4167823a3';
const CONTACT_EMAIL = 'enitancornelius@gmail.com';

export const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Built', 'In Progress'];

export const PORTFOLIO_PROFILE: PortfolioProfile = {
  alias: 'ECHO',
  fullName: 'Enitan Cornelius Oluwasemilore',
  roleLine: '200 Level B.Sc. Cybersecurity · FUTA',
  headline: 'Bridging software and security with AI.',
  intro:
    'I am Enitan Cornelius Oluwasemilore, also known as ECHO. A cybersecurity undergraduate building secure, practical tools and exploring AI in security workflows.',
  seekingLine: 'Open to cybersecurity internships, collaboration, and mentorship.',
  email: CONTACT_EMAIL,
  heroImage: heroSecurityDeskImg,
  heroImageAlt: 'Dark study desk with laptop and notebook',
  heroCaption: 'AI in security · Build, test, secure',
  socials: [
    { label: 'LinkedIn', href: LINKEDIN_PROFILE_URL, external: true },
    { label: 'GitHub', href: GITHUB_PROFILE_URL, external: true },
    { label: 'Email', href: `mailto:${CONTACT_EMAIL}`, external: false },
  ],
  marqueeItems: [
    'Cybersecurity undergraduate',
    'AI in security workflows',
    'Phishing detection & simulation',
    'Network packet analysis',
    'Human-risk defense',
    'Build · Test · Secure',
  ],
};

export const ABOUT_CONTENT: AboutContent = {
  indexLabel: '01. Introduction',
  heading: 'About me',
  subheading:
    'A cybersecurity undergraduate exploring where AI, software and security meet.',
  leadStatement: 'Building is how I learn.',
  paragraphs: [
    "I'm Enitan Cornelius Oluwasemilore (ECHO), a 200 Level B.Sc. Cybersecurity student at the Federal University of Technology, Akure (FUTA). I'm interested in building secure, practical tools that solve real problems.",
    "My direction is AI in security. I'm exploring how AI can support security workflows — such as phishing triage and human-risk alerts — while keeping people in control.",
    "I'm building my foundation through structured learning and hands-on practice, with a focus on understanding how systems work and how to make them safer.",
  ],
  seekingNote:
    'Currently looking for cybersecurity internships, hands-on research collaboration, and opportunities to contribute to practical defensive tools.',
  pillars: [
    {
      label: 'Education',
      title: 'B.Sc. Cybersecurity',
      detail: 'FUTA · 200 Level · Expected graduation 2030',
    },
    {
      label: 'Career Direction',
      title: 'AI in Security',
      detail: 'Secure tools · Smarter workflows',
    },
    {
      label: 'Approach',
      title: 'Build to understand',
      detail: 'Build · Test · Secure',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01.',
    title: 'Languages & Web Development',
    description:
      'Building clean, dependable interfaces and lightweight backend logic for security utilities.',
    skills: ['Python (Flask)', 'JavaScript', 'TypeScript'],
  },
  {
    index: '02.',
    title: 'Security & Network Analysis',
    description:
      'Hands-on inspection, reconnaissance fundamentals, and human-centered defensive design.',
    skills: [
      'Kali Linux',
      'Wireshark',
      'TCPDump',
      'Web security scanning',
      'Security awareness design',
    ],
  },
  {
    index: '03.',
    title: 'Platforms & Workflow',
    description:
      'Core tooling for data storage, version control, and daily engineering discipline.',
    skills: ['Supabase', 'Git / GitHub', 'VS Code'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smirk',
    title: 'Smirk',
    category: 'Phishing Detection & Awareness',
    status: 'Built',
    year: '2026',
    role: 'Creator & Full-Stack Developer',
    summary:
      'A phishing detection tool paired with an interactive awareness simulator designed to help everyday users recognize deceptive links and messages safely.',
    problem:
      'Most people only learn to spot phishing after encountering a real lure. Static training slides rarely build instinct around suspicious URLs, urgency cues, and spoofed sender patterns.',
    approach:
      'Engineered a lightweight inspection backend in Python (Flask) to evaluate common phishing signals alongside interactive simulation scenarios backed by Supabase, letting learners test their judgment in a safe environment.',
    outcome:
      'Bridges practical web engineering with security awareness design — turning abstract phishing concepts into an interactive workflow that highlights exactly why a message warrants scrutiny.',
    tools: [
      'Python (Flask)',
      'JavaScript',
      'TypeScript',
      'Supabase',
      'Security awareness design',
      'Git / GitHub',
    ],
    image: projectSmirkImg,
    imageAlt: 'Charcoal laptop showing Smirk dark-mode email inspection and URL risk analysis screen',
    repoUrl: GITHUB_PROFILE_URL,
    repoLabel: 'View repository',
  },
  {
    id: 'cyvia',
    title: 'CYVIA',
    category: 'AI in Security',
    status: 'In Progress',
    year: '2026',
    role: 'Designer & Builder',
    summary:
      'An in-progress security workflow platform powered by a human-risk copilot to surface risky behaviors and guide decisions while keeping people firmly in control.',
    problem:
      'Security teams and everyday users face constant alert fatigue. Fully automated black-box responses risk eroding trust, while manual reviews struggle to scale across repetitive human-risk signals.',
    approach:
      'Architecting a human-in-the-loop copilot flow that organizes context, explains potential risks in plain language, and recommends clear next steps rather than taking silent automated actions.',
    outcome:
      'Currently in active development — exploring structured prompt boundaries, transparent feedback loops, and practical Flask/Supabase integration patterns.',
    tools: [
      'Python (Flask)',
      'TypeScript',
      'Supabase',
      'Security awareness design',
      'Git / GitHub',
    ],
    image: projectCyviaImg,
    imageAlt: 'Layered smoked glass and brushed aluminum planes illuminated by a crisp sky-blue light beam',
    repoUrl: GITHUB_PROFILE_URL,
    repoLabel: 'Follow progress',
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Sc. Cybersecurity',
  institution: 'Federal University of Technology, Akure',
  shortName: 'FUTA',
  level: '200 Level',
  expectedGraduation: '2030',
  focusAreas: [
    'Network fundamentals & traffic inspection',
    'Practical defensive tool development',
    'AI-assisted security workflows',
    'Human-centered security awareness',
  ],
};

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'google-cybersec',
    type: 'Certification',
    title: 'Google Cybersecurity Certified',
    issuer: 'Google',
    summary:
      'Completed foundational training across risk assessment, Linux command line, network security, SIEM concepts, and incident response workflows.',
  },
  {
    id: 'centri-network',
    type: 'Achievement',
    title: "CENTRI's Introduction to Network Analysis",
    issuer: 'CENTRI',
    summary:
      'Built hands-on familiarity reading packet captures, tracing protocols, and diagnosing traffic behavior using TCPDump and Wireshark.',
  },
  {
    id: 'cyberg-hackathon',
    type: 'Competition',
    title: "Cyberg's Hackathon",
    issuer: 'Cyberg',
    summary:
      'Participated in a collaborative cybersecurity hackathon — applying structured problem solving under time constraints and learning from peer teams.',
  },
];

export const WRITING_NOTES: WritingNote[] = [
  {
    id: 'note-packet-analysis',
    title: 'First lessons from reading raw packets with TCPDump and Wireshark',
    topic: 'Network Analysis',
    date: 'Lab Note',
    readTime: '4 min read',
    excerpt:
      'How pairing fast terminal captures with targeted display filters turns noisy network traffic into readable stories.',
    paragraphs: [
      'When I first opened a packet capture during CENTRI’s Introduction to Network Analysis, the wall of frames looked intimidating. The turning point was separating capture from inspection: using TCPDump with concise flags to grab only the traffic worth studying, then moving into Wireshark to follow conversations.',
      'Starting with simple protocol filters — DNS queries, TCP handshakes, and HTTP requests — made abstract textbook layers feel concrete. Seeing a three-way handshake fail or repeat explains connectivity issues faster than reading a paragraph of theory.',
      'My main takeaway from early network labs is restraint: define the question before hitting capture, save small reproducible slices, and write down what surprised you while the trace is still fresh.',
    ],
  },
  {
    id: 'note-smirk-design',
    title: 'Why Smirk explains phishing signals before automating judgment',
    topic: 'Tool Building',
    date: 'Project Note',
    readTime: '4 min read',
    excerpt:
      'Lessons from building a phishing detector and simulator that teaches users what to notice rather than returning a bare yes or no.',
    paragraphs: [
      'While designing Smirk, it was tempting to jump straight to a single score or label. The problem with an opaque score is that it teaches nothing: if a user cannot see why a link looked suspicious, they remain just as vulnerable the next time a lure arrives.',
      'Breaking inspection into readable checks — URL structure, sender mismatches, and urgency phrasing — gave both the Flask backend and the simulator interface a clear educational backbone.',
      'That lesson now shapes how I think about AI in security for CYVIA: automation should reduce friction and surface evidence clearly, while keeping human judgment at the center of the decision.',
    ],
  },
  {
    id: 'note-hackathon-reflections',
    title: "What I took away from participating in Cyberg's Hackathon",
    topic: 'Hackathon',
    date: 'Reflection',
    readTime: '3 min read',
    excerpt:
      'Practical habits from working through security challenges on a clock: scoping clearly, documenting steps, and staying curious.',
    paragraphs: [
      "Hackathons compress the whole learning cycle into a short window. During Cyberg's Hackathon, the biggest lesson was not memorizing commands — it was learning how to stay methodical when an approach hits a dead end.",
      'Breaking problems into smaller testable hypotheses, saving command outputs, and checking assumptions with teammates saved far more time than rushing blindly through tools.',
      'Leaving the event, I felt even more certain about my direction: building clear, practical tools that help both learners and defenders reason through security problems faster.',
    ],
  },
];

export const INQUIRY_SCOPES = [
  'Internship Opportunity',
  'Project Collaboration',
  'Open Source / Tooling',
  'Mentorship & Advice',
  'General Hello',
];
