/*
 * @lc app=leetcode id=1 lang=typescript
 *
 * [1] Two Sum
 */

// @lc code=start
function twoSumBinarySearch(nums: number[], target: number): number[] {
  // solve this with binary search

  const sortedData = nums
    .map((num, index) => ({ num, index }))
    .sort((a, b) => a.num - b.num);

  for (let i = 0; i < nums.length - 1; i++) {
    let left = i + 1;
    let right = nums.length - 1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);
      const sum = sortedData[i].num + sortedData[mid].num;

      if (sum === target) {
        return [sortedData[i].index, sortedData[mid].index];
      } else if (sum < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return [];
}
// @lc code=end
