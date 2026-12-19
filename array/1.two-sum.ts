/*
 * @lc app=leetcode id=1 lang=typescript
 *
 * [1] Two Sum
 */

// @lc code=start
function twoSumHashMap(nums: number[], target: number): number[] {
  // after i try to solve this problem with brute force and binary search
  // i need to find a better solution that is more efficient
  // from brute force, i can see that the time complexity is O(n^2)
  // and from binary search, i can see that the time complexity is O(n log n)
  // then this solution i need to find a solution that is O(n)
  // tags: array, hash-table
  // how can i do this with hash-table?
  // hash-table knowledge
  // hash-table is a data structure that stores key-value pairs
  // hash-table has a time complexity of O(1) for insertion, deletion, and lookup
  // so i can use hash-table to store the numbers and their indices
  // then i can iterate through the array and for each number
  // i can check if the complement (target - number) exists in the hash-table
  // if it exists, then i can return the index of the number and the index of the complement

  const numToIndexMap = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) { // O(n)
    const complement = target - nums[i];
    if (numToIndexMap.has(complement)) { // O(1)
      return [numToIndexMap.get(complement)!, i]; // O(1)
      // symbol ! is used to tell typescript that the value will not be null or undefined
      // i try to remove the symbol ! but typescript will give me an error because it thinks that the value can be null or undefined
    }
    numToIndexMap.set(nums[i], i); // O(1)
  }

  return [];
}
// @lc code=end
