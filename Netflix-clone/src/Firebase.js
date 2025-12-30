import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, setDoc, doc } from "firebase/firestore";
import {toast} from "react-toastify"
const firebaseConfig = {
  apiKey: "AIzaSyB0HKN_2z4YPDsln12VUbZInUGVx-CLKQg",
  authDomain: "netflix-clone-d2765.firebaseapp.com",
  projectId: "netflix-clone-d2765",
  storageBucket: "netflix-clone-d2765.appspot.com",
  messagingSenderId: "300202155949",
  appId: "1:300202155949:web:370aec8a239c3d852e4b24"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await setDoc(doc(db, "users", user.uid), {

      name,
      email,
      password,
    });
    console.log("User added to Firestore:", user.uid);
  } catch (error) {
    console.log(error);
    toast.error(error.code);
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code);
  }
};

const logout = () => {
  signOut(auth);
};

export { auth, db, signup, login, logout };
``
