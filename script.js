/**
 * Interest Rate Calculator
 * Calculates simple interest, compound interest, and total amounts
 */

/**
 * Calculate simple interest
 * @param {number} principal - The principal amount
 * @param {number} rate - The annual interest rate (as a percentage)
 * @param {number} time - The time period in years
 * @returns {number} The simple interest amount
 */
function calculateSimpleInterest(principal, rate, time) {
  // Ensure all inputs are numbers
  principal = Number(principal);
  rate = Number(rate);
  time = Number(time);

  // Validate inputs
  if (isNaN(principal) || isNaN(rate) || isNaN(time)) {
    throw new TypeError("All inputs must be valid numbers");
  }

  if (principal < 0 || rate < 0 || time < 0) {
    throw new Error("Principal, rate, and time must be non-negative numbers");
  }

  // Simple Interest Formula: SI = (P × R × T) / 100
  const simpleInterest = (principal * rate * time) / 100;
  return simpleInterest;
}

/**
 * Calculate compound interest
 * @param {number} principal - The principal amount
 * @param {number} rate - The annual interest rate (as a percentage)
 * @param {number} time - The time period in years
 * @param {number} frequency - The compound frequency (1=annually, 2=semi-annually, 4=quarterly, 12=monthly, 365=daily)
 * @returns {number} The compound interest amount
 */
function calculateCompoundInterest(principal, rate, time, frequency) {
  // Ensure all inputs are numbers
  principal = Number(principal);
  rate = Number(rate);
  time = Number(time);
  frequency = Number(frequency);

  // Validate inputs
  if (isNaN(principal) || isNaN(rate) || isNaN(time) || isNaN(frequency)) {
    throw new TypeError("All inputs must be valid numbers");
  }

  if (principal < 0 || rate < 0 || time < 0 || frequency <= 0) {
    throw new Error(
      "Principal, rate, and time must be non-negative numbers, and frequency must be positive",
    );
  }

  // Compound Interest Formula: A = P(1 + r/100n)^(nt)
  // Where: P = principal, r = rate, n = frequency, t = time
  const amount =
    principal * Math.pow(1 + rate / (100 * frequency), frequency * time);
  const compoundInterest = amount - principal;

  return compoundInterest;
}

/**
 * Calculate total amount with compound interest
 * @param {number} principal - The principal amount
 * @param {number} rate - The annual interest rate (as a percentage)
 * @param {number} time - The time period in years
 * @param {number} frequency - The compound frequency
 * @returns {number} The total amount (principal + compound interest)
 */
function calculateTotalAmount(principal, rate, time, frequency) {
  principal = Number(principal);
  rate = Number(rate);
  time = Number(time);
  frequency = Number(frequency);

  if (isNaN(principal) || isNaN(rate) || isNaN(time) || isNaN(frequency)) {
    throw new TypeError("All inputs must be valid numbers");
  }

  const amount =
    principal * Math.pow(1 + rate / (100 * frequency), frequency * time);
  return amount;
}

/**
 * Format currency for display
 * @param {number} value - The value to format
 * @returns {string} The formatted currency string
 */
function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Main calculation function that handles all calculations
 * @param {number} principal - The principal amount
 * @param {number} rate - The annual interest rate (as a percentage)
 * @param {number} time - The time period in years
 * @param {number} frequency - The compound frequency
 * @returns {object} An object containing all calculation results
 */
function calculate(principal, rate, time, frequency) {
  try {
    const simpleInterest = calculateSimpleInterest(principal, rate, time);
    const compoundInterest = calculateCompoundInterest(
      principal,
      rate,
      time,
      frequency,
    );
    const totalAmount = calculateTotalAmount(principal, rate, time, frequency);
    const interestEarned = totalAmount - Number(principal);

    return {
      simpleInterest: parseFloat(simpleInterest.toFixed(2)),
      compoundInterest: parseFloat(compoundInterest.toFixed(2)),
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      interestEarned: parseFloat(interestEarned.toFixed(2)),
    };
  } catch (error) {
    throw error;
  }
}

// DOM manipulation and event listeners
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    const calculateBtn = document.getElementById("calculateBtn");
    const principalInput = document.getElementById("principal");
    const rateInput = document.getElementById("rate");
    const timeInput = document.getElementById("time");
    const frequencySelect = document.getElementById("compoundFrequency");
    const resultsDiv = document.getElementById("results");

    if (calculateBtn) {
      calculateBtn.addEventListener("click", function () {
        try {
          const principal = principalInput.value;
          const rate = rateInput.value;
          const time = timeInput.value;
          const frequency = frequencySelect.value;

          const results = calculate(principal, rate, time, frequency);

          document.getElementById("simpleInterestResult").textContent =
            formatCurrency(results.simpleInterest);
          document.getElementById("compoundInterestResult").textContent =
            formatCurrency(results.compoundInterest);
          document.getElementById("totalAmountResult").textContent =
            formatCurrency(results.totalAmount);
          document.getElementById("interestEarnedResult").textContent =
            formatCurrency(results.interestEarned);

          resultsDiv.classList.remove("hidden");
        } catch (error) {
          alert("Error: " + error.message);
          resultsDiv.classList.add("hidden");
        }
      });
    }
  });
}

// Export for testing (Node.js/Jasmine)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calculate,
    calculateSimpleInterest,
    calculateCompoundInterest,
    calculateTotalAmount,
    formatCurrency,
  };
}
