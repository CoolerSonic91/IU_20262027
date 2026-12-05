/**
 * Clase de la entidad persona.
 *
 * Todo el manejo estandar (tabla, formularios, validaciones de la estructura, foto) lo hace
 * EntidadGeneral a partir de app/persona/persona_estructura.js. Esta clase solo anade lo que
 * persona tiene de particular:
 *  - validaciones personalizadas: letra del dni, fecha de nacimiento y prefijo del telefono
 *  - el dni de persona es clave foranea de usuario: en el ADD se elige entre los usuarios
 *    que todavia no tienen persona
 *  - en el calendario de la fecha de nacimiento no se pueden elegir fechas posteriores a hoy
 */
class persona extends EntidadGeneral{

	/**
	 * @param {string|null} esTest 'test' si se crea para las pruebas (no se pinta la interfaz)
	 */
	constructor(esTest=null){
		super('persona', estructura_persona, esTest);
	}

	/**********************************************************************************************
		validaciones personalizadas (personalized en la estructura)
	***********************************************************************************************/

	/**
	 * La letra del dni corresponde con sus numeros.
	 *
	 * @param {string} accion ADD o EDIT
	 * @returns {boolean} true si la letra es la correcta
	 */
	specialized_test_dni(accion){
		let dni = document.getElementById('dni').value;
		let letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
		let letra = letras.charAt(parseInt(dni.substring(0,8), 10) % 23);
		return (letra == dni.charAt(8));
	}

	/**
	 * La fecha de nacimiento (aaaa-mm-dd) existe en el calendario y, en ADD y EDIT, es anterior a hoy.
	 * En SEARCH solo se comprueba si la fecha esta completa (se puede buscar por una parte).
	 *
	 * @param {string} accion ADD, EDIT o SEARCH
	 * @returns {boolean|string} true si es correcta o el codigo del error encontrado
	 */
	specialized_test_fechaNacimiento_persona(accion){
		let valor = document.getElementById('fechaNacimiento_persona').value;
		let completa = new RegExp('^[0-9]{4}-[0-9]{2}-[0-9]{2}$');
		if (!completa.test(valor)){
			// en ADD y EDIT el formato ya lo comprueba la estructura; en SEARCH se admite incompleta
			return true;
		}
		let partes = valor.split('-');
		let anio = parseInt(partes[0], 10);
		let mes = parseInt(partes[1], 10);
		let dia = parseInt(partes[2], 10);
		let fecha = new Date(anio, mes-1, dia);
		if (!((fecha.getFullYear() == anio) && (fecha.getMonth() == mes-1) && (fecha.getDate() == dia))){
			return 'fechaNacimiento_persona_fecha_valida_KO';
		}
		if (accion != 'SEARCH'){
			let hoy = new Date();
			hoy.setHours(0,0,0,0);
			if (!(fecha < hoy)){
				return 'fechaNacimiento_persona_fecha_anterior_actual_KO';
			}
		}
		return true;
	}

	/**
	 * El telefono es valido en Espana: empieza por 6, 7, 8 o 9.
	 *
	 * @param {string} accion ADD o EDIT
	 * @returns {boolean} true si el prefijo es valido
	 */
	specialized_test_telefono_persona(accion){
		let telefono = document.getElementById('telefono_persona').value;
		return ['6','7','8','9'].includes(telefono.charAt(0));
	}

	/**
	 * Nombre del fichero de la nueva foto: entre 3 y 15 caracteres y terminado en .jpg o .jpeg.
	 * La estructura ya comprueba que solo tenga letras y puntos (format_name_file), pero no puede
	 * dar un codigo distinto para el tamano del nombre, por eso se comprueba aqui.
	 * Si no se ha elegido fichero es correcto (en EDIT la foto es opcional; en ADD lo comprueba exist_file).
	 *
	 * @param {string} accion ADD o EDIT
	 * @returns {boolean|string} true si es correcto o el codigo del error encontrado
	 */
	specialized_test_nuevo_foto_persona(accion){
		let fichero = document.getElementById('nuevo_foto_persona');
		if (fichero.files.length == 0){
			return true;
		}
		let nombre = fichero.files[0].name;
		if (nombre.length < 3){
			return 'nuevo_foto_persona_min_size_name_file_KO';
		}
		if (nombre.length > 15){
			return 'nuevo_foto_persona_max_size_name_file_KO';
		}
		let extension = new RegExp('\\.(jpg|jpeg)$');
		if (!extension.test(nombre)){
			return 'nuevo_foto_persona_format_name_file_KO';
		}
		return true;
	}

	/**********************************************************************************************
		formularios
	***********************************************************************************************/

	/**
	 * En el ADD rellena el select dni con los usuarios sin persona. En ADD, EDIT y SEARCH no deja
	 * elegir en el calendario fechas de nacimiento posteriores a hoy.
	 *
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla valores de la fila
	 * @returns {void}
	 */
	despuesCrearFormulario(accion, tupla){
		if (accion == 'ADD'){
			this.cargarUsuariosSinPersona();
		}
		let calendario = document.getElementById('fechaNacimiento_persona');
		if ((calendario !== null) && (calendario.type == 'date')){
			calendario.setAttribute('max', this.fechaHoy());
		}
	}

	/**
	 * Rellena el select dni con los dni de los usuarios que todavia no tienen persona
	 * (el dni de persona es clave foranea de usuario). Solo se muestra el dni.
	 *
	 * @returns {Promise<void>}
	 */
	async cargarUsuariosSinPersona(){
		let usuarios = await this.pedirTuplas('usuario');
		let personas = await this.pedirTuplas('persona');
		let dnipersonas = [];
		for (let fila of personas){
			dnipersonas.push(fila.dni);
		}
		let libres = [];
		for (let fila of usuarios){
			if (!dnipersonas.includes(fila.dni)){
				libres.push(fila);
			}
		}
		this.rellenarOpcionesSelect('dni', libres, 'dni', '', '', true);
	}

	/**
	 * Fecha de hoy en el formato del calendario.
	 *
	 * @returns {string} fecha de hoy en formato aaaa-mm-dd (el del calendario)
	 */
	fechaHoy(){
		let hoy = new Date();
		let mes = ''+(hoy.getMonth()+1);
		let dia = ''+hoy.getDate();
		if (mes.length == 1) mes = '0'+mes;
		if (dia.length == 1) dia = '0'+dia;
		return hoy.getFullYear()+'-'+mes+'-'+dia;
	}

}
