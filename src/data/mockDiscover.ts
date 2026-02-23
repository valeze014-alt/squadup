export type CityOption = "Miami, FL" | "Atlanta, GA" | "NYC, NY" | "LA, CA" | "Austin, TX";
export type DateOption = "All Dates" | "Today" | "This Weekend" | "Next 7 Days";

export type PartySubTab = "Book Sections" | "Join Sections" | "General Admission";
export type PrimaryTab = "Party" | "Local Experiences" | "My Plans";

export type DiscoverCardType =
  | "PROMOTER_SECTION"     // Book Sections
  | "USER_SECTION"         // Join Sections
  | "GA_EVENT"             // General Admission
  | "LOCAL_EXPERIENCE"     // Local Experiences
  | "MY_PLAN";             // My Plans

export type DiscoverCard = {
  id: string;
  type: DiscoverCardType;
  title: string;
  venueOrLocation: string;
  city: string;
  dateLabel: string;     // "Sat • 11:30 PM"
  description?: string;   
  coverPhotoUri?: string | null;
  subtitle?: string;     // "Dress code: upscale"
  imageHint?: string;    // placeholder text (no images yet)
  ctaLabel: string;      // "Request to Book" / "Request to Join" / "Sign up"
  metaLeft?: string;     // "$2,000 min" / "3 spots left"
  metaRight?: string;    // "Guest list open" / "Promoter verified"
  badge?: string;        // "Hot" / "New" / etc.
};

// --- Book Sections (Promoter sections you can request to book)
export const promotedSections: DiscoverCard[] = [
  {
    id: "ps_1",
    type: "PROMOTER_SECTION",
    title: "LIV • Section 12 (Prime)",
    venueOrLocation: "LIV Nightclub",
    city: "Miami, FL",
    dateLabel: "Sat • 11:30 PM",
    description:
      "💎 EXCLUSIVE LIV NIGHTCLUB VIP EXPERIENCE 💎 Secure your spot at one of the world’s most iconic nightclubs!...",
    subtitle: "Upfront deposit required • Dress code enforced",
    imageHint: "Club promo image",
    ctaLabel: "Request to Book",
    metaLeft: "$2,000 min",
    metaRight: "Promoter verified",
    badge: "Hot",
  },
  {
    id: "ps_2",
    type: "PROMOTER_SECTION",
    title: "E11EVEN • Main Floor Section",
    venueOrLocation: "E11EVEN Miami",
    city: "Miami, FL",
    dateLabel: "Fri • 12:00 AM",
    subtitle: "Arrive by 12:30 • Table may be released after",
    imageHint: "Club promo image",
    ctaLabel: "Request to Book",
    metaLeft: "$1,500 min",
    metaRight: "Promoter verified",
  },
];

// --- Join Sections (User-created/hosted sections open to join)
export const joinableSections: DiscoverCard[] = [
  {
    id: "js_1",
    type: "USER_SECTION",
    title: "Join: Birthday Table @ Marquee",
    venueOrLocation: "Marquee",
    city: "NYC, NY",
    dateLabel: "Tonight • 11:00 PM",
    subtitle: "Need 2 more payers • Guest list open",
    imageHint: "Party image",
    ctaLabel: "Request to Join",
    metaLeft: "2 spots left",
    metaRight: "Guest list open",
  },
  {
    id: "js_2",
    type: "USER_SECTION",
    title: "Join: Table Split @ Pasha",
    venueOrLocation: "Pasha Lounge",
    city: "Atlanta, GA",
    dateLabel: "Sat • 12:00 AM",
    subtitle: "Down-payment $100 • 3/6 payers locked",
    imageHint: "Party image",
    ctaLabel: "Request to Join",
    metaLeft: "3/6 payers",
    metaRight: "IG verified host",
  },
];

// --- General Admission events
export const gaEvents: DiscoverCard[] = [
  {
    id: "ga_1",
    type: "GA_EVENT",
    title: "General Admission • Friday Night",
    venueOrLocation: "E11EVEN Miami",
    city: "Miami, FL",
    dateLabel: "Fri • 11:00 PM",
    subtitle: "Limited tickets • Fast entry option",
    imageHint: "Event image",
    ctaLabel: "Sign up",
    metaLeft: "$40+",
    metaRight: "Limited",
  },
  {
    id: "ga_2",
    type: "GA_EVENT",
    title: "General Admission • Rooftop Party",
    venueOrLocation: "Sky Lounge",
    city: "Atlanta, GA",
    dateLabel: "Sat • 10:30 PM",
    subtitle: "Dress code: upscale casual",
    imageHint: "Event image",
    ctaLabel: "Sign up",
    metaLeft: "$25+",
    metaRight: "New",
    badge: "New",
  },
];

// --- Local Experiences
export const localExperiences: DiscoverCard[] = [
  {
    id: "le_1",
    type: "LOCAL_EXPERIENCE",
    title: "Boat Day Split • 8 people",
    venueOrLocation: "Star Island Marina",
    city: "Miami, FL",
    dateLabel: "Sun • 1:00 PM",
    subtitle: "Bring your own drinks • Split cost evenly",
    imageHint: "Boat image",
    ctaLabel: "View details",
    metaLeft: "3 spots left",
    metaRight: "Group chat",
  },
  {
    id: "le_2",
    type: "LOCAL_EXPERIENCE",
    title: "Brunch Crew • 4 seats",
    venueOrLocation: "The Garden Room",
    city: "Atlanta, GA",
    dateLabel: "Sun • 12:30 PM",
    subtitle: "Prix fixe • Split bill",
    imageHint: "Brunch image",
    ctaLabel: "Request to Join",
    metaLeft: "2 spots left",
    metaRight: "Friends of friends",
  },
];

// --- My Plans (stub)
export const myPlans: DiscoverCard[] = [
  {
    id: "mp_1",
    type: "MY_PLAN",
    title: "My Plan: Table @ Pasha",
    venueOrLocation: "Pasha Lounge",
    city: "Atlanta, GA",
    dateLabel: "Sat • 12:00 AM",
    subtitle: "3/6 payers locked • Guest list open",
    imageHint: "Plan image",
    ctaLabel: "Open",
    metaLeft: "Open requests",
    metaRight: "Edit",
  },
];
