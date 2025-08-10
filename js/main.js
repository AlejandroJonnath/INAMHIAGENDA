/* ==========================================
   Script desarrollado por Alejandro Bedoya
   ==========================================
   Este script carga un listado de contactos desde un archivo JSON, 
   permite filtrar por nombre/teléfono/unidad y muestra los resultados
   en forma de tarjetas organizadas en bloques.
========================================== */

// ===============================
// Variables globales
// ===============================

// Array donde se almacenarán todos los contactos cargados desde el JSON
let contactos = [];

// ===============================
// Cargar datos y unidades
// ===============================

/**
 * Se realiza una solicitud para obtener el archivo "Documento.json"
 * y se guarda la información en la variable 'contactos'.
 * Luego se invoca la función cargarUnidades() para llenar el selector de unidades.
 */
fetch('data/Documento.json')
  .then(res => res.json()) // Convierte la respuesta a objeto JSON
  .then(data => {
    contactos = data;      // Guarda los contactos en la variable global
    cargarUnidades();      // Llena el <select> de unidades
  })
  .catch(err => console.error("Error al cargar el JSON:", err)); // Muestra error si no carga el archivo

/**
 * Llena el elemento <select> con las unidades disponibles de los contactos.
 */
function cargarUnidades() {
  const select = document.getElementById('unidadSelect');

  // Se obtiene un conjunto único de unidades, eliminando espacios y valores vacíos
  const unidades = [...new Set(
    contactos
      .map(c => c["Unidad a la que pertenece"]?.trim()) // Extrae y limpia el campo
      .filter(Boolean) // Filtra valores nulos o vacíos
  )].sort(); // Ordena alfabéticamente

  // Se crean las opciones del <select> para cada unidad
  unidades.forEach(unidad => {
    select.appendChild(new Option(unidad, unidad));
  });
}

// ===============================
// Buscar contacto
// ===============================

/**
 * Filtra los contactos en base al texto ingresado en el input y la unidad seleccionada.
 * Puede buscar por nombre, puesto, unidad o teléfono.
 */
function buscarContacto() {
  const input = document.getElementById('telefonoInput').value.trim().toLowerCase();
  const unidadSeleccionada = document.getElementById('unidadSelect').value;

  // Filtrar contactos que coincidan con la búsqueda y la unidad
  let resultados = contactos.filter(c => {
    const campos = [
      c["Apellidos y Nombres"],
      c["Puesto Institucional"],
      c["Unidad a la que pertenece"],
      c["Teléfono institucional"]
    ].map(v => v?.toLowerCase() || ""); // Convierte a minúsculas para comparación

    const coincideBusqueda = campos.some(campo => campo.includes(input)); // Verifica si algún campo contiene el texto buscado
    const coincideUnidad = !unidadSeleccionada || c["Unidad a la que pertenece"] === unidadSeleccionada;

    return coincideBusqueda && coincideUnidad;
  });

  mostrarResultados(resultados); // Muestra en pantalla los resultados
}

// ===============================
// Mostrar resultados
// ===============================

/**
 * Muestra los resultados en forma de tarjetas agrupadas en bloques de 4.
 */
function mostrarResultados(resultados) {
  const contenedor = document.getElementById('resultado');
  const mensajeError = document.getElementById('mensajeError');

  // Si no hay resultados, muestra mensaje de error y oculta el contenedor
  if (resultados.length === 0) {
    contenedor.classList.add('oculto');
    mensajeError.classList.remove('oculto');
    return;
  }

  // Si hay resultados, muestra el contenedor y oculta el mensaje de error
  contenedor.classList.remove('oculto');
  mensajeError.classList.add('oculto');
  contenedor.innerHTML = ''; // Limpia resultados anteriores

  // Agrupar resultados en bloques de 4 contactos
  for (let i = 0; i < resultados.length; i += 4) {
    const bloque = document.createElement('div');
    bloque.className = 'bloque-contactos';

    // Añadir cada tarjeta de contacto al bloque
    resultados.slice(i, i + 4).forEach(contacto => {
      bloque.appendChild(crearCardContacto(contacto));
    });

    contenedor.appendChild(bloque);
  }
}

// ===============================
// Crear tarjeta de contacto
// ===============================

/**
 * Crea una tarjeta HTML con todos los datos del contacto recibido.
 * Si algún dato está vacío, se muestra un valor por defecto.
 * 
 * @param {Object} c - Objeto con la información de un contacto.
 * @returns {HTMLElement} - Elemento HTML de la tarjeta.
 */
function crearCardContacto(c) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h2>${c["Apellidos y Nombres"]}</h2>
    <p><strong>Puesto:</strong> ${c["Puesto Institucional"] || "No especificado"}</p>
    <p><strong>Unidad:</strong> ${c["Unidad a la que pertenece"] || "-"}</p>
    <p><strong>Dirección:</strong> ${c["Dirección institucional"] || "-"}</p>
    <p><strong>Ciudad:</strong> ${c["Ciudad en la que labora"] || "-"}</p>
    <p><strong>Teléfono:</strong> ${c["Teléfono institucional"] || "-"}</p>
    <p><strong>Extensión:</strong> ${c["Extensión telefónica"] || "-"}</p>
    <p><strong>Correo:</strong> ${c["Correo Electrónico institucional"] || "-"}</p>
  `;
  return card;
}

/* ==========================================
   Fin del script desarrollado por Alejandro Bedoya
   ========================================== */
