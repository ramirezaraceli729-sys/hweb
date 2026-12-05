document.addEventListener("DOMContentLoaded", function () {
  let formulario = document.getElementById("formConcurso");

  formulario.addEventListener("submit", function (event) {
    let errores = [];

    let nombre = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefono = document.getElementById("phone").value.trim();
    let historia = document.getElementById("story").value;
    let talla = document.getElementById("size").value;

    let colorSeleccionado = document.querySelector('input[name="color"]:checked');
    let caracteristicasSeleccionadas = document.querySelectorAll('input[name="features[]"]:checked');

    // a. Nombre: no debe quedar vacío y longitud máxima de 100 caracteres
    if (nombre.length === 0) {
      errores.push("Nombre: no debe quedar vacío.");
    } else if (nombre.length > 100) {
      errores.push("Nombre: la longitud máxima soportada es de 100 caracteres.");
    }

    // b. E-mail: no debe quedar vacío y longitud máxima de 50 caracteres
    let patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length === 0) {
      errores.push("E-mail: no debe quedar vacío.");
    } else if (email.length > 50) {
      errores.push("E-mail: la longitud máxima soportada es de 50 caracteres.");
    } else if (!patronEmail.test(email)) {
      errores.push("E-mail: debe tener un formato de correo válido.");
    }

    // c. Número Telefónico: no debe quedar vacío y debe admitir sólo 10 dígitos
    let patronTelefono = /^\d{10}$/;
    if (telefono.length === 0) {
      errores.push("Número Telefónico: no debe quedar vacío.");
    } else if (!patronTelefono.test(telefono)) {
      errores.push("Número Telefónico: debe admitir sólo 10 dígitos.");
    }

    // d. Mis tenis son tan feos porque...: puede quedar vacío, máximo 250 caracteres
    if (historia.length > 250) {
      errores.push("Mis tenis son tan feos porque...: admite máximo 250 caracteres.");
    }

    // e. Color: debe estar seleccionado uno por defecto
    if (!colorSeleccionado) {
      errores.push("Color: debe estar seleccionado uno por defecto.");
    }

    // f. Características: debe seleccionarse al menos una opción
    if (caracteristicasSeleccionadas.length === 0) {
      errores.push("Características: debe seleccionarse al menos una opción.");
    }

    // g. Talla: debe haber opción "seleccionar" y no enviarse sin talla numérica
    if (talla === "" || isNaN(Number(talla))) {
      errores.push("Talla: debes seleccionar alguna talla numérica.");
    }

    if (errores.length > 0) {
      event.preventDefault();
      console.warn("Envío bloqueado. Errores:", errores);
    }
  });
});