/**
 * Muestra en la pagina los datos de los alumnos del equipo, leidos del fichero
 * ET3_Datos_NombreEquipo.js (variable def_datos_NombreEquipo).
 */
class Datos_Equipo{

	/**
	 * @param {string} nombreequipo nombre del equipo (el que aparece en ET3_Datos_NombreEquipo.js)
	 */
	constructor(nombreequipo){
		/** Nombre del equipo. @type {string} */
		this.nombreequipo = nombreequipo;
		/** Codigos de texto de las columnas, en el orden de cada array de alumno. @type {Array<string>} */
		this.columnas = ['text_datos_entrega', 'text_datos_nombre', 'text_datos_dni', 'text_datos_horas'];
	}

	/**
	 * devuelve los datos de los alumnos de la variable def_datos_NombreEquipo
	 * @returns {Array<Array<(string|number)>>} un array por alumno [Entrega, Nombre, DNI, Horas]; vacio si no existe la variable
	 */
	leerDatos(){
		let datos;
		try{
			datos = eval('def_datos_'+this.nombreequipo);
		}
		catch(error){
			return [];
		}
		if ((typeof datos === 'object') && (datos !== null) && (typeof datos.length === 'number')){
			return datos;
		}
		return [];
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

		let cabecera = '';
		for (let codigo of this.columnas){
			cabecera += `<th class='${codigo}'></th>`;
		}
		let filas = '';
		for (let alumno of datos){
			filas += '<tr>';
			for (let valor of alumno){
				filas += `<td>${valor}</td>`;
			}
			filas += '</tr>';
		}
		contenedor.innerHTML = `<table id='tabla_datos_equipo'><thead><tr>${cabecera}</tr></thead><tbody>${filas}</tbody></table>`;
	}

}
