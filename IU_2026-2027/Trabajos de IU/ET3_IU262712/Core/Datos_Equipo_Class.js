/**
 * Muestra en la pagina los datos de los alumnos del equipo, leidos del fichero
 * ET3_Datos_NombreEquipo.js (variable def_datos_NombreEquipo).
 */
class Datos_Equipo{

	/**
	 * @param {string} nombreequipo nombre del equipo (el que aparece en ET3_Datos_NombreEquipo.js)
	 */
	constructor(nombreequipo){
		/** @type {string} nombre del equipo */
		this.nombreequipo = nombreequipo;
		/** @type {Array<string>} codigos de texto de las columnas, en el orden de cada array de alumno */
		this.columnas = ['text_datos_entrega', 'text_datos_nombre', 'text_datos_dni', 'text_datos_horas'];
	}

	/**
	 * devuelve los datos de los alumnos de la variable def_datos_NombreEquipo
	 * @returns {Array<Array<(string|number)>>} un array por alumno [Entrega, Nombre, DNI, Horas]; vacio si no existe la variable
	 */
	leerDatos(){
		let datos = window['def_datos_'+this.nombreequipo];
		return Array.isArray(datos) ? datos : [];
	}

	/**
	 * pinta en el contenedor indicado una tabla con los datos de los alumnos
	 * @param {string} idcontenedor id del elemento html donde se coloca la tabla
	 * @returns {void}
	 */
	mostrar(idcontenedor){
		let contenedor = document.getElementById(idcontenedor);
		if (contenedor === null){ return; }

		let datos = this.leerDatos();
		if (datos.length == 0){
			contenedor.innerHTML = `<span class='text_datos_vacio'></span>`;
			return;
		}

		let cabecera = this.columnas.map(codigo => `<th class='${codigo}'></th>`).join('');
		let filas = datos.map(alumno => '<tr>'+alumno.map(valor => `<td>${valor}</td>`).join('')+'</tr>').join('');
		contenedor.innerHTML = `<table id='tabla_datos_equipo'><thead><tr>${cabecera}</tr></thead><tbody>${filas}</tbody></table>`;
	}

}
