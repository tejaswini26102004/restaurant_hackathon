// =============================================
// SPICE JUNCTION — ADMIN PANEL SCRIPT
//
// TEST CREDENTIALS (pre-created in Firebase):
//   Email:    admin@spicejunction.in
//   Password: Admin@1234
// =============================================

var auth = firebase.auth();
var db   = firebase.firestore();

// --- DOM References ---
var loginView      = document.getElementById("loginView");
var dashboardView  = document.getElementById("dashboardView");
var loginError     = document.getElementById("loginError");
var loadingState   = document.getElementById("loadingState");
var emptyState     = document.getElementById("emptyState");
var applicationsTable = document.getElementById("applicationsTable");
var tableBody      = document.getElementById("tableBody");

// --- Auth State Listener ---
// On page load, check if admin is already logged in (session persistence)
auth.onAuthStateChanged(function (user) {
  if (user) {
    // User is logged in: show dashboard, hide login
    showDashboard();
    fetchApplications();
  } else {
    // Not logged in: show login form
    showLogin();
  }
});

// --- Show / Hide Views ---
function showDashboard() {
  loginView.style.display     = "none";
  dashboardView.style.display = "block";
}

function showLogin() {
  dashboardView.style.display = "none";
  loginView.style.display     = "block";
  loginError.textContent      = "";
}

// --- Login Button Click ---
document.getElementById("btnLogin").addEventListener("click", function () {
  var email    = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;

  loginError.textContent = "";

  // Basic empty-field check
  if (!email || !password) {
    loginError.textContent = "Please enter both email and password.";
    return;
  }

  // Firebase Email/Password sign-in
  auth.signInWithEmailAndPassword(email, password)
    .then(function () {
      // onAuthStateChanged will handle showing dashboard
      document.getElementById("loginEmail").value    = "";
      document.getElementById("loginPassword").value = "";
    })
    .catch(function () {
      // Show DOM error — no alert() used
      loginError.textContent = "Invalid email or password. Please try again.";
    });
});

// --- Logout Button Click ---
document.getElementById("btnLogout").addEventListener("click", function () {
  auth.signOut(); // onAuthStateChanged will handle showing login
});

// --- Fetch Applications from Firestore ---
// Sorts by submittedAt descending (newest first)
function fetchApplications() {
  // Reset states
  tableBody.innerHTML           = "";
  loadingState.style.display    = "block";
  emptyState.style.display      = "none";
  applicationsTable.style.display = "none";

  db.collection("applications")
    .orderBy("submittedAt", "desc")   // newest applications first
    .get()
    .then(function (querySnapshot) {
      loadingState.style.display = "none";

      if (querySnapshot.empty) {
        // No documents yet: show empty state message
        emptyState.style.display = "block";
        return;
      }

      // Build table rows
      var rowsHTML = "";
      var counter  = 1;

      querySnapshot.forEach(function (doc) {
        var d = doc.data();

        // Format the submittedAt timestamp for readability
        var submittedDate = "N/A";
        if (d.submittedAt) {
          var dateObj = new Date(d.submittedAt);
          submittedDate = dateObj.toLocaleString("en-IN", {
            day: "2-digit", month: "short", year: "numeric",
            hour: "2-digit", minute: "2-digit"
          });
        }

        rowsHTML +=
          "<tr>" +
            "<td>" + counter + "</td>" +
            "<td>" + (d.name       || "N/A") + "</td>" +
            "<td>" + (d.email      || "N/A") + "</td>" +
            "<td>" + (d.phone      || "N/A") + "</td>" +
            "<td>" + (d.position   || "N/A") + "</td>" +
            "<td>" + (d.experience !== undefined ? d.experience + " yr(s)" : "N/A") + "</td>" +
            "<td>" + (d.reason     || "N/A") + "</td>" +
            "<td>" + submittedDate + "</td>" +
          "</tr>";

        counter++;
      });

      tableBody.innerHTML = rowsHTML;
      applicationsTable.style.display = "table";
    })
    .catch(function (err) {
      // Show error in loading state area instead of alert
      loadingState.style.display = "block";
      loadingState.textContent   = "Error loading applications: " + err.message;
    });
}
