document.addEventListener("DOMContentLoaded", function () {
  let formulario = document.getElementById("formConcurso");
  let contenedorErrores = document.getElementById("errores");

  let campoNombre = document.getElementById("name");
  let campoEmail = document.getElementById("email");
  let campoTelefono = document.getElementById("phone");
  let campoHistoria = document.getElementById("story");
  let campoTalla = document.getElementById("size");

  // Eventos focus (onFocus) y blur (onBlur) en campos de entrada
  let camposConFoco = [campoNombre, campoEmail, campoTelefono, campoHistoria];

  for (let i = 0; i < camposConFoco.length; i++) {
    let campo = camposConFoco[i];

    // onFocus: resalta el campo activo y limpia el bloque de errores al empezar a corregir
    campo.addEventListener("focus", function () {
      campo.style.backgroundColor = "#eef6ff";
      campo.style.borderColor = "#2563eb";
      contenedorErrores.innerHTML = "";
    });

    // onBlur: restaura el estilo al perder el foco y recorta espacios sobrantes
    campo.addEventListener("blur", function () {
      campo.style.backgroundColor = "";
      campo.style.borderColor = "";
      if (campo !== campoHistoria) {
        campo.value = campo.value.trim();
      }
    });
  }

  formulario.addEventListener("submit", function (event) {
    let errores = [];

    let nombre = campoNombre.value.trim();
    let email = campoEmail.value.trim();
    let telefono = campoTelefono.value.trim();
    let historia = campoHistoria.value;
    let talla = campoTalla.value;

    let colorSeleccionado = document.querySelector('input[name="color"]:checked');
    let caracteristicasSeleccionadas = document.querySelectorAll('input[name="features[]"]:checked');

    // a. Nombre: no debe quedar vacío y longitud máxima de 100 caracteres
    if (nombre.length === 0) {
      errores.push("<strong>Nombre:</strong> no debe quedar vacío (máximo 100 caracteres).");
    } else if (nombre.length > 100) {
      errores.push("<strong>Nombre:</strong> sólo se admiten máximo 100 caracteres.");
    }

    // b. E-mail: no debe quedar vacío y longitud máxima de 50 caracteres
    let patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length === 0) {
      errores.push("<strong>E-mail:</strong> no debe quedar vacío (máximo 50 caracteres).");
    } else if (email.length > 50) {
      errores.push("<strong>E-mail:</strong> sólo se admiten máximo 50 caracteres.");
    } else if (!patronEmail.test(email)) {
      errores.push("<strong>E-mail:</strong> ingresa un correo válido (máximo 50 caracteres).");
    }

    // c. Número Telefónico: no debe quedar vacío y debe admitir sólo 10 dígitos
    let patronTelefono = /^\d+$/;
    if (telefono.length === 0) {
      errores.push("<strong>Número Telefónico:</strong> no debe quedar vacío (sólo se admiten 10 dígitos).");
    } else if (!patronTelefono.test(telefono) || telefono.length !== 10) {
      errores.push("<strong>Número Telefónico:</strong> sólo se admiten 10 dígitos.");
    }

    // d. Mis tenis son tan feos porque...: puede quedar vacío, máximo 250 caracteres
    if (historia.length > 250) {
      errores.push("<strong>Mis tenis son tan feos porque...:</strong> sólo se admiten máximo 250 caracteres.");
    }

    // e. Color: debe estar seleccionado uno por defecto
    if (!colorSeleccionado) {
      errores.push("<strong>Color:</strong> debe estar seleccionado uno por defecto.");
    }

    // f. Características: debe seleccionarse al menos una opción
    if (caracteristicasSeleccionadas.length === 0) {
      errores.push("<strong>Características:</strong> debe seleccionarse al menos una opción.");
    }

    // g. Talla: debe haber opción "seleccionar" y no enviarse sin talla numérica
    let tallaNumero = Number(talla);
    if (talla === "" || Number.isNaN(tallaNumero) || tallaNumero <= 0) {
      errores.push("<strong>Talla:</strong> debes seleccionar alguna talla numérica.");
    }

    if (errores.length > 0) {
      event.preventDefault();
      let htmlErrores = "<ul>";
      for (let i = 0; i < errores.length; i++) {
        htmlErrores += "<li>" + errores[i] + "</li>";
      }
      htmlErrores += "</ul>";
      contenedorErrores.innerHTML = htmlErrores;
    } else {
      contenedorErrores.innerHTML = "";
    }
  });
});