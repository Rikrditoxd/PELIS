import { Almacenamiento } from './storage.js';

// calse que muestra la lista de los generos

export class ListadoManager {
    constructor() {
        this.peliculas = Almacenamiento.cargar('peliculas') || [];
        this.generos = Almacenamiento.cargar('generos') || [];
    }

    /**
     * Muestra el listado completo de películas
     * @param {HTMLElement} contenedor - Elemento donde mostrar el listado
     */
    mostrarInterfaz(contenedor) {
        contenedor.innerHTML = `
            <h2>Listado de Películas</h2>
            <div id="tabla-peliculas"></div>
        `;

        this.mostrarTabla();
    }

    // tabla de peliculas
    mostrarTabla() {
        const contenedor = document.getElementById('tabla-peliculas');
        
        if (this.peliculas.length === 0) {
            contenedor.innerHTML = '<p>No hay películas registradas.</p>';
            return;
        }

        let html = `
            <table>
                <tr>
                    <th>Título</th>
                    <th>Fecha de estreno (DD/MM/AAAA)</th>
                    <th>Popularidad</th>
                    <th>Puntuación</th>
                    <th>Número de votos</th>
                    <th>Géneros (separados por comas)</th>
                    <th>Votar</th>
                </tr>
        `;
        
        this.peliculas.forEach(pelicula => {
            const fechaFormateada = new Date(pelicula.fechaEstreno).toLocaleDateString('es-ES');
            const promedioPuntuacion = pelicula.puntuaciones.length > 0 
                ? (pelicula.puntuaciones.reduce((a, b) => a + b, 0) / pelicula.puntuaciones.length).toFixed(1)
                : 'Sin votos';
            
            const nombresGeneros = pelicula.generos.map(idGenero => {
                const genero = this.generos.find(g => g.id === idGenero);
                return genero ? genero.nombre : 'Desconocido';
            }).join(', ');
            
            html += `
                <tr>
                    <td>${pelicula.titulo}</td>
                    <td>${fechaFormateada}</td>
                    <td>${pelicula.popularidad}</td>
                    <td>${promedioPuntuacion}</td>
                    <td>${pelicula.puntuaciones.length}</td>
                    <td>${nombresGeneros}</td>
                    <td>
                        <select class="voto-rapido" data-id="${pelicula.id}">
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
                        <button class="btn-voto-rapido" data-id="${pelicula.id}">Votar</button>
                    </td>
                </tr>
            `;
        });
        
        html += '</table>';
        contenedor.innerHTML = html;

        // Configurar eventos de votación rápida
        contenedor.querySelectorAll('.btn-voto-rapido').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const select = e.target.previousElementSibling;
                const puntuacion = parseInt(select.value);
                this.votarPelicula(id, puntuacion);
            });
        });
    }

    /**
     * Vota una película desde el listado
     * @param {number} id - ID de la película
     * @param {number} puntuacion - Puntuación (0-10)
     */
    votarPelicula(id, puntuacion) {
        const peliculaIndex = this.peliculas.findIndex(p => p.id === id);
        
        if (peliculaIndex !== -1) {
            this.peliculas[peliculaIndex].puntuaciones.push(puntuacion);
            Almacenamiento.guardar('peliculas', this.peliculas);
            alert(`Votado con ${puntuacion} puntos`);
            this.mostrarTabla(); // Refrescar la tabla
        }
    }
}