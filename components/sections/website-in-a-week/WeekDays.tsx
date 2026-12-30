import { type RouteMap, SixMonths } from "@/components/sections/search-ascent/SixMonths";
import { websiteInAWeek } from "@/content/website-in-a-week";

/**
 * Traced off /website-in-a-week/week-route.webp in a 2100 x 900 box: a new
 * picture needs new numbers. One camp per day.
 */
const MAP: RouteMap = {
  route: [
    [720, 899], [800, 876], [900, 842], [1010, 808], [1130, 774], [1250, 736], [1350, 700], [1450, 662], [1550, 616], [1640, 572],
    [1702, 530], [1722, 488], [1692, 450], [1625, 418], [1545, 388], [1478, 352], [1455, 312], [1482, 268], [1520, 226], [1568, 184],
  ],
  camps: [
    { x: 42.86, y: 93.56, reached: 0.117 },
    { x: 59.52, y: 81.78, reached: 0.345 },
    { x: 73.81, y: 68.44, reached: 0.546 },
    { x: 82.0, y: 54.22, reached: 0.685 },
    { x: 70.38, y: 39.11, reached: 0.863 },
    { x: 74.67, y: 20.44, reached: 1 },
  ],
  sky: "week-route-sky",
  centre: 0.624,
};

/** The week, one day at a time, on The Search Ascent's climb with a hill of its own. */
export function WeekDays() {
  return <SixMonths data={websiteInAWeek.days} map={MAP} />;
}
