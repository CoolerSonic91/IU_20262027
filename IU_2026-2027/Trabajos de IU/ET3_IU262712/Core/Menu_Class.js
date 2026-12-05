/**
 * Menu de entidades creado dinamicamente a partir de los ficheros de estructura del directorio
 * app (app/<entidad>/<entidad>_estructura.js). Cada opcion del menu crea un Gestor para esa entidad.
 */
class Menu{

	/**
	 * @param {Cargador} cargador objeto que lista y carga los ficheros de las entidades
	 */
	constructor(cargador){
		this.cargador = cargador;
		/** Entidades que aparecen en el menu. @type {string[]} */
		this.entidades = [];
	}

	/**
	 * Lee las entidades del directorio app y crea una opcion de menu por cada una.
	 * El texto de cada opcion es la traduccion text_menu_<entidad>; mientras no exista
	 * se ve el nombre de la entidad.
	 *
	 * @param {string} idlista id del elemento ol/ul donde se colocan las opciones
	 * @returns {Promise<string[]>} entidades del menu
	 */
	async crear(idlista){
		let lista = document.getElementById(idlista);
		lista.innerHTML = '';

		this.entidades = await this.cargador.listarEntidades();

		if (this.entidades.length == 0){
			// sin servidor web con listado de directorios no se pueden conocer las estructuras
			lista.innerHTML = `<li class="opcionmenu disabled"><span class="text_menu_vacio"></span></li>`;
			return this.entidades;
		}

		for (let nombreentidad of this.entidades){
			let opcion = document.createElement('li');
			opcion.className = 'opcionmenu';
			let texto = document.createElement('span');
			texto.className = 'text_menu_'+nombreentidad;
			texto.textContent = nombreentidad;
			texto.addEventListener('click', () => this.seleccionar(nombreentidad));
			opcion.append(texto);
			lista.append(opcion);
		}

		return this.entidades;
	}

	/**
	 * Accion de una opcion de menu: crea el Gestor de la entidad elegida y pliega el menu.
	 *
	 * @param {string} nombreentidad entidad elegida
	 * @returns {Gestor} gestor creado para la entidad
	 */
	seleccionar(nombreentidad){
		window.gestor = new Gestor(nombreentidad, this.cargador);
		if (window.aplicacion) window.aplicacion.plegarMenu();
		return window.gestor;
	}

}
