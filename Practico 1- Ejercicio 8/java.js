let UsuarioRegistados=[];

let botonIngresar = document.getElementById("boton1");
botonIngresar.addEventListener("click", function(event) {
    event.preventDefault();

    let username = document.getElementById("usuarioingresado").value.trim();
    let password = document.getElementById("contraseñaingresada").value.trim();

    let encontrado = false;

    UsuarioRegistados.forEach(e => {
        if (e.usuario === username && e.contraseña === password) {
            encontrado = true;
        }
    });

    if (encontrado) {
        alert("Bienvenido " + username);
        window.location.href = "Agenda/Agendas.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }

});

let botonRegistrar = document.getElementById("boton2");
botonRegistrar.addEventListener("click", function() {
    event.preventDefault();
    let UsersRegistrado = document.getElementById("usuarioregistrado").value.trim();
    let PaswRegistrada = document.getElementById("contraseñaregistrada").value.trim();

const usuarioRegistrado = {
    usuario: UsersRegistrado,
    contraseña: PaswRegistrada
};
UsuarioRegistados.push(usuarioRegistrado);
alert("Usuario registrado con éxito");

});

