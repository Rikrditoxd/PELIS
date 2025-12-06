/**
 * @file Módulo para gestionar el almacenamiento en LocalStorage
 */

// clase para gestionar los datos
export class Almacenamiento {
    /**
     * Guarda datos en LocalStorage
     * @param {string} clave - Clave para almacenar los datos
     * @param {any} datos - Datos a guardar
     */
    static guardar(clave, datos) {
        localStorage.setItem(clave, JSON.stringify(datos));
    }

    /**
     * Carga datos de LocalStorage
     * @param {string} clave - Clave de los datos a cargar
     * @returns {any} Datos cargados o null si no existen
     */
    static cargar(clave) {
        const datos = localStorage.getItem(clave);
        return datos ? JSON.parse(datos) : null;
    }

    /**
     * Inicializa datos por defecto si no existen
     */
    static inicializarDatos() {
        if (!localStorage.getItem('generos')) {
            const generosIniciales = [
                { id: 1, nombre: "Acción" },
                { id: 2, nombre: "Comedia" },
                { id: 3, nombre: "Aventura"},
                { id: 4, nombre: "Ciencia ficcion"},
                { id: 5, nombre: "Fantasia"},
                { id: 6, nombre: "Musical"},
                { id: 7, nombre: "Documental"}
            ];
            this.guardar('generos', generosIniciales);
        }

        if (!localStorage.getItem('peliculas')) {
            const peliculasIniciales = [
                {
                    id: 1,
                    titulo: "El Padrino",
                    fechaEstreno: "1972-03-24",
                    popularidad: 95.5,
                    puntuaciones: [9, 10, 8, 9],
                    generos: [1]
                },
                {
                    id: 2,
                    titulo: "Pulp Fiction",
                    fechaEstreno: "1994-10-14",
                    popularidad: 88.3,
                    puntuaciones: [9, 8, 10, 9, 8],
                    generos: [1]
                },
                {
                    id: 3,
                    titulo: "Forrest Gump",
                    fechaEstreno: "1994-07-06",
                    popularidad: 92.1,
                    puntuaciones: [8, 9, 10, 9],
                    generos: [2]
                },
                {
                    id: 4,
                    titulo: "El Señor de los Anillos",
                    fechaEstreno: "2001-12-19",
                    popularidad: 94.7,
                    puntuaciones: [10, 9, 10, 9],
                    generos: [1]
                },
                {
                    id: 5,
                    titulo: "Toy Story",
                    fechaEstreno: "1995-11-22",
                    popularidad: 85.4,
                    puntuaciones: [8, 9, 8, 7],
                    generos: [2]
                },
                {
                    id: 6,
                    titulo: "Free Guy",
                    fechaEstreno: "2021-08-13",
                    popularidad: 87.5,
                    puntuaciones: [8, 9, 8, 7],
                    generos: [2]
                },
                {
                    id: 7,
                    titulo: "tick, tick... BOOM!",
                    fechaEstreno: "2021-11-10",
                    popularidad: 80.3,
                    puntuaciones: [8, 9, 8, 7],
                    generos: [6]
                }
            ];
            this.guardar('peliculas', peliculasIniciales);
        }
    }
}