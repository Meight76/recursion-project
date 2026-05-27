import fibs from "./fibonacci.js";
import fibsRec from "./recursive-fibonacci.js";

describe.skip('by iteration', () => {
    test("fibonacci 1", () => {
        expect(fibs(1)).toEqual([0]);
    });
    test("fibonacci 2", () => {
        expect(fibs(2)).toEqual([0, 1]);
    });
    test("fibonacci 3", () => {
        expect(fibs(3)).toEqual([0, 1, 1]);
    });
    test("fibonacci eight", () => {
        expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
});

describe.skip("by recursion", () => {
    test("fibonacci 1", () => {
        expect(fibsRec(1)).toEqual([0]);
    });
    test("fibonacci 2", () => {
        expect(fibsRec(2)).toEqual([0, 1]);
    });
    test("fibonacci 3", () => {
        expect(fibsRec(3)).toEqual([0, 1, 1]);
    });
    test("fibonacci eight", () => {
        expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
});
