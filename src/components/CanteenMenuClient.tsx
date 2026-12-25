"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

interface DayMenu {
  day: string;
  main: string;
  vegetarian: string;
  sides: string;
  dessert: string;
}

const SAMPLE_WEEKLY_MENU: DayMenu[] = [
  {
    day: "Monday",
    main: "Roast chicken breast with herb gravy",
    vegetarian: "Roasted vegetable & lentil lasagne",
    sides: "New potatoes, seasonal greens, and salad bar",
    dessert: "Fresh fruit pot or flapjack",
  },
  {
    day: "Tuesday",
    main: "Mild chicken & sweet potato curry with basmati rice",
    vegetarian: "Chickpea & spinach curry with naan bread",
    sides: "Steamed broccoli, sweetcorn, and salad bar",
    dessert: "Yoghurt & berry compote",
  },
  {
    day: "Wednesday",
    main: "Traditional roast beef or poultry with Yorkshire pudding",
    vegetarian: "Quorn roast with sage & onion stuffing",
    sides: "Roast potatoes, carrots, peas, and gravy",
    dessert: "Apple crumble with custard",
  },
  {
    day: "Thursday",
    main: "Beef bolognese with wholewheat penne",
    vegetarian: "Tomato, basil & mozzarella pasta bake",
    sides: "Garlic bread, green beans, and salad bar",
    dessert: "Fresh seasonal fruit or sponge",
  },
  {
    day: "Friday",
    main: "Oven-baked battered fish with chips",
    vegetarian: "Crispy vegetable burger with chips",
    sides: "Garden peas, baked beans, and salad bar",
    dessert: "Oat cookie or fresh fruit",
  },
];

export function CanteenMenuClient() {
  const [selectedDay, setSelectedDay] = useState(SAMPLE_WEEKLY_MENU[0].day);
  const current =
    SAMPLE_WEEKLY_MENU.find((d) => d.day === selectedDay) ?? SAMPLE_WEEKLY_MENU[0];

  return (
    <div className="border border-hairline bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold tracking-wider text-crimson uppercase">
            Independently Run Dining Room · Editable Sample Rota
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">
            Weekly Canteen Menu Guide
          </h3>
        </div>
        <a
          href={SCHOOL_INFO.portals.arbor}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-navy px-4 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
        >
          <span>Top up Arbor Pay</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div
        role="tablist"
        aria-label="Select weekday canteen menu"
        className="mt-5 flex flex-wrap gap-2"
      >
        {SAMPLE_WEEKLY_MENU.map((item) => {
          const active = item.day === selectedDay;
          return (
            <button
              key={item.day}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDay(item.day)}
              className={`min-h-[44px] px-4 text-sm font-semibold transition-colors ${
                active
                  ? "bg-navy text-white"
                  : "border border-hairline bg-parchment text-navy hover:border-navy"
              }`}
            >
              {item.day}
            </button>
          );
        })}
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-2">
        <div className="border border-hairline bg-parchment p-4">
          <dt className="text-xs font-bold tracking-wider text-navy uppercase">Hot Main</dt>
          <dd className="mt-1 font-serif text-lg text-navy">{current.main}</dd>
        </div>
        <div className="border border-hairline bg-parchment p-4">
          <dt className="text-xs font-bold tracking-wider text-emerald-crest uppercase">
            Vegetarian Option
          </dt>
          <dd className="mt-1 font-serif text-lg text-navy">{current.vegetarian}</dd>
        </div>
        <div className="border border-hairline bg-parchment p-4">
          <dt className="text-xs font-bold tracking-wider text-ink-muted uppercase">
            Sides &amp; Salad Bar
          </dt>
          <dd className="mt-1 text-sm text-ink">{current.sides}</dd>
        </div>
        <div className="border border-hairline bg-parchment p-4">
          <dt className="text-xs font-bold tracking-wider text-ink-muted uppercase">Dessert</dt>
          <dd className="mt-1 text-sm text-ink">{current.dessert}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        Editable sample weekly rotation pending the current term&apos;s published canteen sheet.
        Jacket potatoes, fresh sandwiches, and halal or allergen-safe meals are prepared on request.
        Please notify reception of any student food allergies.
      </p>
    </div>
  );
}
