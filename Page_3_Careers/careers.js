// =============================================
// SPICE JUNCTION — CAREERS PAGE SCRIPT
// =============================================

// --- Validation Helper ---
// Clears all error messages and invalid classes before re-validating
function clearErrors() {
  const errorSpans = document.querySelectorAll(".field-error");
  errorSpans.forEach(span => (span.textContent = ""));

  const inputs = document.querySelectorAll("input, select, textarea");
  inputs.forEach(el => el.classList.remove("invalid"));
}

// Sets an inline error on a specific field
function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorSpan = document.getElementById("err-" + fieldId);
  if (field) field.classList.add("invalid");
  if (errorSpan) errorSpan.textContent = message;
}

// --- Email format check using regex ---
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// --- Phone: must be 10 digits ---
function isValidPhone(phone) {
  return /^\d{10}$/.test(phone.trim());
}

// --- Main Validation: returns true if all fields pass ---
function validateForm() {
  clearErrors();
  let isValid = true;

  const name       = document.getElementById("fullName").value.trim();
  const email      = document.getElementById("email").value.trim();
  const phone      = document.getElementById("phone").value.trim();
  const position   = document.getElementById("position").value;
  const experience = document.getElementById("experience").value;
  const reason     = document.getElementById("reason").value.trim();

  if (!name) {
    showFieldError("fullName", "Name is required.");
    isValid = false;
  }

  if (!email) {
    showFieldError("email", "Email is required.");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showFieldError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (!phone) {
    showFieldError("phone", "Phone number is required.");
    isValid = false;
  } else if (!isValidPhone(phone)) {
    showFieldError("phone", "Enter a valid 10-digit phone number.");
    isValid = false;
  }

  if (!position) {
    showFieldError("position", "Please select a position.");
    isValid = false;
  }

  if (experience === "" || experience < 0) {
    showFieldError("experience", "Please enter a valid number of years (0 or more).");
    isValid = false;
  }

  if (!reason) {
    showFieldError("reason", "This field is required.");
    isValid = false;
  } else if (reason.length < 20) {
    showFieldError("reason", "Minimum 20 characters required.");
    isValid = false;
  }

  return isValid;
}

// --- Submit Application to Firestore ---
function submitApplication() {
  // Run client-side validation first
  if (!validateForm()) return;

  const submitBtn   = document.getElementById("submitBtn");
  const successBanner = document.getElementById("successBanner");
  const errorBanner   = document.getElementById("errorBanner");

  // Hide previous banners
  successBanner.style.display = "none";
  errorBanner.style.display   = "none";

  // Disable button while Firestore write is in progress
  submitBtn.disabled    = true;
  submitBtn.textContent = "Submitting...";

  // Collect form values
  const applicationData = {
    name:        document.getElementById("fullName").value.trim(),
    email:       document.getElementById("email").value.trim(),
    phone:       document.getElementById("phone").value.trim(),
    position:    document.getElementById("position").value,
    experience:  parseInt(document.getElementById("experience").value, 10),
    reason:      document.getElementById("reason").value.trim(),
    submittedAt: new Date().toISOString()  // ISO timestamp
  };

  // Write to Firestore "applications" collection
  var db = firebase.firestore();
  db.collection("applications")
    .add(applicationData)
    .then(function () {
      // Success: clear form and show green banner
      document.getElementById("applicationForm").reset();
      clearErrors();
      successBanner.style.display = "block";

      // Scroll to success banner
      successBanner.scrollIntoView({ behavior: "smooth" });
    })
    .catch(function (err) {
      // Failure: show error banner with message
      errorBanner.textContent = "Submission failed: " + err.message + ". Please try again.";
      errorBanner.style.display = "block";
    })
    .finally(function () {
      // Re-enable submit button regardless of outcome
      submitBtn.disabled    = false;
      submitBtn.textContent = "Submit Application";
    });
}
