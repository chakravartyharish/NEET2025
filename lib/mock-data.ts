import type { DetailedQuestion, User } from "./types"

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    avatar: "/indian-female-student.png",
    isPremium: false,
    isFullPremium: false,
    freeQuestionsUsed: { physics: 2, chemistry: 1, biology: 3 },
    registrationDate: "2024-01-01",
    upgradeDate: null,
    fullUpgradeDate: null,
  },
  {
    id: "user-2",
    name: "Rahul Kumar",
    email: "rahul.kumar@example.com",
    avatar: "/indian-male-student.png",
    isPremium: true,
    isFullPremium: false,
    freeQuestionsUsed: { physics: 5, chemistry: 5, biology: 5 },
    registrationDate: "2023-12-15",
    upgradeDate: "2024-01-10",
    fullUpgradeDate: null,
  },
]

// Mock current user (can be toggled for testing)
let currentMockUser: User | null = null

export const setMockUser = (user: User | null) => {
  currentMockUser = user
}

export const getMockUser = (): User | null => {
  return currentMockUser
}

// Mock Questions Data
export const mockQuestions: DetailedQuestion[] = [
  {
    id: 1,
    questionNumber: 1,
    title: "Kinematics - Vertical Motion",
    questionText:
      "A ball is thrown vertically upward with velocity 20 m/s. Find maximum height reached. (Take g = 10 m/s²)",
    subject: "Physics",
    topic: "Kinematics",
    difficulty: "Medium",
    estimatedTime: 3,
    duration: "3 min",
    isPremium: false,
    options: [
      {
        text: "10 m",
        isCorrect: false,
        analysis: "Incorrect - This would be the height at half the maximum velocity",
      },
      {
        text: "20 m",
        isCorrect: true,
        analysis: "Correct! Using v² = u² + 2as, where v=0, u=20, a=-10: 0 = 400 - 20h, h = 20m",
      },
      {
        text: "30 m",
        isCorrect: false,
        analysis: "Incorrect - Check your calculation of the kinematic equation",
      },
      {
        text: "40 m",
        isCorrect: false,
        analysis: "Incorrect - This value is too high for the given initial velocity",
      },
    ],
    correctOption: 2,
    visualAnalysis:
      "The ball follows a parabolic path, decelerating due to gravity until velocity becomes zero at maximum height.",
    stepByStep: [
      "Identify given values: u = 20 m/s, v = 0 (at max height), a = -10 m/s²",
      "Apply equation: v² = u² + 2as",
      "Substitute: 0² = 20² + 2(-10)(h)",
      "Solve: 0 = 400 - 20h",
      "Therefore: h = 20 m",
    ],
    quickMethod: "Use h = u²/2g directly. h = (20²)/(2×10) = 400/20 = 20m",
    concepts: [
      "Equations of motion under gravity",
      "At maximum height, final velocity is zero",
      "Acceleration is negative (opposing motion)",
    ],
    premiumContent: null,
  },
  {
    id: 2,
    questionNumber: 2,
    title: "Hybridization - Benzene",
    questionText: "What is the hybridization of carbon atoms in benzene ring?",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    estimatedTime: 2,
    duration: "2 min",
    isPremium: false,
    options: [
      {
        text: "sp hybridization",
        isCorrect: false,
        analysis: "Incorrect - sp hybridization gives linear geometry with 180° bond angles",
      },
      {
        text: "sp² hybridization",
        isCorrect: true,
        analysis:
          "Correct! Each carbon in benzene is sp² hybridized with trigonal planar geometry and 120° bond angles",
      },
      {
        text: "sp³ hybridization",
        isCorrect: false,
        analysis: "Incorrect - sp³ gives tetrahedral geometry, not suitable for benzene's planar structure",
      },
      {
        text: "sp³d hybridization",
        isCorrect: false,
        analysis: "Incorrect - This hybridization involves d-orbitals and is not applicable to carbon",
      },
    ],
    correctOption: 2,
    visualAnalysis:
      "Benzene has a hexagonal planar structure with all carbons in the same plane, indicating sp² hybridization.",
    stepByStep: [
      "Benzene has formula C₆H₆",
      "Each carbon forms 3 sigma bonds (2 C-C and 1 C-H)",
      "One unhybridized p-orbital remains for π bonding",
      "3 sigma bonds require sp² hybridization",
      "All carbons lie in the same plane with 120° angles",
    ],
    quickMethod: "Remember: sp² = 3 sigma bonds = trigonal planar = benzene structure",
    concepts: [
      "sp² hybridization gives trigonal planar geometry",
      "Benzene has delocalized π electrons",
      "All C-C bond lengths are equal due to resonance",
    ],
    premiumContent: null,
  },
  {
    id: 3,
    questionNumber: 3,
    title: "DNA Replication - Enzymes",
    questionText: "Which enzyme is responsible for synthesizing new DNA strands during replication?",
    subject: "Biology",
    topic: "Molecular Biology",
    difficulty: "Medium",
    estimatedTime: 2,
    duration: "2 min",
    isPremium: false,
    options: [
      {
        text: "DNA Ligase",
        isCorrect: false,
        analysis: "Incorrect - DNA Ligase joins Okazaki fragments but doesn't synthesize new strands",
      },
      {
        text: "DNA Polymerase",
        isCorrect: true,
        analysis: "Correct! DNA Polymerase synthesizes new DNA strands by adding nucleotides in 5' to 3' direction",
      },
      {
        text: "Helicase",
        isCorrect: false,
        analysis: "Incorrect - Helicase unwinds the DNA double helix but doesn't synthesize new strands",
      },
      {
        text: "Primase",
        isCorrect: false,
        analysis: "Incorrect - Primase synthesizes RNA primers, not DNA strands",
      },
    ],
    correctOption: 2,
    visualAnalysis:
      "DNA Polymerase moves along the template strand, adding complementary nucleotides to synthesize the new strand.",
    stepByStep: [
      "DNA replication begins with unwinding of double helix",
      "DNA Polymerase binds to template strand",
      "Adds complementary nucleotides in 5' to 3' direction",
      "Forms phosphodiester bonds between nucleotides",
      "Proofreads and corrects errors during synthesis",
    ],
    quickMethod: "Remember: DNA Polymerase = DNA synthesis enzyme (Polymerase → Polymer → makes DNA)",
    concepts: [
      "DNA Polymerase requires a primer to start",
      "Synthesis occurs in 5' to 3' direction only",
      "Has 3' to 5' exonuclease activity for proofreading",
    ],
    premiumContent: null,
  },
  {
    id: 4,
    questionNumber: 4,
    title: "pH Calculation",
    questionText: "Calculate the pH of 0.1 M HCl solution.",
    subject: "Chemistry",
    topic: "Ionic Equilibrium",
    difficulty: "Easy",
    estimatedTime: 2,
    duration: "2 min",
    isPremium: false,
    options: [
      {
        text: "pH = 0",
        isCorrect: false,
        analysis: "Incorrect - This would be for 1M HCl solution",
      },
      {
        text: "pH = 1",
        isCorrect: true,
        analysis: "Correct! For 0.1M HCl: [H⁺] = 0.1 = 10⁻¹, pH = -log(10⁻¹) = 1",
      },
      {
        text: "pH = 2",
        isCorrect: false,
        analysis: "Incorrect - This would be for 0.01M HCl solution",
      },
      {
        text: "pH = 7",
        isCorrect: false,
        analysis: "Incorrect - pH 7 is neutral, HCl is a strong acid",
      },
    ],
    correctOption: 2,
    visualAnalysis: "HCl is a strong acid that completely dissociates, so [H⁺] equals the initial concentration.",
    stepByStep: [
      "HCl is a strong acid, completely dissociates",
      "HCl → H⁺ + Cl⁻",
      "[H⁺] = 0.1 M = 10⁻¹ M",
      "pH = -log[H⁺] = -log(10⁻¹)",
      "pH = 1",
    ],
    quickMethod: "For strong acids: pH = -log(concentration). 0.1 = 10⁻¹, so pH = 1",
    concepts: ["Strong acids completely dissociate", "pH = -log[H⁺]", "Lower pH means higher acidity"],
    premiumContent: null,
  },
  {
    id: 5,
    questionNumber: 5,
    title: "Cell Organelles - Mitochondria",
    questionText: "What is the primary function of mitochondria in a cell?",
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Easy",
    estimatedTime: 2,
    duration: "2 min",
    isPremium: false,
    options: [
      {
        text: "Protein synthesis",
        isCorrect: false,
        analysis: "Incorrect - Ribosomes are responsible for protein synthesis",
      },
      {
        text: "ATP production",
        isCorrect: true,
        analysis: "Correct! Mitochondria produce ATP through cellular respiration - the powerhouse of the cell",
      },
      {
        text: "Photosynthesis",
        isCorrect: false,
        analysis: "Incorrect - Chloroplasts perform photosynthesis, not mitochondria",
      },
      {
        text: "Lipid synthesis",
        isCorrect: false,
        analysis: "Incorrect - Smooth ER is primarily responsible for lipid synthesis",
      },
    ],
    correctOption: 2,
    visualAnalysis:
      "Mitochondria have a double membrane structure with cristae that increase surface area for ATP production.",
    stepByStep: [
      "Glucose enters mitochondria",
      "Krebs cycle occurs in mitochondrial matrix",
      "Electron transport chain in inner membrane",
      "Produces ~36-38 ATP molecules per glucose",
      "Called 'powerhouse of cell' due to ATP production",
    ],
    quickMethod: "Mitochondria = ATP = Energy = Powerhouse of the cell",
    concepts: ["Mitochondria have their own DNA", "Double membrane structure", "Site of aerobic respiration"],
    premiumContent: null,
  },
]

// Mock Years
export const mockYears = ["2024", "2023", "2022", "2021", "2020"]

// Mock Subjects
export const mockSubjects = ["physics", "chemistry", "biology"]

// Mock Papers
export const mockPapers = [
  {
    id: "2024-physics",
    title: "NEET 2024 - Physics",
    subject: "Physics",
    year: 2024,
    setNumber: 1,
    type: "Subject Wise",
    difficulty: "Medium",
    duration: 60,
    questions: 45,
    rating: 4.5,
    attempts: 12543,
    trending: true,
    isNew: true,
    isPremium: false,
    progress: 35,
    lastAttempted: "2 days ago",
    bestScore: 38,
    averageScore: 72,
    tags: ["physics", "practice", "neet-pattern"],
    description: "Comprehensive Physics practice from NEET 2024 with 45 questions covering all major topics",
    topicsCovered: ["Mechanics", "Thermodynamics", "Electromagnetism", "Optics", "Modern Physics"],
    estimatedTime: 60,
    successRate: 68,
    likes: 1245,
    bookmarks: 856,
    comments: 234,
  },
  {
    id: "2024-chemistry",
    title: "NEET 2024 - Chemistry",
    subject: "Chemistry",
    year: 2024,
    setNumber: 1,
    type: "Subject Wise",
    difficulty: "Medium",
    duration: 60,
    questions: 45,
    rating: 4.4,
    attempts: 11234,
    trending: true,
    isNew: true,
    isPremium: false,
    progress: 25,
    lastAttempted: "1 day ago",
    bestScore: 35,
    averageScore: 69,
    tags: ["chemistry", "practice", "neet-pattern"],
    description: "Comprehensive Chemistry practice from NEET 2024 with 45 questions covering all major topics",
    topicsCovered: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"],
    estimatedTime: 60,
    successRate: 65,
    likes: 1123,
    bookmarks: 789,
    comments: 198,
  },
  {
    id: "2024-biology",
    title: "NEET 2024 - Biology",
    subject: "Biology",
    year: 2024,
    setNumber: 1,
    type: "Subject Wise",
    difficulty: "Medium",
    duration: 90,
    questions: 90,
    rating: 4.6,
    attempts: 15678,
    trending: true,
    isNew: true,
    isPremium: false,
    progress: 42,
    lastAttempted: "3 days ago",
    bestScore: 76,
    averageScore: 74,
    tags: ["biology", "practice", "neet-pattern"],
    description: "Comprehensive Biology practice from NEET 2024 with 90 questions covering Botany and Zoology",
    topicsCovered: ["Botany", "Zoology", "Ecology", "Genetics", "Human Physiology"],
    estimatedTime: 90,
    successRate: 71,
    likes: 1567,
    bookmarks: 1023,
    comments: 345,
  },
  {
    id: "2023-physics",
    title: "NEET 2023 - Physics",
    subject: "Physics",
    year: 2023,
    setNumber: 1,
    type: "Subject Wise",
    difficulty: "Medium",
    duration: 60,
    questions: 45,
    rating: 4.3,
    attempts: 23456,
    trending: false,
    isNew: false,
    isPremium: true,
    progress: 60,
    bestScore: 40,
    averageScore: 70,
    tags: ["physics", "practice", "previous-year"],
    description: "NEET 2023 Physics questions with detailed solutions",
    topicsCovered: ["Mechanics", "Thermodynamics", "Electromagnetism"],
    estimatedTime: 60,
    successRate: 67,
    likes: 2145,
    bookmarks: 1456,
    comments: 567,
  },
]

// Helper functions
export const getQuestionsByYearAndSubject = (year: string, subject: string): DetailedQuestion[] => {
  return mockQuestions.filter((q) => q.subject.toLowerCase() === subject.toLowerCase())
}

export const getQuestionById = (id: number): DetailedQuestion | undefined => {
  return mockQuestions.find((q) => q.id === id)
}

export const getPapers = () => {
  return mockPapers
}

export const getAvailableYears = () => {
  return mockYears
}

export const getAvailableSubjects = () => {
  return mockSubjects
}

export const getPaperMetadata = (year: string, subject: string): number[] => {
  const questions = getQuestionsByYearAndSubject(year, subject)
  return questions.map((q) => q.id)
}
