export const clientReviews = [
  { id: 1, country: "United Kingdom 🇬🇧", name: "jx_wang", review: "Smooth communication and a pleasant collaboration experience." },
  { id: 2, country: "USA 🇺🇸", name: "kmthewriter", review: "Great work." },
  { id: 3, country: "USA 🇺🇸", name: "energylife805", review: "Great communication. Great service. Highly recommended for incredible work ethic and perseverance to get the style and quality to the level needed." },
  { id: 4, country: "USA 🇺🇸", name: "energylife805", review: "Great seller. Great communication. Solid attention to detail. I appreciate the level of communication and patience to do things the right way." },
  { id: 5, country: "Switzerland 🇨🇭", name: "obeno12", review: "Very fast and efficace . nice work he do evry think i want." },
  { id: 6, country: "Kuwait 🇰🇼", name: "thall", review: "Really the best, fast, honest, and talanted." },
  { id: 7, country: "Nigeria 🇳🇬", name: "qualityservice1", review: "Amazing job... professional and always available.highly recommended." },
  { id: 8, country: "USA 🇺🇸", name: "oseinti846", review: "The best designer so far. Easy to work with and adjust to budgeting. He is so good at turning ideas into a framework." },
  { id: 9, country: "Australia 🇦🇺", name: "khahuynh2000", review: "Very quick and professional." },
  { id: 10, country: "USA 🇺🇸", name: "nabornoe98", review: "Great experience, final delivery was smooth and clean." },
  { id: 11, country: "South Africa 🇿🇦", name: "gillithekid", review: "Easy to work with." },
  { id: 12, country: "Hong Kong 🇭🇰", name: "liketheporther", review: "Nice and easy to work with." },
  { id: 13, country: "Romania 🇷🇴", name: "alexolaru", review: "Best value for your money." },
  { id: 14, country: "USA 🇺🇸", name: "kyleglasser", review: "This was the best person I could have chosen!" },
  { id: 15, country: "USA 🇺🇸", name: "amaykataria", review: "Extremely professional, went out of the way to deliver the best work. Highly suggest to work with this person." },
  { id: 16, country: "USA 🇺🇸", name: "a7md98", review: "It was great working with Asi. He is professional, polite and works hard to meet your requirements. Totally recommend." },
  { id: 17, country: "USA 🇺🇸", name: "cleansciencelab", review: "Took instructions wells and had good design input." },
  { id: 18, country: "USA 🇺🇸", name: "kianabrown983", review: "He is THE BEST !!!! I love it !! He took his time and made sure I was happy 😊" },
  { id: 19, country: "Germany 🇩🇪", name: "toddfred", review: "Great designer. Detail oriented." },
  { id: 20, country: "Canada 🇨🇦", name: "brucebruce423", review: "Asi delivery of our website UI is phenomenal we are very pleased with the final product. Bravo Zulu!" },
  { id: 21, country: "Serbia 🇷🇸", name: "darko786", review: "Asivix did an excellent job on my UI/UX design. His creativity and attention to detail were impressive. Highly recommend!" },
  { id: 22, country: "Slovakia 🇸🇰", name: "peter_bovlk", review: "One of best designers I have ever had. Excelent work without any problems." },
  { id: 23, country: "Switzerland 🇨🇭", name: "killasilk", review: "Awesome delivery, perfect attention to details of the project and delivery before the deadline!" },
  { id: 24, country: "USA 🇺🇸", name: "marvinmcquilkin", review: "Great communication and went above and beyond with the design and programming. A pleasure to work with." },
  { id: 25, country: "United Kingdom 🇬🇧", name: "rsm_004", review: "Working with Asivix was a delightful experience, his professionalism and dedication in UX design exceeded all expectations. Offering unlimited revisions to ensure satisfaction." },
  { id: 26, country: "Ghana 🇬🇭", name: "andyrocady", review: "He is always ready to work and keeps in constant communication to get the job done. Highly recomended." }
];

// Longitude, Latitude pairs
export const COUNTRY_COORDS = {
  "USA": [-95.7129, 37.0902],
  "United Kingdom": [-3.4360, 55.3781],
  "Switzerland": [8.2275, 46.8182],
  "Kuwait": [47.4818, 29.3117],
  "Nigeria": [8.6753, 9.0820],
  "Australia": [133.7751, -25.2744],
  "South Africa": [22.9375, -30.5595],
  "Hong Kong": [114.1095, 22.3964],
  "Romania": [24.9668, 45.9432],
  "Germany": [10.4515, 51.1657],
  "Canada": [-106.3468, 56.1304],
  "Serbia": [21.0059, 44.0165],
  "Slovakia": [19.6990, 48.6690],
  "Ghana": [-1.0232, 7.9465],
  "New Zealand": [174.8860, -40.9006],
  "Mexico": [-102.5528, 23.6345],
  "Peru": [-75.0152, -9.1900],
  "Netherlands": [5.2913, 52.1326],
  "Saudi Arabia": [45.0792, 23.8859],
  "UAE": [53.8478, 23.4241],
  "Vietnam": [108.2772, 14.0583],
  "Malaysia": [101.9758, 4.2105],
  "Indonesia": [113.9213, -0.7893]
};

// 2-Letter ISO Codes for flagcdn.com
export const COUNTRY_ISOS = {
  "USA": "us",
  "United Kingdom": "gb",
  "Switzerland": "ch",
  "Kuwait": "kw",
  "Nigeria": "ng",
  "Australia": "au",
  "South Africa": "za",
  "Hong Kong": "hk",
  "Romania": "ro",
  "Germany": "de",
  "Canada": "ca",
  "Serbia": "rs",
  "Slovakia": "sk",
  "Ghana": "gh",
  "New Zealand": "nz",
  "Mexico": "mx",
  "Peru": "pe",
  "Netherlands": "nl",
  "Saudi Arabia": "sa",
  "UAE": "ae",
  "Vietnam": "vn",
  "Malaysia": "my",
  "Indonesia": "id"
};

// Helper function to extract country name string without flag emojis
export const getCleanCountryName = (countryString) => {
  if (!countryString) return "";
  // Removes all flag emojis (regional indicator symbols)
  return countryString.replace(/[\u{1F1E6}-\u{1F1FF}]+/gu, '').trim();
};
