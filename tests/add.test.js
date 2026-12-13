/**
 * Test add() for checkout totals, including zero, decimals and integer limits.
 */
import { describe, it, expect } from 'vitest';
import { add } from '../src/math/basicMathUtils.js';

// Test addition for different numerical inputs.
describe('add()', () => {

  // Standard positive numbers
  it('should add two positive numbers', () => {
    expect(add(10, 5)).toBe(15);
  });

  // Negative numbers
  it('should add two negative numbers', () => {
    expect(add(-10, -5)).toBe(-15);
  });

  // Mixed positive and negative values
  it('should add a positive and a negative number', () => {
    expect(add(10, -5)).toBe(5);
  });

  // Zero as the second operand
  it('should return the same number when adding zero', () => {
    expect(add(10, 0)).toBe(10);
  });

  // Zero as the first operand
  it('should add a number to zero', () => {
    expect(add(0, 10)).toBe(10);
  });

  // Both operands are zero
  it('should return zero when both numbers are zero', () => {
    expect(add(0, 0)).toBe(0);
  });

  // Decimal values
  it('should add decimal numbers correctly', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  // Large numerical values
  it('should add large numbers correctly', () => {
    expect(add(1000000, 2000000)).toBe(3000000);
  });

  // Opposite values
  it('should return zero for opposite numbers', () => {
    expect(add(50, -50)).toBe(0);
  });

  // Smallest positive safe integer increment
  it('should add numbers near the safe integer limit', () => {
    expect(add(Number.MAX_SAFE_INTEGER - 1, 1))
      .toBe(Number.MAX_SAFE_INTEGER);
  });

});