/**
 * Hyderabad Hub Dynamic State & Distance Shipping Calculator
 * Hub Location: Hyderabad, Telangana (PIN: 500001)
 */

export interface ShippingCalculationParams {
  state: string;
  pincode?: string;
  subtotal: number;
  weightKg?: number; // Default 0.5kg
  speed?: "standard" | "express" | "same_day";
  isCampusDelivery?: boolean;
}

export interface ShippingRateResult {
  zoneName: string;
  distanceTier: string;
  baseFee: number;
  weightFee: number;
  speedFee: number;
  finalShippingFee: number;
  isFreeShipping: boolean;
  freeShippingThreshold: number;
  estimatedDays: string;
  carrier: string;
}

// State Zone Matrix Relative to Hyderabad (Origin Hub)
export const HYDERABAD_STATE_ZONES: Record<
  string,
  {
    zone: 0 | 1 | 2 | 3 | 4 | 5;
    zoneName: string;
    distanceTier: string;
    baseFee: number; // Base rate for up to 1 kg
    perExtraKgFee: number;
    freeShippingThreshold: number;
    standardDays: string;
    expressDays: string;
  }
> = {
  // Zone 0: Local Hyderabad Metro & Campus Region
  hyderabad: {
    zone: 0,
    zoneName: "Hyderabad Metro & Local Campus",
    distanceTier: "0 - 50 km",
    baseFee: 30,
    perExtraKgFee: 15,
    freeShippingThreshold: 399,
    standardDays: "Same Day (10-30m / 4h)",
    expressDays: "Ultra-Fast Campus Runner (15m)",
  },

  // Zone 1: Telangana & Andhra Pradesh (Intra-State & Sister State)
  telangana: {
    zone: 1,
    zoneName: "Telangana State (Intra-State)",
    distanceTier: "50 - 300 km",
    baseFee: 40,
    perExtraKgFee: 20,
    freeShippingThreshold: 499,
    standardDays: "1 Day",
    expressDays: "Same Day / Overnight",
  },
  "andhra pradesh": {
    zone: 1,
    zoneName: "Andhra Pradesh (Neighboring State)",
    distanceTier: "200 - 600 km",
    baseFee: 45,
    perExtraKgFee: 25,
    freeShippingThreshold: 599,
    standardDays: "1 - 2 Days",
    expressDays: "Next Day Air/Express",
  },

  // Zone 2: South & Immediate Bordering States
  karnataka: {
    zone: 2,
    zoneName: "South India - Zone A",
    distanceTier: "500 - 800 km",
    baseFee: 60,
    perExtraKgFee: 30,
    freeShippingThreshold: 799,
    standardDays: "2 - 3 Days",
    expressDays: "1 - 2 Days",
  },
  maharashtra: {
    zone: 2,
    zoneName: "West India Border State",
    distanceTier: "500 - 900 km",
    baseFee: 60,
    perExtraKgFee: 30,
    freeShippingThreshold: 799,
    standardDays: "2 - 3 Days",
    expressDays: "1 - 2 Days",
  },
  "tamil nadu": {
    zone: 2,
    zoneName: "South India - Zone B",
    distanceTier: "600 - 900 km",
    baseFee: 65,
    perExtraKgFee: 35,
    freeShippingThreshold: 799,
    standardDays: "2 - 3 Days",
    expressDays: "1 - 2 Days",
  },
  chhattisgarh: {
    zone: 2,
    zoneName: "Central East Border State",
    distanceTier: "500 - 800 km",
    baseFee: 65,
    perExtraKgFee: 35,
    freeShippingThreshold: 799,
    standardDays: "2 - 3 Days",
    expressDays: "1 - 2 Days",
  },
  odisha: {
    zone: 2,
    zoneName: "East Coast Border State",
    distanceTier: "700 - 1000 km",
    baseFee: 70,
    perExtraKgFee: 35,
    freeShippingThreshold: 899,
    standardDays: "2 - 4 Days",
    expressDays: "1 - 2 Days",
  },

  // Zone 3: Central, Western & Coastal States
  goa: {
    zone: 3,
    zoneName: "West Coast Zone",
    distanceTier: "650 - 850 km",
    baseFee: 75,
    perExtraKgFee: 40,
    freeShippingThreshold: 899,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },
  "madhya pradesh": {
    zone: 3,
    zoneName: "Central India Zone",
    distanceTier: "700 - 1100 km",
    baseFee: 75,
    perExtraKgFee: 40,
    freeShippingThreshold: 899,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },
  gujarat: {
    zone: 3,
    zoneName: "Western India Zone",
    distanceTier: "1000 - 1400 km",
    baseFee: 80,
    perExtraKgFee: 40,
    freeShippingThreshold: 999,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },
  kerala: {
    zone: 3,
    zoneName: "Deep South Coast",
    distanceTier: "900 - 1300 km",
    baseFee: 80,
    perExtraKgFee: 40,
    freeShippingThreshold: 999,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },
  "west bengal": {
    zone: 3,
    zoneName: "Eastern India Metro Zone",
    distanceTier: "1200 - 1500 km",
    baseFee: 85,
    perExtraKgFee: 45,
    freeShippingThreshold: 999,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },
  bihar: {
    zone: 3,
    zoneName: "Eastern Inland Zone",
    distanceTier: "1200 - 1600 km",
    baseFee: 85,
    perExtraKgFee: 45,
    freeShippingThreshold: 999,
    standardDays: "3 - 5 Days",
    expressDays: "2 Days",
  },
  jharkhand: {
    zone: 3,
    zoneName: "Eastern Central Zone",
    distanceTier: "1000 - 1400 km",
    baseFee: 80,
    perExtraKgFee: 40,
    freeShippingThreshold: 999,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },

  // Zone 4: North India, Capital Region & Rajasthan
  delhi: {
    zone: 4,
    zoneName: "NCR Capital Region",
    distanceTier: "1500 - 1600 km",
    baseFee: 90,
    perExtraKgFee: 45,
    freeShippingThreshold: 1199,
    standardDays: "3 - 4 Days",
    expressDays: "1 - 2 Days Air Priority",
  },
  haryana: {
    zone: 4,
    zoneName: "North India Industrial Belt",
    distanceTier: "1500 - 1700 km",
    baseFee: 90,
    perExtraKgFee: 45,
    freeShippingThreshold: 1199,
    standardDays: "3 - 4 Days",
    expressDays: "2 Days",
  },
  punjab: {
    zone: 4,
    zoneName: "North India Zone A",
    distanceTier: "1700 - 1900 km",
    baseFee: 95,
    perExtraKgFee: 50,
    freeShippingThreshold: 1299,
    standardDays: "4 - 5 Days",
    expressDays: "2 Days",
  },
  rajasthan: {
    zone: 4,
    zoneName: "North-West Zone",
    distanceTier: "1200 - 1800 km",
    baseFee: 95,
    perExtraKgFee: 50,
    freeShippingThreshold: 1299,
    standardDays: "4 - 5 Days",
    expressDays: "2 Days",
  },
  "uttar pradesh": {
    zone: 4,
    zoneName: "North India Zone B",
    distanceTier: "1300 - 1800 km",
    baseFee: 90,
    perExtraKgFee: 45,
    freeShippingThreshold: 1199,
    standardDays: "3 - 5 Days",
    expressDays: "2 Days",
  },
  uttarakhand: {
    zone: 4,
    zoneName: "North Hill State Zone",
    distanceTier: "1700 - 2000 km",
    baseFee: 100,
    perExtraKgFee: 50,
    freeShippingThreshold: 1299,
    standardDays: "4 - 5 Days",
    expressDays: "2 - 3 Days",
  },
  "himachal pradesh": {
    zone: 4,
    zoneName: "North Mountain Zone",
    distanceTier: "1800 - 2200 km",
    baseFee: 105,
    perExtraKgFee: 55,
    freeShippingThreshold: 1399,
    standardDays: "4 - 6 Days",
    expressDays: "3 Days",
  },

  // Zone 5: Remote, North-East & Island Territories
  assam: {
    zone: 5,
    zoneName: "North-East Hub",
    distanceTier: "2000 - 2400 km",
    baseFee: 120,
    perExtraKgFee: 60,
    freeShippingThreshold: 1499,
    standardDays: "5 - 7 Days",
    expressDays: "2 - 3 Days Air",
  },
  "jammu and kashmir": {
    zone: 5,
    zoneName: "Far North Hill Region",
    distanceTier: "2200 - 2600 km",
    baseFee: 130,
    perExtraKgFee: 65,
    freeShippingThreshold: 1599,
    standardDays: "5 - 7 Days",
    expressDays: "3 Days",
  },
  ladakh: {
    zone: 5,
    zoneName: "Extreme Altitude Region",
    distanceTier: "2600+ km",
    baseFee: 160,
    perExtraKgFee: 80,
    freeShippingThreshold: 1999,
    standardDays: "6 - 9 Days",
    expressDays: "4 Days Air",
  },
  sikkim: {
    zone: 5,
    zoneName: "Himalayan Region",
    distanceTier: "2100 - 2400 km",
    baseFee: 130,
    perExtraKgFee: 65,
    freeShippingThreshold: 1599,
    standardDays: "5 - 7 Days",
    expressDays: "3 Days",
  },
  "arunachal pradesh": {
    zone: 5,
    zoneName: "Far North-East Zone",
    distanceTier: "2400+ km",
    baseFee: 140,
    perExtraKgFee: 70,
    freeShippingThreshold: 1699,
    standardDays: "6 - 8 Days",
    expressDays: "3 - 4 Days",
  },
  meghalaya: {
    zone: 5,
    zoneName: "North-East Hill Zone",
    distanceTier: "2200 - 2500 km",
    baseFee: 130,
    perExtraKgFee: 65,
    freeShippingThreshold: 1599,
    standardDays: "5 - 7 Days",
    expressDays: "3 Days",
  },
  nagaland: {
    zone: 5,
    zoneName: "North-East Border Zone",
    distanceTier: "2400+ km",
    baseFee: 140,
    perExtraKgFee: 70,
    freeShippingThreshold: 1699,
    standardDays: "6 - 8 Days",
    expressDays: "3 - 4 Days",
  },
  manipur: {
    zone: 5,
    zoneName: "North-East Border Zone",
    distanceTier: "2400+ km",
    baseFee: 140,
    perExtraKgFee: 70,
    freeShippingThreshold: 1699,
    standardDays: "6 - 8 Days",
    expressDays: "3 - 4 Days",
  },
  mizoram: {
    zone: 5,
    zoneName: "North-East Border Zone",
    distanceTier: "2400+ km",
    baseFee: 140,
    perExtraKgFee: 70,
    freeShippingThreshold: 1699,
    standardDays: "6 - 8 Days",
    expressDays: "3 - 4 Days",
  },
  tripura: {
    zone: 5,
    zoneName: "North-East Border Zone",
    distanceTier: "2300+ km",
    baseFee: 135,
    perExtraKgFee: 65,
    freeShippingThreshold: 1599,
    standardDays: "5 - 7 Days",
    expressDays: "3 Days",
  },
  "andaman and nicobar islands": {
    zone: 5,
    zoneName: "Island Territory (Air Cargo)",
    distanceTier: "1600 km Air / Sea",
    baseFee: 180,
    perExtraKgFee: 90,
    freeShippingThreshold: 2499,
    standardDays: "7 - 10 Days",
    expressDays: "3 - 4 Days Air",
  },
  lakshadweep: {
    zone: 5,
    zoneName: "Island Territory (Air Cargo)",
    distanceTier: "1200 km Air / Sea",
    baseFee: 180,
    perExtraKgFee: 90,
    freeShippingThreshold: 2499,
    standardDays: "7 - 10 Days",
    expressDays: "3 - 4 Days Air",
  },
};

/**
 * Main Shipping Calculation Algorithm from Hyderabad Hub
 */
export function calculateHyderabadShipping(params: ShippingCalculationParams): ShippingRateResult {
  const {
    state,
    pincode,
    subtotal,
    weightKg = 0.5,
    speed = "standard",
    isCampusDelivery = false,
  } = params;

  const normalizedState = state.toLowerCase().trim();

  // Check if delivery is local Hyderabad campus (pincodes starting with 500xxx)
  const isHydPincode = pincode && pincode.startsWith("500");

  let zoneInfo = HYDERABAD_STATE_ZONES[normalizedState];

  if (isHydPincode || isCampusDelivery || normalizedState === "hyderabad") {
    zoneInfo = HYDERABAD_STATE_ZONES["hyderabad"];
  } else if (!zoneInfo) {
    // Default fallback to Zone 3 (Central/National average) if state unrecognized
    zoneInfo = HYDERABAD_STATE_ZONES["madhya pradesh"];
  }

  // 1. Base Fee
  const baseFee = zoneInfo.baseFee;

  // 2. Weight Fee (For package weight above 1 kg)
  let weightFee = 0;
  if (weightKg > 1) {
    const extraKg = Math.ceil(weightKg - 1);
    weightFee = extraKg * zoneInfo.perExtraKgFee;
  }

  // 3. Speed Surcharge
  let speedFee = 0;
  if (speed === "express") {
    speedFee = Math.round(baseFee * 0.6); // 60% priority air surcharge
  } else if (speed === "same_day") {
    speedFee = 99; // Flat ₹99 express runner fee for local same day
  }

  // 4. Free Shipping Threshold Check
  const isFreeShipping = subtotal >= zoneInfo.freeShippingThreshold && speed !== "same_day";

  const finalShippingFee = isFreeShipping ? 0 : baseFee + weightFee + speedFee;

  // Determine Carrier
  let carrier = "BlueDart Air / Delhivery Express";
  if (zoneInfo.zone === 0) {
    carrier = "Partsly Campus Runner / Local Express";
  } else if (zoneInfo.zone === 1) {
    carrier = "DTDC Express / Professional Courier";
  }

  return {
    zoneName: zoneInfo.zoneName,
    distanceTier: zoneInfo.distanceTier,
    baseFee,
    weightFee,
    speedFee,
    finalShippingFee,
    isFreeShipping,
    freeShippingThreshold: zoneInfo.freeShippingThreshold,
    estimatedDays: speed === "express" ? zoneInfo.expressDays : zoneInfo.standardDays,
    carrier,
  };
}
