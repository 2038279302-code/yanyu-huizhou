export type Plan = "A" | "B";
export type DataStatus =
  | "已确认"
  | "暂定安排"
  | "参考价格"
  | "待预约"
  | "待核实"
  | "备选方案";
export interface Source {
  id: string;
  title: string;
  url: string;
  document: "itinerary" | "food";
  asOf: string;
}
export interface Trip {
  title: string;
  subtitle: string;
  start: string;
  end: string;
  people: number;
  asOf: string;
}
export interface ItineraryItem {
  id: string;
  day: number;
  time: string;
  description: string;
  placeId: string;
  restaurantIds: string[];
  status: DataStatus;
}
export interface DayPlan {
  day: number;
  title: string;
  places: string;
  plan?: Plan;
  items: ItineraryItem[];
}
export interface Attraction {
  id: string;
  name: string;
  query: string;
  description: string;
  x: number;
  y: number;
}
export interface Village {
  id: string;
  title: string;
  tags: string[];
  fields: Record<string, string>;
  details: string;
}
export interface Restaurant {
  id: string;
  name: string;
  day: number;
  meal: string;
  village: string;
  kind: string;
  badge: string;
  description: string;
  note: string;
  phone: string | null;
  plan: Plan | null;
  time: string;
  source: string;
  asOf: string;
}
export interface Dish {
  id: string;
  name: string;
  en: string;
  description: string;
  where: string;
  sprite: number;
}
export interface Transport {
  id: string;
  mode: string;
  from: string;
  to: string;
  time: string;
  price: number | null;
  status: DataStatus;
}
export interface Accommodation {
  id: string;
  name: string;
  address: string;
  estimatedPrice: number;
  status: DataStatus;
  notes: string[];
}
export interface BudgetItem {
  id: string;
  name: string;
  amount: number | null;
  actual?: number | null;
  note?: string;
}
export interface ChecklistItem {
  id: string;
  label: string;
  group: string;
  when?: string;
  note?: string;
  done?: boolean;
}
export interface AlternativePlan {
  plan: Plan;
  depart: string;
  arrive: string;
  railPrice: number;
  extraExpense: number | null;
}
export interface Photo {
  id: string;
  name: string;
  caption: string;
  blob: Blob;
}
export interface JournalEntry {
  id: string;
  day: number;
  plan: Plan;
  nickname: string;
  place: string;
  favoriteView: string;
  food: string;
  fun: string;
  quote: string;
  body: string;
  node: string;
  nodeLabel: string;
  photos: Photo[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}
