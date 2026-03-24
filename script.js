

let cuenta = 0;
let pantalla = document.getElementById("visor");
let btnMas = document.getElementById("mas");
let btnMenos = document.getElementById("menos");


btnMas.onclick = function() {
    cuenta = cuenta + 1;
    pantalla.innerHTML = cuenta;
    revisarMeta();
};



btnMenos.onclick = function() {
    cuenta = cuenta - 1;
    pantalla.innerHTML = cuenta;
    revisarMeta();
}; 

function revisarMeta() {
    if (cuenta >= 10) {

        pantalla.classList.add("meta-alcanzada");
    } else {

        pantalla.classList.remove("meta-alcanzada");
    }
}