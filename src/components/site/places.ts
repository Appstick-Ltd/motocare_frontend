/**
 * Places of the landing page's city that the other pages use as pictures.
 * `besidePhone` keeps the building in view between the text and the phone.
 */
export const PLACES = {
  fuel: {
    image: "/images/landing/place-fuel.webp",
    besidePhone: "md:object-[0%_30%]",
    screen: "fuel",
    alt: "Add Fuel Log screen of the MotoCare app",
  },
  garage: {
    image: "/images/landing/place-garage.webp",
    besidePhone: "md:object-[100%_30%]",
    screen: "reminders",
    alt: "Smart Reminders screen of the MotoCare app",
  },
  town: {
    image: "/images/landing/place-town.webp",
    besidePhone: "md:object-[10%_30%]",
    screen: "reminders",
    alt: "Smart Reminders screen of the MotoCare app",
  },
  parking: {
    image: "/images/landing/place-parking.webp",
    besidePhone: "md:object-[100%_30%]",
    screen: "insight",
    alt: "Vehicle Analytics screen of the MotoCare app",
  },
};

export type Place = keyof typeof PLACES;
