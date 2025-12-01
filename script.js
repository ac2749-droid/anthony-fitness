// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Navbar: change style on scroll + active link behavior
const nav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".nav-link");
const heroSection = document.getElementById("hero");

// Add / remove "scrolled" class on navbar
function handleNavOnScroll() {
  if (!heroSection || !nav) return;
  const heroHeight = heroSection.offsetHeight;
  const offset = window.scrollY;

  if (offset > heroHeight - 80) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
}

// Simple active state when clicking links
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Run on scroll + on load
window.addEventListener("scroll", handleNavOnScroll);
window.addEventListener("load", handleNavOnScroll);

// ================= BMI CALCULATOR =================
const bmiForm = document.getElementById("bmi-form");
const bmiResultEl = document.getElementById("bmi-result");
const bmiMeaningEl = document.getElementById("bmi-meaning");

if (bmiForm) {
  bmiForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const weightInput = document.getElementById("weight");
    const weightUnitSelect = document.getElementById("weight-unit");
    const heightCmInput = document.getElementById("height-cm");
    const heightFtInput = document.getElementById("height-ft");
    const heightInInput = document.getElementById("height-in");

    const weight = parseFloat(weightInput.value);
    const weightUnit = weightUnitSelect.value;

    const heightCm = parseFloat(heightCmInput.value);
    const heightFt = parseFloat(heightFtInput.value);
    const heightIn = parseFloat(heightInInput.value);

    // Basic validation
    if (!weight || weight <= 0) {
      bmiResultEl.textContent = "Please enter a valid weight.";
      bmiMeaningEl.textContent = "";
      return;
    }

    let heightMeters;

    // Prefer cm if given
    if (!isNaN(heightCm) && heightCm > 0) {
      heightMeters = heightCm / 100; // cm to meters
    } else if (
      (!isNaN(heightFt) && heightFt > 0) ||
      (!isNaN(heightIn) && heightIn > 0)
    ) {
      const ft = !isNaN(heightFt) ? heightFt : 0;
      const inch = !isNaN(heightIn) ? heightIn : 0;
      const totalInches = ft * 12 + inch;
      if (totalInches <= 0) {
        bmiResultEl.textContent = "Please enter a valid height.";
        bmiMeaningEl.textContent = "";
        return;
      }
      heightMeters = totalInches * 0.0254; // inches to meters
    } else {
      bmiResultEl.textContent = "Please enter your height (cm or ft/in).";
      bmiMeaningEl.textContent = "";
      return;
    }

    // Convert weight to kg if needed
    let weightKg;
    if (weightUnit === "kg") {
      weightKg = weight;
    } else {
      // pounds to kg (1 lb = 0.45359237 kg)
      weightKg = weight * 0.45359237;
    }

    if (heightMeters <= 0) {
      bmiResultEl.textContent = "Height must be greater than zero.";
      bmiMeaningEl.textContent = "";
      return;
    }

    // Standard BMI formula: kg / m^2
    const bmi = weightKg / (heightMeters * heightMeters);
    const bmiRounded = bmi.toFixed(1);

    let meaning;
    if (bmi < 18.5) {
      meaning = "This falls in the underweight range.";
    } else if (bmi < 25) {
      meaning = "This falls in the normal (healthy) weight range.";
    } else if (bmi < 30) {
      meaning = "This falls in the overweight range.";
    } else {
      meaning = "This falls in the obese range.";
    }

    bmiResultEl.textContent = `Your BMI is ${bmiRounded}.`;
    bmiMeaningEl.textContent =
      meaning +
      " Remember, BMI is just one measure and doesn't account for muscle mass or body composition.";
  });
}

// ================= CALORIE / TDEE CALCULATOR =================
const calorieForm = document.getElementById("calorie-form");
const calorieResultEl = document.getElementById("calorie-result");
const calorieMeaningEl = document.getElementById("calorie-meaning");

if (calorieForm) {
  calorieForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const sexInputs = document.querySelectorAll('input[name="sex"]');
    let sex = "male";
    sexInputs.forEach(radio => {
      if (radio.checked) sex = radio.value;
    });

    const ageInput = document.getElementById("age");
    const weightInput = document.getElementById("cal-weight");
    const weightUnitSelect = document.getElementById("cal-weight-unit");
    const heightCmInput = document.getElementById("cal-height-cm");
    const heightFtInput = document.getElementById("cal-height-ft");
    const heightInInput = document.getElementById("cal-height-in");
    const activitySelect = document.getElementById("activity");

    const age = parseFloat(ageInput.value);
    const weight = parseFloat(weightInput.value);
    const weightUnit = weightUnitSelect.value;
    const heightCm = parseFloat(heightCmInput.value);
    const heightFt = parseFloat(heightFtInput.value);
    const heightIn = parseFloat(heightInInput.value);
    const activityFactor = parseFloat(activitySelect.value);

    if (!age || age <= 0) {
      calorieResultEl.textContent = "Please enter a valid age.";
      calorieMeaningEl.textContent = "";
      return;
    }

    if (!weight || weight <= 0) {
      calorieResultEl.textContent = "Please enter a valid weight.";
      calorieMeaningEl.textContent = "";
      return;
    }

    let heightCmFinal;

    // Prefer cm if given
    if (!isNaN(heightCm) && heightCm > 0) {
      heightCmFinal = heightCm;
    } else if (
      (!isNaN(heightFt) && heightFt > 0) ||
      (!isNaN(heightIn) && heightIn > 0)
    ) {
      const ft = !isNaN(heightFt) ? heightFt : 0;
      const inch = !isNaN(heightIn) ? heightIn : 0;
      const totalInches = ft * 12 + inch;
      if (totalInches <= 0) {
        calorieResultEl.textContent = "Please enter a valid height.";
        calorieMeaningEl.textContent = "";
        return;
      }
      heightCmFinal = totalInches * 2.54; // inches to cm
    } else {
      calorieResultEl.textContent = "Please enter your height (cm or ft/in).";
      calorieMeaningEl.textContent = "";
      return;
    }

    // Convert weight to kg if needed
    let weightKg;
    if (weightUnit === "kg") {
      weightKg = weight;
    } else {
      // pounds to kg
      weightKg = weight * 0.45359237;
    }

    // Mifflin–St Jeor BMR formulas:
    // Male:   BMR = 10*kg + 6.25*cm - 5*age + 5
    // Female: BMR = 10*kg + 6.25*cm - 5*age - 161
    let bmr;
    if (sex === "male") {
      bmr = 10 * weightKg + 6.25 * heightCmFinal - 5 * age + 5;
    } else {
      bmr = 10 * weightKg + 6.25 * heightCmFinal - 5 * age - 161;
    }

    const tdee = bmr * activityFactor;
    const tdeeRounded = Math.round(tdee);

    const mildCut = tdeeRounded - 300;
    const moderateCut = tdeeRounded - 500;
    const mildSurplus = tdeeRounded + 250;

    calorieResultEl.textContent = `Estimated maintenance calories (TDEE): ${tdeeRounded.toLocaleString()} kcal/day.`;

    calorieMeaningEl.textContent =
      `Rough estimates based on this TDEE: ` +
      `for slow fat loss, around ${mildCut.toLocaleString()}–${moderateCut.toLocaleString()} kcal/day; ` +
      `for lean muscle gain, around ${mildSurplus.toLocaleString()} kcal/day. ` +
      `These are general estimates — individual responses can vary.`;
  });
}
