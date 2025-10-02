-- Insert years
INSERT INTO years (year, is_active) VALUES 
(2024, true),
(2023, true),
(2022, true),
(2021, true),
(2020, true)
ON CONFLICT (year) DO NOTHING;

-- Insert subjects
INSERT INTO subjects (name, slug, description) VALUES 
('Physics', 'physics', 'Physics questions covering mechanics, thermodynamics, optics, and modern physics'),
('Chemistry', 'chemistry', 'Chemistry questions covering organic, inorganic, and physical chemistry'),
('Biology', 'biology', 'Biology questions covering botany, zoology, and human physiology')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample questions for Physics
INSERT INTO questions (
  question_number, year, subject_id, title, question_text, options, correct_answer, 
  explanation, topic, difficulty, estimated_time, is_premium, visual_analysis, 
  step_by_step, quick_method, concepts
) VALUES 
(1, 2024, (SELECT id FROM subjects WHERE slug = 'physics'), 'Physics Fluid Mechanics: Water Tank Meniscus Shape Analysis',
'<p>Consider a water tank shown in the figure. It has one wall at <strong>x = L</strong> and can be taken to be very wide in the z direction.</p>
<p>When filled with a liquid of <strong>surface tension S</strong> and <strong>density ρ</strong>, the liquid surface makes angle <strong>θ₀ (θ₀ << 1)</strong> with the x-axis at <strong>x = L</strong>.</p>
<p>If <strong>y(x)</strong> is the height of the surface then the equation for y(x) is:</p>
<p><em>(take θ(x) = sin(θ(x)) = tan(θ(x)) = dy/dx, g is the acceleration due to gravity)</em></p>',
'["d²y/dx² = ρg/S", "d²y/dx² = ρgy/S", "d²y/dx² = √(ρg/S)", "dy/dx = √(ρg/S)"]'::jsonb,
1,
'From Young-Laplace equation, pressure difference ΔP = S × curvature = S × d²y/dx². Hydrostatic pressure gives ΔP = ρgy. Balancing these: ρgy = S × d²y/dx², therefore d²y/dx² = ρgy/S.',
'Fluid Mechanics', 'Hard', 240, true,
'{
  "observation": {
    "title": "Key Physical Setup Analysis",
    "points": [
      "**Wide tank geometry**: Tank extends infinitely in z-direction, making this essentially a 2D problem with one principal radius of curvature.",
      "**Meniscus curvature**: Liquid surface curves due to surface tension effects, with curvature d²y/dx² determining the pressure difference across interface.",
      "**Hydrostatic pressure variation**: Pressure varies linearly with height y from the bottom, creating ρgy pressure difference at each point.",
      "**Small angle approximation**: θ₀ << 1 allows simplification where sin θ ≈ tan θ ≈ dy/dx and curvature ≈ d²y/dx²."
    ]
  },
  "recognition": {
    "title": "Problem Type Recognition",
    "text": "This is a classical fluid mechanics problem involving the Young-Laplace equation for curved interfaces. The key insight is recognizing that at equilibrium, the pressure difference due to surface tension curvature must exactly balance the hydrostatic pressure difference."
  }
}'::jsonb,
'[
  {
    "title": "Apply Young-Laplace Equation",
    "content": "The Young-Laplace equation describes pressure difference across a curved interface: ΔP = γ(1/R₁ + 1/R₂), where γ is surface tension and R₁, R₂ are principal radii of curvature. For our wide tank (infinite extent in z-direction), one radius becomes infinite: R₂ → ∞, so 1/R₂ → 0. This simplifies to a 2D problem. The remaining curvature is 1/R₁ = d²y/dx² for small angles.",
    "formula": "ΔP = S × d²y/dx²",
    "insight": "Wide tank geometry reduces the 3D Young-Laplace equation to a 2D curvature-pressure relationship."
  },
  {
    "title": "Establish Hydrostatic Pressure Balance",
    "content": "At any height y above the reference level, hydrostatic pressure creates a pressure difference ΔP = ρgy between the liquid and air phases. This pressure must be balanced by the curvature-induced pressure from surface tension.",
    "formula": "ΔP = ρgy",
    "insight": "Hydrostatic pressure varies linearly with height, requiring corresponding curvature variation for equilibrium."
  },
  {
    "title": "Balance Surface Tension and Gravity Forces",
    "content": "At equilibrium, the pressure difference from surface tension curvature exactly equals the hydrostatic pressure difference: S × d²y/dx² = ρgy. This force balance determines the meniscus shape throughout the tank.",
    "formula": "S × d²y/dx² = ρgy",
    "insight": "Equilibrium requires local curvature to exactly compensate for local hydrostatic pressure difference."
  },
  {
    "title": "Derive Final Differential Equation",
    "content": "Rearranging the equilibrium condition S × d²y/dx² = ρgy to solve for the second derivative: d²y/dx² = ρgy/S. This is our final differential equation describing the meniscus shape.",
    "formula": "d²y/dx² = ρgy/S",
    "insight": "The differential equation reveals that meniscus curvature increases proportionally with height above reference level."
  }
]'::jsonb,
'{
  "trick": {
    "title": "Young-Laplace Pressure Balance Method",
    "steps": [
      "Recognize 2D geometry: one radius of curvature is infinite, other is d²y/dx²",
      "Apply Young-Laplace: pressure difference = S × d²y/dx²",
      "Use hydrostatic pressure: pressure difference = ρgy at height y",
      "Balance equations: S × d²y/dx² = ρgy",
      "Solve for curvature: d²y/dx² = ρgy/S, matching option (2)"
    ]
  },
  "timeManagement": {
    "title": "Time Management",
    "steps": [
      "Identify Young-Laplace equation: 60 sec",
      "Set up hydrostatic balance: 45 sec",
      "Balance forces and derive equation: 90 sec",
      "Verify dimensions and answer: 45 sec"
    ],
    "totalTime": "4 min"
  }
}'::jsonb,
'[
  {
    "title": "Young-Laplace Equation and Capillary Phenomena",
    "content": "The Young-Laplace equation describes how curved interfaces between immiscible fluids create pressure differences due to surface tension. In capillary systems, this pressure difference must be balanced by other forces such as gravity, leading to characteristic interface shapes.",
    "subConcepts": [
      {
        "title": "Surface Tension Physics",
        "items": [
          "Surface tension acts tangentially to minimize surface area",
          "Curved interfaces create pressure jumps: ΔP = γ(1/R₁ + 1/R₂)",
          "Pressure is higher on concave side of interface",
          "Surface tension depends on molecular interactions at interface"
        ]
      },
      {
        "title": "Hydrostatic Pressure Effects",
        "items": [
          "Pressure increases linearly with depth: P = ρgh",
          "Creates pressure difference between liquid and gas phases",
          "Must be balanced by surface tension curvature for equilibrium",
          "Determines the characteristic length scale: capillary length √(γ/ρg)"
        ]
      }
    ]
  }
]'::jsonb),

(2, 2024, (SELECT id FROM subjects WHERE slug = 'physics'), 'Newton''s Laws', 'A block of mass 5 kg is pulled by a force of 20 N on a frictionless surface. What is the acceleration of the block?', ARRAY['2 m/s²', '4 m/s²', '5 m/s²', '10 m/s²'], 1, 'Using Newton''s second law F = ma, where F = 20 N, m = 5 kg. Therefore, a = F/m = 20/5 = 4 m/s²', 'Laws of Motion', 'Easy', 90, false, 'Free body diagram shows only the applied force and normal forces (weight and normal reaction cancel out).', ARRAY['Draw free body diagram', 'Identify net force = 20 N', 'Apply F = ma', 'Calculate a = F/m = 20/5 = 4 m/s²'], 'Direct application of F = ma', ARRAY['Newton''s second law', 'Force and acceleration', 'Free body diagrams']),

(3, 2024, (SELECT id FROM subjects WHERE slug = 'physics'), 'Work and Energy', 'A 2 kg object is lifted to a height of 10 m. What is the potential energy gained? (g = 10 m/s²)', ARRAY['100 J', '200 J', '20 J', '50 J'], 1, 'Potential energy = mgh = 2 × 10 × 10 = 200 J', 'Work, Energy and Power', 'Easy', 100, false, 'The object gains gravitational potential energy as it moves against gravity.', ARRAY['Identify given values: m = 2 kg, h = 10 m, g = 10 m/s²', 'Apply PE = mgh', 'Substitute: PE = 2 × 10 × 10 = 200 J'], 'PE = mgh formula', ARRAY['Gravitational potential energy', 'Conservation of energy', 'Work-energy theorem']),

(4, 2024, (SELECT id FROM subjects WHERE slug = 'physics'), 'Circular Motion', 'A particle moves in a circle of radius 5 m with a speed of 10 m/s. What is the centripetal acceleration?', ARRAY['10 m/s²', '15 m/s²', '20 m/s²', '25 m/s²'], 2, 'Centripetal acceleration = v²/r = (10)²/5 = 100/5 = 20 m/s²', 'Circular Motion', 'Medium', 150, false, 'The acceleration is directed towards the center of the circular path.', ARRAY['Identify given values: r = 5 m, v = 10 m/s', 'Apply centripetal acceleration formula a = v²/r', 'Substitute: a = (10)²/5 = 100/5 = 20 m/s²'], 'Use a = v²/r directly', ARRAY['Centripetal force', 'Circular motion', 'Acceleration in circular path']),

(5, 2024, (SELECT id FROM subjects WHERE slug = 'physics'), 'Waves and Oscillations', 'A simple pendulum has a length of 1 m. What is its time period? (g = 10 m/s²)', ARRAY['1.5 s', '2.0 s', '2.5 s', '3.0 s'], 1, 'Time period T = 2π√(l/g) = 2π√(1/10) = 2π√(0.1) = 2π × 0.316 ≈ 2.0 s', 'Oscillations', 'Medium', 180, true, 'The pendulum oscillates with simple harmonic motion for small angles.', ARRAY['Identify given values: l = 1 m, g = 10 m/s²', 'Apply T = 2π√(l/g)', 'Substitute: T = 2π√(1/10) = 2π√(0.1)', 'Calculate: T = 2π × 0.316 ≈ 2.0 s'], 'Use T = 2π√(l/g) formula', ARRAY['Simple harmonic motion', 'Pendulum motion', 'Time period calculation']);

-- Insert sample questions for Chemistry
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium, visual_analysis, step_by_step, quick_method, concepts) VALUES 
(1, 2024, (SELECT id FROM subjects WHERE slug = 'chemistry'), 'Atomic Structure', 'What is the electronic configuration of Chlorine (Cl, atomic number 17)?', ARRAY['1s² 2s² 2p⁶ 3s² 3p⁵', '1s² 2s² 2p⁶ 3s² 3p⁶', '1s² 2s² 2p⁶ 3s¹ 3p⁶', '1s² 2s² 2p⁵ 3s² 3p⁶'], 0, 'Chlorine has 17 electrons. Following the Aufbau principle: 1s² (2e⁻) + 2s² (2e⁻) + 2p⁶ (6e⁻) + 3s² (2e⁻) + 3p⁵ (5e⁻) = 17 electrons total.', 'Atomic Structure', 'Easy', 120, false, 'The electron configuration follows the order of increasing energy levels according to Aufbau principle.', ARRAY['Count total electrons = atomic number = 17', 'Fill orbitals in order: 1s, 2s, 2p, 3s, 3p', '1s² (2) + 2s² (2) + 2p⁶ (6) + 3s² (2) + 3p⁵ (5) = 17'], 'Follow Aufbau principle: 1s² 2s² 2p⁶ 3s² 3p⁵', ARRAY['Electronic configuration', 'Aufbau principle', 'Orbital filling']),

(2, 2024, (SELECT id FROM subjects WHERE slug = 'chemistry'), 'Chemical Bonding', 'What type of bond is formed between Na and Cl in NaCl?', ARRAY['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'], 0, 'Na (metal) loses an electron to become Na⁺, and Cl (non-metal) gains an electron to become Cl⁻. The electrostatic attraction between these oppositely charged ions forms an ionic bond.', 'Chemical Bonding', 'Easy', 90, false, 'Electron transfer from metal to non-metal creates oppositely charged ions that attract each other.', ARRAY['Identify Na as metal and Cl as non-metal', 'Na loses 1 electron → Na⁺', 'Cl gains 1 electron → Cl⁻', 'Electrostatic attraction forms ionic bond'], 'Metal + Non-metal = Ionic bond', ARRAY['Ionic bonding', 'Electron transfer', 'Electrostatic forces']),

(3, 2024, (SELECT id FROM subjects WHERE slug = 'chemistry'), 'Thermodynamics', 'For an exothermic reaction, the value of ΔH is:', ARRAY['Positive', 'Negative', 'Zero', 'Infinity'], 1, 'In an exothermic reaction, heat is released to the surroundings, meaning the enthalpy of products is lower than reactants. Therefore, ΔH = H(products) - H(reactants) < 0, so ΔH is negative.', 'Thermodynamics', 'Easy', 100, false, 'Energy diagram shows products at lower energy level than reactants, indicating heat release.', ARRAY['Understand exothermic = heat released', 'Products have lower energy than reactants', 'ΔH = H(products) - H(reactants)', 'Since H(products) < H(reactants), ΔH < 0'], 'Exothermic → Heat out → ΔH negative', ARRAY['Enthalpy change', 'Exothermic reactions', 'Energy diagrams']),

(4, 2024, (SELECT id FROM subjects WHERE slug = 'chemistry'), 'Organic Chemistry', 'What is the IUPAC name of CH₃-CH₂-CH₂-OH?', ARRAY['Propanol', '1-Propanol', 'Propan-1-ol', 'All of the above'], 3, 'The compound has 3 carbon atoms (prop-) with an -OH group at position 1. The IUPAC name is propan-1-ol, but 1-propanol and propanol are also acceptable names for this primary alcohol.', 'Organic Chemistry', 'Medium', 150, false, 'The longest carbon chain has 3 carbons with -OH group at the end carbon.', ARRAY['Count carbon atoms: 3 (prop-)', 'Identify functional group: -OH (alcohol)', 'Number the chain from -OH end', 'Name: propan-1-ol'], 'Count carbons + identify -OH position', ARRAY['IUPAC nomenclature', 'Alcohols', 'Functional groups']),

(5, 2024, (SELECT id FROM subjects WHERE slug = 'chemistry'), 'Equilibrium', 'For the reaction N₂ + 3H₂ ⇌ 2NH₃, if the concentration of N₂ is doubled, the rate of forward reaction becomes:', ARRAY['Double', 'Triple', 'Four times', 'Remains same'], 0, 'The rate of forward reaction is proportional to [N₂][H₂]³. If [N₂] is doubled while [H₂] remains constant, the rate becomes 2 × [N₂][H₂]³ = 2 times the original rate.', 'Chemical Equilibrium', 'Medium', 180, true, 'Rate law shows first-order dependence on N₂ concentration.', ARRAY['Write rate law: Rate = k[N₂][H₂]³', 'Original rate = k[N₂][H₂]³', 'New rate = k[2N₂][H₂]³ = 2k[N₂][H₂]³', 'New rate = 2 × original rate'], 'Rate ∝ [N₂], so double [N₂] → double rate', ARRAY['Rate laws', 'Reaction kinetics', 'Concentration effects']);

-- Insert sample questions for Biology
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium, visual_analysis, step_by_step, quick_method, concepts) VALUES 
(1, 2024, (SELECT id FROM subjects WHERE slug = 'biology'), 'Cell Biology', 'Which organelle is known as the powerhouse of the cell?', ARRAY['Nucleus', 'Mitochondria', 'Ribosome', 'Endoplasmic Reticulum'], 1, 'Mitochondria are called the powerhouse of the cell because they produce ATP (adenosine triphosphate) through cellular respiration, which provides energy for cellular processes.', 'Cell Biology', 'Easy', 90, false, 'Mitochondria have a double membrane structure with cristae that increase surface area for ATP production.', ARRAY['Identify the function: energy production', 'Recall organelle responsible for ATP synthesis', 'Mitochondria perform cellular respiration', 'ATP is the energy currency of cells'], 'Mitochondria = ATP production = powerhouse', ARRAY['Cell organelles', 'Cellular respiration', 'ATP synthesis']),

(2, 2024, (SELECT id FROM subjects WHERE slug = 'biology'), 'Genetics', 'In a monohybrid cross between two heterozygous parents (Aa × Aa), what is the phenotypic ratio in F₁ generation?', ARRAY['1:1', '3:1', '1:2:1', '9:3:3:1'], 1, 'In a monohybrid cross Aa × Aa, the genotypic ratio is 1 AA : 2 Aa : 1 aa. Since A is dominant over a, both AA and Aa show the dominant phenotype. Therefore, phenotypic ratio is 3 dominant : 1 recessive = 3:1.', 'Genetics', 'Medium', 150, false, 'Punnett square shows 3 squares with dominant phenotype and 1 with recessive phenotype.', ARRAY['Set up Punnett square for Aa × Aa', 'Genotypes: 1 AA, 2 Aa, 1 aa', 'Phenotypes: AA and Aa = dominant, aa = recessive', 'Ratio: 3 dominant : 1 recessive = 3:1'], 'Heterozygous × Heterozygous = 3:1 ratio', ARRAY['Mendelian genetics', 'Monohybrid cross', 'Dominance']),

(3, 2024, (SELECT id FROM subjects WHERE slug = 'biology'), 'Photosynthesis', 'In which part of the chloroplast does the light-dependent reaction occur?', ARRAY['Stroma', 'Thylakoid membrane', 'Outer membrane', 'Inner membrane'], 1, 'The light-dependent reactions of photosynthesis occur in the thylakoid membranes where chlorophyll and other photosynthetic pigments are embedded. This is where light energy is captured and converted to chemical energy.', 'Plant Physiology', 'Easy', 120, false, 'Thylakoid membranes contain photosystems I and II where light reactions take place.', ARRAY['Recall the two stages of photosynthesis', 'Light reactions require chlorophyll', 'Chlorophyll is embedded in thylakoid membranes', 'Therefore, light reactions occur in thylakoids'], 'Light reactions = thylakoid membranes', ARRAY['Photosynthesis', 'Chloroplast structure', 'Light reactions']),

(4, 2024, (SELECT id FROM subjects WHERE slug = 'biology'), 'Human Physiology', 'Which hormone regulates blood glucose levels?', ARRAY['Thyroxine', 'Insulin', 'Adrenaline', 'Growth hormone'], 1, 'Insulin, produced by beta cells in the pancreatic islets of Langerhans, regulates blood glucose levels by promoting glucose uptake by cells and glycogen synthesis in the liver, thereby lowering blood glucose.', 'Human Physiology', 'Easy', 100, false, 'Insulin acts like a key that allows glucose to enter cells, reducing blood glucose levels.', ARRAY['Identify the function: glucose regulation', 'Recall hormone from pancreas', 'Insulin lowers blood glucose', 'Produced by beta cells in pancreas'], 'Blood glucose regulation = Insulin', ARRAY['Endocrine system', 'Glucose homeostasis', 'Pancreatic hormones']),

(5, 2024, (SELECT id FROM subjects WHERE slug = 'biology'), 'Evolution', 'According to Darwin''s theory, which factor is most important for natural selection?', ARRAY['Mutation', 'Variation', 'Reproduction', 'Migration'], 1, 'Variation among individuals in a population is the raw material for natural selection. Without variation, there would be no differential survival and reproduction, which are the basis of natural selection.', 'Evolution', 'Medium', 180, true, 'Natural selection acts on existing variations, favoring those that provide survival advantages.', ARRAY['Understand natural selection mechanism', 'Requires differences among individuals', 'Variation provides options for selection', 'Favorable variations are selected'], 'No variation = No selection', ARRAY['Natural selection', 'Evolutionary theory', 'Population genetics']);

-- Insert more sample questions for each subject
-- Physics questions (2-45)
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium)
SELECT 
  generate_series(2, 45) as question_number,
  2024 as year,
  1 as subject_id,
  'Physics Question ' || generate_series(2, 45) as title,
  '<p>This is Physics question ' || generate_series(2, 45) || '.</p><p><strong>Replace with actual question content</strong></p>' as question_text,
  '["Option A", "Option B", "Option C", "Option D"]'::jsonb as options,
  0 as correct_answer,
  'Detailed physics explanation for question ' || generate_series(2, 45) as explanation,
  'Physics Topic ' || ceil(generate_series(2, 45)::float / 5) as topic,
  (ARRAY['Easy', 'Medium', 'Hard'])[floor(random() * 3 + 1)] as difficulty,
  120 + floor(random() * 180) as estimated_time,
  (generate_series(2, 45) % 3 = 0) as is_premium;

-- Chemistry questions (1-45)
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium)
SELECT 
  generate_series(1, 45) as question_number,
  2024 as year,
  2 as subject_id,
  'Chemistry Question ' || generate_series(1, 45) as title,
  '<p>This is Chemistry question ' || generate_series(1, 45) || '.</p><p><strong>Replace with actual question content</strong></p>' as question_text,
  '["Option A", "Option B", "Option C", "Option D"]'::jsonb as options,
  0 as correct_answer,
  'Detailed chemistry explanation for question ' || generate_series(1, 45) as explanation,
  'Chemistry Topic ' || ceil(generate_series(1, 45)::float / 5) as topic,
  (ARRAY['Easy', 'Medium', 'Hard'])[floor(random() * 3 + 1)] as difficulty,
  120 + floor(random() * 180) as estimated_time,
  (generate_series(1, 45) % 3 = 0) as is_premium;

-- Biology questions (1-90)
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium)
SELECT 
  generate_series(1, 90) as question_number,
  2024 as year,
  3 as subject_id,
  'Biology Question ' || generate_series(1, 90) as title,
  '<p>This is Biology question ' || generate_series(1, 90) || '.</p><p><strong>Replace with actual question content</strong></p>' as question_text,
  '["Option A", "Option B", "Option C", "Option D"]'::jsonb as options,
  0 as correct_answer,
  'Detailed biology explanation for question ' || generate_series(1, 90) as explanation,
  'Biology Topic ' || ceil(generate_series(1, 90)::float / 10) as topic,
  (ARRAY['Easy', 'Medium', 'Hard'])[floor(random() * 3 + 1)] as difficulty,
  60 + floor(random() * 120) as estimated_time,
  (generate_series(1, 90) % 3 = 0) as is_premium;

-- Add questions for other years (2023, 2022, 2021, 2020)
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium)
SELECT 
  generate_series(1, 45) as question_number,
  year_val as year,
  subject_id as subject_id,
  subjects.name || ' Question ' || generate_series(1, 45) || ' (' || year_val || ')' as title,
  '<p>This is ' || subjects.name || ' question ' || generate_series(1, 45) || ' from ' || year_val || '.</p>' as question_text,
  '["Option A", "Option B", "Option C", "Option D"]'::jsonb as options,
  floor(random() * 4) as correct_answer,
  'Detailed explanation for ' || subjects.name || ' question ' || generate_series(1, 45) as explanation,
  subjects.name || ' Topic ' || ceil(generate_series(1, 45)::float / 5) as topic,
  (ARRAY['Easy', 'Medium', 'Hard'])[floor(random() * 3 + 1)] as difficulty,
  90 + floor(random() * 180) as estimated_time,
  (generate_series(1, 45) % 4 = 0) as is_premium
FROM 
  (SELECT unnest(ARRAY[2023, 2022, 2021, 2020]) as year_val) years_table,
  (SELECT id as subject_id, name FROM subjects WHERE id IN (1, 2)) subjects;

-- Add Biology questions for other years (90 questions each)
INSERT INTO questions (question_number, year, subject_id, title, question_text, options, correct_answer, explanation, topic, difficulty, estimated_time, is_premium)
SELECT 
  generate_series(1, 90) as question_number,
  year_val as year,
  3 as subject_id,
  'Biology Question ' || generate_series(1, 90) || ' (' || year_val || ')' as title,
  '<p>This is Biology question ' || generate_series(1, 90) || ' from ' || year_val || '.</p>' as question_text,
  '["Option A", "Option B", "Option C", "Option D"]'::jsonb as options,
  floor(random() * 4) as correct_answer,
  'Detailed biology explanation for question ' || generate_series(1, 90) as explanation,
  'Biology Topic ' || ceil(generate_series(1, 90)::float / 10) as topic,
  (ARRAY['Easy', 'Medium', 'Hard'])[floor(random() * 3 + 1)] as difficulty,
  60 + floor(random() * 120) as estimated_time,
  (generate_series(1, 90) % 4 = 0) as is_premium
FROM 
  (SELECT unnest(ARRAY[2023, 2022, 2021, 2020]) as year_val) years_table;

-- Insert some sample notifications
INSERT INTO notifications (user_id, title, description, type) VALUES 
('00000000-0000-0000-0000-000000000000', 'Welcome to NEET Prep!', 'Start your journey with our comprehensive question bank.', 'info');
