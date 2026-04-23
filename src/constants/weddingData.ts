import type { ScheduleItem } from "../types";

export const WEDDING_DATE = "15. srpna 2026";
export const COUPLE_NAMES = "Jožka a Áďa";
export const VENUE_NAME = "Kulturni dum";
export const VENUE_ADDRESS = "Sivice";

export const SCHEDULE: ScheduleItem[] = [
  { time: "13:00", event: "Obřad", icon: "heart" },
  { time: "15:00", event: "Hostina", icon: "calendar" },
  { time: "19:00", event: "Párty", icon: "camera" },
];

export const STORY_TEXT = {
  intro:
    "Všechno to začalo před pár lety... a teď jsme tady. Jsme nadšení, že s vámi můžeme oslavit tento velký den!",
  conclusion:
    'Naše společná cesta nás dovedla k tomuto okamžiku a nemůžeme se dočkat, až si v kruhu rodiny a přátel řekneme své "ano".',
};
