// src/data/payment-gateways.ts
export type PaymentLogo = { id: string; name: string; src: string };

const BASE = "/images/payment-methods/logos";

const logo = (id: string, name: string, file: string): PaymentLogo => ({
  id,
  name,
  src: `${BASE}/${file}`,
});

// NOTE: file names are the real designer exports in
// public/images/payment-methods/logos/ — ids stay stable for keys,
// files are mapped explicitly because several exports use a
// different name (amex -> american-express.png, ok-wallet -> ok.png,
// mcash -> mcash.svg, dbbl-nexus -> nexus-pay.png), not `${id}.png`.
// TODO: "mtb" was listed here before, but no mtb logo file exists in
// public/, so it is omitted until the file is added — re-add an mtb
// entry pointing at mtb.png once logos/mtb.png exists.
export const PAY_STATION_LOGOS: PaymentLogo[] = [
  logo("visa", "Visa", "visa.png"),
  logo("mastercard", "Mastercard", "mastercard.png"),
  logo("amex", "American Express", "american-express.png"),
  logo("unionpay", "UnionPay", "unionpay.png"),
  logo("bkash", "bKash", "bkash.png"),
  logo("nagad", "Nagad", "nagad.png"),
  logo("rocket", "Rocket", "rocket.png"),
  logo("upay", "Upay", "upay.png"),
  logo("ok-wallet", "OK Wallet", "ok.png"),
  logo("tap", "Tap", "tap.png"),
  logo("islamic-wallet", "Islamic Wallet", "islamic.png"),
  logo("cellfin", "CellFin", "cellfin.png"),
  logo("citytouch", "CityTouch", "city-touch.png"),
  logo("dmoney", "Dmoney", "dmoney.png"),
  logo("mcash", "MCash", "mcash.svg"),
];

export const EPS_LOGOS: PaymentLogo[] = [
  logo("visa", "Visa", "visa.png"),
  logo("mastercard", "Mastercard", "mastercard.png"),
  logo("amex", "American Express", "american-express.png"),
  logo("dbbl-nexus", "DBBL Nexus Pay", "nexus-pay.png"),
  logo("unionpay", "UnionPay", "unionpay.png"),
  logo("rocket", "Rocket", "rocket.png"),
  logo("ok-wallet", "OK Wallet", "ok.png"),
  logo("bkash", "bKash", "bkash.png"),
  logo("tap", "Tap", "tap.png"),
  logo("meghna-pay", "Meghna Pay", "meghna-pay.png"),
  logo("nagad", "Nagad", "nagad.png"),
  logo("mcash", "MCash", "mcash.svg"),
  logo("upay", "Upay", "upay.png"),
  logo("cellfin", "CellFin", "cellfin.png"),
];
