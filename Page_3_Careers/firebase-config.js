// =============================================
// SPICE JUNCTION — SHARED FIREBASE CONFIG
// Used by both careers.html and admin.html
// =============================================

// Firebase project: spice-junction-b3720
var firebaseConfig = {
  apiKey:            "AIzaSyAYkFki-imXxwwzSqrr9bPwaZUKRY4GZQk",
  authDomain:        "spice-junction-b3720.firebaseapp.com",
  projectId:         "spice-junction-b3720",
  storageBucket:     "spice-junction-b3720.firebasestorage.app",
  messagingSenderId: "156144728061",
  appId:             "1:156144728061:web:8aaf711de9d13755030b94"
};

// Initialize Firebase app (only once)
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
