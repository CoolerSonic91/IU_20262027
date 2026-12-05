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
	 * @param {string} nombreentidad nombre de la entidad (el de su directorio app/<entidad>/ y su fichero <entidad>_estructura.js)
	 * @param {Cargador} cargador objeto que carga los ficheros de la entidad
	 */
	constructor(nombreentidad, cargador=new Cargador()){
		this.nombreentidad = nombreentidad;
		this.cargador = cargador;
		/** Estructura de la entidad (estructura_<entidad>). @type {Object|null} */
		this.estructura = null;
		/** Objeto que gestiona la entidad. @type {AbstractEntidad|null} */
		this.entidad = null;
		/** Constructor de la entidad: su clase o la funcion que crea la clase general. @type {Function|null} */
		this.constructorentidad = null;
		/** Se resuelve cuando la entidad esta preparada. @type {Promise<AbstractEntidad|null>} */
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
			this.constructorentidad = this.obtenerClaseEntidad();
			this.entidad = new this.constructorentidad();
		}
		else if (this.estructura !== null){
			this.constructorentidad = this.crearConstructorGeneral();
			this.entidad = new this.constructorentidad();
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
	 * Devuelve una funcion que crea un objeto de la clase general (EntidadGeneral) con el nombre
	 * y la estructura de la entidad. Se usa como si fuera la clase de la entidad:
	 * new constructor() crea la entidad y new constructor('test') la crea para las pruebas
	 * (asi la puede usar entity_Test_Data igual que una clase de entidad).
	 *
	 * @returns {Function} funcion que construye la entidad general
	 */
	crearConstructorGeneral(){
		let nombreentidad = this.nombreentidad;
		let estructura = this.estructura;

		/**
		 * Crea la entidad general con el nombre y la estructura de la entidad.
		 *
		 * @param {string|null} esTest 'test' para crear la entidad sin pintar la interfaz
		 * @returns {EntidadGeneral} entidad general con la estructura de la entidad
		 */
		function constructorgeneral(esTest=null){
			return new EntidadGeneral(nombreentidad, estructura, esTest);
		}

		return constructorgeneral;
	}

	/**
	 * Lanza los test de datos de la entidad (boton TEST). Necesita el fichero
	 * app/<entidad>/<entidad>_tests.js; si no se ha cargado se avisa en el modal de error.
	 *
	 * @returns {entity_Test_Data|null} objeto de test o null si la entidad no tiene test
	 */
	test(){
		if (this.entidad === null){
			return null;
		}
		if (!(this.existeVariableArray(this.nombreentidad+'_def_tests') && this.existeVariableArray(this.nombreentidad+'_pruebas'))){
			this.entidad.dom.abrirModalError('text_sin_tests');
			return null;
		}
		window.test = new entity_Test_Data(this.constructorentidad);
		return window.test;
	}

	/**
	 * Comprueba si existe una variable global con ese nombre y es un array.
	 *
	 * @param {string} nombrevariable nombre de la variable
	 * @returns {boolean} true si existe y es un array
	 */
	existeVariableArray(nombrevariable){
		let valor;
		try{
			valor = eval(nombrevariable);
		}
		catch(error){
			return false;
		}
		return (typeof valor === 'object') && (valor !== null) && (typeof valor.length === 'number');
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
	 * Comprueba si existe una clase con el nombre de la entidad. Se exige que sea una clase
	 * (su codigo empieza por class) para no confundirla con funciones globales del navegador
	 * que pudieran llamarse igual que la entidad.
	 *
	 * @returns {boolean} true si existe la clase de la entidad
	 */
	existeClaseEntidad(){
		let clase = this.obtenerClaseEntidad();
		if (typeof clase !== 'function'){
			return false;
		}
		let esclase = new RegExp('^class[ {]');
		return esclase.test(''+clase);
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
