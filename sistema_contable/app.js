// ============================================================
// Simulador de Asientos Contables lgica de la aplicacion


// Listas para los 4 desplegables
const GRUPOS_CONTABLES = ["Activo", "Pasivo", "Patrimonio", "Ingreso", "Gasto"];
const MOVIMIENTOS = ["Cargo", "Abono"];
const VARIACIONES = ["Aumenta", "Disminuye"];

//ejercicio que se esta mostrando
let indiceEjercicioActual = 0;
let ejercicioActual = null;


// funciones que leen el catalogo de cuentas

// Busco una cuenta por su codigo dentro del catalogo
function buscarCuenta(codigo) {
  for (let i = 0; i < catalogoCuentas.length; i++) {
    if (catalogoCuentas[i].codigo === codigo) {
      return catalogoCuentas[i];
    }
  }
  return null;
}

// Devuelve solo las cuentas que pertenecen a un grupo (Activo, Pasivo, etc.)
function cuentasPorGrupo(grupo) {
  const resultado = [];
  for (let i = 0; i < catalogoCuentas.length; i++) {
    if (catalogoCuentas[i].grupo === grupo) {
      resultado.push(catalogoCuentas[i]);
    }
  }
  return resultado;
}


function calcularVariacion(codigoCuenta, movimiento) {
  const cuenta = buscarCuenta(codigoCuenta);
  if (cuenta === null) return null;

  if (cuenta.naturaleza === "Deudora") {
    if (movimiento === "Cargo") return "Aumenta";
    return "Disminuye";
  } else {
    if (movimiento === "Abono") return "Aumenta";
    return "Disminuye";
  }
}


//construyo la respuesta
function obtenerRespuestaCorrecta(ejercicio) {
  const cuentaPartida = buscarCuenta(ejercicio.partida.codigo);
  const cuentaContrapartida = buscarCuenta(ejercicio.contrapartida.codigo);

  const partidaCorrecta = {
    grupo: cuentaPartida.grupo,
    codigo: cuentaPartida.codigo,
    variacion: calcularVariacion(ejercicio.partida.codigo, ejercicio.partida.movimiento),
    movimiento: ejercicio.partida.movimiento
  };

  const contrapartidaCorrecta = {
    grupo: cuentaContrapartida.grupo,
    codigo: cuentaContrapartida.codigo,
    variacion: calcularVariacion(ejercicio.contrapartida.codigo, ejercicio.contrapartida.movimiento),
    movimiento: ejercicio.contrapartida.movimiento
  };

  return { partida: partidaCorrecta, contrapartida: contrapartidaCorrecta };
}



//selects

// borra las opciones de un select y pone unas nuevas
function llenarSelect(select, listaDeOpciones, textoPlaceholder) {
  select.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = textoPlaceholder;
  placeholder.disabled = true;
  placeholder.selected = true;
  select.appendChild(placeholder);

  for (let i = 0; i < listaDeOpciones.length; i++) {
    const opcion = document.createElement("option");
    opcion.value = listaDeOpciones[i].value;
    opcion.textContent = listaDeOpciones[i].label;
    select.appendChild(opcion);
  }
}

// Prepara los 4 selects de los bloques
function prepararBloque(prefijo) {
  const selectGrupo = document.getElementById(prefijo + "-grupo");
  const selectCuenta = document.getElementById(prefijo + "-cuenta");
  const selectVariacion = document.getElementById(prefijo + "-variacion");
  const selectMovimiento = document.getElementById(prefijo + "-movimiento");

  // Grupo contable
  const opcionesGrupo = [];
  for (let i = 0; i < GRUPOS_CONTABLES.length; i++) {
    opcionesGrupo.push({ value: GRUPOS_CONTABLES[i], label: GRUPOS_CONTABLES[i] });
  }
  llenarSelect(selectGrupo, opcionesGrupo, "Selecciona un grupo");

  // cuenta esta vacio hasta que elija el grupo
  llenarSelect(selectCuenta, [], "Primero elige el grupo");
  selectCuenta.disabled = true;

  // variacion
  const opcionesVariacion = [];
  for (let i = 0; i < VARIACIONES.length; i++) {
    opcionesVariacion.push({ value: VARIACIONES[i], label: VARIACIONES[i] });
  }
  llenarSelect(selectVariacion, opcionesVariacion, "Selecciona");

  // movimiento
  const opcionesMovimiento = [];
  for (let i = 0; i < MOVIMIENTOS.length; i++) {
    opcionesMovimiento.push({ value: MOVIMIENTOS[i], label: MOVIMIENTOS[i] });
  }
  llenarSelect(selectMovimiento, opcionesMovimiento, "Selecciona");

  // cuando cambia el grupo, se vuelve a llenar cuenta con las cuentas de ese grupo
  selectGrupo.addEventListener("change", function () {
    const grupoElegido = selectGrupo.value;
    const cuentas = cuentasPorGrupo(grupoElegido);

    const opcionesCuenta = [];
    for (let i = 0; i < cuentas.length; i++) {
      opcionesCuenta.push({
        value: cuentas[i].codigo,
        label: cuentas[i].codigo + " — " + cuentas[i].nombre
      });
    }
    llenarSelect(selectCuenta, opcionesCuenta, "Selecciona una cuenta");
    selectCuenta.disabled = false;
  });
}

// vaciar los selects
function limpiarBloque(prefijo) {
  document.getElementById(prefijo + "-grupo").selectedIndex = 0;
  document.getElementById(prefijo + "-cuenta").selectedIndex = 0;
  document.getElementById(prefijo + "-variacion").selectedIndex = 0;
  document.getElementById(prefijo + "-movimiento").selectedIndex = 0;
  document.getElementById(prefijo + "-cuenta").disabled = true;
}

// lee lo elegido en los 4 selects de un bloque
function leerBloque(prefijo) {
  return {
    grupo: document.getElementById(prefijo + "-grupo").value,
    codigo: document.getElementById(prefijo + "-cuenta").value,
    variacion: document.getElementById(prefijo + "-variacion").value,
    movimiento: document.getElementById(prefijo + "-movimiento").value
  };
}


//orden de ejercicios

function mostrarEjercicio(indice) {
  ejercicioActual = catalogoEjercicios[indice];
  document.getElementById("enunciado").textContent =
    "Ejercicio " + ejercicioActual.secuencia + " de " + catalogoEjercicios.length + ": " + ejercicioActual.enunciado;

  limpiarBloque("partida");
  limpiarBloque("contrapartida");
  ocultarRetroalimentacion();
}

// avanza al siguiente ejercicio si ya era el ultimo regresa al primero
function irAlSiguienteEjercicio() {
  indiceEjercicioActual = indiceEjercicioActual + 1;
  if (indiceEjercicioActual >= catalogoEjercicios.length) {
    indiceEjercicioActual = 0;
  }
  mostrarEjercicio(indiceEjercicioActual);
}



//compara las respuestas devuelve la lista de campos que fallaron
function revisarBloque(nombreBloque, respuestaUsuario, respuestaCorrecta) {
  const camposConError = [];

  if (respuestaUsuario.grupo !== respuestaCorrecta.grupo) camposConError.push("el grupo contable");
  if (respuestaUsuario.codigo !== respuestaCorrecta.codigo) camposConError.push("la cuenta");
  if (respuestaUsuario.variacion !== respuestaCorrecta.variacion) camposConError.push("la variación");
  if (respuestaUsuario.movimiento !== respuestaCorrecta.movimiento) camposConError.push("el movimiento");

  return { nombreBloque: nombreBloque, camposConError: camposConError };
}

function mostrarRetroalimentacion(resultadoPartida, resultadoContrapartida) {
  const contenedorRetro = document.getElementById("retroalimentacion");
  contenedorRetro.innerHTML = "";
  contenedorRetro.classList.remove("oculto");

  const totalErrores = resultadoPartida.camposConError.length + resultadoContrapartida.camposConError.length;

  const titulo = document.createElement("div");
  titulo.className = "retro-titulo";
  if (totalErrores === 0) {
    titulo.classList.add("retro-ok");
    titulo.textContent = "¡Correcto! Las 8 selecciones coinciden con la solución.";
  } else {
    titulo.classList.add("retro-error");
    titulo.textContent = "Hay " + totalErrores + " campo(s) incorrecto(s) de 8.";
  }
  contenedorRetro.appendChild(titulo);

  const resultados = [resultadoPartida, resultadoContrapartida];
  for (let i = 0; i < resultados.length; i++) {
    const resultado = resultados[i];
    const linea = document.createElement("div");
    linea.className = "retro-linea";

    if (resultado.camposConError.length === 0) {
      linea.classList.add("retro-ok");
      linea.textContent = resultado.nombreBloque + ": todos los campos correctos.";
    } else {
      linea.classList.add("retro-error");
      linea.textContent = resultado.nombreBloque + ": revisa " + resultado.camposConError.join(", ") + ".";
    }
    contenedorRetro.appendChild(linea);
  }
}

function ocultarRetroalimentacion() {
  const contenedorRetro = document.getElementById("retroalimentacion");
  contenedorRetro.classList.add("oculto");
  contenedorRetro.innerHTML = "";
}

function comprobarRespuesta() {
  const respuestaPartida = leerBloque("partida");
  const respuestaContrapartida = leerBloque("contrapartida");

  // verifica que los campos esten llenos
  const faltaAlgo =
    respuestaPartida.grupo === "" || respuestaPartida.codigo === "" ||
    respuestaPartida.variacion === "" || respuestaPartida.movimiento === "" ||
    respuestaContrapartida.grupo === "" || respuestaContrapartida.codigo === "" ||
    respuestaContrapartida.variacion === "" || respuestaContrapartida.movimiento === "";

  if (faltaAlgo) {
    const contenedorRetro = document.getElementById("retroalimentacion");
    contenedorRetro.innerHTML = "<div class='retro-titulo retro-error'>Faltan campos por seleccionar en Partida o Contrapartida.</div>";
    contenedorRetro.classList.remove("oculto");
    return;
  }

  const correcta = obtenerRespuestaCorrecta(ejercicioActual);
  const resultadoPartida = revisarBloque("Partida (Debe / Cargo)", respuestaPartida, correcta.partida);
  const resultadoContrapartida = revisarBloque("Contrapartida (Haber / Abono)", respuestaContrapartida, correcta.contrapartida);

  mostrarRetroalimentacion(resultadoPartida, resultadoContrapartida);
}

//Inicializar

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("nombre-alumno").textContent = nombreAlumno;

  prepararBloque("partida");
  prepararBloque("contrapartida");

  document.getElementById("btn-nuevo").addEventListener("click", irAlSiguienteEjercicio);

  document.getElementById("btn-limpiar").addEventListener("click", function () {
    limpiarBloque("partida");
    limpiarBloque("contrapartida");
    ocultarRetroalimentacion();
  });

  document.getElementById("btn-comprobar").addEventListener("click", comprobarRespuesta);

  mostrarEjercicio(0);
});