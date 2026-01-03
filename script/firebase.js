// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_78RrcDubJKPPKOJgCGA4smi6lqKnXqI",
  authDomain: "bloom-be047.firebaseapp.com",
  projectId: "bloom-be047",
  storageBucket: "bloom-be047.firebasestorage.app",
  messagingSenderId: "235186947952",
  appId: "1:235186947952:web:cf130bcba48b41801231b5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();



