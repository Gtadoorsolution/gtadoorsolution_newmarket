export interface PriceRow {
  service: string;
  range: string;
  note: string;
}

// NOTE: these are typical market ranges shown for transparency. Confirm the
// business's real numbers before launch. Every job is quoted upfront anyway.
export const pricing: PriceRow[] = [
  {
    service: "Home or car lockout",
    range: "$90–$150",
    note: "Damage-free entry for most homes and vehicles. Confirmed before we head out.",
  },
  {
    service: "Lock rekeying",
    range: "from $20–$30 / cylinder",
    note: "Plus a service call. Keying several doors alike lowers the per-lock cost.",
  },
  {
    service: "Lock installation",
    range: "from $80 + hardware",
    note: "Final price depends on the lock and grade you choose.",
  },
  {
    service: "Deadbolt installation",
    range: "from $90 + hardware",
    note: "Includes reinforced strike plate. Keypad/smart deadbolts cost more.",
  },
  {
    service: "Car key / fob replacement",
    range: "varies by vehicle",
    note: "Transponder and push-to-start keys cost more than basic keys. Quoted on the make/model.",
  },
  {
    service: "Commercial & access control",
    range: "free written quote",
    note: "Master key systems, high-security locks and access control assessed on site.",
  },
];
