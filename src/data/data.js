export const personalInfo = {
  name: 'Samarth Vishnu Joshi',
  shortName: 'Samarth Joshi',
  role: 'Software Engineer',
  heroIntro: 'I build full-stack web applications with Java and React and automate cloud workflows on AWS.',
  profileImage: '/profile.webp',
  location: 'Pune, India',
  email: 'samarthjoshi.pict@gmail.com',
  phone: '+91 93568 04972',
  resumeUrl: '/S24IT023_SamarthJoshi_Resume.pdf',
}

export const profiles = [
  { name: 'GitHub', group: 'social', url: 'https://github.com/joshi-samarth' },
  { name: 'LinkedIn', group: 'social', url: 'https://www.linkedin.com/in/joshisamarth/' },
  { name: 'LeetCode', group: 'coding', url: 'https://leetcode.com/u/Samarth_Vishnu_Joshi/' },
  { name: 'CodeChef', group: 'coding', url: 'https://www.codechef.com/users/team_craft_80' },
]

// Add published articles as { title, url, date }.
export const articles = []

export const navLinks = [
  ['home', 'Home'], ['projects', 'Work'], ['experience', 'Experience'], ['skills', 'Skills'],
  ...(articles.length ? [['journal', 'Journal']] : []),
  ['about', 'About'], ['contact', 'Contact'],
]

export const internshipData = [{
  company: 'AWS Student Builder Group, PICT',
  role: 'Project Contributor (Intern)',
  duration: 'Feb – Apr 2026',
  location: 'Pune, India',
  certificateUrl: 'https://drive.google.com/file/d/1Xpm9pCiiomeZat9AstV2WdcZlE3NEqDo/view?usp=sharing',
  contributions: [
    'Automated S3 lifecycle tasks with Python, Lambda and EventBridge.',
    'Built a React dashboard to track storage usage and costs.',
    'Worked in sprints, reviewed feedback on GitHub and deployed the application on AWS and Vercel.',
  ],
}]

export const skillsData = [
  ['Languages', ['Java', 'JavaScript', 'Python', 'C', 'C++']],
  ['Frontend', ['React', 'HTML', 'CSS', 'Tailwind CSS']],
  ['Backend', ['Spring Boot', 'Spring', 'Node.js', 'Express', 'REST APIs', 'JWT']],
  ['Databases', ['MySQL', 'PostgreSQL', 'MongoDB', 'DynamoDB']],
  ['Cloud & tools', ['AWS', 'Cloudinary', 'Docker', 'Git', 'GitHub', 'Linux', 'Postman', 'VS Code']],
  ['CS fundamentals', ['Data structures and algorithms', 'Object-oriented programming', 'Database systems', 'Operating systems', 'Networks', 'Software engineering', 'Cloud computing']],
]

export const educationData = [
  ['2024 – 2027', 'B.E. in Information Technology', 'Pune Institute of Computer Technology', '9.51 CGPA'],
  ['2021 – 2024', 'Diploma in Computer Engineering', 'Government Polytechnic, Dharashiv', '94.34%'],
  ['2020 – 2021', 'Class 10', 'Shripatrao Bhosale High School, Dharashiv', '95.80%'],
]
