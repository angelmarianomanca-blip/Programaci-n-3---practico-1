
let usuarios = [
    {
        nombreUsuario: "admin",
        contraseña: "1234",
        fechaCreacion: "2026-05-08"
    },
       {
        nombreUsuario: "Mariano",
        contraseña: "4321",
        fechaCreacion: "2026-05-26"
    },
       {
        nombreUsuario: "robert",
        contraseña: "1234",
        fechaCreacion: "2026-05-30"
    }
];

let contactos = [
    {
        nomyApe: "Juan Pérez",
        telefono: "3811234567",
        direccion: "San Miguel de Tucumán",
        email: "juan@gmail.com"
    },
    {
        nomyApe: "María López",
        telefono: "3817654321",
        direccion: "Yerba Buena",
        email: "maria@gmail.com"
    }
];

let boton = document.getElementById("boton1");
boton.addEventListener("click", function(even) 

{
even.preventDefault();
    let nombreUsuario = document.getElementById("usuario").value.trim();
    let contraseña = document.getElementById("contraseña").value.trim();
    let fechaCreacion = document.getElementById("fechaCreacion").value.trim();
    let nombreyapellido = document.getElementById("nombreApellido").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let direccion = document.getElementById("direccion").value.trim();
    let email = document.getElementById("email").value.trim();

    const Agenda = {
        nombreUsuario: nombreUsuario,
        contraseña: contraseña,
        fechaCreacion: fechaCreacion
        
    };
        const Contacto = {
        nomyApe: nombreyapellido,
        telefono: telefono,
        direccion: direccion,
        email: email
        }

    usuarios.push(Agenda);
    contactos.push(Contacto);
    console.log("Usuario agregado:", usuarios);
    console.log("Contacto agregado:", contactos);

mostrarContactos();
    
});


  console.log("Usuario agregado:", usuarios);
    console.log("Contacto agregado:", contactos);
function mostrarContactos() {
    let tabla = document.getElementById("tablaCuerpo");
    tabla.innerHTML = "";

    contactos.forEach(c => {
        let fila = `
            <tr>
                <td>${c.nomyApe}</td>
                <td>${c.telefono}</td>
                <td>${c.direccion}</td>
                <td>${c.email}</td>
            </tr>
        `;
        tabla.innerHTML += fila;
    });
}

mostrarContactos();