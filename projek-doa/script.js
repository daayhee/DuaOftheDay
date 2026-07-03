// 🔹 Firebase Setup
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDocs, collection } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// 🔹 Firebase Config (copy dari Firebase Console)
const firebaseConfig = {
  apiKey: "PASTE_API_KEY_AWAK_DI_SINI",
  authDomain: "PASTE_AUTH_DOMAIN_AWAK_DI_SINI",
  projectId: "PASTE_PROJECT_ID_AWAK_DI_SINI",
  storageBucket: "PASTE_STORAGE_BUCKET_AWAK_DI_SINI",
  messagingSenderId: "PASTE_SENDER_ID_AWAK_DI_SINI",
  appId: "PASTE_APP_ID_AWAK_DI_SINI"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// 🔹 Register
window.registerUser = function(){
  const email = document.getElementById("regEmail").value;
  const pass = document.getElementById("regPass").value;
  createUserWithEmailAndPassword(auth, email, pass)
    .then(() => document.getElementById("status").innerText = "Register berjaya!")
    .catch(err => document.getElementById("status").innerText = err.message);
}

// 🔹 Login
window.loginUser = function(){
  const email = document.getElementById("logEmail").value;
  const pass = document.getElementById("logPass").value;
  signInWithEmailAndPassword(auth, email, pass)
    .then(() => {
      document.getElementById("status").innerText = "Login berjaya!";
      window.location.href = "doa.html";
    })
    .catch(err => document.getElementById("status").innerText = err.message);
}

// 🔹 Doa List Ikut Emosi
const doaList = {
  marah: ["اللّهُمَّ اهْدِ قَلْبِي", "Ya Allah, tenangkanlah hatiku."],
  sedih: ["اللّهُمَّ اجْبُرْ كَسْرِي", "Ya Allah, sembuhkanlah kesedihanku."],
  happy: ["الْحَمْدُ لِلَّهِ عَلَى كُلِّ نِعْمَةٍ", "Segala puji bagi Allah atas segala nikmat."],
  risau: ["حَسْبِيَ اللَّهُ وَنِعْمَ الْوَكِيلُ", "Cukuplah Allah sebagai pelindungku."],
  tenang: ["اللّهُمَّ أَنْتَ السَّلَامُ", "Ya Allah, Engkaulah sumber ketenangan dan kedamaian."],
  syukur: ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "Segala puji bagi Allah, Tuhan seluruh alam."],
  teruja: ["رَبِّ زِدْنِي عِلْمًا وَحِمَاسًا", "Wahai Tuhanku, tambahkanlah ilmuku dan semangatku."]
};

// 🔹 Simpan Emosi + Doa
window.saveEmotion = async function(emotion){
  const doa = doaList[emotion];
  document.getElementById("result").innerHTML = `<p>${doa[0]}</p><p>${doa[1]}</p>`;
  const user = auth.currentUser;
  if(user){
    await setDoc(doc(db, "history", user.uid+"_"+Date.now()), {
      emotion: emotion,
      doaArab: doa[0],
      doaMaksud: doa[1],
      date: new Date().toISOString()
    });
  }
}

// 🔹 Doa of the Day (Random)
window.onload = async function(){
  if(document.getElementById("doaofday")){
    const keys = Object.keys(doaList);
    const randomKey = keys[Math.floor(Math.random()*keys.length)];
    const doa = doaList[randomKey];
    document.getElementById("doaofday").innerHTML = `<p>${doa[0]}</p><p>${doa[1]}</p>`;
  }

  if(document.getElementById("historyList")){
    const querySnapshot = await getDocs(collection(db, "history"));
    querySnapshot.forEach(docSnap => {
      const data = docSnap.data();
      const li = document.createElement("li");
      li.textContent = `${data.date} - ${data.emotion} → ${data.doaMaksud}`;
      document.getElementById("historyList").appendChild(li);
    });
  }
}
