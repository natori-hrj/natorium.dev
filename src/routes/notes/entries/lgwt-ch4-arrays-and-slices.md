---
title: "lgwt ch.4: arrays and slices"
date: 2026-12-09
description: "Notes on slices, append, slices.Equal, and go test -cover."
---

Finished Chapter 4 (Arrays and slices). Slices are way more convenient day to day, though it makes sense why some code actually needs a fixed-size array.

## What clicked

- An array's size is part of its type (`[4]int` and `[5]int` are different types). Arrays make sense when you want compile-time size guarantees (like `[32]byte` for a hash) or need `==` / map keys.
- `append` grows a slice safely, and slicing like `numbers[1:]` grabs everything after the first element—just have to guard against empty slices so it doesn't panic at runtime.
- Slices can't be compared with `==`. `slices.Equal` is the clean, type-safe way to compare them in tests (better than `reflect.DeepEqual`, which skips compile-time type checks).
- `go test -cover` shows test coverage right out of the box—useful as a sanity check, though it's not a goal on its own.

Here's the test for `SumAllTails`:

```go
func TestSumAllTails(t *testing.T) {
	checkSums := func(t *testing.T, got, want []int) {
		t.Helper()
		if !slices.Equal(got, want) {
			t.Errorf("got %v want %v", got, want)
		}
	}

	t.Run("make the sums of some slices", func(t *testing.T) {
		got := SumAllTails([]int{1, 2}, []int{0, 9})
		want := []int{2, 9}

		checkSums(t, got, want)
	})

	t.Run("safely sum empty slices", func(t *testing.T) {
		got := SumAllTails([]int{}, []int{3, 4, 5})
		want := []int{0, 9}

		checkSums(t, got, want)
	})
}
```

Next: Chapter 5 (Structs, methods & interfaces)
