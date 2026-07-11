const textarea=document.getElementById("descricao");
const contador=document.getElementById("contador");

textarea.addEventListener("input",()=>{

contador.innerHTML=`${textarea.value.length} / 350`;

});

const imagem=document.getElementById("imagem");

imagem.addEventListener("change",(e)=>{

const arquivo=e.target.files[0];

if(!arquivo) return;

const leitor=new FileReader();

leitor.onload=function(){

const img=document.getElementById("preview");

img.src=leitor.result;

img.style.display="block";

}

leitor.readAsDataURL(arquivo);

});

document.getElementById("form").addEventListener("submit",(e)=>{

e.preventDefault();

const denuncias=JSON.parse(localStorage.getItem("denuncias"))||[];

const nova={

titulo:titulo.value,

categoria:categoria.value,

descricao:descricao.value,

local:local.value,

urgente:urgente.checked,

imagem:preview.src || "https://picsum.photos/500/300",

curtidas:0

}

denuncias.unshift(nova);

localStorage.setItem("denuncias",JSON.stringify(denuncias));

document.getElementById("sucesso").style.display="flex";

});