const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const rotateY = (x / rect.width - 0.5) * 30;
const rotateX = (0.5 - y / rect.height) * 30;

card.style.transform =
`rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"rotateY(0deg) rotateX(0deg)";

});

});


/* Smooth Scroll Only For Internal Links */

document.querySelectorAll('a').forEach(link=>{

link.addEventListener('click',function(e){

const href = this.getAttribute('href');

if(href && href.startsWith('#')){

e.preventDefault();

const target = document.querySelector(href);

if(target){

window.scrollTo({
top: target.offsetTop - 80,
behavior: 'smooth'
});

}

}

});

});


/* Hire Me Popup */

const hireBtn = document.getElementById("hireBtn");
const popup = document.getElementById("hirePopup");

if(hireBtn && popup){

hireBtn.addEventListener("click", () => {

popup.classList.add("show");

});

}


/* Close Popup */

function closePopup(){

if(popup){

popup.classList.remove("show");

}

}


/* Close Popup When Clicking Outside */

window.addEventListener("click",(e)=>{

if(e.target === popup){

popup.classList.remove("show");

}

});














/* Typing Animation */

const texts = [
"Full Stack Developer",
"Software Engineer",
"AI/ML Enthusiast",
"Problem Solver",
"Quick Learner"
];

let i = 0;

setInterval(() => {

const typingElement = document.getElementById("typing");

if(typingElement){

typingElement.innerHTML = texts[i];

i = (i + 1) % texts.length;

}

}, 2000);




























































































const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {

window.scrollTo({
top:0,
behavior:"smooth"
});

});


















































function toggleEducation(){

const details =
document.getElementById("eduDetails");

const arrow =
document.querySelector(".arrow");

details.classList.toggle("show");

if(details.classList.contains("show")){

arrow.innerHTML = "▲";

}else{

arrow.innerHTML = "▼";

}

}





























function toggleLocation(){

const details =
document.getElementById("locationDetails");

const arrow =
document.getElementById("locationArrow");

details.classList.toggle("show");

if(details.classList.contains("show")){

arrow.style.transform = "rotate(180deg)";

}else{

arrow.style.transform = "rotate(0deg)";

}

}




























function closeLocation(){

document
.getElementById("locationDetails")
.classList.remove("show");

document
.getElementById("locationArrow")
.style.transform="rotate(0deg)";

}







