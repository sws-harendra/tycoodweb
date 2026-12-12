import type { FaqItem } from "@/types";

export const HERO_HIGHLIGHTS = [
  { label: "Local Transport\nin Patna", key: "local" },
  { label: "Outstation\nTransportation", key: "outstation" },
  { label: "Commercial\nTransport", key: "commercial" },
  { label: "All India\nTransportation", key: "india" },
] as const;

export const HERO_LEAD_PARAGRAPHS = [
  "Finding the right truck for goods transportation should be simple and convenient. Whether you are a business owner moving products, a supplier delivering materials or an individual looking to transport goods, choosing the right vehicle is an important part of the process. You need a suitable truck, a clear transportation route and a booking arrangement that matches your requirements.",
  "Tycood provides a platform to enquire about Online Truck Booking & Transportation for different types of goods and commercial transportation needs. Based in Patna, Bihar, Tycood caters to customers looking for local, outstation and long-distance truck transportation options.",
  "From regular commercial goods and business supplies to industrial materials, construction products and heavy cargo, different types of trucks may be required for different loads. Customers can share their pickup location, delivery destination, cargo details and preferred vehicle type to discuss suitable transportation options.",
  "Whether you need a truck for goods movement within Patna, transportation to another district in Bihar or a longer route across India, Tycood makes it convenient to start your truck booking enquiry.",
];

export const OVERVIEW_PARAGRAPHS = [
  "Arranging a truck involves more than simply choosing a vehicle. You need to consider the type of goods, total quantity, approximate weight, delivery location and the distance to be covered. Selecting a suitable vehicle according to these requirements can make the transportation process more organised.",
  "With Online Truck Booking, customers can enquire about different vehicle options without having to search for transportation arrangements one by one. Whether you are moving business stock, supplying products to distributors or transporting materials to another location, sharing the right information helps identify a suitable transport option.",
  "Tycood helps customers discuss their Goods Transportation Services requirements for different types of cargo. You can provide details about your goods, pickup point, destination and preferred truck type to begin the enquiry process.",
  "A dependable Truck Transportation Service should also involve clear communication about vehicle availability, freight charges, route details and delivery arrangements. Before confirming your booking, discuss these details with the transport provider so that you understand the complete transportation arrangement.",
  "From individual goods movement to regular business transportation needs, the right truck selection starts with understanding what you need to transport.",
];

export const WHY_BOOK_QUICK_POINTS = [
  "Discuss suitable truck options",
  "Transparent freight and route details",
  "Local, outstation and long-distance service",
  "For business, commercial and heavy goods",
  "Support for regular transportation needs",
];

export const REQUIREMENT_SERVICES = [
  {
    key: "local",
    title: "Local Transport Services in Patna",
    paragraphs: [
      "Businesses and individuals often need vehicles to move goods between shops, warehouses, markets, distributors and other locations within the city. Local Transport Services in Patna can be useful for these types of movements.",
      "Whether you are shifting business stock, delivering products to a customer or moving materials from one location to another, the truck requirement will depend on the quantity and type of goods.",
      "While making an enquiry, share the exact pickup and delivery addresses, approximate load and any loading or unloading requirements. These details help in discussing a suitable transportation option.",
    ],
  },
  {
    key: "outstation",
    title: "Outstation Transport Services",
    paragraphs: [
      "Goods transportation is not always limited to one city. Businesses regularly need to send products, stock and materials to other towns, districts and states. Outstation Transport Services help customers enquire about vehicles for these longer-distance movements.",
      "The destination, route, load size and nature of the goods are important when planning an outstation journey. Customers should provide the complete delivery location along with their cargo details to discuss the suitable truck and transportation arrangement.",
    ],
  },
  {
    key: "commercial",
    title: "Commercial Transport Services",
    paragraphs: [
      "Businesses need transportation for different purposes, including moving products from suppliers, delivering stock to distributors and transferring goods between warehouses. Commercial Transport Services are suitable for discussing such business-related transportation needs.",
      "Whether you need to move wholesale products, packaged goods, business supplies or large commercial consignments, the vehicle should be selected according to the actual goods and transportation requirements.",
    ],
  },
  {
    key: "heavy",
    title: "Heavy Goods Transport",
    paragraphs: [
      "Some consignments require vehicles designed to carry larger or heavier loads. Heavy goods transport may include industrial equipment, machinery, metal products, bulk materials and other heavy cargo.",
      "For these requirements, the weight and dimensions of the goods are particularly important. Customers should provide accurate load information and discuss any special loading or unloading requirements before selecting a vehicle.",
    ],
  },
] as const;

export const TRUCK_VISUAL_CARDS = [
  {
    name: "16 Wheeler Truck",
    shortDesc: "Suitable for large volume and heavy loads",
    image: "/images/trucks/truck-16-wheeler.jpg",
    alt: "16 wheeler multi-axle heavy cargo truck with tarpaulin cover",
    anchor: "#truck-16-wheeler",
  },
  {
    name: "18 Wheeler Truck",
    shortDesc: "Ideal for long-distance and bulk transportation",
    image: "/images/trucks/truck-18-wheeler.jpg",
    alt: "18 wheeler container semi-trailer truck",
    anchor: "#truck-18-wheeler",
  },
  {
    name: "22 Wheeler Truck",
    shortDesc: "For heavy and high-capacity consignments",
    image: "/images/trucks/truck-22-wheeler.jpg",
    alt: "22 wheeler high-capacity white container truck",
    anchor: "#truck-22-wheeler",
  },
  {
    name: "Trailer Truck",
    shortDesc: "Used for oversized and special cargo",
    image: "/images/trucks/truck-trailer.jpg",
    alt: "Heavy-duty flatbed trailer truck for oversized cargo",
    anchor: "#truck-trailer",
  },
  {
    name: "Full Truck Load (FTL)",
    shortDesc: "Dedicated truck for single consignee cargo",
    image: "/images/trucks/truck-ftl.jpg",
    alt: "Full Truck Load rigid box cargo truck",
    anchor: "#ftl-services",
  },
] as const;

export const TRUCK_DETAILED_SPECS = [
  {
    id: "truck-16-wheeler",
    title: "16 Wheeler Truck Booking (16 Chakka Truck)",
    tag: "Bulk & Heavy Load",
    paragraphs: [
      "Customers looking for 16 Wheeler Truck Booking may need a larger commercial vehicle for transporting substantial quantities of goods. Many customers also search for this vehicle using the term 16 Chakka Truck.",
      "A 16-wheeler can be considered for certain bulk and heavy-load transportation requirements, depending on its configuration, permitted carrying capacity and the type of goods.",
      "Before booking, share the approximate weight and dimensions of your consignment, along with the pickup and delivery locations. This helps determine whether the vehicle is suitable for your transportation requirement.",
    ],
  },
  {
    id: "truck-18-wheeler",
    title: "18 Wheeler Truck Booking (18 Chakka Truck)",
    tag: "Medium & Long Distance",
    paragraphs: [
      "18 Wheeler Truck Booking is another option customers may enquire about when transporting larger consignments over medium or long distances. The same vehicle is commonly searched for as an 18 Chakka Truck.",
      "The suitability of an 18-wheeler depends on its body type, load capacity, route and the nature of the goods being transported. Customers should provide their complete load details before selecting this vehicle.",
      "This helps avoid choosing a truck that may not be appropriate for the actual cargo or delivery location.",
    ],
  },
  {
    id: "truck-22-wheeler",
    title: "22 Wheeler Truck Booking (22 Chakka Truck)",
    tag: "High-Capacity Freight",
    paragraphs: [
      "For certain large-volume and heavy transportation requirements, customers may enquire about 22 Wheeler Truck Booking. It is also commonly referred to as a 22 Chakka Truck.",
      "The vehicle requirement depends on factors such as total cargo weight, dimensions, road conditions and loading arrangements. It is important to confirm the actual permitted capacity rather than selecting a vehicle based only on the number of wheels.",
      "Share the goods details and route to discuss a suitable transportation option.",
    ],
  },
  {
    id: "truck-trailer",
    title: "Trailer Truck Transport",
    tag: "Oversized & Machinery",
    paragraphs: [
      "Some goods cannot be transported conveniently using a regular goods truck. Long, wide, oversized or unusually shaped cargo may require a suitable trailer arrangement.",
      "Trailer truck transport can be considered for certain heavy equipment, machinery, structural materials and oversized consignments. The dimensions and weight of the cargo are important when selecting the right trailer.",
      "Customers should share accurate measurements and explain the loading and unloading requirements. Route suitability and any necessary permissions should also be checked before finalising the transportation arrangement.",
    ],
  },
] as const;

export const FTL_PARAGRAPHS = [
  "When a customer needs an entire truck for a single consignment, Full Truck Load Transport can be a suitable option.",
  "Full Truck Load, commonly known as FTL, refers to a transportation arrangement in which the truck is booked for one customer's goods instead of combining multiple customers' consignments in the same vehicle.",
  "This option is generally considered by businesses that need to move larger quantities of products, stock, raw materials or commercial supplies. It may also be suitable when a customer prefers a dedicated vehicle for a particular transportation requirement.",
  "For example, a business transferring goods between two warehouses may prefer a full truck rather than splitting the consignment into multiple smaller movements. Similarly, suppliers moving large quantities of products to distributors may enquire about FTL transportation.",
  "The right arrangement depends on the quantity of goods, available truck capacity, pickup and delivery locations and overall transportation cost.",
];

export const FTL_REQUIRED_DETAILS = [
  "Pickup and delivery locations.",
  "Type and approximate quantity of goods.",
  "Total weight and dimensions of the cargo.",
  "Preferred truck type.",
  "Expected transportation date.",
];

export const ROUTE_SECTIONS = [
  {
    key: "interstate",
    badge: "Interstate • Bihar & Other States",
    title: "Interstate Truck Transportation",
    paragraphs: [
      "Businesses often need to transport products and materials across state boundaries. Interstate Truck Transportation is useful for customers planning goods movement between different states.",
      "The transportation requirement depends on the route, cargo type, truck capacity and delivery location. Customers should provide the complete origin and destination details so that the suitable arrangement can be discussed.",
      "Before confirming an interstate booking, it is also important to discuss the expected schedule, applicable transportation charges and any documentation requirements related to the goods.",
    ],
  },
  {
    key: "all-india",
    badge: "Pan India • Nationwide",
    title: "All India Truck Transportation Services",
    paragraphs: [
      "For businesses dealing with suppliers, customers and distributors in different parts of the country, All India Transport Services can be an important requirement.",
      "Customers looking for Nationwide Transportation Services can share their pickup and delivery locations to enquire about possible transportation arrangements.",
      "Vehicle availability may differ depending on the location, route, cargo type and booking date. Therefore, route and availability details should always be confirmed before making a final commitment.",
    ],
  },
  {
    key: "road",
    badge: "Commercial Road Freight",
    title: "Road Transport Services",
    paragraphs: [
      "Road transportation is widely used for moving commercial products, business stock, industrial supplies and other goods between different locations.",
      "Road Transport Services offer a practical option for customers who need to move goods using commercial trucks and other suitable vehicles.",
      "The right Road transport service depends on the route, vehicle type, cargo dimensions and accessibility of the pickup and delivery points. Sharing these details during the enquiry helps in discussing the most suitable option.",
    ],
  },
] as const;

export const PATNA_ENQUIRY_DETAILS = [
  "Pickup and delivery address.",
  "Type of goods being transported.",
  "Approximate weight and quantity.",
  "Preferred truck type.",
  "Expected transportation date.",
];

export const GOODS_CATEGORIES = [
  {
    key: "industrial",
    title: "Industrial Goods & Raw Materials",
    paragraphs: [
      "Industrial transportation may include factory supplies, raw materials, production components, packaged materials and goods being moved between manufacturing units, warehouses and distribution locations.",
      "The vehicle requirement depends on the quantity, packaging and nature of the materials. Any special loading or handling requirements should be discussed before the booking.",
    ],
  },
  {
    key: "construction",
    title: "Construction Materials",
    paragraphs: [
      "Construction projects regularly require the movement of different building materials from suppliers and storage locations to project sites.",
      "These may include cement, sand, bricks, aggregates, tiles, pipes and other construction supplies. The quantity, weight and accessibility of the delivery location should be considered when arranging transportation.",
    ],
  },
  {
    key: "steel",
    title: "Steel, Iron & Metal Products",
    paragraphs: [
      "Steel rods, iron products, metal sheets, structural sections and other metal materials may require suitable truck space and loading arrangements.",
      "For long or heavy metal products, customers should share the dimensions and weight of the cargo before choosing a vehicle.",
    ],
  },
  {
    key: "machinery",
    title: "Machinery & Industrial Equipment",
    paragraphs: [
      "Industrial machinery and equipment often require careful transportation because of their size, weight and handling requirements.",
      "These consignments may include machine parts, factory equipment, production machinery and other heavy items. Customers should provide accurate measurements and explain whether special loading or unloading equipment will be required.",
    ],
  },
  {
    key: "commercial",
    title: "Commercial & Packaged Goods",
    paragraphs: [
      "Commercial transportation includes the movement of products and supplies used by retailers, wholesalers, distributors and other businesses.",
      "Examples include cartons, packaged products, furniture, appliances, wholesale stock and general business supplies. The number of packages, approximate weight and stacking requirements can help determine the suitable vehicle.",
    ],
  },
  {
    key: "agriculture",
    title: "Agricultural Goods & Bulk Materials",
    paragraphs: [
      "Agricultural goods may include grains, seeds, agricultural produce and other bulk materials that need transportation between farms, warehouses, markets and processing locations.",
      "The packaging and loading method should be mentioned when making the booking enquiry.",
    ],
  },
  {
    key: "oversized",
    title: "Heavy & Oversized Cargo",
    paragraphs: [
      "Some cargo requires more planning because of its weight, length, width or height. Heavy machinery, large equipment and oversized materials may require a specific vehicle or trailer arrangement.",
      "Customers should share accurate dimensions and weight details so that the vehicle and route requirements can be reviewed.",
    ],
  },
] as const;

export const WHY_CHOOSE_REASONS = [
  {
    label: "Multiple Truck Options",
    description:
      "Discuss different truck types according to the weight, quantity and dimensions of your goods.",
  },
  {
    label: "Local and Outstation Requirements",
    description:
      "Share requirements for transportation within Patna, other locations in Bihar and longer-distance routes.",
  },
  {
    label: "Commercial Goods Movement",
    description:
      "Enquire about vehicles for business stock, packaged products, bulk materials and other commercial consignments.",
  },
  {
    label: "Heavy Cargo Requirements",
    description: "Discuss suitable vehicle options for larger or heavier goods.",
  },
  {
    label: "Convenient Enquiry Process",
    description:
      "Share your basic transportation details to get the booking discussion started.",
  },
];

export const BOOKING_STEPS = [
  {
    stepNumber: "Step 1",
    title: "Step 1 – Share Your Pickup and Delivery Locations",
    shortLabel: "1. Share\nLocation",
    description:
      "Start by providing the complete pickup and delivery addresses. Mention any nearby landmark or location detail that can help identify the exact point.",
  },
  {
    stepNumber: "Step 2",
    title: "Step 2 – Provide Your Goods Information",
    shortLabel: "2. Goods\nInformation",
    description:
      "Explain what you need to transport. Mention the type of goods, approximate weight, total quantity and dimensions. If the cargo is fragile, oversized or requires special handling, include those details as well.",
  },
  {
    stepNumber: "Step 3",
    title: "Step 3 – Discuss the Truck Requirement",
    shortLabel: "3. Discuss\nTruck Type",
    description:
      "Share your preferred vehicle type, such as a 16-wheeler, 18-wheeler, 22-wheeler or trailer. If you are unsure about the right vehicle, provide the load information first and discuss a suitable option.",
  },
  {
    stepNumber: "Step 4",
    title: "Step 4 – Confirm Availability and Transportation Charges",
    shortLabel: "4. Charges &\nAvailability",
    description:
      "Before finalising the booking, discuss the vehicle, route, freight charges, expected schedule and any loading or unloading responsibilities. Make sure the important terms are clear.",
  },
  {
    stepNumber: "Step 5",
    title: "Step 5 – Confirm Your Booking",
    shortLabel: "5. Confirm\nBooking",
    description:
      "Once the required details and terms have been agreed upon, follow the booking instructions provided by Tycood. Keep the booking and contact information available for future reference.",
  },
] as const;

export const ONLINE_TRUCK_FAQS: FaqItem[] = [
  {
    question: "How can I book a truck online with Tycood?",
    answer:
      "You can start by sharing your pickup and delivery locations, goods details, approximate weight and preferred truck type through Tycood's booking enquiry option. Vehicle availability, transportation charges and other booking terms should be confirmed before finalising the arrangement.",
  },
  {
    question: "Does Tycood provide truck booking services in Patna?",
    answer:
      "Tycood is based in Patna, Bihar. Customers looking for truck booking and Local Transport Services in Patna can share their pickup and delivery details to enquire about a suitable transportation option.",
  },
  {
    question: "Can I enquire about truck transportation outside Bihar?",
    answer:
      "Customers can share their outstation and other-state transportation requirements for review. For longer routes, provide the complete origin and destination details so that the route and vehicle availability can be checked.",
  },
  {
    question: "What types of trucks can I enquire about?",
    answer:
      "Customers can mention their requirement for 16-wheeler, 18-wheeler, 22-wheeler and trailer trucks. The suitable vehicle depends on the weight, dimensions and nature of the goods, along with the route and loading conditions.",
  },
  {
    question: "What is Full Truck Load transportation?",
    answer:
      "Full Truck Load, also known as FTL, is an arrangement in which a truck is booked for one customer's consignment. It is often considered for larger loads or when a dedicated vehicle is required for goods transportation.",
  },
  {
    question: "What details are required to book a truck?",
    answer:
      "You should provide the pickup and delivery addresses, goods description, approximate weight, quantity, dimensions and preferred transportation date. Mention any special loading, unloading or handling requirements as well.",
  },
  {
    question: "How do I find a transport service near me?",
    answer:
      "Search for transportation options using your current location or the area from which your goods need to be picked up. Then share your exact pickup and delivery addresses with the transport provider to check suitable vehicle availability.",
  },
];

export const PAN_INDIA_CITY_COLUMNS: readonly (readonly string[])[] = [
  [
    "Patna",
    "Itanagar",
    "Guwahati",
    "Raipur",
    "Panaji",
    "Ranchi",
    "Imphal",
    "Aizawl",
    "Bhubaneswar",
    "Agartala",
  ],
  [
    "Ahmedabad",
    "Mumbai",
    "Kolkata",
    "Indore",
    "Bengaluru",
    "Hyderabad",
    "Shillong",
    "Dimapur",
    "Gurugram",
  ],
  [
    "Jaipur",
    "Lucknow",
    "Dehradun",
    "Vijayawada",
    "Chennai",
    "Kochi",
    "Ludhiana",
    "Gangtok",
    "Baddi",
  ],
];
