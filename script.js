 /* ==========================================
   1. NAVIGATION & ACCORDION LOGIC
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Hamburger Logic
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
        hamburger.onclick = () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        };
    }
    
    // Initialize Hub
    if (document.getElementById('quiz-grid')) {
        initHub();
    }
});

window.toggleAccordion = function(id) {
    const panel = document.getElementById(id);
    if (!panel) return;
    const isHidden = panel.classList.contains('hidden');
    document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
    if (isHidden) panel.classList.remove('hidden');
};

/* ==========================================
   2. THE BIG QUESTION BANK
   ========================================== */
const questionsBank = {
    // --- SENIOR WAEC PHYSICS (Full 50 Qs) ---
    "WAEC_Science_Physics": [
        { q: "The rate of change of momentum is called:", a: ["Force", "Impulse", "Energy", "Acceleration"], c: 0, e: "Force = change in momentum ÷ time." },
        { q: "Which instrument measures current in a circuit?", a: ["Voltmeter", "Ammeter", "Ohmmeter", "Galvanometer"], c: 1, e: "Ammeters are connected in series to measure current." },
        { q: "Which law states that the extension of a spring is proportional to the force applied?", a: ["Newton’s first law", "Hooke’s law", "Boyle’s law", "Charles’s law"], c: 1, e: "Hooke’s law: F ∝ x (force proportional to extension)." },
        { q: "The SI unit of energy is:", a: ["Joule", "Watt", "Newton", "Pascal"], c: 0, e: "Work and energy are measured in joules." },
        { q: "Which wave property determines the pitch of sound?", a: ["Amplitude", "Frequency", "Wavelength", "Speed"], c: 1, e: "Higher frequency corresponds to higher pitch." },
        { q: "Which device converts mechanical energy into electrical energy?", a: ["Motor", "Generator", "Transformer", "Dynamo"], c: 1, e: "Generators use electromagnetic induction to produce electricity." },
        { q: "Which law states pressure in a fluid at rest is transmitted equally in all directions?", a: ["Pascal’s law", "Archimedes’ principle", "Boyle’s law", "Newton’s law"], c: 0, e: "Pressure applied to an enclosed fluid is transmitted undiminished." },
        { q: "The force that opposes relative motion between surfaces is:", a: ["Tension", "Friction", "Gravity", "Magnetism"], c: 1, e: "Friction resists sliding between surfaces." },
        { q: "Which quantity is scalar?", a: ["Displacement", "Velocity", "Speed", "Acceleration"], c: 2, e: "Speed has magnitude only, while others have direction." },
        { q: "The SI unit of pressure is:", a: ["Pascal", "Newton", "Joule", "Watt"], c: 0, e: "Pressure = force ÷ area, unit Pascal (Pa)." },
        { q: "Which device is used to measure temperature?", a: ["Thermometer", "Barometer", "Hygrometer", "Ammeter"], c: 0, e: "Thermometer measures hotness or coldness of a body." },
        { q: "What happens to a pendulum’s period if its length is doubled?", a: ["Period doubles", "Period quadruples", "Period halves", "Period remains the same"], c: 0, e: "Period T ∝ √L; doubling L increases T by √2 (~1.41 times)." },
        { q: "The component of weight acting along a slope is:", a: ["mg", "mg cosθ", "mg sinθ", "mg tanθ"], c: 2, e: "Down the slope: Weight parallel = mg sinθ." },
        { q: "Which lens is used to correct hypermetropia (far-sightedness)?", a: ["Concave", "Convex", "Cylindrical", "Bifocal"], c: 1, e: "Convex lenses converge light onto the retina." },
        { q: "Which phenomenon explains the bending of light around obstacles?", a: ["Reflection", "Refraction", "Diffraction", "Interference"], c: 2, e: "Diffraction occurs when waves bend around edges." },
        { q: "The unit of electric charge is:", a: ["Volt", "Ampere", "Coulomb", "Ohm"], c: 2, e: "Charge Q is measured in coulombs." },
        { q: "Which factor affects the resistance of a conductor?", a: ["Material", "Length", "Cross-sectional area", "All of the above"], c: 3, e: "Resistance R = ρL/A; depends on all three factors." },
        { q: "Which mirror produces a real, inverted image?", a: ["Plane", "Convex", "Concave", "Both plane and convex"], c: 2, e: "Concave mirrors can form real inverted images beyond the focal point." },
        { q: "Which physical quantity is measured in Tesla (T)?", a: ["Magnetic field strength", "Electric current", "Voltage", "Resistance"], c: 0, e: "Magnetic flux density is measured in Tesla." },
        { q: "The frequency of a wave is:", a: ["Number of waves per second", "Wavelength × speed", "Amplitude × speed", "Energy ÷ time"], c: 0, e: "Frequency = number of cycles per second (Hz)." },
        { q: "Which energy is stored in a stretched spring?", a: ["Kinetic", "Thermal", "Elastic potential", "Gravitational potential"], c: 2, e: "Elastic potential energy = ½ k x²." },
        { q: "Which law relates current, voltage, and resistance?", a: ["Ohm’s law", "Faraday’s law", "Coulomb’s law", "Newton’s law"], c: 0, e: "Ohm's Law: V = IR." },
        { q: "Which factor does NOT affect gravitational force between two objects?", a: ["Masses of objects", "Distance between them", "Medium between them", "Gravitational constant"], c: 2, e: "Gravity acts through vacuum; the medium doesn’t matter." },
        { q: "Which type of lens diverges light rays?", a: ["Convex", "Concave", "Cylindrical", "Plane"], c: 1, e: "Concave lenses spread rays apart." },
        { q: "Which law explains why ships float?", a: ["Pascal’s law", "Archimedes’ principle", "Hooke’s law", "Newton’s second law"], c: 1, e: "Archimedes: Buoyant force = weight of displaced fluid." },
        { q: "Which instrument measures atmospheric pressure?", a: ["Barometer", "Manometer", "Hygrometer", "Thermometer"], c: 0, e: "Mercury or aneroid barometers measure pressure." },
        { q: "A body moving in a circle experiences:", a: ["Centripetal acceleration", "Centrifugal force", "Linear acceleration", "No force"], c: 0, e: "Centripetal force keeps it moving in a circle." },
        { q: "Which phenomenon causes a rainbow?", a: ["Reflection", "Refraction and dispersion", "Diffraction", "Interference"], c: 1, e: "Water droplets refract and disperse sunlight." },
        { q: "The gradient of a distance-time graph gives:", a: ["Speed", "Acceleration", "Force", "Energy"], c: 0, e: "Slope of distance vs time = speed." },
        { q: "Which energy transformation occurs in a hydroelectric plant?", a: ["Mechanical to Electrical", "Chemical to Mechanical", "Thermal to Chemical", "Electrical to Mechanical"], c: 0, e: "Water’s kinetic energy drives turbines to generate electricity." },
        { q: "The bending of light entering glass from air is:", a: ["Reflection", "Refraction", "Diffraction", "Dispersion"], c: 1, e: "Refraction happens as light changes speed and direction." },
        { q: "Which material is a good insulator?", a: ["Copper", "Aluminium", "Rubber", "Iron"], c: 2, e: "Rubber does not conduct electricity." },
        { q: "The energy possessed by a moving object is:", a: ["Potential", "Kinetic", "Thermal", "Nuclear"], c: 1, e: "Kinetic energy = ½ mv²." },
        { q: "Which law states pressure × volume = constant (at constant T)?", a: ["Charles’s law", "Boyle’s law", "Avogadro’s law", "Newton’s law"], c: 1, e: "Boyle’s law: PV = k." },
        { q: "Which force causes tides on Earth?", a: ["Gravitational pull of Sun", "Gravitational pull of Moon", "Coriolis force", "Electromagnetic force"], c: 1, e: "Moon’s gravity raises tidal bulges on Earth." },
        { q: "Which device is used to step down voltage?", a: ["Motor", "Generator", "Transformer", "Dynamo"], c: 2, e: "Step-down transformers reduce voltage." },
        { q: "Which law states energy cannot be created or destroyed?", a: ["Conservation of momentum", "Conservation of energy", "Ohm’s law", "Boyle’s law"], c: 1, e: "Total energy in a closed system remains constant." },
        { q: "The S.I unit of power is:", a: ["Watt", "Joule", "Newton", "Pascal"], c: 0, e: "Power = Work ÷ Time." },
        { q: "Which physical quantity is a vector?", a: ["Speed", "Distance", "Displacement", "Energy"], c: 2, e: "Displacement has both magnitude and direction." },
        { q: "Which law governs electromagnetic induction?", a: ["Faraday’s law", "Ohm’s law", "Pascal’s law", "Newton’s law"], c: 0, e: "Induced emf ∝ rate of change of magnetic flux." },
        { q: "Which instrument measures small currents?", a: ["Ammeter", "Voltmeter", "Galvanometer", "Ohmmeter"], c: 2, e: "Galvanometers detect tiny currents." },
        { q: "The acceleration due to gravity on Earth is approximately:", a: ["9.8 m/s²", "10 m/s²", "9.0 m/s²", "8.8 m/s²"], c: 0, e: "Standard gravity g is roughly 9.8 m/s²." },
        { q: "The SI unit of electric potential difference is:", a: ["Ohm", "Volt", "Watt", "Ampere"], c: 1, e: "Voltage = energy per unit charge." },
        { q: "Which type of mechanical wave requires a medium?", a: ["Sound", "Light", "X-ray", "Radio wave"], c: 0, e: "Sound waves propagate via particles and cannot travel in a vacuum." },
        { q: "Which material is paramagnetic?", a: ["Copper", "Aluminum", "Iron", "Lead"], c: 1, e: "Aluminum is weakly attracted by a magnetic field." },
        { q: "The range of a projectile depends on:", a: ["Initial speed and angle", "Mass of projectile", "Air density only", "Acceleration due to gravity only"], c: 0, e: "Range R = (u² sin 2θ)/g." },
        { q: "Which physical property does a concave lens reduce?", a: ["Size of image", "Color of light", "Frequency", "Wavelength"], c: 0, e: "Concave lenses produce diminished virtual images." },
        { q: "Which phenomenon produces a mirage?", a: ["Refraction", "Total internal reflection", "Diffraction", "Dispersion"], c: 1, e: "Light bends totally internally at hot-air layers." },
        { q: "The device that stores charge is:", a: ["Resistor", "Capacitor", "Transformer", "Inductor"], c: 1, e: "Capacitors store energy in an electric field." },
        { q: "The unit of magnetic flux is:", a: ["Tesla", "Weber", "Ampere", "Newton"], c: 1, e: "1 Weber = 1 Tesla × 1 m²." }
    ],

    // --- SENIOR WAEC CHEMISTRY ---
    "WAEC_Science_Chemistry": [
        { q: "Which element has the highest electronegativity?", a: ["Oxygen", "Fluorine", "Nitrogen", "Chlorine"], c: 1, e: "Fluorine is the most electronegative element in the periodic table." },
        { q: "The molar mass of water (H₂O) is:", a: ["16 g/mol", "18 g/mol", "20 g/mol", "12 g/mol"], c: 1, e: "H = 1×2, O = 16. Total = 18 g/mol." },
        { q: "Which reaction occurs when an acid reacts with a base?", a: ["Oxidation", "Neutralization", "Displacement", "Decomposition"], c: 1, e: "Acid + base → salt + water (Neutralization)." }
        // ... (Include your full list of 50 Chemistry Qs here)
    ],

    // --- SENIOR WAEC BIOLOGY ---
    "WAEC_Science_Biology": [
        { q: "Which organelle is responsible for oxidative phosphorylation?", a: ["Ribosome", "Nucleus", "Mitochondrion", "Golgi apparatus"], c: 2, e: "Mitochondria produce ATP during respiration." },
        { q: "The movement of water molecules across a semi-permeable membrane is called:", a: ["Diffusion", "Active transport", "Osmosis", "Translocation"], c: 2, e: "Osmosis involves water movement from high to low potential." }
        // ... (Include your full list of 50 Biology Qs here)
    ],

    // --- BECE MATHS ---
    "BECE_Mathematics": [
        { q: "What is the value of 5²?", a: ["13", "21", "25", "49"], c: 2, e: "5x5 = 25." },
        { q: "Simplify: √144", a: ["10", "12", "14", "16"], c: 1, e: "12 times 12 equals 144." }
        // ... (Include your full BECE list here)
    ]
};

/* ==========================================
   3. QUIZ ENGINE LOGIC
   ========================================== */
let currentIdx = 0;
let score = 0;
let currentList = [];
let isPremium = localStorage.getItem('le_premium_lifetime') === 'true';

window.startQuiz = function(key) {
    console.log("Loading quiz for:", key);
    currentList = questionsBank[key] || [];
    
    if (currentList.length === 0) {
        alert("Subject content coming soon! We are updating our 2026 database.");
        return;
    }

    currentIdx = 0;
    score = 0;
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('quiz-interface').classList.remove('hidden');
    
    const cleanTitle = key.replace(/_/g, " ");
    document.getElementById('active-subject').innerText = cleanTitle;
    
    renderQuestion();
};

function renderQuestion() {
    // ₦500 Premium Gate: Allow only 5 questions for free users
    if (!isPremium && currentIdx >= 5) {
        document.getElementById('question-text').innerText = "Premium Content Locked!";
        document.getElementById('options-container').innerHTML = "";
        document.getElementById('explanation-box').classList.add('hidden');
        document.getElementById('premium-lock').classList.remove('hidden');
        document.getElementById('next-btn').classList.add('hidden');
        return;
    }

    const data = currentList[currentIdx];
    document.getElementById('q-progress').innerText = `Question ${currentIdx + 1} of ${currentList.length}`;
    document.getElementById('question-text').innerText = data.q;
    document.getElementById('explanation-box').classList.add('hidden');
    
    const container = document.getElementById('options-container');
    container.innerHTML = "";
    
    data.a.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => window.handleSelect(i, data.c, data.e);
        container.appendChild(btn);
    });
    
    document.getElementById('next-btn').classList.add('hidden');
    updateProgress();
}

window.handleSelect = function(choice, correct, exp) {
    const btns = document.querySelectorAll('.opt-btn');
    btns.forEach(b => b.disabled = true);

    if (choice === correct) {
        btns[choice].classList.add('correct');
        score++;
    } else {
        btns[choice].classList.add('wrong');
        btns[correct].classList.add('correct');
    }

    if (exp) {
        document.getElementById('explanation-text').innerText = exp;
        document.getElementById('explanation-box').classList.remove('hidden');
    }
    document.getElementById('next-btn').classList.remove('hidden');
};

function updateProgress() {
    const fill = document.getElementById('progress-fill');
    const pct = ((currentIdx + 1) / currentList.length) * 100;
    if (fill) fill.style.width = pct + "%";
}

const nextBtnElement = document.getElementById('next-btn');
if (nextBtnElement) {
    nextBtnElement.onclick = () => {
        currentIdx++;
        if (currentIdx < currentList.length) {
            renderQuestion();
        } else {
            showFinalResult();
        }
    };
}

function showFinalResult() {
    document.getElementById('quiz-interface').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    const pct = Math.round((score / currentList.length) * 100);
    const scoreDisplay = document.getElementById('score-pct');
    if (scoreDisplay) scoreDisplay.innerText = pct;
}