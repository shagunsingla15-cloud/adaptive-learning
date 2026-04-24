// firebase.js — Optional Firebase integration
// The app works fully with mock data out of the box.
// To connect a real Firebase backend, fill in your config below.

// import { initializeApp } from 'firebase/app'
// import { getAuth } from 'firebase/auth'
// import { getFirestore } from 'firebase/firestore'

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_PROJECT.appspot.com",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID"
// }

// const app = initializeApp(firebaseConfig)
// export const auth = getAuth(app)
// export const db = getFirestore(app)

// ─── Mock Auth (used by default) ─────────────────────────────────────────────
// All auth is handled in src/hooks/useApp.jsx using the STUDENTS/TEACHERS arrays
// in src/data/mockData.js. No Firebase setup needed to run the app.

export const isMockMode = true
