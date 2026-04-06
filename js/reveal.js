function reveal(){

let elements = document.querySelectorAll(".reveal")

for(let i=0;i<elements.length;i++){

let windowHeight = window.innerHeight

let elementTop = elements[i].getBoundingClientRect().top

let visiblePoint = 120


if(elementTop < windowHeight - visiblePoint){

elements[i].classList.add("active")

}

else{

elements[i].classList.remove("active")

}

}

}

window.addEventListener("scroll", reveal)