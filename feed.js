const denuncias=[

{

titulo:"Buraco enorme na Avenida Principal",

categoria:"Infraestrutura",

descricao:"O buraco aumenta diariamente e já causou acidentes.",

imagem:"https://picsum.photos/500/300?1",

local:"Centro",

urgente:true,

curtidas:18

},

{

titulo:"Lâmpada queimada",

categoria:"Iluminação",

descricao:"Rua completamente escura durante a noite.",

imagem:"https://picsum.photos/500/300?2",

local:"Bairro São José",

urgente:false,

curtidas:9

},

{

titulo:"Acúmulo de lixo",

categoria:"Limpeza",

descricao:"O lixo está acumulado há mais de uma semana.",

imagem:"https://picsum.photos/500/300?3",

local:"Praça Central",

urgente:true,

curtidas:34

},

{

titulo:"Esgoto aberto",

categoria:"Infraestrutura",

descricao:"Mau cheiro constante e risco para moradores.",

imagem:"https://picsum.photos/500/300?4",

local:"Rua das Flores",

urgente:true,

curtidas:27

}

]

const feed=document.getElementById("feed")

function carregar(lista){

feed.innerHTML=""

lista.forEach((d,i)=>{

feed.innerHTML+=`

<div class="denuncia">

<img src="${d.imagem}">

<div class="conteudo">

<h3>${d.titulo}</h3>

<p>${d.descricao}</p>

<p><strong>Categoria:</strong> ${d.categoria}</p>

<p class="local">📍 ${d.local}</p>

${d.urgente ? '<span class="badge">URGENTE</span>' : ''}

<div class="botoes">

<button onclick="curtir(${i})">

❤️ ${d.curtidas}

</button>

<button onclick="compartilhar()">

Compartilhar

</button>

</div>

</div>

</div>

`

})

}

carregar(denuncias)

function toast(msg){

const t=document.getElementById("toast")

t.innerHTML=msg

t.style.display="block"

setTimeout(()=>{

t.style.display="none"

},2500)

}

function compartilhar(){

navigator.clipboard.writeText("https://ecosdarua.com")

toast("Link copiado!")

}

function curtir(i){

denuncias[i].curtidas++

carregar(denuncias)

toast("Obrigado por apoiar esta denúncia ❤️")

}

document.getElementById("pesquisa").addEventListener("keyup",(e)=>{

const valor=e.target.value.toLowerCase()

const lista=denuncias.filter(d=>

d.titulo.toLowerCase().includes(valor)

)

carregar(lista)

})

document.getElementById("filtro").addEventListener("change",(e)=>{

if(e.target.value=="Todos"){

carregar(denuncias)

return

}

const lista=denuncias.filter(d=>

d.categoria==e.target.value

)

carregar(lista)

})

document.getElementById("fecharModal").onclick=()=>{

document.getElementById("modal").style.display="none"

}