// Copy Contract Address

function copyCA() {

const ca = "q8gxXxDi4NK6W4NAJkNjwn52DBUgFkK9MazVDMHpump";

navigator.clipboard.writeText(ca);

alert("Contract Address Copied!");

}


// Fade-in Animation

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach((el)=>{

el.classList.add("hidden");

observer.observe(el);

});


// Hero Animation

window.addEventListener("load",()=>{

document.querySelector(".overlay").classList.add("loaded");

});
