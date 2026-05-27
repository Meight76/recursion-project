import mergesort from "./mergesort.js";

describe("mergesort", () => {
    test("empty array", () => {
        expect(mergesort([])).toEqual([]);
    });
    test("single value", () => {
        expect(mergesort([73])).toEqual([73]);
    });
    test("already sorted array", () => {
        expect(mergesort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });
    test("unsorted array 1", () => {
        expect(mergesort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
    test("unsorted array 2", () => {
        expect(mergesort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
    });
});
