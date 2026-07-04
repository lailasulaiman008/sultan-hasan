// Smooth Fade Animation

const elements = document.querySelectorAll(
".card,.skill-card,.achievement,.certificate,.timeline-item,.contact-grid div"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

elements.forEach((el)=>{

el.classList.add("fade");

observer.observe(el);

});

// Navbar Shadow

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 5px 20px rgba(0,0,0,.5)";

}

else{

header.style.boxShadow="none";

}

});