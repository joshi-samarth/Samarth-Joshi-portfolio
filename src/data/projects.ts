export const categories = ['AI', 'Backend', 'Frontend', 'Cloud', 'Full Stack'] as const
export type Category = typeof categories[number]
export type ProjectFilter = 'All' | Category

export interface Project {
  slug: string
  title: string
  featured: boolean
  displayOrder: number
  category: Category
  focus: string
  tags?: Category[]
  description: string
  image?: string
  imageAlt?: string
  cover?: string
  githubUrl?: string
  liveDemo?: string
  duration?: string
  technologies: string[]
  problem: string
  solution: string
  architecture: [string, string][]
  contribution: string
  decision: string
  challenge: string
  deployment: string
}

// Optional project fields: image (local screenshot path), imageAlt, githubUrl, liveDemo.
export const projectsData: Project[] = [
  {
    slug: 'lodge-booking',
    featured: true,
    displayOrder: 1,
    title: 'Lodge Booking',
    category: 'Full Stack',
    focus: 'Booking platform',
    tags: ['Backend','Frontend'],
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
    slug: 'findmyshot',
    featured: false,
    displayOrder: 2,
    cover: '/images/camera.jpg',
    title: 'FindMyShot',
    category: 'AI',
    focus: 'Face recognition',
    tags: ['Backend','Full Stack'],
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
    slug: 'aws-storage-management',
    featured: false,
    displayOrder: 3,
    cover: '/images/servers.jpg',
    title: 'AWS Storage Management',
    category: 'Cloud',
    focus: 'Cloud automation',
    tags: ['Backend','Full Stack'],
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
    slug: 'hacknest',
    featured: false,
    displayOrder: 4,
    cover: '/images/team.jpg',
    title: 'HackNest',
    category: 'Full Stack',
    focus: 'Team collaboration',
    tags: ['Frontend','Backend'],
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

export const ARCHIVE_PAGE_SIZE = 9

export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort((a, b) => a.displayOrder - b.displayOrder || a.slug.localeCompare(b.slug))
}

export function selectHomepageProjects(projects: readonly Project[]): Project[] {
  const sorted = sortProjects(projects)
  const featured = sorted.find(project => project.featured) ?? sorted[0]
  if (!featured) return []
  return [featured, ...sorted.filter(project => project.slug !== featured.slug).slice(0, 3)]
}

export function filterProjects(projects: readonly Project[], filter: ProjectFilter): Project[] {
  return sortProjects(projects).filter(project =>
    filter === 'All' || project.category === filter || project.tags?.includes(filter)
  )
}

