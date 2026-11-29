// Weekly Workout Plan – settings
// 1) Paste your Firebase web app config below (Firebase console > Project settings > Your apps).
// 2) Set ADMIN email to the email you sign in with on the #admin link.
// Leave the placeholders as they are to run in "this phone only" mode (localStorage).
window.APP_CONFIG = {
  title: "Workout Plan",
  adminEmail: "shalvink42@gmail.com",
  // Monday the programme starts (Day 1). The plan rotates every Monday from here.
  anchorDate: "2026-11-30",
  // Programme length in weeks before it starts again from Day 1 (13 weeks ≈ 90 days).
  cycleWeeks: 13,
  firebase: {
    apiKey: "AIzaSyDkTH8-R0p9AJnOfGZ5SN_BmZWIAAxoIwI",
    authDomain: "workout-plan-532c5.firebaseapp.com",
    projectId: "workout-plan-532c5",
    storageBucket: "workout-plan-532c5.firebasestorage.app",
    messagingSenderId: "673095884817",
    appId: "1:673095884817:web:ca98e6505a749a4779d1b0"
  }
};
