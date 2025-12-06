//importa los datos de los demas modulos
import { Almacenamiento } from './storage.js';
import { GenerosManager } from './generos.js';
import { PeliculasManager } from './peliculas.js';
import { ListadoManager } from './listado.js';


 //Clase principal de la aplicación
 
class CMDBApp {
    constructor() {
        this.contenido = document.getElementById('contenido');
        this.inicializar();
    }

    // inicia la aplicación

    inicializar() {
        // Inicializar datos en LocalStorage
        Almacenamiento.inicializarDatos();
        
        // Configurar eventos de navegación
        this.configurarNavegacion();
        
        // Mostrar página de inicio
        this.mostrarInicio();
    }

    // navegacion entre sectores


    configurarNavegacion() {
        document.getElementById('btn-generos').addEventListener('click', () => {
            const generosManager = new GenerosManager();
            generosManager.mostrarInterfaz(this.contenido);
        });

        document.getElementById('btn-peliculas').addEventListener('click', () => {
            const peliculasManager = new PeliculasManager();
            peliculasManager.mostrarInterfaz(this.contenido);
        });

        document.getElementById('btn-listado').addEventListener('click', () => {
            const listadoManager = new ListadoManager();
            listadoManager.mostrarInterfaz(this.contenido);
        });
    }

    // muestra pag inicio

    mostrarInicio() {
        this.contenido.innerHTML = `
            <h2>Bienvenido a CMDB</h2>
            <p>Selecciona una opción del menú para comenzar:</p>
            <ul>
                <li><strong>Géneros:</strong> Gestiona los géneros de películas</li>
                <li><strong>Películas:</strong> Añade, modifica o elimina películas</li>
                <li><strong>Listado de Películas:</strong> Consulta y vota las películas</li>
            </ul>
            
            
        `;
    }
}

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new CMDBApp();
});