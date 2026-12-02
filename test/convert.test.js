import { test } from "node:test";
import assert from "node:assert/strict";
import { KG_PER_LB, parseInput, lbToKg, kgToLb, format, convert } from "../src/convert.js";

test("uses the exact international pound definition", () => {
  assert.equal(KG_PER_LB, 0.45359237);
});

test("lbToKg converts known values", () => {
  assert.equal(lbToKg(0), 0);
  assert.equal(lbToKg(1), 0.45359237);
  assert.equal(format(lbToKg(100)), "45.359");
  assert.equal(format(lbToKg(2.2046226218)), "1");
});

test("kgToLb converts known values", () => {
  assert.equal(format(kgToLb(1)), "2.205");
  assert.equal(format(kgToLb(100), 2), "220.46");
});

test("round trip is stable", () => {
  for (const v of [0.001, 1, 7.5, 150, 1e6]) {
    assert.ok(Math.abs(kgToLb(lbToKg(v)) - v) < 1e-9 * Math.max(1, v));
  }
});

test("parseInput accepts numbers, commas, signs and exponents", () => {
  assert.equal(parseInput("  12.5 "), 12.5);
  assert.equal(parseInput("1,234.5"), 1234.5);
  assert.equal(parseInput(".5"), 0.5);
  assert.equal(parseInput("5."), 5);
  assert.equal(parseInput("-3"), -3);
  assert.equal(parseInput("1e3"), 1000);
  assert.equal(parseInput(42), 42);
});

test("parseInput rejects junk", () => {
  for (const bad of ["", "   ", "abc", "1.2.3", "12kg", "--1", "Infinity", "NaN", null, undefined, NaN, Infinity]) {
    assert.equal(parseInput(bad), null, `expected null for ${String(bad)}`);
  }
});

test("format trims trailing zeros and avoids -0", () => {
  assert.equal(format(2.2), "2.2");
  assert.equal(format(2.0), "2");
  assert.equal(format(-0.0001), "0");
  assert.equal(format(1.23456, 2), "1.23");
  assert.equal(format(NaN), "");
});

test("convert handles both directions and invalid input", () => {
  assert.equal(convert("10", "lb"), "4.536");
  assert.equal(convert("10", "kg"), "22.046");
  assert.equal(convert("hello", "lb"), "");
  assert.equal(convert("", "kg"), "");
});
