export const DEFAULT_VALUES = Object.freeze({
  km: 15000,
  fuel: 0.62,
  insurance: 6500,
  maintenance: 4000,
  fees: 2200,
  depreciation: 12000,
});

export const CALCULATOR_FIELDS = Object.freeze([
  { key: "km", label: "ק״מ בשנה", unit: "ק״מ", min: 1, max: 200000, step: 1 },
  { key: "fuel", label: "עלות דלק / טעינה לק״מ", unit: "₪", min: 0, max: 20, step: 0.01 },
  { key: "insurance", label: "ביטוח שנתי", unit: "₪", min: 0, max: 100000, step: 100 },
  { key: "maintenance", label: "טיפולים ותיקונים", unit: "₪", min: 0, max: 100000, step: 100 },
  { key: "fees", label: "טסט, רישוי וצמיגים", unit: "₪", min: 0, max: 100000, step: 100 },
  { key: "depreciation", label: "ירידת ערך שנתית", unit: "₪", min: 0, max: 500000, step: 100 },
]);

export function normalizeNumber(value) {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

export function validateValues(values) {
  return CALCULATOR_FIELDS.reduce((errors, field) => {
    const value = Number(values[field.key]);

    if (!Number.isFinite(value)) {
      errors[field.key] = "יש להזין מספר תקין.";
    } else if (value < field.min) {
      errors[field.key] = field.min === 1 ? "יש להזין לפחות 1 ק״מ בשנה." : "הערך לא יכול להיות שלילי.";
    } else if (value > field.max) {
      errors[field.key] = `יש להזין ערך עד ${field.max.toLocaleString("he-IL")}.`;
    }

    return errors;
  }, {});
}

export function calculateCarCost(values) {
  const km = normalizeNumber(values.km);
  const fuelRate = normalizeNumber(values.fuel);
  const fuelCost = km * fuelRate;
  const insurance = normalizeNumber(values.insurance);
  const maintenance = normalizeNumber(values.maintenance);
  const fees = normalizeNumber(values.fees);
  const depreciation = normalizeNumber(values.depreciation);
  const fixedCosts = insurance + maintenance + fees;
  const annualTotal = fuelCost + fixedCosts + depreciation;

  return {
    annualTotal,
    monthlyTotal: annualTotal / 12,
    perKm: km > 0 ? annualTotal / km : 0,
    fuelCost,
    fixedCosts,
    depreciation,
    rows: [
      ["דלק / טעינה", fuelCost],
      ["ביטוח", insurance],
      ["טיפולים ותיקונים", maintenance],
      ["טסט, רישוי וצמיגים", fees],
      ["ירידת ערך", depreciation],
    ],
  };
}
