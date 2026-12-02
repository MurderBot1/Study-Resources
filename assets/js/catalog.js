/*
 * Site catalog — the single place that lists classes and their resources.
 * To add a class or a resource, add an entry here (see README.md).
 * Quizzes: `quiz` is the slug of classes/<id>/quizzes/<slug>.yml (shown by the shared quiz.html).
 * Flashcard decks: `href` is relative to the class folder: classes/<id>/
 */
window.CATALOG = {
  classes: [
    {
      id: "apush-williams",
      title: "APUSH – Williams",
      subtitle: "AP U.S. History · Mr. Williams",
      quizzes: [
        {
          title: "Enduring Vision Quiz",
          description: "The Enduring Vision, Ch. 2–6: colonization through the Constitution.",
          meta: "100 questions · hints",
          quiz: "enduring-vision"
        },
        {
          title: "Early Republic Quiz",
          description: "The Constitution, the Early Republic, and the Age of Jackson. Pick topics and review what you missed.",
          meta: "171 questions · hints",
          quiz: "early-republic"
        },
        {
          title: "Road to the Civil War Quiz",
          description: "Texas and the Mexican-American War, the Compromise of 1850, Kansas, secession, and the Civil War. Pick topics and review what you missed.",
          meta: "74 questions · hints",
          quiz: "road-to-civil-war"
        }
      ],
      flashcards: [
        {
          title: "Terms quiz flashcards",
          description: "Mr. Williams’ APUSH terms in order. Flip cards, quiz yourself with fuzzy search, or reverse the deck.",
          meta: "230 terms",
          href: "flashcards/terms/"
        },
        {
          title: "Enduring Vision flashcards",
          description: "Key terms and people from The Enduring Vision, Ch. 2–6. Study one chapter at a time with the card range.",
          meta: "111 cards",
          href: "flashcards/enduring-vision/"
        }
      ]
    },
    {
      id: "calculus-ab",
      title: "Calculus AB",
      subtitle: "Thomas' Calculus: Early Transcendentals, 11th ed.",
      quizzes: [
        {
          title: "Chapter 1: Functions",
          description: "Sections 1.1–1.6: Functions and their graphs, combining and transforming functions, exponentials, inverses and logarithms.",
          meta: "119 questions · hints",
          quiz: "chapter-01"
        },
        {
          title: "Chapter 2: Limits and Continuity",
          description: "Sections 2.1–2.7: Rates of change, limit laws, the epsilon-delta definition, one-sided and infinite limits, continuity, and tangents.",
          meta: "139 questions · hints",
          quiz: "chapter-02"
        },
        {
          title: "Chapter 3: Differentiation",
          description: "Sections 3.1–3.10: The derivative as a function, differentiation rules, rates of change, trig/chain/implicit/inverse derivatives, related rates, and linearization.",
          meta: "242 questions · hints",
          quiz: "chapter-03"
        },
        {
          title: "Chapter 4: Applications of Derivatives",
          description: "Sections 4.1–4.8: Extreme values, the Mean Value Theorem, monotonicity, concavity, optimization, L'Hôpital's Rule, Newton's method, and antiderivatives.",
          meta: "249 questions · hints",
          quiz: "chapter-04"
        },
        {
          title: "Chapter 5: Integration",
          description: "Sections 5.1–5.6: Estimating with finite sums, sigma notation, the definite integral, the Fundamental Theorem of Calculus, substitution, and area between curves.",
          meta: "269 questions · hints",
          quiz: "chapter-05"
        },
        {
          title: "Chapter 6: Applications of Definite Integrals",
          description: "Sections 6.1–6.7: Volumes by slicing, disks, washers and shells; lengths of curves; centers of mass; surface area and Pappus; work; fluid forces.",
          meta: "208 questions · hints",
          quiz: "chapter-06"
        },
        {
          title: "Chapter 7: Integrals and Transcendental Functions",
          description: "Sections 7.1–7.4: Integrals of logarithmic and exponential expressions, exponential growth and decay, relative rates of growth, and hyperbolic functions.",
          meta: "213 questions · hints",
          quiz: "chapter-07"
        },
        {
          title: "Chapter 8: Techniques of Integration",
          description: "Sections 8.1–8.8: Basic integration formulas, integration by parts, partial fractions, trigonometric integrals and substitutions, integral tables, numerical integration, and improper integrals.",
          meta: "465 questions · hints",
          quiz: "chapter-08"
        },
        {
          title: "Chapter 9: Further Applications of Integration",
          description: "Sections 9.1–9.5: Slope fields and separable equations, first-order linear equations, Euler's method, autonomous equations and phase lines, and applications of first-order equations.",
          meta: "172 questions · hints",
          quiz: "chapter-09"
        },
        {
          title: "Chapter 10: Conic Sections and Polar Coordinates",
          description: "Sections 10.1–10.8: Parabolas, ellipses and hyperbolas, eccentricity and directrices, rotation of axes, parametrized conics and the cycloid, polar coordinates and graphs, areas and lengths in polar coordinates, and conics in polar form.",
          meta: "411 questions · hints",
          quiz: "chapter-10"
        },
        {
          title: "Chapter 11: Infinite Sequences and Series",
          description: "Sections 11.1–11.11: Sequences and their limits, infinite series, the integral, comparison, ratio and root tests, alternating series and absolute convergence, power series, Taylor and Maclaurin series, error estimates, binomial series and applications, and Fourier series.",
          meta: "618 questions · hints",
          quiz: "chapter-11"
        },
        {
          title: "Chapter 12: Vectors and the Geometry of Space",
          description: "Sections 12.1–12.6: Three-dimensional coordinates, vectors, the dot and cross products, lines and planes in space, and cylinders and quadric surfaces.",
          meta: "405 questions · hints",
          quiz: "chapter-12"
        },
        {
          title: "Chapter 13: Vector-Valued Functions and Motion in Space",
          description: "Sections 13.1–13.6: Vector functions and their derivatives and integrals, projectile motion, arc length, curvature, the TNB frame, torsion, and planetary motion.",
          meta: "419 questions · hints",
          quiz: "chapter-13"
        },
        {
          title: "Chapter 14: Partial Derivatives",
          description: "Sections 14.1–14.10: Functions of several variables, limits and continuity, partial derivatives, the Chain Rule, directional derivatives and gradients, tangent planes and linearization, extreme values, Lagrange multipliers, constrained variables, and Taylor's formula.",
          meta: "820 questions · hints",
          quiz: "chapter-14"
        },
        {
          title: "Chapter 15: Multiple Integrals",
          description: "Sections 15.1–15.7: Double integrals and their regions, area, moments and centers of mass, polar form, triple integrals, masses and moments in three dimensions, cylindrical and spherical coordinates, and substitutions with Jacobians.",
          meta: "371 questions · hints",
          quiz: "chapter-15"
        },
        {
          title: "Chapter 16: Integration in Vector Fields",
          description: "Sections 16.1–16.8: Line integrals, vector fields, work, circulation and flux, path independence and potential functions, Green's Theorem, surface area and surface integrals, parametrized surfaces, Stokes' Theorem, and the Divergence Theorem.",
          meta: "358 questions · hints",
          quiz: "chapter-16"
        }
      ],
      flashcards: []
    },
    {
      id: "ap-chemistry-langberg",
      title: "AP Chemistry",
      subtitle: "AP Chemistry · Mr. Langberg · Units 0–9",
      quizzes: [
        {
          title: "Unit 0: Common Materials and Methods",
          description: "Making solutions, laboratory glassware, gravimetric analysis, chromatography, spectrophotometry, and titration.",
          meta: "40 questions · hints",
          quiz: "unit-0"
        },
        {
          title: "Unit 1: Atomic Structure and Properties",
          description: "Moles and molar mass, mass spectra, composition and naming of pure substances, mixtures, electron configuration, PES, periodic trends, and ionic compounds.",
          meta: "92 questions · hints",
          quiz: "unit-1"
        },
        {
          title: "Unit 2: Molecular and Ionic Compound Structure and Properties",
          description: "Types of bonds, potential energy and bond length, ionic solids, metals and alloys, Lewis diagrams, resonance and formal charge, and VSEPR and hybridization.",
          meta: "94 questions · hints",
          quiz: "unit-2"
        },
        {
          title: "Unit 3: Properties of Substances and Mixtures",
          description: "Intermolecular forces, properties of solids, liquids and gases, the ideal gas law and kinetic molecular theory, solutions, separations, solubility, spectroscopy, photons, and the Beer-Lambert law.",
          meta: "115 questions · hints",
          quiz: "unit-3"
        },
        {
          title: "Unit 4: Chemical Reactions",
          description: "Evidence of reactions, balancing and net ionic equations, physical and chemical changes, stoichiometry, titration, types of reactions, acid-base reactions, and redox.",
          meta: "90 questions · hints",
          quiz: "unit-4"
        },
        {
          title: "Unit 5: Kinetics",
          description: "Reaction rates, rate laws and reaction order, integrated rate laws and half-life, elementary reactions, the collision model, energy profiles, mechanisms, and catalysis.",
          meta: "87 questions · hints",
          quiz: "unit-5"
        },
        {
          title: "Unit 6: Thermodynamics",
          description: "Endothermic and exothermic processes, energy diagrams, heat transfer and calorimetry, phase changes, enthalpy of reaction, bond enthalpies, enthalpy of formation, and Hess's law.",
          meta: "67 questions · hints",
          quiz: "unit-6"
        },
        {
          title: "Unit 7: Equilibrium",
          description: "Dynamic equilibrium, reaction quotients and equilibrium constants, ICE-table calculations, Le Chatelier's principle, solubility product, and the common-ion effect.",
          meta: "90 questions · hints",
          quiz: "unit-7"
        },
        {
          title: "Unit 8: Acids and Bases",
          description: "pH and pOH, strong and weak acid and base equilibria, acid-base reactions and buffers, titration curves, molecular structure and acid strength, pH and pKa, buffers, and pH and solubility.",
          meta: "99 questions · hints",
          quiz: "unit-8"
        },
        {
          title: "Unit 9: Applications of Thermodynamics",
          description: "Entropy, Gibbs free energy and thermodynamic favorability, kinetic control, free energy and equilibrium, dissolution, coupled reactions, galvanic and electrolytic cells, cell potential, and Faraday's law.",
          meta: "102 questions · hints",
          quiz: "unit-9"
        },
        {
          title: "Polyatomic Ions and Strong Acids/Bases",
          description: "Names, formulas and charges of polyatomic ions, oxyanion patterns, compounds with polyatomic ions, acid names, and strong versus weak acids and bases.",
          meta: "140 questions · hints",
          quiz: "polyatomics-strong-acids-bases"
        }
      ],
      flashcards: [
        {
          title: "Unit 0 flashcards: Common Materials and Methods",
          description: "Key lab equipment and techniques from Unit 0",
          meta: "27 cards",
          href: "flashcards/unit-0/"
        },
        {
          title: "Unit 1 flashcards: Atomic Structure and Properties",
          description: "Key terms, formulas and rules from Unit 1 (Topics 1.1–1.8)",
          meta: "86 cards",
          href: "flashcards/unit-1/"
        },
        {
          title: "Unit 2 flashcards: Molecular and Ionic Compound Structure and Properties",
          description: "Key terms, rules and shapes from Unit 2 (Topics 2.1–2.7)",
          meta: "67 cards",
          href: "flashcards/unit-2/"
        },
        {
          title: "Unit 3 flashcards: Properties of Substances and Mixtures",
          description: "Key terms, equations and rules from Unit 3 (Topics 3.1–3.13)",
          meta: "76 cards",
          href: "flashcards/unit-3/"
        },
        {
          title: "Unit 4 flashcards: Chemical Reactions",
          description: "Key terms, rules and reaction types from Unit 4 (Topics 4.1–4.9)",
          meta: "62 cards",
          href: "flashcards/unit-4/"
        },
        {
          title: "Unit 5 flashcards: Kinetics",
          description: "Key terms, equations and concepts from Unit 5 (Topics 5.1–5.11)",
          meta: "50 cards",
          href: "flashcards/unit-5/"
        },
        {
          title: "Unit 6 flashcards: Thermodynamics",
          description: "Key terms, equations and values from Unit 6 (Topics 6.1–6.9)",
          meta: "43 cards",
          href: "flashcards/unit-6/"
        },
        {
          title: "Unit 7 flashcards: Equilibrium",
          description: "Key terms, expressions and rules from Unit 7 (Topics 7.1–7.12)",
          meta: "48 cards",
          href: "flashcards/unit-7/"
        },
        {
          title: "Unit 8 flashcards: Acids and Bases",
          description: "Key terms, equations and rules from Unit 8 (Topics 8.1–8.11)",
          meta: "56 cards",
          href: "flashcards/unit-8/"
        },
        {
          title: "Unit 9 flashcards: Applications of Thermodynamics",
          description: "Key terms, equations and rules from Unit 9 (Topics 9.1–9.11)",
          meta: "60 cards",
          href: "flashcards/unit-9/"
        }
      ]
    }
  ]
};
