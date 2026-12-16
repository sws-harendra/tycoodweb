export interface CabBookingSubSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CabBookingStep {
  step: string;
  title: string;
  description: string;
  bullets?: string[];
}

export interface OtherCabServiceCard {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface CabCheckItem {
  title: string;
  description: string;
}

export interface CabDifferentiator {
  title: string;
  description: string;
}

export interface CabFaqItem {
  question: string;
  answer: string;
}

export const CAB_HERO = {
  eyebrow: "TYCOOD Cab Service • Patna, Bihar",
  title: "Cab Service in Patna for Local & Outstation Travel",
  paragraphs: [
    "Looking for a cab in Patna for local travel or an outstation journey? The type of cab you'll need really will depend on where you're going, how long you're going to be travelling, and whether you need a return. Some trips are purely local, others are going to another town or state.",
    "TYCOOD provides cab booking options for a variety of travel needs, including local cab booking, outstation travel, one-way and round trips. You can always share your travel requirements and ask for a suitable cab booking option whether you're looking to make a short trip around Patna or to go out of town.",
    "With TYCOOD's Cab Service in Patna, customers can look at a range of travel options from one location. The service is centred on cab booking enquiries from Patna, with travel requirements from Patna to various places in Bihar and indeed other parts of India being looked at on a route and availability basis.",
  ],
  primaryCta: { label: "Book a Cab", href: "/contact" },
  secondaryCta: { label: "Enquire Now", href: "/contact" },
};

export const CAB_SERVICE_OVERVIEW = {
  title: "Cab Booking Service in Patna",
  paragraphsBefore: [
    "Every cab booking requirement is different. A customer travelling within Patna may be looking for a cab for a local journey, whereas a customer travelling to another city may be looking for an outstation cab. Some customers will require a one way journey and others will want to go to a destination and then return after they've finished their work.",
    "TYCOOD offers a range of Cab Booking in Patna options to help the customer enquire based on their travel plans. You can select the type of journey you require and then provide the pickup location, destination, and date of travel for further details.",
    "Customers in Bihar looking for a Taxi Service in Patna could be doing it for all sorts of reasons - personal, family, business etc. Rather than just having one generic booking category, TYCOOD has created separate booking categories for different types of travel.",
  ],
  options: [
    "Local Cab Booking",
    "Outstation Cab Booking",
    "One-Way Cab Booking",
    "Round-Trip Cab Booking",
  ],
  paragraphsAfter: [
    "Customers looking for Cab Service in Bihar can also enquire about their route. For journeys outside of Bihar customers can simply state their destination and check the options for Cab Booking across India.",
    "The objective is straightforward: understand the customer journey first and then look at the right cab booking option.",
  ],
  cta: { label: "Explore Cab Booking Options", href: "#local-cab-booking" },
};

export const LOCAL_CAB_SECTION = {
  id: "local-cab-booking",
  title: "Local Cab Booking in Patna",
  intro: [
    "Travelling around Patna can be to all sorts of places and for all sorts of reasons. You may need to go to an office, to a meeting, to shop, to see family or just to do some personal work. In those circumstances, having a cab arranged for your local trip can be a very sensible thing to do.",
    "TYCOOD has Local Cab Booking for customers who need to get around in Patna. You can just provide your point of pickup, point of destination and your travel requirement and they'll be able to give you the details of the available booking options.",
  ],
  subsections: [
    {
      title: "Cab for Local Travel in Patna",
      paragraphs: [
        "A local trip may be as simple as travelling from one part of Patna to another. Sometimes, you may need to visit several places in a single day. The right cab booking option will depend on your travel plans and how many stops you need to make.",
        "Customers searching for cab booking near me can contact TYCOOD and share their travel requirements. You may need a cab to reach your office, visit a particular place or travel between different parts of the city.",
        "When you're enquiring, be very clear about your pick-up point and destination. Also let them know if you're after a one-off journey or whether you have some stops in mind. That way they have a proper understanding of what you require prior to any discussion of the booking taking place.",
      ],
    },
    {
      title: "Local Cab Booking for Family and Personal Travel",
      paragraphs: [
        "Not every city trip is work-related. There are trips for shopping, for family visits, for social visits, and all the other things that people do in their day-to-day lives.",
        "For such requirements, customers can enquire about local cabs depending on where they're going and when they're going. By providing the number of passengers and other relevant information as part of the enquiry, it will be possible to clarify the requirement.",
      ],
    },
    {
      title: "Local Cab Booking for Office and Business Travel",
      paragraphs: [
        "People in Patna will no doubt be required to travel to various places for meetings, client visits and the like. In some instances, it will be important to get to a number of different places on the day.",
        "A local cab booking enquiry can be used to allow the customer to discuss their transport requirement in advance. TYCOOD enables the customer to describe their intended journey and then look at the available booking options.",
      ],
    },
  ] satisfies CabBookingSubSection[],
  cta: { label: "Enquire for Local Cab", href: "/contact" },
};

export const OUTSTATION_CAB_SECTION = {
  id: "outstation-cab-booking",
  title: "Outstation Cab Booking from Patna",
  intro: [
    "Travelling outside Patna usually involves a bit more planning than a trip around the local city. You could be going to another town, to a different state, or you could be going to a destination for family, work, or purely personal reasons.",
    "TYCOOD has the option to enquire about Outstation Cab Service for customers travelling from Patna. The requirement to book will vary depending on the destination, distance of travel, date of departure, and whether it's a return journey.",
  ],
  subsections: [
    {
      title: "Outstation Cab Booking in Patna",
      paragraphs: [
        "Customers looking for outstation cab booking in Patna will have all sorts of reasons for travelling. One customer may be going to visit family in another city, another customer may be going for a business meeting, another may be going for a personal commitment, etc.",
        "Before you enquire, have your pickup point, destination and travel date all ready. Also let us know whether you require a one way journey or if you plan to return to Patna.",
        "For instance, a journey from Patna to another city might involve just a drop-off at the destination. If you're, however, intending to come back after your work is done, then you may well be looking at a round trip.",
        "Explaining all of that up front will help to avoid any confusion as to what type of cab booking you're after.",
      ],
    },
    {
      title: "Intercity Cab Booking from Patna",
      paragraphs: [
        "Intercity travel links Patna with various towns and cities. A cab may be required to visit relatives, attend an event, get to work, or for other personal reasons.",
        "The distance and route will of course vary from one destination to another, so you must provide the correct destination and travel details when making your booking enquiry.",
        "TYCOOD enables customers to ask about intercity cab requirements and to go through the various options available for their route.",
      ],
    },
    {
      title: "Outstation Cab Service Across India",
      paragraphs: [
        "Some trips go well beyond Bihar and involve a journey to other states. A customer on such a trip may well need to consider the total distance, the journey timetable and the return requirements before deciding on a cab booking.",
        "Customers looking for Outstation Cab Service across India can simply share their proposed route with TYCOOD to enquire about availability. The actual booking will be subject to destination, date of travel, and route.",
        "Whether you're looking at a trip to a neighbouring state or a longer road trip, providing full travel details helps to establish the booking requirement prior to confirmation.",
      ],
    },
  ] satisfies CabBookingSubSection[],
  cta: { label: "Enquire for Outstation Cab", href: "/contact" },
};

export const ONE_WAY_CAB_SECTION = {
  id: "one-way-cab-booking",
  title: "One-Way Cab Booking Service",
  intro: [
    "There are loads of scenarios where you'll just need a cab to get you to your destination. You might be moving to another city, you might be visiting family or you might be on a work trip with no intention of returning on the same booking.",
    "For this requirement, a one-way cab booking may well be the way to go. TYCOOD do provide one-way taxi booking options for customers who wish to enquire about travel from one point to another.",
  ],
  subsections: [
    {
      title: "One-Way Taxi Service in Patna",
      paragraphs: [
        "A one-way taxi service in Patna is the right choice when your trip begins in Patna and ends at some other destination, with no intention of returning on the same booking.",
        "For instance, you might be travelling to another city for work or moving to a different location. You may have already sorted your return travel once you've got to your destination.",
        "In those circumstances, you can actually enquire about a one-way cab from Patna. Just provide your pick-up point, drop-off point and date of travel so that the route and availability can be checked up.",
      ],
    },
    {
      title: "One-Way Outstation Cab Booking",
      paragraphs: [
        "One-way outstation travel could be to a nearby city, another district, or indeed a longer interstate route. The booking requirement will obviously be dependent on the distance and destination.",
        "A customer looking for a one-way outstation cab can give TYCOOD their journey details. It's very useful to be as specific as possible about the drop point rather than just the destination city, particularly if you're going to a particular address or area.",
        "Before you go ahead and book, make sure you've asked about the fare, the charges that apply, and any route conditions.",
      ],
    },
    {
      title: "When should you choose a one-way cab?",
      paragraphs: [
        "A one-way booking may be suitable in situations such as:",
      ],
      bullets: [
        "You're travelling from Patna to another city and you don't need a return cab.",
        "You're moving to another place.",
        "You've arranged your return journey separately.",
        "You need a cab to get to a particular destination for personal or business purposes.",
      ],
    },
  ] satisfies CabBookingSubSection[],
  closingNote:
    "The main point is to understand whether you need transportation only for the onward journey or for both onward and return travel.",
  cta: { label: "Book One-Way Cab", href: "/contact" },
};

export const ROUND_TRIP_CAB_SECTION = {
  id: "round-trip-cab-booking",
  title: "Round-Trip Cab Booking Service",
  intro: [
    "Sometimes getting to the destination is only one part of the journey. You may also need the cab to take you back to Patna after you've finished work, after an event, or just to spend some time at another place.",
    "For those travel plans, you can enquire about a Round Trip Cab with TYCOOD. That's for customers who want to plan both the onward and the return journey.",
  ],
  subsections: [
    {
      title: "Round-Trip Cab Service",
      paragraphs: [
        "A Round Trip Cab Service can be of use in the case where you already have a return travel plan. For example, you might be going to another city for a family function, a business meeting or just a visit and plan to be back in Patna afterwards.",
        "Rather than arranging two separate trips without having a full schedule in place, you could just ask about a return trip.",
        "Share your destination, your departure date, and your expected return date as part of the enquiry. Also let us know if you require the cab to wait at the destination or if the return journey will be at a later date.",
      ],
    },
    {
      title: "Round-Trip Cab Booking for Outstation Travel",
      paragraphs: [
        "An outstation round trip would normally be Patna to some other destination and back again after the work/visit has been completed.",
        "Customers booking a Round Trip Cab should provide the full journey details i.e. the pickup point, destination, departure date, expected return date, and any planned waiting time.",
        "The fare and booking terms will be dependent on the total distance, duration and route, so it's important to be aware of the applicable charges before confirming the booking.",
        "Customers wanting to book Round Trip Cab Service can talk to TYCOOD about their travel plans and find out what's available.",
      ],
    },
    {
      title: "When should you choose a round trip cab?",
      paragraphs: ["A round-trip booking may be worth considering when:"],
      bullets: [
        "You're travelling outside Patna and intend to return.",
        "You have a fixed return date after visiting another city.",
        "You're at a family function or social function.",
        "You need transport for a business visit with a return planned.",
        "You'd rather talk about the out and back together.",
      ],
    },
  ] satisfies CabBookingSubSection[],
  closingNote:
    "If you're looking for a Round Trip Car Rental in Patna, you can also look at the cab booking options available for your route.",
  cta: { label: "Enquire for Round-Trip Cab", href: "/contact" },
};

export const HOW_TO_BOOK_SECTION = {
  title: "How do you book a cab with TYCOOD?",
  intro: [
    "Making a cab booking enquiry is far easier if you've got your main journey details in mind. Before you get in touch with TYCOOD, work out where you're going, when you need the cab, and what type of booking you require for your journey.",
    "Follow these steps when you're making your enquiry:",
  ],
  steps: [
    {
      step: "01",
      title: "1. Share Your Pickup Location",
      description:
        "Start by giving us the location where you'd like the cab to pick you up. Give us the area, the city, or the exact pickup point so there's no ambiguity whatsoever as to where it's all going to start.",
    },
    {
      step: "02",
      title: "2. Provide Your Destination",
      description:
        "Share the full destination of your trip. For an outstation trip, please give the destination city/town and the specific area if you can.",
    },
    {
      step: "03",
      title: "3. Select Your Booking Type",
      description:
        "Choose the booking option according to your travel requirement. If you're not sure which one is right, then just explain your journey and ask about the available options.",
      bullets: [
        "Local cab booking",
        "Outstation cab booking",
        "One-way cab booking",
        "Round-trip cab booking",
      ],
    },
    {
      step: "04",
      title: "4. Mention Your Travel Date and Schedule",
      description:
        "Give us the date and expected time of pickup. If it's a round trip, then also provide your expected date of return and any planned time you'll be waiting.",
    },
    {
      step: "05",
      title: "5. Confirm Fare and Booking Details",
      description:
        "Before you book, ask for the applicable fare and check that you're clear on any additional charges. Confirm your pick-up point, destination, date of travel and all the other key bits of information.",
    },
  ] satisfies CabBookingStep[],
  cta: { label: "Start Your Cab Booking Enquiry", href: "/contact" },
};

export const CAB_BOOKING_STEPS = HOW_TO_BOOK_SECTION.steps.map((item) => ({
  ...item,
  stepNumber: item.step,
}));

export const OTHER_CAB_SERVICES_SECTION = {
  title: "Other Cab & Car Rental Services",
  intro: [
    "Other travel requirements of customers may be purely local or outstation. They may need to get to the airport, get to a rail station, get a vehicle to take them to work or to get a vehicle for a special occasion.",
    "TYCOOD also accepts enquiries for cab and car rental requirements of various kinds. Customers can look at the following services in accordance with their own requirements.",
  ],
  cards: [
    {
      title: "Airport Taxi Service",
      description:
        "Can be useful if you're catching a flight or returning to Patna after a trip. An Airport Taxi Service can get you from your home, your hotel or wherever you are to the airport. Just give us your flight details and your pick up/drop off location when you enquire.",
      image: "/images/cab/airport-cab.jpg",
      alt: "Airport Taxi Service in Patna",
    },
    {
      title: "Railway Station Cab Booking",
      description:
        "Getting to a railway station with your luggage or getting home after a train journey can require a bit of planning. With Railway Station Cab Booking, you can enquire about cab arrangements for station pick-ups and drop-offs.",
      image: "/images/cab/city-cab.jpg",
      alt: "Railway Station Cab Booking in Patna",
    },
    {
      title: "Corporate Cab Booking",
      description:
        "Business travel often involves office visits, client meetings, and the like. Corporate Cab Booking is an option for businesses and working professionals to enquire about cab arrangements for their travel.",
      image: "/images/cab/hero-cab.jpg",
      alt: "Corporate Cab Booking in Patna",
    },
    {
      title: "Wedding Car Rental",
      description:
        "Weddings and family functions invariably involve travel between homes, venues, hotels and the like. If you're looking for a wedding car rental, then you can obviously get in touch and ask about vehicle arrangements for your wedding and discuss your travel requirements in advance.",
      image: "/images/cab/hero-cab.jpg",
      alt: "Wedding Car Rental in Patna",
    },
    {
      title: "Monthly Car Rental",
      description:
        "Some customers will require a vehicle regularly rather than simply booking individual cabs for each journey. The Monthly Car Rental option is something to consider if you have ongoing vehicle requirements. You can enquire about the rental period, the usage required, and the various options available.",
      image: "/images/cab/city-cab.jpg",
      alt: "Monthly Car Rental in Patna",
    },
    {
      title: "Tourist Cab Service",
      description:
        "If you're planning a sightseeing trip or visiting some of the more popular tourist destinations, then a Tourist Cab Service can be of use. You can enquire of the service regarding cab arrangements for sightseeing, local tours, and visits to various tourist destinations in accordance with your own travel plans.",
      image: "/images/cab/outstation-cab.jpg",
      alt: "Tourist Cab Service from Patna",
    },
  ] satisfies OtherCabServiceCard[],
  cta: { label: "Enquire About Additional Cab Services", href: "/contact" },
};

export const PRE_BOOKING_CHECKS_SECTION = {
  title: "What to Check Before Confirming Your Cab Booking",
  intro:
    "A bit of planning before booking will go a long way to avoid any confusion later on. Whether you're travelling within Patna or to another state, you must get the details of your journey right.",
  items: [
    {
      title: "Confirm the Pickup and Drop Location",
      description:
        "Always give the correct pickup and drop-off details. For outstation trips in particular, you need to give the full destination so that the route can be properly understood.",
    },
    {
      title: "Understand the Applicable Fare",
      description:
        "Ask for the fare details before confirming your booking. Find out whether tolls, parking, state tax, driver charge etc. are included in the fare or are charged separately.",
    },
    {
      title: "Check the Travel Schedule",
      description:
        "Confirm the pick-up date and time. If it's a round trip, then confirm your return date and the likely amount of time you'll be waiting.",
    },
    {
      title: "Select the Correct Booking Type",
      description:
        "Choose between local, outstation, one-way and round trip depending on your actual travel plan. The correct type of booking will ensure your journey requirements are clear from the outset.",
    },
    {
      title: "Check Availability Before Making Final Plans",
      description:
        "A booking enquiry doesn't necessarily mean that a cab is confirmed. You'll always need to check route and date availability and get confirmation before you finalise your travel plans.",
    },
  ] satisfies CabCheckItem[],
};

export const DIFFERENTIATORS_SECTION = {
  title: "What Makes TYCOOD Different from Others?",
  items: [
    {
      title: "Multiple Cab Booking Options",
      description: "Local, outstation, one-way and round-trip.",
    },
    {
      title: "Transparent Pricing",
      description: "Clear fare and additional charge details.",
    },
    {
      title: "24/7 Availability",
      description: "Cab booking assistance around the clock.",
    },
    {
      title: "Verified Drivers",
      description: "Drivers checked through a verification process.",
    },
    {
      title: "Dedicated Support",
      description: "Help with booking and travel enquiries.",
    },
    {
      title: "Wide Route Coverage",
      description: "Patna, Bihar and other destinations.",
    },
  ] satisfies CabDifferentiator[],
};

export const CAB_FAQS: CabFaqItem[] = [
  {
    question: "1. How do I book a cab in Patna?",
    answer:
      "You can enquire about a cab booking with TYCOOD by providing your pick-up point, destination, travel date, and type of booking (local/outstation, one way/round trip). You'll be able to check availability and fare before you go ahead and book.",
  },
  {
    question: "2. Does TYCOOD provide local cab booking in Patna?",
    answer:
      "TYCOOD has local cab booking options for customers travelling around Patna. Just let us know your pick-up point, destination, and requirement, and we'll look at what's available.",
  },
  {
    question: "3. Can I book an outstation cab from Patna?",
    answer:
      "Customers travelling out of Patna can enquire as to what cab options are available. Just provide your destination, travel date, and expected return date (if applicable) and we'll look at the appropriate booking arrangement.",
  },
  {
    question: "4. Does TYCOOD offer one-way cab booking?",
    answer:
      "TYCOOD offers one-way cab booking options for customers who wish to travel from one point to another without having to arrange a return under the same booking. Simply share your route and travel date to check availability.",
  },
  {
    question:
      "5. What's the difference between a one-way and a return (round trip) cab booking?",
    answer:
      "A one-way booking is normally for travel from the pick-up point to the destination. A round trip booking includes the return leg as part of the booking. You'll want to select one-way if you only require transport for the outward journey and round trip if you require it for both the outward and return journeys.",
  },
  {
    question: "6. Can I book a cab from Patna to another state?",
    answer:
      "You can enquire about cab booking options for inter-state trips from Patna. Just let us know your destination, travel date, and full itinerary with TYCOOD, and we'll check route availability and possible booking options.",
  },
  {
    question: "7. How do I check the cab booking charges?",
    answer:
      "The fare will vary according to route, distance, type of booking and all other applicable costs. Please provide your full journey details and ask for a full fare breakdown prior to booking.",
  },
  {
    question: "8. Should I book an outstation cab in advance?",
    answer:
      "It's advisable to enquire in advance if your travel date is fixed. That way you have the opportunity to discuss the route, the timing of the journey, availability and fare before you go ahead and book.",
  },
];

export const BIHAR_CAB_ROUTES_SECTION = {
  title: "Cab Services from Patna to Major Cities in Bihar",
  description:
    "Planning a journey from Patna to another city in Bihar? TYCOOD offers cab service enquiries for different destinations across the state. Whether you are travelling for personal work, a family visit, or a business requirement, you can enquire about a one-way or round-trip cab according to your travel plans.",
  gridTitle: "Our Patna to Bihar City Cab Services",
  badgeText: "Enquire about cab services from Patna to major cities in Bihar.",
  routes: [
    "Patna to Araria Cab Service",
    "Patna to Arrah Cab Service",
    "Patna to Arwal Cab Service",
    "Patna to Aurangabad Cab Service",
    "Patna to Banka Cab Service",
    "Patna to Begusarai Cab Service",
    "Patna to Bettiah Cab Service",
    "Patna to Bhabua Cab Service",
    "Patna to Bhagalpur Cab Service",
    "Patna to Bihar Sharif Cab Service",
    "Patna to Buxar Cab Service",
    "Patna to Chhapra Cab Service",
    "Patna to Darbhanga Cab Service",
    "Patna to Gaya Cab Service",
    "Patna to Gopalganj Cab Service",
    "Patna to Hajipur Cab Service",
    "Patna to Jamui Cab Service",
    "Patna to Jehanabad Cab Service",
    "Patna to Katihar Cab Service",
    "Patna to Khagaria Cab Service",
    "Patna to Kishanganj Cab Service",
    "Patna to Lakhisarai Cab Service",
    "Patna to Madhepura Cab Service",
    "Patna to Madhubani Cab Service",
    "Patna to Motihari Cab Service",
    "Patna to Munger Cab Service",
    "Patna to Muzaffarpur Cab Service",
    "Patna to Nawada Cab Service",
    "Patna to Purnia Cab Service",
    "Patna to Saharsa Cab Service",
    "Patna to Samastipur Cab Service",
    "Patna to Sasaram Cab Service",
    "Patna to Sheikhpura Cab Service",
    "Patna to Sheohar Cab Service",
    "Patna to Sitamarhi Cab Service",
    "Patna to Siwan Cab Service",
    "Patna to Supaul Cab Service",
  ],
  cta: { label: "Enquire for Your Route", href: "/contact" },
};

export const FINAL_CTA_SECTION = {
  title: "Plan Your Next Journey with TYCOOD",
  paragraphs: [
    "Whether you need a cab for a local trip, an outstation trip or a trip you're planning to return on, the first step is to let TYCOOD know your travel requirements.",
    "Choose the type of booking that best fits your journey, enter your pick-up and destination details, and ask about the available cab options. Confirm the fare, the times of travel and the booking terms before commencing your journey.",
    "For cab service in Patna, TYCOOD has options for booking local, outstation, one-way, and return trips.",
  ],
  primaryCta: { label: "Book a Cab Now", href: "/contact" },
  secondaryCta: { label: "Contact TYCOOD", href: "/contact" },
};
