---
title: "lgwt ch.1: hello world"
date: 2026-12-06
description: "Notes on *testing.T, t.Run, and testing.TB from Learn Go with Tests."
---

Decided to relearn Go from scratch with Learn Go with Tests.  
I used to write Python before AI, so with Go I've mostly just been vibe coding or copying what AI writes.  
Time to actually understand it by hand.


### What actually clicked from Chapter 1:

- `testing.T` isn't input data—it's a struct holding the test's state (failures, logs, etc.), so it's passed as a pointer (`*testing.T`) to update that state.
- `t.Run` lets you group different cases as isolated subtests under a single test function.
- My helper takes a `testing.TB`, so I can pass either a `*testing.T` or a `*testing.B`. When I pass a `*testing.T`, the interface holds that pointer, so `t.Errorf` marks the same test as failed.
- `t.Helper()` tells the test runner to report the caller's line number on failure instead of pointing inside the helper.

```go
func assertCorrectMessage(t testing.TB, got, want string) {
	t.Helper()
	if got != want {
		t.Errorf("got %q want %q", got, want)
	}
}
```

Next: Chapter 2 (Integers)
