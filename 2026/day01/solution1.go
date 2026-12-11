package main

import (
	"fmt"
	"log"
	"os"
	"strconv"
	"strings"
)

func main() {
	input, err := os.ReadFile("input.txt")
	if err != nil {
		log.Fatalln("Failed to read input file.")
	}

	text := strings.Split(string(input), "\n")
	freq := make(map[int]int)
	maxFreq := 0
	for _, value := range text {
		v, _ := strconv.Atoi(value)
		freq[v]++;

		if freq[v] > maxFreq {
			maxFreq = freq[v]
		}
	}
	
	buckets := make([][]int, maxFreq + 1)
	for key, value := range freq {
		buckets[value] = append(buckets[value], key)
	}

	topK := []int{}
	for i := len(buckets) - 1; i > 0 && len(topK) < 3; i-- {
		bucket := buckets[i]
		for _, value := range bucket {
			topK = append(topK, value)

			if len(topK) >= 3 {
				break
			}
		}
	}

	fmt.Println("Most common IDs: ", topK)
	fmt.Println("Product of these IDs: ", topK[0] * topK[1] * topK[2])
}