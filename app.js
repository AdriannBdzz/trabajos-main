
document.addEventListener('DOMContentLoaded', function () {
    const tarjetas = document.querySelectorAll('.tarjeta');

    // Función para añadir efectos al pasar el cursor
    tarjetas.forEach(function (tarjeta, indice) {
        tarjeta.addEventListener('mouseenter', function () {
            this.style.zIndex = "10";

            console.log(`Has seleccionado el proyecto ${indice + 1}`);
        });

        tarjeta.addEventListener('mouseleave', function () {
            this.style.zIndex = "1";
        });

        // Prevenir comportamiento por defecto pero guardar la URL
    });
});