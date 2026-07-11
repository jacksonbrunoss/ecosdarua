window.addEventListener("scroll",()=>{

const nav=document.querySelector(".navbar");

if(window.scrollY>50){

nav.style.background="#fff";
nav.style.boxShadow="0 10px 25px rgba(0,0,0,.1)";

}else{

nav.style.background="white";

}

});