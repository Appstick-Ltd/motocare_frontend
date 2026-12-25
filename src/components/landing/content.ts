export const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.appstick.motocare.motocare";
/**
 * What Google Play shows, checked on 25 December 2026; to be updated here by hand.
 * The rating is per country, so visitors elsewhere may not see one on Google Play.
 */
export const PLAY = { rating: "5.0", reviews: 14, downloads: "100+" };
/** From a public review of 25 September 2026. */
export const REVIEW = {
  text: "I can easily track fuel, mileage, maintenance and expenses in one place.",
  author: "Motiur R.",
};

export const EMAIL = "motocare@appstick.com.bd";
export const WHATSAPP = "https://wa.me/8801404049797";

export const NAV = [
  { href: "#features", label: "Features" },
  { href: "#vehicles", label: "Vehicles" },
  { href: "#service-history", label: "Service history" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#price", label: "Price" },
  { href: "/blog", label: "Guides" },
];

/** Menu of the guides and the other pages around the landing page. */
export const SITE_NAV = [
  { href: "/fuel-mileage-tracker", label: "Fuel tracker" },
  { href: "/vehicle-service-reminder", label: "Service reminder" },
  { href: "/tax-insurance-fitness-reminder", label: "Document renewal" },
  { href: "/how-to-calculate-bike-mileage", label: "Mileage calculator" },
  { href: "/blog", label: "Guides" },
];

/** One per entry of STOPS in trip.ts. */
export const MOMENTS = [
  {
    sign: "24,850 km",
    title: "You fill the tank",
    text: "Type the litres and the price. Mileage and cost per kilometre are worked out for you.",
    screen: "fuel",
    alt: "Add Fuel Log screen: 8.2 litres at $1.20, total $9.84",
  },
  {
    sign: "25,100 km",
    title: "The brake pads are due",
    text: "Reminders go by distance or by date, whichever you set.",
    screen: "reminders",
    alt: "Smart Reminders screen with an oil change and a brake pad check",
  },
  {
    sign: "25,162 km",
    title: "You reach Riverside",
    text: "The route was planned with its fuel cost, and with pumps and garages along the way.",
    screen: "map",
    alt: "Live map screen with a 62.4 km route to Riverside",
  },
  {
    sign: "Month end",
    title: "You see where it went",
    text: "Fuel, servicing and every other cost, with your cost per kilometre.",
    screen: "insight",
    alt: "Vehicle Analytics screen with the cost per kilometre and a cost breakdown",
  },
];

/** The figures of the Vehicle Analytics screen above. */
export const COSTS = [
  { label: "Fuel", amount: 184.2, colour: "#EB8D00" },
  { label: "Servicing", amount: 49, colour: "#3A5FC4" },
  { label: "Maintenance", amount: 32, colour: "#0F9B7E" },
  { label: "Other", amount: 14.8, colour: "#8691AB" },
];
export const COST_DISTANCE = 2100;

/** What Moto AI can be asked; the answers follow from the sample data on this page. */
export const AI_QUESTIONS = [
  {
    question: "When is my next service due?",
    answer:
      "Your engine oil change is due now, at 24,850 km. The front brake pads come next, at 25,100 km.",
  },
  {
    question: "Summarize my expenses for this month.",
    answer:
      "You spent $280.00 over 2,100 km. Fuel took the largest part, $184.20, followed by servicing at $49.00.",
  },
  {
    question: "Show my recent service history.",
    answer:
      "Air filter on 30 November, wheel alignment on 21 October, engine oil and filter on 5 September.",
  },
];

export const VEHICLES = [
  { id: "bike", name: "Bike", note: "Logged in km and km/L, with chain, tyres and oil on their own reminders." },
  { id: "car", name: "Car", note: "Logged in km and km/L, with fuel, servicing and papers side by side." },
  { id: "cng", name: "Tuk-tuk", note: "Logged in km and km/L, with every fill-up and repair in one place." },
  { id: "bus", name: "Bus", note: "Logged in km and km/L, with running cost for each kilometre." },
  { id: "truck", name: "Truck", note: "Logged in km and km/L, with running cost for each kilometre." },
  { id: "machine", name: "Machine", note: "Generators and other machines count hours and litres per hour instead of km." },
];

export const LOGBOOK = [
  { date: "12 Jul 2026", km: 17900, work: "Front brake pads", cost: 45 },
  { date: "5 Sep 2026", km: 19850, work: "Engine oil and filter", cost: 32 },
  { date: "21 Oct 2026", km: 21400, work: "Wheel alignment", cost: 12 },
  { date: "30 Nov 2026", km: 23150, work: "Air filter", cost: 9 },
];

export const STEPS = [
  { title: "Download the app", text: "MotoCare is on Google Play. The iPhone version is on its way." },
  { title: "Add your vehicle", text: "Pick the type and model, then enter today’s odometer reading." },
  { title: "Set your reminders", text: "Choose a distance, a date or both for services and papers." },
  { title: "Log as you go", text: "Add each fill-up and repair. Your costs and mileage stay up to date." },
];

/** Prices of the subscriptions on Google Play in the United States, in dollars. */
export const PLANS = [
  { name: "Free", text: "With ads", price: 0 },
  { name: "Premium", text: "A month without ads", price: 0.99 },
  { name: "Premium", text: "A year without ads", price: 9.99 },
];

export const GUIDES = [
  { href: "/how-to-calculate-bike-mileage", label: "Work out your mileage with the calculator" },
  { href: "/bike-maintenance-schedule", label: "Bike maintenance schedule" },
  { href: "/blog/vehicle-document-renewal-guide", label: "How to renew your vehicle documents" },
  { href: "/blog/why-bike-mileage-drops-solutions", label: "Why mileage drops, and how to fix it" },
];

export const FOOTER = [
  {
    title: "Features",
    links: [
      { href: "/fuel-mileage-tracker", label: "Fuel and mileage tracker" },
      { href: "/vehicle-service-reminder", label: "Engine oil reminder" },
      { href: "/tax-insurance-fitness-reminder", label: "Tax and insurance reminder" },
      { href: "/motorcycle-maintenance-app", label: "Motorcycle maintenance" },
      { href: "/car-expense-tracker", label: "Car expense tracker" },
      { href: "/vehicle-service-history", label: "Service history log" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/blog", label: "All guides" },
      { href: "/how-to-calculate-bike-mileage", label: "Mileage calculator" },
      { href: "/bike-maintenance-schedule", label: "Maintenance schedule" },
      { href: "/blog/vehicle-document-renewal-guide", label: "Document renewal" },
      { href: "/blog/why-bike-mileage-drops-solutions", label: "Why mileage drops" },
    ],
  },
];

export const number = (value: number) => value.toLocaleString("en-US");
/** Amounts of the samples; the app itself shows the currency its user picked. */
export const money = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });
