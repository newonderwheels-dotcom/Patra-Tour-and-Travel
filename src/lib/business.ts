export const BUSINESS_INFO = {
  name: "Patra Tour & Travel",
  shortName: "Patra Travel",
  tagline: "Travel With Confidence",
  heroHeading: "Your Journey, Our Responsibility",
  heroSubtitle:
    "Book reliable and comfortable vehicles for local trips, outstation journeys, family tours and group travel.",
  address: "Baruna, Rajkanika, Kendrapara, Odisha – 754227",
  addressLocality: "Baruna, Rajkanika",
  addressRegion: "Odisha",
  district: "Kendrapara",
  postalCode: "754227",
  country: "IN",
  phone: "7894159675",
  whatsapp: "6370962431",
  whatsappInternational: "916370962431",
  defaultWhatsAppMessage: "Hello, I want to book a vehicle.",
  email: "patratourtravels@gmail.com",
  mapQuery: "Baruna, Rajkanika, Kendrapara, Odisha 754227",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Baruna,+Rajkanika,+Kendrapara,+Odisha+754227&t=&z=13&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Baruna,+Rajkanika,+Kendrapara,+Odisha+754227",
  socialLinks: {
    whatsapp: "https://wa.me/916370962431?text=Hello%2C%20I%20want%20to%20book%20a%20vehicle.",
    email: "mailto:patratourtravels@gmail.com",
    // Add official page URLs when available
    facebook: "",
    instagram: "",
    youtube: "",
  },
} as const;

export type VehicleCategory = "sedan-hatchback" | "suv-mpv" | "traveller";
export type AcPreference = "AC" | "Non-AC";

export interface TravellerOption {
  id: string;
  label: string;
  seats: number;
  image: string;
}

export interface Vehicle {
  id: string;
  name: string;
  displayName: string;
  category: VehicleCategory;
  categoryLabel: string;
  seatsLabel: string;
  maxPassengers: number;
  nonAcRate: number;
  acRate: number;
  image: string;
  alt: string;
  shortDesc: string;
  highlights: string[];
  travellerOptions?: TravellerOption[];
}

export const TRAVELLER_OPTIONS: TravellerOption[] = [
  {
    id: "traveller-17",
    label: "17-Seater Traveller",
    seats: 17,
    image: "/images/vehicle-traveller-17.jpg",
  },
  {
    id: "traveller-20",
    label: "20-Seater Traveller",
    seats: 20,
    image: "/images/vehicle-traveller-17.jpg",
  },
  {
    id: "traveller-25",
    label: "25-Seater Traveller",
    seats: 25,
    image: "/images/vehicle-traveller-17.jpg",
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: "swift-dzire",
    name: "Swift Dzire",
    displayName: "Swift Dzire",
    category: "sedan-hatchback",
    categoryLabel: "Sedan",
    seatsLabel: "4+1 Seater",
    maxPassengers: 4,
    nonAcRate: 13,
    acRate: 14,
    image: "/images/vehicle-swift-dzire.jpg",
    alt: "Pearl-white Maruti Suzuki Swift Dzire sedan parked on a scenic tree-lined road in Odisha",
    shortDesc:
      "Smooth, comfortable sedan ideal for airport transfers, railway drops, business rides, and small family trips.",
    highlights: ["Spacious boot space", "Smooth highway comfort", "AC & Non-AC options"],
  },
  {
    id: "ertiga",
    name: "Ertiga",
    displayName: "Ertiga",
    category: "suv-mpv",
    categoryLabel: "MPV",
    seatsLabel: "6+1 Seater",
    maxPassengers: 6,
    nonAcRate: 14,
    acRate: 15,
    image: "/images/vehicle-ertiga.jpg",
    alt: "Silver Maruti Suzuki Ertiga family MPV parked beside a sunlit highway in Odisha",
    shortDesc:
      "Practical 7-seater family MPV offering generous legroom and flexible luggage space for outstation tours.",
    highlights: ["Comfortable family seating", "Ideal for outstation trips", "AC & Non-AC options"],
  },
  {
    id: "innova",
    name: "Innova",
    displayName: "Innova",
    category: "suv-mpv",
    categoryLabel: "Premium MPV",
    seatsLabel: "7+1 Seater",
    maxPassengers: 7,
    nonAcRate: 20,
    acRate: 22,
    image: "/images/vehicle-innova.jpg",
    alt: "White Toyota Innova Crysta premium MPV parked on a wide scenic highway",
    shortDesc:
      "Spacious, refined long-distance MPV built for executive travel, family pilgrimages, and multi-day Odisha tours.",
    highlights: ["Executive long-route comfort", "Extra legroom & cabin space", "AC & Non-AC options"],
  },
  {
    id: "bolero",
    name: "Bolero",
    displayName: "Bolero",
    category: "suv-mpv",
    categoryLabel: "Utility SUV",
    seatsLabel: "7+1 Seater",
    maxPassengers: 7,
    nonAcRate: 16,
    acRate: 18,
    image: "/images/vehicle-bolero.jpg",
    alt: "White Mahindra Bolero rugged SUV parked along a green countryside road",
    shortDesc:
      "Sturdy and dependable SUV well-suited for rural routes, family visits, and comfortable group travel across Odisha.",
    highlights: ["High ground clearance", "Built for local & highway roads", "AC & Non-AC options"],
  },
  {
    id: "wagonr",
    name: "WagonR",
    displayName: "WagonR",
    category: "sedan-hatchback",
    categoryLabel: "Hatchback",
    seatsLabel: "4+1 Seater",
    maxPassengers: 4,
    nonAcRate: 12,
    acRate: 14,
    image: "/images/vehicle-wagonr.jpg",
    alt: "Silver-white Maruti Suzuki WagonR tall-boy hatchback on a sunlit avenue",
    shortDesc:
      "Budget-friendly, airy tall-boy hatchback great for quick local rides, station pickups, and daily errands.",
    highlights: ["Easy city & local travel", "Tall headroom cabin", "AC & Non-AC options"],
  },
  {
    id: "traveller",
    name: "Traveller",
    displayName: "Tempo Traveller",
    category: "traveller",
    categoryLabel: "Group Traveller",
    seatsLabel: "17 / 20 / 25 Seater",
    maxPassengers: 25,
    nonAcRate: 28,
    acRate: 30,
    image: "/images/vehicle-traveller-17.jpg",
    alt: "White Force Tempo Traveller passenger tourist van parked on a wide scenic highway",
    shortDesc:
      "Roomy group travel vans available in 17-Seater, 20-Seater, and 25-Seater options for weddings, picnics, and tours.",
    highlights: ["17, 20 & 25-Seater options", "Ideal for weddings & groups", "AC & Non-AC options"],
    travellerOptions: TRAVELLER_OPTIONS,
  },
];

export interface BookingVehicleOption {
  value: string;
  label: string;
  shortLabel: string;
  nonAcRate: number;
  acRate: number;
  maxPassengers: number;
}

export const BOOKING_VEHICLE_OPTIONS: BookingVehicleOption[] = [
  { value: "Swift Dzire", label: "Swift Dzire (4+1 Seater)", shortLabel: "Swift Dzire", nonAcRate: 13, acRate: 14, maxPassengers: 4 },
  { value: "Ertiga", label: "Ertiga (6+1 Seater)", shortLabel: "Ertiga", nonAcRate: 14, acRate: 15, maxPassengers: 6 },
  { value: "Innova", label: "Innova (7+1 Seater)", shortLabel: "Innova", nonAcRate: 20, acRate: 22, maxPassengers: 7 },
  { value: "Bolero", label: "Bolero (7+1 Seater)", shortLabel: "Bolero", nonAcRate: 16, acRate: 18, maxPassengers: 7 },
  { value: "WagonR", label: "WagonR (4+1 Seater)", shortLabel: "WagonR", nonAcRate: 12, acRate: 14, maxPassengers: 4 },
  { value: "17-Seater Traveller", label: "17-Seater Traveller", shortLabel: "17-Seater Traveller", nonAcRate: 28, acRate: 30, maxPassengers: 17 },
  { value: "20-Seater Traveller", label: "20-Seater Traveller", shortLabel: "20-Seater Traveller", nonAcRate: 28, acRate: 30, maxPassengers: 20 },
  { value: "25-Seater Traveller", label: "25-Seater Traveller", shortLabel: "25-Seater Traveller", nonAcRate: 28, acRate: 30, maxPassengers: 25 },
];

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  details: string;
  iconName:
    | "MapPin"
    | "Plane"
    | "TrainFront"
    | "Route"
    | "ArrowRightLeft"
    | "RefreshCw"
    | "Users"
    | "Bus"
    | "Briefcase"
    | "Heart"
    | "Compass"
    | "Smartphone";
  recommendedVehicles: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "local-taxi",
    title: "Local Taxi Service",
    shortDesc: "Prompt cabs for errands, market visits, medical appointments, and nearby rides in Rajkanika and Kendrapara.",
    details:
      "Count on comfortable point-to-point local pickups around Baruna, Rajkanika, and Kendrapara district. Choose between WagonR, Swift Dzire, or Bolero based on passenger count and road comfort.",
    iconName: "MapPin",
    recommendedVehicles: "WagonR, Swift Dzire, Bolero",
  },
  {
    id: "airport-pickup-drop",
    title: "Airport Pickup & Drop",
    shortDesc: "Reliable, scheduled rides to and from Biju Patnaik International Airport (Bhubaneswar) with direct door pickup.",
    details:
      "Avoid last-minute travel stress with advance airport transfers from Kendrapara and Rajkanika directly to Bhubaneswar Airport—or convenient pickup right when you land.",
    iconName: "Plane",
    recommendedVehicles: "Swift Dzire, Ertiga, Innova",
  },
  {
    id: "railway-pickup-drop",
    title: "Railway Station Pickup & Drop",
    shortDesc: "Timely pickups and drops for Cuttack, Bhubaneswar, Bhadrak, Jajpur Keonjhar Road, and nearby railway stations.",
    details:
      "Share your train arrival or departure timing on WhatsApp and get a clean, comfortable vehicle waiting for a smooth transfer home or to your next destination.",
    iconName: "TrainFront",
    recommendedVehicles: "WagonR, Swift Dzire, Ertiga",
  },
  {
    id: "outstation-taxi",
    title: "Outstation Taxi Service",
    shortDesc: "Comfortable intercity travel from Kendrapara to Puri, Konark, Bhubaneswar, Cuttack, Bhadrak, and across Odisha.",
    details:
      "Travel at your own pace with transparent per-kilometre pricing. Whether it is a business visit, pilgrimage, or weekend getaway, our vehicles keep long journeys relaxed.",
    iconName: "Route",
    recommendedVehicles: "Swift Dzire, Ertiga, Innova, Bolero",
  },
  {
    id: "one-way-cab",
    title: "One-Way Cab Booking",
    shortDesc: "Straightforward single-direction cab drops to major towns, airports, stations, and cities across the region.",
    details:
      "Need just a drop to Bhubaneswar, Cuttack, Bhadrak, or a neighbouring town? Request a one-way cab directly on WhatsApp with quick confirmation.",
    iconName: "ArrowRightLeft",
    recommendedVehicles: "WagonR, Swift Dzire, Ertiga",
  },
  {
    id: "round-trip-taxi",
    title: "Round-Trip Taxi Booking",
    shortDesc: "Convenient return-journey cab bookings for same-day visits, temple tours, and multi-day outstation itineraries.",
    details:
      "Enjoy the flexibility of keeping your booked vehicle for both onward and return journeys—ideal for family outings, sightseeing, and full-day schedules.",
    iconName: "RefreshCw",
    recommendedVehicles: "Swift Dzire, Ertiga, Innova, Bolero",
  },
  {
    id: "family-tours",
    title: "Family Tours",
    shortDesc: "Relaxed family sightseeing across Odisha’s temples, beaches, parks, and heritage destinations.",
    details:
      "Plan joyful family trips to Puri, Konark, Bhitarkanika, Chilika, or Cuttack in spacious AC or Non-AC vehicles suited for children and senior travellers alike.",
    iconName: "Users",
    recommendedVehicles: "Ertiga, Innova, Bolero",
  },
  {
    id: "group-travel",
    title: "Group Travel",
    shortDesc: "Seamless travel for friends, community outings, picnics, college trips, and large family pilgrimages.",
    details:
      "Keep everyone together in one vehicle instead of splitting into multiple cars. Our 17, 20, and 25-Seater Tempo Travellers make group coordination effortless.",
    iconName: "Bus",
    recommendedVehicles: "17 / 20 / 25-Seater Traveller",
  },
  {
    id: "corporate-transportation",
    title: "Corporate Transportation",
    shortDesc: "Professional travel arrangements for business meetings, site visits, guest transfers, and team movement.",
    details:
      "Arrange punctual sedans, premium Innovas, or group Travellers for company executives, visiting clients, and staff travel requirements.",
    iconName: "Briefcase",
    recommendedVehicles: "Swift Dzire, Innova, Traveller",
  },
  {
    id: "wedding-event-transport",
    title: "Wedding & Event Transportation",
    shortDesc: "Dependable guest transfers, family pickups, and group shuttles for weddings, receptions, and celebrations.",
    details:
      "Ensure guests reach venues comfortably and on time. Book multiple cars or spacious Tempo Travellers tailored to your wedding and family event schedule.",
    iconName: "Heart",
    recommendedVehicles: "Innova, Ertiga, Bolero, Traveller",
  },
  {
    id: "tempo-traveller-rental",
    title: "Tempo Traveller Rental",
    shortDesc: "Dedicated 17-Seater, 20-Seater, and 25-Seater Travellers available in both Non-AC (₹28/km) and AC (₹30/km).",
    details:
      "Choose the exact Traveller seating size your group needs—17, 20, or 25 seats—at clear per-kilometre rates of ₹28/km (Non-AC) and ₹30/km (AC).",
    iconName: "Compass",
    recommendedVehicles: "17 / 20 / 25-Seater Traveller",
  },
  {
    id: "online-vehicle-booking",
    title: "Online Vehicle Booking",
    shortDesc: "Simple web booking flow that formats all trip details and sends your request straight to WhatsApp 6370962431.",
    details:
      "Fill out your pickup, destination, date, time, vehicle choice, and passenger count online—no app download or complicated signup needed.",
    iconName: "Smartphone",
    recommendedVehicles: "All Fleet Vehicles",
  },
];

export interface HeroSlide {
  image: string;
  alt: string;
  badge: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero-highway.jpg",
    alt: "Sunlit palm-lined highway curving through lush green countryside in Odisha",
    badge: "Serving Kendrapara & All Odisha",
    caption: "Comfortable highway journeys across eastern India",
  },
  {
    image: "/images/hero-odisha-coast.jpg",
    alt: "Scenic coastal marine drive road in Odisha bordered by casuarina trees and blue sea",
    badge: "Family Tours & Coastal Trips",
    caption: "Scenic drives toward Puri, Konark & coastal Odisha",
  },
  {
    image: "/images/vehicle-innova.jpg",
    alt: "Clean white Toyota Innova ready for outstation family and executive travel",
    badge: "AC & Non-AC Fleet",
    caption: "Swift Dzire, Ertiga, Innova, Bolero, WagonR & Travellers",
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  category: "Cars & SUVs" | "Tempo Traveller" | "Travel Routes";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-dzire",
    src: "/images/vehicle-swift-dzire.jpg",
    alt: "Pearl-white Maruti Suzuki Swift Dzire sedan on a scenic road",
    title: "Swift Dzire",
    subtitle: "Non-AC ₹13/km · AC ₹14/km",
    category: "Cars & SUVs",
  },
  {
    id: "g-ertiga",
    src: "/images/vehicle-ertiga.jpg",
    alt: "Silver Maruti Suzuki Ertiga 7-seater MPV along a sunny highway",
    title: "Ertiga",
    subtitle: "Non-AC ₹14/km · AC ₹15/km",
    category: "Cars & SUVs",
  },
  {
    id: "g-innova",
    src: "/images/vehicle-innova.jpg",
    alt: "Pearl-white Toyota Innova Crysta premium MPV on a modern highway",
    title: "Innova",
    subtitle: "Non-AC ₹20/km · AC ₹22/km",
    category: "Cars & SUVs",
  },
  {
    id: "g-bolero",
    src: "/images/vehicle-bolero.jpg",
    alt: "Diamond-white Mahindra Bolero SUV on a lush green countryside road",
    title: "Bolero",
    subtitle: "Non-AC ₹16/km · AC ₹18/km",
    category: "Cars & SUVs",
  },
  {
    id: "g-wagonr",
    src: "/images/vehicle-wagonr.jpg",
    alt: "Silver-white Maruti Suzuki WagonR hatchback on a sunlit avenue",
    title: "WagonR",
    subtitle: "Non-AC ₹12/km · AC ₹14/km",
    category: "Cars & SUVs",
  },
  {
    id: "g-traveller",
    src: "/images/vehicle-traveller-17.jpg",
    alt: "White Force Tempo Traveller passenger van parked on a scenic highway",
    title: "Tempo Traveller (17 / 20 / 25 Seater)",
    subtitle: "Non-AC ₹28/km · AC ₹30/km",
    category: "Tempo Traveller",
  },
  {
    id: "g-highway",
    src: "/images/hero-highway.jpg",
    alt: "Lush green palm-lined highway in Odisha during morning golden hour",
    title: "Odisha Highway Routes",
    subtitle: "Local & outstation travel from Kendrapara",
    category: "Travel Routes",
  },
  {
    id: "g-coast",
    src: "/images/hero-odisha-coast.jpg",
    alt: "Scenic coastal marine drive road in Odisha with blue sea and casuarina trees",
    title: "Coastal Tour Drives",
    subtitle: "Comfortable trips to Puri, Konark & beaches",
    category: "Travel Routes",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How do I book a vehicle with Patra Tour & Travel?",
    answer:
      "Simply fill out the online booking form on our website with your pickup location, drop location, date, time, preferred vehicle, AC/Non-AC option, passenger count, name, and mobile number. Submitting the form generates a ready-to-send WhatsApp message to 6370962431 so we can confirm availability promptly.",
  },
  {
    question: "What are your per-kilometre rental rates?",
    answer:
      "Our published per-km rates are: WagonR (Non-AC ₹12/km, AC ₹14/km), Swift Dzire (Non-AC ₹13/km, AC ₹14/km), Ertiga (Non-AC ₹14/km, AC ₹15/km), Bolero (Non-AC ₹16/km, AC ₹18/km), Innova (Non-AC ₹20/km, AC ₹22/km), and Traveller (17, 20, or 25-Seater: Non-AC ₹28/km, AC ₹30/km).",
  },
  {
    question: "Do you offer both AC and Non-AC options?",
    answer:
      "Yes. Every vehicle category—WagonR, Swift Dzire, Ertiga, Bolero, Innova, and Traveller (17, 20, and 25-Seater)—is listed with both Non-AC and AC per-kilometre rates. Simply choose your preference inside the booking form.",
  },
  {
    question: "Which Tempo Traveller seating capacities are available?",
    answer:
      "We offer 17-Seater Traveller, 20-Seater Traveller, and 25-Seater Traveller options for group tours, weddings, picnics, and family pilgrimages. All three options follow the Traveller rate of ₹28/km for Non-AC and ₹30/km for AC.",
  },
  {
    question: "Are there any extra charges I should know about before confirming?",
    answer:
      "We list only our confirmed per-kilometre rental rates on the website. Please share your exact route, duration, and trip plan on WhatsApp (6370962431) so we can clearly confirm total estimated trip terms before your journey begins.",
  },
  {
    question: "Where is Patra Tour & Travel located and which areas do you cover?",
    answer:
      "We are based in Baruna, Rajkanika, Kendrapara, Odisha – 754227. We arrange local rides, airport and railway station transfers, outstation trips, family tours, and group transportation across Kendrapara and destinations throughout Odisha.",
  },
];

export interface BookingDetails {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  vehicle: string;
  acPreference: AcPreference;
  passengers: string;
}

export function getRateForSelection(vehicleName: string, acPreference: AcPreference): number | null {
  const found = BOOKING_VEHICLE_OPTIONS.find(
    (v) => v.value.toLowerCase() === vehicleName.toLowerCase()
  );
  if (!found) return null;
  return acPreference === "AC" ? found.acRate : found.nonAcRate;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

export function buildDefaultWhatsAppUrl(): string {
  return buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsAppMessage);
}

export function buildBookingMessage(details: BookingDetails): string {
  const rate = getRateForSelection(details.vehicle, details.acPreference);
  const lines = [
    `Hello Patra Tour & Travel, I would like to book a vehicle.`,
    ``,
    `*Booking Details:*`,
    `Customer Name: ${details.customerName}`,
    `Mobile Number: ${details.mobileNumber}`,
    `Pickup Location: ${details.pickupLocation}`,
    `Destination: ${details.dropLocation}`,
    `Travel Date: ${details.pickupDate}`,
    `Travel Time: ${details.pickupTime}`,
    `Selected Vehicle: ${details.vehicle}`,
    `AC/Non-AC Preference: ${details.acPreference}`,
    rate ? `Listed Rate: ₹${rate}/km (${details.acPreference})` : null,
    `Number of Passengers: ${details.passengers}`,
    ``,
    `Please confirm availability and trip details.`,
  ].filter((line): line is string => line !== null);

  return lines.join("\n");
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Patra Tour & Travel, I want to enquire about ${serviceTitle}. Please share availability.`
  );
}

export function buildContactMessage(data: {
  name: string;
  mobile: string;
  email?: string;
  subject: string;
  message: string;
}): string {
  return [
    `Hello Patra Tour & Travel,`,
    ``,
    `*Website Enquiry*`,
    `Name: ${data.name}`,
    `Mobile: ${data.mobile}`,
    data.email ? `Email: ${data.email}` : null,
    `Topic: ${data.subject}`,
    `Message: ${data.message}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
