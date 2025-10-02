// Mock detailed questions for the review page
const mockDetailedQuestions = [
  {
    id: 1,
    questionNumber: 1,
    title: "Circular Motion and Acceleration",
    questionText: "A particle moves in a circular path with constant speed. What is the nature of its acceleration?",
    subject: "Physics",
    topic: "Mechanics",
    difficulty: "Medium",
    estimatedTime: 3,
    isPremium: false,
    options: [
      { text: "Zero", isCorrect: false, analysis: "Incorrect - acceleration is not zero in circular motion" },
      { text: "Constant", isCorrect: false, analysis: "Incorrect - direction changes continuously" },
      { text: "Variable", isCorrect: false, analysis: "Incorrect - magnitude is constant" },
      { text: "Centripetal", isCorrect: true, analysis: "Correct - directed towards the center" },
    ],
    correctOption: 4,
  },
  {
    id: 2,
    questionNumber: 2,
    title: "Dimensional Formula for Power",
    questionText: "What is the dimensional formula for power?",
    subject: "Physics",
    topic: "Units and Measurements",
    difficulty: "Easy",
    estimatedTime: 2,
    isPremium: false,
    options: [
      { text: "[ML²T⁻³]", isCorrect: true, analysis: "Correct - Power = Work/Time" },
      { text: "[ML²T⁻²]", isCorrect: false, analysis: "This is the formula for work/energy" },
      { text: "[MLT⁻³]", isCorrect: false, analysis: "Incorrect dimensions" },
      { text: "[ML²T⁻¹]", isCorrect: false, analysis: "Incorrect time dimension" },
    ],
    correctOption: 1,
  },
  {
    id: 3,
    questionNumber: 3,
    title: "Newton's Laws of Motion",
    questionText: "A body of mass 5kg is acted upon by a net force of 10N. What is its acceleration?",
    subject: "Physics",
    topic: "Laws of Motion",
    difficulty: "Easy",
    estimatedTime: 2,
    isPremium: false,
    options: [
      { text: "1 m/s²", isCorrect: false, analysis: "Check F = ma again" },
      { text: "2 m/s²", isCorrect: true, analysis: "Correct - a = F/m = 10/5 = 2 m/s²" },
      { text: "5 m/s²", isCorrect: false, analysis: "You've reversed mass and force" },
      { text: "50 m/s²", isCorrect: false, analysis: "You've multiplied instead of dividing" },
    ],
    correctOption: 2,
  },
  {
    id: 4,
    questionNumber: 4,
    title: "Kinetic Energy",
    questionText: "A body of mass 2kg is moving with velocity 10 m/s. What is its kinetic energy?",
    subject: "Physics",
    topic: "Work and Energy",
    difficulty: "Medium",
    estimatedTime: 3,
    isPremium: false,
    options: [
      { text: "20 J", isCorrect: false, analysis: "Don't forget the ½ in the formula" },
      { text: "100 J", isCorrect: true, analysis: "Correct - KE = ½mv² = ½(2)(10)² = 100 J" },
      { text: "200 J", isCorrect: false, analysis: "You forgot the ½ coefficient" },
      { text: "50 J", isCorrect: false, analysis: "Check your calculation" },
    ],
    correctOption: 2,
  },
  {
    id: 5,
    questionNumber: 5,
    title: "Thermodynamics First Law",
    questionText:
      "In a thermodynamic process, if heat absorbed is 100J and work done by system is 60J, what is change in internal energy?",
    subject: "Physics",
    topic: "Thermodynamics",
    difficulty: "Hard",
    estimatedTime: 4,
    isPremium: true,
    options: [
      { text: "40 J", isCorrect: true, analysis: "Correct - ΔU = Q - W = 100 - 60 = 40 J" },
      { text: "160 J", isCorrect: false, analysis: "You've added instead of subtracting" },
      { text: "-40 J", isCorrect: false, analysis: "Check the sign convention" },
      { text: "60 J", isCorrect: false, analysis: "Incorrect calculation" },
    ],
    correctOption: 1,
  },
  {
    id: 6,
    questionNumber: 6,
    title: "Homogeneous Mixtures",
    questionText: "Which of the following is an example of a homogeneous mixture?",
    subject: "Chemistry",
    topic: "States of Matter",
    difficulty: "Easy",
    estimatedTime: 2,
    isPremium: false,
    options: [
      { text: "Sand and water", isCorrect: false, analysis: "This is heterogeneous" },
      { text: "Salt solution", isCorrect: true, analysis: "Correct - uniform composition throughout" },
      { text: "Oil and water", isCorrect: false, analysis: "These don't mix uniformly" },
      { text: "Smoke", isCorrect: false, analysis: "This is a colloid, not truly homogeneous" },
    ],
    correctOption: 2,
  },
  {
    id: 7,
    questionNumber: 7,
    title: "Atomic Structure",
    questionText: "The maximum number of electrons in M shell is:",
    subject: "Chemistry",
    topic: "Atomic Structure",
    difficulty: "Easy",
    estimatedTime: 2,
    isPremium: false,
    options: [
      { text: "8", isCorrect: false, analysis: "That's for L shell" },
      { text: "18", isCorrect: true, analysis: "Correct - 2n² = 2(3)² = 18" },
      { text: "32", isCorrect: false, analysis: "That's for N shell" },
      { text: "2", isCorrect: false, analysis: "That's for K shell" },
    ],
    correctOption: 2,
  },
  {
    id: 8,
    questionNumber: 8,
    title: "Chemical Bonding",
    questionText: "Which type of bond is formed between H and Cl in HCl?",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    difficulty: "Medium",
    estimatedTime: 3,
    isPremium: false,
    options: [
      { text: "Ionic", isCorrect: false, analysis: "No complete electron transfer occurs" },
      { text: "Covalent", isCorrect: true, analysis: "Correct - electrons are shared" },
      { text: "Metallic", isCorrect: false, analysis: "This occurs between metal atoms" },
      { text: "Coordinate", isCorrect: false, analysis: "Both atoms contribute to the bond" },
    ],
    correctOption: 2,
  },
  {
    id: 9,
    questionNumber: 9,
    title: "Cell Organelles",
    questionText: "Which organelle is known as the powerhouse of the cell?",
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Easy",
    estimatedTime: 2,
    isPremium: false,
    options: [
      { text: "Nucleus", isCorrect: false, analysis: "This controls cell activities" },
      { text: "Mitochondria", isCorrect: true, analysis: "Correct - produces ATP" },
      { text: "Ribosome", isCorrect: false, analysis: "This synthesizes proteins" },
      { text: "Golgi apparatus", isCorrect: false, analysis: "This packages proteins" },
    ],
    correctOption: 2,
  },
  {
    id: 10,
    questionNumber: 10,
    title: "Photosynthesis",
    questionText: "In which part of chloroplast does the light reaction occur?",
    subject: "Biology",
    topic: "Plant Physiology",
    difficulty: "Medium",
    estimatedTime: 3,
    isPremium: false,
    options: [
      { text: "Stroma", isCorrect: false, analysis: "Dark reaction occurs here" },
      { text: "Thylakoid", isCorrect: true, analysis: "Correct - light reaction happens on thylakoid membrane" },
      { text: "Outer membrane", isCorrect: false, analysis: "This is just a boundary" },
      { text: "Inner membrane", isCorrect: false, analysis: "This is also a boundary layer" },
    ],
    correctOption: 2,
  },
  {
    id: 11,
    questionNumber: 11,
    title: "Human Physiology",
    questionText: "Which chamber of the heart receives oxygenated blood from the lungs?",
    subject: "Biology",
    topic: "Human Physiology",
    difficulty: "Easy",
    estimatedTime: 2,
    isPremium: false,
    options: [
      { text: "Right atrium", isCorrect: false, analysis: "This receives deoxygenated blood" },
      { text: "Right ventricle", isCorrect: false, analysis: "This pumps deoxygenated blood to lungs" },
      { text: "Left atrium", isCorrect: true, analysis: "Correct - receives oxygenated blood from lungs" },
      { text: "Left ventricle", isCorrect: false, analysis: "This pumps blood to the body" },
    ],
    correctOption: 3,
  },
  {
    id: 12,
    questionNumber: 12,
    title: "Genetics",
    questionText:
      "What is the probability of getting a homozygous recessive offspring from a cross between two heterozygotes?",
    subject: "Biology",
    topic: "Genetics",
    difficulty: "Medium",
    estimatedTime: 3,
    isPremium: true,
    options: [
      { text: "25%", isCorrect: true, analysis: "Correct - 1/4 chance (aa from Aa × Aa)" },
      { text: "50%", isCorrect: false, analysis: "This is probability of heterozygous" },
      { text: "75%", isCorrect: false, analysis: "This is probability of dominant phenotype" },
      { text: "100%", isCorrect: false, analysis: "Impossible with heterozygote parents" },
    ],
    correctOption: 1,
  },
]

// Helper function to simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Get detailed paper data for review
export async function getDetailedPaper(year: string, subject: string) {
  await delay(500)

  // Filter questions by subject if not "all"
  let filteredQuestions = mockDetailedQuestions

  if (subject.toLowerCase() !== "all") {
    filteredQuestions = mockDetailedQuestions.filter((q) => q.subject.toLowerCase() === subject.toLowerCase())
  }

  return filteredQuestions
}

// Get a single detailed question
export async function getDetailedQuestion(year: string, subject: string, questionId: string) {
  await delay(300)

  const question = mockDetailedQuestions.find((q) => q.id.toString() === questionId)

  if (!question) {
    throw new Error("Question not found")
  }

  return question
}

// Get years available
export async function getYears() {
  await delay(200)
  return [
    { id: "2024", year: 2024, exam_date: "2024-05-05", total_questions: 180, duration_minutes: 180 },
    { id: "2023", year: 2023, exam_date: "2023-05-07", total_questions: 180, duration_minutes: 180 },
    { id: "2022", year: 2022, exam_date: "2022-07-17", total_questions: 180, duration_minutes: 180 },
  ]
}

// Get subjects available
export async function getSubjects() {
  await delay(200)
  return [
    { id: "physics", name: "Physics", code: "PHY", color: "blue", icon: "atom" },
    { id: "chemistry", name: "Chemistry", code: "CHE", color: "green", icon: "flask" },
    { id: "biology", name: "Biology", code: "BIO", color: "red", icon: "dna" },
  ]
}

// Get question statistics
export async function getQuestionStats(questionId: string) {
  await delay(200)
  return {
    totalAttempts: Math.floor(Math.random() * 10000) + 1000,
    correctAttempts: Math.floor(Math.random() * 5000) + 500,
    averageTime: Math.floor(Math.random() * 180) + 60,
    difficulty: ["Easy", "Medium", "Hard"][Math.floor(Math.random() * 3)],
  }
}

// Bookmark operations
export async function addBookmark(userId: string, questionId: string) {
  await delay(300)
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
  if (!bookmarks.includes(questionId)) {
    bookmarks.push(questionId)
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks))
  }
  return true
}

export async function removeBookmark(userId: string, questionId: string) {
  await delay(300)
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
  const filtered = bookmarks.filter((id: string) => id !== questionId)
  localStorage.setItem("bookmarks", JSON.stringify(filtered))
  return true
}

export async function isBookmarked(userId: string, questionId: string) {
  await delay(100)
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
  return bookmarks.includes(questionId)
}
