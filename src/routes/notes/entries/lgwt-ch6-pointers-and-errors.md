---
title: "lgwt ch.6: pointers & errors"
date: 2026-12-11
description: "Notes on pointer receivers, nil checks, and treating errors as values from Learn Go with Tests."
---

Finished Chapter 6 (Pointers & errors). Good reminder that proper error handling really matters—especially in Go, where errors are just values you have to deal with explicitly.

## What clicked

- Go copies values when passing them to functions or methods. To actually mutate a struct's state (like `Wallet.Deposit`), you need a pointer receiver (`*Wallet`), otherwise you're just modifying a copy.
- Defining a custom type like `type Bitcoin int` makes domain intent clearer, and implementing `String() string` (the `fmt.Stringer` interface) lets you control how it prints in `%s` format strings.
- Errors are just values. Defining sentinel errors as package variables (`var ErrInsufficientFunds = errors.New(...)`) makes both production code and tests much cleaner than comparing raw error strings.
- Using `t.Fatal` in test helpers stops the test immediately when an expected error is `nil`, avoiding a nil pointer dereference on the next line.

Here's the error-handling test and helper from `TestWallet`:

```go
t.Run("withdraw insufficient funds", func(t *testing.T) {
	startingBalance := Bitcoin(20)
	wallet := Wallet{startingBalance}
	err := wallet.Withdraw(Bitcoin(100))

	assertError(t, err, ErrInsufficientFunds)
	assertBalance(t, wallet, startingBalance)
})

// ...

func assertError(t testing.TB, got error, want error) {
	t.Helper()
	if got == nil {
		t.Fatal("wanted an error but didn't get one")
	}
	if got != want {
		t.Errorf("got %q want %q", got, want)
	}
}
```

Next: Chapter 7 (Maps)
