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

// Optional project fields: image (local screenshot path), imageAlt, githubUrl, liveDemo.
export const projectsData = [
  {
    id: 'lodge-booking',
    title: 'Lodge Booking',
    category: 'Booking platform',
    description: 'A reservation system for Green Valley Sanctuary Lodge, from room availability and payments to front desk operations.',
    image: '/images/lodge.jpg',
    imageAlt: 'Green Valley Sanctuary Lodge website showing the date and guest search above available rooms',
    githubUrl: 'https://github.com/joshi-samarth/lodge-booking',
    liveDemo: 'https://lodge-booking-qkq3.vercel.app/',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Express', 'Prisma', 'Razorpay'],
    problem: 'Online guests and front desk staff book from the same set of rooms. A room that looks free during a search might already be reserved by the time a guest checks out.',
    solution: 'Guests search by date and group size, compare rooms and make a reservation. Staff can manage stays and mark rooms unavailable for maintenance against the same inventory.',
    architecture: [
      ['React and TypeScript', 'The booking interface uses TanStack Query to retrieve data from the API.'],
      ['Node.js and Express', 'Separate services handle availability, reservations, payments and front desk operations.'],
      ['Prisma and PostgreSQL', 'Transactions coordinate changes to room inventory, bookings and maintenance blocks.'],
    ],
    contribution: 'I built the room search and booking flow and connected it to the backend services that track reservations, payments and room availability.',
    decision: 'The availability check includes the arrival date and excludes the departure date. A room can have a new arrival on the day another guest checks out.',
    challenge: 'A walk-in booking can compete with an online reservation. The front desk service locks the room row inside a database transaction and checks for conflicting bookings and maintenance blocks before allocating it.',
    deployment: 'The public React site runs on Vercel. The Express API uses PostgreSQL for persistent booking and room data.',
  },
  {
    id: 'findmyshot',
    cover: '/images/camera.jpg',
    title: 'FindMyShot',
    category: 'Face recognition',
    description: 'Find your photos in a shared event album without scrolling through every shot.',
    technologies: ['Spring Boot', 'React', 'ONNX Runtime', 'Java', 'DJL', 'MongoDB', 'Cloudinary'],
    problem: 'After an event, everyone gets the same album. Finding the few photos you appear in means scanning the entire collection, and every guest repeats that work.',
    solution: 'FindMyShot uses face recognition to narrow the album down to matching photos. Guests can review those matches in a React interface.',
    architecture: [
      ['React', 'Displays the matching photos and communicates with a Java service over REST.'],
      ['Spring Boot', 'Handles requests and runs image processing asynchronously.'],
      ['DJL and ONNX Runtime', 'Deep Java Library integrates the recognition model with the Java application. ONNX Runtime runs the model.'],
      ['MongoDB and Cloudinary', 'MongoDB holds application data. Cloudinary stores the original images and delivers them through its CDN.'],
    ],
    contribution: 'I built the React interface and Spring Boot endpoints, integrated the recognition pipeline and connected the application to Cloudinary for image storage and retrieval.',
    decision: 'I kept inference in the Java application with DJL and ONNX Runtime. That lets the service invoke the model directly without a separate inference API.',
    challenge: 'Processing a whole album can take much longer than serving a page. I moved image processing off the request thread so the API can handle other requests while recognition runs.',
    deployment: 'Cloudinary hosts and serves the photos. The application also needs a React client, a Java runtime with the recognition model, and a MongoDB database.',
  },
  {
    id: 'aws-storage-management',
    cover: '/images/servers.jpg',
    title: 'AWS Storage Management',
    category: 'Cloud automation',
    duration: 'February – April 2026',
    description: 'Automated S3 lifecycle workflows and a dashboard for tracking storage usage and costs.',
    technologies: ['AWS Lambda', 'Python', 'React', 'Amazon S3', 'EventBridge', 'CloudTrail', 'DynamoDB', 'API Gateway'],
    problem: 'Managing S3 storage involves both acting on changes to objects and understanding how those changes affect storage costs. Manual checks leave gaps between the two.',
    solution: 'The application responds to storage events automatically. A React dashboard gives users a live view of storage analytics so they can review usage and identify opportunities to reduce costs.',
    architecture: [
      ['CloudTrail and EventBridge', 'CloudTrail records AWS activity. EventBridge routes matching events to Lambda.'],
      ['AWS Lambda', 'Python functions run the S3 lifecycle logic in response to events.'],
      ['DynamoDB', 'Persists data across individual function invocations.'],
      ['API Gateway and React', 'The dashboard retrieves storage analytics through REST endpoints exposed by API Gateway.'],
    ],
    contribution: 'As a project contributor with the AWS Student Builder Group at PICT, I developed the serverless workflows and the monitoring dashboard. I submitted changes through GitHub pull requests and incorporated feedback during sprints.',
    decision: 'Storage changes can happen at any time. EventBridge and Lambda let each matching event trigger work without keeping a dedicated application server running.',
    challenge: 'Lifecycle tasks need to continue when nobody has the dashboard open. I separated event processing from the REST endpoints that the interface uses to read analytics.',
    deployment: 'I deployed the serverless backend on AWS and the React frontend on Vercel. API Gateway connects the two environments.',
  },
  {
    id: 'hacknest',
    cover: '/images/team.jpg',
    title: 'HackNest',
    category: 'Team collaboration',
    duration: 'May – July 2026',
    description: 'A place to discover hackathons, apply to teams and invite the teammates you need.',
    technologies: ['Spring Boot', 'MongoDB', 'React', 'JWT'],
    problem: 'A hackathon participant needs to find a team with an opening. A team needs to find people who can fill it. A list of events alone leaves both sides searching elsewhere.',
    solution: 'HackNest combines event search and recommendations with team applications and invitations. Ratings and analytics give participants more context when choosing a team.',
    architecture: [
      ['React', 'Presents search results, recommendations, applications and invitations in a responsive interface.'],
      ['Spring Boot', 'REST endpoints support discovery, team formation and recruitment.'],
      ['JWT', 'JSON Web Tokens identify the signed-in user on authenticated requests.'],
      ['MongoDB', 'Stores the team and recruitment data used by the API.'],
    ],
    contribution: 'I built the Spring Boot API, integrated MongoDB and JWT authentication, and developed the React flows for search, recruitment, ratings and analytics.',
    decision: 'I used a shared REST API for both sides of recruitment. Authenticated requests carry a token so the backend can identify the person applying or inviting someone.',
    challenge: 'An application starts with a participant, while an invitation starts with a team. I gave each action its own flow so users can tell who initiated a request and what they need to do next.',
    deployment: 'The React client connects to a Spring Boot service that needs MongoDB access and a JWT signing configuration. The frontend and API can be hosted separately.',
  },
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
