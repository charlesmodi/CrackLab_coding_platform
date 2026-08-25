export interface MasterclassTopic {
  id: string;
  category: 'JavaScript' | 'React' | 'Node.js' | 'CS Fundamentals';
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Interview';
  description: string;
  codeSnippet: string;
  animatedExecutionSteps: {
    step: number;
    callStack: string[];
    webApis: string[];
    microtaskQueue: string[];
    macrotaskQueue: string[];
    consoleOutput: string[];
    explanation: string;
  }[];
  interviewQuestion: string;
  interviewAnswer: string;
  commonPitfalls: string[];
}

export const MASTERCLASS_TOPICS: MasterclassTopic[] = [
  {
    id: 'event-loop-microtasks',
    category: 'JavaScript',
    title: 'Event Loop, Microtasks & Macrotasks',
    difficulty: 'Interview',
    description: 'Master the exact order in which the JavaScript engine executes synchronous code, Microtasks (Promises, queueMicrotask), and Macrotasks (setTimeout, setInterval, I/O).',
    codeSnippet: `console.log("1. Synchronous A");

setTimeout(() => {
  console.log("2. setTimeout (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise 1 (Microtask)");
}).then(() => {
  console.log("4. Promise 2 (Microtask Chained)");
});

console.log("5. Synchronous B");`,
    animatedExecutionSteps: [
      {
        step: 1,
        callStack: ['console.log("1. Synchronous A")'],
        webApis: [],
        microtaskQueue: [],
        macrotaskQueue: [],
        consoleOutput: ['1. Synchronous A'],
        explanation: 'Synchronous line 1 executes immediately on the main Call Stack.',
      },
      {
        step: 2,
        callStack: ['setTimeout(...)'],
        webApis: ['Timer (0ms)'],
        microtaskQueue: [],
        macrotaskQueue: [],
        consoleOutput: ['1. Synchronous A'],
        explanation: 'setTimeout is offloaded to Web APIs timer thread. Callback is registered for macrotask queue.',
      },
      {
        step: 3,
        callStack: ['Promise.resolve().then(...)'],
        webApis: [],
        microtaskQueue: ['Promise 1 callback'],
        macrotaskQueue: ['setTimeout callback'],
        consoleOutput: ['1. Synchronous A'],
        explanation: 'Resolved promise `.then()` callback is pushed into the high-priority Microtask Queue.',
      },
      {
        step: 4,
        callStack: ['console.log("5. Synchronous B")'],
        webApis: [],
        microtaskQueue: ['Promise 1 callback'],
        macrotaskQueue: ['setTimeout callback'],
        consoleOutput: ['1. Synchronous A', '5. Synchronous B'],
        explanation: 'Synchronous line 11 executes. Call stack is now empty! Event loop checks Microtasks first.',
      },
      {
        step: 5,
        callStack: ['Promise 1 callback'],
        webApis: [],
        microtaskQueue: ['Promise 2 callback (chained)'],
        macrotaskQueue: ['setTimeout callback'],
        consoleOutput: ['1. Synchronous A', '5. Synchronous B', '3. Promise 1 (Microtask)'],
        explanation: 'Microtask Queue is drained. Promise 1 runs and queues Promise 2 before any macrotask can run.',
      },
      {
        step: 6,
        callStack: ['Promise 2 callback'],
        webApis: [],
        microtaskQueue: [],
        macrotaskQueue: ['setTimeout callback'],
        consoleOutput: ['1. Synchronous A', '5. Synchronous B', '3. Promise 1 (Microtask)', '4. Promise 2 (Microtask Chained)'],
        explanation: 'Promise 2 executes. Microtask Queue is completely empty! Now Event Loop picks the next Macrotask.',
      },
      {
        step: 7,
        callStack: ['setTimeout callback'],
        webApis: [],
        microtaskQueue: [],
        macrotaskQueue: [],
        consoleOutput: ['1. Synchronous A', '5. Synchronous B', '3. Promise 1 (Microtask)', '4. Promise 2 (Microtask Chained)', '2. setTimeout (Macrotask)'],
        explanation: 'Finally, setTimeout macrotask runs. Total execution complete!',
      },
    ],
    interviewQuestion: 'What is the priority difference between Microtasks and Macrotasks in JavaScript?',
    interviewAnswer: 'Microtasks (Promises, MutationObserver, queueMicrotask) have strict priority over Macrotasks (setTimeout, setInterval, setImmediate, I/O). After every macrotask and after synchronous script completion, the JavaScript engine completely drains the entire microtask queue before rendering or executing the next macrotask.',
    commonPitfalls: [
      'Assuming setTimeout(..., 0) runs immediately in 0ms before promises.',
      'Infinite microtask loops (e.g. recursive Promise chaining) that starve the event loop and freeze UI rendering.',
    ],
  },
  {
    id: 'react-reconciliation',
    category: 'React',
    title: 'React Fiber, Reconciliation & Render Cycles',
    difficulty: 'Advanced',
    description: 'Understand how React 18+ schedules renders, compares Virtual DOM trees with diffing heuristics, and why components re-render.',
    codeSnippet: `function CounterParent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Re-creates on every render unless memoized with useCallback
  const handleClick = useCallback(() => {
    console.log("Clicked:", count);
  }, [count]);

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ExpensiveChild onClick={handleClick} />
    </div>
  );
}`,
    animatedExecutionSteps: [
      {
        step: 1,
        callStack: ['Render Phase: CounterParent'],
        webApis: [],
        microtaskQueue: [],
        macrotaskQueue: [],
        consoleOutput: ['Render triggered by setText'],
        explanation: 'State change triggers Render Phase. React builds new Fiber node tree in memory.',
      },
      {
        step: 2,
        callStack: ['Reconciliation: Diffing Fiber Nodes'],
        webApis: [],
        microtaskQueue: [],
        macrotaskQueue: [],
        consoleOutput: ['Props shallow comparison on ExpensiveChild'],
        explanation: 'React compares previous Props vs new Props. Because count did not change, useCallback preserved handleClick reference.',
      },
      {
        step: 3,
        callStack: ['Commit Phase: DOM Mutation'],
        webApis: [],
        microtaskQueue: [],
        macrotaskQueue: [],
        consoleOutput: ['Only <input> DOM node updated in real browser DOM'],
        explanation: 'React skips re-rendering ExpensiveChild and applies minimal DOM updates in synchronous commit phase.',
      },
    ],
    interviewQuestion: 'Why does React require stable keys when rendering lists of elements?',
    interviewAnswer: 'Keys provide identity across renders. Without keys (or with array index keys during re-order/delete), React falls back to mutating elements sequentially, causing lost local component state, unmounted DOM elements, and severe performance degradation.',
    commonPitfalls: [
      'Using Math.random() or array indices as keys in dynamic lists.',
      'Creating object literals or arrow functions inside JSX without useCallback/useMemo in performance-sensitive components.',
    ],
  },
];
