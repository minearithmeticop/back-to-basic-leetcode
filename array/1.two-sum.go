package main

import "sort"

/*
 * @lc app=leetcode id=1 lang=golang
 *
 * [1] Two Sum
 */

// @lc code=start
func twoSum(nums []int, target int) []int {
	// how i think can see in typescript
	// binary search solution
	// sort the array first
	sortedNums := make([]int, len(nums))
	copy(sortedNums, nums)
	sort.Ints(sortedNums)

	// after i see condition sum == target but i need to find the indices of the two numbers in the original array
	// so i think i need to make a map to store the indices of the numbers in the original array
	numToIndex := make(map[int]int)
	for i, num := range nums {
		numToIndex[num] = i
	}

	left, right := 0, len(sortedNums)-1

	for left < right {
		sum := sortedNums[left] + sortedNums[right]
		if sum == target {
			// find the indices of the two numbers in the original array
			return []int{numToIndex[sortedNums[left]], numToIndex[sortedNums[right]]}
		} else if sum < target {
			left++
		} else {
			right--
		}
	}

	return []int{}
}

// @lc code=end
