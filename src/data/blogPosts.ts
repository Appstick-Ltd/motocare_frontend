export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Mileage" | "Maintenance" | "BRTA & Legal" | "Cost Saving";
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  keywords: string[];
  content: string; // Markdown or rich HTML-like formatted text
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-calculate-bike-mileage-in-bangladesh",
    title: "How to Accurately Calculate Motorcycle Mileage in Bangladesh (Tank-to-Tank Method)",
    excerpt:
      "Learn the most accurate Full Tank-to-Full Tank method to calculate your bike's fuel mileage (km/L) amidst Dhaka and Chittagong traffic conditions.",
    category: "Mileage",
    readTime: "5 min read",
    publishedDate: "2026-03-15",
    updatedDate: "2026-03-20",
    author: {
      name: "MotoCare Automotive Team",
      role: "Vehicle Telemetry Specialists",
      avatar: "/logo.png",
    },
    keywords: [
      "calculate bike mileage bangladesh",
      "bike mileage calculation formula",
      "tank to tank mileage test",
      "how to increase motorcycle mileage in dhaka",
      "petrol octane mileage bangladesh",
    ],
    content: `
## Why does it matter to know your real mileage?

Fuel is one of the biggest costs of commuting by bike in Bangladesh. In cities with heavy traffic, such as Dhaka or Chittagong, many riders notice that their bike does not reach the mileage the manufacturer claims (45-50 km/L, for example).

If you do not measure mileage correctly, you cannot catch internal engine problems, wrong tyre pressure or the damage done by adulterated fuel in time.

---

## 1. Full tank to full tank: the most accurate method

The needle of a motorcycle's fuel gauge is not always 100% accurate. That is why the most widely accepted way is the **Full Tank to Full Tank** method:

### Step 1: Fill the tank
Go to a petrol pump you trust and fill your bike's tank right up to the brim.

### Step 2: Reset the trip meter
As soon as the tank is full, set **Trip A** or the **Trip Meter** on your speedometer to zero (0.0 km). If your bike has no trip meter, write down the total kilometres on the odometer (for example: 12,450 km).

### Step 3: Ride as you normally do
Now ride at least 100 to 200 kilometres in ordinary traffic and on ordinary roads. Do not ride extra slowly for the sake of the test. Keep to your usual riding style.

### Step 4: Fill the tank again
Go back to the same pump and fill the tank again. Note these two figures from the display of the fuel dispenser:
1. **How many litres it took** (say: 3.5 litres)
2. **How much it cost** (say: 455 taka)

### Step 5: Note the distance on the trip meter
Now check how many kilometres the trip meter shows (say: 140 km).

---

## 2. Mileage formula

$$\\text{Mileage (km/L)} = \\frac{\\text{Distance covered (km)}}{\\text{Fuel used (litres)}}$$

For the example above:
- Distance = 140 kilometres
- Fuel = 3.5 litres
- **Mileage = 140 ÷ 3.5 = 40 km/L**

### Cost per kilometre (BDT)
$$\\text{Cost per km} = \\frac{\\text{Total cost}}{\\text{Distance covered}} = \\frac{455}{140} = 3.25 \\text{ taka/km}$$

---

## 3. Five main reasons why bike mileage drops in Dhaka

1. **Heavy traffic and idling:** When the engine keeps running in a jam, it burns fuel without adding any kilometres.
2. **Low tyre pressure:** Even 2-3 PSI too little can lower mileage by 8-12%.
3. **Clogged air filter:** Without enough air, the engine burns more fuel and mileage falls.
4. **Half-clutch riding:** Opening the throttle on a half-pressed clutch in a jam wears out the clutch plates quickly and wastes fuel.
5. **Adulterated octane or petrol:** Always buy fuel from a pump you can rely on.

---

## 4. How does the MotoCare app do this for you?

It is hard to keep these sums in a notebook or in your phone's notes every time. In the **MotoCare** app:
- Enter just the odometer reading and the litres at each fill-up, and the app tracks your average mileage and cost per km (BDT) as a graph.
- If your mileage suddenly drops, the app notifies you to check the air filter or book a service.
    `,
  },
  {
    slug: "motorcycle-service-checklist-bangladesh",
    title: "Essential Motorcycle Service Checklist for Bangladesh Road Conditions",
    excerpt:
      "A complete periodic maintenance guide for bike owners in Bangladesh covering engine oil intervals, chain lubrication, spark plugs, and brake pads.",
    category: "Maintenance",
    readTime: "6 min read",
    publishedDate: "2026-03-10",
    updatedDate: "2026-03-18",
    author: {
      name: "MotoCare Service Team",
      role: "Senior Automobile Consultant",
      avatar: "/logo.png",
    },
    keywords: [
      "motorcycle service checklist bangladesh",
      "bike engine oil change period bangladesh",
      "bike periodic maintenance schedule",
      "yamaha honda bajaj service schedule bd",
      "motorcycle chain lube cleaner bangladesh",
    ],
    content: `
## Why is regular servicing important?

Dust, high temperatures and broken roads in the rainy season quickly wear out a bike's engine and parts in Bangladesh. Without regular servicing, performance goes down, mileage falls and you may face a large, sudden repair bill.

Here is a standard service checklist by kilometre:

---

## 1. Every 1,000 – 1,500 kilometres

* **Change the engine oil:**
  - Mineral oil: change it within 1,000-1,200 km.
  - Semi-synthetic oil: change it within 2,000-2,500 km.
  - Full synthetic oil: it can run for up to 3,000-3,500 km.
* **Clean and lubricate the drive chain (chain lube and slack adjustment):**
  - Clean and lubricate the chain every 500-800 km. Never leave used engine oil or diesel on the chain for long.
* **Check the tyre pressure:**
  - Measure the cold tyre pressure at least once a week (usually 25-28 PSI at the front and 32-36 PSI at the rear).

---

## 2. Every 3,000 – 5,000 kilometres

* **Replace the oil filter:** Fit a new oil filter at every engine oil change, or at every second one.
* **Clean or change the air filter:** Air filters clog quickly on the dusty roads of Bangladesh. Replace a paper filter every 4,000-5,000 km.
* **Clean the spark plug and check its gap:** Carbon build-up weakens the spark, which causes trouble with cold starts and pick-up.
* **Check the brake shoes and brake pads:** Make sure you know how much of the lining is left.

---

## 3. Major service every 10,000 kilometres

* **Check the front fork oil and the suspension seals:** See whether the jolts of broken roads have made the suspension leak oil.
* **Lubricate or replace the throttle and clutch cables:** The bike does not ride smoothly when a cable sticks.
* **Tune the carburettor or the fuel injection (FI) throttle body:** Make sure the fuel-air ratio is right.
* **Test the battery voltage and the insulation of the wiring:** Put grease on the battery terminals so that no sulphate builds up.

---

## Set service reminders in the MotoCare app
It is hard to remember which part you changed at how many kilometres. Add your bike to the MotoCare app and get an automatic push notification for each part, based on the kilometres you ride.
    `,
  },
  {
    slug: "brta-vehicle-document-renewal-guide",
    title: "Complete BRTA Tax Token, Fitness & Insurance Renewal Guide (How to Avoid Fines)",
    excerpt:
      "Avoid hefty traffic police fines in Bangladesh. Understand renewal cycles, bank payment procedures, and grace periods for bike and car documents.",
    category: "BRTA & Legal",
    readTime: "7 min read",
    publishedDate: "2026-03-05",
    updatedDate: "2026-03-12",
    author: {
      name: "MotoCare Legal & Compliance",
      role: "BRTA Regulatory Advisor",
      avatar: "/logo.png",
    },
    keywords: [
      "brta tax token renewal process",
      "vehicle fitness certificate renewal fees bangladesh",
      "bike registration document renewal bangladesh",
      "traffic police fine tax token expired bd",
      "brta service portal fees payment",
    ],
    content: `
## Traffic police and the Road Transport Act 2018

Under the Road Transport Act 2018, it is a punishable offence to drive a car or ride a motorcycle without a valid tax token, fitness certificate and driving licence. Expired papers can lead to a case against you and a heavy fine.

---

## 1. How long is each document valid?

### Motorcycle
* **Tax token:**
  - It is usually valid for 2 years after the first registration.
  - After that it has to be renewed through a bank, every 2 years or every year.
* **Fitness certificate:** A private motorcycle does not need a separate fitness renewal.
* **Insurance (third party / comprehensive):** Renewed once a year.

### Private car and microbus
* **Tax token:** Must be renewed by a fixed date every year.
* **Fitness certificate:** Usually valid for 1 year (new cars may get some leeway at the start).
* **Route permit:** Applies to commercial vehicles.

---

## 2. Simple steps to renew

1. **Online BRTA Service Portal (BSP):** You can now check the fees from home with a BSP account (bsp.brta.gov.bd).
2. **Bank payment:** Pay the fee through bKash, Rocket or one of the listed banks (Dutch Bangla, One Bank, NCC Bank and others).
3. **Collect the certificate:** Take the bank deposit slip and the original papers and have the tax token printed.

---

## 3. Tips to avoid a fine for late renewal

* A notification at least 15 days before the expiry date leaves you enough time to pay at the bank.
* Do not wait for the last day of the month, because the bank's server may be down.

---

## Document expiry alerts in the MotoCare app
Enter the expiry dates of your tax token, fitness certificate and insurance in the MotoCare app, and it alerts you automatically 30 days, 15 days and 7 days before they run out. Drive with peace of mind and without any fines!
    `,
  },
  {
    slug: "why-bike-mileage-drops-solutions",
    title: "Why Bike Mileage Drops Suddenly & Practical Solutions in Bangladesh",
    excerpt:
      "Experiencing high fuel costs? Here are 6 technical reasons why your bike mileage drops in Dhaka commuting and how to restore peak fuel economy.",
    category: "Cost Saving",
    readTime: "5 min read",
    publishedDate: "2026-03-01",
    updatedDate: "2026-03-10",
    author: {
      name: "MotoCare Technical Team",
      role: "Automotive Diagnostics",
      avatar: "/logo.png",
    },
    keywords: [
      "why bike mileage drops",
      "bike mileage problem solution bangladesh",
      "dhaka traffic bike mileage tips",
      "fuel consumption reduction motorcycle",
      "engine tuning for better mileage bd",
    ],
    content: `
## Is your bike using more fuel than before?

Almost every rider has the same complaint: a bike that gave 50 km/L when it was new drops to 35-38 km/L after a few months. In most cases the engine has no lasting damage. A few small gaps in maintenance are to blame.

---

## The 6 main reasons why mileage drops, and how to fix them

### 1. Dirt in the carburettor or fuel injector
The storage tanks of fuel stations in Bangladesh often contain water or fine dirt. It blocks the injector nozzle and makes the spray uneven.
* **Solution:** Use an FI cleaner spray every 6,000-8,000 km, or have the throttle body washed.

### 2. Low tyre pressure
When the air pressure is not right, the rolling resistance between the tyre and the road goes up. The engine then needs more power to keep the same speed.
* **Solution:** Measure the cold tyre pressure once a week.

### 3. A drive chain that is too tight or too loose
A drive chain that is too tight holds back the gearbox and the wheel. One that is too loose loses power.
* **Solution:** Keep the free play of the chain between 20 and 25 millimetres.

### 4. The wrong grade of engine oil
If the manufacturer recommends 10W-30 and you use 20W-50 or a poor local oil, the pistons meet more resistance and the engine burns more fuel.
* **Solution:** Use genuine engine oil of the grade approved in the user manual.

### 5. Brake dragging
When dust jams the piston of a disc brake caliper, the brake pad keeps pressing lightly on the disc. Turn the wheel by hand and see whether it spins freely.
* **Solution:** Have the brake caliper serviced.

### 6. Needless revving and rash riding
Opening the throttle again and again in a jam and braking hard all of a sudden raise fuel use by 20-30%.

---

## Track your fuel with MotoCare
Log each fill-up in the MotoCare app right away. The app studies the graph of your mileage and tells you whether your fuel consumption is normal or the bike needs a service.
    `,
  },
];
