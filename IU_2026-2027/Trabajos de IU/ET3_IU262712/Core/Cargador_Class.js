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
 * Los ficheros se cargan anadiendo un elemento script al head, de forma que no tienen que
 * estar escritos en el index.html. Cada fichero se carga una sola vez (las estructuras se
 * declaran con const y cargarlas dos veces daria error).
 */
class Cargador{

	/**
	 * @param {string} directorioapp ruta del directorio de las estructuras y clases de entidad
	 */
	constructor(directorioapp='./app/'){
		this.directorioapp = directorioapp.endsWith('/') ? directorioapp : directorioapp+'/';
	}

	/**
	 * ficheros ya pedidos y su resultado de carga. Es estatico para que lo compartan
	 * todos los objetos Cargador (un mismo fichero nunca se carga dos veces).
	 * @type {Object<string, Promise<boolean>>}
	 */
	static cargados = {};

	/**
	 * Pide al servidor el listado de un directorio y devuelve los nombres de sus entradas.
	 * Los directorios se devuelven terminados en '/'. Admite el formato de listado de Apache,
	 * Live Server (VS Code) y otros servidores que generan una pagina con un enlace por entrada.
	 *
	 * @param {string} ruta ruta del directorio (terminada en /)
	 * @returns {Promise<string[]>} nombres de ficheros y directorios (vacio si no hay listado)
	 */
	async listarDirectorio(ruta){
		let respuesta;
		try{
			respuesta = await fetch(ruta, {cache: 'no-store'});
		}
		catch(error){
			return [];
		}
		if (!respuesta.ok) return [];

		let html = await respuesta.text();
		let documento = new DOMParser().parseFromString(html, 'text/html');
		let nombres = [];

		for (let enlace of documento.querySelectorAll('a[href]')){
			let href = enlace.getAttribute('href').split('?')[0].split('#')[0];
			if (href == '' || href.startsWith('..')) continue;
			// los directorios se reconocen por la / final (Apache, python) o por la clase
			// icon-directory (Live Server, que no pone / al final del enlace)
			let esdirectorio = href.endsWith('/') || enlace.classList.contains('icon-directory');
			let partes = href.split('/').filter(parte => parte != '');
			if (partes.length == 0) continue;
			let nombre = decodeURIComponent(partes[partes.length-1]);
			if (nombre == '.' || nombre == '..') continue;
			nombre = esdirectorio ? nombre+'/' : nombre;
			if (!nombres.includes(nombre)) nombres.push(nombre);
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
		let entidades = [];
		for (let fichero of ficheros){
			let encontrado = fichero.match(/^([A-Za-z_][A-Za-z0-9_]*)_estructura\.js$/);
			if (encontrado && !entidades.includes(encontrado[1])){
				entidades.push(encontrado[1]);
			}
		}
		return entidades.sort();
	}

	/**
	 * Carga un fichero js anadiendo un elemento script al head. Si ya se habia pedido,
	 * devuelve el resultado de la primera carga sin volver a cargarlo.
	 *
	 * @param {string} ruta ruta del fichero js
	 * @returns {Promise<boolean>} true si se ha cargado, false si no existe o tiene errores de carga
	 */
	cargarScript(ruta){
		if (Cargador.cargados[ruta] === undefined){
			Cargador.cargados[ruta] = new Promise((resolve) => {
				let script = document.createElement('script');
				script.type = 'text/javascript';
				script.src = ruta;
				script.onload = () => resolve(true);
				script.onerror = () => resolve(false);
				document.head.appendChild(script);
			});
		}
		return Cargador.cargados[ruta];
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
		if (!entradasapp.includes(nombreentidad+'/') && !entradasapp.includes(nombreentidad)) return resultado;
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
