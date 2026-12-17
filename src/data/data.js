import { SiCodechef, SiGithub, SiLeetcode, SiLinkedin } from 'react-icons/si';

export const personalInfo = {
  name: 'Samarth Vishnu Joshi',
  shortName: 'Samarth Joshi',
  email: 'samarthjoshi.pict@gmail.com',
  phone: '+91 93568 04972',
  location: 'Pune, India',
  resumeUrl: 'https://drive.google.com/file/d/1NYCDJkZt13BAg6sArdT6Thi7GvmLVwT6/view?usp=sharing',
  certificateUrl: 'https://drive.google.com/file/d/1Xpm9pCiiomeZat9AstV2WdcZlE3NEqDo/view?usp=sharing'
};

export const profiles = [
  { name: 'GitHub', handle: 'joshi-samarth', icon: SiGithub, url: 'https://github.com/joshi-samarth' },
  { name: 'LinkedIn', handle: 'joshisamarth', icon: SiLinkedin, url: 'https://www.linkedin.com/in/joshisamarth/' },
  { name: 'LeetCode', handle: 'Samarth_Vishnu_Joshi', icon: SiLeetcode, url: 'https://leetcode.com/u/Samarth_Vishnu_Joshi/' },
  { name: 'CodeChef', handle: 'team_craft_80', icon: SiCodechef, url: 'https://www.codechef.com/users/team_craft_80' }
];

export const navLinks = [
  ['projects', 'Projects'], ['experience', 'Experience'], ['about', 'About'],
  ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']
];

// Optional fields: public HTTPS links, image path under public/images, and dates.
// The case study and artwork stand alone until these assets are available.
export const projects = [
  {
    id: 'findmyshot',
    name: 'FindMyShot',
    date: '',
    githubUrl: '',
    liveDemo: '',
    image: '',
    stack: ['Spring Boot', 'React', 'ONNX Runtime'],
    summary: 'Find your photos in a crowded event album without scrolling through every shot.',
    problem: 'After an event, everyone gets the same album. Each person only wants the handful of photos they appear in.',
    solution: 'I built a React interface for browsing matches and a Java API for face recognition. The API processes images asynchronously, so a long image-processing task doesn’t have to occupy the original request.',
    question: 'Why separate storage from recognition?',
    decision: 'Cloudinary handles storing and serving the photos. That leaves the Java service free to run face matching with DJL and ONNX Runtime, independently of how the browser loads an image.',
    components: [
      ['React', 'The interface lets someone search an album and browse the matching photos.'],
      ['Spring Boot', 'REST endpoints connect the interface to the asynchronous image processing code.'],
      ['DJL + ONNX', 'Deep Java Library uses ONNX Runtime to run the recognition model from Java.'],
      ['Storage', 'Cloudinary serves the photos. MongoDB stores application data separately from the image files.']
    ]
  },
  {
    id: 'hacknest',
    name: 'HackNest',
    date: 'May – Jul 2026',
    githubUrl: '',
    liveDemo: '',
    image: '',
    stack: ['Spring Boot', 'MongoDB', 'React'],
    summary: 'Find a hackathon, meet potential teammates and manage applications and invitations in one place.',
    problem: 'People looking for a team and teams looking for a member need different ways to start a conversation.',
    solution: 'I built both sides of the process. A participant can search for a hackathon and apply to a team. A team can discover candidates and send invitations. I also built ratings and analytics views.',
    question: 'How do the two flows share one backend?',
    decision: 'The React interface presents different actions for applicants and recruiters. Both use the same Spring Boot API, which authenticates requests with JSON Web Tokens and stores team and application data in MongoDB.',
    components: [
      ['React', 'Search, recommendations and invitations give both sides a way to find a match.'],
      ['JWT', 'The client includes a token with authenticated requests so the API can identify the signed-in user.'],
      ['Spring Boot', 'Java endpoints handle team discovery, applications and invitations.'],
      ['MongoDB', 'The database stores the platform’s team and application records.']
    ]
  },
  {
    id: 's3-lifecycle',
    name: 'S3 Lifecycle',
    date: 'Feb – Apr 2026',
    githubUrl: '',
    liveDemo: '',
    image: '',
    stack: ['AWS Lambda', 'Python', 'React'],
    summary: 'Automate Amazon S3 storage lifecycle tasks and track usage and costs from a React dashboard.',
    problem: 'Managing storage involves two separate jobs. Changes need to trigger the right work, and people need a clear picture of what is happening in their buckets.',
    solution: 'During my internship with the AWS Student Builder Group at PICT, I worked on event-driven storage automation and built the dashboard that displays storage analytics through REST APIs.',
    question: 'Why use an event-driven workflow?',
    decision: 'Storage events can trigger Python functions without a continuously running application server. The dashboard can request analytics independently, so automation keeps working even when nobody has the dashboard open.',
    components: [
      ['Events', 'CloudTrail records AWS activity. EventBridge routes matching events to the backend.'],
      ['Lambda', 'Python functions run the storage lifecycle tasks in response to events.'],
      ['DynamoDB', 'The application uses DynamoDB to persist data for the serverless workflow.'],
      ['Dashboard', 'API Gateway exposes REST endpoints that the React dashboard uses to show storage analytics.']
    ]
  }
];

export const skills = [
  ['Languages', 'Java, Python, JavaScript, C++'],
  ['Backend & data', 'Spring Boot, Node.js, Express, PostgreSQL, MySQL, MongoDB'],
  ['Frontend', 'React, HTML, CSS, Tailwind CSS'],
  ['Cloud & tools', 'AWS Lambda, EventBridge, DynamoDB, API Gateway, Docker, Git, Linux, Postman']
];

export const education = [
  {
    degree: 'B.E. in Information Technology',
    school: 'Pune Institute of Computer Technology',
    years: '2024 – 2027', result: '9.51 CGPA'
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'Government Polytechnic, Dharashiv',
    years: '2021 – 2024', result: '94.34%'
  },
  {
    degree: 'Class 10',
    school: 'Shripatrao Bhosale High School, Dharashiv',
    years: '2020 – 2021', result: '95.80%'
  }
];
