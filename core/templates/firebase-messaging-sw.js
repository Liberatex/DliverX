importScripts("https://www.gstatic.com/firebasejs/8.2.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.2.1/firebase-messaging.js");

firebase.initializeApp({
  apiKey: "AIzaSyBUzw8ilhOCWpsqgMvvyMS7kInJkssf7OY",
  authDomain: "fastparcel-83de4.firebaseapp.com",
  projectId: "fastparcel-83de4",
  storageBucket: "fastparcel-83de4.appspot.com",
  messagingSenderId: "907124443597",
  appId: "1:907124443597:web:720c9bb58ace9aab1e9c84"
});

const messaging = firebase.messaging();