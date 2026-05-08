let JapanCitys=[
  {
    nombre: "Tokyo",
    poblacion: 9733276,
    area: 2194,
    imagen: "https://tse1.mm.bing.net/th/id/OIP.P3Ffhy4WjmK8E61DAWe3BwHaEz?rs=1&pid=ImgDetMain&o=7&rm=3",
    altitud: 40,
    clima: "Templado húmedo (16.7°C promedio)"
},

{
     nombre: "Osaka",
    poblacion: 2753862,
    area: 223,
    imagen: "https://tse3.mm.bing.net/th/id/OIP.6KUu7ct7ssk_uNImkv9c_gHaFU?rs=1&pid=ImgDetMain&o=7&rm=3",
    altitud: 5,
    clima: "Subtropical húmedo (17°C promedio)"
},

{ 
  nombre: "Kyoto",
    poblacion: 1455123,
    area: 827,
    imagen: "https://tse3.mm.bing.net/th/id/OIP.oNhwlIYKVVA_p1TekR7RPAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    altitud: 50,
    clima: "Templado con estaciones marcadas"
  },

 { 
    nombre: "Sapporo",
    poblacion: 1961690,
    area: 1121,
    imagen: "https://tse3.mm.bing.net/th/id/OIP._lXWbjgybjvkJrR77NXyawHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    altitud: 29,
    clima: "Frío (nieve en invierno)"
 },

 { 
    nombre: "Fukuoka",
    poblacion: 1603043,
    area: 340,
    imagen: "https://tse1.mm.bing.net/th/id/OIP.c64t93-2ymMyYmVIvN190wHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    altitud: 10,
    clima: "Subtropical húmedo"
  },

  {
    nombre: "Nagoya",
    poblacion: 2326844,
    area: 326,
    imagen: "https://th.bing.com/th/id/OIP.x3w_cSSQXinkuOiseFe6JgHaEo?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    altitud: 15,
    clima: "Templado húmedo"
  }
]

 let contenedor= document.getElementById("contenedor")
 
 JapanCitys.forEach(e =>{
 contenedor.innerHTML += `
 <div class="card shadow-lg border-0 rounded-4 p-4 bg-light text-dark" style="width: 400px"; style:"box-content: content-box;">
 
 
        <img src="${e.imagen}"
        class="card-img-top rounded-4 mb-3"
        alt="${e.nombre}">

 
 <div class="card-body">
 
 <h2 class="card-title text-center text-warning fw-bold mb-4">
 Datos de la Ciuedad de ${e.nombre}
 </h2>
 
 <hr>
 
 <div class="edad mb-3">
 <p class="fs-5">
 <strong>  Nombre:</strong> ${e.nombre} 
 </p>
 </div>
 
 <div class="marca mb-2">
 <p class="fs-5">
 <strong>Poblacion:</strong> ${e.poblacion}
 </p>
 </div>
 
 <div class="modelo mb-2">
 <p class="fs-5">
 <strong>Area:</strong> ${e.area}
 </p>
 </div>
 
 <div class="año mb-2">
 <p class="fs-5">
 <strong>Altitud:</strong> ${e.altitud}
 </p>
 </div>
 
  <div class="color mb-2">
 <p class="fs-5">
 <strong>Clima:</strong> ${e.clima}
 </p>
 </div>
 
 </div>
 
 </div>
 `
 })