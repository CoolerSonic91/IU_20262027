/**
 * Clase de la entidad rolaccionfuncionalidad (permisos: que rol puede hacer que accion sobre
 * que funcionalidad).
 *
 * Todo el manejo estandar (tabla, formularios, validaciones de la estructura) lo hace
 * EntidadGeneral a partir de app/rolaccionfuncionalidad/rolaccionfuncionalidad_estructura.js.
 * Como los tres atributos son clave, el EDIT se muestra como SHOWCURRENT. Esta clase solo anade
 * lo que la relacion tiene de particular:
 *  - id_funcionalidad, id_accion e id_rol son claves foraneas: se eligen en un select con las tuplas
 *    del back (tambien en la busqueda)
 *  - en la tabla cada clave se muestra con su id y su nombre
 */
class rolaccionfuncionalidad extends EntidadGeneral{

	/**
	 * @param {string|null} esTest 'test' si se crea para las pruebas (no se pinta la interfaz)
	 */
	constructor(esTest=null){
		super('rolaccionfuncionalidad', estructura_rolaccionfuncionalidad, esTest);
	}

	/**
	 * Claves foraneas de la relacion: entidad a la que apuntan y atributo de esa entidad que se
	 * muestra junto al id.
	 *
	 * @returns {Object} {atributo: {entidad, texto}}
	 */
	clavesForaneas(){
		return {
			id_funcionalidad: {entidad: 'funcionalidad', texto: 'nombre_funcionalidad'},
			id_accion: {entidad: 'accion', texto: 'nombre_accion'},
			id_rol: {entidad: 'rol', texto: 'rol_name'}
		};
	}

	/**
	 * En la busqueda las claves foraneas tambien se eligen en un select (de forma estandar los
	 * select se escriben como texto en SEARCH). El resto de campos son los estandar.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion accion del formulario
	 * @param {Object|null} tupla valores de la fila
	 * @returns {string|undefined} html del select en SEARCH o undefined
	 */
	personalizarCampo(atributo, accion, tupla){
		if ((accion == 'SEARCH') && (this.clavesForaneas()[atributo] !== undefined)){
			return this.envolverCampo(atributo, this.crearSelect(atributo, '', accion));
		}
		return undefined;
	}

	/**
	 * En la tabla cada clave foranea se muestra como 'id - nombre' (el back la devuelve como objeto).
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {*} valor valor del back
	 * @returns {string|undefined} texto de la clave o undefined para mostrar el valor estandar
	 */
	personalizarValorTabla(atributo, valor){
		let clave = this.clavesForaneas()[atributo];
		if ((clave !== undefined) && (typeof valor === 'object') && (valor !== null)){
			return valor[atributo]+' - '+valor[clave.texto];
		}
		return undefined;
	}

	/**
	 * En ADD y SEARCH rellena los select de las claves foraneas con las tuplas del back.
	 *
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla valores de la fila
	 * @returns {void}
	 */
	despuesCrearFormulario(accion, tupla){
		if ((accion == 'ADD') || (accion == 'SEARCH')){
			for (let atributo of Object.keys(this.clavesForaneas())){
				this.cargarOpciones(atributo);
			}
		}
	}

	/**
	 * Pide al back las tuplas de la entidad a la que apunta la clave foranea y las coloca en su
	 * select como 'id - nombre', con una opcion vacia al principio.
	 *
	 * @param {string} atributo clave foranea
	 * @returns {Promise<void>}
	 */
	async cargarOpciones(atributo){
		let clave = this.clavesForaneas()[atributo];
		let tuplas = await this.pedirTuplas(clave.entidad);
		this.rellenarOpcionesSelect(atributo, tuplas, atributo, clave.texto, '', true);
	}

}
