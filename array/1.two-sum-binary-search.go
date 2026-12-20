/*
 * @lc app=leetcode id=1 lang=golang
 *
 * [1] Two Sum
 */

// @lc code=start
package main

import "sort"

type indexedNum struct {
	val int
	idx int
}

func twoSumBinarySearch(nums []int, target int) []int {
	// how i think can see in typescript
	// binary search solution
	indexed := make([]indexedNum, len(nums))
	for i, v := range nums {
		indexed[i] = indexedNum{val: v, idx: i}
	}

	sort.Slice(indexed, func(i, j int) bool {
		return indexed[i].val < indexed[j].val
	})

	left, right := 0, len(indexed)-1
	for left < right {
		sum := indexed[left].val + indexed[right].val
		if sum == target {
			return []int{indexed[left].idx, indexed[right].idx}
		} else if sum < target {
			left++
		} else {
			right--
		}
	}
	return nil
}

// @lc code=end
