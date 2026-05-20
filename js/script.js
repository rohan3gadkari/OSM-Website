function login(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

if(username === "admin" && password === "1234"){

window.location.href = "dashboard.html";

}else{

document.getElementById("message").innerHTML = "Invalid Login";

}

}

function logout(){

window.location.href = "login.html";

}

const pdfUpload = document.getElementById("pdfUpload");

if(pdfUpload){

pdfUpload.addEventListener("change", function(){

const file = this.files[0];

if(file){

const fileURL = URL.createObjectURL(file);

document.getElementById("pdfViewer").src = fileURL;

}

});

}

function calculateMarks(){

let m1 = Number(document.getElementById("m1").value) || 0;
let m2 = Number(document.getElementById("m2").value) || 0;
let m3 = Number(document.getElementById("m3").value) || 0;

let total = m1 + m2 + m3;

document.getElementById("total").innerHTML = "Total Marks = " + total;

}