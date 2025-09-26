/**
 * BMI Calculator Application
 * Calculates Body Mass Index using both Metric and Imperial units
 */

// ========================================
// DOM ELEMENT REFERENCES
// ========================================
// Get references to main container elements
const metricField = document.getElementById("metric-field"); // Container for metric inputs (kg, cm)
const imperialField = document.getElementById("imperial-field"); // Container for imperial inputs (st, lbs, ft, in)
const welcome = document.getElementById("welcome"); // Welcome message element
const instructionMessage = document.getElementById("instruction-message"); // Instructions text
const resultElement = document.getElementById("bmi-result"); // Where BMI number is displayed

// ========================================
// EVENT LISTENERS SETUP
// ========================================
// Listen for changes on radio buttons (Metric/Imperial selection)
document
  .querySelectorAll("input[name='field']") // Get all radio buttons with name="field"
  .forEach((radio) => radio.addEventListener("change", handleUnitSwitch));

// Listen for user typing in input fields
metricField.addEventListener("input", handleMetricInput); // When user types in metric fields
imperialField.addEventListener("input", handleImperialInput); // When user types in imperial fields

// ========================================
// EVENT HANDLER FUNCTIONS
// ========================================

/**
 * Handles switching between Metric and Imperial units
 * Shows/hides appropriate input fields based on user selection
 */
function handleUnitSwitch() {
  // Find which radio button is currently selected
  const checked = document.querySelector("input[name='field']:checked");

  if (checked.id === "metric") {
    // User selected Metric - show metric fields, hide imperial
    metricField.classList.remove("hidden");
    imperialField.classList.add("hidden");
  } else {
    // User selected Imperial - show imperial fields, hide metric
    metricField.classList.add("hidden");
    imperialField.classList.remove("hidden");
  }

  // Clear any existing result when switching units
  displayResult(null);
}

/**
 * Handles user input in metric fields
 * Triggers calculation and UI updates only when both fields have values
 */
function handleMetricInput() {
  calculateMetric(); // Calculate BMI using metric values
  checkAndUpdateUI(); // Only update UI if both fields are filled
}

/**
 * Handles user input in imperial fields
 * Triggers calculation and UI updates only when all fields have values
 */
function handleImperialInput() {
  calculateImperial(); // Calculate BMI using imperial values
  checkAndUpdateUI(); // Only update UI if all fields are filled
} // ========================================
// CALCULATION FUNCTIONS
// ========================================

/**
 * Calculates BMI using metric units (kg, cm)
 * BMI Formula: weight(kg) / height(m)²
 */
function calculateMetric() {
  // Get weight in kilograms from input field
  const weightKg = parseFloat(
    metricField.querySelector("input[name='weight']").value.trim()
  );

  // Get height in centimeters from input field
  const heightCm = parseFloat(
    metricField.querySelector("input[name='height']").value.trim()
  );

  // Only calculate if we have valid positive numbers
  if (weightKg && heightCm && weightKg > 0 && heightCm > 0) {
    const heightM = heightCm / 100; // Convert cm to meters
    const bmi = weightKg / (heightM * heightM); // BMI formula
    displayResult(bmi); // Show the result
  } else {
    displayResult(null); // Show placeholder if invalid input
  }
}

/**
 * Calculates BMI using imperial units (stones, pounds, feet, inches)
 * Converts to metric first, then calculates BMI
 */
function calculateImperial() {
  // Get all weight and height input elements
  const weight = imperialField.querySelectorAll("input[name='weight']"); // [stones input, pounds input]
  const height = imperialField.querySelectorAll("input[name='height']"); // [feet input, inches input]

  // Extract values from input fields (default to 0 if empty)
  const weightSt = parseFloat(weight[0].value.trim() || 0); // Stones
  const weightLbs = parseFloat(weight[1].value.trim() || 0); // Pounds
  const heightFt = parseFloat(height[0].value.trim() || 0); // Feet
  const heightIn = parseFloat(height[1].value.trim() || 0); // Inches

  // ========================================
  // UNIT CONVERSIONS (Imperial → Metric)
  // ========================================
  // Convert weight: stones + pounds → kilograms
  const totalWeightLbs = weightSt * 14 + weightLbs; // 1 stone = 14 pounds
  const weightKg = totalWeightLbs * 0.453592; // 1 pound = 0.453592 kg

  // Convert height: feet + inches → centimeters
  const totalHeightInches = heightFt * 12 + heightIn; // 1 foot = 12 inches
  const heightCm = totalHeightInches * 2.54; // 1 inch = 2.54 cm

  // Only calculate if we have valid measurements
  if (weightKg > 0 && heightCm > 0) {
    const heightM = heightCm / 100; // Convert cm to meters
    const bmi = weightKg / (heightM * heightM); // BMI formula
    displayResult(bmi); // Show the result
  } else {
    displayResult(null); // Show placeholder if invalid input
  }
}

// ========================================
// UI UPDATE FUNCTIONS
// ========================================

/**
 * Displays the BMI result on screen
 * @param {number|null} bmi - The calculated BMI value, or null for placeholder
 */
function displayResult(bmi) {
  if (bmi && bmi > 0) {
    // Show BMI rounded to 1 decimal place
    resultElement.textContent = bmi.toFixed(1);

    // Show result sections and hide welcome message
    welcome.nextElementSibling.classList.remove("hidden");
    instructionMessage.nextElementSibling.classList.remove("hidden");
  } else {
    // Show placeholder when no valid result
    resultElement.textContent = "--";
  }
}

/**
 * Checks if user has filled required fields and updates UI accordingly
 * Only hides welcome/instruction when user has entered both weight and height
 */
function checkAndUpdateUI() {
  const checked = document.querySelector("input[name='field']:checked");
  let shouldUpdateUI = false;

  if (checked.id === "metric") {
    // Check if both metric fields have valid positive values
    const weight = metricField
      .querySelector("input[name='weight']")
      .value.trim();
    const height = metricField
      .querySelector("input[name='height']")
      .value.trim();
    shouldUpdateUI = weight !== "" && height !== "" && parseFloat(weight) > 0 && parseFloat(height) > 0;
  } else {
    // Check if all imperial fields have values (at least one field from each pair)
    const weightInputs = imperialField.querySelectorAll("input[name='weight']");
    const heightInputs = imperialField.querySelectorAll("input[name='height']");

    const hasWeight =
      weightInputs[0].value.trim() !== "" ||
      weightInputs[1].value.trim() !== "";
    const hasHeight =
      heightInputs[0].value.trim() !== "" ||
      heightInputs[1].value.trim() !== "";
    shouldUpdateUI = hasWeight && hasHeight;
  }

  // Only update UI (hide welcome/instruction) if user has filled required fields
  if (shouldUpdateUI) {
    updateUIState();
  }
}

/**
 * Updates UI state when user starts entering data
 * Hides welcome message and shows result area
 */
function updateUIState() {
  welcome.classList.add("hidden"); // Hide welcome message
  instructionMessage.classList.add("hidden"); // Hide instruction message
}
