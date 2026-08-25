import { Problem } from '../types';

export const PROBLEMS_DATA: Problem[] = [
  {
    id: 1,
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    topics: ['Array', 'Hash Table'],
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Uber'],
    acceptanceRate: '52.4%',
    frequency: 98,
    isSolved: true,
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.\n\nYou may assume that each input would have ***exactly one solution***, and you may not use the same element twice.\n\nYou can return the answer in any order.`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]',
      },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    hints: {
      level1_think: 'Can you solve this in one pass instead of comparing every pair?',
      level2_smallHint: 'What if you store each number you have seen so far in a data structure with O(1) lookup?',
      level3_approach: 'As you iterate through the array, calculate complement = target - nums[i]. Check if complement is in your Hash Map.',
      level4_detailed: 'Initialize a Map (or object). Loop through index i: complement = target - nums[i]. If map has complement, return [map.get(complement), i]. Else, map.set(nums[i], i).',
      level5_solution: 'Time Complexity is O(n) and Space Complexity is O(n) using a hash map.',
    },
    approach: {
      bruteForce: {
        description: 'Nested loops checking all pairs (i, j).',
        time: 'O(N²)',
        space: 'O(1)',
        code: `function twoSum(nums, target) {\n  for (let i = 0; i < nums.length; i++) {\n    for (let j = i + 1; j < nums.length; j++) {\n      if (nums[i] + nums[j] === target) return [i, j];\n    }\n  }\n  return [];\n}`,
      },
      optimized: {
        description: 'Single-pass hash map storing value to index mapping.',
        time: 'O(N)',
        space: 'O(N)',
        code: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
      },
    },
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    edgeCases: ['Array with only 2 elements', 'Negative numbers and zero', 'Numbers summing up from duplicate values (e.g., target 6 with [3,3])'],
    commonMistakes: ['Using the same index twice', 'Forgetting that numbers can be negative', 'Assuming the array is sorted'],
    interviewExplanation: 'State that the brute force is O(N²) by checking all pairs. We can trade O(N) space for O(N) time using a Hash Table to store previously inspected numbers and their indices, enabling instant complement lookups in O(1) expected time.',
    functionName: 'twoSum',
    starterCodes: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    // Write your code here
    
};`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
    // Write your TypeScript solution here
    return [];
}`,
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Write your Python solution here
        pass`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your Java solution here
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your C++ solution here
        return {};
    }
};`,
    },
    testCases: [
      {
        inputs: [[2, 7, 11, 15], 9],
        expectedOutput: [0, 1],
        explanation: '2 + 7 = 9 at indices 0 and 1',
      },
      {
        inputs: [[3, 2, 4], 6],
        expectedOutput: [1, 2],
        explanation: '2 + 4 = 6 at indices 1 and 2',
      },
      {
        inputs: [[3, 3], 6],
        expectedOutput: [0, 1],
        explanation: '3 + 3 = 6 at indices 0 and 1',
      },
    ],
    visualizerSteps: [
      {
        line: 2,
        description: 'Initialize empty Map `seen = {}`. Target = 9.',
        variables: { target: 9, map: '{}' },
        arrayState: [2, 7, 11, 15],
        highlightIndices: [0],
        pointers: [{ name: 'i=0', index: 0, color: '#38bdf8' }],
      },
      {
        line: 4,
        description: 'i=0, num=2. Complement = 9 - 2 = 7. Not in map.',
        variables: { i: 0, num: 2, complement: 7, map: '{}' },
        arrayState: [2, 7, 11, 15],
        highlightIndices: [0],
        pointers: [{ name: 'i=0', index: 0, color: '#38bdf8' }],
      },
      {
        line: 7,
        description: 'Save seen[2] = 0. Map is now {2: 0}.',
        variables: { map: '{ 2: 0 }' },
        arrayState: [2, 7, 11, 15],
        highlightIndices: [0],
      },
      {
        line: 4,
        description: 'i=1, num=7. Complement = 9 - 7 = 2. Found 2 in map at index 0!',
        variables: { i: 1, num: 7, complement: 2, 'map[2]': 0 },
        arrayState: [2, 7, 11, 15],
        highlightIndices: [0, 1],
        pointers: [
          { name: 'prev=0', index: 0, color: '#10b981' },
          { name: 'i=1', index: 1, color: '#38bdf8' },
        ],
      },
      {
        line: 5,
        description: 'Match found! Return pair [0, 1]. Solved in O(N).',
        variables: { result: '[0, 1]' },
        arrayState: [2, 7, 11, 15],
        highlightIndices: [0, 1],
      },
    ],
  },
  {
    id: 707,
    title: 'Design Linked List',
    slug: 'design-linked-list',
    difficulty: 'Medium',
    category: 'Linked List',
    topics: ['Linked List', 'Design'],
    companies: ['Amazon', 'Microsoft', 'Google', 'Apple', 'Bloomberg'],
    acceptanceRate: '28.5%',
    frequency: 84,
    isSolved: false,
    description: `Design your implementation of the linked list. You can choose to use a singly or doubly linked list.\n\nA node in a singly linked list should have two attributes: \`val\` and \`next\`. \`val\` is the value of the current node, and \`next\` is a pointer/reference to the next node.\n\nImplement the \`MyLinkedList\` class:\n\n* \`MyLinkedList()\` Initializes the \`MyLinkedList\` object.\n* \`int get(int index)\` Get the value of the \`index\`th node in the linked list. If the index is invalid, return \`-1\`.\n* \`void addAtHead(int val)\` Add a node of value \`val\` before the first element of the linked list. After the insertion, the new node will be the first node of the linked list.\n* \`void addAtTail(int val)\` Append a node of value \`val\` as the last element of the linked list.\n* \`void addAtIndex(int index, int val)\` Add a node of value \`val\` before the \`index\`th node in the linked list. If \`index\` equals the length of the linked list, the node will be appended to the end. If \`index\` is greater than the length, the node will not be inserted.\n* \`void deleteAtIndex(int index)\` Delete the \`index\`th node in the linked list, if the index is valid.`,
    examples: [
      {
        input: `["MyLinkedList", "addAtHead", "addAtTail", "addAtIndex", "get", "deleteAtIndex", "get"]\n[[], [1], [3], [1, 2], [1], [1], [1]]`,
        output: `[null, null, null, null, 2, null, 3]`,
        explanation: `MyLinkedList myLinkedList = new MyLinkedList();\nmyLinkedList.addAtHead(1);\nmyLinkedList.addAtTail(3);\nmyLinkedList.addAtIndex(1, 2);    // linked list becomes 1->2->3\nmyLinkedList.get(1);              // return 2\nmyLinkedList.deleteAtIndex(1);    // now the linked list is 1->3\nmyLinkedList.get(1);              // return 3`,
      },
    ],
    constraints: [
      '0 <= index, val <= 1000',
      'Please do not use the built-in LinkedList library.',
      'At most 2000 calls will be made to get, addAtHead, addAtTail, addAtIndex and deleteAtIndex.',
    ],
    hints: {
      level1_think: 'Can you maintain a dummy sentinel head to simplify insertions and deletions at index 0?',
      level2_smallHint: 'Keep track of the `size` (number of nodes) in your linked list to quickly validate indices in O(1).',
      level3_approach: 'Using a Sentinel Head: `dummy.next` always points to actual head. `size` variable tracks count.',
      level4_detailed: 'To insert at index `i`, iterate `curr` pointer `i` times from `dummy`. Insert new node `newNode.next = curr.next; curr.next = newNode; size++`.',
      level5_solution: 'For `deleteAtIndex(i)`, traverse to `i-th` node from dummy, link `curr.next = curr.next.next; size--`.',
    },
    approach: {
      bruteForce: {
        description: 'Singly linked list with direct traversal without sentinel nodes.',
        time: 'O(N) for get/addAtIndex/deleteAtIndex, O(1) for addAtHead',
        space: 'O(1)',
        code: `class ListNode {\n  constructor(val, next = null) {\n    this.val = val;\n    this.next = next;\n  }\n}`,
      },
      optimized: {
        description: 'Singly linked list with sentinel dummy head and size counter.',
        time: 'O(1) addAtHead, O(N) get/addAtIndex/deleteAtIndex',
        space: 'O(N) overall',
        code: `class MyLinkedList {\n  constructor() {\n    this.head = new ListNode(0);\n    this.size = 0;\n  }\n}`,
      },
    },
    timeComplexity: 'O(index) for get, addAtIndex, deleteAtIndex; O(1) for addAtHead',
    spaceComplexity: 'O(1) auxiliary per operation',
    edgeCases: ['Insert at index 0', 'Insert at index == size (tail)', 'Index out of bounds (< 0 or >= size)', 'Delete only element'],
    commonMistakes: ['Forgetting to increment or decrement the size counter', 'Off-by-one errors when traversing to index-1', 'Not checking if index > size when adding'],
    interviewExplanation: 'A dummy head node completely eliminates special-case logic for inserting or deleting the head element. Tracking `size` allows fast boundary validation before traversing.',
    functionName: 'testMyLinkedList',
    starterCodes: {
      javascript: `var MyLinkedList = function() {
    // Initialize your data structure here
};

/** 
 * @param {number} index
 * @return {number}
 */
MyLinkedList.prototype.get = function(index) {
    // Write your code here
};

/** 
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtHead = function(val) {
    // Write your code here
};

/** 
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtTail = function(val) {
    // Write your code here
};

/** 
 * @param {number} index 
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtIndex = function(index, val) {
    // Write your code here
};

/** 
 * @param {number} index
 * @return {void}
 */
MyLinkedList.prototype.deleteAtIndex = function(index) {
    // Write your code here
};`,
      typescript: `class MyLinkedList {
    constructor() {
        // Initialize your data structure here
    }

    get(index: number): number {
        // Write your code here
        return -1;
    }

    addAtHead(val: number): void {
        // Write your code here
    }

    addAtTail(val: number): void {
        // Write your code here
    }

    addAtIndex(index: number, val: number): void {
        // Write your code here
    }

    deleteAtIndex(index: number): void {
        // Write your code here
    }
}`,
      python: `class MyLinkedList:
    def __init__(self):
        # Initialize your data structure here
        pass

    def get(self, index: int) -> int:
        # Write your code here
        return -1

    def addAtHead(self, val: int) -> None:
        # Write your code here
        pass

    def addAtTail(self, val: int) -> None:
        # Write your code here
        pass

    def addAtIndex(self, index: int, val: int) -> None:
        # Write your code here
        pass

    def deleteAtIndex(self, index: int) -> None:
        # Write your code here
        pass`,
      java: `class MyLinkedList {
    public MyLinkedList() {
        // Initialize your data structure here
    }
    
    public int get(int index) {
        // Write your code here
        return -1;
    }
    
    public void addAtHead(int val) {
        // Write your code here
    }
    
    public void addAtTail(int val) {
        // Write your code here
    }
    
    public void addAtIndex(int index, int val) {
        // Write your code here
    }
    
    public void deleteAtIndex(int index) {
        // Write your code here
    }
}`,
      cpp: `class MyLinkedList {
public:
    MyLinkedList() {
        // Initialize your data structure here
    }
    
    int get(int index) {
        // Write your code here
        return -1;
    }
    
    void addAtHead(int val) {
        // Write your code here
    }
    
    void addAtTail(int val) {
        // Write your code here
    }
    
    void addAtIndex(int index, int val) {
        // Write your code here
    }
    
    void deleteAtIndex(int index) {
        // Write your code here
    }
};`,
    },
    testCases: [
      {
        inputs: [
          ['MyLinkedList', 'addAtHead', 'addAtTail', 'addAtIndex', 'get', 'deleteAtIndex', 'get'],
          [[], [1], [3], [1, 2], [1], [1], [1]],
        ],
        expectedOutput: [null, null, null, null, 2, null, 3],
        explanation: 'Follows standard list design test sequence.',
      },
    ],
    visualizerSteps: [
      {
        line: 1,
        description: 'Initialize Linked List with Sentinel Dummy Node [D] -> null. size = 0.',
        variables: { size: 0, head: '[D]' },
        arrayState: ['[D] (dummy)'],
      },
      {
        line: 3,
        description: 'addAtHead(1): Insert node (1) right after Sentinel Dummy. List is [D] -> (1) -> null. size = 1.',
        variables: { size: 1, action: 'addAtHead(1)' },
        arrayState: ['[D]', '1'],
        highlightIndices: [1],
      },
      {
        line: 4,
        description: 'addAtTail(3): Append node (3) at tail. List is [D] -> (1) -> (3) -> null. size = 2.',
        variables: { size: 2, action: 'addAtTail(3)' },
        arrayState: ['[D]', '1', '3'],
        highlightIndices: [2],
      },
      {
        line: 5,
        description: 'addAtIndex(1, 2): Insert node (2) at index 1. List is [D] -> (1) -> (2) -> (3) -> null. size = 3.',
        variables: { size: 3, action: 'addAtIndex(1, 2)' },
        arrayState: ['[D]', '1', '2', '3'],
        highlightIndices: [2],
      },
      {
        line: 6,
        description: 'get(1): Traverse to index 1 -> Returns value 2.',
        variables: { index: 1, returned: 2 },
        arrayState: ['[D]', '1', '2', '3'],
        pointers: [{ name: 'curr', index: 2, color: '#10b981' }],
      },
      {
        line: 7,
        description: 'deleteAtIndex(1): Bypass node (2). List is now [D] -> (1) -> (3) -> null. size = 2.',
        variables: { size: 2, action: 'deleteAtIndex(1)' },
        arrayState: ['[D]', '1', '3'],
      },
    ],
  },
  {
    id: 3,
    title: 'Longest Substring Without Repeating Characters',
    slug: 'longest-substring-without-repeating-characters',
    difficulty: 'Medium',
    category: 'Sliding Window',
    topics: ['Hash Table', 'String', 'Sliding Window'],
    companies: ['Amazon', 'Microsoft', 'Bloomberg', 'Meta', 'Google', 'Apple'],
    acceptanceRate: '34.8%',
    frequency: 95,
    isSolved: false,
    description: `Given a string \`s\`, find the length of the **longest substring** without duplicate characters.`,
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.',
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3. Notice that the answer must be a substring, "pwke" is a subsequence.',
      },
    ],
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
    hints: {
      level1_think: 'Can you maintain a sliding window [left, right] of unique characters?',
      level2_smallHint: 'Use a Set or Map to store characters inside the current window.',
      level3_approach: 'When s[right] is already in the set, contract the window by incrementing left until s[right] is removed.',
      level4_detailed: 'Even better: Store character -> last seen index in a Map. When duplicate is found, jump left = Math.max(left, map.get(s[right]) + 1).',
      level5_solution: 'Length = max(maxLength, right - left + 1). O(N) time and O(min(m, n)) space.',
    },
    approach: {
      bruteForce: {
        description: 'Check all O(N²) substrings for duplicate characters using a set.',
        time: 'O(N³)',
        space: 'O(min(N, M))',
        code: `function lengthOfLongestSubstring(s) {\n  let maxLen = 0;\n  for (let i = 0; i < s.length; i++) {\n    for (let j = i; j < s.length; j++) {\n      const sub = s.slice(i, j + 1);\n      if (new Set(sub).size === sub.length) {\n        maxLen = Math.max(maxLen, sub.length);\n      }\n    }\n  }\n  return maxLen;\n}`,
      },
      optimized: {
        description: 'Dynamic sliding window with Map storing last index of each character.',
        time: 'O(N)',
        space: 'O(min(N, M))',
        code: `function lengthOfLongestSubstring(s) {\n  const map = new Map();\n  let maxLen = 0;\n  let left = 0;\n  for (let right = 0; right < s.length; right++) {\n    const char = s[right];\n    if (map.has(char)) {\n      left = Math.max(left, map.get(char) + 1);\n    }\n    map.set(char, right);\n    maxLen = Math.max(maxLen, right - left + 1);\n  }\n  return maxLen;\n}`,
      },
    },
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(min(N, M)) where M is the charset size',
    edgeCases: ['Empty string "" -> 0', 'Single char string "a" -> 1', 'All duplicate chars "bbbb" -> 1', 'All unique chars "abcdef" -> 6'],
    commonMistakes: ['Not using Math.max(left, map.get(char) + 1) which could move left backwards', 'Forgetting to update character index in map'],
    interviewExplanation: 'Explain how two-pointer sliding window eliminates redundant comparisons. Moving the right pointer expands the window, and if a duplicate appears, we jump the left pointer past the previous occurrence.',
    functionName: 'lengthOfLongestSubstring',
    starterCodes: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    // Write your code here
    
};`,
      typescript: `function lengthOfLongestSubstring(s: string): number {
    // Write your TypeScript code here
    return 0;
}`,
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        # Write your Python solution here
        pass`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your Java solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // Write your C++ solution here
        return 0;
    }
};`,
    },
    testCases: [
      {
        inputs: ['abcabcbb'],
        expectedOutput: 3,
        explanation: 'Substring "abc" has length 3',
      },
      {
        inputs: ['bbbbb'],
        expectedOutput: 1,
        explanation: 'Substring "b" has length 1',
      },
      {
        inputs: ['pwwkew'],
        expectedOutput: 3,
        explanation: 'Substring "wke" has length 3',
      },
      {
        inputs: [''],
        expectedOutput: 0,
        explanation: 'Empty string has length 0',
      },
    ],
    visualizerSteps: [
      {
        line: 2,
        description: 's = "abcabcbb". Window [0..0], char="a", maxLen = 1.',
        variables: { left: 0, right: 0, char: 'a', maxLen: 1 },
        arrayState: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'],
        highlightIndices: [0],
        pointers: [
          { name: 'L', index: 0, color: '#10b981' },
          { name: 'R', index: 0, color: '#38bdf8' },
        ],
      },
      {
        line: 6,
        description: 'Window [0..2] -> "abc". Unique window size = 3, maxLen = 3.',
        variables: { left: 0, right: 2, window: 'abc', maxLen: 3 },
        arrayState: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'],
        highlightIndices: [0, 1, 2],
        pointers: [
          { name: 'L', index: 0, color: '#10b981' },
          { name: 'R', index: 2, color: '#38bdf8' },
        ],
      },
      {
        line: 8,
        description: 'right=3, char="a" duplicate! Move left from 0 to 1. Window is now [1..3] "bca".',
        variables: { left: 1, right: 3, char: 'a', window: 'bca', maxLen: 3 },
        arrayState: ['a', 'b', 'c', 'a', 'b', 'c', 'b', 'b'],
        highlightIndices: [1, 2, 3],
        pointers: [
          { name: 'L', index: 1, color: '#10b981' },
          { name: 'R', index: 3, color: '#38bdf8' },
        ],
      },
    ],
  },
  {
    id: 15,
    title: '3Sum',
    slug: '3sum',
    difficulty: 'Medium',
    category: 'Two Pointers',
    topics: ['Array', 'Two Pointers', 'Sorting'],
    companies: ['Meta', 'Amazon', 'Apple', 'Google', 'Microsoft', 'Uber'],
    acceptanceRate: '34.2%',
    frequency: 93,
    isSolved: false,
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.\n\nNotice that the solution set must not contain duplicate triplets.`,
    examples: [
      {
        input: 'nums = [-1,0,1,2,-1,-4]',
        output: '[[-1,-1,2],[-1,0,1]]',
        explanation: 'nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.\nnums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.\nnums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.\nThe distinct triplets are [-1,0,1] and [-1,-1,2].',
      },
      {
        input: 'nums = [0,1,1]',
        output: '[]',
        explanation: 'The only possible triplet does not sum up to 0.',
      },
      {
        input: 'nums = [0,0,0]',
        output: '[[0,0,0]]',
        explanation: 'The only possible triplet sums up to 0.',
      },
    ],
    constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
    hints: {
      level1_think: 'Can sorting the array first simplify checking for duplicates and finding complements?',
      level2_smallHint: 'After sorting, fix nums[i] and use Two Pointers (left = i+1, right = n-1) to find sum == -nums[i].',
      level3_approach: 'If sum < 0, increment left. If sum > 0, decrement right. If sum == 0, record triplet and skip duplicate values.',
      level4_detailed: 'Make sure to skip duplicate values for both the fixed `i` pointer (`nums[i] === nums[i-1]`) and the `left`/`right` pointers.',
      level5_solution: 'Time complexity is O(N²), space complexity is O(log N) or O(N) depending on sorting algorithm.',
    },
    approach: {
      bruteForce: {
        description: 'Three nested loops checking all triplets with Set deduplication.',
        time: 'O(N³)',
        space: 'O(N)',
        code: `// O(N³) Brute force`,
      },
      optimized: {
        description: 'Sort + Two Pointers with duplicate skipping.',
        time: 'O(N²)',
        space: 'O(1) auxiliary',
        code: `function threeSum(nums) {\n  nums.sort((a, b) => a - b);\n  const res = [];\n  for (let i = 0; i < nums.length - 2; i++) {\n    if (nums[i] > 0) break;\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    let left = i + 1;\n    let right = nums.length - 1;\n    while (left < right) {\n      const sum = nums[i] + nums[left] + nums[right];\n      if (sum === 0) {\n        res.push([nums[i], nums[left], nums[right]]);\n        while (left < right && nums[left] === nums[left + 1]) left++;\n        while (left < right && nums[right] === nums[right - 1]) right--;\n        left++;\n        right--;\n      } else if (sum < 0) {\n        left++;\n      } else {\n        right--;\n      }\n    }\n  }\n  return res;\n}`,
      },
    },
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(1) auxiliary (or O(log N) for sort stack)',
    edgeCases: ['All zeros [0,0,0,0]', 'No solution possible [1,2,3]', 'Multiple duplicate numbers [-2,0,0,2,2]'],
    commonMistakes: ['Returning duplicate triplets', 'Forgetting to advance both left and right after finding a valid triplet', 'Comparing `i > 0 && nums[i] === nums[i+1]` instead of `nums[i] === nums[i-1]`'],
    interviewExplanation: 'Sorting gives structure: fixing the first element reduces the problem to 2Sum II on a sorted subarray. Two pointers converge in linear time for each fixed element, resulting in overall O(N²) runtime with O(1) extra space.',
    functionName: 'threeSum',
    starterCodes: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    // Write your code here
    
};`,
      typescript: `function threeSum(nums: number[]): number[][] {
    // Write your TypeScript code here
    return [];
}`,
      python: `class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        # Write your Python solution here
        pass`,
      java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // Write your Java solution here
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        // Write your C++ solution here
        return {};
    }
};`,
    },
    testCases: [
      {
        inputs: [[-1, 0, 1, 2, -1, -4]],
        expectedOutput: [
          [-1, -1, 2],
          [-1, 0, 1],
        ],
      },
      {
        inputs: [[0, 0, 0]],
        expectedOutput: [[0, 0, 0]],
      },
      {
        inputs: [[0, 1, 1]],
        expectedOutput: [],
      },
    ],
  },
  {
    id: 146,
    title: 'LRU Cache',
    slug: 'lru-cache',
    difficulty: 'Medium',
    category: 'Linked List',
    topics: ['Hash Table', 'Linked List', 'Design', 'Doubly-Linked List'],
    companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg', 'Netflix'],
    acceptanceRate: '41.6%',
    frequency: 97,
    isSolved: false,
    description: `Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.\n\nImplement the \`LRUCache\` class:\n* \`LRUCache(int capacity)\` Initialize the LRU cache with positive size \`capacity\`.\n* \`int get(int key)\` Return the value of the \`key\` if the key exists, otherwise return \`-1\`.\n* \`void put(int key, int value)\` Update the value of the \`key\` if the \`key\` exists. Otherwise, add the \`key-value\` pair to the cache. If the number of keys exceeds the \`capacity\` from this operation, **evict** the least recently used key.\n\nThe functions \`get\` and \`put\` must each run in **O(1)** average time complexity.`,
    examples: [
      {
        input: `["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]`,
        output: `[null, null, null, 1, null, -1, null, -1, 3, 4]`,
      },
    ],
    constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', '0 <= value <= 10^5', 'At most 2 * 10^5 calls will be made to get and put.'],
    hints: {
      level1_think: 'How can you achieve O(1) key lookup and O(1) removal/insertion order tracking at the same time?',
      level2_smallHint: 'A Hash Map provides O(1) lookups. A Doubly Linked List provides O(1) node removal and insertion if we have node references.',
      level3_approach: 'Combine a Hash Map (Key -> DLL Node) with a Doubly Linked List with dummy Head (Most Recent) and dummy Tail (Least Recent).',
      level4_detailed: 'When a key is accessed (`get` or updated in `put`), unlink its node from the list and insert it at the Head. When capacity is exceeded, remove `tail.prev`.',
      level5_solution: 'Both `get` and `put` run in true O(1) time with O(capacity) space.',
    },
    approach: {
      bruteForce: {
        description: 'Array with linear search for least recently used element.',
        time: 'O(N) for put and get',
        space: 'O(capacity)',
        code: `// Simple array based`,
      },
      optimized: {
        description: 'Hash Map + Doubly Linked List with Sentinel Head & Tail.',
        time: 'O(1) get, O(1) put',
        space: 'O(capacity)',
        code: `// JS Map preserves insertion order, or implement custom DLL`,
      },
    },
    timeComplexity: 'O(1) for both get and put',
    spaceComplexity: 'O(capacity)',
    edgeCases: ['Capacity = 1', 'Updating an existing key without exceeding capacity', 'Repeated gets on the same key keeping it at the head'],
    commonMistakes: ['Not updating the order on a `get` call', 'Memory leaks from unlinked node references', 'Off-by-one errors when managing sentinel nodes'],
    interviewExplanation: 'In an interview, explicitly explain that combining a Doubly Linked List with a Hash Map is the classic design pattern for LRU Cache because DLL gives O(1) arbitrary node deletion when given a pointer, while the Hash Map enables O(1) node retrieval.',
    functionName: 'testLRUCache',
    starterCodes: {
      javascript: `/**
 * @param {number} capacity
 */
var LRUCache = function(capacity) {
    // Write your constructor code here
};

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    // Write your get implementation here
    return -1;
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    // Write your put implementation here
};`,
      typescript: `class LRUCache {
    constructor(capacity: number) {
        // Write your code here
    }

    get(key: number): number {
        // Write your code here
        return -1;
    }

    put(key: number, value: number): void {
        // Write your code here
    }
}`,
      python: `class LRUCache:
    def __init__(self, capacity: int):
        # Write your code here
        pass

    def get(self, key: int) -> int:
        # Write your code here
        return -1

    def put(self, key: int, value: int) -> None:
        # Write your code here
        pass`,
      java: `class LRUCache {
    public LRUCache(int capacity) {
        // Write your constructor here
    }
    
    public int get(int key) {
        // Write your get method here
        return -1;
    }
    
    public void put(int key, int value) {
        // Write your put method here
    }
}`,
      cpp: `class LRUCache {
public:
    LRUCache(int capacity) {
        // Write your code here
    }
    
    int get(int key) {
        // Write your code here
        return -1;
    }
    
    void put(int key, int value) {
        // Write your code here
    }
};`,
    },
    testCases: [
      {
        inputs: [
          ['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'],
          [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]],
        ],
        expectedOutput: [null, null, null, 1, null, -1, null, -1, 3, 4],
      },
    ],
  },
  {
    id: 200,
    title: 'Number of Islands',
    slug: 'number-of-islands',
    difficulty: 'Medium',
    category: 'Graphs',
    topics: ['Array', 'DFS', 'BFS', 'Union Find', 'Matrix'],
    companies: ['Amazon', 'Microsoft', 'Google', 'Meta', 'Apple', 'Bloomberg', 'Uber'],
    acceptanceRate: '58.1%',
    frequency: 96,
    isSolved: false,
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return *the number of islands*.\n\nAn **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.`,
    examples: [
      {
        input: `grid = [\n  ["1","1","1","1","0"],\n  ["1","1","0","1","0"],\n  ["1","1","0","0","0"],\n  ["0","0","0","0","0"]\n]`,
        output: '1',
      },
      {
        input: `grid = [\n  ["1","1","0","0","0"],\n  ["1","1","0","0","0"],\n  ["0","0","1","0","0"],\n  ["0","0","0","1","1"]\n]`,
        output: '3',
      },
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300', 'grid[i][j] is "0" or "1".'],
    hints: {
      level1_think: 'Whenever you find an unvisited "1", you have discovered a new island.',
      level2_smallHint: 'How can you visit all connected pieces of land for that island and sink them to "0" so they are not recounted?',
      level3_approach: 'Perform a DFS or BFS from every "1" cell, mutating visited cells to "0". Increment your island count by 1.',
      level4_detailed: 'Check boundaries: 0 <= r < m, 0 <= c < n, and grid[r][c] === "1". Recurse in 4 directions [r+1, r-1, c+1, c-1].',
      level5_solution: 'Time complexity is O(M * N) since each cell is visited at most a constant number of times. Space complexity is O(M * N) for the recursion stack.',
    },
    approach: {
      bruteForce: {
        description: 'Matrix traversal with visited matrix.',
        time: 'O(M * N)',
        space: 'O(M * N)',
        code: `// Standard DFS`,
      },
      optimized: {
        description: 'In-place DFS sink technique.',
        time: 'O(M * N)',
        space: 'O(M * N) stack',
        code: `function numIslands(grid) {\n  if (!grid || grid.length === 0) return 0;\n  const m = grid.length, n = grid[0].length;\n  let count = 0;\n  function dfs(r, c) {\n    if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] !== '1') return;\n    grid[r][c] = '0'; // sink\n    dfs(r + 1, c);\n    dfs(r - 1, c);\n    dfs(r, c + 1);\n    dfs(r, c - 1);\n  }\n  for (let r = 0; r < m; r++) {\n    for (let c = 0; c < n; c++) {\n      if (grid[r][c] === '1') {\n        count++;\n        dfs(r, c);\n      }\n    }\n  }\n  return count;\n}`,
      },
    },
    timeComplexity: 'O(M * N)',
    spaceComplexity: 'O(M * N) worst case recursion stack',
    edgeCases: ['Grid with all water "0"', 'Grid with all land "1"', '1x1 grid ["1"] or ["0"]'],
    commonMistakes: ['Forgetting to sink/mark the cell before making recursive calls (causes infinite recursion/stack overflow)', 'Out-of-bounds index errors'],
    interviewExplanation: 'Describe the problem as finding connected components in an undirected graph. Each land cell is a vertex and 4-way adjacent land cells are edges. Iterating over the grid and launching DFS whenever a land cell is found sinks the component in O(M*N) total time.',
    functionName: 'numIslands',
    starterCodes: {
      javascript: `/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    // Write your code here
    
};`,
      typescript: `function numIslands(grid: string[][]): number {
    // Write your TypeScript code here
    return 0;
}`,
      python: `class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        # Write your Python solution here
        pass`,
      java: `class Solution {
    public int numIslands(char[][] grid) {
        // Write your Java solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        // Write your C++ solution here
        return 0;
    }
};`,
    },
    testCases: [
      {
        inputs: [
          [
            ['1', '1', '1', '1', '0'],
            ['1', '1', '0', '1', '0'],
            ['1', '1', '0', '0', '0'],
            ['0', '0', '0', '0', '0'],
          ],
        ],
        expectedOutput: 1,
      },
      {
        inputs: [
          [
            ['1', '1', '0', '0', '0'],
            ['1', '1', '0', '0', '0'],
            ['0', '0', '1', '0', '0'],
            ['0', '0', '0', '1', '1'],
          ],
        ],
        expectedOutput: 3,
      },
    ],
  },
];
