/*
 * @lc app=leetcode id=1 lang=typescript
 *
 * [1] Two Sum
 */

// @lc code=start
function twoSumBinarySearch(nums: number[], target: number): number[] {
  // find index of two numbers that add up to target
  // i want to optimize brute force solution
  // first, i think it need to sort the array, but i need to return the index of the original array
  // so i need to keep track of the original index
  const indexedNums = nums.map((num, index) => ({ num, index })); // first, i need to create an array of objects that contain the number and its original index
  indexedNums.sort((a, b) => a.num - b.num); // then, i need to sort the array of objects by the number

  // now, i can use two pointers to find the two numbers that add up to target
  // example: [2, 7, 11, 15], target = 18
  // how i think about this is, i will have two pointers, one at the start of the array and one at the end of the array
  // i will compare the sum of the two numbers at the pointers to the target from start and end
  // if the sum is less than the target, i will move the start pointer to the right
  // if the sum is greater than the target, i will move the end pointer to the left
  // if the sum is equal to the target, i will return the original indexed of the two numbers

  // then if target = 18, i will have two pointers, one at index 0 and one at index 3
  // the sum of the two numbers at the pointers is 2 + 15 = 17, which is less than the target
  // so i will move the start pointer to the right, now the start pointer is at index 1 and the end pointer is at index 3
  // the sum of the two numbers at the pointers is 7 + 15 = 22, which is greater than the target
  // so i will move the end pointer to the left, now the start pointer is at index 1 and the end pointer is at index 2
  // the sum of the two numbers at the pointers is 7 + 11 = 18, which is equal to the target
  // so i will return the original indexed of the two numbers, which is [1, 2]

  let start = 0;
  let end = indexedNums.length - 1;
  while (start < end) {
    const sum = indexedNums[start].num + indexedNums[end].num;
    if (sum === target) {
      return [indexedNums[start].index, indexedNums[end].index];
    } else if (sum < target) {
      start++;
    } else {
      end--;
    }
  }

  return [];
}
// @lc code=end
