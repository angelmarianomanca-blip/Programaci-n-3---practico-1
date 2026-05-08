// – Crear una aplicación web para ver los datos de un empleado y poder calcular su salario.
//  Crear un Objeto llamado Empleado propiedades Nombre, Apellido, Dni, Dirección y SalarioxMes
//   deberán pedir x pantalla todos esos datos al usuario y después mostrarlos en el documento.
let empleados=[];

let recuperar= function(){

let nombre=document.getElementById("nombre").value.trim()
let apellido=document.getElementById("apellido").value.trim()
let dni=parseInt(document.getElementById("dni").value.trim())
let direccion= document.getElementById("direccion").value.trim()

let sueldoxhs= parseInt(document.getElementById("sueldoxhs").value.trim())
let precioxhs= parseInt(document.getElementById("precioxhs").value.trim())
const Empleado ={
    Nombre:nombre,
    Apellido:apellido,
    Dni:dni,
    Direccion:direccion,
    SueldoxHs: sueldoxhs,
    PrecioxHs: precioxhs,
    SalarioxMes: function(){
        return this.SalarioxMes = (this.SueldoxHs * this.PrecioxHs)
    }
}
empleados.push(Empleado)
console.log(empleados)
let sueldo= Empleado.SalarioxMes()
let empleado= document.getElementById("empleado")
empleado.innerHTML=""
empleados.forEach(e => {
    
    empleado.innerHTML +=`
    
    <div class="card shadow-lg border-0 rounded-4 p-4 bg-light text-dark" style="width: 30rem;">
    
    
    <div class="card-body">
    
    <h2 class="card-title text-center text-warning fw-bold mb-4">
    Datos del Empleado
    </h2>
    
    <hr>
    
    <div class="edad mb-3">
    <p class="fs-5">
    <strong>  Nombre:</strong> ${e.Nombre} 
    </p>
    </div>
    
    <div class="marca mb-2">
    <p class="fs-5">
    <strong>Apellido:</strong> ${e.Apellido}
    </p>
    </div>
    
    <div class="modelo mb-2">
    <p class="fs-5">
    <strong>Dni:</strong> ${e.Dni}
    </p>
    </div>
    
    <div class="año mb-2">
    <p class="fs-5">
    <strong>Direccion:</strong> ${e.Direccion}
    </p>
    </div>
    
    <div class="color mb-2">
    <p class="fs-5">
    <strong>Salario:</strong> ${sueldo}
    </p>
    </div>
    
    </div>
    
    </div>
    `
    
});
}

let boton = document.getElementById("boton");
boton.addEventListener("click", recuperar)