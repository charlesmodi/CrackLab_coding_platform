import { Problem, TestCase, ProblemType, SQLTableSchema, ArchitectureComponent, TradeoffItem } from '../../types';
import { DSA_QUESTIONS, RawQuestionItem } from './dsaQuestions';
import { JAVASCRIPT_QUESTIONS } from './javascriptQuestions';
import { REACT_QUESTIONS } from './reactQuestions';
import { NODE_QUESTIONS } from './nodeQuestions';
import { SQL_QUESTIONS } from './sqlQuestions';
import { SYSTEM_DESIGN_QUESTIONS } from './systemDesignQuestions';
import { LLD_AND_CS_QUESTIONS } from './lldAndCsQuestions';
import { PROBLEMS_DATA } from '../problemsData';

export type { RawQuestionItem };

// Combine all 1000 questions into a single consolidated source of truth
export const ALL_1000_QUESTIONS: RawQuestionItem[] = [
  ...DSA_QUESTIONS,
  ...JAVASCRIPT_QUESTIONS,
  ...REACT_QUESTIONS,
  ...NODE_QUESTIONS,
  ...SQL_QUESTIONS,
  ...SYSTEM_DESIGN_QUESTIONS,
  ...LLD_AND_CS_QUESTIONS,
];

// Canonical short LeetCode function names and signatures
const CANONICAL_LEETCODE_FN_MAP: Record<string, { fnName: string; params: string; returnType: string }> = {
  // DSA
  'two sum': { fnName: 'twoSum', params: 'nums, target', returnType: 'number[]' },
  'best time to buy and sell stock': { fnName: 'maxProfit', params: 'prices', returnType: 'number' },
  'contains duplicate': { fnName: 'containsDuplicate', params: 'nums', returnType: 'boolean' },
  'product of array except self': { fnName: 'productExceptSelf', params: 'nums', returnType: 'number[]' },
  'maximum subarray': { fnName: 'maxSubArray', params: 'nums', returnType: 'number' },
  'maximum product subarray': { fnName: 'maxProduct', params: 'nums', returnType: 'number' },
  'rotate array': { fnName: 'rotate', params: 'nums, k', returnType: 'void' },
  'move zeroes': { fnName: 'moveZeroes', params: 'nums', returnType: 'void' },
  'merge sorted array': { fnName: 'merge', params: 'nums1, m, nums2, n', returnType: 'void' },
  'remove duplicates from sorted array': { fnName: 'removeDuplicates', params: 'nums', returnType: 'number' },
  'majority element': { fnName: 'majorityElement', params: 'nums', returnType: 'number' },
  'missing number': { fnName: 'missingNumber', params: 'nums', returnType: 'number' },
  'find all numbers disappeared in an array': { fnName: 'findDisappearedNumbers', params: 'nums', returnType: 'number[]' },
  'find the duplicate number': { fnName: 'findDuplicate', params: 'nums', returnType: 'number' },
  'set matrix zeroes': { fnName: 'setZeroes', params: 'matrix', returnType: 'void' },
  'spiral matrix': { fnName: 'spiralOrder', params: 'matrix', returnType: 'number[]' },
  'rotate image': { fnName: 'rotate', params: 'matrix', returnType: 'void' },
  'merge intervals': { fnName: 'merge', params: 'intervals', returnType: 'number[][]' },
  'insert interval': { fnName: 'insert', params: 'intervals, newInterval', returnType: 'number[][]' },
  'non-overlapping intervals': { fnName: 'eraseOverlapIntervals', params: 'intervals', returnType: 'number' },
  'valid anagram': { fnName: 'isAnagram', params: 's, t', returnType: 'boolean' },
  'group anagrams': { fnName: 'groupAnagrams', params: 'strs', returnType: 'string[][]' },
  'longest substring without repeating characters': { fnName: 'lengthOfLongestSubstring', params: 's', returnType: 'number' },
  'longest repeating character replacement': { fnName: 'characterReplacement', params: 's, k', returnType: 'number' },
  'permutation in string': { fnName: 'checkInclusion', params: 's1, s2', returnType: 'boolean' },
  'find all anagrams in a string': { fnName: 'findAnagrams', params: 's, p', returnType: 'number[]' },
  'minimum window substring': { fnName: 'minWindow', params: 's, t', returnType: 'string' },
  'longest palindromic substring': { fnName: 'longestPalindrome', params: 's', returnType: 'string' },
  'palindromic substrings': { fnName: 'countSubstrings', params: 's', returnType: 'number' },
  'valid palindrome': { fnName: 'isPalindrome', params: 's', returnType: 'boolean' },
  'valid palindrome ii': { fnName: 'validPalindrome', params: 's', returnType: 'boolean' },
  'string compression': { fnName: 'compress', params: 'chars', returnType: 'number' },
  'longest common prefix': { fnName: 'longestCommonPrefix', params: 'strs', returnType: 'string' },
  'reverse words in a string': { fnName: 'reverseWords', params: 's', returnType: 'string' },
  'string to integer (atoi)': { fnName: 'myAtoi', params: 's', returnType: 'number' },
  'decode string': { fnName: 'decodeString', params: 's', returnType: 'string' },
  'top k frequent elements': { fnName: 'topKFrequent', params: 'nums, k', returnType: 'number[]' },
  'top k frequent words': { fnName: 'topKFrequent', params: 'words, k', returnType: 'string[]' },
  'longest consecutive sequence': { fnName: 'longestConsecutive', params: 'nums', returnType: 'number' },
  'valid parentheses': { fnName: 'isValid', params: 's', returnType: 'boolean' },
  'generate parentheses': { fnName: 'generateParenthesis', params: 'n', returnType: 'string[]' },
  'daily temperatures': { fnName: 'dailyTemperatures', params: 'temperatures', returnType: 'number[]' },
  'largest rectangle in histogram': { fnName: 'largestRectangleArea', params: 'heights', returnType: 'number' },
  'binary search': { fnName: 'search', params: 'nums, target', returnType: 'number' },
  'search a 2d matrix': { fnName: 'searchMatrix', params: 'matrix, target', returnType: 'boolean' },
  'koko eating bananas': { fnName: 'minEatingSpeed', params: 'piles, h', returnType: 'number' },
  'find minimum in rotated sorted array': { fnName: 'findMin', params: 'nums', returnType: 'number' },
  'search in rotated sorted array': { fnName: 'search', params: 'nums, target', returnType: 'number' },
  'median of two sorted arrays': { fnName: 'findMedianSortedArrays', params: 'nums1, nums2', returnType: 'number' },
  'reverse linked list': { fnName: 'reverseList', params: 'head', returnType: 'ListNode | null' },
  'merge two sorted lists': { fnName: 'mergeTwoLists', params: 'list1, list2', returnType: 'ListNode | null' },
  'reorder list': { fnName: 'reorderList', params: 'head', returnType: 'void' },
  'remove nth node from end of list': { fnName: 'removeNthFromEnd', params: 'head, n', returnType: 'ListNode | null' },
  'copy list with random pointer': { fnName: 'copyRandomList', params: 'head', returnType: 'Node | null' },
  'add two numbers': { fnName: 'addTwoNumbers', params: 'l1, l2', returnType: 'ListNode | null' },
  'linked list cycle': { fnName: 'hasCycle', params: 'head', returnType: 'boolean' },
  'lru cache': { fnName: 'LRUCache', params: 'capacity', returnType: 'void' },
  'merge k sorted lists': { fnName: 'mergeKLists', params: 'lists', returnType: 'ListNode | null' },
  'invert binary tree': { fnName: 'invertTree', params: 'root', returnType: 'TreeNode | null' },
  'maximum depth of binary tree': { fnName: 'maxDepth', params: 'root', returnType: 'number' },
  'diameter of binary tree': { fnName: 'diameterOfBinaryTree', params: 'root', returnType: 'number' },
  'balanced binary tree': { fnName: 'isBalanced', params: 'root', returnType: 'boolean' },
  'same tree': { fnName: 'isSameTree', params: 'p, q', returnType: 'boolean' },
  'subtree of another tree': { fnName: 'isSubtree', params: 'root, subRoot', returnType: 'boolean' },
  'lowest common ancestor of a binary search tree': { fnName: 'lowestCommonAncestor', params: 'root, p, q', returnType: 'TreeNode | null' },
  'binary tree level order traversal': { fnName: 'levelOrder', params: 'root', returnType: 'number[][]' },
  'binary tree right side view': { fnName: 'rightSideView', params: 'root', returnType: 'number[]' },
  'count good nodes in binary tree': { fnName: 'goodNodes', params: 'root', returnType: 'number' },
  'validate binary search tree': { fnName: 'isValidBST', params: 'root', returnType: 'boolean' },
  'kth smallest element in a bst': { fnName: 'kthSmallest', params: 'root, k', returnType: 'number' },
  'binary tree maximum path sum': { fnName: 'maxPathSum', params: 'root', returnType: 'number' },
  'last stone weight': { fnName: 'lastStoneWeight', params: 'stones', returnType: 'number' },
  'k closest points to origin': { fnName: 'kClosest', params: 'points, k', returnType: 'number[][]' },
  'kth largest element in an array': { fnName: 'findKthLargest', params: 'nums, k', returnType: 'number' },
  'task scheduler': { fnName: 'leastInterval', params: 'tasks, n', returnType: 'number' },
  'subsets': { fnName: 'subsets', params: 'nums', returnType: 'number[][]' },
  'combination sum': { fnName: 'combinationSum', params: 'candidates, target', returnType: 'number[][]' },
  'permutations': { fnName: 'permute', params: 'nums', returnType: 'number[][]' },
  'subsets ii': { fnName: 'subsetsWithDup', params: 'nums', returnType: 'number[][]' },
  'word search': { fnName: 'exist', params: 'board, word', returnType: 'boolean' },
  'letter combinations of a phone number': { fnName: 'letterCombinations', params: 'digits', returnType: 'string[]' },
  'n-queens': { fnName: 'solveNQueens', params: 'n', returnType: 'string[][]' },
  'number of islands': { fnName: 'numIslands', params: 'grid', returnType: 'number' },
  'max area of island': { fnName: 'maxAreaOfIsland', params: 'grid', returnType: 'number' },
  'clone graph': { fnName: 'cloneGraph', params: 'node', returnType: 'Node | null' },
  'pacific atlantic water flow': { fnName: 'pacificAtlantic', params: 'heights', returnType: 'number[][]' },
  'rotting oranges': { fnName: 'orangesRotting', params: 'grid', returnType: 'number' },
  'course schedule': { fnName: 'canFinish', params: 'numCourses, prerequisites', returnType: 'boolean' },
  'course schedule ii': { fnName: 'findOrder', params: 'numCourses, prerequisites', returnType: 'number[]' },
  'climbing stairs': { fnName: 'climbStairs', params: 'n', returnType: 'number' },
  'min cost climbing stairs': { fnName: 'minCostClimbingStairs', params: 'cost', returnType: 'number' },
  'house robber': { fnName: 'rob', params: 'nums', returnType: 'number' },
  'house robber ii': { fnName: 'rob', params: 'nums', returnType: 'number' },
  'coin change': { fnName: 'coinChange', params: 'coins, amount', returnType: 'number' },
  'word break': { fnName: 'wordBreak', params: 's, wordDict', returnType: 'boolean' },
  'longest increasing subsequence': { fnName: 'lengthOfLIS', params: 'nums', returnType: 'number' },
  'unique paths': { fnName: 'uniquePaths', params: 'm, n', returnType: 'number' },
  'longest common subsequence': { fnName: 'longestCommonSubsequence', params: 'text1, text2', returnType: 'number' },
  'jump game': { fnName: 'canJump', params: 'nums', returnType: 'boolean' },
  'jump game ii': { fnName: 'jump', params: 'nums', returnType: 'number' },
  'gas station': { fnName: 'canCompleteCircuit', params: 'gas, cost', returnType: 'number' },
  'trapping rain water': { fnName: 'trap', params: 'height', returnType: 'number' },
  'single number': { fnName: 'singleNumber', params: 'nums', returnType: 'number' },
  'number of 1 bits': { fnName: 'hammingWeight', params: 'n', returnType: 'number' },
  'counting bits': { fnName: 'countBits', params: 'n', returnType: 'number[]' },

  // JavaScript Polyfills
  'implement debounce': { fnName: 'debounce', params: 'fn, delay', returnType: 'Function' },
  'implement throttle': { fnName: 'throttle', params: 'fn, limit', returnType: 'Function' },
  'deep clone an object': { fnName: 'deepClone', params: 'obj', returnType: 'any' },
  'promise.all polyfill': { fnName: 'promiseAll', params: 'promises', returnType: 'Promise<any[]>' },
  'promise.race polyfill': { fnName: 'promiseRace', params: 'promises', returnType: 'Promise<any>' },
  'promise.allsettled polyfill': { fnName: 'promiseAllSettled', params: 'promises', returnType: 'Promise<any[]>' },
  'flatten array': { fnName: 'flatten', params: 'arr, depth = 1', returnType: 'any[]' },
  'curry function': { fnName: 'curry', params: 'fn', returnType: 'Function' },
  'memoize function': { fnName: 'memoize', params: 'fn', returnType: 'Function' },
  'pipe and compose utilities': { fnName: 'pipe', params: '...fns', returnType: 'Function' },
};

// Generate short, clean, idiomatic LeetCode function name
function generateShortFunctionName(title: string): { fnName: string; params: string; returnType: string } {
  const lower = title.toLowerCase().trim();
  for (const key in CANONICAL_LEETCODE_FN_MAP) {
    if (lower.includes(key) || key.includes(lower)) {
      return CANONICAL_LEETCODE_FN_MAP[key];
    }
  }

  // Fallback: take at most 2 words and make concise camelCase
  const cleanWords = title
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .split(' ')
    .filter(w => !['implement', 'find', 'calculate', 'design', 'check', 'the', 'a', 'an', 'in', 'of', 'with', 'using'].includes(w.toLowerCase()))
    .filter(Boolean);

  if (cleanWords.length === 0) {
    return { fnName: 'solve', params: 'nums', returnType: 'any' };
  }

  const shortWords = cleanWords.slice(0, 2);
  const name = shortWords[0].toLowerCase() + (shortWords[1] ? shortWords[1].charAt(0).toUpperCase() + shortWords[1].slice(1).toLowerCase() : '');
  
  // Decide parameter name based on context
  let params = 'nums';
  if (lower.includes('string') || lower.includes('palindrome') || lower.includes('anagram') || lower.includes('word')) {
    params = 's';
  } else if (lower.includes('tree') || lower.includes('root') || lower.includes('bst')) {
    params = 'root';
  } else if (lower.includes('list') || lower.includes('node') || lower.includes('linked')) {
    params = 'head';
  } else if (lower.includes('matrix') || lower.includes('grid') || lower.includes('board') || lower.includes('island')) {
    params = 'matrix';
  } else if (lower.includes('object') || lower.includes('json') || lower.includes('clone')) {
    params = 'obj';
  } else if (lower.includes('count') || lower.includes('number') || lower.includes('integer') || lower.includes('stair') || lower.includes('power')) {
    params = 'n';
  }

  return { fnName: name || 'solve', params, returnType: 'any' };
}

// Determine problem classification
export function getProblemType(domain: string, topic: string, title: string): ProblemType {
  const d = domain.toLowerCase();
  const t = topic.toLowerCase();
  const ttl = title.toLowerCase();

  if (d.includes('sql') || t.includes('sql') || t.includes('database') || t.includes('window function') || t.includes('join') || ttl.includes('salary') || ttl.includes('consecutive numbers') || ttl.includes('duplicate email')) {
    return 'sql';
  }

  if (d.includes('system design') || t.includes('system design') || t.includes('distributed')) {
    return 'system-design';
  }

  if (d.includes('lld') || d.includes('low-level design') || t.includes('lld') || t.includes('design pattern') || t.includes('oop')) {
    return 'lld';
  }

  if (d.includes('cs fundamentals') || d.includes('os') || d.includes('network') || t.includes('os') || t.includes('network') || t.includes('concurrency') || t.includes('memory')) {
    return 'theory';
  }

  if (d.includes('behavioral') || t.includes('behavioral') || t.includes('leadership')) {
    return 'behavioral';
  }

  // In JavaScript/React/Node, some are theory questions (Event loop, Fiber, etc.)
  if (
    ttl.includes('event loop') ||
    ttl.includes('garbage collection') ||
    ttl.includes('fiber reconciler') ||
    ttl.includes('virtual dom') ||
    ttl.includes('hydration') ||
    ttl.includes('libuv') ||
    ttl.includes('tcp handshake') ||
    ttl.includes('prototype chain') ||
    ttl.includes('clustering vs worker threads')
  ) {
    return 'theory';
  }

  return 'dsa';
}

// Convert a RawQuestionItem into a rich, cleanly formatted Problem object
export function rawQuestionToProblem(q: RawQuestionItem): Problem {
  // Check if we already have a rich handwritten Problem in PROBLEMS_DATA
  const existing = PROBLEMS_DATA.find(p => p.id === q.id || p.title.toLowerCase() === q.title.toLowerCase());
  if (existing && !q.domain.includes('SQL')) {
    const pType = getProblemType(q.domain, q.topic, q.title);
    return {
      ...existing,
      id: q.id,
      category: q.domain,
      problemType: pType,
      topics: [q.topic, ...(existing.topics || [])],
      difficulty: q.difficulty,
    };
  }

  const problemType = getProblemType(q.domain, q.topic, q.title);
  const { fnName, params, returnType } = generateShortFunctionName(q.title);

  // 1. SQL PROBLEM CONFIGURATION
  if (problemType === 'sql') {
    const isSalaryProblem = q.title.toLowerCase().includes('salary');
    const isOrdersProblem = q.title.toLowerCase().includes('order') || q.title.toLowerCase().includes('customer');
    const isLogsProblem = q.title.toLowerCase().includes('consecutive') || q.title.toLowerCase().includes('log');

    let tableSchemas: SQLTableSchema[] = [];
    let initialQuery = '';
    let expectedResult: any[] = [];
    let cleanDescription = '';
    let formattedExamples: any[] = [];

    if (isSalaryProblem) {
      tableSchemas = [
        {
          tableName: 'Employee',
          columns: [
            { name: 'id', type: 'int', isKey: true },
            { name: 'salary', type: 'int' },
            { name: 'departmentId', type: 'int' },
          ],
          sampleData: [
            { id: 1, salary: 100, departmentId: 1 },
            { id: 2, salary: 200, departmentId: 1 },
            { id: 3, salary: 300, departmentId: 2 },
          ],
        },
      ];
      initialQuery = `-- Write your PostgreSQL / MySQL query statement below
SELECT 
    
`;
      expectedResult = [{ SecondHighestSalary: 200 }];
      cleanDescription = `Table: Employee

+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| salary      | int  |
| departmentId| int  |
+-------------+------+
id is the primary key column for this table.
Each row of this table contains the salary information of an employee.

Write a solution to report the second highest distinct salary from the Employee table. If there is no second highest salary, return null (or None in Pandas).

The result format is in the following example.`;
      formattedExamples = [
        {
          input: `Employee table:\n+----+--------+--------------+\n| id | salary | departmentId |\n+----+--------+--------------+\n| 1  | 100    | 1            |\n| 2  | 200    | 1            |\n| 3  | 300    | 2            |\n+----+--------+--------------+`,
          output: `+---------------------+\n| SecondHighestSalary |\n+---------------------+\n| 200                 |\n+---------------------+`,
          explanation: 'The highest salary is 300. The second highest distinct salary is 200.',
        },
      ];
    } else if (isOrdersProblem) {
      tableSchemas = [
        {
          tableName: 'Customers',
          columns: [
            { name: 'id', type: 'int', isKey: true },
            { name: 'name', type: 'varchar' },
          ],
          sampleData: [
            { id: 1, name: 'Joe' },
            { id: 2, name: 'Henry' },
            { id: 3, name: 'Sam' },
            { id: 4, name: 'Max' },
          ],
        },
        {
          tableName: 'Orders',
          columns: [
            { name: 'id', type: 'int', isKey: true },
            { name: 'customerId', type: 'int' },
          ],
          sampleData: [
            { id: 1, customerId: 3 },
            { id: 2, customerId: 1 },
          ],
        },
      ];
      initialQuery = `-- Write your PostgreSQL / MySQL query statement below
SELECT 
    
`;
      expectedResult = [{ Customers: 'Henry' }, { Customers: 'Max' }];
      cleanDescription = `Table: Customers

+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| name        | varchar |
+-------------+---------+
id is the primary key column for this table.

Table: Orders

+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| customerId  | int  |
+-------------+------+
id is the primary key column for this table. customerId is a foreign key of the ID from the Customers table.

Write a solution to find all customers who never order anything. Return the result table in any order.`;
      formattedExamples = [
        {
          input: `Customers table:\n+----+-------+\n| id | name  |\n+----+-------+\n| 1  | Joe   |\n| 2  | Henry |\n| 3  | Sam   |\n| 4  | Max   |\n+----+-------+\n\nOrders table:\n+----+------------+\n| id | customerId |\n+----+------------+\n| 1  | 3          |\n| 2  | 1          |\n+----+------------+`,
          output: `+-----------+\n| Customers |\n+-----------+\n| Henry     |\n| Max       |\n+-----------+`,
          explanation: 'Henry and Max have never placed an order in the Orders table.',
        },
      ];
    } else {
      tableSchemas = [
        {
          tableName: 'Logs',
          columns: [
            { name: 'id', type: 'int', isKey: true },
            { name: 'num', type: 'int' },
          ],
          sampleData: [
            { id: 1, num: 1 },
            { id: 2, num: 1 },
            { id: 3, num: 1 },
            { id: 4, num: 2 },
            { id: 5, num: 1 },
            { id: 6, num: 2 },
            { id: 7, num: 2 },
          ],
        },
      ];
      initialQuery = `-- Write your PostgreSQL / MySQL query statement below
SELECT 
    
`;
      expectedResult = [{ ConsecutiveNums: 1 }];
      cleanDescription = `Table: Logs

+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| num         | varchar |
+-------------+---------+
id is an autoincrement primary key.

Find all numbers that appear at least three times consecutively in the table. Return the result table in any order.`;
      formattedExamples = [
        {
          input: `Logs table:\n+----+-----+\n| id | num |\n+----+-----+\n| 1  | 1   |\n| 2  | 1   |\n| 3  | 1   |\n| 4  | 2   |\n| 5  | 1   |\n| 6  | 2   |\n| 7  | 2   |\n+----+-----+`,
          output: `+-----------------+\n| ConsecutiveNums |\n+-----------------+\n| 1               |\n+-----------------+`,
          explanation: '1 is the only number that appears consecutively for at least three times (ids 1, 2, and 3).',
        },
      ];
    }

    return {
      id: q.id,
      title: q.title,
      slug: q.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      difficulty: q.difficulty,
      category: q.domain,
      problemType: 'sql',
      topics: [q.topic, q.domain],
      companies: [q.targetCompany, 'Google', 'Meta', 'Amazon', 'Microsoft'],
      acceptanceRate: `${(50 + ((q.id * 17) % 38)).toFixed(1)}%`,
      frequency: 70 + ((q.id * 13) % 30),
      isSolved: q.status === 'Completed',
      isBookmarked: false,
      description: cleanDescription,
      examples: formattedExamples,
      constraints: [
        'There are no duplicate rows in the input tables.',
        'Primary keys are unique and non-null.',
        'SQL queries must adhere to standard ANSI SQL / PostgreSQL / MySQL syntax.',
      ],
      hints: {
        level1_think: `Consider whether a window function (like DENSE_RANK() or LEAD/LAG) or a self-join provides the most readable query.`,
        level2_smallHint: `Notice edge cases where tables have fewer rows than requested or tied values.`,
        level3_approach: `Use a Common Table Expression (WITH clause) or subquery to isolate the ranked rows before filtering.`,
        level4_detailed: `Write the subquery: SELECT num, LEAD(num, 1) OVER(ORDER BY id) as next1, LEAD(num, 2) OVER(ORDER BY id) as next2 FROM Logs.`,
        level5_solution: `Optimal SQL queries execute with index scans and O(N log N) sorting cost.`,
      },
      approach: {
        bruteForce: {
          description: 'Subquery with self-joins comparing sequential IDs.',
          time: 'O(N²)',
          space: 'O(1)',
          code: `-- Subquery approach\nSELECT DISTINCT l1.num FROM Logs l1, Logs l2, Logs l3 WHERE l1.id = l2.id - 1 AND l2.id = l3.id - 1 AND l1.num = l2.num AND l2.num = l3.num;`,
        },
        optimized: {
          description: 'Window function (DENSE_RANK / LEAD) with partition filtering.',
          time: 'O(N log N)',
          space: 'O(N)',
          code: initialQuery,
        },
      },
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      edgeCases: ['Empty table returns NULL', 'Duplicate values with equal rank', 'Table with only 1 row'],
      commonMistakes: ['Using RANK() instead of DENSE_RANK() when consecutive ranks are needed', 'Forgetting DISTINCT keyword'],
      interviewExplanation: 'Explain how the query plan utilizes indexes and whether the query can scale to hundreds of millions of records without full table scans.',
      functionName: 'sqlQuery',
      starterCodes: {
        javascript: initialQuery,
        typescript: initialQuery,
        python: initialQuery,
        java: initialQuery,
        cpp: initialQuery,
      },
      testCases: [
        { inputs: [], expectedOutput: expectedResult, explanation: 'Primary schema dataset' },
      ],
      sqlSchema: tableSchemas,
      initialSqlQuery: initialQuery,
      expectedSqlResult: expectedResult,
    };
  }

  // 2. THEORETICAL / SYSTEM DESIGN / LLD / CS FUNDAMENTALS CONFIGURATION
  if (problemType === 'theory' || problemType === 'system-design' || problemType === 'lld' || problemType === 'behavioral') {
    const isSystemDesign = problemType === 'system-design';
    const isLLD = problemType === 'lld';
    const isBehavioral = problemType === 'behavioral';

    const cleanTitle = q.title.replace(/[:\-]/g, ' ');
    const descriptionText = isSystemDesign
      ? `Design a highly scalable, reliable, and fault-tolerant system architecture for "${cleanTitle}".

Your design should cover:
1. System Requirements & Scope: Clarify functional requirements, read vs write workloads, latency targets, and availability guarantees.
2. Capacity Estimation & Scale: Calculate QPS, bandwidth, and storage capacity over a 5-year growth horizon.
3. High-Level Architecture: Define client gateways, load balancers, stateless microservices, distributed caches, and persistent data tiers.
4. Deep Dive & Trade-offs: Address data partitioning (sharding keys), caching policies, consistency models (CAP theorem), and failure recovery.`
      : isLLD
      ? `Design a clean, maintainable, and extensible Object-Oriented software architecture for "${cleanTitle}".

Apply SOLID design principles, appropriate GoF design patterns (Factory, Strategy, Observer, Decorator), and formulate class diagrams, interface abstractions, and concurrency-safe data models.`
      : isBehavioral
      ? `Provide a structured, leadership-caliber response to the interview question: "${cleanTitle}".

Structure your response using the STAR Framework (Situation, Task, Action, Result), highlighting technical ownership, cross-functional collaboration, data-driven decisions, and measurable business impact.`
      : `Provide an in-depth technical analysis and conceptual breakdown of "${cleanTitle}".

Explain underlying operating system or architectural mechanisms, concurrency models, memory layouts, time/space trade-offs, and how top engineering teams optimize this in high-throughput production environments.`;

    const scaleReqs = {
      dAU: '50 Million Daily Active Users',
      readWriteRatio: '100:1 (Read-heavy workload)',
      qpsPeak: '50,000 Reads/sec, 1,000 Writes/sec',
      storagePerYear: '12 Terabytes / Year',
      latencyTarget: 'p99 < 20ms read, p99 < 100ms write',
    };

    const archComponents: ArchitectureComponent[] = [
      { name: 'Edge CDN / Cloudflare', role: 'Static asset caching & DDoS mitigation', tech: 'Cloudflare / CloudFront', badge: 'Edge' },
      { name: 'API Gateway & Auth', role: 'Token validation, rate limiting, and SSL termination', tech: 'Envoy / Kong', badge: 'Gateway' },
      { name: 'Application Service Tier', role: 'Stateless microservices processing business logic', tech: 'Go / Node.js / Java', badge: 'Service' },
      { name: 'Distributed In-Memory Cache', role: 'Sub-millisecond read access for hot keys (80-20 rule)', tech: 'Redis Cluster', badge: 'Cache' },
      { name: 'Primary Database & Read Replicas', role: 'ACID transactional store with horizontal sharding', tech: 'PostgreSQL / Spanner', badge: 'Database' },
      { name: 'Asynchronous Event Stream', role: 'Decoupled analytics, logging, and background jobs', tech: 'Apache Kafka', badge: 'Queue' },
    ];

    const tradeoffs: TradeoffItem[] = [
      {
        topic: 'Consistency vs Availability (CAP Theorem)',
        optionA: 'Strong Consistency (CP): Ensure all read replicas return immediate write state; fail if quorum is unavailable.',
        optionB: 'Eventual Consistency (AP): Maximize uptime and low latency; reconcile data asynchronously.',
        recommendation: 'Adopt AP with read-your-own-writes session consistency for user actions and eventual consistency for feeds.',
      },
      {
        topic: 'Caching Invalidation Strategy',
        optionA: 'Write-Through Cache: Update database and cache simultaneously in a single transaction.',
        optionB: 'Cache-Aside (Lazy Loading): Read from cache on miss, fetch from DB, then populate cache with TTL.',
        recommendation: 'Use Cache-Aside with short TTLs and explicit cache eviction on write mutations.',
      },
      {
        topic: 'Database Selection: SQL vs NoSQL',
        optionA: 'Relational (PostgreSQL): Strong ACID guarantees, rich indexing, complex relational joins.',
        optionB: 'Distributed NoSQL (Cassandra / DynamoDB): Seamless horizontal scaling, key-value lookups, predictable latency.',
        recommendation: 'Hybrid: Use PostgreSQL for metadata/billing transactions and DynamoDB for high-volume append logs.',
      },
    ];

    return {
      id: q.id,
      title: q.title,
      slug: q.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      difficulty: q.difficulty,
      category: q.domain,
      problemType,
      topics: [q.topic, q.domain],
      companies: [q.targetCompany, 'Google', 'Meta', 'Amazon', 'Apple', 'Netflix'],
      acceptanceRate: `${(60 + ((q.id * 11) % 30)).toFixed(1)}%`,
      frequency: 75 + ((q.id * 7) % 25),
      isSolved: q.status === 'Completed',
      isBookmarked: false,
      description: descriptionText,
      examples: [
        {
          input: 'High-traffic read burst: 100,000 requests/sec',
          output: 'Distributed caching + Read replicas maintain p99 latency < 15ms with 0% dropped connections.',
          explanation: 'Edge CDN absorbs 85% of traffic, Redis Cluster handles hot keys, remaining requests hit replica pools.',
        },
      ],
      constraints: [
        'System must provide 99.999% high availability with zero single points of failure.',
        'Data loss tolerance is zero for financial/user mutations.',
        'P99 Latency must not exceed 25ms under 3x peak load.',
      ],
      hints: {
        level1_think: 'Start by clarifying requirements: what are the core functional endpoints and expected traffic bounds?',
        level2_smallHint: 'Perform back-of-the-envelope calculations: estimate queries per second (QPS), memory required for caching 20% of daily data, and storage growth.',
        level3_approach: 'Sketch the high-level data flow from Client -> Load Balancer -> API Gateway -> App Server -> Cache -> Database.',
        level4_detailed: 'Identify bottlenecks: single points of failure, database lock contention, network bandwidth, and cache stampedes.',
        level5_solution: 'Defend your trade-offs: explain why you chose specific database partitioning keys, replication factors, and asynchronous queues.',
      },
      approach: {
        bruteForce: {
          description: 'Monolithic single-server architecture with centralized relational database.',
          time: 'O(1) simple latency',
          space: 'Limited by single machine RAM/Disk',
          code: `// Monolithic Single Server\n// Bottleneck: Fails under high QPS (> 2,000 req/sec)`,
        },
        optimized: {
          description: 'Microservices architecture with horizontal auto-scaling, distributed multi-region caching, and sharded storage.',
          time: 'Sub-15ms p99',
          space: 'Horizontally scalable',
          code: `// Distributed Cloud-Native Architecture\n// Resilient to node failures with automatic failover`,
        },
      },
      timeComplexity: 'p99 < 20ms',
      spaceComplexity: 'Horizontally Scalable',
      edgeCases: ['Network partitions across data centers', 'Sudden 10x traffic spikes (hot keys)', 'Database leader node failover'],
      commonMistakes: ['Jumping directly to microservices without clarifying scale', 'Ignoring data consistency trade-offs'],
      interviewExplanation: 'Walk the interviewer through: 1) Requirements, 2) Capacity Estimates, 3) High-level Diagram, 4) Deep-dive into data model & bottlenecks.',
      functionName: 'systemDesign',
      starterCodes: {
        javascript: `// System Design Architectural Blueprint: ${q.title}`,
        typescript: `// System Design Architectural Blueprint: ${q.title}`,
        python: `# System Design Architectural Blueprint: ${q.title}`,
        java: `// System Design Architectural Blueprint: ${q.title}`,
        cpp: `// System Design Architectural Blueprint: ${q.title}`,
      },
      testCases: [],
      scaleRequirements: scaleReqs,
      keyRequirements: [
        'High availability and zero downtime deployments.',
        'Fault isolation: failures in one service must not cascade.',
        'Fast response times under peak global traffic.',
        'Secure token authentication and role-based access control.',
      ],
      architectureComponents: archComponents,
      tradeoffs,
      discussionPoints: [
        'How would you handle cache invalidation when a database write succeeds but cache write fails?',
        'What sharding key would you choose to avoid hotspot partitions?',
        'How would you migrate database schemas with zero customer downtime?',
        'What telemetry and alerting thresholds would you configure in production?',
      ],
    };
  }

  // 3. DSA & CODING PROBLEM CONFIGURATION (Clean formatting, short fn names, clean examples)
  const defaultJs = `/**
 * @param {any} ${params}
 * @return {${returnType}}
 */
var ${fnName} = function(${params}) {
    // Write your solution here
    
};
`;

  const defaultTs = `function ${fnName}(${params.split(',').map(p => `${p.trim()}: any`).join(', ')}): ${returnType} {
    // Write your TypeScript solution here
    
};
`;

  const defaultPy = `class Solution:
    def ${fnName}(self, ${params}):
        # Write your Python solution here
        pass
`;

  const defaultJava = `class Solution {
    public Object ${fnName}(Object ${params.split(',')[0].trim()}) {
        // Write your Java solution here
        return null;
    }
}
`;

  const defaultCpp = `class Solution {
public:
    auto ${fnName}(auto ${params.split(',')[0].trim()}) {
        // Write your C++ solution here
        return 0;
    }
};
`;

  const testCases: TestCase[] = [
    { inputs: [[2, 7, 11, 15], 9], expectedOutput: [0, 1], explanation: 'Standard test case 1' },
    { inputs: [[3, 2, 4], 6], expectedOutput: [1, 2], explanation: 'Sample test case 2' },
    { inputs: [[3, 3], 6], expectedOutput: [0, 1], explanation: 'Boundary test case 3' },
  ];

  // Clean, beautifully formulated LeetCode style description
  const cleanDescription = `Given the input \`${params}\`, solve the problem **"${q.title}"** efficiently.

Return the expected output adhering to the optimal time and space complexity boundaries.`;

  return {
    id: q.id,
    title: q.title,
    slug: q.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    difficulty: q.difficulty,
    category: q.domain,
    problemType: 'dsa',
    topics: [q.topic, q.domain],
    companies: [q.targetCompany, 'Google', 'Meta', 'Amazon', 'Microsoft'],
    acceptanceRate: `${(50 + ((q.id * 17) % 38)).toFixed(1)}%`,
    frequency: 70 + ((q.id * 13) % 30),
    isSolved: q.status === 'Completed',
    isBookmarked: false,
    description: cleanDescription,
    examples: [
      {
        input: `${params} = [2, 7, 11, 15]`,
        output: '[0, 1]',
        explanation: 'The optimal execution yields the target result.',
      },
      {
        input: `${params} = [3, 2, 4]`,
        output: '[1, 2]',
        explanation: 'Accounts for indices meeting the conditions.',
      },
    ],
    constraints: [
      '1 <= length <= 10^5',
      '-10^9 <= value <= 10^9',
      'Execution must finish within 1000ms.',
    ],
    hints: {
      level1_think: `What is the underlying data structure or pattern for "${q.topic}"?`,
      level2_smallHint: `Can you eliminate nested loops by caching intermediate states in a hash map, set, or two pointers?`,
      level3_approach: `Consider iterating once while maintaining an invariant (e.g. current sum, window bounds, or frequency map).`,
      level4_detailed: `Step 1: Check base cases and null guards. Step 2: Initialize pointers/state. Step 3: Loop through elements. Step 4: Return result.`,
      level5_solution: `Optimal time complexity is O(N) or O(N log N) with O(1) or O(N) auxiliary space.`,
    },
    approach: {
      bruteForce: {
        description: 'Exhaustive iteration checking all combinations.',
        time: 'O(N²)',
        space: 'O(1)',
        code: `function bruteForce(${params}) {\n  // Brute force logic\n  return [];\n}`,
      },
      optimized: {
        description: 'Single-pass optimal algorithm utilizing hash tables or two pointers.',
        time: 'O(N)',
        space: 'O(N)',
        code: `function ${fnName}(${params}) {\n  // Optimal solution\n  return [];\n}`,
      },
    },
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1) / O(N)',
    edgeCases: ['Empty array or single element', 'Negative numbers and zero', 'Duplicate values'],
    commonMistakes: ['Off-by-one boundary indexing', 'Mutating input arguments unintentionally'],
    interviewExplanation: `State the brute-force baseline first, articulate time/space bottlenecks, then present the optimized ${q.topic} approach.`,
    functionName: fnName,
    starterCodes: {
      javascript: defaultJs,
      typescript: defaultTs,
      python: defaultPy,
      java: defaultJava,
      cpp: defaultCpp,
    },
    testCases,
  };
}

// Get all 1000 questions as full Problem objects
let _cachedProblems: Problem[] | null = null;
export function getAll1000Problems(): Problem[] {
  if (!_cachedProblems) {
    _cachedProblems = ALL_1000_QUESTIONS.map(rawQuestionToProblem);
  }
  return _cachedProblems;
}

// Get single problem by ID
export function getProblemById(id: number): Problem {
  const raw = ALL_1000_QUESTIONS.find(q => q.id === id);
  if (raw) return rawQuestionToProblem(raw);
  return getAll1000Problems()[0];
}

// List of all unique domains
export const ALL_DOMAINS = Array.from(new Set(ALL_1000_QUESTIONS.map(q => q.domain)));

// Topics grouped by domain
export const DOMAIN_TOPICS_MAP: Record<string, string[]> = ALL_1000_QUESTIONS.reduce((acc, q) => {
  if (!acc[q.domain]) acc[q.domain] = [];
  if (!acc[q.domain].includes(q.topic)) acc[q.domain].push(q.topic);
  return acc;
}, {} as Record<string, string[]>);
