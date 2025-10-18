// Funcion pricipal - desafio


// function pintar(){
// ele.style.backgroundColor = 'yellow'
// }
// const ele = document.getElementById("ele1")
// ele.addEventListener("click", pintar);




// Funcion para recibir el elemento

//  function pintar(elemento){
//   elemento.style.backgroundColor = 'yellow';
//  }
//  const ele = document.getElementById("ele1");
//  ele.addEventListener("click", function() {
//      pintar(ele);
// });




// Recibe el color como argumento

 function pintar(elemento, color = 'green') {
  elemento.style.backgroundColor = color;
 }

 const hello = document.getElementById("ele1");

// color por defecto (verde)
 pintar(hello);

//  cambia a amarillo
 hello.addEventListener("click", function() {
    pintar(hello, 'yellow');
 });


