---
title: "lgwt ch.5: structs, methods & interfaces"
date: 2026-12-10
description: "Notes on structs, methods, implicit interfaces, and table-driven tests from Learn Go with Tests."
---

Finished Chapter 5 (Structs, methods & interfaces). Since Go doesn't support function overloading, attaching methods to structs—and having them satisfy interfaces implicitly—makes a lot of sense.

## What clicked

- You can't declare two functions with the same name in the same package, so defining `Area()` as a method with a receiver on each struct (`Rectangle`, `Circle`, `Triangle`) is how Go handles type-specific behavior.
- Interfaces are satisfied implicitly. There's no `implements` keyword—any struct with an `Area() float64` method automatically satisfies `Shape`, keeping types decoupled from the interface definition.
- Table-driven tests using a slice of anonymous structs and `t.Run(tt.name, ...)` make it easy to add new cases without duplicating test boilerplate.
- Using `%#v` in `t.Errorf` prints the full Go syntax representation of a struct (type name and fields), which makes failing test cases much easier to read.

Here's the table-driven test for `Area`:

```go
func TestArea(t *testing.T) {
	areaTests := []struct {
		name    string
		shape   Shape
		hasArea float64
	}{
		{name: "Rectangle", shape: Rectangle{Width: 12, Height: 6}, hasArea: 72.0},
		{name: "Circle", shape: Circle{Radius: 10}, hasArea: 314.1592653589793},
		{name: "Triangle", shape: Triangle{Base: 12, Height: 6}, hasArea: 36.0},
	}

	for _, tt := range areaTests {
		t.Run(tt.name, func(t *testing.T) {
			got := tt.shape.Area()
			if got != tt.hasArea {
				t.Errorf("%#v got %g want %g", tt.shape, got, tt.hasArea)
			}
		})
	}
}
```

Next: Chapter 6 (Pointers & errors)
