var nombreUsuario = prompt("por favor, introduzca su nombre:");
if (nombreUsuario && nombreUsuario.trim() !== "") {
    mensajeBienvenida = "Bienvenido/a a nuestro formulario, " + nombreUsuario.trim();
} else {
    mensajeBienvenida = "Bienvenido/a a nuestro formulario";
}
document.write(mensajeBienvenida)
