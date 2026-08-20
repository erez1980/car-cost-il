"use client";

import { useMemo, useState } from "react";
import {
  CALCULATOR_FIELDS,
  calculateCarCost,
  DEFAULT_VALUES,
  validateValues,
} from "../lib/calculator";

const currencyFormatter = new Intl.NumberFormat("he-IL", {
  style: "currency",
  currency: "ILS",
  maximumFractionDigits: 0,
});
const decimalFormatter = new Intl.NumberFormat("he-IL", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

export default function Home() {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [touched, setTouched] = useState({});
  const errors = useMemo(() => validateValues(values), [values]);
  const data = useMemo(() => calculateCarCost(values), [values]);

  function updateValue(key, rawValue) {
    setValues((current) => ({ ...current, [key]: rawValue }));
    setTouched((current) => ({ ...current, [key]: true }));
  }

  return (
    <main className="shell car">
      <nav className="nav" aria-label="ניווט ראשי">
        <div className="brand">עלות רכב<span className="dot">.</span></div>
        <a href="#calculator">למחשבון ↓</a>
      </nav>

      <section className="hero">
        <div>
          <div className="eyebrow">CAR COST · ישראל</div>
          <h1>כמה הרכב שלך באמת עולה?</h1>
          <p className="lead">
            לא רק מחיר הקנייה. מחברים דלק, ביטוח, טיפולים וירידת ערך — ורואים את המספר האמיתי.
          </p>
        </div>
        <div
          className="heroArt"
          style={{
            "--hero": "url(\"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85\")",
          }}
          role="img"
          aria-label="רכב על כביש פתוח"
        >
          <div className="floatTag"><span>תכנון חכם</span><b>מספרים שאפשר לסמוך עליהם</b></div>
        </div>
      </section>

      <section id="calculator" className="calculator" aria-labelledby="calculator-title">
        <div className="panel">
          <h2 id="calculator-title">בואו נחשב</h2>
          <p>שנו את המספרים — התוצאה מתעדכנת מיד.</p>
          <div className="fields">
            {CALCULATOR_FIELDS.map((field) => {
              const error = touched[field.key] && errors[field.key];
              return (
                <label key={field.key} htmlFor={field.key}>
                  {field.label}
                  <input
                    id={field.key}
                    name={field.key}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${field.key}-error` : undefined}
                    type="number"
                    inputMode="decimal"
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={values[field.key]}
                    onChange={(event) => updateValue(field.key, event.target.value)}
                    onBlur={() => setTouched((current) => ({ ...current, [field.key]: true }))}
                  />
                  <small>{field.unit}</small>
                  {error && <span id={`${field.key}-error`} className="fieldError" role="alert">{error}</span>}
                </label>
              );
            })}
          </div>
        </div>

        <aside className="result" aria-live="polite">
          <div>
            <div className="resultLabel">עלות שנתית משוערת</div>
            <div className="total">{formatCurrency(data.annualTotal)}</div>
            <div className="secondary">{formatCurrency(data.monthlyTotal)} בחודש · ₪{decimalFormatter.format(data.perKm)} לק״מ</div>
          </div>
          <div className="rows">
            {data.rows.map(([label, value]) => (
              <div className="row" key={label}><span>{label}</span><b>{formatCurrency(value)}</b></div>
            ))}
          </div>
          <p className="disclaimer">החישוב הוא הערכה לצורכי תכנון בלבד ואינו כולל מימון או חניה.</p>
        </aside>
      </section>

      <section className="benefits" aria-label="יתרונות המחשבון">
        <div className="benefit"><i />משווים בין רכבים נכון</div>
        <div className="benefit"><i />רואים מחיר לכל ק״מ</div>
        <div className="benefit"><i />מתכננים הוצאה שנתית</div>
      </section>
      <footer className="footer">עלות רכב · תכנון פשוט. החלטות טובות יותר.</footer>
    </main>
  );
}
