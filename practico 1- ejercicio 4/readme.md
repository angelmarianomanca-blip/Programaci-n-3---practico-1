MostrarDatos()

}


//funcion para mostrar datos del coche
function MostrarDatos(){
//mostramos datos usando innerhtml
 document.getElementById("card").innerHTML = `
    
<div class="card shadow-lg border-0 rounded-4 p-4 bg-light text-dark" style="width: 30rem;">

        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
        class="card-img-top rounded-4 mb-3"
        alt="Auto">

        <div class="card-body">

            <h2 class="card-title text-center text-warning fw-bold mb-4">
                Datos del Coche
            </h2>

            <hr>

            <div class="edad mb-3">
                <h3 class="text-center badge bg-dark w-100 p-3">
                    Edad del Coche: ${Coche.CalcEdad()} años
                </h3>
            </div>

            <div class="marca mb-2">
                <p class="fs-5">
                    <strong>Marca:</strong> ${Coche.Marca}
                </p>
            </div>

            <div class="modelo mb-2">
                <p class="fs-5">
                    <strong>Modelo:</strong> ${Coche.Modelo}
                </p>
            </div>

            <div class="año mb-2">
                <p class="fs-5">
                    <strong>Año:</strong> ${Coche.Año}
                </p>
            </div>

            <div class="color mb-2">
                <p class="fs-5">
                    <strong>Color:</strong> ${Coche.Color}
                </p>
            </div>

            <div class="estado mb-2">
                <p class="fs-5">
                    <strong>Estado:</strong> ${Coche.Estado}
                </p>
            </div>

            <div class="precio mt-4">
                <p class="fs-3 text-success fw-bold text-center">
                    $ ${Coche.Precio}
                </p>
            </div>

        </div>

</div>