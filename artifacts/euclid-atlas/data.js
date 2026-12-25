// ============================================================================
// 1. GLOBAL ATLAS METADATA (13 CANONICAL BOOKS = 465 + 2 APOCRYPHAL BOOKS = 15)
// ============================================================================
const BOOKS_META = [
  { id:'BookI', num:'I', count:48, status:'COMPLETE', apocryphal:false, milestone:'M1', layer:0,
    domain:'Plane Geometry Foundations', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. I; Heath Vol. I',
    title:'Fundamentals of Plane Geometry & Pythagoras', deps:[],
    statement:'Axiomatic foundations (P1–P5, C1–C5), triangle congruence, parallel lines, area equivalence, and the Pythagorean Theorem (I.47–48).',
    formula:'a² + b² = c² · 29 Neutral / 19 Euclidean', audit:'Independent Axiomatic Root #1. First 28 props + I.31 are strictly P5-free Neutral Geometry.' },
  { id:'BookII', num:'II', count:14, status:'COMPLETE', apocryphal:false, milestone:'M2', layer:1,
    domain:'Geometric Algebra', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. I; Heath Vol. I',
    title:'Geometric Algebra & Golden Section', deps:['BookI'],
    statement:'Area-based algebraic identities ((a±b)²), Golden Section (II.11), Law of Cosines (II.12–13), and quadrature of any rectilinear figure (II.14).',
    formula:'(a+b)² = a² + 2ab + b² · II.11 φ', audit:'Translates quadratic algebra into synthetic area transformations.' },
  { id:'BookIII', num:'III', count:37, status:'COMPLETE', apocryphal:false, milestone:'M2', layer:2,
    domain:'Circle Geometry', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. I; Heath Vol. II',
    title:'Theory of Circles, Tangents & Chords', deps:['BookI','BookII'],
    statement:'Chords, tangency, Inscribed Angle Theorem (III.20), Thales’s Semicircle Theorem (III.31), and Power of a Point (III.35–37).',
    formula:'∠center = 2·∠inscribed · PA·PB = PT²', audit:'Contains subtle circle-continuity assumptions audited via H_Cont.' },
  { id:'BookIV', num:'IV', count:16, status:'COMPLETE', apocryphal:false, milestone:'M2', layer:3,
    domain:'Regular Polygons', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. I; Heath Vol. II',
    title:'Inscribed & Circumscribed Regular Polygons', deps:['BookI','BookII','BookIII'],
    statement:'Compass-and-straightedge constructions of regular 3-, 4-, 5-, 6-, and 15-gons in circles.',
    formula:'n ∈ {3, 4, 5, 6, 15}', audit:'Golden triangle (IV.10) directly bridges II.11 into pentagon IV.11 and Book XIII solids.' },
  { id:'BookV', num:'V', count:25, status:'COMPLETE', apocryphal:false, milestone:'M3', layer:0,
    domain:'Eudoxus Proportions', provenance:'Euclid / Eudoxus of Cnidus (c. 370 BCE)', citation:'Heiberg Vol. II; Heath Vol. II',
    title:'Eudoxus Theory of Proportions', deps:[],
    statement:'Abstract theory of ratios and proportions for arbitrary continuous magnitudes, handling incommensurables rigorously.',
    formula:'a:b = c:d ⇔ ∀m,n, (ma ⋚ nb ⇔ mc ⋚ nd)', audit:'Independent Axiomatic Root #2. 100% P5-free; anticipates Dedekind cuts.' },
  { id:'BookVI', num:'VI', count:33, status:'COMPLETE', apocryphal:false, milestone:'M3', layer:4,
    domain:'Similar Plane Figures', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. II; Heath Vol. II',
    title:'Similar Plane Figures & Quadratic Areas', deps:['BookI','BookII','BookIII','BookIV','BookV'],
    statement:'Applies Book V proportions to plane geometry: similar triangles, mean proportionals (VI.13), elliptic/hyperbolic area application (VI.28–29), and generalized Pythagoras (VI.31).',
    formula:'△ABC ~ △DEF ⇒ AB:DE = BC:EF · P(c)=P(a)+P(b)', audit:'Merges Books I–IV synthetic geometry with Book V Eudoxus proportions.' },
  { id:'BookVII', num:'VII', count:39, status:'COMPLETE', apocryphal:false, milestone:'M4', layer:0,
    domain:'Elementary Number Theory', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. II; Heath Vol. II',
    title:'Divisibility, GCD & Euclid’s Lemma', deps:[],
    statement:'Divisibility, Euclidean Algorithm (VII.2), relatively prime numbers, and Euclid’s Lemma (VII.30).',
    formula:'gcd(a, b) = gcd(b, a mod b) · p∣ab ⇒ p∣a ∨ p∣b', audit:'Independent Axiomatic Root #3. 100% P5-free discrete arithmetic foundation.' },
  { id:'BookVIII', num:'VIII', count:27, status:'COMPLETE', apocryphal:false, milestone:'M4', layer:1,
    domain:'Geometric Progressions', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. II; Heath Vol. II',
    title:'Continued Proportions, Squares & Cubes', deps:['BookVII'],
    statement:'Numbers in continued proportion, square and cube numbers, and integer mean proportionals (VIII.11–12).',
    formula:'a² : ab : b² · a³ : a²b : ab² : b³', audit:'Builds discrete proportion theory directly on Book VII. 100% P5-free.' },
  { id:'BookIX', num:'IX', count:36, status:'COMPLETE', apocryphal:false, milestone:'M4', layer:2,
    domain:'Primes & Perfect Numbers', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. II; Heath Vol. II',
    title:'Infinitude of Primes & Even Perfect Numbers', deps:['BookVII','BookVIII'],
    statement:'Unique factorization precursor (IX.14), Infinitude of Primes (IX.20), Pythagorean parity calculus (IX.21–34), geometric series sum (IX.35), and Even Perfect Numbers (IX.36).',
    formula:'|Primes| = ∞ · 2^(p-1)(2^p − 1)', audit:'Culmination of Euclid’s arithmetic trilogy (Books VII–IX). 100% P5-free.' },
  { id:'BookX', num:'X', count:115, status:'COMPLETE', apocryphal:false, milestone:'M5', layer:5,
    domain:'Incommensurables', provenance:'Euclid / Theaetetus (c. 380 BCE)', citation:'Heiberg Vol. III; Heath Vol. III',
    title:'Incommensurable Magnitudes (13-Class Taxonomy)', deps:['BookI','BookII','BookV','BookVI','BookVII','BookVIII','BookIX'],
    statement:'Exhaustion (X.1), Anthyphairesis (X.2), Theaetetus’s square-commensurability (X.9), and the complete classification of 13 pairwise-disjoint biquadratic irrational classes (X.21–X.115).',
    formula:'1 Medial + 6 Additive + 6 Subtractive = 13 Disjoint (X.111)', audit:'Longest book of the Elements (115 props). Separates P5-free Exhaustion core from Euclidean Area-Algebra body.' },
  { id:'BookXI', num:'XI', count:39, status:'COMPLETE', apocryphal:false, milestone:'M6', layer:5,
    domain:'Solid Geometry Foundations', provenance:'Euclid of Alexandria (c. 300 BCE)', citation:'Heiberg Vol. IV; Heath Vol. III',
    title:'Planes, Dihedral Angles & Parallelepipeds', deps:['BookI','BookIV','BookV','BookVI'],
    statement:'3D incidence of lines and planes, solid angles (XI.20–23: sum of face angles < 360°), and volumes of parallelepipeds & prisms (XI.24–39).',
    formula:'Σ∠(face) < 4 right angles · V₁:V₂ = B₁h₁:B₂h₂', audit:'Foundation of 3D Euclidean geometry; relies on unstated 3D incidence & rigid motion axioms (H_3D_Incidence).' },
  { id:'BookXII', num:'XII', count:18, status:'COMPLETE', apocryphal:false, milestone:'M6', layer:6,
    domain:'Method of Exhaustion', provenance:'Euclid / Eudoxus of Cnidus (c. 370 BCE)', citation:'Heiberg Vol. IV; Heath Vol. III',
    title:'Circles, Pyramids, Cones, Cylinders & Spheres', deps:['BookI','BookIII','BookV','BookVI','BookX','BookXI'],
    statement:'Uses X.1 Exhaustion to prove Circle Area ∝ d² (XII.2), Pyramid = ⅓ Prism (XII.7), Cone = ⅓ Cylinder (XII.10), and Sphere Volume ∝ d³ (XII.18).',
    formula:'A_○ ∝ d² · V_pyr = ⅓Bh · V_sph ∝ d³', audit:'Ancient integral calculus via double reductio ad absurdum powered by X.1.' },
  { id:'BookXIII', num:'XIII', count:18, status:'COMPLETE', apocryphal:false, milestone:'M6', layer:7,
    domain:'Five Platonic Solids', provenance:'Euclid / Theaetetus (c. 380 BCE)', citation:'Heiberg Vol. IV; Heath Vol. III',
    title:'Construction & Classification of the Five Platonic Solids', deps:['BookI','BookII','BookIII','BookIV','BookV','BookVI','BookX','BookXI'],
    statement:'Golden-ratio line lemmas (XIII.1–12), sphere-inscribed constructions of Tetrahedron, Octahedron, Cube, Icosahedron (Minor edge), Dodecahedron (Apotome edge), and proof that only 5 regular polyhedra exist (XIII.18).',
    formula:'s₅² = s₆² + s₁₀² · Only 5 Regular Polyhedra (XIII.18)', audit:'Grand climax of the canonical Elements! Connects Book X irrationals directly to 3D symmetry.' },
  { id:'BookXIV', num:'XIV', count:8, status:'COMPLETE', apocryphal:true, milestone:'M2.5', layer:8,
    domain:'Apocryphal Polyhedra', provenance:'Hypsicles of Alexandria (c. 150 BCE) [APOCRYPHAL]', citation:'Heiberg Vol. V; Heath Vol. III App. I',
    title:'Hypsicles: Dodecahedron & Icosahedron in the Same Sphere', deps:['BookIV','BookV','BookVI','BookXII','BookXIII'],
    statement:'Proves that the dodecahedron and icosahedron inscribed in the same sphere share the same circumcircle for their faces, and their Surface Area ratio equals their Volume ratio.',
    formula:'Area(D):Area(I) = Vol(D):Vol(I) = Edge(Cube):Edge(Icos)', audit:'Strictly segregated Apocryphal Book XIV (post-Euclidean extension by Hypsicles).' },
  { id:'BookXV', num:'XV', count:7, status:'COMPLETE', apocryphal:true, milestone:'M2.5', layer:8,
    domain:'Apocryphal Dual Solids', provenance:'School of Isidore of Miletus (c. 6th c. CE) [APOCRYPHAL]', citation:'Heiberg Vol. V; Heath Vol. III App. II',
    title:'Isidore School: Nested Dual Polyhedra & Dihedral Angles', deps:['BookIV','BookXI','BookXIII','BookXIV'],
    statement:'Inscribes Platonic solids inside one another (duality), enumerates edge/vertex counts, and constructs dihedral angles of all five regular polyhedra.',
    formula:'Tetra⊂Cube · Octa⊂Cube · Icos⊂Dodec · Dihedral cos θ', audit:'Strictly segregated Apocryphal Book XV (Byzantine compilation; lacks Euler V−E+F=2).' }
];

// ============================================================================
// 2. COMPLETE PROPOSITION DATASETS (465 CANONICAL + 15 APOCRYPHAL + AXIOMS)
// ============================================================================
const BOOK_I_AXIOMS = [
  ['P1','Postulate 1 (Draw Straight Line)',[],'To draw a straight line from any point to any point.','∀A B, ∃ Line(A,B)','Book I Postulate 1. Neutral geometry.','Postulate'],
  ['P2','Postulate 2 (Extend Segment)',[],'To produce a finite straight line continuously in a straight line.','Segment extends continuously','Book I Postulate 2. Neutral geometry.','Postulate'],
  ['P3','Postulate 3 (Draw Circle)',[],'To describe a circle with any center and radius.','∀O P, ∃ Circle(O, OP)','Book I Postulate 3 (collapsible compass).','Postulate'],
  ['P4','Postulate 4 (All Right Angles Equal)',[],'That all right angles are equal to one another.','Right(α) ∧ Right(β) ⇒ α = β','Book I Postulate 4. Homogeneity of space.','Postulate'],
  ['P5','Postulate 5 (Parallel Postulate)',[],'If a transversal makes interior angles on one side less than two right angles, the lines meet on that side.','α + β < 180° ⇒ Lines intersect','THE EUCLIDEAN DIVIDE! First invoked at I.29; separates Neutral from Euclidean geometry.','Postulate'],
  ['C1','Common Notion 1 (Transitivity of Equality)',[],'Things which are equal to the same thing are also equal to one another.','a = c ∧ b = c ⇒ a = b','Book I Common Notion 1.','Common Notion'],
  ['C2','Common Notion 2 (Addition of Equals)',[],'If equals be added to equals, the wholes are equal.','a = b ∧ c = d ⇒ a + c = b + d','Book I Common Notion 2.','Common Notion'],
  ['C3','Common Notion 3 (Subtraction of Equals)',[],'If equals be subtracted from equals, the remainders are equal.','a = b ∧ c = d ⇒ a − c = b − d','Book I Common Notion 3.','Common Notion'],
  ['C4','Common Notion 4 (Superposition)',[],'Things which coincide with one another are equal to one another.','Congruent ⇒ Equal','Book I Common Notion 4 (superposition critique → H_SAS).','Common Notion'],
  ['C5','Common Notion 5 (Whole > Part)',[],'The whole is greater than the part.','Part(A, B) ⇒ A < B','Book I Common Notion 5 (Archimedean order).','Common Notion'],
  ['H_Cont','Hidden Axiom: Circle/Line Continuity',[],'Two circles whose centers are closer than the sum of radii (and farther than their difference) intersect.','Circle–Circle & Line–Circle intersection','Hidden Lean 4 Axiom (AUD-001): Missing in I.1, I.22, Book III.','Hidden Axiom'],
  ['H_Order','Hidden Axiom: Pasch Betweenness & Order',[],'A line entering a triangle through one side must exit through one of the other two sides.','Pasch Axiom (Hilbert Group II)','Hidden Lean 4 Axiom (AUD-002): Needed in I.16, I.21, I.35–47.','Hidden Axiom'],
  ['H_SAS','Hidden Axiom: SAS Congruence',[],'Replaces Euclid’s informal rigid-motion superposition in I.4 with an explicit congruence axiom.','SAS Congruence (Hilbert III.5)','Hidden Lean 4 Axiom (AUD-003): Formalizes I.4 without motion.','Hidden Axiom'],
  ['H_Area','Hidden Axiom: Scissors-Congruence Area',[],'Area is an additive, congruence-invariant measure on polygons supporting subtraction.','Area(A ⊔ B) = Area(A) + Area(B)','Hidden Lean 4 Axiom (AUD-004): Underlies I.35–47 and Book II.','Hidden Axiom']
];

const BOOK_I_PROPS = [
  ['I.1','Equilateral Triangle Construction',['P1','P3','C1','H_Cont'],'On a given finite straight line to construct an equilateral triangle.','AB = BC = CA','Opens the Elements; famous circle-intersection gap (H_Cont).',1],
  ['I.2','Transfer Segment to a Given Point',['P1','P2','P3','C1','C3','I.1'],'To place at a given point a straight line equal to a given straight line.','∃AL = BC','Proves Euclid’s collapsible compass equals a rigid compass.',0],
  ['I.3','Cut Off Equal Segment',['P3','C1','I.2'],'Given two unequal straight lines, to cut off from the greater a segment equal to the less.','∃AE ⊂ AB, AE = CD','Uses I.2 + P3.',0],
  ['I.4','SAS Triangle Congruence',['C4','H_SAS'],'If two triangles have two sides and the included angle equal, the triangles are congruent.','SAS ⇒ △ABC ≅ △DEF','Uses superposition (C4) → Hilbert axiom H_SAS.',1],
  ['I.5','Pons Asinorum (Isosceles Base Angles)',['P2','C3','I.3','I.4'],'In isosceles triangles the angles at the base are equal to one another.','AB = AC ⇒ ∠B = ∠C','Bridge of Asses; foundational symmetry theorem.',1],
  ['I.6','Converse of Isosceles Triangle',['P1','C5','I.3','I.4'],'If two angles of a triangle are equal, the sides opposite them are also equal.','∠B = ∠C ⇒ AB = AC','First proof by contradiction in the Elements.',0],
  ['I.7','Uniqueness of Triangle on Same Base',['P1','C5','I.5'],'On the same base and on the same side, there cannot be two distinct triangles with equal pairs of sides.','Side-rigidity lemma','Immediate precursor to I.8 SSS.',0],
  ['I.8','SSS Triangle Congruence',['C4','I.7'],'If two triangles have all three sides equal respectively, their angles are equal.','SSS ⇒ △ABC ≅ △DEF','Proved via I.7 uniqueness.',1],
  ['I.9','Bisect a Rectilinear Angle',['P1','I.1','I.3','I.8'],'To bisect a given rectilinear angle.','∠BAD = ∠CAD','Uses I.1 equilateral + I.8 SSS.',0],
  ['I.10','Bisect a Finite Straight Line',['I.1','I.4','I.9'],'To bisect a given finite straight line.','AM = MB','Bisects vertex angle of equilateral △.',0],
  ['I.11','Erect Perpendicular at Point on Line',['P1','I.1','I.3','I.8'],'To draw a straight line at right angles to a given straight line from a given point on it.','CF ⊥ AB (C ∈ AB)','Used in I.46 square construction.',0],
  ['I.12','Drop Perpendicular from External Point',['P1','P3','I.8','I.10','H_Cont'],'To a given infinite straight line, from a given point not on it, to draw a perpendicular.','CH ⊥ AB (C ∉ AB)','Requires line–circle intersection H_Cont.',0],
  ['I.13','Supplementary Angles Equal Two Right Angles',['C2','I.11'],'If a straight line set up on a straight line makes angles, it makes either two right angles or angles equal to two right angles.','∠CBA + ∠CBD = 2R','Key linear-pair theorem.',0],
  ['I.14','Converse of Supplementary Angles (Collinearity)',['P2','P4','C1','C3','I.13'],'If two lines at a point make adjacent angles equal to two right angles, they form a straight line.','∠CBA + ∠CBD = 2R ⇒ A-B-D collinear','Used directly in I.47 Pythagoras!',0],
  ['I.15','Vertical Angles Are Equal',['P4','C1','C3','I.13'],'If two straight lines cut one another, they make the vertical angles equal.','∠AEC = ∠DEB','Follows directly from I.13.',0],
  ['I.16','Exterior Angle Theorem (Strict Inequality)',['P1','P2','C5','I.3','I.4','I.10','I.15','H_Order'],'In any triangle, if one side is produced, the exterior angle is greater than either interior opposite angle.','∠ext > ∠int₁, ∠int₂','Valid in Neutral geometry (fails on sphere!).',1],
  ['I.17','Sum of Any Two Triangle Angles < 2R',['P2','I.13','I.16'],'In any triangle two angles taken together in any manner are less than two right angles.','∠A + ∠B < 2R','Immediate corollary of I.16.',0],
  ['I.18','Greater Side Subtends Greater Angle',['P1','I.3','I.5','I.16'],'In any triangle the greater side subtends the greater angle.','AC > AB ⇒ ∠B > ∠C','Feeds into I.19 & I.20.',0],
  ['I.19','Greater Angle Subtended by Greater Side',['I.5','I.18'],'In any triangle the greater angle is subtended by the greater side.','∠B > ∠C ⇒ AC > AB','Converse of I.18.',0],
  ['I.20','Triangle Inequality',['P1','P2','I.3','I.5','I.19'],'In any triangle two sides taken together are greater than the remaining one.','AB + AC > BC','Cornerstone metric axiom.',1],
  ['I.21','Internal Triangle Has Shorter Sides & Larger Angle',['P2','I.16','I.20','H_Order'],'If from the ends of one side of a triangle two lines are constructed meeting within, they are less than the remaining sides but contain a greater angle.','BD+DC < BA+AC ∧ ∠BDC > ∠BAC','Requires Pasch H_Order.',0],
  ['I.22','Construct Triangle from Three Given Sides',['P1','P3','I.3','I.20','H_Cont'],'Out of three straight lines satisfying the triangle inequality, to construct a triangle.','a+b>c ⇒ ∃△(a,b,c)','Uses H_Cont circle intersection.',0],
  ['I.23','Copy a Rectilinear Angle',['P1','I.8','I.22'],'On a given straight line and at a point on it to construct an angle equal to a given angle.','Construct ∠ = ∠α','Engine of I.31 parallel construction.',0],
  ['I.24','Hinge Theorem (SAS Inequality)',['P1','I.3','I.4','I.5','I.19','I.23'],'Two triangles with two equal sides and larger included angle have larger opposite side.','∠A > ∠D ⇒ BC > EF','Converse is I.25.',0],
  ['I.25','Converse Hinge Theorem (SSS Inequality)',['I.4','I.24'],'Two triangles with two equal sides and larger third side have larger included angle.','BC > EF ⇒ ∠A > ∠D','Trichotomy from I.4 & I.24.',0],
  ['I.26','ASA and AAS Triangle Congruence',['P1','I.3','I.4','I.16'],'Two triangles with two equal angles and one corresponding equal side are congruent.','ASA / AAS ⇒ △ABC ≅ △DEF','Completes neutral congruence triad.',1],
  ['I.27','Alternate Interior Angles Imply Parallel',['I.16'],'If a straight line falling on two straight lines makes the alternate angles equal, the lines are parallel.','∠alt₁ = ∠alt₂ ⇒ l₁ ∥ l₂','P5-free! Proved via I.16.',1],
  ['I.28','Corresponding / Supplementary Angles Imply Parallel',['I.13','I.15','I.27'],'If exterior = interior opposite or interior same-side = 2R, lines are parallel.','∠corr equal ∨ ∠same = 2R ⇒ l₁ ∥ l₂','Last proposition before P5 enters.',0],
  ['I.29','Parallel Lines Imply Equal Alternate Angles',['P5','I.13','I.15'],'A straight line falling on parallel lines makes alternate angles equal, corresponding equal, and interior same-side = 2R.','l₁ ∥ l₂ ⇒ ∠alt₁ = ∠alt₂','FIRST USE OF POSTULATE 5! Crosses the Euclidean boundary.',1],
  ['I.30','Transitivity of Parallelism',['I.27','I.29'],'Straight lines parallel to the same straight line are also parallel to one another.','l₁ ∥ l₃ ∧ l₂ ∥ l₃ ⇒ l₁ ∥ l₂','Equivalent to Playfair’s Axiom.',0],
  ['I.31','Construct Parallel Through External Point',['P1','I.23','I.27'],'Through a given point to draw a straight line parallel to a given straight line.','∃l ∋ P, l ∥ m','P5-FREE! Strictly Neutral Geometry (AUD-005).',1],
  ['I.32','Angle Sum of Triangle = 2 Right Angles',['P2','I.13','I.29','I.31'],'In any triangle, exterior angle equals sum of interior opposite angles, and the three interior angles equal two right angles.','∠A + ∠B + ∠C = 180°','Equivalent to P5; Euclidean hallmark.',1],
  ['I.33','Lines Joining Equal & Parallel Segments Are Parallel',['P1','I.4','I.27','I.29'],'The straight lines joining equal and parallel straight lines at the extremities in the same directions are equal and parallel.','Parallelogram criterion','Leads to I.34.',0],
  ['I.34','Opposite Sides & Angles of Parallelogram Equal',['P1','I.4','I.26','I.29'],'In parallelogrammic areas the opposite sides and angles are equal, and the diameter bisects the areas.','▱: opp sides/angles =; diag bisects','Workhorse of Book I & II.',0],
  ['I.35','Parallelograms on Same Base & Parallels Equal',['C2','C3','I.4','I.29','I.34','H_Area'],'Parallelograms which are on the same base and in the same parallels are equal to one another.','Area(▱₁) = Area(▱₂)','Shear invariance of area (H_Area).',0],
  ['I.36','Parallelograms on Equal Bases & Parallels Equal',['P1','C1','I.33','I.34','I.35'],'Parallelograms on equal bases and in the same parallels are equal to one another.','b₁ = b₂ ⇒ Area(▱₁) = Area(▱₂)','Extends I.35.',0],
  ['I.37','Triangles on Same Base & Parallels Equal',['I.31','I.34','I.35'],'Triangles which are on the same base and in the same parallels are equal to one another.','Area(△₁) = Area(△₂)','Half of I.35.',0],
  ['I.38','Triangles on Equal Bases & Parallels Equal',['I.31','I.34','I.36'],'Triangles on equal bases and in the same parallels are equal to one another.','b₁ = b₂ ⇒ Area(△₁) = Area(△₂)','Feeds into VI.1.',0],
  ['I.39','Equal Triangles on Same Base Lie in Same Parallels',['P1','C5','I.31','I.37'],'Equal triangles on the same base and on the same side are in the same parallels.','Converse of I.37','Used in VI.2.',0],
  ['I.40','Equal Triangles on Equal Bases Lie in Same Parallels',['P1','C5','I.31','I.38'],'Equal triangles on equal bases and on the same side are in the same parallels.','Converse of I.38','Symmetry of I.39.',0],
  ['I.41','Parallelogram = Twice Triangle on Same Base',['P1','I.34','I.37'],'If a parallelogram have the same base with a triangle and be in the same parallels, the parallelogram is double of the triangle.','Area(▱) = 2·Area(△)','Direct pillar of I.47 Pythagoras!',1],
  ['I.42','Construct Parallelogram Equal to Triangle',['P1','I.10','I.23','I.31','I.38','I.41'],'To construct, in a given rectilinear angle, a parallelogram equal to a given triangle.','∃▱ = Area(△)','Feeds into I.44–45.',0],
  ['I.43','Complements About Diagonal of Parallelogram Equal',['C3','I.34','H_Area'],'In any parallelogram the complements of the parallelograms about the diameter are equal to one another.','Complement₁ = Complement₂','Engine of area application (I.44, VI.28).',0],
  ['I.44','Apply Parallelogram Equal to Triangle on Given Line',['P1','P2','I.15','I.29','I.31','I.42','I.43'],'To a given straight line to apply, in a given angle, a parallelogram equal to a given triangle.','Geometric division of area','Feeds into I.45 & Book X.',0],
  ['I.45','Construct Parallelogram Equal to Any Polygon',['P1','I.14','I.29','I.30','I.33','I.34','I.42','I.44'],'To construct, in a given rectilinear angle, a parallelogram equal to a given rectilinear figure.','Area(Polygon) = Area(▱)','Master polygon rectification.',0],
  ['I.46','Construct Square on a Given Segment',['I.3','I.11','I.29','I.31','I.34'],'On a given straight line to describe a square.','Construct □(AB)','Direct pillar of I.47 Pythagoras!',0],
  ['I.47','Pythagorean Theorem',['P1','C2','I.4','I.14','I.31','I.41','I.46','H_Area'],'In right-angled triangles the square on the side subtending the right angle equals the squares on the sides containing the right angle.','a² + b² = c²','CROWN JEWEL OF BOOK I! Windmill proof via I.4, I.14, I.41, I.46.',1],
  ['I.48','Converse of the Pythagorean Theorem',['P1','P4','C1','I.3','I.8','I.11','I.47'],'If in a triangle the square on one side equals the squares on the remaining two sides, the angle contained by those two sides is right.','a² + b² = c² ⇒ ∠C = 90°','Closes Book I.',1]
];

const BOOK_II_PROPS = [
  ['II.1','Distributive Law for Rectangles',['I.3','I.11','I.31','I.34','H_Area'],'If there be two straight lines and one of them be cut into any number of segments, the rectangle contained by the two equals the sum of rectangles on the segments.','a(b+c+d) = ab + ac + ad','Foundation of Book II geometric algebra.',0],
  ['II.2','Square = Sum of Two Sub-Rectangles',['I.31','I.46','II.1'],'If a straight line be cut at random, the rectangles contained by the whole and each segment equal the square on the whole.','(a+b)a + (a+b)b = (a+b)²','Special case of II.1.',0],
  ['II.3','Rectangle = Square + Sub-Rectangle',['I.31','I.46','II.1'],'If a straight line be cut at random, the rectangle of whole and one segment equals rectangle of segments plus square on that segment.','(a+b)b = ab + b²','Feeds into II.4.',0],
  ['II.4','Square of a Sum',['I.4','I.5','I.6','I.29','I.31','I.34','I.43','I.46'],'If a straight line be cut at random, the square on the whole equals the squares on the segments plus twice their rectangle.','(a+b)² = a² + 2ab + b²','Landmark algebraic identity; heavily used in Book X.',1],
  ['II.5','Difference of Squares (Internal Cut)',['I.31','I.36','I.43','I.46','II.4'],'If a line is cut into equal and unequal segments, the rectangle of unequal segments plus square on line between cuts equals square on half.','(a+b)(a−b) + b² = a²','Solves elliptic quadratics; feeds II.14.',1],
  ['II.6','Difference of Squares (External Cut)',['I.31','I.36','I.43','I.46','II.4'],'If a line is bisected and a segment added, rectangle of whole-with-added and added plus square on half equals square on half-plus-added.','(2a+b)b + a² = (a+b)²','Engine of II.11 Golden Section!',0],
  ['II.7','Square of a Difference',['I.34','I.43','I.46','II.4'],'If a line be cut at random, the square on the whole plus square on one segment equals twice their rectangle plus square on the other.','a² + b² = 2ab + (a−b)²','Used in Book X apotomes & II.13.',0],
  ['II.8','Four Times Rectangle Identity',['I.34','I.36','I.43','I.46','II.4'],'Four times the rectangle of whole and segment plus square on other segment equals square on whole plus segment.','4ab + (a−b)² = (a+b)²','Pythagorean quadruple link.',0],
  ['II.9','Sum of Squares on Unequal Segments',['I.5','I.11','I.29','I.32','I.34','I.47'],'Sum of squares on unequal segments is double the sum of squares on half and line between cuts.','(a+b)² + (a−b)² = 2(a² + b²)','Parallelogram law precursor.',0],
  ['II.10','External Sum of Squares Identity',['I.5','I.11','I.29','I.32','I.34','I.47'],'Sum of squares on whole-plus-added and added equals double sum of squares on half and half-plus-added.','(2a+b)² + b² = 2(a² + (a+b)²)','Feeds Pell-equation ratios (Side & Diagonal numbers).',0],
  ['II.11','Golden Section (Extreme & Mean Ratio)',['I.10','I.11','I.46','I.47','II.6'],'To cut a given straight line so that the rectangle contained by the whole and one segment equals the square on the remaining segment.','a(a−x) = x² ⇒ x/a = (√5−1)/2','Crown jewel of Book II! Feeds IV.10–11 & Book XIII.',1],
  ['II.12','Law of Cosines (Obtuse Triangle)',['I.12','I.47','II.4'],'In obtuse-angled triangles the square on the side subtending the obtuse angle exceeds the squares on the sides containing it by twice the rectangle of one side and the projection.','c² = a² + b² + 2ap','Generalizes I.47 to obtuse triangles.',1],
  ['II.13','Law of Cosines (Acute Triangle)',['I.12','I.47','II.7'],'In acute-angled triangles the square on the side subtending an acute angle is less than the squares on the other two sides by twice the rectangle of one side and the projection.','c² = a² + b² − 2ap','Generalizes I.47 to acute triangles.',0],
  ['II.14','Quadrature of Any Rectilinear Figure',['I.10','I.11','I.45','I.47','II.5','H_Cont'],'To construct a square equal to a given rectilinear figure.','Construct x = √(ab) = √Area(P)','Geometric square root! Closes Book II.',1]
];

const BOOK_III_PROPS = [
  ['III.1','Find the Center of a Given Circle',['I.8','I.10','I.11'],'To find the center of a given circle.','Perpendicular bisector of chord passes through O','Opens Book III.',0],
  ['III.2','Chord Lies Strictly Inside Circle',['I.5','I.16','I.19'],'If on the circumference of a circle two points be taken at random, the straight line joining them falls within the circle.','Convexity of the disk','Uses I.5 + I.16 + I.19.',0],
  ['III.3','Diameter Bisects Chord ↔ Perpendicular',['I.4','I.5','I.8','I.26'],'If a straight line through the center bisects a chord not through the center, it is perpendicular to it, and conversely.','OM bisects AB ⇔ OM ⊥ AB','Fundamental chord symmetry.',0],
  ['III.4','Two Non-Diameter Chords Do Not Bisect Each Other',['III.1','III.3'],'If in a circle two straight lines cut one another which are not through the center, they do not bisect one another.','No two non-diameters share midpoint','Follows from III.3.',0],
  ['III.5','Intersecting Circles Have Different Centers',['P1','C1','C5'],'If two circles cut one another, they will not have the same center.','O₁ ≠ O₂','Direct from C5.',0],
  ['III.6','Internally Tangent Circles Have Different Centers',['P1','C1','C5'],'If two circles touch one another internally, they will not have the same center.','O₁ ≠ O₂','Parallel to III.5.',0],
  ['III.7','Extreme Distances from Interior Point to Circle',['I.4','I.20','I.24'],'From an interior non-center point, the segment through the center is greatest and its complement least.','Max/Min radii from interior P','Uses triangle inequality I.20.',0],
  ['III.8','Extreme Distances from Exterior Point to Circle',['I.20','I.21','I.24'],'From an exterior point, the segment through the center is greatest and its external part least.','Max/Min distances from exterior P','Exterior counterpart of III.7.',0],
  ['III.9','Point with Three Equal Segments to Circle Is Center',['I.8','I.10','III.1','III.3'],'If a point within a circle has more than two equal segments falling on the circumference, it is the center.','PA=PB=PC ⇒ P=O','Uniqueness of circumcenter.',0],
  ['III.10','Two Circles Intersect in at Most Two Points',['I.10','I.11','III.1','III.5'],'A circle does not cut a circle at more points than two.','|C₁ ∩ C₂| ≤ 2','Uses III.5 + III.9.',0],
  ['III.11','Centers of Internally Tangent Circles Collinear with Contact',['I.5','I.20','III.1'],'If two circles touch internally, the line joining their centers passes through the point of contact.','O₁–O₂–T collinear','Feeds into tangency constructions.',0],
  ['III.12','Centers of Externally Tangent Circles Collinear with Contact',['I.20','III.1'],'If two circles touch externally, the line joining their centers passes through the point of contact.','O₁–T–O₂ collinear','Uses triangle inequality I.20.',0],
  ['III.13','Two Circles Touch at Most at One Point',['I.11','III.2','III.11','III.12'],'A circle does not touch a circle at more points than one, whether internally or externally.','Unique tangency point','Combines III.11 & III.12.',0],
  ['III.14','Equal Chords Are Equidistant from Center',['I.12','I.47','III.1','III.3'],'In a circle equal straight lines are equally distant from the center, and conversely.','AB = CD ⇔ d(O,AB) = d(O,CD)','Uses I.47 Pythagoras.',0],
  ['III.15','Diameter Is Greatest Chord; Closer Chord Is Greater',['I.12','I.20','I.47','III.14'],'Of straight lines in a circle the diameter is greatest, and of the rest that nearer the center is greater.','d₁ < d₂ ⇔ chord₁ > chord₂','Monotonicity of chords.',0],
  ['III.16','Perpendicular at Diameter Endpoint Is Tangent',['I.5','I.11','I.17','I.19'],'The straight line drawn at right angles to the diameter from its extremity falls outside the circle; horn angle is less than any acute angle.','l ⊥ OA at A ⇒ tangent · Horn angle','Famous non-Archimedean horn-angle remark!',1],
  ['III.17','Draw Tangent from External Point',['I.11','I.4','III.1','III.16'],'From a given point to draw a straight line touching a given circle.','Construct tangent PT','Uses concentric circle + III.16.',0],
  ['III.18','Radius to Point of Tangency Is Perpendicular',['I.12','I.17','I.19','III.1'],'If a straight line touch a circle, the line joined from the center to the point of contact is perpendicular to the tangent.','OT ⊥ tangent','Converse of III.16.',0],
  ['III.19','Perpendicular to Tangent Passes Through Center',['III.18'],'If a straight line touch a circle and a perpendicular be drawn at the point of contact, the center lies on it.','O ∈ perpendicular at T','Corollary of III.18.',0],
  ['III.20','Inscribed Angle Theorem',['I.5','I.32'],'In a circle the angle at the center is double the angle at the circumference when the angles have the same arc as base.','∠AOB = 2·∠ACB','Crown jewel of Book III! Uses I.32 (P5).',1],
  ['III.21','Angles in the Same Segment Are Equal',['III.1','III.20'],'In a circle the angles in the same segment are equal to one another.','∠ACB = ∠ADB','Direct corollary of III.20.',1],
  ['III.22','Opposite Angles of Cyclic Quadrilateral = 2R',['I.32','III.21'],'The opposite angles of quadrilaterals in circles are equal to two right angles.','∠A + ∠C = 180°','Fundamental cyclic-quad theorem.',0],
  ['III.23','No Two Similar Unequal Segments on Same Side of Chord',['III.21'],'On the same straight line there cannot be constructed two similar and unequal segments of circles on the same side.','Segment uniqueness','Precursor to III.24.',0],
  ['III.24','Similar Segments on Equal Chords Are Equal',['C4','III.23'],'Similar segments of circles on equal straight lines are equal to one another.','Congruent segments','Uses superposition + III.23.',0],
  ['III.25','Complete Circle from Given Arc Segment',['I.10','I.11','I.23','III.1','III.9'],'Given a segment of a circle, to describe the complete circle of which it is a segment.','Reconstruct circle from arc','3-case angle split.',0],
  ['III.26','Equal Angles Stand on Equal Arcs',['I.4','I.26','III.20','III.24'],'In equal circles equal angles stand on equal circumferences, whether at centers or circumferences.','∠₁ = ∠₂ ⇒ arc₁ = arc₂','Feeds VI.33.',0],
  ['III.27','Angles on Equal Arcs Are Equal',['III.26'],'In equal circles angles standing on equal circumferences are equal to one another.','arc₁ = arc₂ ⇒ ∠₁ = ∠₂','Converse of III.26.',0],
  ['III.28','Equal Chords Cut Off Equal Arcs',['I.8','III.1','III.26'],'In equal circles equal straight lines cut off equal circumferences.','chord₁ = chord₂ ⇒ arc₁ = arc₂','Uses SSS I.8.',0],
  ['III.29','Equal Arcs Subtend Equal Chords',['I.4','III.1','III.27'],'In equal circles equal circumferences are subtended by equal straight lines.','arc₁ = arc₂ ⇒ chord₁ = chord₂','Converse of III.28.',0],
  ['III.30','Bisect a Given Circular Arc',['I.4','I.10','I.11','III.1','III.28'],'To bisect a given circumference.','Perp bisector of chord bisects arc','Used in Book IV & XII.2.',0],
  ['III.31','Thales’s Semicircle Theorem',['I.5','I.32'],'In a circle the angle in the semicircle is right, that in a greater segment less than right, and in a lesser greater than right.','AB diameter ⇒ ∠ACB = 90°','Landmark! Engine of VI.13 mean proportional.',1],
  ['III.32','Alternate Segment (Tangent–Chord) Theorem',['I.11','I.13','I.32','III.19','III.22','III.31'],'The angles a tangent makes with a chord equal the angles in the alternate segments of the circle.','∠BAT = ∠BCA','Crucial for IV.10 Golden Triangle!',1],
  ['III.33','Construct Circular Segment Admitting Given Angle',['I.10','I.11','I.23','III.16','III.32'],'On a given straight line to describe a segment of a circle admitting an angle equal to a given angle.','Locus of constant subtended angle','Uses III.32.',0],
  ['III.34','Cut Off Segment Admitting Given Angle',['I.23','III.17','III.32'],'From a given circle to cut off a segment admitting an angle equal to a given angle.','Dual of III.33','Uses III.17 + III.32.',0],
  ['III.35','Intersecting Chords Theorem (Power of Point)',['I.12','I.47','II.5','III.1','III.3'],'If in a circle two straight lines cut one another, the rectangle contained by the segments of the one equals that of the other.','AE · EB = CE · ED','Internal Power of a Point!',1],
  ['III.36','Tangent–Secant Theorem',['I.12','I.47','II.6','III.1','III.3','III.18'],'From an external point, the rectangle contained by the whole secant and external part equals the square on the tangent.','PA · PB = PT²','External Power of a Point!',1],
  ['III.37','Converse of Tangent–Secant Theorem',['I.8','III.17','III.18','III.36'],'If a segment from an external point has its square equal to the secant rectangle, it is tangent to the circle.','PA · PB = PT² ⇒ PT tangent','Used directly in IV.10 Golden Triangle!',0]
];

const BOOK_IV_PROPS = [
  ['IV.1','Fit a Given Chord into a Circle',['I.3','P3','H_Cont'],'Into a given circle to fit a straight line equal to a given line not greater than the diameter.','Chord AB = d ≤ 2R','Opens Book IV.',0],
  ['IV.2','Inscribe Equiangular Triangle in Circle',['I.23','I.32','III.17','III.32'],'In a given circle to inscribe a triangle equiangular with a given triangle.','△ ⊂ Circle via tangent III.32','Uses alternate segment theorem.',0],
  ['IV.3','Circumscribe Equiangular Triangle About Circle',['I.13','I.23','I.32','III.16','III.18'],'About a given circle to circumscribe a triangle equiangular with a given triangle.','Circle ⊂ △ via radial tangents','Dual of IV.2.',0],
  ['IV.4','Inscribe Circle in Triangle (Incircle)',['I.9','I.12','I.26','III.16'],'In a given triangle to inscribe a circle.','Angle bisectors concur at Incenter I','Landmark triangle center!',1],
  ['IV.5','Circumscribe Circle About Triangle (Circumcircle)',['I.4','I.10','I.11','P3'],'About a given triangle to circumscribe a circle.','Perp bisectors concur at Circumcenter O','Landmark triangle center!',1],
  ['IV.6','Inscribe Square in Circle',['I.4','I.11','III.1','III.31'],'In a given circle to inscribe a square.','Perpendicular diameters → Square','Feeds XII.2 exhaustion.',0],
  ['IV.7','Circumscribe Square About Circle',['I.11','I.28','I.31','I.34','III.17'],'About a given circle to circumscribe a square.','Tangents at perp diameters','Dual of IV.6.',0],
  ['IV.8','Inscribe Circle in Square',['I.10','I.12','I.31','I.34','III.16'],'In a given square to inscribe a circle.','Midlines give incenter','Feeds Book XV.',0],
  ['IV.9','Circumscribe Circle About Square',['I.4','I.8','I.34','P3'],'About a given square to circumscribe a circle.','Diagonals meet at circumcenter','Dual of IV.8.',0],
  ['IV.10','Construct Golden Isosceles Triangle (36°-72°-72°)',['I.5','I.32','II.11','III.32','III.37','IV.1','IV.5'],'To construct an isosceles triangle having each base angle double the remaining angle.','Angles 36°–72°–72° · side:base = φ','Masterpiece bridge between II.11, III.37 & IV.11!',1],
  ['IV.11','Inscribe Regular Pentagon in Circle',['I.9','III.26','III.29','IV.2','IV.10'],'In a given circle to inscribe an equilateral and equiangular pentagon.','Regular 5-gon via 36°-72°-72° △','Crown jewel of Book IV! Feeds Book XIII.',1],
  ['IV.12','Circumscribe Regular Pentagon About Circle',['I.4','I.8','III.16','III.17','IV.11'],'About a given circle to circumscribe a regular pentagon.','Tangents at IV.11 vertices','Dual of IV.11.',0],
  ['IV.13','Inscribe Circle in Regular Pentagon',['I.4','I.9','I.12','I.26','III.16'],'In a given regular pentagon to inscribe a circle.','Angle bisectors concur','Uses IV.4 pattern.',0],
  ['IV.14','Circumscribe Circle About Regular Pentagon',['I.4','I.6','I.9','P3'],'About a given regular pentagon to circumscribe a circle.','Same center as IV.13','Dual of IV.13.',0],
  ['IV.15','Inscribe Regular Hexagon in Circle',['I.1','I.5','I.15','I.32','III.26','III.29'],'In a given circle to inscribe an equilateral and equiangular hexagon.','s₆ = R (6 equilateral △s)','Key to XIII.9–10.',1],
  ['IV.16','Inscribe Regular 15-gon in Circle',['III.30','IV.2','IV.11','IV.15'],'In a given circle to inscribe a 15-angled equilateral and equiangular figure.','1/3 − 1/5 = 2/15 → bisect arc','Closes Book IV! Coprime synthesis 3 & 5.',1]
];

const BOOK_V_FOUNDATIONS = [
  ['V_Def4','Archimedean Ratio Condition',[],'Magnitudes have a ratio to one another which are capable, when multiplied, of exceeding one another.','∀a,b>0, ∃n∈ℕ, n·a > b','Book V Def. 4: Archimedean property. 100% P5-free.','Definition'],
  ['V_Def5','Eudoxus Equality of Ratios',[],'Four magnitudes are in the same ratio iff all equimultiples preserve order simultaneously.','a:b = c:d ⇔ ∀m,n, (ma ⋚ nb ⇔ mc ⋚ nd)','Book V Def. 5: Anticipates Dedekind cuts. 100% P5-free.','Definition'],
  ['V_Def7','Eudoxus Greater Ratio',[],'a:b > c:d iff there exist m,n such that ma > nb while mc ≤ nd.','a:b > c:d ⇔ ∃m,n, ma > nb ∧ mc ≤ nd','Book V Def. 7: Strict order on ratios.','Definition'],
  ['V_CN','Magnitude Arithmetic Axioms',[],'Ordered commutative semigroup axioms for continuous magnitudes.','(Mag, +, <) ordered semigroup','Implicit algebra of magnitudes in Book V.','Common Notion'],
  ['H_FourthProp','Hidden Axiom: Fourth Proportional',[],'Assumes for any magnitudes a,b,c there exists x with a:b = c:x (used in V.18).','∀a,b,c, ∃x, a:b = c:x','Hidden Lean 4 Axiom (AUD-011): Unproved in Book V; constructed for segments in VI.12.','Hidden Axiom'],
  ['H_MagArch','Hidden Axiom: Magnitude Divisibility',[],'Continuous magnitudes admit arbitrary equimultiples and order trichotomy.','Trichotomy + Archimedean','Hidden Lean 4 Axiom for Eudoxus magnitudes.','Hidden Axiom']
];

const BOOK_V_PROPS = [
  ['V.1','Distributive Law for Equimultiples',['V_CN'],'If any number of magnitudes are equimultiples of as many magnitudes, their sum is the same multiple of the sum.','m(a+b+c) = ma + mb + mc','Foundation of Book V.',0],
  ['V.2','Sum of Multiples',['V_CN'],'If first is same multiple of second as third of fourth, and fifth of second as sixth of fourth, sums are equimultiples.','(m+n)a = ma + na','Additive equimultiples.',0],
  ['V.3','Multiple of a Multiple',['V.2'],'Equimultiples of equimultiples are equimultiples.','k(ma) = (km)a','Associativity of scalar multiples.',0],
  ['V.4','Equimultiples Preserve Same Ratio',['V_Def5','V.3'],'If a:b = c:d, then ma:nb = mc:nd.','a:b = c:d ⇒ ma:nb = mc:nd','Core Eudoxus invariance.',0],
  ['V.5','Difference of Equimultiples',['V.1','V_CN'],'m(a−b) = ma − mb.','m(a−b) = ma − mb','Requires subtraction in Mag.',0],
  ['V.6','Difference of Multiples',['V.2','V_CN'],'(m−n)a = ma − na.','(m−n)a = ma − na','Subtractive equimultiples.',0],
  ['V.7','Equal Magnitudes Have Equal Ratios',['V_Def5'],'Equal magnitudes have the same ratio to the same magnitude, and conversely.','a = b ⇒ a:c = b:c','Congruence of ratios.',0],
  ['V.8','Greater Magnitude Has Greater Ratio',['V_Def4','V_Def7','H_MagArch'],'Of unequal magnitudes, the greater has a greater ratio to the same magnitude.','a > b ⇒ a:c > b:c','Uses Archimedean V_Def4.',0],
  ['V.9','Equal Ratios Imply Equal Magnitudes',['V.8'],'Magnitudes having the same ratio to the same magnitude are equal.','a:c = b:c ⇒ a = b','Converse of V.7 via V.8.',0],
  ['V.10','Greater Ratio Implies Greater Magnitude',['V.7','V.8'],'Of magnitudes having ratios to the same, that with the greater ratio is greater.','a:c > b:c ⇒ a > b','Trichotomy converse of V.8.',0],
  ['V.11','Transitivity of Equal Ratios',['V_Def5'],'Ratios which are the same with the same ratio are also the same with one another.','a:b = c:d ∧ c:d = e:f ⇒ a:b = e:f','Equivalence relation on ratios.',1],
  ['V.12','Sum of Antecedents & Consequents',['V_Def5','V.1'],'If a:b = c:d = e:f, then a:b = (a+c+e):(b+d+f).','a:b = (Σaᵢ):(Σbᵢ)','Key for similar polygons & Book X.',0],
  ['V.13','Order Substitution in Ratios',['V_Def5','V_Def7'],'If a:b = c:d and c:d > e:f, then a:b > e:f.','a:b = c:d > e:f ⇒ a:b > e:f','Order compatibility.',0],
  ['V.14','Order Preservation in Proportion',['V.7','V.8','V.10','V.13'],'If a:b = c:d, then a ⋚ c ⇔ b ⋚ d.','a:b = c:d ⇒ (a ⋚ c ⇔ b ⋚ d)','Used in V.16 Alternando.',0],
  ['V.15','Parts Have Same Ratio as Equimultiples',['V.7','V.12'],'Parts have the same ratio as the same multiples of them.','a:b = ma:mb','Cancellation of common factor.',0],
  ['V.16','Alternando (Alternation)',['V_Def5','V.11','V.14','V.15'],'If four homogeneous magnitudes are proportional, they are also proportional alternately.','a:b = c:d ⇒ a:c = b:d','Landmark of Book V.',1],
  ['V.17','Separando (Separation)',['V_Def5','V.1','V.2'],'If magnitudes are proportional componendo, they are also proportional separando.','(a+b):b = (c+d):d ⇒ a:b = c:d','Used throughout Book VI & X.',0],
  ['V.18','Componendo (Composition)',['V.14','V.17','H_FourthProp'],'If magnitudes are proportional separando, they are also proportional componendo.','a:b = c:d ⇒ (a+b):b = (c+d):d','Uses H_FourthProp (AUD-011).',1],
  ['V.19','Difference of Proportionals',['V.11','V.16','V.17'],'If whole:whole = subtracted:subtracted, then remainder:remainder = whole:whole.','a:b = c:d ⇒ (a−c):(b−d) = a:b','Feeds into V.24.',0],
  ['V.20','Order in Ex Aequali Chains',['V.7','V.8','V.10','V.13'],'If a:b = d:e and b:c = e:f, then a ⋚ c ⇔ d ⋚ f.','Order chain lemma','Feeds into V.22.',0],
  ['V.21','Order in Perturbed Chains',['V.7','V.8','V.10','V.13'],'If a:b = e:f and b:c = d:e, then a ⋚ c ⇔ d ⋚ f.','Perturbed order lemma','Feeds into V.23.',0],
  ['V.22','Ex Aequali (Composition of Ratios)',['V_Def5','V.4','V.20'],'If a:b = d:e and b:c = e:f, then a:c = d:f.','a:b = d:e ∧ b:c = e:f ⇒ a:c = d:f','Landmark ratio transitivity.',1],
  ['V.23','Ex Aequali Perturbata',['V_Def5','V.4','V.11','V.15','V.21'],'If a:b = e:f and b:c = d:e, then a:c = d:f.','Perturbed ratio composition','Used in Book VI & XII.',0],
  ['V.24','Sum of First & Fifth Proportionals',['V.7','V.18','V.22'],'If a:c = d:f and b:c = e:f, then (a+b):c = (d+e):f.','Additive numerator law','Used in Book VI & X.',0],
  ['V.25','Greatest + Least > Other Two',['V.7','V.11','V.14','V.19'],'If four magnitudes are proportional, the greatest and least together are greater than the remaining two.','a:b = c:d (a max) ⇒ a+d > b+c','Closes Book V.',0]
];

const BOOK_VI_FOUNDATIONS = [
  ['H_VI_Diorismos','Hidden Axiom: VI.27–29 Diorismos',[],'Maximum area of a parallelogram applied to a segment with defect is the square on the half (VI.27).','x(a−x) ≤ (a/2)²','Solvability condition for geometric quadratics in VI.28–29 (AUD-013).','Hidden Axiom']
];

const BOOK_VI_PROPS = [
  ['VI.1','Triangles & Parallelograms of Same Height',['I.38','I.41','V_Def5'],'Triangles and parallelograms under the same height are to one another as their bases.','Area(△₁):Area(△₂) = b₁:b₂','Bridge between Book I areas & Book V Eudoxus.',1],
  ['VI.2','Parallel Cut in Triangle (Thales)',['I.37','I.38','V.7','V.11','VI.1'],'A line parallel to one side of a triangle cuts the other two sides proportionally, and conversely.','DE ∥ BC ⇔ AD:DB = AE:EC','Fundamental Similarity Theorem.',1],
  ['VI.3','Angle Bisector Theorem',['I.29','I.31','I.5','VI.2'],'The angle bisector of a triangle divides the opposite side in the ratio of the remaining sides.','BD:DC = AB:AC','Uses VI.2 + isosceles construction.',0],
  ['VI.4','Equiangular Triangles Are Similar',['I.28','I.29','I.34','VI.2'],'In equiangular triangles the sides about the equal angles are proportional.','AAA ⇒ Similar △s','Cornerstone of similarity.',1],
  ['VI.5','SSS Similarity',['I.8','I.23','I.32','VI.4'],'If two triangles have their sides proportional, they are equiangular.','SSS ratio ⇒ Similar △s','Converse of VI.4.',0],
  ['VI.6','SAS Similarity',['I.4','I.23','I.32','VI.4'],'Two triangles with one equal angle and proportional adjacent sides are equiangular.','SAS ratio ⇒ Similar △s','Used in Book X & XI.',0],
  ['VI.7','SSA Similarity (Ambiguous Case Resolved)',['I.17','I.32','VI.4'],'Two triangles with one equal angle, proportional sides about another, and third angles of same type are similar.','SSA similarity criterion','Case split on acute/obtuse.',0],
  ['VI.8','Altitude to Hypotenuse Similarity',['I.32','VI.4'],'In a right triangle, the perpendicular from the right angle divides it into two triangles similar to the whole.','h² = p·q · a² = c·p','Directly yields VI.13 & VI.31.',1],
  ['VI.9','Cut Off Prescribed Part of a Line',['I.3','I.31','VI.2'],'From a given straight line to cut off a prescribed part (1/n).','Construct a/n','Uses VI.2 parallel division.',0],
  ['VI.10','Divide a Line Similarly to Another',['I.31','VI.2'],'To cut a given uncut straight line similarly to a given cut straight line.','Proportional subdivision','Generalizes VI.9.',0],
  ['VI.11','Find Third Proportional',['I.3','I.31','VI.2'],'To two given straight lines to find a third proportional.','a:b = b:x','Geometric construction of b²/a.',0],
  ['VI.12','Find Fourth Proportional',['I.3','I.31','VI.2'],'To three given straight lines to find a fourth proportional.','a:b = c:x','Constructively proves H_FourthProp for segments.',0],
  ['VI.13','Find Mean Proportional',['I.10','I.11','III.31','VI.8'],'To two given straight lines to find a mean proportional.','x = √(a·b)','Engine of Book X square roots!',1],
  ['VI.14','Equal Parallelograms ↔ Reciprocal Sides',['I.14','I.31','V.7','VI.1'],'In equal and equiangular parallelograms the sides about the equal angles are reciprocally proportional.','Area(▱₁)=Area(▱₂) ⇔ a:c = d:b','Leads to VI.16.',0],
  ['VI.15','Equal Triangles ↔ Reciprocal Sides',['I.14','V.7','VI.1'],'In equal triangles having one angle equal, the sides about the equal angles are reciprocally proportional.','Area(△₁)=Area(△₂) ⇔ a:c = d:b','Triangle version of VI.14.',0],
  ['VI.16','Four Lines in Proportion ↔ Equal Rectangles',['I.11','VI.14'],'If four straight lines be proportional, the rectangle of extremes equals the rectangle of means.','a:b = c:d ⇔ a·d = b·c','Cross-multiplication law.',1],
  ['VI.17','Three Lines in Proportion ↔ Square on Mean',['VI.16'],'If three straight lines be proportional, the rectangle of extremes equals the square on the mean.','a:b = b:c ⇔ a·c = b²','Used in Book X & XIV.',0],
  ['VI.18','Construct Similar Polygon on Given Line',['I.23','I.32','VI.4','V.22'],'On a given straight line to describe a rectilinear figure similar and similarly situated to a given one.','Triangulate + VI.4','Feeds into VI.20 & VI.31.',0],
  ['VI.19','Similar Triangles in Duplicate Ratio',['I.34','V.11','VI.11','VI.15'],'Similar triangles are to one another in the duplicate ratio of the corresponding sides.','Area(△₁):Area(△₂) = (a:b)²','Area scales as square of side.',0],
  ['VI.20','Similar Polygons in Duplicate Ratio',['V.12','VI.6','VI.19'],'Similar polygons are divided into similar triangles and are in the duplicate ratio of corresponding sides.','Area(P₁):Area(P₂) = (a:b)²','Used in Book X & XII.',0],
  ['VI.21','Transitivity of Similarity',['V.11','VI.18'],'Figures which are similar to the same rectilinear figure are also similar to one another.','P₁ ~ P₃ ∧ P₂ ~ P₃ ⇒ P₁ ~ P₂','Equivalence of similarity.',0],
  ['VI.22','Proportional Lines ↔ Similar Figures',['V.22','VI.18','VI.20'],'Four straight lines are proportional iff similar figures described on them are proportional.','a:b = c:d ⇔ P(a):P(b) = P(c):P(d)','Used in VI.31.',0],
  ['VI.23','Equiangular Parallelograms Compound Ratio',['I.14','V.22','VI.1','VI.12'],'Equiangular parallelograms have to one another the ratio compounded of the ratios of their sides.','Area(▱₁):Area(▱₂) = (a:c)·(b:d)','Compound ratio theorem.',0],
  ['VI.24','Parallelograms About Diameter Are Similar',['I.29','VI.2','VI.4'],'In any parallelogram the parallelograms about the diameter are similar to the whole and to one another.','Diagonal similarity','Used in VI.26–29.',0],
  ['VI.25','Construct Figure Similar to One & Equal to Another',['I.44','I.45','VI.13','VI.18','VI.20'],'To construct one and the same figure similar to a given rectilinear figure and equal to another.','Area scaling via VI.13','Master area-similarity synthesis.',0],
  ['VI.26','Converse of VI.24',['I.29','VI.24'],'If a similar parallelogram is cut off at a common angle, it lies about the same diameter.','Unique diagonal placement','Used in VI.27–28.',0],
  ['VI.27','Maximum Applied Parallelogram (Diorismos)',['I.36','I.43','VI.24','H_VI_Diorismos'],'Of all parallelograms applied to a segment deficient by a similar figure, that on the half is greatest.','x(a−x) ≤ (a/2)²','Solvability bound for VI.28.',0],
  ['VI.28','Elliptic Application of Areas (Quadratic −)',['I.43','VI.18','VI.25','VI.26','VI.27','H_VI_Diorismos'],'To apply a parallelogram equal to a given figure, deficient by a figure similar to a given one.','x(a − x) = c (Discriminant Δ ≥ 0)','Engine of Book X.17–18!',1],
  ['VI.29','Hyperbolic Application of Areas (Quadratic +)',['I.43','VI.18','VI.25','VI.26','H_VI_Diorismos'],'To apply a parallelogram equal to a given figure, exceeding by a figure similar to a given one.','x(a + x) = c','Geometric quadratic solver.',0],
  ['VI.30','Cut Line in Extreme & Mean Ratio',['II.11','VI.29'],'To cut a given finite straight line in extreme and mean ratio (Golden Section via VI.29).','a:x = x:(a−x) ⇒ φ','Alternative proof of II.11.',0],
  ['VI.31','Generalized Pythagorean Theorem',['V.24','VI.8','VI.19','VI.20'],'In right-angled triangles the figure on the hypotenuse equals the similar figures on the legs.','P(c) = P(a) + P(b)','Landmark generalization of I.47!',1],
  ['VI.32','Triangles with Parallel Proportional Sides',['I.29','VI.6'],'Two triangles with two proportional sides joined at an angle so corresponding sides are parallel have third sides collinear.','Collinearity criterion','Used in Book XIII.',0],
  ['VI.33','Angles Proportional to Arcs',['I.4','III.26','III.27','V_Def5'],'In equal circles angles have the same ratio as the circumferences on which they stand.','∠₁:∠₂ = arc₁:arc₂','Closes Book VI via Eudoxus V_Def5.',1]
];

const BOOK_VII_FOUNDATIONS = [
  ['VII_Def1_2','Unit & Number (Monad)',[],'A unit is that by virtue of which each existing thing is called one; a number is a multitude composed of units.','n ∈ ℕ⁺ (n ≥ 1)','Book VII Defs. 1–2: Discrete arithmetic root #3. 100% P5-free.','Definition'],
  ['VII_Def3_5','Part, Parts & Multiple',[],'A number is a part (divisor) of a greater when it measures the greater.','d ∣ n ⇔ ∃k, n = k·d','Book VII Defs. 3–5: Divisibility relation.','Definition'],
  ['VII_Def11_14','Prime & Relatively Prime Numbers',[],'A prime number is measured by a unit alone; relatively prime numbers share only the unit.','Prime(p) · gcd(a,b) = 1','Book VII Defs. 11–14.','Definition'],
  ['VII_Def15_20','Multiplication & Number Proportion',[],'Four numbers are proportional when the first is the same multiple/part/parts of the second as the third of the fourth.','a:b = c:d in ℕ⁺','Book VII Defs. 15–20: Discrete proportion.','Definition'],
  ['VII_Def22','Perfect Number Definition',[],'A perfect number is that which is equal to its own proper parts (divisors).','σ(n) − n = n','Book VII Def. 22: Culminates in IX.36.','Definition'],
  ['H_WellOrdering','Hidden Axiom: Well-Ordering (ℕ)',[],'Every nonempty set of positive integers has a least element (no infinite descent).','∀S ⊆ ℕ⁺, S ≠ ∅ → ∃min(S)','Hidden Lean 4 Axiom (AUD-015): Used in VII.1, VII.2, VII.31.','Hidden Axiom'],
  ['H_NatInd','Hidden Axiom: Mathematical Induction',[],'Induction principle for finite chains of numbers in continued proportion and sums.','P(0) ∧ (∀n, P(n)→P(n+1)) → ∀n, P(n)','Hidden Lean 4 Axiom: Formalizes Euclid’s ellipsis steps.','Hidden Axiom'],
  ['H_MulComm_Assoc','Hidden Axiom: Ring Laws on ℕ',[],'Formal associativity and commutativity of natural number multiplication.','a·b = b·a ∧ (a·b)·c = a·(b·c)','Explicitly proved for pairs in VII.16.','Hidden Axiom']
];

const BOOK_VII_PROPS = [
  ['VII.1','Anthyphairesis Coprimality Criterion',['VII_Def1_2','VII_Def11_14','H_WellOrdering'],'If continual subtraction of the less from the greater leaves a unit, the numbers are relatively prime.','anthyphairesis(a,b)=1 ⇒ gcd(a,b)=1','Foundation of Euclidean Algorithm & X.2.',1],
  ['VII.2','Euclidean Algorithm (GCD)',['VII_Def3_5','VII.1','H_WellOrdering'],'Given two numbers not relatively prime, to find their greatest common measure.','gcd(a,b) = gcd(b, a mod b)','Oldest nontrivial algorithm in history!',1],
  ['VII.3','GCD of Three Numbers',['VII.2'],'To find the greatest common measure of three given numbers.','gcd(a,b,c) = gcd(gcd(a,b), c)','Iterative GCD.',0],
  ['VII.4','Every Smaller Number Is Part or Parts',['VII_Def3_5','VII.1','VII.2'],'Any number is either a part or parts of any greater number.','a < b ⇒ a/b ∈ ℚ','Basis of discrete ratios.',0],
  ['VII.5','Sum of Same Parts',['VII_Def3_5'],'If a = (1/n)b and c = (1/n)d, then a+c = (1/n)(b+d).','Distributivity of unit fractions','Feeds VII.6–12.',0],
  ['VII.6','Sum of Same Fractions',['VII.5'],'If a = (m/n)b and c = (m/n)d, then a+c = (m/n)(b+d).','Distributivity of parts','Discrete V.1.',0],
  ['VII.7','Difference of Same Parts',['VII.5'],'If a = (1/n)b and c = (1/n)d, then a−c = (1/n)(b−d).','Subtractive unit fractions','Feeds VII.8.',0],
  ['VII.8','Difference of Same Fractions',['VII.7'],'If a = (m/n)b and c = (m/n)d, then a−c = (m/n)(b−d).','Subtractive parts','Discrete V.5.',0],
  ['VII.9','Alternando for Unit Parts',['VII.5'],'If a = (1/n)b and c = (1/n)d, then alternately a:c = b:d.','Unit-part alternation','Feeds VII.10.',0],
  ['VII.10','Alternando for General Parts',['VII.9'],'If a = (m/n)b and c = (m/n)d, then alternately a:c = b:d.','General-part alternation','Feeds VII.13.',0],
  ['VII.11','Separando for Numbers',['VII.7','VII.8','VII_Def15_20'],'If a:b = c:d, then (a−c):(b−d) = a:b.','Discrete V.19','Difference of proportionals.',0],
  ['VII.12','Sum of Proportional Numbers',['VII.5','VII.6','VII_Def15_20'],'If a:b = c:d = e:f, then a:b = (a+c+e):(b+d+f).','Discrete V.12','Sum of antecedents.',0],
  ['VII.13','Alternando for Numbers',['VII.9','VII.10','VII_Def15_20'],'If four numbers are proportional, they are also proportional alternately.','a:b = c:d ⇒ a:c = b:d','Discrete V.16.',0],
  ['VII.14','Ex Aequali for Numbers',['VII.13','H_NatInd'],'If a:b = d:e and b:c = e:f, then a:c = d:f.','Discrete V.22','Transitivity of number ratios.',0],
  ['VII.15','Unit-Multiple Alternation',['VII.9','VII.13'],'If 1 measures a as b measures c, then 1 measures b as a measures c.','1:a = b:c ⇒ 1:b = a:c','Key to VII.16.',0],
  ['VII.16','Commutativity of Multiplication',['VII.15','H_MulComm_Assoc'],'If two numbers multiplied by one another make certain numbers, the numbers so produced are equal.','a · b = b · a','Landmark algebraic theorem.',1],
  ['VII.17','Multiplying Preserves Ratio (Left)',['VII.5','VII.12','VII_Def15_20'],'a:b = (c·a):(c·b).','a:b = ca:cb','Cancellation law (left).',0],
  ['VII.18','Multiplying Preserves Ratio (Right)',['VII.16','VII.17'],'a:b = (a·c):(b·c).','a:b = ac:bc','Uses VII.16 commutativity.',0],
  ['VII.19','Cross-Multiplication for Numbers',['VII.17','VII.18'],'Four numbers are proportional iff the product of extremes equals the product of means.','a:b = c:d ⇔ a·d = b·c','Discrete VI.16.',1],
  ['VII.20','Least Numbers in Ratio Measure All Others',['VII.13','VII.14','VII_Def15_20','H_WellOrdering'],'The least numbers of those which have the same ratio measure those which have the same ratio equally.','Reduced fraction uniqueness','Engine of VII.21–30.',1],
  ['VII.21','Relatively Prime Numbers Are Least in Ratio',['VII.20','VII_Def11_14'],'Numbers prime to one another are the least of those which have the same ratio with them.','gcd(a,b)=1 ⇒ reduced','Converse is VII.22.',0],
  ['VII.22','Least Numbers in Ratio Are Relatively Prime',['VII.20','VII.21'],'The least numbers of those which have the same ratio are prime to one another.','Reduced ⇒ gcd(a,b)=1','Uses VII.20.',0],
  ['VII.23','Divisor of One Coprime Is Coprime to Other',['VII_Def11_14'],'If a,b are coprime and d ∣ a, then d,b are coprime.','gcd(a,b)=1 ∧ d∣a ⇒ gcd(d,b)=1','Elementary coprimality.',0],
  ['VII.24','Product of Coprimes Is Coprime',['VII.19','VII.21','VII.23'],'If a,c are coprime and b,c are coprime, then ab,c are coprime.','gcd(a,c)=gcd(b,c)=1 ⇒ gcd(ab,c)=1','Feeds VII.25–27.',0],
  ['VII.25','Square of Coprime Is Coprime',['VII.24'],'If a,b are coprime, then a²,b are coprime.','gcd(a,b)=1 ⇒ gcd(a²,b)=1','Special case of VII.24.',0],
  ['VII.26','Products of Pairwise Coprimes Are Coprime',['VII.24'],'If a,b are each coprime to c,d, then ab is coprime to cd.','gcd(ab,cd)=1','Feeds VII.27.',0],
  ['VII.27','Powers of Coprimes Are Coprime',['VII.25','VII.26','H_NatInd'],'If a,b are coprime, then aⁿ and bⁿ are coprime.','gcd(a,b)=1 ⇒ gcd(aⁿ,bⁿ)=1','Crucial for Book VIII & X.9.',0],
  ['VII.28','Sum of Coprimes Is Coprime to Each',['VII_Def11_14'],'If a,b are coprime, then a+b is coprime to both a and b, and conversely.','gcd(a,b)=1 ⇔ gcd(a+b,a)=1','Used in VII.29–30.',0],
  ['VII.29','Prime Not Dividing a Number Is Coprime to It',['VII_Def11_14'],'Any prime number is prime to any number which it does not measure.','Prime(p) ∧ p∤a ⇒ gcd(p,a)=1','Immediate from VII_Def11_14.',0],
  ['VII.30','Euclid’s Lemma',['VII.19','VII.20','VII.21','VII.29'],'If a prime number measures the product of two numbers, it measures one of the original numbers.','p ∣ ab ⇒ p ∣ a ∨ p ∣ b','Crown jewel of Book VII! Basis of FTA.',1],
  ['VII.31','Every Composite Has a Prime Divisor',['VII_Def11_14','H_WellOrdering'],'Any composite number is measured by some prime number.','Composite(n) ⇒ ∃p prime, p ∣ n','Uses infinite descent (H_WellOrdering).',1],
  ['VII.32','Every Number > 1 Is Prime or Has Prime Divisor',['VII.31'],'Any number either is prime or is measured by some prime number.','n > 1 ⇒ ∃p prime, p ∣ n','Used directly in IX.20 Infinitude of Primes.',0],
  ['VII.33','Find Least Numbers in Given Ratio',['VII.2','VII.21','VII.22'],'Given as many numbers as we please, to find the least of those which have the same ratio with them.','Divide by gcd','Reduces any tuple of ratios.',0],
  ['VII.34','Least Common Multiple of Two Numbers',['VII.19','VII.20','VII.21'],'Given two numbers, to find the least number which they measure.','lcm(a,b) = ab / gcd(a,b)','Uses VII.19 + VII.21.',0],
  ['VII.35','LCM Divides Every Common Multiple',['VII.34'],'If two numbers measure any number, the least number measured by them also measures it.','a∣m ∧ b∣m ⇒ lcm(a,b)∣m','Universal property of LCM.',0],
  ['VII.36','LCM of Three Numbers',['VII.34','VII.35'],'Given three numbers, to find the least number which they measure.','lcm(a,b,c) = lcm(lcm(a,b),c)','Iterative LCM.',0],
  ['VII.37','Divisor Has Corresponding Unit Fraction',['VII.15','VII_Def3_5'],'If d measures n, then n has a part named after d.','d ∣ n ⇒ n/d ∈ ℕ⁺','Reciprocal divisor.',0],
  ['VII.38','Unit Fraction Has Corresponding Divisor',['VII.37'],'If n has any part, it is measured by the number named after the part.','Converse of VII.37','Reciprocal divisor.',0],
  ['VII.39','Least Number Having Given Parts',['VII.36','VII.37','VII.38'],'To find the number which is the least that will have given parts.','lcm of denominators','Closes Book VII.',0]
];

const BOOK_VIII_PROPS = [
  ['VIII.1','Extremes of Least Continued Proportion Are Coprime',['VII.20','VII.22','VII.33'],'If continued proportionals are the least in their ratio, their extremes are relatively prime.','Least GP ⇒ gcd(a₁,aₙ)=1','Foundation of Book VIII.',0],
  ['VIII.2','Construct Least Continued Proportion in Ratio',['VII.22','VII.27','VIII.1'],'To find numbers in continued proportion, as many as may be prescribed, and the least in a given ratio.','aⁿ, aⁿ⁻¹b, …, bⁿ','Binomial-power GP construction.',1],
  ['VIII.3','Converse of VIII.1',['VII.27','VIII.2'],'If continued proportionals have coprime extremes, they are the least in their ratio.','gcd(a₁,aₙ)=1 ⇒ Least GP','Uniqueness of minimal GP.',0],
  ['VIII.4','Minimal Continued Ratios for Multiple Ratios',['VII.34','VII.36','VIII.2'],'Given as many ratios as we please in least numbers, to find the least numbers continuously in those ratios.','Chain LCM construction','Used in VIII.5 & X.',0],
  ['VIII.5','Plane Numbers Have Compound Ratio of Sides',['VII.17','VII.18','VIII.4'],'Plane numbers have to one another the ratio compounded of the ratios of their sides.','(ab):(cd) = (a:c)·(b:d)','Arithmetic counterpart of VI.23.',0],
  ['VIII.6','First Not Measuring Second ⇒ None Measures Next',['VII.20','VIII.1'],'In continued proportion, if the first does not measure the second, neither does any other measure any other.','a₁∤a₂ ⇒ aᵢ∤aⱼ','Divisibility barrier in GPs.',0],
  ['VIII.7','First Measures Last ⇒ First Measures Second',['VIII.6'],'In continued proportion, if the first measures the last, it also measures the second.','a₁∣aₙ ⇒ a₁∣a₂','Contrapositive of VIII.6.',0],
  ['VIII.8','Number of Mean Proportionals Preserved',['VII.14','VII.20','VIII.2','VIII.3'],'If numbers fall in continued proportion between two numbers, as many fall between any two in the same ratio.','GP length is ratio-invariant','Key to VIII.11–12 & X.9.',1],
  ['VIII.9','Coprimes with n Means Have n Means to Unit',['VII.27','VIII.2','VIII.3','VIII.8'],'If two coprime numbers have n mean proportionals, each has n mean proportionals to the unit.','gcd(a,b)=1 ⇒ a=xⁿ⁺¹, b=yⁿ⁺¹','Characterization of n-th powers.',0],
  ['VIII.10','Converse of VIII.9',['VIII.2','VIII.9'],'If two numbers each have n mean proportionals to the unit, they have n mean proportionals between them.','a=xⁿ⁺¹, b=yⁿ⁺¹ ⇒ n means','Converse of VIII.9.',0],
  ['VIII.11','One Mean Proportional Between Two Squares',['VII.17','VII.18','VIII.2'],'Between two square numbers there is one mean proportional, and square:square = duplicate ratio of sides.','a² : ab : b²','Crucial for X.9 Theaetetus!',1],
  ['VIII.12','Two Mean Proportionals Between Two Cubes',['VII.17','VII.18','VIII.2'],'Between two cube numbers there are two mean proportionals, and cube:cube = triplicate ratio of sides.','a³ : a²b : ab² : b³','Arithmetic basis of Delian problem.',1],
  ['VIII.13','Powers of Continued Proportionals',['VIII.2','VII.14'],'If numbers are in continued proportion, their squares, cubes, and higher powers are also in continued proportion.','GP ⇒ GPᵏ','Power closure of GPs.',0],
  ['VIII.14','Square Measures Square ⇔ Side Measures Side',['VII.14','VIII.7','VIII.11'],'If a² measures b², then a measures b, and conversely.','a² ∣ b² ⇔ a ∣ b','Uses VIII.7 + VIII.11.',0],
  ['VIII.15','Cube Measures Cube ⇔ Side Measures Side',['VII.14','VIII.7','VIII.12'],'If a³ measures b³, then a measures b, and conversely.','a³ ∣ b³ ⇔ a ∣ b','Uses VIII.7 + VIII.12.',0],
  ['VIII.16','Non-Divisibility of Squares',['VIII.14'],'If a² does not measure b², neither does a measure b.','a² ∤ b² ⇔ a ∤ b','Contrapositive of VIII.14.',0],
  ['VIII.17','Non-Divisibility of Cubes',['VIII.15'],'If a³ does not measure b³, neither does a measure b.','a³ ∤ b³ ⇔ a ∤ b','Contrapositive of VIII.15.',0],
  ['VIII.18','One Mean Proportional Between Similar Plane Numbers',['VII.17','VII.18','VIII.11'],'Between two similar plane numbers there is one mean proportional, and their ratio is duplicate of corresponding sides.','Similar planes ⇒ 1 mean','Used in Book X.9 & X.29.',0],
  ['VIII.19','Two Mean Proportionals Between Similar Solid Numbers',['VII.17','VII.18','VIII.12'],'Between two similar solid numbers there are two mean proportionals.','Similar solids ⇒ 2 means','3D counterpart of VIII.18.',0],
  ['VIII.20','One Mean Proportional ⇒ Similar Plane Numbers',['VII.20','VIII.2','VIII.8'],'If one mean proportional falls between two numbers, the numbers are similar plane numbers.','1 mean ⇒ similar planes','Converse of VIII.18.',0],
  ['VIII.21','Two Mean Proportionals ⇒ Similar Solid Numbers',['VII.20','VIII.2','VIII.8'],'If two mean proportionals fall between two numbers, the numbers are similar solid numbers.','2 means ⇒ similar solids','Converse of VIII.19.',0],
  ['VIII.22','First of 3 in GP Is Square ⇒ Third Is Square',['VIII.20'],'If three numbers are in continued proportion and the first is square, the third is also square.','a:b=b:c ∧ □a ⇒ □c','Follows from VIII.20.',0],
  ['VIII.23','First of 4 in GP Is Cube ⇒ Fourth Is Cube',['VIII.21'],'If four numbers are in continued proportion and the first is cube, the fourth is also cube.','a:b:c:d ∧ a³ ⇒ d³','Follows from VIII.21.',0],
  ['VIII.24','Ratio of Squares & One Square ⇒ Both Square',['VIII.11','VIII.22'],'If a:b = c²:d² and a is square, then b is square.','a:b = c²:d² ∧ □a ⇒ □b','Used in Book X.',0],
  ['VIII.25','Ratio of Cubes & One Cube ⇒ Both Cube',['VIII.12','VIII.23'],'If a:b = c³:d³ and a is cube, then b is cube.','a:b = c³:d³ ∧ a³ ⇒ b³','Cube version of VIII.24.',0],
  ['VIII.26','Similar Plane Numbers Have Ratio of Squares',['VIII.11','VIII.18'],'Similar plane numbers have to one another the ratio which a square number has to a square number.','Similar planes ⇔ □:□','Direct bridge into Book X.9!',1],
  ['VIII.27','Similar Solid Numbers Have Ratio of Cubes',['VIII.12','VIII.19'],'Similar solid numbers have to one another the ratio which a cube number has to a cube number.','Similar solids ⇔ cube:cube','Closes Book VIII.',0]
];

const BOOK_IX_FOUNDATIONS = [
  ['H_FTA_Uniq','Hidden Axiom: Full Prime-Power FTA',[],'Every integer > 1 factors uniquely into primes up to order (generalizing IX.14 squarefree case).','∀n>1, ∃! multiset P, n = ∏P','Hidden Lean 4 Axiom (AUD-016): Euclid proves squarefree uniqueness in IX.14.','Hidden Axiom']
];

const BOOK_IX_PROPS = [
  ['IX.1','Product of Similar Plane Numbers Is Square',['VIII.18','VIII.22'],'If two similar plane numbers multiplied by one another make some number, the product is square.','Similar planes ⇒ □(ab)','Uses VIII.18 + VIII.22.',0],
  ['IX.2','Product Is Square ⇒ Similar Plane Numbers',['VIII.20'],'If two numbers multiplied by one another make a square, they are similar plane numbers.','□(ab) ⇒ Similar planes','Converse of IX.1.',0],
  ['IX.3','Cube × Cube = Cube',['VIII.12','VIII.23'],'If a cube number multiplied by itself make some number, the product is cube.','(a³)² = (a²)³','Cube closure.',0],
  ['IX.4','Cube × Cube₂ = Cube',['VIII.12','VIII.23'],'If a cube number multiplied by a cube number make some number, the product is cube.','a³·b³ = (ab)³','Generalizes IX.3.',0],
  ['IX.5','Cube × b = Cube ⇒ b Is Cube',['IX.4','VIII.25'],'If a cube number multiplied by any number make a cube, the multiplied number is also cube.','a³·b = c³ ⇒ b is cube','Uses VIII.25.',0],
  ['IX.6','n² Is Cube ⇒ n Is Cube',['IX.5'],'If a number multiplied by itself make a cube, it is itself also cube.','n² = c³ ⇒ n is cube','Special case of IX.5.',0],
  ['IX.7','Composite × Any = Solid Number',['VII_Def15_20'],'If a composite number multiplied by any number make some number, the product is solid.','(ab)·c = solid','3-factor product.',0],
  ['IX.8','Powers from Unit: 3rd Square, 4th Cube, 7th Both',['VIII.2','VIII.22','VIII.23'],'In continued proportion from the unit (1, a, a², a³, …), every 2nd is square, every 3rd is cube, every 6th both.','a²ⁿ = □ · a³ⁿ = cube','Structure of geometric powers.',0],
  ['IX.9','GP from Unit with Square/Cube Second Term',['IX.8'],'In continued proportion from the unit, if the second term is square (or cube), all subsequent terms are square (or cube).','□a ⇒ □aⁿ','Closure under powers.',0],
  ['IX.10','Converse of IX.9',['VIII.22','VIII.23','IX.9'],'If the second term is not square, only every other term is square; similarly for cubes.','Parity of exponents','Completes IX.8–9.',0],
  ['IX.11','Earlier Term Measures Later Term in GP from Unit',['VII.14','VIII.2'],'In continued proportion from the unit, the less measures the greater according to one of the terms.','aᵐ ∣ aⁿ (m < n)','Exponent subtraction.',0],
  ['IX.12','Prime Dividing Last Term Divides Second Term',['VII.30','IX.11'],'If a prime measures the last term of a GP from the unit, it also measures the second term.','p ∣ aⁿ ⇒ p ∣ a','Uses Euclid’s Lemma VII.30.',0],
  ['IX.13','Divisors of Prime Power Are Only Lower Powers',['VII.30','IX.11','IX.12'],'If the second term of a GP from the unit is prime, the last term is measured only by the preceding terms.','d ∣ pⁿ ⇒ d = pᵏ','Crucial for IX.36 Perfect Numbers!',1],
  ['IX.14','Uniqueness of Prime Factorization (Squarefree)',['VII.30','VII.32','H_FTA_Uniq'],'If a number be the least that is measured by prime numbers, it will not be measured by any other prime number.','p ∣ ∏qᵢ ⇒ p ∈ {qᵢ}','Precursor to FTA (AUD-016).',1],
  ['IX.15','Sum of Any Two of 3 Least GP Terms Coprime to Third',['VII.24','VII.28','VIII.2'],'If three numbers in continued proportion are the least in their ratio, the sum of any two is prime to the remaining one.','gcd(a²+ab, b²) = 1','Uses VII.28.',0],
  ['IX.16','Two Coprimes Have No Third Proportional',['VII.21'],'If two numbers are prime to one another, there is no third proportional.','gcd(a,b)=1 ⇒ ∄c, a:b = b:c','Uses VII.21.',0],
  ['IX.17','GP with Coprime Extremes Cannot Be Extended',['VII.20','IX.16'],'If continued proportionals have coprime extremes, there is no further proportional.','gcd(a₁,aₙ)=1 ⇒ no aₙ₊₁','Generalizes IX.16.',0],
  ['IX.18','Condition for Existence of Third Proportional',['VII.20','IX.16'],'Given two numbers, to investigate whether it is possible to find a third proportional.','∃c, a:b=b:c ⇔ a ∣ b²','Decidability criterion.',0],
  ['IX.19','Condition for Existence of Fourth Proportional',['VII.20','IX.18'],'Given three numbers, to investigate when a fourth proportional can be found.','∃d, a:b=c:d ⇔ a ∣ bc','Discrete counterpart of VI.12.',0],
  ['IX.20','Infinitude of Prime Numbers',['VII.31','VII.32'],'Prime numbers are more than any assigned multitude of prime numbers.','∀{p₁,…,pₙ}, ∃p ∉ S, Prime(p)','Most famous proof in all of mathematics!',1],
  ['IX.21','Sum of Even Numbers Is Even',['VII_Def1_2'],'If as many even numbers as we please be added together, the whole is even.','Σ even = even','Start of Pythagorean parity calculus.',0],
  ['IX.22','Sum of Evenly Many Odd Numbers Is Even',['IX.21'],'If an even multitude of odd numbers be added together, the whole is even.','(2k) odds → even','Parity calculus.',0],
  ['IX.23','Sum of Oddly Many Odd Numbers Is Odd',['IX.22'],'If an odd multitude of odd numbers be added together, the whole is odd.','(2k+1) odds → odd','Parity calculus.',0],
  ['IX.24','Even − Even = Even',['IX.21'],'If from an even number an even number be subtracted, the remainder is even.','even − even = even','Used in √2 parity proof (AUD-022).',0],
  ['IX.25','Even − Odd = Odd',['IX.24'],'If from an even number an odd number be subtracted, the remainder is odd.','even − odd = odd','Parity calculus.',0],
  ['IX.26','Odd − Odd = Even',['IX.24'],'If from an odd number an odd number be subtracted, the remainder is even.','odd − odd = even','Parity calculus.',0],
  ['IX.27','Odd − Even = Odd',['IX.26'],'If from an odd number an even number be subtracted, the remainder is odd.','odd − even = odd','Parity calculus.',0],
  ['IX.28','Odd × Even = Even',['IX.21'],'If an odd number multiplied by an even number make some number, the product is even.','odd · even = even','Parity calculus.',0],
  ['IX.29','Odd × Odd = Odd',['IX.23'],'If an odd number multiplied by an odd number make some number, the product is odd.','odd · odd = odd','Used in √2 parity proof.',0],
  ['IX.30','Odd Dividing Even Also Divides Its Half',['IX.28','IX.29'],'If an odd number measures an even number, it also measures the half of it.','odd d ∣ 2k ⇒ d ∣ k','Parity divisibility.',0],
  ['IX.31','Odd Coprime to a Is Coprime to 2a',['IX.30','VII.24'],'If an odd number is prime to any number, it is also prime to the double of it.','odd d ⊥ a ⇒ d ⊥ 2a','Parity coprimality.',0],
  ['IX.32','Powers of 2 Are Only Even-Times Even',['IX.13'],'Each of the numbers continually doubled from a dyad is even-times even only.','2ⁿ has only even divisors > 1','Feeds into IX.36.',0],
  ['IX.33','Double of Odd Is Even-Times Odd Only',['IX.30'],'If a number has its half odd, it is even-times odd only.','2(2k+1)','Parity classification.',0],
  ['IX.34','Other Evens Are Both Even-Times Even & Odd',['IX.32','IX.33'],'If a number is neither a power of 2 nor has its half odd, it is both even-times even and even-times odd.','2ᵃ(2k+1), a≥2','Completes parity classification.',0],
  ['IX.35','Sum of a Geometric Series',['VII.11','VII.12','VII.13','H_NatInd'],'In continued proportion, (a₂−a₁):a₁ = (aₙ₊₁−a₁):(a₁+…+aₙ).','Σ_{k=0}^{n-1} a·rᵏ = a(rⁿ−1)/(r−1)','Engine of IX.36!',1],
  ['IX.36','Euclid’s Even Perfect Number Theorem',['VII_Def22','VII.19','IX.13','IX.14','IX.35'],'If 1 + 2 + 4 + … + 2^(p−1) = 2^p − 1 is prime, then 2^(p−1)(2^p − 1) is a perfect number.','Prime(2^p−1) ⇒ Perfect(2^(p−1)(2^p−1))','Grand finale of Euclid’s Number Theory!',1]
];

const BOOK_X_FOUNDATIONS = [
  ['X_DefI','Book X Defs. I.1–4 (Commensurable & Rational)',[],'Defines commensurable magnitudes, commensurable in square, and rational vs. irrational lines relative to unit ρ.','Comm(a,b) · CommSq(a,b) · Rational(a,ρ)','Book X Defs. I.1–4. P5-free foundation.','Definition'],
  ['X_DefII','Book X Defs. II.1–6 (Six Binomials)',[],'Classifies binomials a+b (a>b) into 1st–6th Binomials by √(a²−b²) and commensurability with ρ.','6 Binomial Orders (1st–6th)','Inserted between X.47 and X.48 in Heiberg Vol. III.','Definition'],
  ['X_DefIII','Book X Defs. III.1–6 (Six Apotomes)',[],'Classifies apotomes a−b (a>b) into 1st–6th Apotomes by √(a²−b²) and commensurability with ρ.','6 Apotome Orders (1st–6th)','Inserted between X.84 and X.85 in Heiberg Vol. III.','Definition'],
  ['Imp_V_Arch','Book V Import: Eudoxus & Archimedean',['V_Def4','V_Def5','V.11','V.16','V.22'],'Imports Book V Archimedean property (V.Def.4) and Eudoxus proportion algebra (100% P5-free).','V.Def.4 + V.11/16/22 (P5-free)','Cross-Book Import from Book V (Neutral).','Cross-Book Import'],
  ['Imp_VII_IX_Arith','Books VII–IX Import: GCD, Squares & Parity',['VII.1','VII.2','VIII.11','VIII.26','IX.24'],'Imports Euclidean algorithm, square ratios, and parity (100% P5-free).','VII.1–2 + VIII.11/26 + IX.24 (P5-free)','Cross-Book Import from Books VII–IX (Neutral).','Cross-Book Import'],
  ['Imp_I_47','Book I Import: Pythagoras & Areas',['I.44','I.45','I.47'],'Imports Pythagorean Theorem (I.47) and area application (I.44–45) (P5-dependent).','a² + b² = c² (Uses P5)','Cross-Book Import from Book I (Euclidean).','Cross-Book Import'],
  ['Imp_II_4_14','Book II Import: Geometric Algebra',['II.4','II.5','II.7','II.14'],'Imports (a±b)² identities (II.4, II.7) and quadrature (II.14) (P5-dependent).','(a±b)² = a² ± 2ab + b² (Uses P5)','Cross-Book Import from Book II (Euclidean).','Cross-Book Import'],
  ['Imp_VI_Mean','Book VI Import: Mean Prop & Application',['VI.1','VI.13','VI.16','VI.17','VI.20','VI.28'],'Imports mean proportional (VI.13), similar areas (VI.20), and elliptic application (VI.28) (P5-dependent).','x = √(ab) · x(a−x)=c (Uses P5)','Cross-Book Import from Book VI (Euclidean).','Cross-Book Import'],
  ['H_X_Arch','Hidden Axiom: Exhaustion Completeness',[],'Iterative halving (or removing ≥ half) drops below any preassigned positive magnitude.','∀A,ε>0, ∃n, A/2ⁿ < ε','Hidden Lean 4 Axiom (AUD-021): Formalizes X.1 exhaustion.','Hidden Axiom'],
  ['H_X_ExistsIrrat','Hidden Axiom: Root Existence',[],'Given rational ρ and non-square integer ratio m:n, a geometric length x with x² = (m/n)ρ² exists.','∃x∈ℝ, x² = (m/n)ρ²','Hidden Lean 4 Axiom: Square-root completeness for X.9–10.','Hidden Axiom'],
  ['H_X_QuadUniq','Hidden Axiom: Biquadratic Independence',[],'Linear independence of {1, √p, √q, √(pq)} over ℚ guaranteeing uniqueness and 13-class disjointness.','[ℚ(√p,√q):ℚ] = 4 ⇒ Unique split','Hidden Lean 4 Axiom (AUD-024): Backs X.42–47, X.79–84, X.111.','Hidden Axiom'],
  ['H_X_App115','Audit Marker: X.115 & App. 27 (√2)',[],'Tracks Heiberg’s philological audit of X.115 and Appendix 27 (old X.117 √2 parity interpolation).','Philological interpolation audit','Hidden Audit Marker (AUD-022 & AUD-023).','Hidden Axiom']
];

const BOOK_X_RAW = [
  ['X.1','A','Method of Exhaustion (Bisection Limit)',['Imp_V_Arch','H_X_Arch'],'Subtracting more than half repeatedly from the greater magnitude eventually leaves less than the lesser.','∀A>ε>0, ∃n, A·(1/2)ⁿ < ε','P5-free core! Engine of Book XII exhaustion (AUD-021).',1],
  ['X.2','A','Anthyphairesis Criterion for Incommensurability',['X_DefI','X.1','Imp_VII_IX_Arith'],'If continual subtraction of the less from the greater never terminates, the magnitudes are incommensurable.','Non-terminating anthyphairesis ⇒ Incomm(a,b)','P5-free core! Infinite continued-fraction test.',1],
  ['X.3','A','Greatest Common Measure of Two Magnitudes',['X_DefI','X.2'],'Given two commensurable magnitudes, to find their greatest common measure.','gcm(a,b) via anthyphairesis','P5-free core! Continuous VII.2.',0],
  ['X.4','A','Greatest Common Measure of Three Magnitudes',['X.3'],'Given three commensurable magnitudes, to find their greatest common measure.','gcm(a,b,c) = gcm(gcm(a,b), c)','P5-free core! Continuous VII.3.',0],
  ['X.5','A','Commensurable Magnitudes Have Ratio of Numbers',['X_DefI','Imp_V_Arch','Imp_VII_IX_Arith'],'Commensurable magnitudes have to one another the ratio which a number has to a number.','Comm(a,b) ⇒ a:b = m:n','P5-free core! Bridges Book V and Book VII.',0],
  ['X.6','A','Ratio of Numbers Implies Commensurability',['X_DefI','Imp_V_Arch','Imp_VII_IX_Arith'],'If two magnitudes have the ratio of a number to a number, they are commensurable.','a:b = m:n ⇒ Comm(a,b)','P5-free core! Converse of X.5.',0],
  ['X.7','A','Incommensurables Lack Ratio of Numbers',['X.6'],'Incommensurable magnitudes do not have the ratio of a number to a number.','Incomm(a,b) ⇒ a/b ∉ ℚ','P5-free core! Contrapositive of X.6.',0],
  ['X.8','A','No Ratio of Numbers Implies Incommensurability',['X.5'],'If two magnitudes lack the ratio of a number to a number, they are incommensurable.','a/b ∉ ℚ ⇒ Incomm(a,b)','P5-free core! Contrapositive of X.5.',0],
  ['X.9','A','Theaetetus’s Square-Commensurability Theorem',['X.5','X.6','Imp_VI_Mean','Imp_VII_IX_Arith','H_X_ExistsIrrat'],'Squares on lines commensurable in length have the ratio of a square number to a square number, and conversely.','Comm(a,b) ⇔ a²:b² = m²:n²','Landmark! Characterizes √n irrationality (P5 via VI.20).',1],
  ['X.10','A','Construct Incommensurable Lines (Length & Square)',['X.6','X.9','Imp_VI_Mean','H_X_ExistsIrrat'],'To find two lines incommensurable, one in length only, the other in square also, with an assigned line.','Construct √k·ρ and ⁴√k·ρ','Uses VI.13 mean proportional.',0],
  ['X.11','A','Proportionality Preserves Commensurability',['X.5','X.6','Imp_V_Arch'],'If four magnitudes are proportional and the first is commensurable with the second, the third is commensurable with the fourth.','a:b = c:d ∧ Comm(a,b) ⇒ Comm(c,d)','P5-free core!',0],
  ['X.12','A','Transitivity of Commensurability',['X.5','X.6','Imp_V_Arch'],'Magnitudes commensurable with the same magnitude are commensurable with one another.','Comm(a,c) ∧ Comm(b,c) ⇒ Comm(a,b)','P5-free core! Equivalence relation.',0],
  ['X.13','A','Commensurable with One of Incommensurable Pair',['X.12'],'If A is commensurable with B and B is incommensurable with C, then A is incommensurable with C.','Comm(a,b) ∧ Incomm(b,c) ⇒ Incomm(a,c)','P5-free core!',0],
  ['X.14','A','Square-Difference Commensurability Preservation',['X.11','Imp_V_Arch'],'If a:b = c:d and a² = b² + x², c² = d² + y², then Comm(a,x) ⇔ Comm(c,y).','Comm(a,√(a²−b²)) ⇔ Comm(c,√(c²−d²))','P5-free magnitude lemma; key to 6 Binomials.',0],
  ['X.15','A','Sum of Commensurables Is Commensurable',['X.5','X.6','Imp_V_Arch'],'If two commensurable magnitudes are added, the whole is commensurable with each, and conversely.','Comm(a,b) ⇔ Comm(a+b, a)','P5-free core!',0],
  ['X.16','A','Sum of Incommensurables Is Incommensurable',['X.15'],'If two incommensurable magnitudes are added, the whole is incommensurable with each, and conversely.','Incomm(a,b) ⇔ Incomm(a+b, a)','P5-free core!',0],
  ['X.17','A','Discriminant Criterion for Commensurable Roots',['X.15','Imp_I_47','Imp_II_4_14','Imp_VI_Mean'],'Applying ¼b² to a deficient by a square gives commensurable parts iff √(a²−b²) is commensurable with a.','x(a−x) = b²/4 ⇒ Comm(x,a) ⇔ Comm(√(a²−b²), a)','Landmark! Geometric quadratic discriminant Δ = a²−b².',1],
  ['X.18','A','Discriminant Criterion for Incommensurable Roots',['X.16','X.17'],'If √(a²−b²) is incommensurable with a, the applied-defect parts of a are incommensurable with a.','Incomm(√(a²−b²), a) ⇒ Incomm(x,a)','Negative counterpart of X.17.',0],
  ['X.19','B','Rectangle of Commensurable Rationals Is Rational',['X_DefI','X.11','Imp_VI_Mean'],'The rectangle contained by rational lines commensurable in length is rational.','a,b ∈ ℚ·ρ ⇒ ab ∈ ℚ·ρ²','Baseline rational area.',0],
  ['X.20','B','Rational Area Applied to Rational Gives Commensurable Side',['X.11','X.19','Imp_VI_Mean'],'If a rational area be applied to a rational line, its breadth is rational and commensurable in length.','ab ∈ ℚ·ρ² ∧ a ∈ ℚ·ρ ⇒ b ∈ ℚ·ρ','Converse of X.19.',0],
  ['X.21','B','The Medial Line (Irrational Class #1)',['X.11','X.19','Imp_VI_Mean'],'The rectangle contained by rational lines commensurable in square only is irrational, and its side is Medial.','m = ⁴√k · ρ (m² = a·b, a/b ∉ ℚ)','Class #1 of Euclid’s 13 irrational classes!',1],
  ['X.22','B','Square on Medial Applied to Rational',['X.11','X.20','X.21','Imp_VI_Mean'],'The square on a medial line applied to a rational line produces a rational breadth incommensurable in length.','m² = ρ · w ⇒ w ∈ √k·ℚ·ρ','Characterizes medial squares.',0],
  ['X.23','B','Line Commensurable with Medial Is Medial',['X.11','X.21','X.22'],'A straight line commensurable with a medial straight line is medial.','Comm(x, m) ⇒ Medial(x)','Closure of medial class.',0],
  ['X.24','B','Rectangle of Commensurable Medials Is Medial',['X.19','X.21','X.23'],'The rectangle contained by medial lines commensurable in length is medial.','m₁·m₂ (Comm) ⇒ Medial area','Multiplicative closure.',0],
  ['X.25','B','Rectangle of Square-Commensurable Medials',['X.21','X.22','Imp_VI_Mean'],'The rectangle contained by medial lines commensurable in square only is either rational or medial.','m₁·m₂ ∈ Rational ∪ Medial','Key dichotomy for bimedials.',0],
  ['X.26','B','Medial Area Cannot Exceed Medial by Rational',['X.20','X.22','X.23'],'A medial area does not exceed a medial area by a rational area.','m₁² − m₂² ∉ Rational','Crucial non-rationality lemma.',0],
  ['X.27','B','Construct Medials Containing Rational Rectangle',['X.10','X.21','Imp_VI_Mean'],'To find medial lines commensurable in square only which contain a rational rectangle.','∃m₁,m₂ medial, m₁·m₂ = ρ²','Feeds into X.37 & X.74.',0],
  ['X.28','B','Construct Medials Containing Medial Rectangle',['X.10','X.21','X.27','Imp_VI_Mean'],'To find medial lines commensurable in square only which contain a medial rectangle.','∃m₁,m₂ medial, m₁·m₂ = medial','Feeds into X.38 & X.75.',0],
  ['X.29','B','Construct Rationals with Commensurable √(a²−b²)',['X.9','Imp_I_47','Imp_VII_IX_Arith'],'To find two rational lines commensurable in square only with √(a²−b²) commensurable with the greater.','Pythagorean triple lemma (AUD-025)','Uses integer m²+n², m²−n².',0],
  ['X.30','B','Construct Rationals with Incommensurable √(a²−b²)',['X.9','X.29','Imp_I_47'],'To find two rational lines commensurable in square only with √(a²−b²) incommensurable with the greater.','Incomm(√(a²−b²), a)','Feeds into X.33 & Binomials.',0],
  ['X.31','B','Construct Medials (Rational Rect, Comm √(a²−b²))',['X.27','X.29','Imp_VI_Mean'],'To find two medial lines commensurable in square only, rational rectangle, √(a²−b²) comm greater.','Medial pair (Type 1)','Feeds into X.34.',0],
  ['X.32','B','Construct Medials (Medial Rect, Comm √(a²−b²))',['X.28','X.29','Imp_VI_Mean'],'To find two medial lines commensurable in square only, medial rectangle, √(a²−b²) comm greater.','Medial pair (Type 2)','Feeds into X.35.',0],
  ['X.33','B','Construct Lines: Sum of Squares Rational, Rect Medial',['X.30','Imp_I_47','Imp_VI_Mean'],'To find two lines incommensurable in square making sum of squares rational and rectangle medial.','a²+b² ∈ ℚ, ab ∈ Medial','Engine of X.39 Major & X.76 Minor.',0],
  ['X.34','B','Construct Lines: Sum of Squares Medial, Rect Rational',['X.31','Imp_I_47','Imp_VI_Mean'],'To find two lines incommensurable in square making sum of squares medial and rectangle rational.','a²+b² ∈ Medial, ab ∈ ℚ','Engine of X.40 & X.77.',0],
  ['X.35','B','Construct Lines: Sum of Squares & Rect Both Medial',['X.32','Imp_I_47','Imp_VI_Mean'],'To find two lines incommensurable in square making sum of squares and rectangle incommensurable medials.','a²+b², ab ∈ Medial (Incomm)','Engine of X.41 & X.78.',0],
  ['X.36','C','The Binomial Line (Additive Class #2)',['X.16','X.21','Imp_II_4_14'],'Sum of two rational lines commensurable in square only is irrational and called Binomial.','a + b (a,b rational, a/b ∉ ℚ)','Class #2: √α + √β.',1],
  ['X.37','C','First Bimedial Line (Additive Class #3)',['X.24','X.27','Imp_II_4_14'],'Sum of two medial lines commensurable in square only with rational rectangle is First Bimedial.','m₁ + m₂ (m₁m₂ ∈ ℚ)','Class #3: k^(1/4)(√p + √q).',0],
  ['X.38','C','Second Bimedial Line (Additive Class #4)',['X.24','X.28','Imp_II_4_14'],'Sum of two medial lines commensurable in square only with medial rectangle is Second Bimedial.','m₁ + m₂ (m₁m₂ ∈ Medial)','Class #4: √(√a) + √(√b).',0],
  ['X.39','C','The Major Line (Additive Class #5)',['X.26','X.33','Imp_II_4_14'],'Sum of two lines incommensurable in square with rational sum of squares and medial rectangle is Major.','√(a + √b) + √(a − √b)','Class #5: Major irrational.',1],
  ['X.40','C','Side of a Rational Plus a Medial Area (Class #6)',['X.26','X.34','Imp_II_4_14'],'Sum of two lines with medial sum of squares and rational rectangle is irrational (Class #6).','√(√a + b)','Class #6.',0],
  ['X.41','C','Side of the Sum of Two Medial Areas (Class #7)',['X.26','X.35','Imp_II_4_14'],'Sum of two lines with incommensurable medial sum of squares and medial rectangle is irrational (Class #7).','√(√a + √b)','Class #7.',0],
  ['X.42','C','Uniqueness of Division of a Binomial',['X.26','X.36','Imp_II_4_14','H_X_QuadUniq'],'A binomial straight line is divided into its terms at one point only.','a+b = c+d ⇒ {a,b}={c,d}','Requires H_X_QuadUniq (AUD-024).',1],
  ['X.43','C','Uniqueness of Division of a First Bimedial',['X.26','X.37','Imp_II_4_14','H_X_QuadUniq'],'A first bimedial straight line is divided at one point only.','Unique bimedial split (1st)','Uses X.26 + H_X_QuadUniq.',0],
  ['X.44','C','Uniqueness of Division of a Second Bimedial',['X.26','X.38','Imp_II_4_14','H_X_QuadUniq'],'A second bimedial straight line is divided at one point only.','Unique bimedial split (2nd)','Uses X.26 + H_X_QuadUniq.',0],
  ['X.45','C','Uniqueness of Division of a Major Line',['X.26','X.39','Imp_II_4_14','H_X_QuadUniq'],'A major straight line is divided at one and the same point only.','Unique Major split','Uses X.26 + H_X_QuadUniq.',0],
  ['X.46','C','Uniqueness of Division of Side of Rational+Medial',['X.26','X.40','Imp_II_4_14','H_X_QuadUniq'],'The side of a rational plus a medial area is divided at one point only.','Unique Class #6 split','Uses X.26 + H_X_QuadUniq.',0],
  ['X.47','C','Uniqueness of Division of Side of Two Medials',['X.26','X.41','Imp_II_4_14','H_X_QuadUniq'],'The side of the sum of two medial areas is divided at one point only.','Unique Class #7 split','Completes additive uniqueness.',0],
  ['X.48','D','Construct a First Binomial Line',['X_DefII','X.29','X.36'],'To find the first binomial line (a comm ρ, √(a²−b²) comm a).','a + √(a²−c²) · a ∈ ℚ·ρ','1st Binomial ↔ Binomial root (X.54).',0],
  ['X.49','D','Construct a Second Binomial Line',['X_DefII','X.29','X.36'],'To find the second binomial line (b comm ρ, √(a²−b²) comm a).','√(b²+c²) + b · b ∈ ℚ·ρ','2nd Binomial ↔ 1st Bimedial (X.55).',0],
  ['X.50','D','Construct a Third Binomial Line',['X_DefII','X.29','X.36'],'To find the third binomial line (neither comm ρ, √(a²−b²) comm a).','√m + √n (√(m−n) comm √m)','3rd Binomial ↔ 2nd Bimedial (X.56).',0],
  ['X.51','D','Construct a Fourth Binomial Line',['X_DefII','X.30','X.36'],'To find the fourth binomial line (a comm ρ, √(a²−b²) incomm a).','a + √b · a ∈ ℚ·ρ','4th Binomial ↔ Major (X.57).',0],
  ['X.52','D','Construct a Fifth Binomial Line',['X_DefII','X.30','X.36'],'To find the fifth binomial line (b comm ρ, √(a²−b²) incomm a).','√a + b · b ∈ ℚ·ρ','5th Binomial ↔ Rat+Med (X.58).',0],
  ['X.53','D','Construct a Sixth Binomial Line',['X_DefII','X.30','X.36'],'To find the sixth binomial line (neither comm ρ, √(a²−b²) incomm a).','√a + √b (general)','6th Binomial ↔ Two Medials (X.59).',0],
  ['X.54','D','Square Root of ρ × (1st Binomial) Is Binomial',['X.17','X.36','X.48','Imp_VI_Mean'],'If an area is contained by a rational line and the first binomial, its side is Binomial.','√(ρ · Bin₁) ∈ Binomial','Nested radical denesting via X.17!',1],
  ['X.55','D','Square Root of ρ × (2nd Binomial) Is 1st Bimedial',['X.17','X.37','X.49','Imp_VI_Mean'],'Side of rational × second binomial is First Bimedial.','√(ρ · Bin₂) ∈ 1st Bimedial','Bijection #2.',0],
  ['X.56','D','Square Root of ρ × (3rd Binomial) Is 2nd Bimedial',['X.17','X.38','X.50','Imp_VI_Mean'],'Side of rational × third binomial is Second Bimedial.','√(ρ · Bin₃) ∈ 2nd Bimedial','Bijection #3.',0],
  ['X.57','D','Square Root of ρ × (4th Binomial) Is Major',['X.18','X.39','X.51','Imp_VI_Mean'],'Side of rational × fourth binomial is Major.','√(ρ · Bin₄) ∈ Major','Bijection #4.',0],
  ['X.58','D','Square Root of ρ × (5th Binomial) Is Class #6',['X.18','X.40','X.52','Imp_VI_Mean'],'Side of rational × fifth binomial is side of rational + medial area.','√(ρ · Bin₅) ∈ Side(Rat+Med)','Bijection #5.',0],
  ['X.59','D','Square Root of ρ × (6th Binomial) Is Class #7',['X.18','X.41','X.53','Imp_VI_Mean'],'Side of rational × sixth binomial is side of two medial areas.','√(ρ · Bin₆) ∈ Side(2 Med)','Bijection #6.',0],
  ['X.60','D','Square of Binomial / ρ Gives 1st Binomial',['X.17','X.36','X.48','Imp_II_4_14'],'Square on a binomial applied to rational line produces the first binomial.','(Binomial)² / ρ ∈ Bin₁','Converse of X.54.',0],
  ['X.61','D','Square of 1st Bimedial / ρ Gives 2nd Binomial',['X.17','X.37','X.49','Imp_II_4_14'],'Square on first bimedial applied to rational line produces second binomial.','(1st Bimedial)² / ρ ∈ Bin₂','Converse of X.55.',0],
  ['X.62','D','Square of 2nd Bimedial / ρ Gives 3rd Binomial',['X.17','X.38','X.50','Imp_II_4_14'],'Square on second bimedial applied to rational line produces third binomial.','(2nd Bimedial)² / ρ ∈ Bin₃','Converse of X.56.',0],
  ['X.63','D','Square of Major / ρ Gives 4th Binomial',['X.18','X.39','X.51','Imp_II_4_14'],'Square on major applied to rational line produces fourth binomial.','(Major)² / ρ ∈ Bin₄','Converse of X.57.',0],
  ['X.64','D','Square of Class #6 / ρ Gives 5th Binomial',['X.18','X.40','X.52','Imp_II_4_14'],'Square on Class #6 applied to rational line produces fifth binomial.','(Class #6)² / ρ ∈ Bin₅','Converse of X.58.',0],
  ['X.65','D','Square of Class #7 / ρ Gives 6th Binomial',['X.18','X.41','X.53','Imp_II_4_14'],'Square on Class #7 applied to rational line produces sixth binomial.','(Class #7)² / ρ ∈ Bin₆','Converse of X.59.',0],
  ['X.66','D','Commensurable with Binomial Is Same-Order Binomial',['X.11','X.14','X.48'],'Line commensurable in length with a binomial is binomial of the same order.','Comm(x, Binₖ) ⇒ x ∈ Binₖ','Order invariance.',0],
  ['X.67','D','Commensurable with Bimedial Is Same-Order Bimedial',['X.11','X.23','X.37','X.38'],'Line commensurable in length with a bimedial is bimedial of the same order.','Comm(x, Bimed) ⇒ x ∈ Bimed','Class closure.',0],
  ['X.68','D','Commensurable with Major Is Major',['X.11','X.39'],'Line commensurable with a major line is itself major.','Comm(x, Major) ⇒ x ∈ Major','Class closure.',0],
  ['X.69','D','Commensurable with Class #6 Is Class #6',['X.11','X.40'],'Line commensurable with side of rational + medial area is itself Class #6.','Class #6 closure','Class closure.',0],
  ['X.70','D','Commensurable with Class #7 Is Class #7',['X.11','X.41'],'Line commensurable with side of two medial areas is itself Class #7.','Class #7 closure','Class closure.',0],
  ['X.71','D','Side of Rational + Medial Area Yields 4 Classes',['X.54','X.55','X.57','X.58'],'Side of rational + medial area is Binomial, 1st Bimedial, Major, or Class #6.','√(Rat + Med) ∈ {2,3,5,6}','Synthesis of additive roots.',0],
  ['X.72','D','Side of Two Incommensurable Medials Yields 2 Classes',['X.56','X.59'],'Side of two incommensurable medial areas is 2nd Bimedial or Class #7.','√(Med₁ + Med₂) ∈ {4,7}','Completes additive taxonomy!',1],
  ['X.73','E','The Apotome Line (Subtractive Class #8)',['X.16','X.21','Imp_II_4_14'],'Difference of two rational lines commensurable in square only is irrational and called Apotome.','a − b (a,b rational, a/b ∉ ℚ)','Class #8: √α − √β. Dodecahedron edge in XIII.17!',1],
  ['X.74','E','First Apotome of a Medial (Class #9)',['X.24','X.27','Imp_II_4_14'],'Difference of two medial lines commensurable in square only with rational rectangle is Class #9.','m₁ − m₂ (m₁m₂ ∈ ℚ)','Class #9.',0],
  ['X.75','E','Second Apotome of a Medial (Class #10)',['X.24','X.28','Imp_II_4_14'],'Difference of two medial lines commensurable in square only with medial rectangle is Class #10.','m₁ − m₂ (m₁m₂ ∈ Medial)','Class #10.',0],
  ['X.76','E','The Minor Line (Subtractive Class #11)',['X.26','X.33','Imp_II_4_14'],'Difference of two lines with rational sum of squares and medial rectangle is Minor.','√(a + √b) − √(a − √b)','Class #11: Icosahedron edge in XIII.16!',1],
  ['X.77','E','Line with Rational Giving Medial Whole (Class #12)',['X.26','X.34','Imp_II_4_14'],'Difference of two lines with medial sum of squares and rational rectangle is Class #12.','√(√a − b)','Class #12.',0],
  ['X.78','E','Line with Medial Giving Medial Whole (Class #13)',['X.26','X.35','Imp_II_4_14'],'Difference of two lines with incommensurable medial sum of squares and medial rectangle is Class #13.','√(√a − √b)','Class #13.',0],
  ['X.79','E','Uniqueness of Annex for an Apotome',['X.26','X.73','Imp_II_4_14','H_X_QuadUniq'],'To an apotome only one rational line commensurable in square only can be annexed.','a−b = c−d ⇒ a=c ∧ b=d','Uses H_X_QuadUniq.',1],
  ['X.80','E','Uniqueness of Annex for 1st Apotome of Medial',['X.26','X.74','Imp_II_4_14','H_X_QuadUniq'],'Unique annex for Class #9.','Unique annex (Class #9)','Uses H_X_QuadUniq.',0],
  ['X.81','E','Uniqueness of Annex for 2nd Apotome of Medial',['X.26','X.75','Imp_II_4_14','H_X_QuadUniq'],'Unique annex for Class #10.','Unique annex (Class #10)','Uses H_X_QuadUniq.',0],
  ['X.82','E','Uniqueness of Annex for a Minor Line',['X.26','X.76','Imp_II_4_14','H_X_QuadUniq'],'Unique annex for a minor line.','Unique annex (Minor)','Uses H_X_QuadUniq.',0],
  ['X.83','E','Uniqueness of Annex for Class #12',['X.26','X.77','Imp_II_4_14','H_X_QuadUniq'],'Unique annex for Class #12.','Unique annex (Class #12)','Uses H_X_QuadUniq.',0],
  ['X.84','E','Uniqueness of Annex for Class #13',['X.26','X.78','Imp_II_4_14','H_X_QuadUniq'],'Unique annex for Class #13.','Unique annex (Class #13)','Completes subtractive uniqueness.',0],
  ['X.85','F','Construct a First Apotome',['X_DefIII','X.29','X.73'],'Find the first apotome (a comm ρ, √(a²−b²) comm a).','a − √(a²−c²) · a ∈ ℚ·ρ','1st Apotome ↔ Apotome root (X.91).',0],
  ['X.86','F','Construct a Second Apotome',['X_DefIII','X.29','X.73'],'Find the second apotome (b comm ρ, √(a²−b²) comm a).','√(b²+c²) − b · b ∈ ℚ·ρ','2nd Apotome ↔ Class #9 (X.92).',0],
  ['X.87','F','Construct a Third Apotome',['X_DefIII','X.29','X.73'],'Find the third apotome (neither comm ρ, √(a²−b²) comm a).','√m − √n','3rd Apotome ↔ Class #10 (X.93).',0],
  ['X.88','F','Construct a Fourth Apotome',['X_DefIII','X.30','X.73'],'Find the fourth apotome (a comm ρ, √(a²−b²) incomm a).','a − √b · a ∈ ℚ·ρ','4th Apotome ↔ Minor (X.94).',0],
  ['X.89','F','Construct a Fifth Apotome',['X_DefIII','X.30','X.73'],'Find the fifth apotome (b comm ρ, √(a²−b²) incomm a).','√a − b · b ∈ ℚ·ρ','5th Apotome ↔ Class #12 (X.95).',0],
  ['X.90','F','Construct a Sixth Apotome',['X_DefIII','X.30','X.73'],'Find the sixth apotome (neither comm ρ, √(a²−b²) incomm a).','√a − √b (general)','6th Apotome ↔ Class #13 (X.96).',0],
  ['X.91','F','Square Root of ρ × (1st Apotome) Is Apotome',['X.17','X.73','X.85','Imp_VI_Mean'],'Side of rational × first apotome is an Apotome.','√(ρ · Apot₁) ∈ Apotome','Subtractive denesting #1.',0],
  ['X.92','F','Square Root of ρ × (2nd Apotome) Is Class #9',['X.17','X.74','X.86','Imp_VI_Mean'],'Side of rational × second apotome is 1st Apotome of Medial.','√(ρ · Apot₂) ∈ Class #9','Subtractive denesting #2.',0],
  ['X.93','F','Square Root of ρ × (3rd Apotome) Is Class #10',['X.17','X.75','X.87','Imp_VI_Mean'],'Side of rational × third apotome is 2nd Apotome of Medial.','√(ρ · Apot₃) ∈ Class #10','Subtractive denesting #3.',0],
  ['X.94','F','Square Root of ρ × (4th Apotome) Is Minor',['X.18','X.76','X.88','Imp_VI_Mean'],'Side of rational × fourth apotome is Minor.','√(ρ · Apot₄) ∈ Minor','Subtractive denesting #4 (icosahedron!).',0],
  ['X.95','F','Square Root of ρ × (5th Apotome) Is Class #12',['X.18','X.77','X.89','Imp_VI_Mean'],'Side of rational × fifth apotome is Class #12.','√(ρ · Apot₅) ∈ Class #12','Subtractive denesting #5.',0],
  ['X.96','F','Square Root of ρ × (6th Apotome) Is Class #13',['X.18','X.78','X.90','Imp_VI_Mean'],'Side of rational × sixth apotome is Class #13.','√(ρ · Apot₆) ∈ Class #13','Subtractive denesting #6.',0],
  ['X.97','F','Square of Apotome / ρ Gives 1st Apotome',['X.17','X.73','X.85','Imp_II_4_14'],'Square on apotome applied to rational line gives first apotome.','(Apotome)² / ρ ∈ Apot₁','Converse of X.91.',0],
  ['X.98','F','Square of Class #9 / ρ Gives 2nd Apotome',['X.17','X.74','X.86','Imp_II_4_14'],'Square on Class #9 applied to rational line gives second apotome.','(Class #9)² / ρ ∈ Apot₂','Converse of X.92.',0],
  ['X.99','F','Square of Class #10 / ρ Gives 3rd Apotome',['X.17','X.75','X.87','Imp_II_4_14'],'Square on Class #10 applied to rational line gives third apotome.','(Class #10)² / ρ ∈ Apot₃','Converse of X.93.',0],
  ['X.100','F','Square of Minor / ρ Gives 4th Apotome',['X.18','X.76','X.88','Imp_II_4_14'],'Square on minor applied to rational line gives fourth apotome.','(Minor)² / ρ ∈ Apot₄','Converse of X.94.',0],
  ['X.101','F','Square of Class #12 / ρ Gives 5th Apotome',['X.18','X.77','X.89','Imp_II_4_14'],'Square on Class #12 applied to rational line gives fifth apotome.','(Class #12)² / ρ ∈ Apot₅','Converse of X.95.',0],
  ['X.102','F','Square of Class #13 / ρ Gives 6th Apotome',['X.18','X.78','X.90','Imp_II_4_14'],'Square on Class #13 applied to rational line gives sixth apotome.','(Class #13)² / ρ ∈ Apot₆','Converse of X.96.',0],
  ['X.103','F','Commensurable with Apotome Is Same-Order Apotome',['X.11','X.14','X.85'],'Line commensurable with an apotome is an apotome of the same order.','Comm(x, Apotₖ) ⇒ x ∈ Apotₖ','Order invariance.',0],
  ['X.104','F','Commensurable with Apot. of Medial Is Same Order',['X.11','X.23','X.74','X.75'],'Line commensurable with an apotome of a medial is of the same order.','Classes #9–10 closure','Class closure.',0],
  ['X.105','F','Commensurable with Minor Is Minor',['X.11','X.76'],'Line commensurable with a minor line is minor.','Comm(x, Minor) ⇒ x ∈ Minor','Class closure.',0],
  ['X.106','F','Commensurable with Class #12 Is Class #12',['X.11','X.77'],'Line commensurable with Class #12 is Class #12.','Class #12 closure','Class closure.',0],
  ['X.107','F','Commensurable with Class #13 Is Class #13',['X.11','X.78'],'Line commensurable with Class #13 is Class #13.','Class #13 closure','Class closure.',0],
  ['X.108','F','Side of Rational − Medial Area Yields 2 Classes',['X.91','X.94'],'Side of rational minus medial area is either Apotome or Minor.','√(Rat − Med) ∈ {8, 11}','Area difference #1.',0],
  ['X.109','F','Side of Medial − Rational Area Yields 2 Classes',['X.92','X.95'],'Side of medial minus rational area is Class #9 or Class #12.','√(Med − Rat) ∈ {9, 12}','Area difference #2.',0],
  ['X.110','F','Side of Medial − Medial Area Yields 2 Classes',['X.93','X.96'],'Side of medial minus incommensurable medial is Class #10 or Class #13.','√(Med₁ − Med₂) ∈ {10, 13}','Area difference #3.',0],
  ['X.111','F','Grand Disjointness: 13 Pairwise Disjoint Classes',['X.60','X.72','X.97','X.108','X.109','X.110','H_X_QuadUniq'],'The apotome is not the same with the binomial; hence all 13 irrational classes are pairwise distinct!','⋂_{i≠j} Classᵢ ∩ Classⱼ = ∅ (13 classes)','GRAND CLIMAX OF BOOK X! (AUD-024).',1],
  ['X.112','F','Rationalizing a Binomial Produces an Apotome',['X.36','X.73','Imp_II_4_14','Imp_VI_Mean'],'Square on rational line applied to a binomial gives an apotome with commensurable terms.','ρ² / (a+b) ∈ Apotome','Geometric rationalization of denominators!',1],
  ['X.113','F','Rationalizing an Apotome Produces a Binomial',['X.36','X.73','X.112'],'Square on rational line applied to an apotome gives a binomial with commensurable terms.','ρ² / (a−b) ∈ Binomial','Dual of X.112.',0],
  ['X.114','F','Product of Conjugate Binomial & Apotome Is Rational',['X.112','X.113'],'Area contained by conjugate binomial and apotome has rational side.','(a+b)(a−b) = a² − b² ∈ ℚ·ρ²','Conjugate norm = rational!',1],
  ['X.115','F','Infinite Hierarchy of Nested Medial Irrationals',['X.21','X.111','Imp_VI_Mean','H_X_App115'],'From a medial line arise infinitely many distinct irrational lines.','ρ, ρ^(1/2), ρ^(1/4), ρ^(1/8), …','Philological audit (AUD-023): possibly post-Euclidean.',1]
];

// ============================================================================
// BOOKS XI, XII & XIII (MILESTONE 6 — SOLID GEOMETRY, EXHAUSTION & PLATONIC SOLIDS)
// ============================================================================
const BOOK_XI_FOUNDATIONS = [
  ['XI_Def1_4','Book XI Defs. 1–4 (Solid, Surface, Plane ⊥)',[],'Defines 3D solid, surface boundary, line perpendicular to a plane, and perpendicular planes.','l ⊥ Π ⇔ ∀m ⊂ Π, l ⊥ m','Book XI Defs. 1–4. Foundation of 3D geometry.','Definition'],
  ['XI_Def14_28','Book XI Defs. 14–28 (Sphere, Cone, Prism, 5 Solids)',[],'Defines sphere, pyramid, prism, cone, cylinder, and the 5 regular polyhedra.','3D solids & Platonic definitions','Book XI Defs. 14–28.','Definition'],
  ['H_3D_Incidence','Hidden Axiom: 3D Plane Incidence (Hilbert I.4–8)',[],'Three non-collinear points determine a unique plane; two intersecting planes meet in a straight line.','∃!Π(A,B,C) · Π₁ ∩ Π₂ = Line','Hidden Lean 4 Axiom (AUD-026): Euclid’s XI.1–3 proofs are notoriously incomplete without 3D incidence axioms.','Hidden Axiom'],
  ['H_3D_Motion','Hidden Axiom: 3D Congruent Volume & Cavalieri',[],'Congruent solids have equal volume; symmetric mirror solids (enantiomorphs) have equal volume.','Congruent / Mirror ⇒ Vol₁ = Vol₂','Hidden Lean 4 Axiom (AUD-027): Needed in XI.28 (prism bisection) & XI.31.','Hidden Axiom']
];

const BOOK_XI_PROPS = [
  ['XI.1','Line Cannot Lie Partly in Plane & Partly Elevated',['XI_Def1_4','H_3D_Incidence'],'A straight line cannot have one part in a plane and another part elevated above it.','A,B ∈ Π ⇒ Line(A,B) ⊂ Π','Requires 3D incidence H_3D_Incidence (AUD-026).',0],
  ['XI.2','Two Intersecting Lines Determine a Plane',['XI.1','H_3D_Incidence'],'Two intersecting straight lines lie in one plane, and every triangle lies in one plane.','l₁ ∩ l₂ ≠ ∅ ⇒ ∃!Π','Foundational plane determination.',0],
  ['XI.3','Intersection of Two Planes Is a Straight Line',['XI.2','H_3D_Incidence'],'If two planes cut one another, their common section is a straight line.','Π₁ ∩ Π₂ = Line','Hilbert Axiom I.7.',0],
  ['XI.4','Line ⊥ Two Intersecting Lines Is ⊥ Their Plane',['I.4','I.8','I.10','I.15','XI_Def1_4','XI.2'],'If a straight line be set up at right angles to two intersecting lines, it is also perpendicular to the plane through them.','l ⊥ m, n ⇒ l ⊥ Plane(m,n)','Cornerstone of 3D perpendicularity!',1],
  ['XI.5','Three Concurrent Lines ⊥ Same Line Are Coplanar',['XI.3','XI.4'],'If a line is perpendicular to three concurrent lines, those three lines lie in one plane.','m,n,k ⊥ l at O ⇒ coplanar','Converse plane test.',0],
  ['XI.6','Two Lines ⊥ Same Plane Are Parallel',['I.4','I.8','I.11','I.28','XI.4','XI.5'],'If two straight lines are at right angles to the same plane, the lines are parallel.','l₁ ⊥ Π ∧ l₂ ⊥ Π ⇒ l₁ ∥ l₂','Uses I.28 + XI.4.',0],
  ['XI.7','Line Joining Points on Parallel Lines Lies in Their Plane',['XI.1','XI.3'],'The line joining points on two parallel lines lies in the same plane as the parallels.','A∈l₁, B∈l₂ (l₁∥l₂) ⇒ AB ⊂ Π','Coplanarity lemma.',0],
  ['XI.8','Line Parallel to a ⊥ Line Is Also ⊥ Plane',['I.29','XI.4','XI.6','XI.7'],'If two lines are parallel and one is perpendicular to a plane, the other is also perpendicular to the plane.','l₁ ∥ l₂ ∧ l₁ ⊥ Π ⇒ l₂ ⊥ Π','Converse of XI.6 (introduces P5 via I.29).',0],
  ['XI.9','3D Transitivity of Parallel Lines',['XI.6','XI.8'],'Straight lines parallel to the same straight line, even if not in the same plane, are parallel to one another.','l₁ ∥ l₃ ∧ l₂ ∥ l₃ ⇒ l₁ ∥ l₂ (3D)','3D generalization of I.30.',0],
  ['XI.10','Parallel Angles in Different Planes Are Equal',['I.8','I.33','XI.9'],'If two intersecting lines are parallel to two intersecting lines not in the same plane, they contain equal angles.','3D angle parallelism','Uses I.33 + XI.9.',0],
  ['XI.11','Drop Perpendicular from Elevated Point to Plane',['I.12','I.31','XI.4','XI.8'],'From a given elevated point to draw a straight line perpendicular to a given plane.','∃H ∈ Π, PH ⊥ Π','3D analogue of I.12.',1],
  ['XI.12','Erect Perpendicular to Plane at Point on Plane',['I.11','XI.8','XI.11'],'To set up a straight line at right angles to a given plane from a given point in it.','∃PQ ⊥ Π (P ∈ Π)','3D analogue of I.11.',0],
  ['XI.13','Uniqueness of Perpendicular to Plane at a Point',['XI.3','XI.4'],'From the same point two distinct lines cannot be set up perpendicular to the same plane on the same side.','Unique normal at P','Uniqueness of XI.12.',0],
  ['XI.14','Planes ⊥ Same Line Are Parallel',['I.17','XI.3','XI.4'],'Planes to which the same straight line is at right angles are parallel.','l ⊥ Π₁ ∧ l ⊥ Π₂ ⇒ Π₁ ∥ Π₂','Plane parallelism criterion.',0],
  ['XI.15','Planes Containing Parallel Intersecting Lines Are Parallel',['I.28','XI.4','XI.11','XI.14'],'If two intersecting lines are parallel to two intersecting lines in another plane, the planes are parallel.','Plane parallelism via pairs','Feeds into XI.16–17.',0],
  ['XI.16','Parallel Planes Cut by Third Plane Give Parallel Lines',['XI.3','XI.14'],'If two parallel planes are cut by any plane, their common sections are parallel.','Π₁ ∥ Π₂ ⇒ (Π₁∩Π₃) ∥ (Π₂∩Π₃)','Workhorse of 3D prisms.',0],
  ['XI.17','Parallel Planes Cut Straight Lines Proportionally',['VI.2','XI.16'],'If two straight lines be cut by parallel planes, they will be cut in the same ratios.','3D Thales theorem','Uses VI.2 + XI.16.',0],
  ['XI.18','Plane Containing a ⊥ Line Is ⊥ Base Plane',['I.11','XI.4','XI.8'],'If a straight line is perpendicular to a plane, every plane through it is perpendicular to that plane.','l ⊥ Π₁ ∧ l ⊂ Π₂ ⇒ Π₂ ⊥ Π₁','Dihedral right angle.',0],
  ['XI.19','Intersection of Two Planes ⊥ Base Plane Is ⊥ Base',['XI.3','XI.13','XI.18'],'If two intersecting planes are perpendicular to a third plane, their common section is perpendicular to it.','Π₁,Π₂ ⊥ Π₃ ⇒ (Π₁∩Π₂) ⊥ Π₃','Converse of XI.18.',0],
  ['XI.20','Solid Angle Triangle Inequality (3 Faces)',['I.4','I.20','I.23','I.24'],'If a solid angle is contained by three plane angles, any two together are greater than the remaining one.','α + β > γ (3D)','3D analogue of I.20.',1],
  ['XI.21','Sum of Face Angles of Convex Solid Angle < 4 Right Angles',['I.32','XI.20'],'Any solid angle is contained by plane angles less than four right angles.','Σ αᵢ < 360°','KEY ENGINE OF XIII.18 (Why only 5 Platonic solids exist!).',1],
  ['XI.22','Construct Solid Angle from Three Angles (Lemma)',['I.22','I.24','XI.20'],'Three plane angles satisfying XI.20–21 give triangles whose third sides satisfy the triangle inequality.','Bridge to XI.23','Prepares XI.23.',0],
  ['XI.23','Construct a Trihedral Solid Angle',['I.22','IV.5','XI.12','XI.20','XI.21','XI.22'],'To construct a solid angle out of three plane angles any two greater than the third and sum < 4R.','Construct 3D vertex','Used in Book XIII.',0],
  ['XI.24','Opposite Faces of Parallelepiped Are Equal & Parallel',['I.34','XI.10','XI.15','XI.16'],'If a solid be contained by parallel planes, its opposite planes are equal and parallelogrammic.','Parallelepiped face symmetry','Start of 3D volume theory.',0],
  ['XI.25','Parallel Cut of Parallelepiped Gives Proportional Volumes',['V_Def5','XI.24'],'If a parallelepipedal solid is cut by a plane parallel to opposite faces, volumes are as bases.','V₁:V₂ = Base₁:Base₂','3D analogue of VI.1.',0],
  ['XI.26','Copy a Trihedral Solid Angle',['I.23','XI.11','XI.23'],'On a given line at a given point to construct a solid angle equal to a given solid angle.','3D analogue of I.23','Feeds XI.27.',0],
  ['XI.27','Construct Similar Parallelepiped on Given Line',['VI.18','XI.24','XI.26'],'On a given straight line to describe a parallelepiped similar to a given parallelepiped.','3D analogue of VI.18','Feeds XI.33.',0],
  ['XI.28','Diagonal Plane Bisects Parallelepiped',['I.34','XI.24','H_3D_Motion'],'If a parallelepiped is cut by a plane through the diagonals of opposite faces, the solid is bisected.','Vol(Prism₁) = Vol(Prism₂)','Enantiomorph gap audited via H_3D_Motion (AUD-027).',0],
  ['XI.29','Parallelepipeds on Same Base & Height (Same Ridges)',['I.35','XI.24','XI.28','H_3D_Motion'],'Parallelepipeds on the same base and height with upper edges on the same lines are equal.','3D shear #1','3D analogue of I.35.',0],
  ['XI.30','Parallelepipeds on Same Base & Height (General)',['XI.24','XI.29'],'Parallelepipeds on the same base and height are equal even if upper edges are not on the same lines.','3D shear #2','Generalizes XI.29.',0],
  ['XI.31','Parallelepipeds on Equal Bases & Same Height Equal',['I.45','XI.25','XI.30','H_3D_Motion'],'Parallelepipedal solids on equal bases and of the same height are equal to one another.','B₁=B₂, h₁=h₂ ⇒ V₁=V₂','Landmark 3D volume invariance!',1],
  ['XI.32','Parallelepipeds of Same Height Are as Their Bases',['I.45','XI.25','XI.31'],'Parallelepipedal solids of the same height are to one another as their bases.','h₁=h₂ ⇒ V₁:V₂ = B₁:B₂','3D VI.1.',0],
  ['XI.33','Similar Parallelepipeds in Triplicate Ratio of Sides',['V.22','VI.11','XI.25','XI.31','XI.32'],'Similar parallelepipedal solids are to one another in the triplicate ratio of corresponding sides.','V₁:V₂ = (a:b)³','Volume scales as cube of length!',1],
  ['XI.34','Equal Parallelepipeds ↔ Reciprocal Bases & Heights',['XI.25','XI.31','XI.32'],'In equal parallelepipeds the bases are reciprocally proportional to the heights, and conversely.','V₁=V₂ ⇔ B₁:B₂ = h₂:h₁','3D VI.14.',0],
  ['XI.35','Equal Inclinations from Equal Solid Angles',['I.4','I.8','I.26','XI.11'],'Equal angles with equal elevated lines drop perpendiculars making equal angles with the planes.','3D inclination lemma','Feeds XI.36.',0],
  ['XI.36','Parallelepiped of 3 Proportional Lines = Cube on Mean',['XI.26','XI.31','XI.34','XI.35'],'If three lines are proportional, the parallelepiped on them equals the equilateral parallelepiped on the mean.','a:b = b:c ⇒ a·b·c = b³','3D VI.17.',0],
  ['XI.37','Proportional Lines ↔ Proportional Similar Parallelepipeds',['V.22','XI.27','XI.33'],'Four straight lines are proportional iff similar parallelepipeds on them are proportional.','a:b=c:d ⇔ V(a):V(b)=V(c):V(d)','3D VI.22.',0],
  ['XI.38','Bisection of Opposite Faces of Cube',['I.29','I.34','XI.16'],'If perpendicular planes bisect opposite faces of a cube, their intersection and the cube diagonal bisect each other.','Cube center symmetry','Used in XIII.17.',0],
  ['XI.39','Triangular Prism vs Parallelepiped of Same Height',['XI.28','XI.31'],'Two prisms of equal height, one with parallelogram base and one with triangle base of double size, are equal.','V_prism = B·h','Closes Book XI; direct launchpad for Book XII pyramids!',1]
];

const BOOK_XII_FOUNDATIONS = [
  ['H_XII_Exhaust','Hidden Axiom: Continuous Area/Volume Limits',[],'Assumes curved surfaces and solids (circles, cones, spheres) possess well-defined Archimedean areas/volumes admitting double reductio.','Measure completeness on curved bodies','Hidden Lean 4 Axiom (AUD-028): Modern measure-theoretic backing for Book XII exhaustion.','Hidden Axiom'],
  ['H_XII_Tetra','Hidden Axiom: Fourth Proportional of Volumes',[],'Assumes existence of a 4th proportional solid volume S in double reductio proofs (XII.2, XII.5, XII.10, XII.18).','∃S, V₁:V₂ = V₃:S','Hidden Lean 4 Axiom (AUD-028): Same fourth-proportional assumption as H_FourthProp in Book V.','Hidden Axiom']
];

const BOOK_XII_PROPS = [
  ['XII.1','Similar Polygons in Circles Are as Squares on Diameters',['III.21','III.31','VI.4','VI.20'],'Similar polygons inscribed in circles are to one another as the squares on the diameters.','Area(P₁):Area(P₂) = d₁²:d₂²','Setup for XII.2.',0],
  ['XII.2','Circles Are to One Another as Squares on Diameters',['I.41','III.30','IV.6','X.1','XII.1','H_XII_Exhaust','H_XII_Tetra'],'Circles are to one another as the squares on the diameters (A = πr² proportionality).','Area(○₁):Area(○₂) = d₁²:d₂²','Landmark Method of Exhaustion proof via X.1!',1],
  ['XII.3','Decomposition of Triangular Pyramid into 2 Pyramids + 2 Prisms',['VI.2','XI.15','XI.39'],'Any pyramid with a triangular base is divided into two equal similar pyramids and two equal prisms greater than half the pyramid.','Prism sum > ½ Pyramid','Engine of XII.4–5 (Eudoxus 3D exhaustion).',0],
  ['XII.4','Ratio of Decomposed Pyramids of Same Height',['V.12','XI.32','XII.3'],'If two triangular pyramids of same height are similarly divided, prisms in one are to prisms in the other as bases.','Prism ratio = Base ratio','Feeds XII.5.',0],
  ['XII.5','Triangular Pyramids of Same Height Are as Bases',['X.1','XII.3','XII.4','H_XII_Exhaust','H_XII_Tetra'],'Pyramids of the same height with triangular bases are to one another as their bases.','h₁=h₂ ⇒ V₁:V₂ = B₁:B₂','Eudoxus exhaustion theorem for pyramids.',1],
  ['XII.6','Polygonal Pyramids of Same Height Are as Bases',['V.12','XII.5'],'Pyramids of the same height with polygonal bases are to one another as their bases.','Triangulate base + XII.5','Generalizes XII.5.',0],
  ['XII.7','Every Triangular Prism Divides into Three Equal Pyramids',['I.34','XI.39','XII.5'],'Any prism with a triangular base is divided into three pyramids equal to one another; hence Pyramid = ⅓ Prism.','V_pyramid = ⅓ B·h','Crown jewel of Book XII! No calculus needed after XII.5.',1],
  ['XII.8','Similar Pyramids in Triplicate Ratio of Sides',['XI.33','XII.7'],'Similar pyramids with triangular (and polygonal) bases are in the triplicate ratio of corresponding sides.','V₁:V₂ = (a:b)³','Volume scaling for pyramids.',0],
  ['XII.9','Equal Pyramids ↔ Reciprocal Bases & Heights',['XI.34','XII.7'],'In equal pyramids the bases are reciprocally proportional to the heights, and conversely.','V₁=V₂ ⇔ B₁:B₂ = h₂:h₁','From XII.7 + XI.34.',0],
  ['XII.10','Cone = ⅓ Cylinder on Same Base & Height',['X.1','XII.2','XII.7','H_XII_Exhaust','H_XII_Tetra'],'Any cone is a third part of the cylinder which has the same base with it and equal height.','V_cone = ⅓ πr²h','Landmark! First discovered by Democritus, proved by Eudoxus.',1],
  ['XII.11','Cones & Cylinders of Same Height Are as Bases',['X.1','XII.2','XII.6','XII.10'],'Cones and cylinders of the same height are to one another as their bases.','h₁=h₂ ⇒ V₁:V₂ = B₁:B₂','Circular analogue of XII.6.',0],
  ['XII.12','Similar Cones & Cylinders in Triplicate Ratio of Diameters',['X.1','XII.2','XII.8','XII.10'],'Similar cones and cylinders are to one another in the triplicate ratio of the diameters of their bases.','V₁:V₂ = (d₁:d₂)³','Scaling law for cones/cylinders.',0],
  ['XII.13','Plane Parallel to Base Cuts Cylinder as Axis',['V_Def5','XII.11'],'If a cylinder be cut by a plane parallel to its opposite bases, cylinder parts are as axis segments.','V₁:V₂ = h₁:h₂','Cylinder analogue of XI.25.',0],
  ['XII.14','Cones & Cylinders on Equal Bases Are as Heights',['XII.10','XII.13'],'Cones and cylinders on equal bases are to one another as their heights.','B₁=B₂ ⇒ V₁:V₂ = h₁:h₂','Height proportionality.',0],
  ['XII.15','Equal Cones & Cylinders ↔ Reciprocal Bases & Heights',['XII.11','XII.14'],'In equal cones and cylinders the bases are reciprocally proportional to the heights, and conversely.','V₁=V₂ ⇔ B₁:B₂ = h₂:h₁','Circular analogue of XII.9.',0],
  ['XII.16','Inscribe Even-Sided Polygon Between Concentric Circles',['I.12','III.16','X.1'],'Given two concentric circles, to inscribe in the greater an equilateral even-sided polygon not touching the lesser.','Annulus polygon via X.1','Setup for XII.17.',0],
  ['XII.17','Inscribe Polyhedron Between Concentric Spheres',['XI.16','XI.33','XII.16'],'Given two concentric spheres, to inscribe in the greater a polyhedral solid not touching the lesser.','3D spherical shell exhaustion','Setup for XII.18.',0],
  ['XII.18','Spheres Are in Triplicate Ratio of Diameters',['X.1','XII.8','XII.17','H_XII_Exhaust','H_XII_Tetra'],'Spheres are to one another in the triplicate ratio of their respective diameters.','V_sph₁ : V_sph₂ = d₁³ : d₂³','GRAND CLIMAX OF BOOK XII! Exhaustion of the sphere.',1]
];

const BOOK_XIII_FOUNDATIONS = [
  ['H_XIII_Sphere','Hidden Axiom: Sphere Circumscription & Regularity',[],'Assumes spherical symmetry and intersection of 3D spheres with planes/circles in Platonic solid constructions.','3D Sphere–Plane & Sphere–Sphere incidence','Hidden Lean 4 Axiom (AUD-029): Formalizes 3D continuity in XIII.13–17.','Hidden Axiom']
];

const BOOK_XIII_PROPS = [
  ['XIII.1','Golden Ratio Identity #1: (a + h/2)² = 5(h/2)²',['I.47','II.4','II.6','VI.30'],'If a line is cut in extreme and mean ratio, the square on the greater segment plus half the whole equals five times the square on the half.','(x + a/2)² = 5(a/2)²','Opens Book XIII golden-section algebra.',0],
  ['XIII.2','Converse of XIII.1',['II.4','XIII.1'],'If the square on a line is five times the square on a segment of it, doubling the segment cuts the line in extreme and mean ratio.','Converse of XIII.1','Golden-ratio recognition test.',0],
  ['XIII.3','Golden Ratio Identity #2: (b + x/2)² = 5(x/2)²',['II.4','XIII.1'],'Square on lesser segment plus half the greater equals five times the square on half the greater.','(b + x/2)² = 5(x/2)²','Dual of XIII.1.',0],
  ['XIII.4','Golden Ratio Identity #3: a² + b² = 3x²',['II.4','II.7','XIII.1'],'If a line is cut in extreme and mean ratio, the square on the whole plus the square on the lesser segment equals three times the square on the greater.','a² + (a−x)² = 3x²','Used in XIII.17 Dodecahedron!',0],
  ['XIII.5','Adding Greater Segment Preserves Golden Cut',['V.18','VI.17','XIII.1'],'If a line cut in extreme and mean ratio has the greater segment added to it, the whole is cut in extreme and mean ratio.','(a+x):a = a:x = φ','Self-similarity of φ.',0],
  ['XIII.6','Segments of Rational Line Cut in Golden Ratio Are Apotomes',['X.9','X.73','XIII.1','XIII.3'],'If a rational line is cut in extreme and mean ratio, each of the segments is an irrational line called an Apotome.','x, a−x ∈ Apotome (Class #8)','Direct bridge from Book X into Book XIII!',1],
  ['XIII.7','Regular Pentagon Criterion (3 Equal Angles)',['I.4','I.6','I.8','I.32'],'If three angles of an equilateral pentagon are equal, the pentagon is equiangular.','Equilateral + 3 equal ∠s ⇒ Regular 5-gon','Used in XIII.17 Dodecahedron faces.',0],
  ['XIII.8','Diagonals of Regular Pentagon Cut in Golden Ratio',['I.32','III.27','IV.11','VI.4','VI.30'],'Straight lines subtending two consecutive angles of a regular pentagon cut one another in extreme and mean ratio.','d / s₅ = φ','Pentagram golden ratio!',1],
  ['XIII.9','Hexagon Side + Decagon Side Cut in Golden Ratio',['I.32','IV.10','IV.15','VI.4','VI.30'],'If the side of the hexagon and the side of the decagon in the same circle be added, the whole is cut in extreme and mean ratio.','(s₆ + s₁₀) : s₆ = φ','Key to XIII.10 & XIV.2.',0],
  ['XIII.10','Pentagon² = Hexagon² + Decagon²',['I.47','III.27','IV.11','IV.15','VI.8','XIII.9'],'If an equilateral pentagon be inscribed in a circle, the square on its side equals the squares on the sides of the hexagon and decagon in the same circle.','s₅² = s₆² + s₁₀²','Crown algebraic gem of Book XIII! Feeds XIII.16.',1],
  ['XIII.11','Side of Pentagon in Rational-Diameter Circle Is Minor',['X.9','X.76','X.94','XIII.1','XIII.10'],'If in a circle with rational diameter an equilateral pentagon is inscribed, its side is the irrational line called Minor (Class #11).','s₅ ∈ Minor (Class #11)','Links Book X Minor directly to pentagon & icosahedron!',1],
  ['XIII.12','Square on Inscribed Equilateral Triangle = 3r²',['I.47','III.31','IV.2','IV.15'],'If an equilateral triangle be inscribed in a circle, the square on its side is triple the square on the radius.','s₃² = 3r²','Used in XIII.13 & XIII.16.',0],
  ['XIII.13','Construct Regular Tetrahedron in a Sphere',['I.47','III.31','VI.8','XI.12','XIII.12','H_XIII_Sphere'],'To construct a regular pyramid (tetrahedron) and comprehend it in a given sphere; d² = (3/2)e₄².','e₄² = (2/3)d² · 4 △ faces','Platonic Solid #1: Tetrahedron.',1],
  ['XIII.14','Construct Regular Octahedron in a Sphere',['I.47','III.31','IV.6','XI.12','H_XIII_Sphere'],'To construct a regular octahedron and comprehend it in a given sphere; d² = 2e₈².','e₈² = (1/2)d² · 8 △ faces','Platonic Solid #2: Octahedron.',1],
  ['XIII.15','Construct Regular Cube in a Sphere',['I.47','XI.27','XIII.14','H_XIII_Sphere'],'To construct a cube and comprehend it in a given sphere; d² = 3e₆².','e₆² = (1/3)d² · 6 □ faces','Platonic Solid #3: Cube.',1],
  ['XIII.16','Construct Regular Icosahedron in a Sphere (Minor Edge)',['IV.11','XI.12','XIII.10','XIII.11','H_XIII_Sphere'],'To construct a regular icosahedron and comprehend it in a given sphere; its edge is a Minor irrational line.','20 △ faces · e₂₀ ∈ Minor (Class #11)','Platonic Solid #4: Icosahedron!',1],
  ['XIII.17','Construct Regular Dodecahedron in a Sphere (Apotome Edge)',['XI.38','XIII.4','XIII.6','XIII.7','XIII.15','H_XIII_Sphere'],'To construct a regular dodecahedron on a cube and comprehend it in a given sphere; its edge is an Apotome.','12 ⬠ faces · e₁₂ ∈ Apotome (Class #8)','Platonic Solid #5: Dodecahedron (hipped-roof on cube)!',1],
  ['XIII.18','Compare All Five Platonic Edges & Prove No Sixth Solid Exists',['X.73','X.76','XI.21','XIII.13','XIII.14','XIII.15','XIII.16','XIII.17'],'To set out the sides of the five figures and compare them; and to prove via XI.21 that no sixth regular solid can be constructed.','e₄ > e₈ > e₆ > e₂₀ > e₁₂ · ONLY 5 PLATONIC SOLIDS','GRAND FINALE OF THE ENTIRE CANONICAL ELEMENTS (465/465)!',1]
];

// APOCRYPHAL BOOKS XIV & XV (STRICTLY SEGREGATED — 15 UNITS)
const BOOK_XIV_PROPS = [
  ['XIV.1','Apothem of Pentagon vs Radius & Decagon',['I.47','IV.11','XIII.9','XIII.10'],'The perpendicular from center to side of an inscribed pentagon is half the sum of hexagon and decagon sides.','r₅ = ½(s₆ + s₁₀)','Hypsicles (c. 150 BCE): Opens Apocryphal Book XIV.',0],
  ['XIV.2','Aristaeus Theorem: Same Circumcircle for Faces',['IV.11','XIII.10','XIII.16','XIII.17','XIV.1'],'The same circle circumscribes both the pentagon of the dodecahedron and the triangle of the icosahedron inscribed in the same sphere.','R_face(Dodec) = R_face(Icos)','Crown theorem of Hypsicles (quoting Aristaeus)!',1],
  ['XIV.3','Area of Regular Pentagon = (5/4) Diagonal × Apothem',['I.41','IV.11','VI.4','XIII.8'],'Thirty times the rectangle of apothem and side equals the surface area of the dodecahedron.','Area(⬠) ∝ r₅ · s₅','Prepares surface-area comparison.',0],
  ['XIV.4','Surface Area Ratio = Icosahedron to Dodecahedron',['V.22','VI.1','XIV.2','XIV.3'],'The surface of the dodecahedron is to the surface of the icosahedron as the side of the cube is to the side of the icosahedron.','Area(D):Area(I) = e₆ : e₂₀','Uses XIV.2 shared face circumcircle.',0],
  ['XIV.5','Ratio of Cube Side to Dodecahedron Side',['XIII.15','XIII.17'],'The side of the cube is to the side of the dodecahedron in the golden-ratio relation of XIII.17.','e₆ : e₁₂ = φ','Golden-ratio bridge.',0],
  ['XIV.6','Edge Ratio Lemma for Dodecahedron & Icosahedron',['V.22','VI.17','XIII.16','XIII.17','XIV.5'],'Relates the square on the dodecahedron side and icosahedron side via extreme and mean ratio.','Proportionality bridge','Feeds into XIV.7–8.',0],
  ['XIV.7','Volume Ratio Equals Surface Area Ratio',['XII.7','XIV.2','XIV.4','XIV.6'],'Since both solids have faces inscribed in equal circles at equal distance from the sphere’s center, their volumes are as their surfaces!','Vol(D):Vol(I) = Area(D):Area(I)','Same inradius h ⇒ V = ⅓·h·Area!',1],
  ['XIV.8','Grand Synthesis of Book XIV (Hypsicles)',['XIV.4','XIV.6','XIV.7'],'Area(Dodec) : Area(Icos) = Vol(Dodec) : Vol(Icos) = Side(Cube) : Side(Icos).','Area(D):Area(I) = Vol(D):Vol(I) = e₆:e₂₀','Climax of Apocryphal Book XIV (Heiberg Vol. V).',1]
];

const BOOK_XV_PROPS = [
  ['XV.1','Inscribe Tetrahedron Inside a Cube',['IV.6','XIII.13','XIII.15'],'To inscribe a regular pyramid (tetrahedron) in a given cube using alternating face diagonals.','Tetra ⊂ Cube (edge = √2·e₆)','School of Isidore of Miletus (c. 6th c. CE): Dual nesting #1.',0],
  ['XV.2','Inscribe Octahedron Inside a Tetrahedron',['XI.16','XIII.13','XIII.14'],'To inscribe a regular octahedron in a given tetrahedron by joining edge midpoints.','Octa ⊂ Tetra (edge = ½·e₄)','Midpoint rectification.',0],
  ['XV.3','Inscribe Octahedron Inside a Cube',['IV.8','XIII.14','XIII.15'],'To inscribe a regular octahedron in a given cube by joining centers of the six square faces.','Octa ⊂ Cube (Dual pair #1)','Classical polyhedral duality.',0],
  ['XV.4','Inscribe Cube Inside an Octahedron',['XIII.14','XIII.15','XV.3'],'To inscribe a cube in a given regular octahedron by joining centroids of the eight triangular faces.','Cube ⊂ Octa (Dual pair #1 inverse)','Reciprocal duality of XV.3.',0],
  ['XV.5','Inscribe Dodecahedron Inside an Icosahedron',['XIII.16','XIII.17','XIV.2'],'To inscribe a regular dodecahedron in a given icosahedron by joining centroids of the twenty triangular faces.','Dodec ⊂ Icos (Dual pair #2)','Famous dual nesting!',1],
  ['XV.6','Combinatorial Census of Faces, Edges & Solid Angles',['XIII.18','XV.5'],'Enumerates the number of edges and solid angles of all five Platonic solids (missing Euler’s V−E+F=2).','(V,E,F) census for all 5 solids','Audited in AUD-009: purely enumerative, no topological invariant.',0],
  ['XV.7','Isidore’s Dihedral Angle Constructions',['I.47','XI.4','XIII.18','XV.6'],'Constructs the inclinations (dihedral angles) between adjacent faces of all five Platonic solids (credited to "our great teacher Isidore").','Dihedral angles of 5 Platonic solids','Closes Apocryphal Book XV (Hagia Sophia architect school!).',1]
];

// ============================================================================
// 3. BUILD UNIFIED NODE REGISTRY (ALL_NODES)
// ============================================================================
const ALL_NODES = new Map();

BOOKS_META.forEach(b => {
  ALL_NODES.set(b.id, {
    ...b, book: 'ATLAS', type: b.apocryphal ? 'Apocryphal Book' : 'Canonical Book',
    leanName: `EuclidElements.${b.id}`,
    leanCode: `-- ${b.title} (${b.count} propositions)\n-- Provenance: ${b.provenance}\n-- Citation: ${b.citation}\nnamespace EuclidElements.${b.id}\n  -- Dependencies: [${b.deps.join(', ') || 'Independent Axiomatic Root'}]\n  def propCount : Nat := ${b.count}\n  def isApocryphal : Bool := ${b.apocryphal}\nend EuclidElements.${b.id}`
  });
});

function registerFoundations(bookKey, list, citation) {
  list.forEach(([id, title, deps, statement, formula, audit, type]) => {
    ALL_NODES.set(id, {
      id, title, deps, statement, formula, audit, isLandmark: false,
      book: bookKey, type, apocryphal: false, citation,
      leanName: `EuclidBook${bookKey}.${id}`,
      leanCode: `-- Book ${bookKey} ${type}: ${title}\n-- ${statement}\naxiom ${id} : Prop -- ${formula}`
    });
  });
}

function registerBookProps(bookKey, list, apocryphal, citation) {
  list.forEach(([id, title, deps, statement, formula, audit, landmark]) => {
    const clean = 'prop_' + id.replace('.', '_');
    const safeIdent = title.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    ALL_NODES.set(id, {
      id, title, deps, statement, formula, audit, isLandmark: !!landmark,
      book: bookKey, apocryphal, citation,
      type: apocryphal ? (landmark ? 'Apocryphal Landmark' : 'Apocryphal Prop') : (landmark ? 'Landmark' : 'Proposition'),
      leanName: `EuclidBook${bookKey}.${clean}`,
      leanCode: `-- Book ${bookKey}${apocryphal ? ' [APOCRYPHAL]' : ''}, ${id}: ${title}\n-- Formula: ${formula}\ntheorem ${clean} : ${safeIdent} := by\n  -- Deductive premises: [${deps.join(', ')}]\n  exact derive_${clean} ${deps.map(d => d.replace('.', '_')).join(' ')}`
    });
  });
}

registerFoundations('I', BOOK_I_AXIOMS, 'Heiberg Vol. I; Heath Vol. I');
registerBookProps('I', BOOK_I_PROPS, false, 'Heiberg Vol. I; Heath Vol. I');
registerBookProps('II', BOOK_II_PROPS, false, 'Heiberg Vol. I; Heath Vol. I');
registerBookProps('III', BOOK_III_PROPS, false, 'Heiberg Vol. I; Heath Vol. II');
registerBookProps('IV', BOOK_IV_PROPS, false, 'Heiberg Vol. I; Heath Vol. II');
registerFoundations('V', BOOK_V_FOUNDATIONS, 'Heiberg Vol. II; Heath Vol. II');
registerBookProps('V', BOOK_V_PROPS, false, 'Heiberg Vol. II; Heath Vol. II');
registerFoundations('VI', BOOK_VI_FOUNDATIONS, 'Heiberg Vol. II; Heath Vol. II');
registerBookProps('VI', BOOK_VI_PROPS, false, 'Heiberg Vol. II; Heath Vol. II');
registerFoundations('VII', BOOK_VII_FOUNDATIONS, 'Heiberg Vol. II; Heath Vol. II');
registerBookProps('VII', BOOK_VII_PROPS, false, 'Heiberg Vol. II; Heath Vol. II');
registerBookProps('VIII', BOOK_VIII_PROPS, false, 'Heiberg Vol. II; Heath Vol. II');
registerFoundations('IX', BOOK_IX_FOUNDATIONS, 'Heiberg Vol. II; Heath Vol. II');
registerBookProps('IX', BOOK_IX_PROPS, false, 'Heiberg Vol. II; Heath Vol. II');
registerFoundations('X', BOOK_X_FOUNDATIONS, 'Heiberg Vol. III; Heath Vol. III');
BOOK_X_RAW.forEach(([id, cluster, title, deps, statement, formula, audit, landmark]) => {
  const clean = 'prop_' + id.replace('.', '_');
  const safeIdent = title.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
  ALL_NODES.set(id, {
    id, cluster, title, deps, statement, formula, audit, isLandmark: !!landmark,
    book: 'X', apocryphal: false, citation: 'Heiberg Vol. III; Heath Vol. III; Taisbak (1982)',
    type: landmark ? 'Landmark' : 'Proposition',
    leanName: `EuclidBookX.${clean}`,
    leanCode: `-- Book X [Cluster ${cluster}], ${id}: ${title}\n-- Formula: ${formula}\ntheorem ${clean} : ${safeIdent} := by\n  -- Premises: [${deps.join(', ')}]\n  exact derive_${clean} ${deps.map(d => d.replace('.', '_')).join(' ')}`
  });
});
registerFoundations('XI', BOOK_XI_FOUNDATIONS, 'Heiberg Vol. IV; Heath Vol. III');
registerBookProps('XI', BOOK_XI_PROPS, false, 'Heiberg Vol. IV; Heath Vol. III');
registerFoundations('XII', BOOK_XII_FOUNDATIONS, 'Heiberg Vol. IV; Heath Vol. III');
registerBookProps('XII', BOOK_XII_PROPS, false, 'Heiberg Vol. IV; Heath Vol. III');
registerFoundations('XIII', BOOK_XIII_FOUNDATIONS, 'Heiberg Vol. IV; Heath Vol. III');
registerBookProps('XIII', BOOK_XIII_PROPS, false, 'Heiberg Vol. IV; Heath Vol. III');
registerBookProps('XIV', BOOK_XIV_PROPS, true, 'Heiberg Vol. V (Hypsicles); Heath Vol. III App. I');
registerBookProps('XV', BOOK_XV_PROPS, true, 'Heiberg Vol. V (School of Isidore); Heath Vol. III App. II');

// Build reverse dependency index (downstream)
const DOWNSTREAM = new Map();
ALL_NODES.forEach((_, id) => DOWNSTREAM.set(id, []));
ALL_NODES.forEach(n => {
  (n.deps || []).forEach(d => {
    if (DOWNSTREAM.has(d)) DOWNSTREAM.get(d).push(n.id);
  });
});

// ============================================================================
// 3B. BOOK X 13-CLASS TAXONOMY MATRIX & BIBLIOGRAPHY
// ============================================================================
const BOOK_X_TAXONOMY = [
  { cls: 1,  name: 'Medial',                sign: '0',   def: '√(p·q) where p ≁ q',                           prop: 'X.21',  example: '2^(1/4)',                   pair: 'Self-dual' },
  { cls: 2,  name: 'Binomial',              sign: '+',   def: 'a + b, a rational in length, a² − b² = □',     prop: 'X.48',  example: '3 + √5',                    pair: 'Apotome (X.85)' },
  { cls: 3,  name: 'First Bimedial',        sign: '+',   def: 'Sum of 2 medials commensurable in sq. only',   prop: 'X.37',  example: '√(√a) + √(√b), rat. rect.', pair: 'First Apotome of Medial (X.74)' },
  { cls: 4,  name: 'Second Bimedial',       sign: '+',   def: 'Sum of 2 medials forming a medial rectangle',  prop: 'X.38',  example: '√(√a) + √(√b), med. rect.', pair: 'Second Apotome of Medial (X.75)' },
  { cls: 5,  name: 'Major',                 sign: '+',   def: 'Sum of 2 lines incomm. in sq., sum sq. rat.',  prop: 'X.39',  example: '√(1 + √(1/2)) + √(1 − √(1/2))', pair: 'Minor (X.76)' },
  { cls: 6,  name: 'Side of Rat. + Medial', sign: '+',   def: 'Area = rational + medial rectangle',           prop: 'X.40',  example: '√(√2 + 1) + ...',           pair: 'Makes with Rat. a Medial Whole (X.77)' },
  { cls: 7,  name: 'Side of Two Medials',   sign: '+',   def: 'Area = sum of two medial rectangles',          prop: 'X.41',  example: 'Sum of biquadratic roots',  pair: 'Makes with Med. a Medial Whole (X.78)' },
  { cls: 8,  name: 'Apotome',               sign: '−',   def: 'a − b, rational in sq. only, a² − b² = □',     prop: 'X.85',  example: '3 − √5',                    pair: 'Binomial (X.48)' },
  { cls: 9,  name: '1st Apotome of Medial', sign: '−',   def: 'Diff. of 2 medials, rational rectangle',       prop: 'X.74',  example: '√(√a) − √(√b), rat. rect.', pair: 'First Bimedial (X.37)' },
  { cls: 10, name: '2nd Apotome of Medial', sign: '−',   def: 'Diff. of 2 medials, medial rectangle',         prop: 'X.75',  example: '√(√a) − √(√b), med. rect.', pair: 'Second Bimedial (X.38)' },
  { cls: 11, name: 'Minor',                 sign: '−',   def: 'Diff. of 2 lines incomm. in sq., sum sq. rat.',prop: 'X.76',  example: 'Icosahedron edge (XIII.16)',pair: 'Major (X.39)' },
  { cls: 12, name: 'Produces Rat. + Med.',  sign: '−',   def: 'With a rational area makes a medial whole',    prop: 'X.77',  example: 'Paired subtractive class',  pair: 'Side of Rat. + Medial (X.40)' },
  { cls: 13, name: 'Produces Two Medials',  sign: '−',   def: 'With a medial area makes a medial whole',      prop: 'X.78',  example: 'Paired subtractive class',  pair: 'Side of Two Medials (X.41)' }
];

const BIBLIOGRAPHY = [
  { key: 'Heiberg', ref: 'J. L. Heiberg (ed.), Euclidis Elementa, Vols. I–V (Teubner, 1883–1888). Canonical critical Greek edition (Vol. V contains Apocryphal XIV–XV).' },
  { key: 'Heath', ref: 'T. L. Heath, The Thirteen Books of Euclid’s Elements, 3 vols. (Cambridge Univ. Press, 1908/1926). Standard English translation and historical commentary.' },
  { key: 'Hilbert', ref: 'D. Hilbert, Grundlagen der Geometrie (1899). Modern axiomatization exposing hidden order, continuity, and congruence assumptions (AUD-001 to AUD-004).' },
  { key: 'Taisbak', ref: 'C. M. Taisbak, Coloured Quadrangles: A Guide to the Tenth Book of Euclid’s Elements (1982). Structural taxonomy of Book X irrational classes.' },
  { key: 'Byrne', ref: 'O. Byrne, The First Six Books of the Elements of Euclid (1847). Primary-color diagram aesthetic inspiring the Byrne rendering mode.' },
  { key: 'Mathlib4', ref: 'leanprover-community/mathlib4 — reference Lean 4 formalization targets for arithmetic, proportions, and Euclidean geometry.' }
];

const DEFAULT_ERRATA = [
  { id: 'AUD-001', node: 'H_Cont', severity: 'HIGH', status: 'DOCUMENTED', note: 'Circle–circle and line–circle intersection continuity omitted in I.1, I.22, and Book III.' },
  { id: 'AUD-002', node: 'H_Order', severity: 'HIGH', status: 'DOCUMENTED', note: 'Pasch betweenness and plane separation omitted in I.16, I.21, and I.35–47.' },
  { id: 'AUD-003', node: 'H_SAS', severity: 'MEDIUM', status: 'DOCUMENTED', note: 'Informal rigid-motion superposition in I.4 replaced by explicit SAS congruence axiom.' },
  { id: 'AUD-004', node: 'H_Area', severity: 'MEDIUM', status: 'DOCUMENTED', note: 'Additive scissors-congruence area measure assumed implicitly in I.35–47 and Book II.' },
  { id: 'AUD-005', node: 'BookXIV', severity: 'INFO', status: 'SEGREGATED', note: 'Books XIV (Hypsicles) and XV (School of Isidore) strictly quarantined from canonical 465.' }
];
