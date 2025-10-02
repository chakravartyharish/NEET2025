import type { User, Question } from "./types"

// Mock database stored in localStorage
const STORAGE_KEY = "neet_mock_db"

interface MockDB {
  users: User[]
  currentUserId: string | null
}

const getDB = (): MockDB => {
  if (typeof window === "undefined") {
    return { users: [], currentUserId: null }
  }
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) {
    const initialDB: MockDB = {
      users: [
        {
          id: "1",
          name: "Demo User",
          email: "demo@neetprep.com",
          avatar: "/indian-male-student.png",
          subscription: "free",
          streak: 5,
          totalQuestions: 50,
          correctAnswers: 35,
          freeQuestionsUsed: {
            physics: 0,
            chemistry: 0,
            biology: 0,
          },
          bookmarks: [],
          progress: [],
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Premium User",
          email: "premium@neetprep.com",
          avatar: "/indian-female-student.png",
          subscription: "premium",
          streak: 15,
          totalQuestions: 500,
          correctAnswers: 425,
          freeQuestionsUsed: {
            physics: 0,
            chemistry: 0,
            biology: 0,
          },
          bookmarks: [],
          progress: [],
          createdAt: new Date().toISOString(),
        },
      ],
      currentUserId: "1",
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDB))
    return initialDB
  }
  return JSON.parse(data)
}

const saveDB = (db: MockDB) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  }
}

// Mock questions data
const mockQuestionsData: Question[] = [
  {
    id: "1",
    year: "2024",
    subject: "physics",
    questionNumber: 1,
    questionText: "A particle moves in a circular path with constant speed. What is the nature of its acceleration?",
    options: [
      "Zero",
      "Constant in magnitude and direction",
      "Variable in magnitude",
      "Constant in magnitude but changing direction",
    ],
    correctAnswer: 3,
    difficulty: "medium",
    solution: {
      stepByStep: [
        "In circular motion with constant speed, the particle's velocity vector continuously changes direction",
        "Although the magnitude of velocity (speed) remains constant, the direction changes continuously",
        "Since velocity is a vector quantity, any change in direction means the velocity is changing",
        "Change in velocity over time is acceleration, which points towards the center of the circle",
        "This acceleration is called centripetal acceleration with magnitude a = v²/r",
      ],
      explanation:
        "When a particle moves in a circular path with constant speed, it experiences centripetal acceleration directed towards the center of the circle. While the magnitude of this acceleration remains constant (since both speed and radius are constant), its direction continuously changes as the particle moves along the circular path. This is because the acceleration vector must always point towards the center to maintain circular motion.",
      keyPoints: [
        "Speed is constant but velocity is not (velocity includes direction)",
        "Centripetal acceleration = v²/r, directed towards center",
        "Magnitude of acceleration is constant but direction changes",
        "This acceleration is necessary to change the direction of velocity",
      ],
      relatedConcepts: ["Circular Motion", "Centripetal Acceleration", "Uniform Circular Motion", "Vector Quantities"],
    },
  },
  {
    id: "2",
    year: "2024",
    subject: "physics",
    questionNumber: 2,
    questionText: "The dimensional formula for power is:",
    options: ["[ML²T⁻³]", "[ML²T⁻²]", "[MLT⁻³]", "[ML²T⁻¹]"],
    correctAnswer: 0,
    difficulty: "easy",
    solution: {
      stepByStep: [
        "Power is defined as the rate of doing work: P = W/t",
        "Work has dimensions of Energy = Force × Distance",
        "Force = Mass × Acceleration = [M][LT⁻²] = [MLT⁻²]",
        "Work = Force × Distance = [MLT⁻²][L] = [ML²T⁻²]",
        "Power = Work/Time = [ML²T⁻²]/[T] = [ML²T⁻³]",
      ],
      explanation:
        "Power represents the rate at which work is done or energy is transferred. By analyzing the dimensions of work (force times distance) and dividing by time, we obtain the dimensional formula [ML²T⁻³]. This formula is consistent across all forms of power, whether mechanical, electrical, or thermal.",
      keyPoints: [
        "Power = Work/Time = Energy/Time",
        "1 Watt = 1 Joule/second",
        "Dimensional analysis helps verify equations",
        "All forms of power have the same dimensions",
      ],
      relatedConcepts: ["Dimensional Analysis", "Work and Energy", "Power", "Units and Measurements"],
    },
  },
  {
    id: "3",
    year: "2024",
    subject: "physics",
    questionNumber: 3,
    questionText: "A body is projected vertically upward with velocity u. The maximum height reached is:",
    options: ["u²/2g", "u²/g", "2u²/g", "u/2g"],
    correctAnswer: 0,
    difficulty: "easy",
    solution: {
      stepByStep: [
        "At maximum height, final velocity v = 0",
        "Using equation: v² = u² - 2gh (negative sign because gravity opposes motion)",
        "Substituting v = 0: 0 = u² - 2gh",
        "Solving for h: 2gh = u²",
        "Therefore: h = u²/2g",
      ],
      explanation:
        "When a body is projected vertically upward, it decelerates due to gravity until it reaches maximum height where its velocity becomes zero. Using the kinematic equation v² = u² - 2gh and setting v = 0, we can derive that the maximum height is u²/2g.",
      keyPoints: [
        "At maximum height, velocity = 0",
        "Acceleration due to gravity acts downward throughout",
        "Use kinematic equations for uniformly accelerated motion",
        "Time to reach maximum height = u/g",
      ],
      relatedConcepts: ["Projectile Motion", "Kinematics", "Equations of Motion", "Gravity"],
    },
  },
  {
    id: "4",
    year: "2024",
    subject: "chemistry",
    questionNumber: 1,
    questionText: "Which of the following is an example of a homogeneous mixture?",
    options: ["Sand and water", "Salt solution in water", "Oil and water", "Smoke in air"],
    correctAnswer: 1,
    difficulty: "easy",
    solution: {
      stepByStep: [
        "A homogeneous mixture has uniform composition throughout",
        "When salt dissolves in water, it forms a single phase",
        "The salt ions are evenly distributed at the molecular level",
        "You cannot distinguish between solute and solvent visually",
        "Sand-water, oil-water, and smoke are heterogeneous (multiple visible phases)",
      ],
      explanation:
        "A salt solution is a perfect example of a homogeneous mixture because when salt dissolves in water, the sodium and chloride ions disperse uniformly throughout the solution at the molecular level. This results in a single phase where the composition is identical throughout. In contrast, sand in water settles, oil forms a separate layer, and smoke particles remain suspended as visible particles.",
      keyPoints: [
        "Homogeneous = uniform composition, single phase",
        "Heterogeneous = non-uniform, multiple phases visible",
        "Solutions are always homogeneous mixtures",
        "True solutions have particle size less than 1 nm",
      ],
      relatedConcepts: ["Mixtures", "Solutions", "Homogeneous vs Heterogeneous", "States of Matter"],
    },
  },
  {
    id: "5",
    year: "2024",
    subject: "chemistry",
    questionNumber: 2,
    questionText: "The pH of pure water at 25°C is:",
    options: ["0", "7", "14", "1"],
    correctAnswer: 1,
    difficulty: "easy",
    solution: {
      stepByStep: [
        "Pure water undergoes auto-ionization: H₂O ⇌ H⁺ + OH⁻",
        "At 25°C, [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M",
        "pH is defined as: pH = -log[H⁺]",
        "pH = -log(1.0 × 10⁻⁷) = 7",
        "Since [H⁺] = [OH⁻], the solution is neutral",
      ],
      explanation:
        "Pure water at 25°C has a pH of 7, which is considered neutral. This is because water molecules undergo auto-ionization to produce equal concentrations of hydrogen ions (H⁺) and hydroxide ions (OH⁻), both at 1.0 × 10⁻⁷ M. The pH scale is logarithmic, and pH 7 represents the point where [H⁺] equals [OH⁻].",
      keyPoints: [
        "pH 7 is neutral at 25°C",
        "pH < 7 is acidic, pH > 7 is basic",
        "pH = -log[H⁺]",
        "Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25°C",
      ],
      relatedConcepts: ["pH and pOH", "Acids and Bases", "Ionic Equilibrium", "Water Chemistry"],
    },
  },
  {
    id: "6",
    year: "2024",
    subject: "biology",
    questionNumber: 1,
    questionText: "Which organelle is known as the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    correctAnswer: 1,
    difficulty: "easy",
    solution: {
      stepByStep: [
        "Mitochondria are double-membrane bound organelles",
        "They perform cellular respiration to produce ATP",
        "The process occurs in three stages: Glycolysis, Krebs cycle, and Electron Transport Chain",
        "ATP (Adenosine Triphosphate) is the energy currency of the cell",
        "Each glucose molecule produces approximately 36-38 ATP molecules",
      ],
      explanation:
        "Mitochondria are called the 'powerhouse of the cell' because they generate most of the cell's supply of ATP through cellular respiration. The inner membrane contains enzymes for the electron transport chain, while the matrix contains enzymes for the Krebs cycle. This efficient energy production system is essential for all cellular activities.",
      keyPoints: [
        "Mitochondria have their own DNA and ribosomes",
        "They can self-replicate through binary fission",
        "ATP is produced through oxidative phosphorylation",
        "Found in all eukaryotic cells (more in energy-demanding cells)",
      ],
      relatedConcepts: ["Cell Biology", "Cellular Respiration", "ATP Production", "Organelles", "Energy Metabolism"],
    },
  },
  {
    id: "7",
    year: "2024",
    subject: "biology",
    questionNumber: 2,
    questionText: "What is the function of ribosomes in a cell?",
    options: ["DNA replication", "Protein synthesis", "Lipid synthesis", "Cellular respiration"],
    correctAnswer: 1,
    difficulty: "easy",
    solution: {
      stepByStep: [
        "Ribosomes are the sites of protein synthesis (translation)",
        "They read mRNA (messenger RNA) codons",
        "tRNA (transfer RNA) brings amino acids to the ribosome",
        "Amino acids are joined together to form polypeptide chains",
        "The polypeptide chain folds to form functional proteins",
      ],
      explanation:
        "Ribosomes are essential organelles responsible for protein synthesis through the process of translation. They consist of two subunits (large and small) made of ribosomal RNA (rRNA) and proteins. Ribosomes decode the genetic information in mRNA and catalyze the formation of peptide bonds between amino acids.",
      keyPoints: [
        "Ribosomes are found in both prokaryotes and eukaryotes",
        "Can be free in cytoplasm or bound to rough ER",
        "Made of rRNA and proteins (no membrane)",
        "Site of translation (mRNA → protein)",
      ],
      relatedConcepts: ["Protein Synthesis", "Translation", "Cell Biology", "Molecular Biology", "Gene Expression"],
    },
  },
]

export const mockApi = {
  getCurrentUser: async (): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 100))
    const db = getDB()
    const user = db.users.find((u) => u.id === db.currentUserId)
    if (!user) throw new Error("No user logged in")
    return user
  },

  signIn: async (email: string, password: string): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const db = getDB()
    const user = db.users.find((u) => u.email === email)
    if (!user) throw new Error("User not found")
    db.currentUserId = user.id
    saveDB(db)
    return user
  },

  signUp: async (email: string, password: string, name: string): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const db = getDB()
    if (db.users.find((u) => u.email === email)) {
      throw new Error("User already exists")
    }
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      avatar: "/indian-male-student.png",
      subscription: "free",
      streak: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      freeQuestionsUsed: {
        physics: 0,
        chemistry: 0,
        biology: 0,
      },
      bookmarks: [],
      progress: [],
      createdAt: new Date().toISOString(),
    }
    db.users.push(newUser)
    db.currentUserId = newUser.id
    saveDB(db)
    return newUser
  },

  signOut: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    const db = getDB()
    db.currentUserId = null
    saveDB(db)
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const db = getDB()
    const userIndex = db.users.findIndex((u) => u.id === userId)
    if (userIndex === -1) throw new Error("User not found")
    db.users[userIndex] = { ...db.users[userIndex], ...data }
    saveDB(db)
    return db.users[userIndex]
  },

  getDetailedQuestion: async (year: string, subject: string, questionNumber: number): Promise<Question | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return (
      mockQuestionsData.find(
        (q) =>
          q.year === year && q.subject.toLowerCase() === subject.toLowerCase() && q.questionNumber === questionNumber,
      ) || null
    )
  },

  getPaperMetadata: async (year: string, subject: string): Promise<{ totalQuestions: number; duration: number }> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return {
      totalQuestions: subject === "biology" ? 90 : 45,
      duration: 180,
    }
  },
}

export const getPapers = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return [
    {
      id: "1",
      title: "NEET 2024 - Physics",
      subject: "Physics",
      year: 2024,
      setNumber: 1,
      type: "Subject Wise",
      difficulty: "Medium",
      duration: 180,
      questions: 45,
      rating: 4.5,
      attempts: 15234,
      trending: true,
      isNew: true,
      isPremium: false,
      progress: 0,
      bestScore: 0,
      averageScore: 72,
      tags: ["Mechanics", "Thermodynamics", "Optics"],
      description: "Complete physics section from NEET 2024 with detailed solutions",
      topicsCovered: ["Newton's Laws", "Heat Transfer", "Ray Optics"],
      estimatedTime: 180,
      successRate: 72,
      likes: 1234,
      bookmarks: 567,
      comments: 89,
    },
    {
      id: "2",
      title: "NEET 2024 - Chemistry",
      subject: "Chemistry",
      year: 2024,
      setNumber: 1,
      type: "Subject Wise",
      difficulty: "Medium",
      duration: 180,
      questions: 45,
      rating: 4.6,
      attempts: 14567,
      trending: true,
      isNew: true,
      isPremium: false,
      progress: 0,
      bestScore: 0,
      averageScore: 75,
      tags: ["Organic", "Inorganic", "Physical"],
      description: "Complete chemistry section from NEET 2024 with detailed solutions",
      topicsCovered: ["Organic Reactions", "Coordination Compounds", "Chemical Kinetics"],
      estimatedTime: 180,
      successRate: 75,
      likes: 1456,
      bookmarks: 678,
      comments: 92,
    },
    {
      id: "3",
      title: "NEET 2024 - Biology",
      subject: "Biology",
      year: 2024,
      setNumber: 1,
      type: "Subject Wise",
      difficulty: "Hard",
      duration: 180,
      questions: 90,
      rating: 4.7,
      attempts: 18234,
      trending: true,
      isNew: true,
      isPremium: false,
      progress: 0,
      bestScore: 0,
      averageScore: 78,
      tags: ["Botany", "Zoology", "Genetics"],
      description: "Complete biology section from NEET 2024 with detailed solutions",
      topicsCovered: ["Plant Physiology", "Human Anatomy", "Molecular Biology"],
      estimatedTime: 180,
      successRate: 78,
      likes: 2345,
      bookmarks: 890,
      comments: 156,
    },
    {
      id: "4",
      title: "NEET 2024 - Full Mock Test",
      subject: "All",
      year: 2024,
      setNumber: 1,
      type: "Full Mock Test",
      difficulty: "Hard",
      duration: 200,
      questions: 180,
      rating: 4.8,
      attempts: 12456,
      trending: true,
      isNew: true,
      isPremium: false,
      progress: 0,
      bestScore: 0,
      averageScore: 70,
      tags: ["Full Test", "All Subjects", "Exam Pattern"],
      description: "Complete NEET 2024 mock test covering all subjects",
      topicsCovered: ["All Physics", "All Chemistry", "All Biology"],
      estimatedTime: 200,
      successRate: 70,
      likes: 3456,
      bookmarks: 1234,
      comments: 234,
    },
    {
      id: "5",
      title: "NEET 2023 - Physics",
      subject: "Physics",
      year: 2023,
      setNumber: 1,
      type: "Subject Wise",
      difficulty: "Medium",
      duration: 180,
      questions: 45,
      rating: 4.4,
      attempts: 12345,
      trending: false,
      isNew: false,
      isPremium: true,
      progress: 0,
      bestScore: 0,
      averageScore: 71,
      tags: ["Previous Year", "Physics"],
      description: "NEET 2023 physics section with detailed solutions",
      topicsCovered: ["Mechanics", "Electricity", "Modern Physics"],
      estimatedTime: 180,
      successRate: 71,
      likes: 987,
      bookmarks: 456,
      comments: 67,
    },
    {
      id: "6",
      title: "NEET 2022 - Full Mock Test",
      subject: "All",
      year: 2022,
      setNumber: 1,
      type: "Full Mock Test",
      difficulty: "Hard",
      duration: 200,
      questions: 180,
      rating: 4.5,
      attempts: 10234,
      trending: false,
      isNew: false,
      isPremium: true,
      progress: 0,
      bestScore: 0,
      averageScore: 68,
      tags: ["Previous Year", "Full Test"],
      description: "Complete NEET 2022 mock test",
      topicsCovered: ["All Subjects"],
      estimatedTime: 200,
      successRate: 68,
      likes: 1567,
      bookmarks: 789,
      comments: 123,
    },
  ]
}

export const getAvailableYears = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return ["2024", "2023", "2022", "2021", "2020"]
}

export const getAvailableSubjects = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return ["physics", "chemistry", "biology"]
}

export const getDetailedQuestion = async (questionId: number): Promise<Question | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockQuestionsData.find((q) => q.id === questionId.toString()) || null
}

export const getPaperMetadata = async (year: string, subject: string): Promise<number[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const questions = mockQuestionsData.filter(
    (q) => q.year === year && q.subject.toLowerCase() === subject.toLowerCase(),
  )
  return questions.map((q) => Number.parseInt(q.id))
}

export const signIn = mockApi.signIn
export const signUp = mockApi.signUp
export const signOut = mockApi.signOut
export const getCurrentUser = mockApi.getCurrentUser
export const updateUser = mockApi.updateUser
