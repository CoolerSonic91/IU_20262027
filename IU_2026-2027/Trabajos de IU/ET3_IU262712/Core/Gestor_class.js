/**
 * Gestor de una entidad: se crea desde el menu con el nombre de la entidad.
 *
 * Carga dinamicamente los ficheros de la entidad (estructura, clase y test), lee su estructura
 * y comprueba si existe la clase de la entidad. Si existe crea un objeto de esa clase; si no
 * existe crea un objeto de la clase general (EntidadGeneral) con la estructura de la entidad.
 * El objeto creado es el que presenta la interfaz de gestion.
 */
class Gestor{

	/**
	 * @param {string} nombreentidad nombre de la entidad (el de su fichero <entidad>_estructura.js)
	 * @param {Cargador} cargador objeto que carga los ficheros de la entidad
	 */
	constructor(nombreentidad, cargador=new Cargador()){
		this.nombreentidad = nombreentidad;
		this.cargador = cargador;
		/** @type {Object|null} estructura de la entidad (estructura_<entidad>) */
		this.estructura = null;
		/** @type {AbstractEntidad|null} objeto que gestiona la entidad */
		this.entidad = null;
		/** @type {Promise<AbstractEntidad|null>} se resuelve cuando la entidad esta preparada */
		this.listo = this.iniciar();
	}

	/**
	 * Carga los ficheros de la entidad, lee la estructura y crea el objeto de la entidad.
	 * El objeto se deja tambien en la variable global entidad, que es la que usan los botones
	 * de la pagina (ADD, SEARCH, TEST...).
	 *
	 * @returns {Promise<AbstractEntidad|null>} objeto de la entidad, o null si no se ha podido crear
	 */
	async iniciar(){
		this.ficheros = await this.cargador.cargarEntidad(this.nombreentidad);
		this.estructura = this.leerEstructura();

		if (this.existeClaseEntidad()){
			let ClaseEntidad = this.obtenerClaseEntidad();
			this.entidad = new ClaseEntidad();
		}
		else if (this.estructura !== null){
			let ClaseGeneral = this.crearClaseGeneral();
			this.entidad = new ClaseGeneral();
		}
		else{
			// sin estructura no se puede gestionar la entidad
			console.error('Gestor: no se ha podido cargar la estructura de la entidad '+this.nombreentidad);
			this.entidad = null;
			document.getElementById('IU_manage_entity').style.display = 'none';
		}

		window.entidad = this.entidad;
		setLang();
		return this.entidad;
	}

	/**
	 * Crea una clase para la entidad que extiende la clase general con su nombre y su estructura.
	 * Se deja con el nombre de la entidad como variable global (si ese nombre esta libre) para que
	 * funcione igual que una clase de entidad: eval(entidad.nombreentidad), new clase('test')...
	 *
	 * @returns {Function} clase de la entidad basada en EntidadGeneral
	 */
	crearClaseGeneral(){
		let nombreentidad = this.nombreentidad;
		let estructura = this.estructura;

		let ClaseGeneral = class extends EntidadGeneral{
			/**
			 * @param {string|null} esTest 'test' para crear la entidad sin pintar la interfaz
			 */
			constructor(esTest=null){
				super(nombreentidad, estructura, esTest);
			}
		};
		Object.defineProperty(ClaseGeneral, 'name', {value: nombreentidad});

		if (!(nombreentidad in window)){
			window[nombreentidad] = ClaseGeneral;
		}
		return ClaseGeneral;
	}

	/**
	 * Lanza los test de datos de la entidad (boton TEST). Necesita el fichero
	 * app/<entidad>/<entidad>_tests.js; si no se ha cargado se avisa en el modal de error.
	 *
	 * @returns {entity_Test_Data|null} objeto de test o null si la entidad no tiene test
	 */
	test(){
		let haytests = false;
		try{
			haytests = Array.isArray(eval(this.nombreentidad+'_def_tests')) && Array.isArray(eval(this.nombreentidad+'_pruebas'));
		}
		catch(error){
			haytests = false;
		}
		if (this.entidad === null) return null;
		if (!haytests){
			this.entidad.dom.abrirModalError('text_sin_tests');
			return null;
		}
		window.test = new entity_Test_Data(this.entidad.constructor);
		return window.test;
	}

	/**
	 * Devuelve la estructura de la entidad (variable estructura_<entidad> de su fichero de estructura).
	 *
	 * @returns {Object|null} estructura o null si no esta cargada
	 */
	leerEstructura(){
		try{
			return eval('estructura_'+this.nombreentidad);
		}
		catch(error){
			return null;
		}
	}

	/**
	 * Comprueba si existe una clase con el nombre de la entidad y si es una clase de entidad
	 * (hereda de AbstractEntidad).
	 *
	 * @returns {boolean} true si existe la clase de la entidad
	 */
	existeClaseEntidad(){
		let clase = this.obtenerClaseEntidad();
		return (typeof clase === 'function') && (clase.prototype instanceof AbstractEntidad);
	}

	/**
	 * Devuelve la clase con el nombre de la entidad. Las clases declaradas con class en un
	 * script no quedan en window, por eso se buscan por nombre con eval.
	 *
	 * @returns {Function|undefined} clase de la entidad o undefined si no existe
	 */
	obtenerClaseEntidad(){
		try{
			return eval(this.nombreentidad);
		}
		catch(error){
			return undefined;
		}
	}

}
