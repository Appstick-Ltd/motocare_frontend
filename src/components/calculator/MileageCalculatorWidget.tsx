"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { PlayButton } from "@/components/landing/parts";

interface FieldProps {
  id: string;
  label: string;
  unit: string;
  hint?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

function Field({ id, label, unit, hint, placeholder, value, onChange }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="mt-2.5 flex h-14 items-center rounded-[10px] bg-(--sky) pr-1.5 focus-within:outline-3 focus-within:outline-(--amber)">
        <input
          id={id}
          type="number"
          step="any"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-lg font-semibold outline-none! placeholder:font-normal placeholder:text-(--soft)"
        />
        <span className="grid h-11 place-items-center rounded-md bg-white px-3.5 text-sm font-semibold">
          {unit}
        </span>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-(--soft)">
          {hint}
        </p>
      )}
    </div>
  );
}

/** The figure on the drums of a counter, as in the app. */
function Counter({ value }: { value: string }) {
  return (
    <span className="font-display flex gap-1 text-[clamp(3rem,5vw,4.4rem)] leading-none">
      <span className="sr-only">{value}</span>
      {[...value].map((digit, i) =>
        digit === "." ? (
          <span key={i} aria-hidden className="self-end">
            .
          </span>
        ) : (
          <span
            key={i}
            aria-hidden
            className="grid h-[1.24em] w-[0.72em] place-items-center rounded-[0.12em] bg-[linear-gradient(#dfe5f1,#fff_50%,#dfe5f1)] text-(--navy)"
          >
            {digit}
          </span>
        ),
      )}
    </span>
  );
}

export function MileageCalculatorWidget() {
  const [distance, setDistance] = useState("150");
  const [fuelLiters, setFuelLiters] = useState("3.75");
  const [fuelCost, setFuelCost] = useState("500");

  const distNum = parseFloat(distance) || 0;
  const fuelNum = parseFloat(fuelLiters) || 0;
  const costNum = parseFloat(fuelCost) || 0;

  const mileageKmpl = fuelNum > 0 && distNum > 0 ? (distNum / fuelNum).toFixed(1) : "0.0";
  const costPerKm = distNum > 0 && costNum > 0 ? (costNum / distNum).toFixed(2) : "0.00";
  const costPerLiter = fuelNum > 0 && costNum > 0 ? (costNum / fuelNum).toFixed(1) : "0.0";

  const handleReset = () => {
    setDistance("");
    setFuelLiters("");
    setFuelCost("");
  };

  return (
    <div className="overflow-hidden rounded-[10px] bg-white lg:grid lg:grid-cols-[1.25fr_1fr]">
      <div className="p-6 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] leading-[1.05] text-balance md:max-w-[70%]">
            Online Tank-to-Tank Mileage Calculator
          </h2>
          <button
            onClick={handleReset}
            type="button"
            className="flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-[10px] bg-[#e3e8f2] px-4 text-sm font-semibold transition-colors hover:bg-[#d5dcea]"
          >
            <RotateCcw aria-hidden className="size-4" /> Reset
          </button>
        </div>
        <p className="mt-3 max-w-lg leading-relaxed text-(--soft)">
          Calculate your bike or car fuel economy and cost per kilometer instantly.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6">
          <Field
            id="calc-distance"
            label="Distance Traveled (Kilometers)"
            unit="KM"
            hint="(Current Odometer - Starting Odometer on previous fill-up)"
            placeholder="e.g. 150"
            value={distance}
            onChange={setDistance}
          />
          <Field
            id="calc-fuel"
            label="Fuel Added to Refill Tank (Liters)"
            unit="Liters"
            hint="Exact volume indicated on fuel dispenser pump meter"
            placeholder="e.g. 3.75"
            value={fuelLiters}
            onChange={setFuelLiters}
          />
          <Field
            id="calc-cost"
            label="Total Cost in BDT (৳ Taka)"
            unit="BDT ৳"
            placeholder="e.g. 500"
            value={fuelCost}
            onChange={setFuelCost}
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-10 bg-[linear-gradient(150deg,#26376b,#0f1938)] p-6 text-white md:p-10">
        <div aria-live="polite">
          <h3 className="text-lg font-semibold">Calculated Mileage</h3>
          <p className="mt-4 flex items-end gap-3">
            <Counter value={mileageKmpl} />
            <span className="font-display text-3xl text-(--glow)">km/L</span>
          </p>
          <dl className="mt-9">
            {[
              ["Cost per Kilometer", `৳${costPerKm} / km`],
              ["Calculated Fuel Rate", `৳${costPerLiter} / L`],
            ].map(([label, figure]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-t border-[#3d4d80] py-4"
              >
                <dt className="text-[#c9d1e6]">{label}</dt>
                <dd className="font-display text-2xl">{figure}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="leading-relaxed text-[#c9d1e6]">
            Want automatic mileage calculations, monthly expense charts, and oil change reminders?
          </p>
          <PlayButton light className="mt-5 w-full" />
        </div>
      </div>
    </div>
  );
}
