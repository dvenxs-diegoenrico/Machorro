/**
 * Press mentions. Each quote is copied word for word from the source and keeps its language.
 * `confirmed: false` marks a quote Diego and Dani still have to approve; only confirmed ones should ship.
 */
export type PressQuote = { quote: string; source: string; url: string; date: string; confirmed: boolean };

export const press: PressQuote[] = [
  {
    quote: "Destaca entre escenarios y estudios internacionales.",
    source: "Rock a Chorao",
    url: "https://www.rockachorao.com/daniel-chorro-machorro-el-musico-mexicano-con-mas-de-60-creditos-discograficos-que-destaca-entre-escenarios-y-estudios-internacionales/",
    date: "2026-12-14",
    confirmed: false,
  },
  {
    quote: "Commanded the stage like a pro.",
    source: "antiMusic",
    url: "https://www.antimusic.com/reviews/24/lollapalooza-2024-day-two-report/",
    date: "2024-08",
    confirmed: false,
  },
];
