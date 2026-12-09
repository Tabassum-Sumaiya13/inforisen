export type PaymentLogo = {
  id: string;
  name: string;
  /** file in public/images/payment-methods/logos (no extension) */
  file: string;
  /** logo size inside the 80px chip (Figma, px) */
  width: number;
  height: number;
  /** chip centre in % of the 1400 x 524 orbit box (estimated from a screenshot) */
  x: number;
  y: number;
};

export type OrbitDot = { x: number; y: number };

export const PAYMENT_LOGOS: readonly PaymentLogo[] = [
  {
    id: "american-express",
    name: "American Express",
    file: "american-express",
    width: 50,
    height: 50,
    x: 23.57,
    y: 25.2,
  },
  {
    id: "mastercard",
    name: "Mastercard",
    file: "mastercard",
    width: 50,
    height: 30,
    x: 77.5,
    y: 25.2,
  },
  {
    id: "nexus-pay",
    name: "DBBL Nexus Pay",
    file: "nexus-pay",
    width: 50,
    height: 50,
    x: 49.86,
    y: 42.2,
  },
  {
    id: "bkash",
    name: "bKash",
    file: "bkash",
    width: 60,
    height: 27,
    x: 33.9,
    y: 62.6,
  },
  {
    id: "nagad",
    name: "Nagad",
    file: "nagad",
    width: 60,
    height: 40,
    x: 65.8,
    y: 63.4,
  },
  {
    id: "visa",
    name: "Visa",
    file: "visa",
    width: 60,
    height: 33,
    x: 11.7,
    y: 74.6,
  },
  {
    id: "upay",
    name: "Upay",
    file: "upay",
    width: 50,
    height: 50,
    x: 89.8,
    y: 74.8,
  },
  {
    id: "unionpay",
    name: "UnionPay",
    file: "unionpay",
    width: 50,
    height: 50,
    x: 49.86,
    y: 89.3,
  },
];

/** the 7 small white dots on the orbits (12px, % of the orbit box, estimated) */
export const ORBIT_DOTS: readonly OrbitDot[] = [
  { x: 28.1, y: 31.7 },
  { x: 56.1, y: 39.5 },
  { x: 13.7, y: 46.8 },
  { x: 76.1, y: 56.5 },
  { x: 49.6, y: 64.1 },
  { x: 26.0, y: 82.8 },
  { x: 59.3, y: 86.8 },
];
