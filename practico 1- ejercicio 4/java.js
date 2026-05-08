// – Crear una aplicación web para ver los datos de un empleado y poder calcular su salario.
//  Crear un Objeto llamado Empleado propiedades Nombre, Apellido, Dni, Dirección y SalarioxMes
//   deberán pedir x pantalla todos esos datos al usuario y después mostrarlos en el documento.

let recuperar= function(){

let nombre=document.getElementById("nombre").value.trim()
let apellido=document.getElementById("apellido").value.trim()
let dni=parseInt(document.getElementById("dni").value.trim())
let direccion= document.getElementById("direccion").value.trim()
let salarioxmes= parseInt(document.getElementById("sueldo").value.trim())

const Empleado ={
    Nombre:nombre,
    Apellido:apellido,
    Dni:dni,
    Direccion:direccion,
    SalarioxMes: salarioxmes
}

let empleado= document.getElementById("empleado")

empleado.innerHTML +=`
   
<div class="card shadow-lg border-0 rounded-4 p-4 bg-light text-dark" style="width: 30rem;">


        <div class="card-body">

            <h2 class="card-title text-center text-warning fw-bold mb-4">
                Datos del Empleado
            </h2>

            <hr>

            <div class="edad mb-3">
                <p class="fs-5">
                  <strong>  Nombre:</strong> ${Empleado.Nombre} 
                 </p>
            </div>

            <div class="marca mb-2">
                <p class="fs-5">
                    <strong>Apellido:</strong> ${Empleado.Apellido}
                </p>
            </div>

            <div class="modelo mb-2">
                <p class="fs-5">
                    <strong>Dni:</strong> ${Empleado.Dni}
                </p>
            </div>

            <div class="año mb-2">
                <p class="fs-5">
                    <strong>Direccion:</strong> ${Empleado.Direccion}
                </p>
            </div>

            <div class="color mb-2">
                <p class="fs-5">
                    <strong>Salario:</strong> ${Empleado.SalarioxMes}
                </p>
            </div>

        </div>

</div>
`
}

let boton = document.getElementById("boton");
boton.addEventListener("click", recuperar)