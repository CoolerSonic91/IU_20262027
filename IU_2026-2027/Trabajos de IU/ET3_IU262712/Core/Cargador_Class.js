/**
 * Ficheros ya pedidos y la promesa con su resultado de carga. Es comun a todos los objetos
 * Cargador para que un mismo fichero nunca se cargue dos veces (las estructuras se declaran
 * con const y cargarlas dos veces daria error).
 * @type {Object<string, Promise<boolean>>}
 */
var ficheroscargados = {};

/**
 * Carga dinamica de los ficheros de las entidades.
 *
 * Desde JavaScript en el navegador no se puede leer un directorio del disco, asi que los
 * nombres de los ficheros se obtienen pidiendo al servidor web el listado del directorio
 * (el indice que generan Apache, Live Server, etc. cuando se pide una ruta acabada en /).
 * A partir de ese listado:
 *  - en app/ se buscan los ficheros <entidad>_estructura.js (de ahi sale el menu)
 *  - en app/<entidad>/ se buscan la clase de entidad (<entidad>_Class.js) y sus test (<entidad>_tests.js)
 *
 * Las peticiones se hacen con $.ajax dentro de una promesa, igual que en ExternalAccess.
 * Los ficheros js se piden con dataType 'script': jQuery los ejecuta en el ambito global,
 * de forma que sus clases y estructuras quedan disponibles sin estar escritos en el index.html.
 */
class Cargador{

	/**
	 * @param {string} directorioapp ruta del directorio de las estructuras y clases de entidad
	 */
	constructor(directorioapp='./app/'){
		let acabaenbarra = new RegExp('/$');
		if (acabaenbarra.test(directorioapp)){
			this.directorioapp = directorioapp;
		}
		else{
			this.directorioapp = directorioapp+'/';
		}
	}

	/**
	 * Pide al servidor el contenido de una ruta como texto html.
	 *
	 * @param {string} ruta ruta a pedir
	 * @returns {Promise<string>} contenido recibido o cadena vacia si la peticion falla
	 */
	pedirHtml(ruta){
		return new Promise(function(resolve){
			$.ajax({
				type : 'GET',
				url : ruta,
				dataType : 'html',
				cache : false,
			})
			.done(res => {
				resolve(res);
			})
			.fail(res => {
				resolve('');
			});
		});
	}

	/**
	 * Pide al servidor el listado de un directorio y devuelve los nombres de sus entradas.
	 * Los directorios se devuelven terminados en '/'. Admite el formato de listado de Apache,
	 * Live Server (VS Code) y otros servidores que generan una pagina con un enlace por entrada.
	 *
	 * @param {string} ruta ruta del directorio (terminada en /)
	 * @returns {Promise<string[]>} nombres de ficheros y directorios (vacio si no hay listado)
	 */
	async listarDirectorio(ruta){
		let nombres = [];
		let html = await this.pedirHtml(ruta);
		if (html == ''){
			return nombres;
		}

		// el listado se coloca en un elemento auxiliar para recorrer sus enlaces
		let auxiliar = document.createElement('div');
		auxiliar.innerHTML = html;
		let enlaces = auxiliar.querySelectorAll('a');
		let acabaenbarra = new RegExp('/$');

		for (let i=0;i<enlaces.length;i++){
			// se quita la parte de consulta (?C=N;O=D de Apache) y de ancla
			let direccion = enlaces[i].href.split('?')[0].split('#')[0];
			// los directorios se reconocen por la / final (Apache, python) o por la clase
			// icon-directory (Live Server, que no pone / al final del enlace)
			let esdirectorio = acabaenbarra.test(direccion) || enlaces[i].classList.contains('icon-directory');
			let partes = direccion.split('/').filter(parte => parte != '');
			if (partes.length == 0){
				continue;
			}
			let nombre = partes[partes.length-1];
			if ((nombre == '.') || (nombre == '..')){
				continue;
			}
			if (esdirectorio){
				nombre = nombre+'/';
			}
			if (!nombres.includes(nombre)){
				nombres.push(nombre);
			}
		}

		return nombres;
	}

	/**
	 * Devuelve los nombres de entidad que tienen fichero de estructura en el directorio app
	 * (fichero <entidad>_estructura.js), ordenados alfabeticamente.
	 *
	 * @returns {Promise<string[]>} nombres de entidad
	 */
	async listarEntidades(){
		let ficheros = await this.listarDirectorio(this.directorioapp);
		let esestructura = new RegExp('^[A-Za-z_][A-Za-z0-9_]*_estructura\\.js$');
		let sufijo = '_estructura.js';
		let entidades = [];
		for (let fichero of ficheros){
			if (esestructura.test(fichero)){
				let nombreentidad = fichero.substring(0, fichero.length-sufijo.length);
				if (!entidades.includes(nombreentidad)){
					entidades = this.insertarOrdenado(entidades, nombreentidad);
				}
			}
		}
		return entidades;
	}

	/**
	 * Inserta un texto en un array de textos ordenado alfabeticamente, manteniendo el orden.
	 *
	 * @param {string[]} lista array ordenado alfabeticamente
	 * @param {string} texto texto a insertar
	 * @returns {string[]} nuevo array ordenado con el texto insertado
	 */
	insertarOrdenado(lista, texto){
		let ordenada = [];
		let insertado = false;
		for (let i=0;i<lista.length;i++){
			if (!insertado && (texto < lista[i])){
				ordenada.push(texto);
				insertado = true;
			}
			ordenada.push(lista[i]);
		}
		if (!insertado){
			ordenada.push(texto);
		}
		return ordenada;
	}

	/**
	 * Carga un fichero js con $.ajax (dataType 'script': jQuery lo ejecuta en el ambito global).
	 * Si ya se habia pedido, devuelve el resultado de la primera carga sin volver a cargarlo.
	 *
	 * @param {string} ruta ruta del fichero js
	 * @returns {Promise<boolean>} true si se ha cargado, false si no existe o tiene errores de carga
	 */
	cargarScript(ruta){
		if (ficheroscargados[ruta] === undefined){
			ficheroscargados[ruta] = new Promise(function(resolve){
				$.ajax({
					type : 'GET',
					url : ruta,
					dataType : 'script',
					cache : false,
				})
				.done(res => {
					resolve(true);
				})
				.fail(res => {
					resolve(false);
				});
			});
		}
		return ficheroscargados[ruta];
	}

	/**
	 * Carga los ficheros de una entidad: su estructura y, si existen en app/<entidad>/,
	 * la clase de entidad y la definicion de sus test.
	 *
	 * @param {string} nombreentidad nombre de la entidad
	 * @returns {Promise<{estructura: boolean, clase: boolean, tests: boolean}>} que ficheros se han cargado
	 */
	async cargarEntidad(nombreentidad){
		let resultado = {estructura: false, clase: false, tests: false};

		resultado.estructura = await this.cargarScript(this.directorioapp+nombreentidad+'_estructura.js');

		// solo se piden los ficheros que aparecen en los listados, asi no hay peticiones a ficheros
		// que no existen (una entidad nueva puede no tener directorio ni clase propia)
		let directorioentidad = this.directorioapp+nombreentidad+'/';
		let entradasapp = await this.listarDirectorio(this.directorioapp);
		if (!entradasapp.includes(nombreentidad+'/') && !entradasapp.includes(nombreentidad)){
			return resultado;
		}
		let ficheros = await this.listarDirectorio(directorioentidad);

		if (ficheros.includes(nombreentidad+'_Class.js')){
			resultado.clase = await this.cargarScript(directorioentidad+nombreentidad+'_Class.js');
		}
		if (ficheros.includes(nombreentidad+'_tests.js')){
			resultado.tests = await this.cargarScript(directorioentidad+nombreentidad+'_tests.js');
		}

		return resultado;
	}

}
