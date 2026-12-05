/**
 * Clase general de la aplicacion: se instancia en el onload del index.html.
 *
 * Deja la pagina en su estado inicial, muestra los datos del equipo (ET3_Datos_IU262712.js),
 * crea el menu dinamico de entidades y aplica el idioma.
 */
class Aplicacion{

	/**
	 * @param {string} nombreequipo nombre del equipo (sufijo de def_datos_<equipo>)
	 * @param {string} directorioapp directorio con las estructuras y clases de entidad
	 */
	constructor(nombreequipo='IU262712', directorioapp='./app/'){
		this.cargador = new Cargador(directorioapp);
		this.menu = new Menu(this.cargador);

		this.estadoInicial();
		new Datos_Equipo(nombreequipo).mostrar('contenedor_datos_equipo');
		setLang();

		/** Se resuelve con las entidades del menu cuando esta creado. @type {Promise<string[]>} */
		this.listo = this.menu.crear('menu_entidades').then((entidades) => {
			setLang();
			return entidades;
		});
	}

	/**
	 * Oculta las secciones que no se ven al entrar: menu plegado, formulario, test y gestion.
	 */
	estadoInicial(){
		this.plegarMenu();
		document.getElementById('Div_IU_form').style.display = 'none';
		document.getElementById('Div_IU_Test').style.display = 'none';
		document.getElementById('IU_Test_result').style.display = 'none';
		document.getElementById('IU_manage_entity').style.display = 'none';
	}

	/**
	 * Despliega o pliega el menu de entidades (la clase hidden anima el plegado).
	 */
	menu_work(){
		let menu = document.getElementById('div-menu');
		if (menu.classList.contains('hidden')){
			menu.classList.remove('hidden');
		}
		else{
			menu.classList.add('hidden');
		}
	}

	/**
	 * Pliega el menu de entidades.
	 */
	plegarMenu(){
		document.getElementById('div-menu').classList.add('hidden');
	}

}
