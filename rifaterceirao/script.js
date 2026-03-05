const numeros = document.getElementById("numeros")
const texto = document.getElementById("numeroSelecionado")
const botao = document.getElementById("comprarBtn")

for(let i=1;i<=1000;i++){

let div = document.createElement("div")

div.className="numero"

div.innerText=i

div.onclick=()=>{

texto.innerText="Número escolhido: "+i

let msg=`Olá, quero comprar o número ${i} da rifa do terceirão.`

botao.href=`https://wa.me/5582999127162?text=${encodeURIComponent(msg)}`

}

numeros.appendChild(div)

} 