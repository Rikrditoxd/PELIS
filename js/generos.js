import { Almacenamiento } from './storage.js';

// clase para gestionar los generos
export class GenerosManager {
    constructor() {
        this.generos = Almacenamiento.cargar('generos') || [];
        this.formulario = null;
        this.listaGeneros = null;
    }


    
    /**
     * Muestra la interfaz de gestión de géneros
     * @param {HTMLElement} contenedor - Elemento donde mostrar la interfaz
     */



    mostrarInterfaz(contenedor) {
        contenedor.innerHTML = `
            <h2>Gestión de Géneros</h2>
            
            <form id="form-genero">
                <input type="hidden" id="genero-id">
                
                <label for="genero-nombre">Añade un genero!</label>
                <input type="text" id="genero-nombre" maxlength="100" required>
                
                <button type="submit">Guardar</button>
                <button type="button" id="btn-cancelar">Cancelar</button>
            </form>
            
            <div id="lista-generos"></div>
        `;

        this.formulario = document.getElementById('form-genero');
        this.listaGeneros = document.getElementById('lista-generos');
        
        this.configurarEventos();
        this.mostrarLista();
    }

    // config del formulario
    configurarEventos() {
        this.formulario.addEventListener('submit', (e) => {
            e.preventDefault();
            this.guardarGenero();
        });

        document.getElementById('btn-cancelar').addEventListener('click', () => {
            this.limpiarFormulario();
        });
    }




    // guarda genero o actualiza
    guardarGenero() {
        const idInput = document.getElementById('genero-id');
        const nombreInput = document.getElementById('genero-nombre');
        
        const nombre = nombreInput.value.trim();
        
        if (nombre.length === 0 || nombre.length > 100) {

            alert('El nombre debe tener entre 1 y 100 caracteres');
            return;
        }

        if (idInput.value) {
            // Actualizar género existente
            const id = parseInt(idInput.value);
            const generoIndex = this.generos.findIndex(g => g.id === id);
            
            if (generoIndex !== -1) {




                // comprobar que no exriba un genero que ya existe
                const nombreNormalizado = nombre.toLowerCase();
                const generoDuplicado = this.generos.find(g => 
                    g.id !== id && g.nombre.toLowerCase() === nombreNormalizado
                );
                
                if (generoDuplicado) { //salta alert si ya existe
                    alert(`El género "${nombre}" ya existe. Por favor, elige un nombre diferente.`);
                    return;
                }
                
                this.generos[generoIndex].nombre = nombre;
                alert('Género actualizado correctamente');
            }





        } else {
            // Crear nuevo género - Verificar si ya existe
            const nombreNormalizado = nombre.toLowerCase();
            const generoExistente = this.generos.find(g => 
                g.nombre.toLowerCase() === nombreNormalizado
            );
            
            if (generoExistente) {
                alert(`El género "${nombre}" ya existe. Por favor, elige un nombre diferente.`);
                return;
            }
            
            // Generar nuevo ID
            const nuevoId = this.generos.length > 0 
                ? Math.max(...this.generos.map(g => g.id)) + 1 
                : 1;
            
            this.generos.push({
                id: nuevoId,
                nombre: nombre
            });
            
            alert('Género creado correctamente');
        }

        Almacenamiento.guardar('generos', this.generos);
        this.mostrarLista();
        this.limpiarFormulario();
    }

    // muestra la lista de los generso

    mostrarLista() {
        if (this.generos.length === 0) {
            this.listaGeneros.innerHTML = '<p>No hay géneros registrados.</p>';
            return;
        }

        let html = '<h3>Lista de Géneros</h3><table><tr><th>ID</th><th>Nombre</th><th>Acciones</th></tr>';
        
        this.generos.forEach(genero => {
            html += `
                <tr>
                    <td>${genero.id}</td>
                    <td>${genero.nombre}</td>
                    <td>
                        <button class="modificar" data-id="${genero.id}">Modificar</button>
                        <button class="eliminar" data-id="${genero.id}">Eliminar</button>
                    </td>
                </tr>
            `;
        });
        
        html += '</table>';
        this.listaGeneros.innerHTML = html;

        // Configurar eventos de los botones
        this.listaGeneros.querySelectorAll('.modificar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                this.cargarGeneroParaEditar(id);
            });
        });

        this.listaGeneros.querySelectorAll('.eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                this.eliminarGenero(id);
            });
        });
    }

    /**
     * Carga un género en el formulario para editar
     * @param {number} id - ID del género a editar
     */



    cargarGeneroParaEditar(id) {
        const genero = this.generos.find(g => g.id === id);
        
        if (genero) {
            document.getElementById('genero-id').value = genero.id;
            document.getElementById('genero-nombre').value = genero.nombre;
        }
    }

    /**
     * Elimina un género
     * @param {number} id - ID del género a eliminar
     */


    
    eliminarGenero(id) {
        // Verificar si hay películas con este género
        const peliculas = Almacenamiento.cargar('peliculas') || [];
        const peliculasConEsteGenero = peliculas.filter(pelicula => 
            pelicula.generos.includes(id)
        );

        if (peliculasConEsteGenero.length > 0) {
            alert(`No se puede eliminar este género porque hay ${peliculasConEsteGenero.length} película(s) que lo usan. Primero elimina este género de las películas.`);
            return;
        }

        if (confirm('¿Estás seguro de eliminar este género?')) {
            this.generos = this.generos.filter(g => g.id !== id);
            Almacenamiento.guardar('generos', this.generos);
            this.mostrarLista();
            alert('Género eliminado correctamente');
        }
    }

    /**
     * Limpia el formulario
     */
    limpiarFormulario() {
        this.formulario.reset();
        document.getElementById('genero-id').value = '';
    }
}