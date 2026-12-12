// Konfigurasi Firebase (Project settings → General → Your apps → Web app → firebaseConfig).
// Nilai ini BUKAN rahasia — keamanan data dijaga oleh firestore.rules.
export const FIREBASE_CONFIG = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT_ID.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_PROJECT_ID.appspot.com",
  messagingSenderId: "ISI_SENDER_ID",
  appId: "ISI_APP_ID",
};

// Super Admin utama (harus sama dengan yang ada di firestore.rules).
export const SUPER_EMAIL = "amandanurmalewang@gmail.com";
