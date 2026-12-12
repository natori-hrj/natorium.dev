---
title: "lgwt ch.7: maps"
date: 2026-12-12
description: "Notes on maps, nil map panics, constant errors, and CRUD operations from Learn Go with Tests."
---

Finished Chapter 7 (Maps). Maps feel straightforward for CRUD operations, though two things caught me: modifying a map without a pointer, and the panic on a `nil` map.

## What clicked

- Maps are passed by value, but the value itself is a pointer to a runtime hash table—so you can modify a map inside a method without using a pointer receiver (`*Dictionary`).
- Never write to a `nil` map (`var m map[string]string`), because it panics at runtime. Always initialize it with `map[string]string{}` or `make(map[string]string)` before adding keys.
- Reading a map returns two values (`definition, ok := d[word]`), which makes distinguishing a missing key from an empty string clean and explicit.
- Defining a custom `type DictionaryErr string` that implements `Error() string` lets you declare sentinel errors as `const` instead of `var`, making them truly immutable.
- `delete(d, word)` is a built-in function that returns nothing, so checking whether the key exists first lets `Delete` return a meaningful error when needed.

Here's the delete test and `errors.Is` helper from `dictionary_test.go`:

```go
func TestDelete(t *testing.T) {
	t.Run("existing word", func(t *testing.T) {
		word := "test"
		dictionary := Dictionary{word: "test definition"}

		err := dictionary.Delete(word)
		assertError(t, err, nil)

		_, err = dictionary.Search(word)
		assertError(t, err, ErrNotFound)
	})

	t.Run("non-existing word", func(t *testing.T) {
		word := "test"
		dictionary := Dictionary{}

		err := dictionary.Delete(word)

		assertError(t, err, ErrWordDoesNotExist)
	})
}

// ...

func assertError(t testing.TB, got, want error) {
	t.Helper()

	if !errors.Is(got, want) {
		t.Errorf("got error %v want %v", got, want)
	}
}
```

Next: Chapter 8 (Dependency Injection)
