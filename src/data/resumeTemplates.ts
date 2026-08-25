import { ResumeData, ATSProject } from '../types';

export const DEFAULT_RESUME: ResumeData = {
  fullName: 'Charles Modi',
  title: 'Full Stack Engineer & Distributed Systems Developer',
  email: 'charles241998@gmail.com',
  phone: '+1 (555) 234-8901',
  location: 'San Francisco, CA (Open to Remote / Relocation)',
  linkedin: 'https://linkedin.com/in/charlesmodi',
  github: 'https://github.com/charlesmodi',
  portfolio: 'https://charlesmodi.dev',
  summary: 'Performance-driven Full Stack Engineer with 4+ years of hands-on experience designing high-throughput web applications, real-time microservices, and AI-accelerated developer tools. Proven track record optimizing database queries by 45%, architecting scalable distributed systems serving 50k+ req/sec, and building low-latency React/TypeScript user interfaces.',
  targetRole: 'Senior Full Stack Software Engineer',
  targetCompany: 'Google / Meta / Big Tech',
  jobDescription: `Key Responsibilities:
- Design, develop, and operate high-scale distributed backend services and responsive frontend applications using TypeScript, React, and Node.js.
- Architect resilient microservices communicating via REST, gRPC, and Kafka/RabbitMQ message queues.
- Optimize database schemas and query performance across PostgreSQL, Redis, and NoSQL datastores.
- Collaborate with cross-functional engineering and product teams to drive technical excellence and maintain 99.99% service availability.
- Implement automated CI/CD pipelines, containerization with Docker/Kubernetes, and distributed telemetry.`,
  skills: {
    languages: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'Java', 'SQL', 'HTML5/CSS3'],
    frontend: ['React.js', 'Next.js', 'State Management (Redux/Zustand)', 'Tailwind CSS', 'WebSockets', 'Web Workers', 'Performance Profiling'],
    backend: ['Node.js', 'Express', 'NestJS', 'REST APIs', 'gRPC', 'Microservices Architecture', 'Authentication (OAuth/JWT)'],
    database: ['PostgreSQL', 'Redis (Caching & Rate Limiting)', 'MongoDB', 'Database Indexing & Query Tuning'],
    cloudDevOps: ['Docker', 'Kubernetes', 'AWS (ECS, S3, CloudFront)', 'CI/CD (GitHub Actions)', 'Prometheus', 'Grafana'],
    architecture: ['Distributed Systems', 'System Design', 'Event-Driven Architecture', 'Design Patterns (SOLID/OOP)'],
  },
  experience: [
    {
      id: 'exp-1',
      role: 'Full Stack Software Engineer',
      company: 'TechFlow Systems',
      location: 'San Francisco, CA',
      startDate: 'Jan 2023',
      endDate: 'Present',
      bulletPoints: [
        'Architected a distributed asynchronous job processing pipeline using Node.js and Redis Streams, reducing task execution latency by 42% under 35,000 req/sec peak traffic.',
        'Engineered 15+ responsive React/TypeScript micro-frontend modules with dynamic code splitting, slashing initial bundle size by 38% and boosting Lighthouse performance score to 96+.',
        'Migrated core customer indexing queries in PostgreSQL with composite indexing and CTE optimizations, cutting p99 query response time from 1.2s to 85ms.',
        'Implemented end-to-end telemetry and alerting using OpenTelemetry and Prometheus, reducing mean time to detection (MTTD) by 60%.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Software Engineer',
      company: 'DataScale Labs',
      location: 'Austin, TX',
      startDate: 'Jun 2021',
      endDate: 'Dec 2022',
      bulletPoints: [
        'Built real-time collaboration canvas with WebSockets and CRDTs in React, supporting 50+ concurrent users with zero document sync conflicts.',
        'Developed secure REST and GraphQL endpoints in Express with JWT authentication, role-based access control (RBAC), and token bucket rate limiters.',
        'Authored comprehensive unit and integration test suites with Jest and Playwright achieving 92% code coverage.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'CrackLab AI — Interactive Engineering & DSA Simulator',
      role: 'Creator & Lead Architect',
      techStack: ['React 19', 'TypeScript', 'Node.js', 'Gemini AI API', 'Monaco Editor', 'Tailwind CSS'],
      description: 'End-to-end interview command center featuring sandboxed compiler, live algorithm visualizer, and ATS resume matching engine.',
      bulletPoints: [
        'Architected an in-browser code execution sandbox with custom AST validation and timing benchmarks for 50+ algorithmic challenges.',
        'Built real-time memory and call stack visualizer capable of tracing complex pointer algorithms and event loop microtask phases at 60 FPS.',
        'Integrated Gemini AI with structured schema prompt engineering to provide progressive Level 1-5 hints without leaking direct solutions.',
      ],
      metrics: '50k+ simulated runs • Sub-50ms render latency • 100% test case isolation',
      whyItMatters: 'Demonstrates deep mastery of full-stack engineering, complex client-side state engines, AI integration, and developer tooling.',
    },
    {
      id: 'proj-2',
      title: 'High-Throughput Distributed Rate Limiter & Token Bucket Gateway',
      role: 'Backend Architect',
      techStack: ['Node.js', 'TypeScript', 'Redis (Lua Scripts)', 'Docker', 'Prometheus'],
      description: 'Production-ready distributed rate limiting middleware preventing API abuse and DDoS attacks across clustered services.',
      bulletPoints: [
        'Implemented sliding window log and token bucket algorithms executed atomically via Redis Lua scripts, achieving sub-2ms verification latency.',
        'Handled 60,000 requests/second load test on a 3-node cluster with zero dropped connections and 99.99% rate enforcement accuracy.',
        'Packaged as a lightweight NPM middleware with Dockerized integration tests and customizable tier-based quota rules.',
      ],
      metrics: '60,000 req/sec benchmarked • <2ms Redis evaluation • Zero race conditions',
      whyItMatters: 'Directly maps to Big Tech backend requirements for distributed concurrency, caching architectures, and defensive programming.',
    },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'University of California',
      year: '2021',
      details: 'Relevant Coursework: Data Structures & Algorithms, Distributed Systems, Database Management Systems, Computer Networks.',
    },
  ],
};

export const ROLE_BASED_PROJECT_TEMPLATES: Record<string, ATSProject[]> = {
  'Full Stack Engineer': [
    {
      id: 'fs-1',
      title: 'Real-Time Multi-Tenant Collaborative Document Engine',
      role: 'Full Stack Architect',
      techStack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL', 'Redis'],
      description: 'Collaborative real-time markdown editor with operational transformation and conflict resolution.',
      bulletPoints: [
        'Architected client-server synchronization protocol via WebSockets handling 100+ concurrent edits per room with 0 document corruptions.',
        'Implemented optimistic UI updates with client-side rollback on network disconnects, maintaining seamless UX under poor connectivity.',
        'Designed multi-tenant PostgreSQL database with row-level security (RLS) and connection pooling with PgBouncer.',
      ],
      metrics: '100+ concurrent collaborators • <15ms broadcast latency • 99.99% data integrity',
      whyItMatters: 'Proves high-level full-stack fluency across complex state synchronization, backend sockets, and multi-tenant security.',
    },
    {
      id: 'fs-2',
      title: 'Distributed E-Commerce Microservices Platform',
      role: 'Full Stack Developer',
      techStack: ['Next.js', 'Express', 'Kafka', 'Redis', 'Docker', 'Stripe API'],
      description: 'Event-driven checkout and inventory management platform with transactional outbox pattern.',
      bulletPoints: [
        'Designed idempotent payment processing microservice handling asynchronous Stripe webhooks with distributed Redis locks.',
        'Published order events to Apache Kafka topics, decoupling inventory reservation, notification, and invoice generation services.',
        'Implemented server-side rendering (SSR) and dynamic edge caching in Next.js, reducing First Contentful Paint (FCP) by 55%.',
      ],
      metrics: '10k+ daily transactions • 0 double-charges • 350ms average page load',
      whyItMatters: 'Matches Tier-1 e-commerce and SaaS job descriptions requiring distributed transactions and event streaming.',
    },
  ],
  'Frontend Engineer': [
    {
      id: 'fe-1',
      title: 'High-Performance Web-Based Audio/Visual Timeline Editor',
      role: 'Lead Frontend Engineer',
      techStack: ['React 19', 'TypeScript', 'Web Audio API', 'HTML5 Canvas', 'Web Workers', 'Tailwind CSS'],
      description: 'Interactive multitrack waveform visualizer and timeline sequencer rendered via custom 60 FPS HTML5 Canvas engine.',
      bulletPoints: [
        'Engineered offscreen HTML5 Canvas rendering pipeline inside Web Workers, preventing main UI thread blocking during 4K zoom/pan operations.',
        'Optimized custom React hooks and spatial memoization grids to render 50,000+ waveform data points at steady 60 FPS.',
        'Integrated Web Audio API for precise millisecond audio buffer scheduling and real-time frequency analysis.',
      ],
      metrics: 'Steady 60 FPS under heavy load • 70% memory footprint reduction • 0 jank during resize',
      whyItMatters: 'Highlights deep DOM internals, Canvas rendering mathematics, Web Audio API, and advanced React profiling capabilities.',
    },
  ],
  'Backend / Distributed Systems Engineer': [
    {
      id: 'be-1',
      title: 'Distributed Key-Value Store with Raft Consensus',
      role: 'Systems Engineer',
      techStack: ['Go / Node.js', 'gRPC', 'Raft Consensus Protocol', 'LSM-Tree / LevelDB', 'Docker'],
      description: 'Fault-tolerant distributed key-value storage engine implementing leader election, log replication, and heartbeats.',
      bulletPoints: [
        'Implemented Raft consensus algorithm with leader election, term numbering, and snapshot compaction across 5-node cluster.',
        'Engineered Log-Structured Merge (LSM) storage engine with write-ahead logging (WAL) and SSTable compactions for O(1) sequential write throughput.',
        'Benchmarked partition tolerance using Chaos Mesh, proving zero data loss during split-brain network disconnects.',
      ],
      metrics: '5-node consensus cluster • 25,000 writes/sec • Zero split-brain data corruption',
      whyItMatters: 'Gold standard project for Staff / Senior Backend engineering interviews demonstrating true distributed systems expertise.',
    },
  ],
};
