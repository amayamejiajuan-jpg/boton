const btnBoton = document.getElementById("boton")

let activado = false

function cambiarBoton() {
btnBoton.textContent = ("Activado!")

activado = !activado

if (activado == true) {
    btnBoton.textContent = "activado"
} else {
    btnBoton.textContent = "hola"
}

}

btnBoton.addEventListener ("click", cambiarBoton)
