const Setting = require('../modules/settings/model');
const Profile = require('../modules/profile/model');
const Project = require('../modules/projects/model');
const Skill = require('../modules/skills/model');
const Experience = require('../modules/experiences/model');
const Education = require('../modules/education/model');
const Certification = require('../modules/certifications/model');

/**
 * Public portfolio content.
 *
 * The site is database-driven, so this file is the source of truth for what the
 * public pages show. `ensureContentSeeded()` writes it to MongoDB once per
 * deployment of a new CONTENT_VERSION, which keeps the hosted site in step with
 * the repository without a manual admin pass. Editing the content here and
 * bumping CONTENT_VERSION is the way to change the live pages.
 */
const CONTENT_VERSION = '2026-12-17-portfolio-v4';

const profile = {
  name: 'Ahmed Zakaria',
  professionalTitle:
    'Junior full-stack developer, 14 client websites at Logic Design: React, Angular, Node.js',
  professionalSummary:
    'Junior full-stack developer in Cairo. At Logic Design I built the front end of corporate websites for 14 clients, I have taken freelance web development work since 2023, and I trained in the MEAN stack at the National Telecommunication Institute. On the client side I work in Angular and React, and on the server in Node.js, Express and SQL or MongoDB. I am looking for a junior full-stack role in Cairo, Giza or remote.',
  education: 'BSc Computer Science, Arab Open University, January 2026',
  careerJourney:
    'Designido, 2023: a three-month internship building reusable Vue.js components for a learning-centre platform and interactive features for a restaurant ordering app. Logic Design, October 2025 to April 2026: the front end of corporate websites for 14 clients, working across parallel projects in a six-person team. Since then: MEAN-stack training at the National Telecommunication Institute, and the three projects on this site, where I practise the server side.',
  professionalGoals:
    'Join a product team where I can own features end to end: Angular or React on the client, Node.js and SQL on the server, with tests around the parts that matter. I want to keep getting better at API design, data modelling and testing.',
  email: 'azrehhm250@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/ahmed-zakaria-850619247',
  githubUsername: 'AHMED154863',
  cvPath: '/Ahmed-Zakaria-CV.pdf',
};

const projects = [
  {
    title: 'Job Tracker',
    slug: 'job-tracker',
    category: 'Full Stack',
    featured: true,
    summary:
      'A job-application tracker on Next.js, React and PostgreSQL: a dashboard with status filters and counters, a server-validated add form, and notes per application.',
    overview:
      'Every application in one table: company, role, status, applied date and note count, filterable by status, with counters for totals, interviews, offers and response rate. Applications are added through a validated form that reuses a company already in the tracker instead of duplicating it, and each one has its own page with notes and a status control. The same list query is also exposed as a JSON API. Built with AI assistance, with the schema, queries and validation specified up front.',
    problem:
      'The dashboard needs a note count next to each application, and a plain join multiplied the rows. The status filters, the counters and the ordering all run over the same table, so they had to stay fast as it grew.',
    solution:
      'Notes are counted with a LATERAL join, so only the rows the dashboard actually returns are counted. A composite index matches the filter-and-sort the dashboard runs, and the test suite asserts with EXPLAIN that the planner uses it, so a query change that loses the index fails the build. 23 tests, none of them needing a live database.',
    features: [
      'Dashboard with status filters and counters for totals, interviews, offers and response rate',
      'Validated add form that reuses an existing company instead of duplicating it',
      'Per-application notes, newest first, and a status control on the application page',
      'JSON API returning the same list query the dashboard uses',
      'Postgres schema with two foreign keys, a status enum and a check constraint',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'SQL', 'Vitest', 'Vercel'],
    screenshots: ['/job-tracker-preview.png'],
    githubUrl: 'https://github.com/AHMED154863/job-tracker',
    liveDemoUrl: 'https://job-tracker-ahmed-zakaria2.vercel.app',
  },
  {
    title: 'Nova, a MEAN e-commerce store',
    slug: 'nova-mean-store',
    category: 'Full Stack',
    featured: true,
    summary:
      'A storefront and admin dashboard on Angular, Express and MongoDB: searchable catalogue, JWT sign-in, wishlist, cart and a three-step cash-on-delivery checkout.',
    overview:
      'Nova is a complete store. Customers get a searchable catalogue with category and brand filters, product pages with an image gallery, a wishlist, a cart and a three-step cash-on-delivery checkout with order history. Admins get a dashboard for products, categories, brands and orders, with counts and revenue. The front end is Angular 22 with signals, zoneless change detection and Material 3; the API is Express 5 on MongoDB Atlas, deployed as a Vercel serverless function.',
    problem:
      'An order total cannot be trusted from the browser: a client can post any number it likes, while prices and stock have to be right at the moment the order is created, not when the cart was filled.',
    solution:
      'The server recalculates the total from the products in the database when an order is created and ignores any total sent by the client, then clears the cart only after the order is stored. The 24 API tests run against an in-memory MongoDB and cover exactly these edges: a client-sent total being ignored, empty-cart and missing-address rejection, and a customer being refused the admin routes.',
    features: [
      'Catalogue with keyword search, category and brand filters, sorting and pagination',
      'Product page with image gallery, quantity picker and similar products',
      'Register and sign in with JWT, profile page, wishlist, cart with a live total',
      'Three-step checkout: cart, delivery address, cash on delivery, then order history',
      'Admin dashboard for products, categories, brands and orders with a status control',
      '24 API tests and 4 front-end tests',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Tailwind CSS'],
    screenshots: ['/nova-store-preview.png'],
    githubUrl: 'https://github.com/AHMED154863/mean-ecommerce-store',
    liveDemoUrl: 'https://nova-store-five-blond.vercel.app',
  },
  {
    title: 'NTI Store, an Arabic RTL storefront',
    slug: 'nti-store',
    category: 'Full Stack',
    featured: true,
    summary:
      'An Arabic right-to-left clothing store on Angular and Express: category and subcategory hierarchy, prices with a previous price and stock state, and an admin dashboard.',
    overview:
      'An Arabic-first clothing store: catalogue with a category and subcategory hierarchy, keyword search with suggestions, product pages with an image gallery, cart and checkout, and an admin dashboard for products, orders, messages, site content and the gallery. It started as the final project of the NTI MEAN-stack training and is deployed as a working demo.',
    problem:
      'Two things break in an Arabic store that does not plan for them. The layout mirrors, so a left/right rule that looks right in English lands wrong in RTL. And a cart that stores only the current price quietly reprices a product the customer added earlier, so the total at checkout is not the total they saw.',
    solution:
      'Layout follows the document direction with logical CSS properties, so the catalogue, product page, cart and admin all mirror together. Each cart line keeps the price it was added at: when an admin changes a price, the cart marks the line with the old price and whether it went up or down instead of repricing it silently. Guests can fill a cart before signing in.',
    features: [
      'Arabic RTL catalogue with category and subcategory hierarchy',
      'Keyword search with typeahead suggestions',
      'Price, previous price and stock state on every product',
      'Cart that flags a price change instead of repricing the line silently',
      'Admin dashboard for products, orders, messages and site content',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
    screenshots: ['/nti-store-preview.png'],
    githubUrl: 'https://github.com/AHMED154863/nti-clothing-store',
    liveDemoUrl: 'https://nti-store.vercel.app',
  },
];

const skills = [
  { name: 'Angular', category: 'Frontend', featured: true },
  { name: 'React', category: 'Frontend', featured: true },
  { name: 'Node.js', category: 'Backend', featured: true },
  { name: 'Express', category: 'Backend', featured: true },
  { name: 'MongoDB', category: 'Database', featured: true },
  { name: 'PostgreSQL', category: 'Database', featured: true },
  { name: 'TypeScript', category: 'Frontend', featured: true },
  { name: 'JavaScript', category: 'Programming Languages', featured: true },
  { name: 'REST APIs', category: 'Backend', featured: false },
  { name: 'SQL', category: 'Database', featured: false },
  { name: 'Mongoose', category: 'Database', featured: false },
  { name: 'JWT authentication', category: 'Backend', featured: false },
  { name: 'Vue.js', category: 'Frontend', featured: false },
  { name: 'HTML5', category: 'Frontend', featured: false },
  { name: 'CSS3', category: 'Frontend', featured: false },
  { name: 'Bootstrap', category: 'Frontend', featured: false },
  { name: 'Tailwind CSS', category: 'Frontend', featured: false },
  { name: 'Git', category: 'Tools & Technologies', featured: false },
  { name: 'GitHub', category: 'Tools & Technologies', featured: false },
  { name: 'Vitest', category: 'Tools & Technologies', featured: false },
  { name: 'Vercel', category: 'Tools & Technologies', featured: false },
];

const experiences = [
  {
    organization: 'Logic Design',
    title: 'Front-End Developer',
    description:
      'Built the front end of corporate websites for 14 clients, adapting layouts and components to each client branding, browser requirements and handoff needs. Kept shared components consistent while working across parallel client projects in a six-person cross-functional team.',
    startDate: '2025-10-01',
    endDate: '2026-04-30',
    isCurrent: false,
  },
  {
    organization: 'Designido',
    title: 'Front-End Developer Intern',
    description:
      'Built reusable Vue.js components for a service and learning centre platform, reused across two concurrent projects with different design systems. Shipped responsive, interactive front-end features for a restaurant ordering application.',
    startDate: '2023-06-01',
    endDate: '2023-09-30',
    isCurrent: false,
  },
];

const education = [
  {
    institution: 'Arab Open University',
    degree: 'BSc Computer Science',
    fieldOfStudy: 'Computer Science',
    description: 'Graduated January 2026.',
    endDate: '2026-01-31',
  },
];

const certifications = [
  {
    name: 'MEAN Stack Development Diploma',
    issuer: 'National Telecommunication Institute (NTI)',
    description: 'MEAN stack training: MongoDB, Express, Angular and Node.js.',
  },
];

let seededThisProcess = false;

async function ensureContentSeeded() {
  if (seededThisProcess) {
    return;
  }
  seededThisProcess = true;

  const marker = await Setting.findOne({ key: 'contentversion' });
  if (marker && marker.value === CONTENT_VERSION) {
    return;
  }

  await Profile.findOneAndUpdate(
    {},
    { $set: profile },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  for (const project of projects) {
    const { slug, ...fields } = project;
    await Project.findOneAndUpdate(
      { slug },
      { $set: fields, $setOnInsert: { slug } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }
  await Project.deleteMany({ slug: { $nin: projects.map((project) => project.slug) } });

  await Skill.deleteMany({});
  await Skill.insertMany(skills);

  await Experience.deleteMany({});
  await Experience.insertMany(experiences);

  await Education.deleteMany({});
  await Education.insertMany(education);

  await Certification.deleteMany({});
  await Certification.insertMany(certifications);

  await Setting.findOneAndUpdate(
    { key: 'contentversion' },
    { $set: { value: CONTENT_VERSION } },
    { upsert: true, setDefaultsOnInsert: true },
  );

  console.log(`Portfolio content seeded at version ${CONTENT_VERSION}`);
}

module.exports = { CONTENT_VERSION, ensureContentSeeded };
