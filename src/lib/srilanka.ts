/**
 * Sri Lanka delivery configuration.
 * Covers all 9 provinces and 25 districts with delivery fees in LKR
 * (minor units / cents). COD eligibility flags mirror real-world
 * Daraz/Kapruka islandwide policies.
 */

export type Province = {
  name: string;
  districts: District[];
};

export type District = {
  name: string;
  /** Delivery fee in LKR (minor units, e.g. 350 LKR = 35000) */
  fee: number;
  /** Estimated delivery in business days */
  estimatedDays: [number, number];
  codEligible: boolean;
};

export const SRI_LANKA: Province[] = [
  {
    name: "Western",
    districts: [
      { name: "Colombo", fee: 35000, estimatedDays: [1, 2], codEligible: true },
      { name: "Gampaha", fee: 35000, estimatedDays: [1, 2], codEligible: true },
      { name: "Kalutara", fee: 40000, estimatedDays: [1, 3], codEligible: true },
    ],
  },
  {
    name: "Central",
    districts: [
      { name: "Kandy", fee: 45000, estimatedDays: [2, 3], codEligible: true },
      { name: "Matale", fee: 50000, estimatedDays: [2, 4], codEligible: true },
      { name: "Nuwara Eliya", fee: 55000, estimatedDays: [3, 5], codEligible: true },
    ],
  },
  {
    name: "Southern",
    districts: [
      { name: "Galle", fee: 50000, estimatedDays: [2, 4], codEligible: true },
      { name: "Matara", fee: 55000, estimatedDays: [2, 4], codEligible: true },
      { name: "Hambantota", fee: 60000, estimatedDays: [3, 5], codEligible: true },
    ],
  },
  {
    name: "Northern",
    districts: [
      { name: "Jaffna", fee: 70000, estimatedDays: [4, 6], codEligible: true },
      { name: "Kilinochchi", fee: 70000, estimatedDays: [4, 6], codEligible: false },
      { name: "Mannar", fee: 70000, estimatedDays: [4, 6], codEligible: false },
      { name: "Vavuniya", fee: 65000, estimatedDays: [3, 5], codEligible: true },
      { name: "Mullaitivu", fee: 75000, estimatedDays: [4, 7], codEligible: false },
    ],
  },
  {
    name: "Eastern",
    districts: [
      { name: "Trincomalee", fee: 65000, estimatedDays: [3, 5], codEligible: true },
      { name: "Batticaloa", fee: 65000, estimatedDays: [3, 5], codEligible: true },
      { name: "Ampara", fee: 70000, estimatedDays: [4, 6], codEligible: true },
    ],
  },
  {
    name: "North Western",
    districts: [
      { name: "Kurunegala", fee: 45000, estimatedDays: [2, 3], codEligible: true },
      { name: "Puttalam", fee: 50000, estimatedDays: [2, 4], codEligible: true },
    ],
  },
  {
    name: "North Central",
    districts: [
      { name: "Anuradhapura", fee: 55000, estimatedDays: [2, 4], codEligible: true },
      { name: "Polonnaruwa", fee: 60000, estimatedDays: [3, 5], codEligible: true },
    ],
  },
  {
    name: "Uva",
    districts: [
      { name: "Badulla", fee: 60000, estimatedDays: [3, 5], codEligible: true },
      { name: "Monaragala", fee: 65000, estimatedDays: [3, 5], codEligible: true },
    ],
  },
  {
    name: "Sabaragamuwa",
    districts: [
      { name: "Ratnapura", fee: 50000, estimatedDays: [2, 4], codEligible: true },
      { name: "Kegalle", fee: 45000, estimatedDays: [2, 3], codEligible: true },
    ],
  },
];

export const PROVINCES = SRI_LANKA.map((p) => p.name);

export function getDistrictsByProvince(province: string): District[] {
  return SRI_LANKA.find((p) => p.name === province)?.districts ?? [];
}

export function findDistrict(province: string, districtName: string): District | null {
  return getDistrictsByProvince(province).find((d) => d.name === districtName) ?? null;
}

export function calculateShipping(province: string, district: string, subtotal: number): number {
  const d = findDistrict(province, district);
  if (!d) return 50000;
  // free shipping over LKR 25,000
  if (subtotal >= 2_500_000) return 0;
  return d.fee;
}

export function isCODEligible(province: string, district: string, subtotal: number): boolean {
  const d = findDistrict(province, district);
  if (!d) return false;
  // COD only for orders under LKR 50,000 in eligible districts (Daraz-style policy)
  return d.codEligible && subtotal <= 5_000_000;
}

export function estimatedDelivery(province: string, district: string): string {
  const d = findDistrict(province, district);
  if (!d) return "3-5 business days";
  const [min, max] = d.estimatedDays;
  return `${min}-${max} business days`;
}
