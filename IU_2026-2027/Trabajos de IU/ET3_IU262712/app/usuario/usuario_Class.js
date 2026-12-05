/**
 * Clase de la entidad usuario.
 *
 * Todo el manejo estandar (tabla, formularios, validaciones de la estructura) lo hace
 * EntidadGeneral a partir de app/usuario/usuario_estructura.js. Esta clase solo anade lo que
 * usuario tiene de particular:
 *  - validacion personalizada de la letra del dni
 *  - id_rol es clave foranea de rol: se elige en un select con los roles del back (tambien en
 *    la busqueda) y en la tabla se muestra el id junto al nombre del rol
 */
class usuario extends EntidadGeneral{

	/**
	 * @param {string|null} esTest 'test' si se crea para las pruebas (no se pinta la interfaz)
	 */
	constructor(esTest=null){
		super('usuario', estructura_usuario, esTest);
	}

	/**
	 * La letra del dni corresponde con sus numeros (personalized en la estructura).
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
	 * En la busqueda el rol tambien se elige en un select (de forma estandar los select se
	 * escriben como texto en SEARCH). El resto de campos son los estandar.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion accion del formulario
	 * @param {Object|null} tupla valores de la fila
	 * @returns {string|undefined} html del select de rol en SEARCH o undefined
	 */
	personalizarCampo(atributo, accion, tupla){
		if ((atributo == 'id_rol') && (accion == 'SEARCH')){
			return this.envolverCampo('id_rol', `<select id='id_rol' name='id_rol' onchange="entidad.SEARCH_id_rol_validation();"><option value=''></option></select>`);
		}
		return undefined;
	}

	/**
	 * En la tabla el rol se muestra como 'id - nombre del rol' (el back lo devuelve como objeto).
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {*} valor valor del back
	 * @returns {string|undefined} texto del rol o undefined para el resto de atributos
	 */
	personalizarValorTabla(atributo, valor){
		if ((atributo == 'id_rol') && (typeof valor === 'object') && (valor !== null)){
			return valor.id_rol+' - '+valor.rol_name;
		}
		return undefined;
	}

	/**
	 * En ADD, EDIT y SEARCH rellena el select de rol con los roles del back.
	 *
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla valores de la fila (en EDIT, el rol actual queda seleccionado)
	 * @returns {void}
	 */
	despuesCrearFormulario(accion, tupla){
		if (['ADD', 'EDIT', 'SEARCH'].includes(accion)){
			this.cargarRoles(accion, tupla);
		}
	}

	/**
	 * Pide los roles al back y los coloca en el select id_rol. En EDIT no hay opcion vacia y
	 * queda seleccionado el rol de la tupla.
	 *
	 * @param {string} accion ADD, EDIT o SEARCH
	 * @param {Object|null} tupla valores de la fila
	 * @returns {Promise<void>}
	 */
	async cargarRoles(accion, tupla){
		let roles = await this.pedirTuplas('rol');
		let seleccionado = '';
		if ((tupla !== null) && (tupla !== undefined) && (tupla.id_rol !== undefined)){
			seleccionado = this.valorSimple('id_rol', tupla.id_rol);
		}
		this.rellenarOpcionesSelect('id_rol', roles, 'id_rol', 'rol_name', seleccionado, (accion != 'EDIT'));
	}

}
