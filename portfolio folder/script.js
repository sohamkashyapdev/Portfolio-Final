const hamburger=document.getElementById("hamburger");
const navMenu=document.getElementById("navMenu");

if(hamburger&&navMenu){
hamburger.addEventListener("click",()=>{
navMenu.classList.toggle("show");
});
}

const reveals=document.querySelectorAll(".reveal");

function revealOnScroll(){
reveals.forEach(section=>{
const top=section.getBoundingClientRect().top;
const windowHeight=window.innerHeight;
if(top<windowHeight-120){
section.classList.add("active");
}
});
}

window.addEventListener("scroll",revealOnScroll);
revealOnScroll();

const form=document.getElementById("contactForm");

if(form){
form.addEventListener("submit",function(e){
e.preventDefault();

let valid=true;

const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const message=document.getElementById("message").value.trim();

document.getElementById("nameError").textContent="";
document.getElementById("emailError").textContent="";
document.getElementById("messageError").textContent="";
document.getElementById("successMsg").textContent="";

if(name===""){
document.getElementById("nameError").textContent="Name is required";
valid=false;
}

if(email===""){
document.getElementById("emailError").textContent="Email is required";
valid=false;
}
else if(!/^\S+@\S+\.\S+$/.test(email)){
document.getElementById("emailError").textContent="Invalid email format";
valid=false;
}

if(message===""){
document.getElementById("messageError").textContent="Message is required";
valid=false;
}

if(!valid)return;

document.getElementById("successMsg").textContent="Message submitted successfully!";
form.reset();
});
}
