export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Mileage" | "Maintenance" | "Documents" | "Cost Saving";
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
    slug: "how-to-calculate-bike-mileage",
    title: "How to Accurately Calculate Motorcycle Mileage (Tank-to-Tank Method)",
    excerpt:
      "Learn the most accurate Full Tank-to-Full Tank method to calculate your bike's fuel mileage (km/L) in everyday traffic.",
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
      "calculate bike mileage",
      "bike mileage calculation formula",
      "tank to tank mileage test",
      "how to increase motorcycle mileage",
      "motorcycle fuel economy test",
    ],
    content: `
## Why does it matter to know your real mileage?

Fuel is one of the biggest costs of commuting by bike. In cities with heavy traffic, many riders notice that their bike does not reach the mileage the manufacturer claims (45-50 km/L, for example).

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
2. **How much it cost** (say: $4.20)

### Step 5: Note the distance on the trip meter
Now check how many kilometres the trip meter shows (say: 140 km).

---

## 2. Mileage formula

$$\\text{Mileage (km/L)} = \\frac{\\text{Distance covered (km)}}{\\text{Fuel used (litres)}}$$

For the example above:
- Distance = 140 kilometres
- Fuel = 3.5 litres
- **Mileage = 140 ÷ 3.5 = 40 km/L**

### Cost per kilometre
$$\\text{Cost per km} = \\frac{\\text{Total cost}}{\\text{Distance covered}} = \\frac{4.20}{140} = 0.03 \\text{ dollars/km}$$

---

## 3. Five main reasons why bike mileage drops in the city

1. **Heavy traffic and idling:** When the engine keeps running in a jam, it burns fuel without adding any kilometres.
2. **Low tyre pressure:** Even 2-3 PSI too little can lower mileage by 8-12%.
3. **Clogged air filter:** Without enough air, the engine burns more fuel and mileage falls.
4. **Half-clutch riding:** Opening the throttle on a half-pressed clutch in a jam wears out the clutch plates quickly and wastes fuel.
5. **Adulterated fuel:** Always buy fuel from a pump you can rely on.

---

## 4. How does the MotoCare app do this for you?

It is hard to keep these sums in a notebook or in your phone's notes every time. In the **MotoCare** app:
- Enter just the odometer reading and the litres at each fill-up, and the app tracks your average mileage and cost per km as a graph.
- If your mileage suddenly drops, the app notifies you to check the air filter or book a service.
    `,
  },
  {
    slug: "motorcycle-service-checklist",
    title: "Essential Motorcycle Service Checklist by Kilometre",
    excerpt:
      "A complete periodic maintenance guide for bike owners covering engine oil intervals, chain lubrication, spark plugs, and brake pads.",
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
      "motorcycle service checklist",
      "bike engine oil change interval",
      "bike periodic maintenance schedule",
      "yamaha honda bajaj service schedule",
      "motorcycle chain lube and cleaning",
    ],
    content: `
## Why is regular servicing important?

Dust, high temperatures and broken roads in the rainy season quickly wear out a bike's engine and parts. Without regular servicing, performance goes down, mileage falls and you may face a large, sudden repair bill.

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
* **Clean or change the air filter:** Air filters clog quickly on dusty roads. Replace a paper filter every 4,000-5,000 km.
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
    slug: "vehicle-document-renewal-guide",
    title: "Complete Road Tax, Inspection & Insurance Renewal Guide (How to Avoid Fines)",
    excerpt:
      "Avoid fines for expired papers. Understand which bike and car documents run out, how to renew them on time, and what to check with your local authority.",
    category: "Documents",
    readTime: "3 min read",
    publishedDate: "2026-03-05",
    updatedDate: "2026-12-25",
    author: {
      name: "MotoCare Documents Team",
      role: "Vehicle Paperwork Guides",
      avatar: "/logo.png",
    },
    keywords: [
      "road tax renewal",
      "vehicle inspection certificate renewal",
      "bike registration renewal",
      "fine for expired vehicle documents",
      "vehicle insurance renewal",
    ],
    content: `
## Why expired papers are expensive

Almost everywhere, a vehicle on a public road needs valid papers, and the driver needs a valid licence. If one of them has expired, you may face a fine, lose time at the roadside or have trouble with an insurance claim.

The exact rules, fees and deadlines differ from country to country, and sometimes from region to region. This guide explains what to look for. Always confirm the details with your local vehicle authority.

---

## 1. Which papers expire, and how often?

* **Road tax or registration renewal:** Often paid once a year. Some places let you pay for several years at a time.
* **Inspection certificate:** A safety or emissions test at fixed intervals. New vehicles are often exempt for the first few years, and the rules for motorcycles can differ from those for cars.
* **Insurance (third party / comprehensive):** Usually renewed once a year. The policy document shows the exact end date.
* **Driving licence:** Valid for several years, which is why its expiry date is easy to forget.
* **Commercial permits:** Apply to vehicles that carry goods or passengers for money.

---

## 2. Simple steps to renew

1. **Write down every expiry date:** Take the dates from the papers themselves, not from memory.
2. **Check the fee and the requirements:** Look them up on the official website of your vehicle authority. Some renewals need a valid insurance policy or inspection first.
3. **Book the inspection early:** Have the brakes, lights and tyres checked before the test, so the vehicle passes the first time.
4. **Pay through an official channel:** Use the authority's own website, office or listed payment partners, and keep the receipt.
5. **Store the new document:** Keep the original safe and a clear photo on your phone.

---

## 3. Tips to avoid a fine for late renewal

* A reminder at least 15 days before the expiry date leaves you enough time to pay and to fix anything the inspection finds.
* Do not wait for the last day. Offices close on holidays, and payment websites can be down.
* If you own more than one vehicle, keep all the dates in one place.

---

## Document expiry alerts in the MotoCare app
Enter the expiry dates of your road tax, inspection certificate and insurance in the MotoCare app, and it alerts you automatically 30 days, 15 days and 7 days before they run out. Drive with peace of mind and without any fines!
    `,
  },
  {
    slug: "why-bike-mileage-drops-solutions",
    title: "Why Bike Mileage Drops Suddenly & Practical Solutions",
    excerpt:
      "Experiencing high fuel costs? Here are 6 technical reasons why your bike mileage drops on the daily commute and how to restore peak fuel economy.",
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
      "bike mileage problem solution",
      "city traffic bike mileage tips",
      "fuel consumption reduction motorcycle",
      "engine tuning for better mileage",
    ],
    content: `
## Is your bike using more fuel than before?

Almost every rider has the same complaint: a bike that gave 50 km/L when it was new drops to 35-38 km/L after a few months. In most cases the engine has no lasting damage. A few small gaps in maintenance are to blame.

---

## The 6 main reasons why mileage drops, and how to fix them

### 1. Dirt in the carburettor or fuel injector
The storage tanks of some fuel stations contain water or fine dirt. It blocks the injector nozzle and makes the spray uneven.
* **Solution:** Use an FI cleaner spray every 6,000-8,000 km, or have the throttle body washed.

### 2. Low tyre pressure
When the air pressure is not right, the rolling resistance between the tyre and the road goes up. The engine then needs more power to keep the same speed.
* **Solution:** Measure the cold tyre pressure once a week.

### 3. A drive chain that is too tight or too loose
A drive chain that is too tight holds back the gearbox and the wheel. One that is too loose loses power.
* **Solution:** Keep the free play of the chain between 20 and 25 millimetres.

### 4. The wrong grade of engine oil
If the manufacturer recommends 10W-30 and you use 20W-50 or a poor-quality oil, the pistons meet more resistance and the engine burns more fuel.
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
