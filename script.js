/*==========================
MOBILE MENU
==========================*/

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {

    if(navMenu.style.display === "flex"){

        navMenu.style.display = "none";

    }else{

        navMenu.style.display = "flex";
        navMenu.style.flexDirection = "column";
        navMenu.style.position = "absolute";
        navMenu.style.top = "80px";
        navMenu.style.right = "5%";
        navMenu.style.background = "#161616";
        navMenu.style.padding = "20px";
        navMenu.style.borderRadius = "15px";
        navMenu.style.gap = "20px";

    }

});

/*==========================
SMOOTH CLOSE MENU
==========================*/

document.querySelectorAll(".nav-menu a").forEach(link=>{

link.addEventListener("click",()=>{

if(window.innerWidth<992){

navMenu.style.display="none";

}

});

});

/*==========================
SCROLL ANIMATION
==========================*/

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(sec=>{

sec.classList.add("hidden");

observer.observe(sec);

});

/*==========================
ACTIVE NAV LINK
==========================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;
const height=section.clientHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/*==========================
TYPEWRITER
==========================*/

const words=[
"Frontend Developer",
"Web Designer",
"UI Designer",
"Responsive Web Developer"
];

let wordIndex=0;
let charIndex=0;
let typing=true;

const heading=document.querySelector(".hero-content h4");

function typeEffect(){

if(!heading) return;

const currentWord=words[wordIndex];

if(typing){

heading.textContent=currentWord.substring(0,charIndex++);

if(charIndex>currentWord.length){

typing=false;

setTimeout(typeEffect,1500);

return;

}

}else{

heading.textContent=currentWord.substring(0,charIndex--);

if(charIndex<0){

typing=true;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}

setTimeout(typeEffect,120);

}

typeEffect();

/*==========================
BACK TO TOP
==========================*/

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});