function pedirNumero(mensaje, min, max) {
  let valor;
  while (true) {
    valor = prompt(mensaje);
    if (valor === null) return null; // cancelar -> salir
    valor = valor.trim();
    if (valor === "") continue;
    valor = parseFloat(valor);
    if (!isNaN(valor) && valor >= min && valor <= max) {
      return valor;
    }
  }
}

const calcularPromedio = function (notas) {
  let suma = 0;
  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }
  return suma / notas.length;
};

const obtenerDesempeno = (promedio) => {
  if (promedio >= 0 && promedio <= 2.9) return "Insuficiente";
  if (promedio >= 3.0 && promedio <= 3.9) return "Aceptable";
  if (promedio >= 4.0 && promedio <= 4.6) return "Sobresaliente";
  if (promedio >= 4.7 && promedio <= 5.0) return "Excelente";
  return "Desconocido";
};

function obtenerEstado(promedio) {
  return promedio >= 3.0 ? "Aprobado" : "Reprobado";
}

function mostrarReporte(estudiante) {
  console.log("Reporte académico");
  console.log("-------------------------");
  console.log("Nombre: " + estudiante.nombre);
  console.log("Documento: " + estudiante.documento);
  console.log("Notas registradas: [" + estudiante.notas.join(", ") + "]");
  console.log("Promedio final: " + estudiante.promedio.toFixed(2));
  console.log("Desempeño: " + estudiante.desempeno);
  console.log("Estado: " + estudiante.estado);
  console.log("");
}

function programa() {
  const estudiantes = [];
  const totalEstudiantes = 3;

  for (let i = 0; i < totalEstudiantes; i++) {
    const nombre = prompt("Ingrese el nombre del estudiante:");
    if (nombre === null) break;

    const documento = prompt("Ingrese el documento del estudiante:");
    if (documento === null) break;

    let cantidadNotas;
    while (true) {
      let entrada = prompt("Cantidad de notas a registrar (máximo 5):");
      if (entrada === null) return;
      entrada = entrada.trim();
      cantidadNotas = parseInt(entrada);
      if (!isNaN(cantidadNotas) && cantidadNotas >= 1 && cantidadNotas <= 5) break;
    }

    const notas = [];
    for (let j = 0; j < cantidadNotas; j++) {
      const nota = pedirNumero("Ingrese la nota #" + (j + 1) + " (0 a 5):", 0, 5);
      if (nota === null) return;
      notas.push(nota);
    }

    const promedio = calcularPromedio(notas);
    const desempeno = obtenerDesempeno(promedio);
    const estado = obtenerEstado(promedio);

    estudiantes.push({ nombre, documento, notas, promedio, desempeno, estado });
    mostrarReporte(estudiantes[i]);
  }

  if (estudiantes.length === 0) {
    console.log("No se registraron estudiantes.");
    return;
  }

  let mejor = estudiantes[0];
  let peor = estudiantes[0];

  for (let k = 1; k < estudiantes.length; k++) {
    if (estudiantes[k].promedio > mejor.promedio) mejor = estudiantes[k];
    if (estudiantes[k].promedio < peor.promedio) peor = estudiantes[k];
  }

  console.log("Resumen final:");
  console.log("Mejor promedio: " + mejor.nombre + " (" + mejor.promedio.toFixed(2) + ")");
  console.log("Peor promedio: " + peor.nombre + " (" + peor.promedio.toFixed(2) + ")");
}

programa();
