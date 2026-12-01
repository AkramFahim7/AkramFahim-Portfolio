/**
 * Featured portfolio projects ordered by showcase priority.
 * To add real screenshots later:
 * 1. Place images inside `public/images/projects/` (e.g., `invoiceflow.png`).
 * 2. Set `screenshot: '/images/projects/invoiceflow.png'` on the matching project.
 * 3. If `screenshot` is null, the UI renders a bespoke interactive project preview.
 */
export const projects = [
  {
    id: '01',
    slug: 'invoiceflow',
    name: 'InvoiceFlow',
    subtitle: 'Full-Stack Invoice & Payment Automation System',
    category: 'Business Automation & FinTech',
    featured: true,
    screenshot: null,
    screenshotAlt: 'InvoiceFlow billing automation dashboard and scheduled payment reminders preview',
    githubUrl: 'https://github.com/AkramFahim7/InvoiceFlow-Automation-System',
    liveUrl: null,
    overview:
      'A production-oriented business automation platform built with React.js, Node.js, Express.js, and MySQL to manage customer billing, invoice lifecycles, payment records, automated email reminders, and multi-format financial reporting.',
    problemStatement:
      'Growing businesses and freelancers lose time manually tracking invoice due dates, following up on overdue payments, generating compliant billing documents, and reconciling financial exports without risking duplicate notifications or data leaks across accounts.',
    proposedSolution:
      'Built a tenant-isolated full-stack billing engine backed by a normalized 10-table MySQL schema with ACID transactions, scheduled Node-Cron reminder jobs with duplicate-prevention checks, PDFKit/ExcelJS document pipelines, and hardened REST APIs.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'Node-Cron',
      'Nodemailer',
      'PDFKit',
      'ExcelJS',
    ],
    features: [
      'Customer billing management & invoice creation',
      'Payment tracking & overdue invoice monitoring',
      'Scheduled payment reminders via Node-Cron & Nodemailer',
      'Duplicate-prevention mechanism for automated emails',
      'PDF invoice generation using PDFKit',
      'Multi-sheet Excel financial reports via ExcelJS',
      'Secure CSV exports with formula-injection protection',
      'JWT auth, bcrypt hashing, security headers & rate limiting',
      'Normalized 10-table MySQL schema with ACID transactions',
      'Tenant-level data isolation & automated unit testing',
    ],
    implementationHighlights: [
      'Designed and implemented RESTful APIs over a normalized 10-table MySQL database with foreign key constraints, ACID transactions, and strict tenant-level data isolation.',
      'Automated invoice delivery, payment confirmations, and overdue payment reminders using Node-Cron and Nodemailer with duplicate-prevention mechanisms.',
      'Integrated PDF invoice generation (PDFKit), multi-sheet Excel reports (ExcelJS), and CSV exports hardened against spreadsheet formula injection.',
      'Protected endpoints with JWT authentication, bcrypt password hashing, security headers, and rate limiting, alongside modular architecture and automated unit testing.',
    ],
    metrics: [
      { label: 'Database Schema', value: '10-Table Normalized MySQL' },
      { label: 'Data Integrity', value: 'ACID Transactions & Tenant Isolation' },
      { label: 'Document Exports', value: 'PDF, Multi-Sheet Excel, Safe CSV' },
    ],
  },
  {
    id: '02',
    slug: 'pos-system',
    name: 'Full-Stack POS System',
    subtitle: 'Point of Sale, Inventory & Transactional Checkout Platform',
    category: 'Enterprise & Retail Systems',
    featured: true,
    screenshot: null,
    screenshotAlt: 'Full-Stack POS System checkout terminal, inventory tracking, and RBAC dashboard preview',
    githubUrl: 'https://github.com/AkramFahim7/POS-System',
    liveUrl: null,
    overview:
      'A full-stack Point of Sale and inventory management platform built with React.js, Node.js, Express.js, and MySQL to streamline retail checkout, stock control, customer records, and role-based operations.',
    problemStatement:
      'Retail environments need fast checkout workflows that keep product stock synchronized in real time, enforce clear permission boundaries between cashiers and administrators, and produce accurate receipts and sales summaries.',
    proposedSolution:
      'Architected a modular React.js and Express.js application backed by relational MySQL schemas, implementing JWT authentication with Admin/Cashier RBAC and transactional checkout routines that atomically record payments and decrement inventory.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'RESTful APIs'],
    features: [
      'Product catalog & real-time inventory management',
      'Transactional checkout with automated stock updates',
      'Sales processing & customer management',
      'JWT authentication & Role-Based Access Control (Admin / Cashier)',
      'Payment processing & invoice generation',
      'Printable customer receipts',
      'Operational dashboard reporting',
      'Modular full-stack REST API architecture',
    ],
    implementationHighlights: [
      'Designed RESTful APIs and relational MySQL database schemas for products, stock levels, customers, and sales transactions.',
      'Implemented JWT-based authentication and role-based access control separating Admin management privileges from Cashier checkout operations.',
      'Built transactional checkout functionality ensuring atomic stock updates, payment recording, invoice creation, and printable receipt output.',
      'Developed responsive React.js interfaces covering POS terminal operations, inventory tracking, and sales reporting.',
    ],
    metrics: [
      { label: 'Access Control', value: 'JWT + Admin & Cashier RBAC' },
      { label: 'Checkout Flow', value: 'Transactional Stock Sync' },
      { label: 'Output', value: 'Invoices & Printable Receipts' },
    ],
  },
  {
    id: '03',
    slug: 'expense-management-system',
    name: 'Expense Management System',
    subtitle: 'Personal Finance, Budgeting & Analytical Reporting App',
    category: 'Financial Web Application',
    featured: false,
    screenshot: null,
    screenshotAlt: 'Expense Management System dark-themed dashboard, budget limits, and financial analytics preview',
    githubUrl: 'https://github.com/AkramFahim7/Expense-manager',
    liveUrl: null,
    overview:
      'A full-stack personal finance management application engineered with Laravel, PHP, MySQL, Tailwind CSS, and Alpine.js for categorized transaction logging, monthly budget enforcement, and date-filtered financial reporting.',
    problemStatement:
      'Managing recurring expenses across multiple categories requires accurate database-level aggregations, visual budget thresholds, and strict per-user privacy controls without sluggish client-side calculations.',
    proposedSolution:
      'Built an MVC-structured Laravel application using relational MySQL schemas, efficient Eloquent ORM aggregation queries, Policy-based authorization for strict user isolation, and a responsive dark-themed Blade + Alpine.js interface verified with PHPUnit feature tests.',
    techStack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'PHPUnit'],
    features: [
      'Categorized transaction logging & full CRUD operations',
      'Monthly budget limit enforcement with visual progress tracking',
      'Date-filtered financial & analytical reports',
      'Secure user authentication & Policy-based authorization',
      'Database-level aggregations via Eloquent ORM',
      'Form Request validation & MVC architecture',
      'Dark-themed responsive Blade & Alpine.js UI',
      'PHPUnit feature test coverage',
    ],
    implementationHighlights: [
      'Designed relational MySQL database schemas and efficient Eloquent ORM queries leveraging database-level aggregations.',
      'Enforced data isolation and privacy between users via Laravel authentication and Policy-based authorization controls.',
      'Implemented monthly budget limit tracking with visual progress indicators and date-filtered analytical reporting.',
      'Applied clean MVC architecture, Form Request validation, and PHPUnit feature testing for maintainability.',
    ],
    metrics: [
      { label: 'Architecture', value: 'Laravel MVC + Policy Auth' },
      { label: 'Testing', value: 'PHPUnit Feature Tests' },
      { label: 'UI Stack', value: 'Blade + Tailwind + Alpine.js' },
    ],
  },
  {
    id: '04',
    slug: 'lumora',
    name: 'LUMORA',
    subtitle: 'AI-Based Mood Recognition & Music Recommendation System',
    category: 'AI & External API Integration',
    featured: false,
    screenshot: null,
    screenshotAlt: 'LUMORA mood analysis interface, Flask REST API bridge, and Spotify recommendation preview',
    githubUrl: 'https://github.com/Thanus31/LUMORA',
    liveUrl: null,
    overview:
      'A collaborative AI-powered mood recognition and music recommendation platform combining a responsive React.js frontend, Flask REST APIs, facial emotion detection, sentiment analysis, and the Spotify Web API.',
    problemStatement:
      'Static playlists rarely adapt to a listener’s real-time emotional state, while connecting computer-vision/NLP inference pipelines cleanly to a responsive frontend and third-party streaming API requires reliable REST orchestration.',
    proposedSolution:
      'Developed responsive React.js workflows and interactive sentiment survey forms connected to Flask REST endpoints that coordinate facial emotion detection and sentiment scoring to fetch mood-matched tracks via the Spotify Web API.',
    techStack: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Flask',
      'REST APIs',
      'Spotify Web API',
    ],
    features: [
      'Facial emotion detection & sentiment analysis workflow',
      'Interactive survey forms for sentiment-based mood scoring',
      'Real-time mood detection via Flask REST APIs',
      'Dynamic playlist generation using Spotify Web API',
      'Responsive React.js interface for mood & music discovery',
      'Collaborative Git/GitHub team development lifecycle',
    ],
    implementationHighlights: [
      'Built responsive React.js interfaces for mood analysis flows and personalized music recommendation views.',
      'Integrated React frontend components with Flask REST APIs for real-time mood detection and playlist generation.',
      'Implemented interactive survey forms supporting sentiment-based mood analysis alongside facial emotion detection.',
      'Collaborated across the full project lifecycle using Git and GitHub for version control and team coordination.',
    ],
    metrics: [
      { label: 'Backend Bridge', value: 'Flask REST APIs' },
      { label: 'External API', value: 'Spotify Web API' },
      { label: 'AI Signals', value: 'Facial Emotion + Sentiment' },
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

