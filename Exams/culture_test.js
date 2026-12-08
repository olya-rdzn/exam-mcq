// ============================================================
//  ONE QUIZ = ONE FILE in the Exams/ folder.
// ============================================================
const QUIZ_TITLE = "Geography & Culture";
const QUIZ_SECONDS = 40;
const QUIZ_MUSIC = "";
const EXAM_QUESTIONS = [
  { id: 1,  question: "Capital of Indonesia", options: ["Kuala Lumpur", "Jakarta", "Bangkok", "Manila"], correctIndex: 1 },
  { id: 2,  question: "Capital of the USA", options: ["New York", "Los Angeles", "Washington, D.C.", "Chicago"], correctIndex: 2 },
  { id: 3,  question: "Capital of Kazakhstan", options: ["Almaty", "Bishkek", "Astana", "Tashkent"], correctIndex: 2 },
  { id: 4,  question: "Capital of India", options: ["Mumbai", "Kolkata", "Bangalore", "New Delhi"], correctIndex: 3 },
  { id: 5,  question: "Capital of Peru", options: ["Lima", "Quito", "La Paz", "Bogotá"], correctIndex: 0 },
  { id: 6,  question: "Flag: 🇷🇺 — Which country does this flag belong to?", options: ["Serbia", "Slovenia", "Slovakia", "Russia"], correctIndex: 3 },
  { id: 7,  question: "Flag: 🇮🇷 — Which country does this flag belong to?", options: ["Iraq", "Egypt", "Iran", "Syria"], correctIndex: 2 },
  { id: 8,  question: "Flag: 🇦🇺 — Which country does this flag belong to?", options: ["New Zealand", "Australia", "Fiji", "Tuvalu"], correctIndex: 1 },
  { id: 9,  question: "Flag: 🇰🇪 — Which country does this flag belong to?", options: ["Brazil", "Fiji", "Uganda", "Kenya"], correctIndex: 3 },
  { id: 10, question: "Flag: 🇰🇭 — Which country does this flag belong to?", options: ["Cambodia", "Thailand", "Laos", "Vietnam"], correctIndex: 0 },
  { id: 11, question: "In which US state is the Golden Gate Bridge?", options: ["Nevada", "Washington", "California", "Oregon"], correctIndex: 2 },
  { id: 12, question: "In which US state is Las Vegas?", options: ["California", "Arizona", "Texas", "Nevada"], correctIndex: 3 },
  { id: 13, question: "In which US state is Harvard University?", options: ["New York", "Massachusetts", "Pennsylvania", "Connecticut"], correctIndex: 1 },
  { id: 14, question: "What is the main river of Egypt?", options: ["Congo", "Niger", "Zambezi", "Nile"], correctIndex: 3 },
  { id: 15, question: "What is the main river of the United States?", options: ["Mississippi", "Colorado", "Missouri", "Hudson"], correctIndex: 0 },
  { id: 16, question: "What is a kalimba?", options: ["A drum", "A flute", "A thumb piano", "A string guitar"], correctIndex: 2 },
  { id: 17, question: "Where did the tango originate?", options: ["Brazil", "Argentina", "Spain", "Mexico"], correctIndex: 1 },
  { id: 18, question: "In which country is Samarkand?", options: ["Kazakhstan", "Turkmenistan", "Uzbekistan", "Tajikistan"], correctIndex: 2 },
  { id: 19, question: "What is kumis?", options: ["Fermented mare's milk", "A type of bread", "A meat dish", "A herbal tea"], correctIndex: 0 },
  { id: 20, question: "Where did the ukulele originate?", options: ["Iceland", "Morocco", "Nepal", "Hawaii"], correctIndex: 3 }
];