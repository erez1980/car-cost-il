import assert from "node:assert/strict";
import test from "node:test";
import { calculateCarCost, DEFAULT_VALUES, validateValues } from "../lib/calculator.js";

test("includes depreciation exactly once in the annual total", () => {
  const result = calculateCarCost(DEFAULT_VALUES);

  assert.equal(result.fuelCost, 9300);
  assert.equal(result.fixedCosts, 12700);
  assert.equal(result.depreciation, 12000);
  assert.equal(result.annualTotal, 34000);
  assert.equal(result.monthlyTotal, 34000 / 12);
  assert.equal(result.perKm, 34000 / 15000);
});

test("normalizes invalid calculator values without producing NaN", () => {
  const result = calculateCarCost({
    km: 0,
    fuel: "nope",
    insurance: -1,
    maintenance: undefined,
    fees: null,
    depreciation: 1000,
  });

  assert.equal(result.annualTotal, 1000);
  assert.equal(result.perKm, 0);
});

test("validates required positive mileage and reasonable field bounds", () => {
  const errors = validateValues({ ...DEFAULT_VALUES, km: 0, fuel: 99, fees: -1 });

  assert.match(errors.km, /לפחות 1/);
  assert.match(errors.fuel, /עד/);
  assert.match(errors.fees, /שלילי/);
});
