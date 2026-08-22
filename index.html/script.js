// ======================================================
// GAMEZONE
// Aplicación de videojuegos
// ======================================================


// ======================================================
// ARREGLO PRINCIPAL
// ======================================================

let juegos = [

    {
        nombre: "Minecraft",
        categoria: "Aventura",
        plataforma: "PC",
        calificacion: 9.5,
        precio: 120000
    },

    {
        nombre: "GTA V",
        categoria: "Acción",
        plataforma: "PlayStation",
        calificacion: 9.2,
        precio: 95000
    },

    {
        nombre: "EA Sports FC 24",
        categoria: "Deportes",
        plataforma: "Xbox",
        calificacion: 8.5,
        precio: 110000
    },

    {
        nombre: "Mario Kart 8",
        categoria: "Carreras",
        plataforma: "Nintendo Switch",
        calificacion: 9.0,
        precio: 180000
    },

    {
        nombre: "The Legend of Zelda",
        categoria: "Aventura",
        plataforma: "Nintendo Switch",
        calificacion: 9.8,
        precio: 200000
    }

];


// ======================================================
// CAMBIAR SECCIÓN
// ======================================================

function mostrarSeccion(seccion) {

    let secciones = [
        "inicio",
        "catalogo",
        "agregar",
        "estadisticas",
        "recomendados"
    ];

    // FOR

    for (let i = 0; i < secciones.length; i++) {

        document
            .getElementById(secciones[i])
            .classList.add("oculto");

    }

    document
        .getElementById(seccion)
        .classList.remove("oculto");
}


// ======================================================
// MOSTRAR CATÁLOGO
// ======================================================

function mostrarCatalogo() {

    mostrarSeccion("catalogo");

    let lista = document.getElementById("listaJuegos");

    lista.innerHTML = "";

    // FOR

    for (let i = 0; i < juegos.length; i++) {

        lista.innerHTML += crearTarjeta(juegos[i], i);

    }
}


// ======================================================
// CREAR TARJETA
// ======================================================

function crearTarjeta(juego, indice) {

    let recomendacion = "";

    // IF / ELSE IF / ELSE

    if (juego.calificacion >= 9.5) {

        recomendacion = "🔥 IMPERDIBLE";

    } else if (juego.calificacion >= 8) {

        recomendacion = "⭐ MUY BUENO";

    } else {

        recomendacion = "🎮 BUENO";
    }


    return `

        <div class="juego">

            <h3>🎮 ${juego.nombre}</h3>

            <p>
                🎯 Categoría:
                ${juego.categoria}
            </p>

            <p>
                🕹️ Plataforma:
                ${juego.plataforma}
            </p>

            <p>
                ⭐ Calificación:
                ${juego.calificacion}
            </p>

            <p>
                💰 Precio:
                $${juego.precio.toLocaleString()}
            </p>

            <p>
                ${recomendacion}
            </p>

            <button
                class="eliminar"
                onclick="eliminarVideojuego(${indice})"
            >
                🗑️ Eliminar
            </button>

        </div>

    `;
}


// ======================================================
// AGREGAR VIDEOJUEGO
// ======================================================

function agregarVideojuego() {

    let nombre =
        document.getElementById("nombre").value.trim();

    let categoria =
        document.getElementById("categoria").value;

    let plataforma =
        document.getElementById("plataforma").value;

    let calificacion =
        parseFloat(
            document.getElementById("calificacion").value
        );

    let precio =
        parseFloat(
            document.getElementById("precio").value
        );


    // IF / ELSE

    if (
        nombre === "" ||
        categoria === "" ||
        plataforma === "" ||
        isNaN(calificacion) ||
        isNaN(precio)
    ) {

        mostrarMensaje(
            "❌ Completa todos los campos.",
            "error"
        );

        return;
    }


    // Validar calificación

    if (calificacion < 1 || calificacion > 10) {

        mostrarMensaje(
            "❌ La calificación debe estar entre 1 y 10.",
            "error"
        );

        return;
    }


    // Crear nuevo objeto

    let nuevoJuego = {

        nombre: nombre,
        categoria: categoria,
        plataforma: plataforma,
        calificacion: calificacion,
        precio: precio

    };


    // Agregar al arreglo

    juegos.push(nuevoJuego);


    mostrarMensaje(
        "✅ Videojuego agregado correctamente.",
        "correcto"
    );


    limpiarFormulario();

}


// ======================================================
// LIMPIAR FORMULARIO
// ======================================================

function limpiarFormulario() {

    document.getElementById("nombre").value = "";

    document.getElementById("categoria").value = "";

    document.getElementById("plataforma").value = "";

    document.getElementById("calificacion").value = "";

    document.getElementById("precio").value = "";

}


// ======================================================
// MOSTRAR MENSAJE
// ======================================================

function mostrarMensaje(texto, tipo) {

    let mensaje =
        document.getElementById("mensaje");

    mensaje.textContent = texto;

    if (tipo === "error") {

        mensaje.style.background = "#7f1d1d";

    } else {

        mensaje.style.background = "#166534";
    }

}


// ======================================================
// BUSCAR VIDEOJUEGO
// WHILE
// ======================================================

function buscarVideojuego() {

    let texto =
        document.getElementById("buscar")
        .value
        .toLowerCase();

    let lista =
        document.getElementById("listaJuegos");

    lista.innerHTML = "";

    let i = 0;

    let encontrados = 0;


    // WHILE

    while (i < juegos.length) {

        let nombre =
            juegos[i].nombre.toLowerCase();

        let categoria =
            juegos[i].categoria.toLowerCase();


        if (
            nombre.includes(texto) ||
            categoria.includes(texto)
        ) {

            lista.innerHTML +=
                crearTarjeta(juegos[i], i);

            encontrados++;

        }

        i++;
    }


    // IF / ELSE

    if (encontrados === 0) {

        lista.innerHTML = `
            <p>
                ❌ No se encontraron videojuegos.
            </p>
        `;
    }

}


// ======================================================
// ELIMINAR VIDEOJUEGO
// ======================================================

function eliminarVideojuego(indice) {

    let confirmar =
        confirm(
            "¿Seguro que quieres eliminar este videojuego?"
        );


    if (confirmar) {

        juegos.splice(indice, 1);

        mostrarCatalogo();

    }

}


// ======================================================
// ESTADÍSTICAS
// ======================================================

function mostrarEstadisticas() {

    mostrarSeccion("estadisticas");


    let total = juegos.length;

    let suma = 0;

    let mayor = 0;

    let mejor = "-";

    let valor = 0;


    // FOR

    for (let i = 0; i < juegos.length; i++) {

        suma += juegos[i].calificacion;

        valor += juegos[i].precio;


        if (juegos[i].calificacion > mayor) {

            mayor =
                juegos[i].calificacion;

            mejor =
                juegos[i].nombre;

        }

    }


    let promedio = 0;


    if (total > 0) {

        promedio = suma / total;

    }


    document.getElementById("totalJuegos")
        .textContent = total;


    document.getElementById("promedio")
        .textContent = promedio.toFixed(2);


    document.getElementById("mejorJuego")
        .textContent = mejor;


    document.getElementById("valorColeccion")
        .textContent =
        "$" + valor.toLocaleString();

}


// ======================================================
// RECOMENDACIONES
// SWITCH
// ======================================================

function recomendaciones() {

    mostrarSeccion("recomendados");


    let opcion =
        prompt(
            "¿Qué tipo de videojuegos quieres ver?\n\n" +
            "1. Acción\n" +
            "2. Aventura\n" +
            "3. Deportes\n" +
            "4. Carreras\n" +
            "5. Todos"
        );


    let categoria;


    // SWITCH

    switch (opcion) {

        case "1":
            categoria = "Acción";
            break;

        case "2":
            categoria = "Aventura";
            break;

        case "3":
            categoria = "Deportes";
            break;

        case "4":
            categoria = "Carreras";
            break;

        case "5":
            categoria = "Todos";
            break;

        default:

            alert("❌ Opción inválida.");

            return;
    }


    let lista =
        document.getElementById(
            "listaRecomendados"
        );


    lista.innerHTML = "";


    // FOR

    for (let i = 0; i < juegos.length; i++) {

        if (
            categoria === "Todos" ||
            juegos[i].categoria === categoria
        ) {

            lista.innerHTML +=
                crearTarjeta(juegos[i], i);

        }

    }

}


// ======================================================
// DO WHILE
// FUNCIÓN DE MENÚ POR CONSOLA
// ======================================================

function menuConsola() {

    let opcion;


    // DO WHILE

    do {

        opcion = prompt(

            "🎮 GAMEZONE\n\n" +

            "1. Mostrar catálogo\n" +

            "2. Ver estadísticas\n" +

            "3. Recomendaciones\n" +

            "4. Salir"

        );


        // SWITCH

        switch (opcion) {

            case "1":

                mostrarCatalogo();

                break;


            case "2":

                mostrarEstadisticas();

                break;


            case "3":

                recomendaciones();

                break;


            case "4":

                alert(
                    "👋 Gracias por utilizar GameZone."
                );

                break;


            default:

                alert(
                    "❌ Opción no válida."
                );

        }


    } while (opcion !== "4");

}


// ======================================================
// CARGAR CATÁLOGO AL ABRIR LA PÁGINA
// ======================================================

mostrarCatalogo();