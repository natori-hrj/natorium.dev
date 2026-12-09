---
title: "lgwt ch.2-3: integers and iteration"
date: 2026-12-08
description: 'Notes on Example functions, benchmarks, and strings.Builder from Learn Go with Tests.'
---

Finished Chapters 2 and 3 (Integers and Iteration).  
Learned about testable `Example` functions—something I'd probably never write if I were just vibe coding with AI.

### What actually clicked from Chapters 2 & 3:

- `Example` functions double as runnable documentation—adding a `// Output:` comment makes `go test` actually verify the printed result, so the docs don't silently go stale.
- Go only has `for` loops (no `while` or `do-while`).
- Benchmarks use `*testing.B`—the `B` from `testing.TB` in Chapter 1. Go 1.24 added `for b.Loop()` for the code being timed. `go test -bench=.` reports execution speed in nanoseconds per operation. To see bytes and allocations per operation too, add `-benchmem` or call `b.ReportAllocs()` inside the benchmark.
- `strings.Builder` builds strings in place instead of repeatedly allocating new ones like `+` does, which shows up right away in the benchmark numbers.

```go
func ExampleRepeat() {
	repeated := Repeat("a", 5)
	fmt.Println(repeated)
	// Output: aaaaa
}
```

Next: Chapter 4 (Arrays and slices)
