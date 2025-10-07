const contenedor = document.querySelector(".cont1_1");
const fruitbox = document.querySelector("#fruitbox");
const frutas = document.querySelector("#frutas");

let clickeado = false;

window.addEventListener("scroll", () => {
    let scrolly = window.scrollY;
    console.log(scrolly);

    fruitbox.style.top = scrolly * -2 + "px";
    //frutas.style.top = scrolly * -2 + "px"; //La operacion hace que se mueva al hacer scroll
    //contenedor.style.background = "bisque";
});