console.log("hola")

const Libros= []
let GuardarDatos= () => {
let titulo= document.getElementById("Titulo").value.trim()
let autor= document.getElementById("Autor").value.trim()
let genero= document.getElementById("Genero").value.trim()
let año= new Date(document.getElementById("Año").value.trim())
console.log(año)
    const Libro= {
        Titulo:titulo,
        Autor:autor,
        Genero:genero,
        AñoPublicacion:año
    }
    
    Libros.push(Libro)

    let contenedor= document.getElementById("contenedor")
    contenedor.innerHTML=""
    Libros.forEach(e=>{

        contenedor.innerHTML += `
        <div class="card shadow-lg border-0 rounded-4 p-4 bg-light text-dark" style="width: 400px"; style:"box-content: content-box;"> 
        <h2 class="card-title text-center text-warning fw-bold mb-4">
            Libro: ${e.Titulo}
 </h2>
 
 <hr>
        <ul>
        <li><strong>Titulo:</strong> ${e.Titulo}</li>
        <li><strong>Autor:</strong> ${e.Autor}</li>
        <li><strong>Genero:</strong> ${e.Genero}</li>
        <li><strong>Año de Publicacion:</strong> ${e.AñoPublicacion.getFullYear()}</li>
        </ul>
        </div>
        `
        
    })
}
    
    let boton = document.getElementById("boton")
    boton.addEventListener("click", GuardarDatos)