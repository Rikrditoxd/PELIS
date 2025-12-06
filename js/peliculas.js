import { Almacenamiento } from "./storage.js";

// clase gestiona pelicula
export class PeliculasManager {
  constructor() {
    this.peliculas = Almacenamiento.cargar("peliculas") || [];
    this.generos = Almacenamiento.cargar("generos") || [];
    this.formulario = null;
  }

  /**
   * Muestra la interfaz de gestión de películas
   * @param {HTMLElement} contenedor - Elemento donde mostrar la interfaz
   */
  mostrarInterfaz(contenedor) {
    contenedor.innerHTML = `
            <h2>Gestión de Películas</h2>
            
            <form id="form-pelicula">
                <input type="hidden" id="pelicula-id">
                
                <label for="pelicula-titulo">Título:</label>
                <input type="text" id="pelicula-titulo" maxlength="100" required>
                
                <label for="pelicula-fecha">Fecha de estreno:</label>
                <input type="date" id="pelicula-fecha" required>
                
                <label for="pelicula-popularidad">Popularidad (0-100):</label>
                <input type="number" id="pelicula-popularidad" min="0" max="100" step="0.1" required>
                
                <label for="pelicula-generos">Géneros:</label>
                <select id="pelicula-generos" multiple>
                    ${this.generos
                      .map(
                        (g) => `<option value="${g.id}">${g.nombre}</option>`
                      )
                      .join("")}
                </select>
                <small>Mantén Ctrl (Cmd en Mac) para seleccionar múltiples géneros</small>
                
                <button type="submit">Guardar Película</button>
                <button type="button" id="btn-cancelar-pelicula">Cancelar</button>
            </form>
            
            <div id="lista-peliculas-gestion"></div>
        `;

    this.formulario = document.getElementById("form-pelicula");
    this.configurarEventos();
    this.mostrarListaGestion();
  }

//   config del formulario

  configurarEventos() {
    this.formulario.addEventListener("submit", (e) => {
      e.preventDefault();
      this.guardarPelicula();
    });

    document
      .getElementById("btn-cancelar-pelicula")
      .addEventListener("click", () => {
        this.limpiarFormulario();

      });
  }



//   guardar o crear peli

  guardarPelicula() {
    const idInput = document.getElementById("pelicula-id");
    const tituloInput = document.getElementById("pelicula-titulo");
    const fechaInput = document.getElementById("pelicula-fecha");
    const popularidadInput = document.getElementById("pelicula-popularidad");
    const generosSelect = document.getElementById("pelicula-generos");

    // Validaciones
    const titulo = tituloInput.value.trim();
    if (titulo.length === 0 || titulo.length > 100) {
      alert("El título debe tener entre 1 y 100 caracteres");
      return;
    }

    const fecha = new Date(fechaInput.value);
    const fechaMinima = new Date("1900-01-01");
    const fechaActual = new Date();

    if (fecha < fechaMinima || fecha > fechaActual) {
      alert("La fecha debe estar entre el 1/1/1900 y hoy");
      return;
    }

    const popularidad = parseFloat(popularidadInput.value);
    if (isNaN(popularidad) || popularidad < 0 || popularidad > 100) {
      alert("La popularidad debe estar entre 0 y 100");
      return;
    }

    const generosSeleccionados = Array.from(generosSelect.selectedOptions).map(
      (opt) => parseInt(opt.value)
    );

    // Verificar que todos los géneros existen
    const generosExistentes = this.generos.map((g) => g.id);
    const generosInvalidos = generosSeleccionados.filter(
      (id) => !generosExistentes.includes(id)
    );

    if (generosInvalidos.length > 0) {
      alert("Algunos géneros seleccionados no existen en el sistema");
      return;
    }

    if (idInput.value) {

      // Actualizar película existente

      const id = parseInt(idInput.value);
      const peliculaIndex = this.peliculas.findIndex((p) => p.id === id);

      if (peliculaIndex !== -1) {
        this.peliculas[peliculaIndex] = {
          ...this.peliculas[peliculaIndex],
          titulo: titulo,
          fechaEstreno: fechaInput.value,
          popularidad: popularidad,
          generos: generosSeleccionados,
        };
        alert("Película actualizada correctamente");
      }
    } else {

      // Crear nueva película

      const nuevoId =
        this.peliculas.length > 0
          ? Math.max(...this.peliculas.map((p) => p.id)) + 1
          : 1;

      this.peliculas.push({
        id: nuevoId,
        titulo: titulo,
        fechaEstreno: fechaInput.value,
        popularidad: popularidad,
        puntuaciones: [],
        generos: generosSeleccionados,
      });

      alert("Película creada correctamente");


    }

    Almacenamiento.guardar("peliculas", this.peliculas);
    this.mostrarListaGestion();
    this.limpiarFormulario();
  }

//   lista de peliculas

  mostrarListaGestion() {
    const contenedor = document.getElementById("lista-peliculas-gestion");

    if (this.peliculas.length === 0) {
      contenedor.innerHTML = "<p>No hay películas registradas.</p>";
      return;
    }

    let html =
      "<h3>Lista de Películas</h3><table><tr><th>ID</th><th>Título</th><th>Fecha</th><th>Popularidad</th><th>Acciones</th></tr>";

    this.peliculas.forEach((pelicula) => {
      const fechaFormateada = new Date(
        pelicula.fechaEstreno
      ).toLocaleDateString("es-ES");

      html += `
                <tr>
                    <td>${pelicula.id}</td>
                    <td>${pelicula.titulo}</td>
                    <td>${fechaFormateada}</td>
                    <td>${pelicula.popularidad}</td>
                    <td>
                        <button class="modificar" data-id="${pelicula.id}">Modificar</button>
                        <button class="eliminar" data-id="${pelicula.id}">Eliminar</button>
                        <button class="ver-detalle" data-id="${pelicula.id}">Ver Detalle</button>
                    </td>
                </tr>
            `;


            
    });

    html += "</table>";
    contenedor.innerHTML = html;

    // Configurar eventos de los botones
    contenedor.querySelectorAll(".modificar").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.target.dataset.id);
        this.cargarPeliculaParaEditar(id);
      });


    });

    contenedor.querySelectorAll(".eliminar").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.target.dataset.id);
        this.eliminarPelicula(id);
      });
    });

    contenedor.querySelectorAll(".ver-detalle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.target.dataset.id);
        this.mostrarDetalle(id);
      });
    });



  }

  /**
   * Carga una película en el formulario para editar
   * @param {number} id - ID de la película a editar
   */
  cargarPeliculaParaEditar(id) {
    const pelicula = this.peliculas.find((p) => p.id === id);

    if (pelicula) {
      document.getElementById("pelicula-id").value = pelicula.id;
      document.getElementById("pelicula-titulo").value = pelicula.titulo;
      document.getElementById("pelicula-fecha").value = pelicula.fechaEstreno;
      document.getElementById("pelicula-popularidad").value =
        pelicula.popularidad;

      const generosSelect = document.getElementById("pelicula-generos");
      Array.from(generosSelect.options).forEach((option) => {
        option.selected = pelicula.generos.includes(parseInt(option.value));
      });
    }



  }




  /**
   * Elimina una película
   * @param {number} id - ID de la película a eliminar
   */
  eliminarPelicula(id) {
    if (confirm("¿Estás seguro de eliminar esta película?")) {
      this.peliculas = this.peliculas.filter((p) => p.id !== id);
      Almacenamiento.guardar("peliculas", this.peliculas);
      this.mostrarListaGestion();
      alert("Película eliminada correctamente");
    }
  }





  /**
   * Muestra el detalle de una película
   * @param {number} id - ID de la película
   */
  mostrarDetalle(id) {
    const pelicula = this.peliculas.find((p) => p.id === id);

    if (!pelicula) return;

    const fechaFormateada = new Date(pelicula.fechaEstreno).toLocaleDateString(
      "es-ES"
    );
    const promedioPuntuacion =
      pelicula.puntuaciones.length > 0
        ? (
            pelicula.puntuaciones.reduce((a, b) => a + b, 0) /
            pelicula.puntuaciones.length
          ).toFixed(1)
        : "Sin votos";

    const nombresGeneros = pelicula.generos
      .map((idGenero) => {
        const genero = this.generos.find((g) => g.id === idGenero);
        return genero ? genero.nombre : "Desconocido";
      })
      .join(", ");

    const contenido = document.getElementById("contenido");
    contenido.innerHTML = `
            <h2>Detalle de Película</h2>
            <button id="btn-volver">← Volver a Gestión</button>
            
            <div class="detalle-pelicula">
                <h3>${pelicula.titulo}</h3>
                <p><strong>ID:</strong> ${pelicula.id}</p>
                <p><strong>Fecha de estreno:</strong> ${fechaFormateada}</p>
                <p><strong>Popularidad:</strong> ${pelicula.popularidad}</p>
                <p><strong>Puntuación promedio:</strong> ${promedioPuntuacion}</p>
                <p><strong>Número de votos:</strong> ${pelicula.puntuaciones.length}</p>
                <p><strong>Géneros:</strong> ${nombresGeneros}</p>
                
                <div class="votar">
                    <h4>Votar esta película:</h4>
                    <select id="voto-puntuacion">
                        <option value="0">0</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10" selected>10</option>
                    </select>
                    <button id="btn-votar" data-id="${pelicula.id}">Votar</button>
                </div>
            </div>
        `;

    document.getElementById("btn-volver").addEventListener("click", () => {
      this.mostrarInterfaz(contenido);
    });

    document.getElementById("btn-votar").addEventListener("click", (e) => {
      const puntuacion = parseInt(
        document.getElementById("voto-puntuacion").value
      );
      this.votarPelicula(id, puntuacion);
    });
  }

  /**
   * Vota una película
   * @param {number} id - ID de la película
   * @param {number} puntuacion - Puntuación (0-10)
   */
  votarPelicula(id, puntuacion) {
    const peliculaIndex = this.peliculas.findIndex((p) => p.id === id);

    if (peliculaIndex !== -1) {
      this.peliculas[peliculaIndex].puntuaciones.push(puntuacion);
      Almacenamiento.guardar("peliculas", this.peliculas);
      alert(`Votado con ${puntuacion} puntos`);
      this.mostrarDetalle(id); // Refrescar el detalle
    }
  }

  /**
   * Limpia el formulario
   */
  limpiarFormulario() {
    this.formulario.reset();
    document.getElementById("pelicula-id").value = "";
  }
}