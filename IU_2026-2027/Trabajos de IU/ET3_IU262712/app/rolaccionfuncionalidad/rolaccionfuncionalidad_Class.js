class rolaccionfuncionalidad extends AbstractEntidad{

	/**
	 * gestion de los permisos de cada rol: que acciones de que funcionalidades puede realizar.
	 * Al ser una relacion entre claves foraneas no tiene EDIT: se muestra una tabla de asignacion
	 * en la que, para el rol elegido, se marcan (ADD) o desmarcan (DELETE) las parejas
	 * funcionalidad-accion existentes en funcionalidad_accion.
	 *
	 * @param {string} esTest 'test' si la entidad se crea para ejecutar las pruebas (no se pinta la interfaz)
	 */
	constructor(esTest=null){

		super();

		this.columnasamostrar = ['id_funcionalidad', 'id_accion', 'id_rol'];
		this.mostrarespecial = ['id_funcionalidad', 'id_accion', 'id_rol'];
		this.nombreentidad = 'rolaccionfuncionalidad';

		// claves foraneas: entidad referenciada y atributo de texto que se muestra junto al id
		this.clavesforaneas = {
			id_funcionalidad: {entidad: 'funcionalidad', texto: 'nombre_funcionalidad'},
			id_accion: {entidad: 'accion', texto: 'nombre_accion'},
			id_rol: {entidad: 'rol', texto: 'rol_name'}
		};

		// datos de la tabla de asignacion
		this.roles = [];
		this.parejas = [];
		this.permisos = [];
		this.rolactual = '';
		this.filtrofuncionalidad = '';
		this.filtroaccion = '';

		this.dom = new entity_dom_fields();
		this.validations = new entity_validations();
		this.access_functions = new ExternalAccess();

		// init
		if (esTest == 'test'){}
		else{
			// visualizar seccion tabla y botones
			document.getElementById('IU_manage_entity').style.display = 'block';
			document.getElementById('text_title_page').className = 'text_titulo_page_'+this.nombreentidad;

			// crear el formulario vacio
			document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();

			// invocar busqueda en back con el formulario vacio
			this.SEARCH();
		}

	}

	/**
	 * formulario de la entidad con todos los atributos (todos son claves foraneas: select)
	 * @returns {string} html del formulario
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_id_funcionalidad" class="label_id_funcionalidad">id_funcionalidad</label>
				<select id='id_funcionalidad' name='id_funcionalidad'></select>
				<span id="span_error_id_funcionalidad"><a id="error_id_funcionalidad"></a></span>
				<br>

				<label id="label_id_accion" class="label_id_accion">id_accion</label>
				<select id='id_accion' name='id_accion'></select>
				<span id="span_error_id_accion"><a id="error_id_accion"></a></span>
				<br>

				<label id="label_id_rol" class="label_id_rol">id_rol</label>
				<select id='id_rol' name='id_rol'></select>
				<span id="span_error_id_rol"><a id="error_id_rol"></a></span>
				<br>

			</form>
		`;
		return form_content;
	}

	/**
	 * formulario oculto con los tres valores del permiso, usado al marcar o desmarcar una casilla
	 * de la tabla de asignacion para enviar la peticion al back
	 * @param {string} id_funcionalidad identificador de la funcionalidad
	 * @param {string} id_accion identificador de la accion
	 * @param {string} id_rol identificador del rol
	 * @returns {string} html del formulario
	 */
	form_relacion_creation(id_funcionalidad, id_accion, id_rol){
		return `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" class='formulario'>
				<input type='hidden' id='id_funcionalidad' name='id_funcionalidad' value='${id_funcionalidad}'>
				<span id="span_error_id_funcionalidad"><a id="error_id_funcionalidad"></a></span>
				<input type='hidden' id='id_accion' name='id_accion' value='${id_accion}'>
				<span id="span_error_id_accion"><a id="error_id_accion"></a></span>
				<input type='hidden' id='id_rol' name='id_rol' value='${id_rol}'>
				<span id="span_error_id_rol"><a id="error_id_rol"></a></span>
			</form>
		`;
	}

	/**
	 * pide al back las tuplas de la entidad referenciada y rellena con ellas el select
	 * @param {string} idselect id del select (nombre de la clave foranea)
	 * @param {string} controlador entidad referenciada
	 * @param {string} campotexto atributo de la entidad referenciada a mostrar
	 * @param {string} valorseleccionado valor a dejar seleccionado
	 * @param {bool} opcionvacia si se incluye la opcion vacia
	 */
	async cargarselect(idselect, controlador, campotexto, valorseleccionado='', opcionvacia=true){
		let respuesta = await this.access_functions.peticionBackGeneral('', controlador, 'SEARCH');
		// el formulario puede haberse cerrado mientras se esperaba la respuesta
		if (document.getElementById(idselect) === null){ return; }
		let datos = (respuesta['code'] == 'RECORDSET_DATOS') ? respuesta['resource'] : [];
		this.dom.rellenarselect(idselect, datos, idselect, campotexto, valorseleccionado, opcionvacia);
	}

	/**
	 * carga en todos los select las tuplas de su entidad referenciada
	 * @param {bool} opcionvacia si se incluye la opcion vacia
	 */
	cargarselects(opcionvacia=true){
		this.cargarselect('id_funcionalidad', 'funcionalidad', 'nombre_funcionalidad', '', opcionvacia);
		this.cargarselect('id_accion', 'accion', 'nombre_accion', '', opcionvacia);
		this.cargarselect('id_rol', 'rol', 'rol_name', this.rolactual, opcionvacia);
	}

	/**
	 * devuelve el valor simple de una clave foranea (el back puede enviarla como objeto con la tupla referenciada)
	 * @param {any} valor valor del atributo en la tupla
	 * @param {string} campo nombre de la clave foranea
	 * @returns {string} identificador
	 */
	valorclave(valor, campo){
		if (typeof valor === 'object' && valor !== null){
			return String(valor[campo]);
		}
		return String(valor);
	}

	/**
	 * devuelve el valor de un campo del formulario si existe, o cadena vacia si no
	 * @param {string} id id del campo
	 * @returns {string} valor del campo
	 */
	valorformulario(id){
		let elemento = document.getElementById(id);
		return (elemento === null) ? '' : elemento.value;
	}

	/**
	 * realiza una peticion SEARCH al back y devuelve las tuplas (array vacio si no hay datos)
	 * @param {string} controlador entidad del back
	 * @returns {Array} tuplas devueltas
	 */
	async buscartodos(controlador){
		let respuesta = await this.access_functions.peticionBackGeneral('', controlador, 'SEARCH');
		return (respuesta['code'] == 'RECORDSET_DATOS') ? respuesta['resource'] : [];
	}

	/**********************************************************************************************
		tabla de asignacion
	***********************************************************************************************/

	/**
	 * Refactorizado: en una relacion no hay tabla de tuplas con EDIT, DELETE y SHOWCURRENT.
	 * Se leen los roles, las funcionalidades, las acciones, las parejas funcionalidad-accion y los
	 * permisos existentes y se presenta la tabla de asignacion del rol actual. Si se viene del
	 * formulario de busqueda, el rol elegido pasa a ser el actual y la funcionalidad y la accion
	 * elegidas filtran las filas.
	 */
	async SEARCH(){

		// filtros del formulario de busqueda (vacios si no se ha usado)
		let filtrorol = this.valorformulario('id_rol');
		this.filtrofuncionalidad = this.valorformulario('id_funcionalidad');
		this.filtroaccion = this.valorformulario('id_accion');
		if (filtrorol != ''){
			this.rolactual = filtrorol;
		}

		// ocultar y limpiar el formulario
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		this.dom.hide_element('Div_IU_form');

		let resultados = await Promise.all([
			this.buscartodos('rol'),
			this.buscartodos('funcionalidad'),
			this.buscartodos('accion'),
			this.buscartodos('funcionalidad_accion'),
			this.buscartodos(this.nombreentidad)
		]);
		this.roles = resultados[0];
		let nombresfuncionalidad = {};
		for (let f of resultados[1]){ nombresfuncionalidad[String(f.id_funcionalidad)] = f.nombre_funcionalidad; }
		let nombresaccion = {};
		for (let a of resultados[2]){ nombresaccion[String(a.id_accion)] = a.nombre_accion; }

		// parejas funcionalidad-accion a las que se puede dar permiso (se descartan las que apuntan
		// a una funcionalidad o una accion que ya no existe: no tiene sentido dar permiso sobre ellas)
		this.parejas = resultados[3].map(fila => {
			let idf = this.valorclave(fila.id_funcionalidad, 'id_funcionalidad');
			let ida = this.valorclave(fila.id_accion, 'id_accion');
			return {
				id_funcionalidad: idf,
				nombre_funcionalidad: (nombresfuncionalidad[idf] === undefined) ? '' : nombresfuncionalidad[idf],
				id_accion: ida,
				nombre_accion: (nombresaccion[ida] === undefined) ? '' : nombresaccion[ida]
			};
		}).filter(p => (nombresfuncionalidad[p.id_funcionalidad] !== undefined) && (nombresaccion[p.id_accion] !== undefined));
		this.permisos = resultados[4].map(fila => ({
			id_funcionalidad: this.valorclave(fila.id_funcionalidad, 'id_funcionalidad'),
			id_accion: this.valorclave(fila.id_accion, 'id_accion'),
			id_rol: this.valorclave(fila.id_rol, 'id_rol')
		}));

		// si no hay rol elegido (o ya no existe) se toma el primero
		let existe = this.roles.some(r => String(r.id_rol) == String(this.rolactual));
		if ((!existe) && (this.roles.length > 0)){
			this.rolactual = String(this.roles[0].id_rol);
		}

		this.dom.show_element('IU_manage_entity');
		this.crearTablaAsignacion();
	}

	/**
	 * pinta en IU_manage_table el select de rol y la tabla con todas las parejas funcionalidad-accion
	 * y una casilla que indica si el rol actual tiene ese permiso
	 */
	crearTablaAsignacion(){

		// la tabla de asignacion tiene columnas fijas: se oculta el selector de columnas
		// (entity_dom_fields lo vuelve a mostrar al crear la tabla de cualquier otra entidad)
		document.getElementById('seleccioncolumnas').innerHTML = '';
		this.dom.hide_element('seleccioncolumnas');
		this.dom.hide_element('label_seleccioncolumnas');

		let contenedor = document.getElementById('IU_manage_table');
		contenedor.className = '';
		contenedor.style.display = 'block';

		if ((this.roles.length == 0) || (this.parejas.length == 0)){
			contenedor.innerHTML = `<span class='RECORDSET_VACIO'></span>`;
			setLang();
			return;
		}

		let opciones = '';
		for (let r of this.roles){
			let seleccionado = (String(r.id_rol) == String(this.rolactual)) ? 'selected' : '';
			opciones += `<option value='${r.id_rol}' ${seleccionado}>${r.id_rol} - ${r.rol_name}</option>`;
		}

		let filas = '';
		let parejas = this.parejas.filter(p =>
			((this.filtrofuncionalidad == '') || (p.id_funcionalidad == String(this.filtrofuncionalidad))) &&
			((this.filtroaccion == '') || (p.id_accion == String(this.filtroaccion))));
		for (let p of parejas){
			let tiene = this.permisos.some(x => (x.id_rol == String(this.rolactual)) &&
				(x.id_funcionalidad == p.id_funcionalidad) && (x.id_accion == p.id_accion));
			filas += `<tr>
					<td>${p.id_funcionalidad} - ${p.nombre_funcionalidad}</td>
					<td>${p.id_accion} - ${p.nombre_accion}</td>
					<td><input type='checkbox' id='permiso_${p.id_funcionalidad}_${p.id_accion}' ${tiene ? 'checked' : ''}
						onchange="entidad.asignar(this.checked, '${p.id_funcionalidad}', '${p.id_accion}', '${this.rolactual}');"></td>
				</tr>`;
		}

		contenedor.innerHTML = `
			<label id='label_asignacion_rol' class='text_asignacion_rol'></label>
			<select id='asignacion_rol' onchange='entidad.cambiarrol(this.value);'>${opciones}</select>
			<table id='tabla_asignacion'>
				<thead><tr>
					<th class='id_funcionalidad'></th>
					<th class='id_accion'></th>
					<th class='text_permiso'></th>
				</tr></thead>
				<tbody>${filas}</tbody>
			</table>
		`;

		setLang();
	}

	/**
	 * cambia el rol cuyos permisos se muestran en la tabla de asignacion
	 * @param {string} id_rol identificador del rol elegido
	 */
	cambiarrol(id_rol){
		this.rolactual = String(id_rol);
		this.crearTablaAsignacion();
	}

	/**
	 * da (ADD) o quita (DELETE) un permiso al rol al marcar o desmarcar su casilla.
	 * Si el back devuelve un error se muestra en el modal y la tabla vuelve a su estado real.
	 * @param {bool} marcar true para dar el permiso, false para quitarlo
	 * @param {string} id_funcionalidad identificador de la funcionalidad
	 * @param {string} id_accion identificador de la accion
	 * @param {string} id_rol identificador del rol
	 */
	async asignar(marcar, id_funcionalidad, id_accion, id_rol){

		document.getElementById('contenedor_IU_form').innerHTML = this.form_relacion_creation(id_funcionalidad, id_accion, id_rol);

		let accion = marcar ? 'ADD' : 'DELETE';
		if ((marcar) && (this.ADD_submit_rolaccionfuncionalidad() !== true)){
			document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
			this.crearTablaAsignacion();
			return;
		}

		let respuesta = await this.access_functions.peticionBackGeneral('form_iu', this.nombreentidad, accion);
		if (!respuesta['ok']){
			this.dom.abrirModalError(respuesta['code']);
		}

		// se vuelve a leer del back para que la tabla refleje el estado real
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		await this.SEARCH();
	}

	/**********************************************************************************************
		createForm
	***********************************************************************************************/

	/**
	 * prepara y muestra el formulario de alta (ADD) de un permiso
	 */
	createForm_ADD(){
		// poner titulo al formulario
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_ADD');
		// limpiar y poner visible el formulario
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		this.dom.show_element('Div_IU_form');

		// poner onsubmit y action
		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu', 'action', 'javascript:entidad.ADD();');

		// cargar los valores posibles de cada clave foranea
		this.cargarselects(true);

		// poner las validaciones
		this.dom.colocarvalidaciones('form_iu','ADD');

		// colocar boton de submit
		this.dom.colocarboton('ADD');

		setLang();
	}

	/**
	 * prepara y muestra el formulario de busqueda (SEARCH): el rol elegido pasa a ser el de la
	 * tabla de asignacion y la funcionalidad y la accion elegidas filtran sus filas
	 */
	createForm_SEARCH(){
		// poner titulo al formulario
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_SEARCH');
		// limpiar y poner visible el formulario
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		this.dom.show_element('Div_IU_form');

		// poner onsubmit y action
		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.SEARCH_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu', 'action', 'javascript:entidad.SEARCH();');

		// cargar los valores posibles de cada clave foranea (opcion vacia = sin filtrar)
		this.cargarselects(true);

		// poner las validaciones
		this.dom.colocarvalidaciones('form_iu','SEARCH');

		// colocar boton de submit
		this.dom.colocarboton('SEARCH');

		setLang();
	}

	/**********************************************************************************************
		validaciones de campo ADD
		@returns {string} codigo de error del campo (campo_validacion_KO) o
		@returns {bool} true si el valor del campo es correcto
	***********************************************************************************************/

	/**
	 * valida id_funcionalidad en ADD: obligatorio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	ADD_id_funcionalidad_validation(){
		if (!(this.validations.min_size('id_funcionalidad',1))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_min_size_KO');
			return "id_funcionalidad_min_size_KO";
		}
		if (!(this.validations.max_size('id_funcionalidad',11))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_max_size_KO');
			return "id_funcionalidad_max_size_KO";
		}
		if (!(this.validations.format('id_funcionalidad','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_format_KO');
			return "id_funcionalidad_format_KO";
		}
		this.dom.mostrar_exito_campo('id_funcionalidad');
		return true;
	}

	/**
	 * valida id_accion en ADD: obligatorio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	ADD_id_accion_validation(){
		if (!(this.validations.min_size('id_accion',1))){
			this.dom.mostrar_error_campo('id_accion','id_accion_min_size_KO');
			return "id_accion_min_size_KO";
		}
		if (!(this.validations.max_size('id_accion',11))){
			this.dom.mostrar_error_campo('id_accion','id_accion_max_size_KO');
			return "id_accion_max_size_KO";
		}
		if (!(this.validations.format('id_accion','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_accion','id_accion_format_KO');
			return "id_accion_format_KO";
		}
		this.dom.mostrar_exito_campo('id_accion');
		return true;
	}

	/**
	 * valida id_rol en ADD: obligatorio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	ADD_id_rol_validation(){
		if (!(this.validations.min_size('id_rol',1))){
			this.dom.mostrar_error_campo('id_rol','id_rol_min_size_KO');
			return "id_rol_min_size_KO";
		}
		if (!(this.validations.max_size('id_rol',11))){
			this.dom.mostrar_error_campo('id_rol','id_rol_max_size_KO');
			return "id_rol_max_size_KO";
		}
		if (!(this.validations.format('id_rol','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_rol','id_rol_format_KO');
			return "id_rol_format_KO";
		}
		this.dom.mostrar_exito_campo('id_rol');
		return true;
	}

	/**
	 * comprueba todos los campos del formulario de ADD antes de enviarlo al back
	 * @returns {bool|object} true si todos los campos son correctos o el objeto con el resultado de cada campo
	 */
	ADD_submit_rolaccionfuncionalidad(){

		var set_result = {};
		set_result.id_funcionalidad = this.ADD_id_funcionalidad_validation();
		set_result.id_accion = this.ADD_id_accion_validation();
		set_result.id_rol = this.ADD_id_rol_validation();

		let result = Boolean(
					(set_result.id_funcionalidad === true) &
					(set_result.id_accion === true) &
					(set_result.id_rol === true)
					);

		if ((typeof result === 'boolean') && (result == true)){
			return result;
		}
		else{
			return set_result;
		}
	}

	/**********************************************************************************************
		validaciones de campo SEARCH (se permite vacio)
	***********************************************************************************************/

	/**
	 * valida id_funcionalidad en SEARCH: puede ir vacio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	SEARCH_id_funcionalidad_validation(){
		if (!(this.validations.max_size('id_funcionalidad',11))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_max_size_KO');
			return "id_funcionalidad_max_size_KO";
		}
		if (!(this.validations.format('id_funcionalidad','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_format_KO');
			return "id_funcionalidad_format_KO";
		}
		this.dom.mostrar_exito_campo('id_funcionalidad');
		return true;
	}

	/**
	 * valida id_accion en SEARCH: puede ir vacio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	SEARCH_id_accion_validation(){
		if (!(this.validations.max_size('id_accion',11))){
			this.dom.mostrar_error_campo('id_accion','id_accion_max_size_KO');
			return "id_accion_max_size_KO";
		}
		if (!(this.validations.format('id_accion','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_accion','id_accion_format_KO');
			return "id_accion_format_KO";
		}
		this.dom.mostrar_exito_campo('id_accion');
		return true;
	}

	/**
	 * valida id_rol en SEARCH: puede ir vacio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	SEARCH_id_rol_validation(){
		if (!(this.validations.max_size('id_rol',11))){
			this.dom.mostrar_error_campo('id_rol','id_rol_max_size_KO');
			return "id_rol_max_size_KO";
		}
		if (!(this.validations.format('id_rol','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_rol','id_rol_format_KO');
			return "id_rol_format_KO";
		}
		this.dom.mostrar_exito_campo('id_rol');
		return true;
	}

	/**
	 * comprueba todos los campos del formulario de SEARCH antes de enviarlo al back
	 * @returns {bool|object} true si todos los campos son correctos o el objeto con el resultado de cada campo
	 */
	SEARCH_submit_rolaccionfuncionalidad(){

		var set_result = {};
		set_result.id_funcionalidad = this.SEARCH_id_funcionalidad_validation();
		set_result.id_accion = this.SEARCH_id_accion_validation();
		set_result.id_rol = this.SEARCH_id_rol_validation();

		let result = Boolean(
					(set_result.id_funcionalidad === true) &
					(set_result.id_accion === true) &
					(set_result.id_rol === true)
					);

		if ((typeof result === 'boolean') && (result == true)){
			return result;
		}
		else{
			return set_result;
		}
	}

}
