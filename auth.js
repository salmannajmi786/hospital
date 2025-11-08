import { auth } from "./firebase.js";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";


const registerForm = document.getElementById("registerForm");
if(registerForm){
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("emailInput").value;
    const password = document.getElementById("passwordInput").value;

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registration Successful!");
      window.location.href = "login.html";
    } catch(err) {
      alert("error" + err.message);
    }
  });
}


const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
      window.location.href = "booking.html";
    } catch(err){
      alert("error" + err.message);
    }
  });
}


export async function logout(){
  try{
    await signOut(auth);
    window.location.href = "login.html";
  } catch(err){
    alert("error" + err.message);
  }
}
