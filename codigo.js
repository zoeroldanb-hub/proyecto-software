// Función para la Interfaz 1: Registra al usuario y detecta su zona
function registrarUsuario() {
    var nom = document.getElementById("nombre").value;
    var ape = document.getElementById("apellido").value;
    var mail = document.getElementById("email").value;
    var zo = document.getElementById("zona").value;

    // Validación simple para verificar que no queden vacíos (como en tu código original)
    if (nom == "" || mail == "") {
        alert("Por favor, completa tus datos para continuar");
    } else {
        // Estructura idéntica al cotizador del profe: evalúa por números de opción
        if (zo == "1") {
            document.getElementById("resultadoSucursal").textContent = "¡Hola " + nom + "! Tu sucursal más cercana es en Barrio Jardín. Redireccionando al catálogo...";
        }
        if (zo == "2") {
            document.getElementById("resultadoSucursal").textContent = "¡Hola " + nom + "! Tu sucursal más cercana es en Poeta Lugones. Redireccionando al catálogo...";
        }

        // Redirecciona al catálogo automáticamente tras 3 segundos para que vean el mensaje
        setTimeout(function() {
            window.location.href = "catalogo.html";
        }, 3000);
    }
}

// Función limpiar modificada del código original
function limpiarRegistro() {
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("email").value = "";
}

// Función sencilla para avanzar a la tercera interfaz
function irAlCarrito() {
    window.location.href = "carrito.html";
}

// Función para la Interfaz 3: Procesa las respuestas finales de experiencia
function finalizarEncuesta() {
    var opi = document.getElementById("opinion").value;
    var sug = document.getElementById("sugerencia").value;

    if (opi == "" || sug == "") {
        alert("Por favor, dejanos tu opinión para mejorar.");
    } else {
        document.getElementById("resultadoFinal").textContent = "¡Muchas gracias por tus comentarios! Tu pedido ha sido procesado con éxito. ¡Que disfrutes tu comida libre de gluten! 🧡";
    }
}