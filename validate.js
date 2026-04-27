// Auto fill + delayed auto submit
window.onload = function(){

let name = localStorage.getItem("name");
let email = localStorage.getItem("email");
let mobile = localStorage.getItem("mobile");
let dept = localStorage.getItem("dept");
let feedback = localStorage.getItem("feedback");
let savedGender = localStorage.getItem("gender");

// Prevent infinite loop
if(name && !sessionStorage.getItem("submitted")){

// Fill inputs
document.getElementById("name").value = name;
document.getElementById("email").value = email;
document.getElementById("mobile").value = mobile;
document.getElementById("dept").value = dept;
document.getElementById("feedback").value = feedback;

// Set gender
if(savedGender){
    let genderRadio = document.querySelector("input[value='" + savedGender + "']");
    if(genderRadio){
        genderRadio.checked = true;
    }
}

// Show output
document.getElementById("output").innerHTML =
"Name: " + name + "<br>" +
"Email: " + email + "<br>" +
"Mobile: " + mobile + "<br>" +
"Department: " + dept + "<br>" +
"Feedback: " + feedback;

// Mark as submitted
sessionStorage.setItem("submitted", "true");

// 🔥 Delay (3 sec) + auto submit with alert working
setTimeout(function(){
    document.querySelector("input[type='submit']").click();
}, 3000);

}
}


function validateForm(){

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let mobile = document.getElementById("mobile").value.trim();
let dept = document.getElementById("dept").value;
let feedback = document.getElementById("feedback").value.trim();

let gender = document.querySelector('input[name="gender"]:checked');

// Validation
if(name === ""){
alert("Enter name");
return false;
}

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
if(!email.match(emailPattern)){
alert("Invalid email");
return false;
}

if(!/^[0-9]{10}$/.test(mobile)){
alert("Invalid mobile number");
return false;
}

if(!gender){
alert("Select gender");
return false;
}

if(dept === ""){
alert("Select department");
return false;
}

if(feedback.split(" ").length < 10){
alert("Write at least 10 words");
return false;
}

// Save all data (INCLUDING GENDER)
localStorage.setItem("name", name);
localStorage.setItem("email", email);
localStorage.setItem("mobile", mobile);
localStorage.setItem("dept", dept);
localStorage.setItem("feedback", feedback);
localStorage.setItem("gender", gender.value);

// Show output
document.getElementById("output").innerHTML =
"Name: " + name + "<br>" +
"Email: " + email + "<br>" +
"Mobile: " + mobile + "<br>" +
"Department: " + dept + "<br>" +
"Feedback: " + feedback;

alert("Form submitted successfully ✅");

return true;
}