export interface DailyQuizQuestion {
  id: string;
  category: 'System Design' | 'DSA Concepts' | 'Database Internals' | 'Concurrency & JS';
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  companies: string[];
  question: string;
  codeSnippet?: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  deepDive: {
    keyTakeaway: string;
    interviewerTip: string;
    complexityOrTradeoff?: string;
  };
}

export const DAILY_QUIZ_QUESTIONS: DailyQuizQuestion[] = [
  {
    id: 'quiz-01',
    category: 'System Design',
    topic: 'Distributed Caching & Eviction',
    difficulty: 'Medium',
    companies: ['Google', 'Meta', 'Amazon'],
    question: 'In a high-throughput microservices architecture with a Redis cache cluster, which caching pattern completely avoids cache stampede (thundering herd) during cache invalidation?',
    options: [
      { id: 'A', text: 'Cache-Aside (Lazy Loading) with standard synchronous DB fallbacks' },
      { id: 'B', text: 'Probabilistic Early Expiration (XFetch algorithm) or Mutex Distributed Locks (e.g. Redlock)' },
      { id: 'C', text: 'Setting TTL to 0 so all requests query the primary database simultaneously' },
      { id: 'D', text: 'Write-Through caching without any replication replicas' },
    ],
    correctOptionId: 'B',
    explanation: 'Cache stampede occurs when a hot cache key expires and thousands of concurrent requests miss the cache simultaneously, overloading the DB. Probabilistic Early Expiration (recalculating the cache in the background before strict expiry) and Mutex Locks (only 1 worker recalculates while others wait or get stale data) are the gold standard remedies.',
    deepDive: {
      keyTakeaway: 'Never let 10,000 concurrent threads race to regenerate an expensive hot key upon cache miss.',
      interviewerTip: 'Mention XFetch delta-beta logarithmic formula or Redis Lua mutex locks to demonstrate L6 Staff-level depth.',
      complexityOrTradeoff: 'Trade-off: Mutex lock adds minor latency for waiting requests; Early async refresh consumes slight background compute.',
    },
  },
  {
    id: 'quiz-02',
    category: 'DSA Concepts',
    topic: 'Time Complexity & Amortized Analysis',
    difficulty: 'Medium',
    companies: ['Google', 'Apple', 'Uber'],
    question: 'What is the amortized time complexity of inserting N elements sequentially into a dynamic array (like std::vector in C++ or ArrayList in Java) that doubles its capacity when full?',
    options: [
      { id: 'A', text: 'O(N log N) total, O(log N) amortized per insert' },
      { id: 'B', text: 'O(N²) total, O(N) amortized per insert' },
      { id: 'C', text: 'O(N) total, O(1) amortized per insert' },
      { id: 'D', text: 'O(1) total, O(1/N) amortized per insert' },
    ],
    correctOptionId: 'C',
    explanation: 'Doubling capacity occurs at powers of 2 (1, 2, 4, 8, ... N). The total copy operations sum up to 1 + 2 + 4 + ... + N = 2N - 1 = O(N). Dividing total O(N) work across N inserts yields O(1) amortized time per insertion.',
    deepDive: {
      keyTakeaway: 'Geometric scaling (e.g. 2x multiplier) guarantees O(1) amortized insertion, whereas arithmetic expansion (e.g. +100 elements) degrades to O(N²).',
      interviewerTip: 'In live coding, use the Aggregate Method or Banker/Potential Method to mathematically prove amortized bounds.',
      complexityOrTradeoff: 'Worst-case single insert: O(N) when reallocation triggers. Amortized insert: O(1).',
    },
  },
  {
    id: 'quiz-03',
    category: 'System Design',
    topic: 'Consistent Hashing & Ring Rebalancing',
    difficulty: 'Hard',
    companies: ['Amazon', 'Netflix', 'Discord'],
    question: 'Why do production distributed key-value stores (such as DynamoDB and Cassandra) place hundreds of "Virtual Nodes" (vnodes) per physical machine on the consistent hashing ring?',
    options: [
      { id: 'A', text: 'To encrypt keys using SHA-256 before hashing to the ring' },
      { id: 'B', text: 'To prevent hot spots and achieve uniform data distribution across heterogeneous servers' },
      { id: 'C', text: 'To guarantee strict ACID serializable transactions across multi-node partitions' },
      { id: 'D', text: 'To avoid needing replication factor quorum reads' },
    ],
    correctOptionId: 'B',
    explanation: 'With few physical nodes, random hash placement causes statistical clustering (non-uniform distribution where one node gets 40% of traffic). By mapping each physical server to 100-256 virtual positions on the 2^32 ring, load distributes evenly, and node failures redistribute slices equally among all remaining servers.',
    deepDive: {
      keyTakeaway: 'Virtual nodes transform the hash ring from a coarse lottery into an evenly partitioned statistical distribution.',
      interviewerTip: 'Highlight how vnodes enable weighted capacity: a 64GB RAM node can be assigned 256 vnodes, while a 32GB RAM node receives 128 vnodes.',
      complexityOrTradeoff: 'Trade-off: Minimal additional memory to maintain the virtual ring topology vs. massive reduction in partition hot-spots.',
    },
  },
  {
    id: 'quiz-04',
    category: 'DSA Concepts',
    topic: 'Cycle Detection & Pointer Math',
    difficulty: 'Easy',
    companies: ['Microsoft', 'Amazon', 'Meta'],
    question: 'In Floyd\'s Tortoise and Hare cycle detection algorithm on a linked list with cycle length C and non-cycle length L, why do the pointers always meet if a cycle exists?',
    options: [
      { id: 'A', text: 'The fast pointer travels at 3x speed, skipping nodes until modulo equals 0' },
      { id: 'B', text: 'The relative speed between fast (2 steps) and slow (1 step) is exactly 1 step/iteration, reducing the gap by 1 each step' },
      { id: 'C', text: 'Both pointers reverse direction upon reaching the cycle tail' },
      { id: 'D', text: 'The slow pointer pauses at the cycle entrance until the fast pointer catches up' },
    ],
    correctOptionId: 'B',
    explanation: 'When both pointers enter the cycle, the fast pointer is behind the slow pointer by some distance d < C. Because fast moves 2 steps and slow moves 1 step per turn, the relative distance decreases by exactly 1 each step (d, d-1, d-2, ... 0), making it mathematically impossible for the fast pointer to "hop over" the slow pointer without meeting.',
    deepDive: {
      keyTakeaway: 'Relative speed of 1 guarantees convergence in at most C iterations once inside the cycle.',
      interviewerTip: 'To find the cycle start node: after meeting, reset one pointer to head and move both at 1 step/turn; they meet at the cycle entry.',
      complexityOrTradeoff: 'Time Complexity: O(L + C) = O(N). Space Complexity: O(1) auxiliary pointers.',
    },
  },
  {
    id: 'quiz-05',
    category: 'Database Internals',
    topic: 'B+ Tree vs LSM Tree',
    difficulty: 'Hard',
    companies: ['Meta', 'Netflix', 'Google'],
    question: 'Why do write-heavy distributed databases (e.g., Apache Cassandra, RocksDB) choose Log-Structured Merge (LSM) Trees over traditional B+ Trees?',
    options: [
      { id: 'A', text: 'LSM Trees eliminate all disk I/O by executing purely in L3 CPU cache' },
      { id: 'B', text: 'LSM Trees convert random disk writes into high-speed sequential append writes via MemTable & SSTables' },
      { id: 'C', text: 'LSM Trees provide O(1) worst-case point lookups without requiring Bloom Filters' },
      { id: 'D', text: 'B+ Trees cannot support range queries or index traversals' },
    ],
    correctOptionId: 'B',
    explanation: 'B+ Trees perform in-place updates, requiring random disk writes and page splits that saturate disk I/O. LSM Trees write sequentially to an append-only commit log and in-memory MemTable, periodically flushing immutable sorted string tables (SSTables) to disk sequentially at 10x-50x higher write throughput.',
    deepDive: {
      keyTakeaway: 'Sequential disk write throughput is orders of magnitude faster than random writes, even on NVMe SSDs.',
      interviewerTip: 'Acknowledge the read penalty: LSM trees require Bloom Filters and background compaction (Leveled or Size-Tiered) to manage read amplification.',
      complexityOrTradeoff: 'Trade-off: Extreme write throughput vs. background compaction overhead and read amplification.',
    },
  },
  {
    id: 'quiz-06',
    category: 'Concurrency & JS',
    topic: 'Event Loop Execution Priority',
    difficulty: 'Medium',
    companies: ['Stripe', 'Google', 'Airbnb'],
    question: 'Given the snippet below, what is the exact output sequence printed to the console?\n\nconsole.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);',
    options: [
      { id: 'A', text: '1 -> 2 -> 3 -> 4' },
      { id: 'B', text: '1 -> 4 -> 2 -> 3' },
      { id: 'C', text: '1 -> 4 -> 3 -> 2' },
      { id: 'D', text: '3 -> 1 -> 4 -> 2' },
    ],
    correctOptionId: 'C',
    explanation: '1 and 4 execute synchronously on the Call Stack. setTimeout(..., 0) queues a callback into the Macrotask queue. Promise.resolve().then(...) queues into the Microtask queue. When the Call Stack empties, the Event Loop drains the Microtask queue (logging 3) before picking the first Macrotask (logging 2).',
    deepDive: {
      keyTakeaway: 'Microtasks (Promises, queueMicrotask, MutationObserver) always execute before Macrotasks (setTimeout, setInterval, I/O).',
      interviewerTip: 'In Node.js, process.nextTick() has its own priority queue that drains even before standard Promise microtasks.',
      complexityOrTradeoff: 'Starvation Risk: An infinite loop of resolving microtasks will starve UI rendering and macrotask processing.',
    },
  },
  {
    id: 'quiz-07',
    category: 'System Design',
    topic: 'CAP Theorem & Quorum Consensus',
    difficulty: 'Medium',
    companies: ['Amazon', 'Microsoft', 'Apple'],
    question: 'In a distributed database with replication factor N = 5, what minimal Read Quorum (R) and Write Quorum (W) configuration guarantees Strong Consistency (preventing stale reads)?',
    options: [
      { id: 'A', text: 'R = 1, W = 1' },
      { id: 'B', text: 'R = 2, W = 2' },
      { id: 'C', text: 'R = 3, W = 3 (such that R + W > N)' },
      { id: 'D', text: 'R = 5, W = 1' },
    ],
    correctOptionId: 'C',
    explanation: 'By the Pigeonhole Principle, strong consistency is guaranteed when R + W > N. When N = 5, choosing R = 3 and W = 3 guarantees that the set of nodes read from and the set of nodes written to will overlap on at least one node containing the latest timestamp/version.',
    deepDive: {
      keyTakeaway: 'R + W > N ensures the intersection between the write set and read set is non-empty.',
      interviewerTip: 'For write-heavy systems, tune W = 2, R = 4 (fast writes). For read-heavy systems, tune W = 4, R = 2 (fast reads).',
      complexityOrTradeoff: 'Trade-off: Higher quorum values improve consistency guarantees at the expense of latency and availability if nodes partition.',
    },
  },
  {
    id: 'quiz-08',
    category: 'DSA Concepts',
    topic: 'Monotonic Stack & Optimal Traversal',
    difficulty: 'Medium',
    companies: ['Google', 'Meta', 'Bloomberg'],
    question: 'Why is a Monotonic Decreasing Stack capable of solving the "Daily Temperatures" (Next Greater Element) problem in O(N) time instead of O(N²)?',
    options: [
      { id: 'A', text: 'It uses binary search on stack indices during each iteration' },
      { id: 'B', text: 'Every element is pushed onto the stack exactly once and popped at most once across the entire array' },
      { id: 'C', text: 'It sorts the entire array in O(N) time using bucket sort' },
      { id: 'D', text: 'It allocates an auxiliary 2D memoization matrix' },
    ],
    correctOptionId: 'B',
    explanation: 'Although there is a while-loop inside the for-loop, each index is pushed onto the stack exactly once and popped at most once. Therefore, the aggregate number of stack operations is at most 2N, guaranteeing strictly O(N) linear time complexity.',
    deepDive: {
      keyTakeaway: 'Inner loops do not mean O(N²) if work is bounded amortized across all items (max 1 push + 1 pop per item).',
      interviewerTip: 'Use a monotonic stack whenever you need the nearest larger/smaller neighbor to the left or right.',
      complexityOrTradeoff: 'Time Complexity: O(N). Space Complexity: O(N) in worst case (strictly decreasing temperatures).',
    },
  },
  {
    id: 'quiz-09',
    category: 'System Design',
    topic: 'Distributed Rate Limiting & Token Bucket',
    difficulty: 'Medium',
    companies: ['Stripe', 'Cloudflare', 'Uber'],
    question: 'Why is Token Bucket preferred over Fixed Window Counter for API gateway rate limiting at companies like Stripe and Cloudflare?',
    options: [
      { id: 'A', text: 'Fixed Window allows 2x the burst rate at the window boundary edges (e.g. at 00:59 and 01:01)' },
      { id: 'B', text: 'Token Bucket requires zero memory or state storage in Redis' },
      { id: 'C', text: 'Fixed Window Counter cannot be implemented in distributed environments' },
      { id: 'D', text: 'Token Bucket completely prohibits any short bursts of legitimate traffic' },
    ],
    correctOptionId: 'A',
    explanation: 'In a Fixed Window of 100 req/min, a client can send 100 requests at 00:59 and another 100 requests at 01:00 (200 requests within a 2-second window), potentially crashing backend services. Token Bucket smoothly refills tokens at a fixed rate while allowing bounded burst capacity.',
    deepDive: {
      keyTakeaway: 'Fixed windows suffer from boundary spikes. Token bucket and sliding log window eliminate edge vulnerability.',
      interviewerTip: 'In an interview, explain how Token Bucket can be stored in Redis in just 2 fields: `last_refill_timestamp` and `current_tokens`, refilled mathematically on each request without running background timers.',
      complexityOrTradeoff: 'Space: O(1) per user in Redis. Time: O(1) atomic Lua script execution.',
    },
  },
  {
    id: 'quiz-10',
    category: 'DSA Concepts',
    topic: 'Trie vs Hash Map for Prefix Search',
    difficulty: 'Easy',
    companies: ['Google', 'Amazon', 'Twitter'],
    question: 'What is the primary operational advantage of a Trie (Prefix Tree) over a standard Hash Map when implementing an Autocomplete Typeahead search bar?',
    options: [
      { id: 'A', text: 'Trie guarantees O(1) worst-case string lookups regardless of key length' },
      { id: 'B', text: 'Trie allows finding all words sharing a common prefix in O(prefix_length + results) time without scanning unrelated dictionary words' },
      { id: 'C', text: 'Trie consumes significantly less memory than a compact Hash Set for random short strings' },
      { id: 'D', text: 'Trie supports lock-free concurrent writes across multi-threads out of the box' },
    ],
    correctOptionId: 'B',
    explanation: 'A Hash Map only supports exact key lookups (or requires an expensive O(Total_Dictionary_Keys) full scan to filter by prefix). A Trie navigates directly to the prefix node in O(L) steps and then traverses only matching descendant subtrees.',
    deepDive: {
      keyTakeaway: 'Tries excel at prefix matching, longest common prefix, and autocomplete ranking.',
      interviewerTip: 'For interview scalability, mention caching Top 10 popular search suggestions directly at each Trie node to achieve O(prefix_len) instant retrieval.',
      complexityOrTradeoff: 'Prefix Lookup: O(K) where K is prefix length. Memory: Higher node pointer overhead than flat strings unless using Radix/Patricia Trie compaction.',
    },
  },
];

// Helper to get today's question based on deterministic 24-hour UTC day index
export function getDailyQuizForDate(date: Date = new Date()): {
  question: DailyQuizQuestion;
  dayIndex: number;
  dateKey: string;
  secondsUntilNext: number;
} {
  const dateKey = date.toISOString().slice(0, 10);
  // Calculate day index since epoch
  const dayIndex = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
  const questionIndex = Math.abs(dayIndex) % DAILY_QUIZ_QUESTIONS.length;
  const question = DAILY_QUIZ_QUESTIONS[questionIndex];

  // Calculate seconds remaining until midnight UTC
  const nextMidnight = new Date(date);
  nextMidnight.setUTCHours(24, 0, 0, 0);
  const secondsUntilNext = Math.max(0, Math.floor((nextMidnight.getTime() - date.getTime()) / 1000));

  return {
    question,
    dayIndex,
    dateKey,
    secondsUntilNext,
  };
}
