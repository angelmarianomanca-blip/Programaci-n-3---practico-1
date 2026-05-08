console.log("hola")

let boton = document.getElementById("boton")

boton.addEventListener("click", () => {

    let nombre = document.getElementById("nombre").value.trim()
    let precio = parseFloat(document.getElementById("precio").value.trim())
    let descripcion = document.getElementById("descrip").value.trim()
    let marca = document.getElementById("marca").value.trim()
    let porDescuento = parseFloat(document.getElementById("pordescuento").value.trim())

    document.querySelectorAll("input").forEach(input => input.value = "")

    const producto = {
        Nombre: nombre,
        Marca: marca,
        Descripcion: descripcion,
        Precio: precio,
        Descuento: porDescuento,
        CalcularDescuento: function () {
            return this.Precio - (this.Precio * this.Descuento / 100)
        }
    }

    let precioFinal = producto.CalcularDescuento()

    let objeto = document.getElementById("objeto")
objeto.innerHTML= ""
    objeto.innerHTML += `   <div id="objeto" class="card text-bg-dark mb-3">
   
    <h3>${producto.Nombre}</h3>
    <p>Marca: ${producto.Marca}</p>
    <p>Descripción: ${producto.Descripcion}</p>
    <p>Precio original: $ ${producto.Precio}</p>
    <p>Descuento: ${producto.Descuento}%</p>
    <p>Precio final: $ ${precioFinal}</p>
    </div> 
    `
})
/*
3) – Crear una aplicación web para mostrar datos de un producto
 ingresado x un cliente deberán crear un objeto llamado Producto
 que contenga información sobre ese producto como Nombre, Precio,
  Descripción, Marca y porcDescuento luego crea un método llamado
   CalcularDescuento en el objeto que calcule y devuelva el precio
    con el descuento aplicado. Al finalizar muestra todos los datos
     a través el documento.
     */
