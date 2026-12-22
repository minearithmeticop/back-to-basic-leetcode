/*
 * @lc app=leetcode id=1 lang=golang
 *
 * [1] Two Sum
 */

// @lc code=start
package main

import (
	"math"
	"sort"
)

type indexedNums struct {
	val int
	idx int
}

func twoSumBinarySearch(nums []int, target int) []int {
	// how i think can see in typescript
	// binary search solution
	indexed := make([]indexedNums, len(nums))
	for i, v := range nums {
		indexed[i] = indexedNums{val: v, idx: i}
	}

	sort.Slice(indexed, func(i, j int) bool {
		return indexed[i].val < indexed[j].val
	})

	for i := 0; i < len(indexed)-1; i++ {
		left := i + 1
		right := len(indexed) - 1

		for left <= right {
			mid := int(float64(left) + math.Floor(float64((right-left)/2)))
			sum := indexed[i].val + indexed[mid].val

			if sum == target {
				return []int{indexed[i].idx, indexed[mid].idx}
			} else if sum < target {
				left = mid + 1
			} else {
				right = mid - 1
			}
		}
	}
	return nil
}

// @lc code=end
