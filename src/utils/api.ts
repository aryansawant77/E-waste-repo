// src/utils/api.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Unified API module for frontend:
 * - Exports default Axios instance -> `import API from "../../utils/api"`
 * - Exports `apiService` with high-level methods (auth, orders, appointments, payments, upload, local calculation etc.)
 *
 * Behavior:
 * - By default tries to call backend endpoints (baseURL from VITE_API_BASE)
 * - If backend call fails or if you call local-only methods, it falls back to the local storage implementation
 *
 * Keep this file in `src/utils/api.ts`
 */

import axios, { AxiosInstance } from "axios";

/* ============================================
   Axios instance (default export)
   ============================================ */
const API_BASE =
  import.meta.env.VITE_API_BASE?.trim() || "http://localhost:5000/api";

const API: AxiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // 👈 allow sending cookies/credentials
});

// Optional: Add a response interceptor to catch errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default API;


/* ============================================
   Types & Interfaces (same as your local file)
   ============================================ */

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ProductSubmission {
  id: string;
  category: string;
  answers: Record<string, any>;
  images: string[];
  predictedPrice: number;
  timestamp: string;
  status: "pending" | "approved" | "rejected" | "completed";
  finalPrice?: number;
  notes?: string;
  updatedAt?: string;
}

/* Local storage keys used in fallback/local mode */
const STORAGE_KEYS = {
  SUBMISSIONS: "ecorecycle_submissions",
  USER_DATA: "ecorecycle_user_data",
  ORDERS: "ecorecycle_orders",
  APPOINTMENTS: "ecorecycle_appointments",
  PAYMENTS: "ecorecycle_payments",
};

/* ============================================
   Local Price Calculation & Questionnaires
   (kept intact from your previous file)
   ============================================ */

// (For brevity in comments: this section retains the full original logic
//  for price calculation and questionnaire aggregation you provided.)

// ---------------------- Questionnaire imports ----------------------
// If you have separate questionnaire files in the frontend, import them here.
// If they don't exist, the code still works because we guard lookups.
let questionnaireConfigs: Record<string, any> = {};
let pricingRules: Record<string, any> = {};
let extendedQuestionnaireConfigs: Record<string, any> = {};
let extendedPricingRules: Record<string, any> = {};

// Try to import those modules if they exist (avoid runtime error)
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const q = require("./questionnaires");
  questionnaireConfigs = q.questionnaireConfigs || questionnaireConfigs;
  pricingRules = q.pricingRules || pricingRules;
} catch (err) {
  // module may not exist on frontend — that's fine
}

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const q2 = require("./questionnaires-extended");
  extendedQuestionnaireConfigs = q2.extendedQuestionnaireConfigs || extendedQuestionnaireConfigs;
  extendedPricingRules = q2.extendedPricingRules || extendedPricingRules;
} catch (err) {
  // optional
}

const allQuestionnaireConfigs = {
  ...questionnaireConfigs,
  ...extendedQuestionnaireConfigs,
};

const allPricingRules = {
  ...pricingRules,
  ...extendedPricingRules,
};

function getQuestionnaireByCategory(category: string) {
  return allQuestionnaireConfigs[category] || null;
}

export function isCategoryValid(category: string): boolean {
  return category in allQuestionnaireConfigs;
}

/* ================= Price calculation and helpers ================= */

// Age depreciation model
function getAgeDepreciation(age: number): number {
  if (age === 0) return 0;
  if (age === 1) return 10;
  if (age === 2) return 20;
  if (age >= 3 && age <= 4) return 30;
  if (age >= 5 && age <= 6) return 45;
  if (age >= 7 && age <= 8) return 60;
  if (age >= 9 && age <= 10) return 75;
  return 90;
}

function isItemNonFunctional(answers: Record<string, any>): boolean {
  const workingCondition = answers.workingCondition || answers.condition;
  return (
    workingCondition === "no" ||
    workingCondition === "not-working" ||
    workingCondition === "non-functional"
  );
}

function getSalvageValueFactor(category: string): number {
  const salvageFactors: Record<string, number> = {
    "air-conditioner": 0.2,
    "computer-accessories": 0.15,
    fan: 0.1,
    geyser: 0.15,
    heater: 0.1,
    "kitchen-appliances": 0.15,
    "mobile-tablet": 0.15,
    refrigerator: 0.25,
    tv: 0.1,
    "washing-machine": 0.2,
  };
  return salvageFactors[category] || 0.15;
}

function getBasePriceForCategory(category: string, answers: Record<string, any>): number {
  // Default base price table (copied from your original)
  const basePrices: Record<string, any> = {
    "air-conditioner": {
      base: 8000,
      multipliers: {
        type: { split: 1.0, window: 0.8, inverter: 1.2, portable: 0.7 },
        capacity: { "0.8": 0.7, "1": 0.8, "1.5": 1.0, "2": 1.3, "2.5": 1.5, "3": 1.7 },
        brand: { daikin: 1.3, lg: 1.2, samsung: 1.2, voltas: 1.0, hitachi: 1.1, carrier: 1.1 },
      },
    },
    "computer-accessories": {
      base: 15000,
      multipliers: {
        deviceType: { laptop: 1.0, desktop: 0.8, monitor: 0.4, printer: 0.3, accessories: 0.2 },
        brand: { apple: 1.8, dell: 1.2, hp: 1.1, lenovo: 1.1, asus: 1.0 },
        ram: { "2gb": 0.6, "4gb": 0.8, "8gb": 1.0, "16gb": 1.3, "32gb": 1.6 },
        storage: { "128gb": 0.8, "256gb": 1.0, "512gb": 1.2, "1tb": 1.4 },
      },
    },
    fan: {
      base: 1500,
      multipliers: {
        type: { "ceiling-fan": 1.0, "table-fan": 0.7, "pedestal-fan": 0.8, "wall-fan": 0.6, "exhaust-fan": 0.5 },
        brand: { bajaj: 1.0, crompton: 1.1, orient: 1.0, havells: 1.1, usha: 0.9 },
      },
    },
    geyser: {
      base: 4000,
      multipliers: {
        type: { instant: 0.8, storage: 1.0, gas: 0.9, solar: 1.3 },
        capacity: { "1-5": 0.7, "6-15": 1.0, "16-25": 1.3, "26+": 1.5 },
        brand: { bajaj: 1.0, "ao-smith": 1.3, crompton: 1.0, havells: 1.1, racold: 1.2 },
      },
    },
    heater: {
      base: 2500,
      multipliers: {
        type: { "room-heater": 1.0, "oil-filled": 1.2, "fan-heater": 0.9, halogen: 0.8, infrared: 0.8 },
        powerRating: { "500-1000": 0.8, "1001-2000": 1.0, "2001+": 1.2 },
      },
    },
    "kitchen-appliances": {
      base: 3500,
      multipliers: {
        applianceType: { microwave: 1.2, "mixer-grinder": 1.0, toaster: 0.6, induction: 1.1, juicer: 0.8, "coffee-maker": 0.9 },
        brand: { lg: 1.2, samsung: 1.2, philips: 1.1, prestige: 1.0, "morphy-richards": 1.0 },
      },
    },
    "mobile-tablet": {
      base: 5000,
      multipliers: {
        brand: { apple: 2.0, samsung: 1.3, oneplus: 1.2, xiaomi: 1.0, realme: 0.9 },
        storage: { "32gb": 0.7, "64gb": 0.8, "128gb": 1.0, "256gb": 1.3, "512gb": 1.6, "1tb": 2.0 },
        ram: { "2gb": 0.6, "4gb": 0.8, "6gb": 1.0, "8gb": 1.2, "12gb": 1.4 },
      },
    },
    refrigerator: {
      base: 12000,
      multipliers: {
        type: { "single-door": 0.7, "double-door": 1.0, "triple-door": 1.3, "side-by-side": 1.4, mini: 0.4 },
        capacity: { "50-150": 0.7, "151-300": 1.0, "301-500": 1.3, "500+": 1.5 },
        brand: { lg: 1.2, samsung: 1.2, whirlpool: 1.1, godrej: 1.0, haier: 0.9 },
      },
    },
    tv: {
      base: 10000,
      multipliers: {
        type: { oled: 2.0, qled: 1.6, "smart-tv": 1.3, led: 1.0, lcd: 0.8, plasma: 0.6, crt: 0.2 },
        screenSize: { "24": 0.6, "32": 0.8, "40": 1.0, "43": 1.1, "50": 1.3, "55": 1.5, "65+": 2.0 },
        brand: { samsung: 1.3, lg: 1.3, sony: 1.4, mi: 1.0, tcl: 0.9 },
      },
    },
    "washing-machine": {
      base: 8000,
      multipliers: {
        type: { "fully-automatic-front-load": 1.3, "fully-automatic-top-load": 1.0, "semi-automatic": 0.7 },
        capacity: { "5kg": 0.7, "6kg": 0.8, "7kg": 1.0, "8kg": 1.2, "9kg": 1.4, "10kg+": 1.6 },
        brand: { lg: 1.2, samsung: 1.2, bosch: 1.3, ifb: 1.2, whirlpool: 1.1 },
      },
    },
  };

  const categoryConfig = basePrices[category];
  if (!categoryConfig) return 5000;

  let price = categoryConfig.base;

  Object.entries(categoryConfig.multipliers).forEach(([key, multipliers]) => {
    const value = answers[key];
    if (value && multipliers[value]) {
      price *= multipliers[value];
    }
  });

  return Math.round(price);
}

/* ---------------- Category-specific adjustments ----------------
   We'll reuse the exact functions you had for deductions/bonuses.
   (All functions below are unchanged logically from your original.)
*/

function getCategorySpecificAdjustments(category: string, answers: Record<string, any>) {
  const deductions: Array<{ reason: string; percent: number }> = [];
  const bonuses: Array<{ reason: string; value: number }> = [];

  switch (category) {
    case "air-conditioner":
      return getAirConditionerAdjustments(answers, deductions, bonuses);
    case "computer-accessories":
      return getComputerAdjustments(answers, deductions, bonuses);
    case "fan":
      return getFanAdjustments(answers, deductions, bonuses);
    case "geyser":
      return getGeyserAdjustments(answers, deductions, bonuses);
    case "heater":
      return getHeaterAdjustments(answers, deductions, bonuses);
    case "kitchen-appliances":
      return getKitchenAdjustments(answers, deductions, bonuses);
    case "mobile-tablet":
      return getMobileTabletAdjustments(answers, deductions, bonuses);
    case "refrigerator":
      return getRefrigeratorAdjustments(answers, deductions, bonuses);
    case "tv":
      return getTVAdjustments(answers, deductions, bonuses);
    case "washing-machine":
      return getWashingMachineAdjustments(answers, deductions, bonuses);
    default:
      return { deductions, bonuses };
  }
}

function getAirConditionerAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.workingCondition === "partially") {
    if (answers.coolingIssue === "fan-only") deductions.push({ reason: "Fan only working", percent: 50 });
    else if (answers.coolingIssue === "low-cooling") deductions.push({ reason: "Low cooling", percent: 35 });
    else deductions.push({ reason: "Partially working", percent: 50 });
  }

  if (answers.repairs === "compressor") deductions.push({ reason: "Compressor replaced", percent: 25 });
  if (answers.damages !== "none") deductions.push({ reason: "Visible damage", percent: 15 });
  if (answers.lastService && new Date().getFullYear() - new Date(answers.lastService).getFullYear() > 2) {
    deductions.push({ reason: "No recent servicing", percent: 5 });
  }
  if (answers.accessories !== "yes") deductions.push({ reason: "Missing remote/kit", percent: 7 });

  if (answers.type === "inverter") bonuses.push({ reason: "Inverter AC", value: 1000 });
  if (answers.warranty === "yes") bonuses.push({ reason: "Under warranty", value: 1500 });

  return { deductions, bonuses };
}

function getComputerAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.workingCondition === "partially-working") deductions.push({ reason: "Partially working", percent: 35 });
  if (answers.screenCondition === "broken-screen") deductions.push({ reason: "Screen damage", percent: 50 });
  if (answers.issues === "keyboard") deductions.push({ reason: "Keyboard/trackpad faulty", percent: 20 });
  if (answers.issues === "motherboard") deductions.push({ reason: "Motherboard issue", percent: 60 });
  if (answers.batteryCondition === "dead") deductions.push({ reason: "Dead battery", percent: 15 });
  if (answers.accessories !== "yes") deductions.push({ reason: "Missing accessories", percent: 10 });

  return { deductions, bonuses };
}

function getFanAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.workingCondition === "partially-working") deductions.push({ reason: "Partially working", percent: 40 });
  if (answers.issues === "blades") deductions.push({ reason: "Blade issues", percent: 25 });
  if (answers.issues === "motor") deductions.push({ reason: "Motor issues", percent: 50 });
  if (answers.damages === "rust") deductions.push({ reason: "Rust damage", percent: 15 });
  if (answers.damages === "bent-blades") deductions.push({ reason: "Bent blades", percent: 30 });

  return { deductions, bonuses };
}

function getGeyserAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.issues === "leakage") deductions.push({ reason: "Water leakage", percent: 60 });
  if (answers.issues === "heating-element") deductions.push({ reason: "Heating element issue", percent: 40 });
  if (answers.issues === "thermostat") deductions.push({ reason: "Thermostat issue", percent: 25 });
  if (answers.damages === "rust") deductions.push({ reason: "Rust damage", percent: 20 });

  return { deductions, bonuses };
}

function getHeaterAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.issues === "heating-element") deductions.push({ reason: "Heating element issue", percent: 50 });
  if (answers.issues === "thermostat") deductions.push({ reason: "Thermostat issue", percent: 30 });
  if (answers.issues === "fan-motor") deductions.push({ reason: "Fan motor issue", percent: 40 });
  if (answers.damages === "cracks") deductions.push({ reason: "Body cracks", percent: 25 });

  return { deductions, bonuses };
}

function getKitchenAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.issues === "heating-element") deductions.push({ reason: "Heating element issue", percent: 45 });
  if (answers.issues === "motor") deductions.push({ reason: "Motor issue", percent: 50 });
  if (answers.issues === "buttons") deductions.push({ reason: "Button/control issue", percent: 20 });
  if (answers.damages === "broken-body-parts") deductions.push({ reason: "Broken parts", percent: 30 });

  return { deductions, bonuses };
}

function getMobileTabletAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.screenCondition === "cracked-screen") deductions.push({ reason: "Cracked screen", percent: 60 });
  if (answers.screenCondition === "minor-scratches") deductions.push({ reason: "Screen scratches", percent: 15 });
  if (answers.batteryCondition === "dead") deductions.push({ reason: "Dead battery", percent: 25 });
  if (answers.batteryCondition === "weak") deductions.push({ reason: "Weak battery", percent: 15 });
  if (answers.accessories !== "yes") deductions.push({ reason: "Missing accessories", percent: 10 });

  if (answers.warranty === "yes") bonuses.push({ reason: "Under warranty", value: 1000 });

  return { deductions, bonuses };
}

function getRefrigeratorAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.issues === "cooling") deductions.push({ reason: "Cooling issue", percent: 50 });
  if (answers.issues === "compressor") deductions.push({ reason: "Compressor issue", percent: 60 });
  if (answers.issues === "gas-leakage") deductions.push({ reason: "Gas leakage", percent: 70 });
  if (answers.damages === "rust") deductions.push({ reason: "Rust damage", percent: 20 });

  return { deductions, bonuses };
}

function getTVAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.damages === "cracked-screen") deductions.push({ reason: "Cracked screen", percent: 80 });
  if (answers.issues === "display") deductions.push({ reason: "Display issue", percent: 60 });
  if (answers.issues === "sound") deductions.push({ reason: "Sound issue", percent: 25 });
  if (answers.issues === "ports") deductions.push({ reason: "Port issues", percent: 15 });
  if (answers.remoteAvailability === "no") deductions.push({ reason: "Missing remote", percent: 5 });

  return { deductions, bonuses };
}

function getWashingMachineAdjustments(answers: any, deductions: any[], bonuses: any[]) {
  if (answers.issues === "drum") deductions.push({ reason: "Drum issue", percent: 50 });
  if (answers.issues === "motor") deductions.push({ reason: "Motor issue", percent: 60 });
  if (answers.issues === "pump") deductions.push({ reason: "Pump issue", percent: 40 });
  if (answers.issues === "control-panel") deductions.push({ reason: "Control panel issue", percent: 30 });
  if (answers.damages === "rust") deductions.push({ reason: "Rust damage", percent: 20 });
  if (answers.accessories !== "yes") deductions.push({ reason: "Missing accessories", percent: 10 });

  return { deductions, bonuses };
}

/* ========================= Calculation wrapper exported ========================= */

export function calculatePriceLocally(
  category: string,
  answers: Record<string, any>,
  basePrice?: number
): { finalPrice: number; breakdown: PriceBreakdown } {
  const actualBasePrice = basePrice || getBasePriceForCategory(category, answers);
  const isNonFunctional = isItemNonFunctional(answers);
  const salvageValue = getSalvageValueFactor(category);

  if (isNonFunctional) {
    const finalPrice = Math.round(actualBasePrice * salvageValue);
    return {
      finalPrice,
      breakdown: {
        basePrice: actualBasePrice,
        deductions: [],
        bonuses: [],
        ageDepreciation: 0,
        isSalvage: true,
        salvageFactor: salvageValue,
        totalDeductionPercent: 0,
        totalBonusValue: 0,
      },
    };
  }

  const ageDepPercent = getAgeDepreciation(answers.age || 0);
  const { deductions, bonuses } = getCategorySpecificAdjustments(category, answers);

  const totalDeductionPercent = ageDepPercent + deductions.reduce((s, d) => s + d.percent, 0);
  const totalBonusValue = bonuses.reduce((s, b) => s + b.value, 0);

  const finalPrice = Math.round(actualBasePrice * (1 - totalDeductionPercent / 100) + totalBonusValue);

  return {
    finalPrice: Math.max(finalPrice, Math.round(actualBasePrice * 0.05)),
    breakdown: {
      basePrice: actualBasePrice,
      deductions,
      bonuses,
      ageDepreciation: ageDepPercent,
      isSalvage: false,
      salvageFactor: 0,
      totalDeductionPercent,
      totalBonusValue,
    },
  };
}

export interface PriceBreakdown {
  basePrice: number;
  deductions: Array<{ reason: string; percent: number }>;
  bonuses: Array<{ reason: string; value: number }>;
  ageDepreciation: number;
  isSalvage: boolean;
  salvageFactor: number;
  totalDeductionPercent: number;
  totalBonusValue: number;
}

/* ========================= Utilities ========================= */

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function validateAnswers(questions: any[], answers: Record<string, any>): { isValid: boolean; missingFields: string[] } {
  const missingFields: string[] = [];

  questions.forEach((question) => {
    if (question.required) {
      const value = answers[question.id];

      if (value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0)) {
        if (question.type === "number" && (value === 0 || value === "0")) {
          return;
        }
        missingFields.push(question.label);
      }
    }
  });

  return {
    isValid: missingFields.length === 0,
    missingFields,
  };
}

/* ============================================
   Remote API wrapper that falls back to local
   ============================================ */

class AppApiService {
  // ---- Authentication ----
  async register(user: { name: string; email: string; phone?: string; password: string }) {
    try {
      const res = await API.post("/auth/register", user);
      // store token if provided
      if (res.data?.token) localStorage.setItem("token", res.data.token);
      return res.data;
    } catch (err: any) {
      // fallback: simulate register locally
      const existingUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_DATA) || "[]");
      const id = Date.now().toString();
      const userObj = { id, name: user.name, email: user.email, phone: user.phone };
      existingUsers.push({ ...userObj, password: user.password });
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(existingUsers));
      // create a fake token
      const token = `local-${id}`;
      localStorage.setItem("token", token);
      return { token, user: userObj };
    }
  }

  async login(credentials: { email: string; password: string }) {
    try {
      const res = await API.post("/auth/login", credentials);
      if (res.data?.token) localStorage.setItem("token", res.data.token);
      return res.data;
    } catch (err: any) {
      // fallback local login
      const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_DATA) || "[]");
      const found = users.find((u: any) => u.email === credentials.email && u.password === credentials.password);
      if (!found) throw new Error("Invalid credentials (local)");
      const token = `local-${found.id}`;
      localStorage.setItem("token", token);
      return { token, user: found };
    }
  }

  async getProfile() {
    try {
      const res = await API.get("/users/profile");
      return res.data;
    } catch (err: any) {
      // fallback: read from local storage if token is local
      const token = localStorage.getItem("token");
      if (token?.startsWith("local-")) {
        const id = token.replace("local-", "");
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_DATA) || "[]");
        const found = users.find((u: any) => u.id === id);
        return found || null;
      }
      throw err;
    }
  }

  // ---- Orders (create/get) ----
  async createOrder(payload: {
    items: any[];
    totalPrice: number;
    paymentMethod?: string;
    notes?: string;
  }) {
    try {
      const res = await API.post("/orders", payload);
      return res.data;
    } catch (err: any) {
      // fallback: store in localStorage
      const orders: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || "[]");
      const newOrder = {
        _id: Date.now().toString(),
        items: payload.items,
        totalPrice: payload.totalPrice,
        paymentMethod: payload.paymentMethod || "cash",
        notes: payload.notes || "",
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      orders.push(newOrder);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      return newOrder;
    }
  }

  async getOrders() {
    try {
      const res = await API.get("/orders");
      return res.data;
    } catch (err: any) {
      const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || "[]");
      return orders;
    }
  }

  async getOrderById(orderId: string) {
    try {
      const res = await API.get(`/orders/${orderId}`);
      return res.data;
    } catch (err: any) {
      const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || "[]");
      return orders.find((o: any) => o._id === orderId) || null;
    }
  }

  async updateOrderStatus(orderId: string, status: string) {
    try {
      const res = await API.put(`/orders/${orderId}/status`, { status });
      return res.data;
    } catch (err: any) {
      const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || "[]");
      const idx = orders.findIndex((o: any) => o._id === orderId);
      if (idx !== -1) {
        orders[idx].status = status;
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        return orders[idx];
      }
      throw err;
    }
  }

  // ---- Appointments ----
  async createAppointment(payload: {
    orderId: string;
    pickupDate: string;
    pickupTime: string;
    address?: string;
    city?: string;
    pincode?: string;
    instructions?: string;
  }) {
    try {
      const res = await API.post("/appointments", payload);
      return res.data;
    } catch (err: any) {
      const appts: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || "[]");
      const newAppt = {
        _id: Date.now().toString(),
        orderId: payload.orderId,
        pickupDate: payload.pickupDate,
        pickupTime: payload.pickupTime,
        address: payload.address,
        city: payload.city,
        pincode: payload.pincode,
        instructions: payload.instructions,
        status: "scheduled",
        createdAt: new Date().toISOString(),
      };
      appts.push(newAppt);
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appts));
      return newAppt;
    }
  }

  async getAppointments() {
    try {
      const res = await API.get("/appointments");
      return res.data;
    } catch (err: any) {
      const appts = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || "[]");
      return appts;
    }
  }

  // ---- Payments ----
  async createPayment(payload: { orderId: string; amount: number; method: string }) {
    try {
      const res = await API.post("/payments", payload);
      return res.data;
    } catch (err: any) {
      const payments: any[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || "[]");
      const newPayment = {
        _id: Date.now().toString(),
        orderId: payload.orderId,
        amount: payload.amount,
        method: payload.method,
        status: "completed",
        createdAt: new Date().toISOString(),
      };
      payments.push(newPayment);
      localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
      return newPayment;
    }
  }

  async getPayments() {
    try {
      const res = await API.get("/payments");
      return res.data;
    } catch (err: any) {
      const payments = JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || "[]");
      return payments;
    }
  }

  // ---- Submissions (product submissions) - uses local calculation too ----
  async submitProduct(productData: {
    category: string;
    answers: Record<string, any>;
    images?: string[];
  }) {
    try {
      const res = await API.post("/submissions", productData);
      return res.data;
    } catch (err: any) {
      // local calculation fallback (same as earlier local service)
      const { finalPrice } = calculatePriceLocally(productData.category, productData.answers, undefined);
      const submission: ProductSubmission = {
        id: Date.now().toString(),
        category: productData.category,
        answers: productData.answers,
        images: productData.images || [],
        predictedPrice: finalPrice,
        timestamp: new Date().toISOString(),
        status: "pending",
      };
      const subs = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || "[]");
      subs.push(submission);
      localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(subs));
      return submission;
    }
  }

  async getSubmissions() {
    try {
      const res = await API.get("/submissions");
      return res.data;
    } catch (err: any) {
      const subs = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || "[]");
      return subs;
    }
  }

  async updateSubmission(submissionId: string, updates: { status?: string; finalPrice?: number; notes?: string }) {
    try {
      const res = await API.put(`/submissions/${submissionId}`, updates);
      return res.data;
    } catch (err: any) {
      const subs = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBMISSIONS) || "[]");
      const idx = subs.findIndex((s: any) => s.id === submissionId);
      if (idx !== -1) {
        subs[idx] = { ...subs[idx], ...updates, updatedAt: new Date().toISOString() };
        localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(subs));
        return subs[idx];
      }
      throw err;
    }
  }

  // ---- File Upload (images) ----
  async uploadImage(file: File) {
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await API.post("/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      return res.data.url || res.data.path || res.data.filename || "";
    } catch (err: any) {
      // Fallback: convert to data URL
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    }
  }

  async uploadImages(files: File[]) {
    const promises = files.map((f) => this.uploadImage(f));
    return Promise.all(promises);
  }

  // ---- Initialization & Health ----
  async initializeData() {
    try {
      const res = await API.post("/init");
      return res.data;
    } catch (err: any) {
      // no-op local initialize
      return { message: "Local init - no backend available" };
    }
  }

  async healthCheck() {
    try {
      const res = await API.get("/health");
      return res.data;
    } catch (err: any) {
      return { message: "Backend not reachable" };
    }
  }
}

export const apiService = new AppApiService();

/* ============================================
   End of file
   ============================================ */

/*
NOTE and QUICK INTEGRATION CHECKLIST:

1) Make sure you have axios installed:
   npm i axios

2) Use the default export for low-level requests:
   import API from "../../utils/api";
   API.get('/some-route')...

3) Use the high-level service where helpful:
   import { apiService } from "../../utils/api";
   const order = await apiService.createOrder({...});

4) Environment:
   If your backend runs at http://localhost:5000/api create a .env (project root):
     VITE_API_BASE=http://localhost:5000/api
   Then restart Vite.

5) If you want to always force LOCAL mode (no backend), you can:
   - comment-out API calls or create a feature flag
   - The service already falls back automatically when backend calls fail.

6) For TypeScript strict mode:
   - Some `any` types are used to keep integration flexible on the frontend.
   - You can tighten types later.

If you'd like, I can:
- produce a smaller `utils/api-client.ts` (just axios) and a separate `services/*` file for orders/appointments/payments, or
- update your `AuthPage.tsx` and `CheckoutPage.tsx` to call `apiService` methods exactly (with full patches).

*/
