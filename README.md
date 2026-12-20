# CascadeSort

Utility module supporting multi-property sorting.

The primary usecase for this module is sort an array of objects. Each top-level property of the objects equates to a column in the output (table).

## Package content

The module exposes an object (SORT) that acts as an enumeration for the direction of the order. It also exposes a function (cascadeSort) that replaces (and utilises) the `Array.sort` method to perform multi-level sorting.

### SORT

This object enumerates two values, `ASCENDING` and `DESCENDING`, to define the sort order to be applied for a specific column/property.

### cascadeSort

This (high-order) function takes in a list of (multiple) specifications that define the name of the property and sort order to be applied.

E.g.

**Data**

```js
const testData = [
  { alpha: 'a', beta: 'b', gamma: 2, delta: 1 },
  { alpha: 'b', beta: 'c', gamma: 7, delta: 2 },
  { alpha: 'b', beta: 'b', gamma: 5, delta: 3 },
  { alpha: 'b', beta: 'a', gamma: 4, delta: 4 },
  { alpha: 'c', beta: 'c', gamma: 8, delta: 5 },
  { alpha: 'b', beta: 'b', gamma: 6, delta: 6 },
  { alpha: 'a', beta: 'a', gamma: 1, delta: 7 },
  { alpha: 'a', beta: 'c', gamma: 3, delta: 8 },
];
```

**Specification**

```js
const SPECS = [
  { alpha: SORT.ASCENDING },
  { beta: SORT.DESCENDING },
  { gamma: SORT.DESCENDING },
];
```

**Function call**

```js
cascadeSort(...SPECS)(testData); // The spread syntax is used to turn the array of specs into a multi-spec list.
```

**Output**

```json
[
  { "alpha": "a", "beta": "c", "gamma": 3, "delta": 8 }
  { "alpha": "a", "beta": "b", "gamma": 2, "delta": 1 },
  { "alpha": "a", "beta": "a", "gamma": 1, "delta": 7 },
  { "alpha": "b", "beta": "c", "gamma": 7, "delta": 2 },
  { "alpha": "b", "beta": "b", "gamma": 5, "delta": 3 },
  { "alpha": "b", "beta": "b", "gamma": 6, "delta": 6 },
  { "alpha": "b", "beta": "a", "gamma": 4, "delta": 4 },
  { "alpha": "c", "beta": "c", "gamma": 8, "delta": 5 },
]
```
