let contactos = [];

fetch('data/Documento.json')
  .then(res => res.json())
  .then(data => {
    contactos = data;
    cargarUnidades();
  });

function cargarUnidades() {
  const select = document.getElementById('unidadSelect');
  const unidades = [...new Set(contactos.map(c => c["Unidad a la que pertenece"]).filter(u => u && u.trim() !== ""))];
  unidades.sort();
  unidades.forEach(unidad => {
    const option = document.createElement('option');
    option.value = unidad;
    option.textContent = unidad;
    select.appendChild(option);
  });
}

function buscarContacto() {
  const input = document.getElementById('telefonoInput').value.trim().toLowerCase();
  const unidadSelect = document.getElementById('unidadSelect').value;

  let resultados = contactos.filter(c =>
    c["Apellidos y Nombres"].toLowerCase().includes(input) ||
    c["Puesto Institucional"].toLowerCase().includes(input) ||
    c["Unidad a la que pertenece"].toLowerCase().includes(input) ||
    c["Teléfono institucional"].toLowerCase().includes(input)
  );

  if (unidadSelect) {
    resultados = resultados.filter(c =>
      c["Unidad a la que pertenece"] === unidadSelect
    );
  }

  const tarjeta = document.getElementById('resultado');
  const error = document.getElementById('mensajeError');

  if (resultados.length > 0) {
    tarjeta.classList.remove('oculto');
    error.classList.add('oculto');
    tarjeta.innerHTML = '';

    // Agrupar en bloques de 4 (sin secciones)
    for (let i = 0; i < resultados.length; i += 4) {
      const bloque = document.createElement('div');
      bloque.className = 'bloque-contactos';

      resultados.slice(i, i + 4).forEach(resultado => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <h2>${resultado["Apellidos y Nombres"]}</h2>
          <p><strong>Puesto:</strong> ${resultado["Puesto Institucional"]}</p>
          <p><strong>Unidad:</strong> ${resultado["Unidad a la que pertenece"]}</p>
          <p><strong>Dirección:</strong> ${resultado["Dirección institucional"]}</p>
          <p><strong>Ciudad:</strong> ${resultado["Ciudad en la que labora"]}</p>
          <p><strong>Teléfono:</strong> ${resultado["Teléfono institucional"]}</p>
          <p><strong>Extensión:</strong> ${resultado["Extensión telefónica"]}</p>
          <p><strong>Correo:</strong> ${resultado["Correo Electrónico institucional"]}</p>
        `;
        bloque.appendChild(card);
      });

      tarjeta.appendChild(bloque);
    }
  } else {
    tarjeta.classList.add('oculto');
    error.classList.remove('oculto');
  }
}
