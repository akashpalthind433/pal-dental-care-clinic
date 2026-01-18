import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";


const firebaseConfig = {
apiKey: "AIzaSyAFaa21V3KNoApcNkv7Kr4CAOPifaZWG8U",
authDomain: "pal-dental-care-appointments.firebaseapp.com",
databaseURL: "https://pal-dental-care-appointments-default-rtdb.asia-southeast1.firebasedatabase.app",
projectId: "pal-dental-care-appointments",
storageBucket: "pal-dental-care-appointments.firebasestorage.app",
messagingSenderId: "899760073050",
appId: "1:899760073050:web:501cf43f1f15eff8346b63",
measurementId: "G-EP9RWKLM4K"
};


const app = initializeApp(firebaseConfig);
const database = getDatabase(app);


window.bookAppointment = function () {
push(ref(database, 'appointments'), {
name: name.value,
phone: phone.value,
date: date.value,
problem: problem.value
});
alert('Appointment booked successfully');
}
