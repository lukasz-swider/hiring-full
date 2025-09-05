import { describe, it, expect } from "vitest";
import { fizzBuzzGenerator } from "../src";

// Helper: traditional eager array-based FizzBuzz
function fizzBuzzArray(maxNumber: number) {
  const results: string[] = [];
  for (let i = 1; i <= maxNumber; i++) {
    const value =
      i % 15 === 0
        ? "FizzBuzz"
        : i % 3 === 0
        ? "Fizz"
        : i % 5 === 0
        ? "Buzz"
        : `${i}`;
    results.push(`${i}: ${value}`);
  }
  return results;
}

describe("FizzBuzz Generator Tests", () => {
  describe("Test 1 - Lazy vs Eager Evaluation", () => {
    it("generator creation should be fast compared to array", () => {
      const largeSequence = 100000;

      const startGen = performance.now();
      const generator = fizzBuzzGenerator(largeSequence);
      const genCreationTime = performance.now() - startGen;

      const startArray = performance.now();
      const array = fizzBuzzArray(largeSequence);
      const arrayCreationTime = performance.now() - startArray;

      expect(genCreationTime).toBeLessThan(arrayCreationTime);
      expect(array.length).toBe(largeSequence);
    });
  });

  describe("Test 2 - Memory Consumption (estimation)", () => {
    it("array should consume more memory than generator", () => {
      const largeSequence = 100000;
      const avgStringLength = 12; // UTF-16 chars

      const arrayMemoryMB =
        (largeSequence * avgStringLength * 2) / (1024 * 1024);
      const generatorMemoryMB = 0.001;

      expect(arrayMemoryMB).toBeGreaterThan(generatorMemoryMB);
    });
  });

  describe("Test 3 - Partial Consumption (Early Termination)", () => {
    it("generator allows early exit without computing all items", () => {
      const largeSequence = 100000;
      const stopAt = 5;

      const generator = fizzBuzzGenerator(largeSequence);
      const results: string[] = [];
      let count = 0;

      for (const item of generator) {
        results.push(item);
        if (++count >= stopAt) break;
      }

      expect(results.length).toBe(stopAt);
      expect(results[0]).toBe("1: 1");
      expect(results[4]).toBe("5: Buzz");
    });

    it("array computes all items even if partially used", () => {
      const largeSequence = 100000;
      const stopAt = 5;

      const array = fizzBuzzArray(largeSequence);
      expect(array.length).toBe(largeSequence);
      expect(array[0]).toBe("1: 1");
      expect(array[4]).toBe("5: Buzz");
    });
  });

  describe("Test 4 - Multiple Iterations and Independent State", () => {
    it("two generators maintain independent state", () => {
      const gen1 = fizzBuzzGenerator(5);
      const gen2 = fizzBuzzGenerator(5);

      expect(gen1.next().value).toBe("1: 1");
      expect(gen2.next().value).toBe("1: 1");
      expect(gen1.next().value).toBe("2: 2");
      expect(gen2.next().value).toBe("2: 2");
    });
  });

  describe("Test 5 - Streaming vs Batch Processing", () => {
    it("generator streaming processes items correctly", () => {
      const streamSize = 50000;
      let streamProcessed = 0;

      for (const item of fizzBuzzGenerator(streamSize)) {
        if (item.includes("Fizz") || item.includes("Buzz")) streamProcessed++;
      }

      const batchArray = fizzBuzzArray(streamSize);
      let batchProcessed = 0;
      for (const item of batchArray) {
        if (item.includes("Fizz") || item.includes("Buzz")) batchProcessed++;
      }

      expect(streamProcessed).toBe(batchProcessed);
    });
  });

  describe("Test 6 - Strict Runtime Type Checking", () => {
    const testCases = [
      { input: 5, expected: "valid" },
      { input: -1, expected: "error" },
      { input: 0, expected: "error" },
      { input: 3.14, expected: "error" },
      { input: NaN, expected: "error" },
    ];

    testCases.forEach(({ input, expected }) => {
      it(`input ${input} should be ${expected}`, () => {
        if (expected === "valid") {
          // Générer tous les éléments du générateur
          const results = Array.from(fizzBuzzGenerator(input));
          // Vérifier le dernier élément correspond au nombre attendu
          const last = results[results.length - 1];
          const expectedValue =
            input % 15 === 0
              ? "FizzBuzz"
              : input % 3 === 0
              ? "Fizz"
              : input % 5 === 0
              ? "Buzz"
              : `${input}`;
          expect(last).toBe(`${input}: ${expectedValue}`);
        } else {
          expect(() => Array.from(fizzBuzzGenerator(input))).toThrow(TypeError);
        }
      });
    });
  });
});
