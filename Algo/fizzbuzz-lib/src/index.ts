/**
 * Type definitions for the FizzBuzz generator
 */

/** Possible values for FizzBuzz results */
type FizzBuzzValue = "Fizz" | "Buzz" | "FizzBuzz" | `${number}`;

/** Generator output format: "number: value" */
type FizzBuzzOutput = `${number}: ${FizzBuzzValue}`;

/** Positive integer type for bounds checking */
type PositiveInteger = number & { __brand: "PositiveInteger" };

/** Type guard to validate positive integers */
function isPositiveInteger(value: number): value is PositiveInteger {
  return Number.isInteger(value) && value > 0;
}

/**
 * FizzBuzz generator using a do-while loop.
 *
 * Generates a FizzBuzz sequence following classic rules:
 * - Multiples of 15 (3 and 5): "FizzBuzz"
 * - Multiples of 3: "Fizz"
 * - Multiples of 5: "Buzz"
 * - Other numbers: numeric value
 *
 * @param maxNumber Maximum number in the sequence (inclusive), defaults to 100. Must be a positive integer.
 * @yields A formatted string "number: value" for each element
 * @throws {TypeError} If maxNumber is not a positive integer
 *
 * @example
 * ```typescript
 * for (const result of fizzBuzzGenerator(15)) {
 *   console.log(result); // "1: 1", "2: 2", "3: Fizz", ..., "15: FizzBuzz"
 * }
 * ```
 */
function* fizzBuzzGenerator(
  maxNumber: number = 100
): Generator<FizzBuzzOutput, void, undefined> {
  // Validate input parameter
  if (!isPositiveInteger(maxNumber)) {
    throw new TypeError(
      `maxNumber must be a positive integer, received: ${maxNumber} (type: ${typeof maxNumber})`
    );
  }

  let currentNumber: PositiveInteger = 1 as PositiveInteger;

  do {
    // Calculate FizzBuzz value for current number
    // Performance optimization: 15 = 3 × 5, so divisible by both 3 AND 5
    const fizzBuzzValue: FizzBuzzValue =
      currentNumber % 15 === 0
        ? "FizzBuzz"
        : currentNumber % 3 === 0
        ? "Fizz"
        : currentNumber % 5 === 0
        ? "Buzz"
        : `${currentNumber}`;

    // Generate strictly typed formatted output
    const output: FizzBuzzOutput = `${currentNumber}: ${fizzBuzzValue}`;
    yield output;

    currentNumber = (currentNumber + 1) as PositiveInteger;
  } while (currentNumber <= maxNumber);
}

// Export types and function for external usage
export {
  fizzBuzzGenerator,
  type FizzBuzzValue,
  type FizzBuzzOutput,
  type PositiveInteger,
  isPositiveInteger,
};
