import { SystemDesignNode, SystemDesignConnection } from '../types';

export interface SystemDesignScenario {
  id: string;
  title: string;
  category: string;
  difficulty: 'Medium' | 'Hard';
  description: string;
  scaleRequirements: {
    dAU: string;
    readWriteRatio: string;
    qpsPeak: string;
    storagePerYear: string;
  };
  keyRequirements: string[];
  initialNodes: SystemDesignNode[];
  initialConnections: SystemDesignConnection[];
  optimalArchitectureTips: string[];
}

export const SYSTEM_DESIGN_SCENARIOS: SystemDesignScenario[] = [
  {
    id: 'url-shortener',
    title: 'Design TinyURL / URL Shortener',
    category: 'Distributed Services',
    difficulty: 'Medium',
    description: 'Design a highly available and scalable URL shortening service like TinyURL or bit.ly, generating 7-character unique aliases and handling 100M new URLs monthly.',
    scaleRequirements: {
      dAU: '50 Million Users',
      readWriteRatio: '100:1 (Read-heavy)',
      qpsPeak: '100,000 Reads/sec, 1,000 Writes/sec',
      storagePerYear: '15 Terabytes / 5 Years',
    },
    keyRequirements: [
      'Short URL generation with Base62 encoding or Pre-generated Key Generation Service (KGS).',
      'Ultra low-latency redirection (p99 < 15ms) using multi-tier Redis caching.',
      'Analytics tracking (click counts, referrers) processed asynchronously via Kafka without blocking redirects.',
      'High availability with 99.999% uptime and zero single points of failure.',
    ],
    initialNodes: [
      { id: 'client', type: 'client', label: 'Web / Mobile Clients', x: 50, y: 150, status: 'healthy', metrics: { rps: 100000, latencyMs: 12 } },
      { id: 'cdn', type: 'cdn', label: 'Cloudflare Edge CDN', x: 220, y: 150, status: 'healthy', metrics: { rps: 80000, latencyMs: 4 } },
      { id: 'lb', type: 'load_balancer', label: 'Nginx Load Balancer', x: 390, y: 150, status: 'healthy', metrics: { rps: 20000, cpu: 34 } },
      { id: 'api', type: 'api_gateway', label: 'API Gateway / Auth', x: 560, y: 150, status: 'healthy', metrics: { rps: 20000, latencyMs: 8 } },
      { id: 'service', type: 'service', label: 'URL Redirect Service', x: 730, y: 150, status: 'healthy', metrics: { rps: 20000, cpu: 48 } },
      { id: 'cache', type: 'cache', label: 'Redis Cluster (80-20 Rule)', x: 900, y: 80, status: 'healthy', metrics: { rps: 18000, latencyMs: 1.5 } },
      { id: 'db', type: 'database', label: 'Distributed NoSQL (Cassandra)', x: 900, y: 220, status: 'healthy', metrics: { rps: 2000, latencyMs: 9 } },
      { id: 'queue', type: 'queue', label: 'Kafka Analytics Stream', x: 730, y: 300, status: 'healthy', metrics: { rps: 20000 } },
      { id: 'worker', type: 'worker', label: 'Analytics Aggregator Worker', x: 900, y: 300, status: 'healthy', metrics: { cpu: 22 } },
    ],
    initialConnections: [
      { id: 'c1', from: 'client', to: 'cdn', label: 'HTTPS / TLS 1.3' },
      { id: 'c2', from: 'cdn', to: 'lb', label: 'Cache Miss' },
      { id: 'c3', from: 'lb', to: 'api', label: 'Round Robin' },
      { id: 'c4', from: 'api', to: 'service', label: 'gRPC' },
      { id: 'c5', from: 'service', to: 'cache', label: '1. Check Cache (90% Hit)' },
      { id: 'c6', from: 'service', to: 'db', label: '2. Fallback Query' },
      { id: 'c7', from: 'service', to: 'queue', label: 'Async Log' },
      { id: 'c8', from: 'queue', to: 'worker', label: 'Consumer Group' },
    ],
    optimalArchitectureTips: [
      'Use 80/20 caching rule: 20% of the URLs will generate 80% of the traffic. Cache top URLs in Redis with LRU eviction.',
      'Base62 encoding (a-z, A-Z, 0-9) yields 62^7 = ~3.5 Trillion unique URLs.',
      'Use a standalone Key Generation Service (KGS) to pre-generate random 7-character tokens in advance to eliminate concurrency collisions.',
    ],
  },
  {
    id: 'youtube-streaming',
    title: 'Design YouTube / Video Streaming Platform',
    category: 'Media & Storage',
    difficulty: 'Hard',
    description: 'Architect a global video streaming platform capable of handling video uploads, distributed transcoding into multiple resolutions (1080p, 720p, 480p, 4K), adaptive bitrate streaming (HLS/DASH), and petabyte-scale storage.',
    scaleRequirements: {
      dAU: '500 Million Users',
      readWriteRatio: '200:1 (Heavy Read)',
      qpsPeak: '5,000,000 Concurrent Streams',
      storagePerYear: '100+ Petabytes / Year',
    },
    keyRequirements: [
      'Chunked video upload with resumable uploads on network failure.',
      'Asynchronous video transcoding pipeline using task queues and worker fleets.',
      'Global CDN video delivery with edge caching of initial video segments.',
      'Metadata search and recommendation engine with low latency.',
    ],
    initialNodes: [
      { id: 'client', type: 'client', label: 'Global Video Watchers', x: 50, y: 150, status: 'healthy', metrics: { rps: 500000 } },
      { id: 'cdn', type: 'cdn', label: 'Akamai / CloudFront Video CDN', x: 220, y: 150, status: 'healthy', metrics: { rps: 450000, latencyMs: 8 } },
      { id: 'lb', type: 'load_balancer', label: 'Global Traffic Manager', x: 390, y: 150, status: 'healthy', metrics: { rps: 50000 } },
      { id: 'service', type: 'service', label: 'Video Catalog & Meta API', x: 560, y: 150, status: 'healthy', metrics: { rps: 50000 } },
      { id: 'storage', type: 'storage', label: 'Distributed Blob / S3 Storage', x: 740, y: 80, status: 'healthy', metrics: { latencyMs: 25 } },
      { id: 'queue', type: 'queue', label: 'Transcoding Queue (Kafka)', x: 740, y: 220, status: 'healthy', metrics: { rps: 3000 } },
      { id: 'worker', type: 'worker', label: 'GPU Transcoder Workers (FFmpeg)', x: 920, y: 220, status: 'healthy', metrics: { cpu: 85 } },
      { id: 'db', type: 'database', label: 'PostgreSQL Sharded Metadata', x: 920, y: 80, status: 'healthy', metrics: { rps: 4500 } },
    ],
    initialConnections: [
      { id: 'c1', from: 'client', to: 'cdn', label: 'HLS / MPEG-DASH Chunks' },
      { id: 'c2', from: 'cdn', to: 'storage', label: 'Fetch Segment' },
      { id: 'c3', from: 'client', to: 'lb', label: 'Metadata & Likes' },
      { id: 'c4', from: 'lb', to: 'service', label: 'REST / GraphQL' },
      { id: 'c5', from: 'service', to: 'db', label: 'Read/Write Meta' },
      { id: 'c6', from: 'service', to: 'queue', label: 'Enqueue Upload' },
      { id: 'c7', from: 'queue', to: 'worker', label: 'Consume Job' },
      { id: 'c8', from: 'worker', to: 'storage', label: 'Write Multi-Bitrate HLS' },
    ],
    optimalArchitectureTips: [
      'Split video into 4-6 second chunks (.ts segments) and encode master .m3u8 playlist for adaptive bitrate switching based on client network bandwidth.',
      'Keep raw video in temporary cold storage; store converted multi-resolution chunks in distributed S3 with CDN edge caching.',
      'Decouple video metadata storage (PostgreSQL/Cassandra) from binary video chunk storage.',
    ],
  },
];
