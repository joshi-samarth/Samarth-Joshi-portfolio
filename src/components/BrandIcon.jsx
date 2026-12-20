import {
  SiAmazonapigateway, SiAmazons3, SiAwslambda, SiCloudinary, SiCodechef, SiExpress,
  SiGithub, SiGoogledrive, SiOnnx, SiPrisma, SiRazorpay, SiSpringboot, SiVercel,
} from 'react-icons/si'
import {
  FiActivity, FiBox, FiCloud, FiCode, FiDatabase, FiGitBranch, FiGlobe,
  FiLayers, FiMonitor, FiRadio, FiServer, FiShare2,
} from 'react-icons/fi'
import javaLogo from 'devicon/icons/java/java-original.svg'
import javascriptLogo from 'devicon/icons/javascript/javascript-original.svg'
import pythonLogo from 'devicon/icons/python/python-original.svg'
import cLogo from 'devicon/icons/c/c-original.svg'
import cplusplusLogo from 'devicon/icons/cplusplus/cplusplus-original.svg'
import reactLogo from 'devicon/icons/react/react-original.svg'
import html5Logo from 'devicon/icons/html5/html5-original.svg'
import css3Logo from 'devicon/icons/css3/css3-original.svg'
import tailwindcssLogo from 'devicon/icons/tailwindcss/tailwindcss-original.svg'
import springLogo from 'devicon/icons/spring/spring-original.svg'
import nodejsLogo from 'devicon/icons/nodejs/nodejs-original.svg'
import jwtLogo from 'devicon/icons/jwt/jwt-original.svg'
import mysqlLogo from 'devicon/icons/mysql/mysql-original.svg'
import postgresqlLogo from 'devicon/icons/postgresql/postgresql-original.svg'
import mongodbLogo from 'devicon/icons/mongodb/mongodb-original.svg'
import dynamodbLogo from 'devicon/icons/dynamodb/dynamodb-original.svg'
import amazonwebservicesLogo from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg'
import dockerLogo from 'devicon/icons/docker/docker-original.svg'
import gitLogo from 'devicon/icons/git/git-original.svg'
import linuxLogo from 'devicon/icons/linux/linux-original.svg'
import postmanLogo from 'devicon/icons/postman/postman-original.svg'
import vscodeLogo from 'devicon/icons/vscode/vscode-original.svg'
import typescriptLogo from 'devicon/icons/typescript/typescript-original.svg'
import linkedinLogo from 'devicon/icons/linkedin/linkedin-original.svg'
import leetcodeLogo from 'devicon/icons/leetcode/leetcode-original.svg'

const logos = {
  'Java': javaLogo,
  'JavaScript': javascriptLogo,
  'Python': pythonLogo,
  'C': cLogo,
  'C++': cplusplusLogo,
  'React': reactLogo,
  'HTML': html5Logo,
  'CSS': css3Logo,
  'Tailwind CSS': tailwindcssLogo,
  'Spring': springLogo,
  'Node.js': nodejsLogo,
  'JWT': jwtLogo,
  'MySQL': mysqlLogo,
  'PostgreSQL': postgresqlLogo,
  'MongoDB': mongodbLogo,
  'DynamoDB': dynamodbLogo,
  'AWS': amazonwebservicesLogo,
  'Docker': dockerLogo,
  'Git': gitLogo,
  'Linux': linuxLogo,
  'Postman': postmanLogo,
  'VS Code': vscodeLogo,
  'TypeScript': typescriptLogo,
  'LinkedIn': linkedinLogo,
  'LeetCode': leetcodeLogo,
}

const symbols = {
  GitHub: [SiGithub, 'var(--mono-logo)'],
  CodeChef: [SiCodechef, '#5B4638'],
  'Google Drive': [SiGoogledrive, '#1FA463'],
  Vercel: [SiVercel, 'var(--mono-logo)'],
  Website: [FiGlobe],
  'Spring Boot': [SiSpringboot, '#6DB33F'],
  Express: [SiExpress, 'var(--mono-logo)'],
  'REST APIs': [FiServer],
  Cloudinary: [SiCloudinary, '#3448C5'],
  Prisma: [SiPrisma, '#2D3748'],
  Razorpay: [SiRazorpay, '#0C2451'],
  'ONNX Runtime': [SiOnnx, 'var(--mono-logo)'],
  DJL: [FiLayers],
  'AWS Lambda': [SiAwslambda, '#FF9900'],
  'Amazon S3': [SiAmazons3, '#569A31'],
  EventBridge: [FiRadio, '#E7157B'],
  CloudTrail: [FiActivity, '#E7157B'],
  'API Gateway': [SiAmazonapigateway, '#E7157B'],
  'Data structures and algorithms': [FiGitBranch],
  'Object-oriented programming': [FiBox],
  'Database systems': [FiDatabase],
  'Operating systems': [FiMonitor],
  Networks: [FiShare2],
  'Software engineering': [FiCode],
  'Cloud computing': [FiCloud],
}

export default function BrandIcon({ name }) {
  const [Symbol, color] = symbols[name] || []
  return <span className="brand-icon" data-brand={name} aria-hidden="true">
    {logos[name] ? <img src={logos[name]} alt="" width="20" height="20" /> : Symbol && <Symbol color={color} />}
  </span>
}

export function TechStack({ items }) {
  return <ul className="stack">
    {items.map(name => <li key={name}><BrandIcon name={name} />{name}</li>)}
  </ul>
}
