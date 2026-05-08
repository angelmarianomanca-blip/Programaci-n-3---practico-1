
const tituloh1=document.getElementById("header")
tituloh1.innerHTML=`<h1 class="Tituloprincipal"> Tarea 1</h1>`

alert("ingrese los datos del vehiculo")
let marca = prompt("Marca")
let modelo= prompt("Modelo")
let año= parseInt(prompt("Año"))
let estado= prompt("estado")
let precio= parseInt(prompt("precio"))

const coche = {
    Imagen:"https://resizer.glanacion.com/resizer/v2/el-lamborghini-huracan-evo-es-un-tanto-mas-IFIHNYVR5JBNHEW6X26ILJP6PU.jpg?auth=12ab30a8fd8f6b653f7a8879d69c63c4b811dda0e60f6aa51b45bac142dfb091&width=420&height=280&quality=70&smart=true",
    Marca: marca,
    Modelo: modelo,
    Año: año, 
    Color: "Naranja", 
    Estado: estado, 
    Precio: precio,

    CalcularEdad: function(){
        const fechaActual = new Date();
        const añoActual= fechaActual.getFullYear();
       
            return añoActual - this.Año;
        

    }

}

const edad=coche.CalcularEdad()


let Mostrar = document.getElementById("main");

Mostrar.innerHTML = `
    <div class="auto"> 
        <img src="${coche.Imagen}" class="img">
        <h2 class="titulo"> ${coche.Marca}</h2>
    
        <p class="atributos "><span class="span">MODELO:</span> ${coche.Modelo}</p>
        <p class="atributos "><span class="span">AÑO:</span> ${coche.Año}</p>
        <p class="atributos "><span class="span">COLOR:</span> ${coche.Color}</p>
        <p class="atributos "><span class="span">ESTADO:</span> ${coche.Estado}</p>
        <p class="atributos "><span class="span span1">USD: $</span>${coche.Precio}</p>
        <h3 class="titulo3">Edad Actual: ${edad}</h3>
    </div>
`
;