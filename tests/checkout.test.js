/**
 * This file tests nine of the ten functions selected for SmartCart.
 * The tests for add() are in add.test.js.
 * Cart totals and contents use subtract, multiply, sum and isEmpty.
 * Input checks use isInteger, inRange and isEmail.
 * Coupon and delivery dates use isBefore and isSameDay.
 */
import { describe, it, expect } from 'vitest';
import { subtract, multiply } from '../src/math/basicMathUtils.js';
import { sum } from '../src/math/statisticsUtils.js';
import { isEmpty } from '../src/arrays/basicArrayUtils.js';
import { isInteger, inRange } from '../src/validation/numberValidationUtils.js';
import { isEmail } from '../src/validation/emailValidationUtils.js';
import { isBefore, isSameDay } from '../src/dates/compareDateUtils.js';

// Use fixed expected values, including negative balances and fractional prices.
describe('subtract', () => {
  it.each([
    [1200, 200, 1000], [8, 0, 8], [5, 5, 0], [0, 9, -9],
    [5, 9, -4], [-8, -3, -5], [6, -2, 8], [9.99, 0.1, 9.89],
  ])('subtract(%s, %s) returns %s', (a, b, expected) => {
    expect(subtract(a, b)).toBeCloseTo(expected, 10);
  });
});

describe('multiply', () => {
  it.each([
    [250, 4, 1000], [4, 1, 4], [0, 9, 0], [8, 0, 0],
    [-2, 5, -10], [-3, -4, 12], [0.1, 3, 0.3], [100000, 20, 2000000],
  ])('multiply(%s, %s) returns %s', (a, b, expected) => {
    expect(multiply(a, b)).toBeCloseTo(expected, 10);
  });
});

describe('sum', () => {
  it.each([
    [[10], 10], [[0], 0], [[10, 20, 30], 60], [[5, 5, 5], 15],
    [[-4, -6], -10], [[10, -10], 0], [[0.1, 0.2], 0.3],
    [[0, 100, -25, 0], 75],
  ])('sum(%j) returns %s without changing the array', (items, expected) => {
    const original = [...items];
    expect(sum(items)).toBeCloseTo(expected, 10);
    expect(items).toEqual(original);
  });

  // Application requirement: an empty cart displays a zero subtotal.
  // The library JSDoc does not explicitly define the empty-array result.
  it('returns zero for an empty cart', () => {
    expect(sum([])).toBe(0);
  });
});

describe('isEmpty', () => {
  // A zero price or a falsy element still occupies a cart slot.
  it.each([
    [[], true], [[0], false], [[false], false], [[''], false],
    [[null], false], [[[]], false], [[{ id: 1 }], false], [[1, 2], false],
  ])('isEmpty(%j) returns %s', (items, expected) => {
    expect(isEmpty(items)).toBe(expected);
  });
});

describe('isInteger', () => {
  // Integer type and allowed checkout range are separate checks.
  it.each([
    [1, true], [0, true], [-2, true], [1.5, false], ['2', false],
    [NaN, false], [Infinity, false], [null, false], [true, false],
    [Number.MAX_SAFE_INTEGER, true],
  ])('isInteger(%o) returns %s', (value, expected) => {
    expect(isInteger(value)).toBe(expected);
  });
});

describe('inRange', () => {
  it.each([
    [1, 1, 10, true], [10, 1, 10, true], [5, 1, 10, true],
    [0, 1, 10, false], [11, 1, 10, false], [3, 3, 3, true],
    [-2, -3, -1, true], [1.5, 1, 2, true], [NaN, 1, 10, false],
  ])('inRange(%s, %s, %s) returns %s', (value, min, max, expected) => {
    expect(inRange(value, min, max)).toBe(expected);
  });
});

describe('isEmail', () => {
  // Representative checkout addresses, not exhaustive RFC validation.
  it.each([
    ['buyer@example.com', true], ['first.last@example.org', true],
    ['buyer+orders@example.com', true], ['user@shop.example.com', true],
    ['', false], ['buyer.example.com', false], ['@example.com', false],
    ['buyer@', false], ['buyer@@example.com', false], ['a b@example.com', false],
  ])('isEmail(%j) returns %s', (address, expected) => {
    expect(isEmail(address)).toBe(expected);
  });
});

describe('isBefore', () => {
  // Use explicit offsets for expiry timestamps, including equal instants.
  it.each([
    ['2026-01-01T00:00:00Z', '2026-01-01T00:00:00.001Z', true],
    ['2026-01-01T00:00:01Z', '2026-01-01T00:00:00Z', false],
    ['2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z', false],
    ['2026-01-01T02:00:00+02:00', '2026-01-01T00:00:00Z', false],
    ['2025-12-31T23:59:59Z', '2026-01-01T00:00:00Z', true],
    ['2024-02-29T12:00:00Z', '2024-03-01T00:00:00Z', true],
    ['2026-03-01T00:00:00Z', '2026-02-28T00:00:00Z', false],
  ])('isBefore(%s, %s) returns %s', (a, b, expected) => {
    expect(isBefore(new Date(a), new Date(b))).toBe(expected);
  });
});

describe('isSameDay', () => {
  // Local calendar dates avoid UTC shifts between Windows and CI.
  it.each([
    ['2026-01-05T00:00', '2026-01-05T23:59', true],
    ['2026-01-05T12:00', '2026-01-05T12:00', true],
    ['2026-01-05T23:59', '2026-01-06T00:00', false],
    ['2026-01-05T12:00', '2026-01-12T12:00', false],
    ['2026-02-01T12:00', '2026-03-01T12:00', false],
    ['2020-01-01T12:00', '2025-01-01T12:00', false],
    ['2024-02-29T01:00', '2024-02-29T22:00', true],
    ['2025-12-31T23:59', '2026-01-01T00:00', false],
  ])('isSameDay(%s, %s) returns %s', (a, b, expected) => {
    expect(isSameDay(new Date(a), new Date(b))).toBe(expected);
  });
});
